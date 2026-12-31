// Photos or scans of papers read in the browser: every QR code of a page (returned cards, the rows of a signing sheet), and
// the ink in a row's signature boxes. Pure functions over one grey picture {w, h, px: Uint8Array}; jsQR reads each code once found.
const Papers = (() => {
  // black where the picture is darker than its own neighbourhood: shadows and uneven light do not matter
  function binary({w, h, px}) {
    const r = Math.max(8, Math.round(Math.max(w, h) / 60)), sum = new Float64Array((w + 1) * (h + 1)), out = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0, line = 0; x < w; x++) {
      line += px[y * w + x];
      sum[(y + 1) * (w + 1) + x + 1] = sum[y * (w + 1) + x + 1] + line;
    }
    for (let y = 0; y < h; y++) {
      const y0 = Math.max(0, y - r), y1 = Math.min(h, y + r + 1);
      for (let x = 0; x < w; x++) {
        const x0 = Math.max(0, x - r), x1 = Math.min(w, x + r + 1);
        const mean = (sum[y1 * (w + 1) + x1] - sum[y0 * (w + 1) + x1] - sum[y1 * (w + 1) + x0] + sum[y0 * (w + 1) + x0]) / ((x1 - x0) * (y1 - y0));
        out[y * w + x] = px[y * w + x] < mean * .85 ? 1 : 0;
      }
    }
    return out;
  }

  // five runs 1:1:3:1:1 through (x, y) along one direction: [centre, module], or null
  function across(bin, at, step, limit, from) {
    const run = (i, dir, dark) => { let n = 0; while (i >= 0 && i < limit && bin[at + i * step] === dark) { n++; i += dir; } return n; };
    if (!bin[at + from * step]) return null;
    const b = run(from, -1, 1), a = run(from + 1, 1, 1), l1 = run(from - b, -1, 0), r1 = run(from + a + 1, 1, 0);
    const l2 = run(from - b - l1, -1, 1), r2 = run(from + a + 1 + r1, 1, 1), all = l2 + l1 + b + a + r1 + r2, m = all / 7;
    if (m < 1 || !l1 || !r1 || !l2 || !r2) return null;
    if (Math.abs(b + a - 3 * m) > 1.3 * m || [l1, r1, l2, r2].some(n => Math.abs(n - m) > Math.max(.75 * m, 1.1))) return null;
    return [from - b + (a + b + 1) / 2, m];
  }

  function corners(bin, w, h) {  // the squares at three corners of every code: [{x, y, m}], m: one module in pixels
    const out = [];
    for (let y = 1; y < h; y += 2) {
      for (let x = 0, start = 0; x < w; x++) {
        if (bin[y * w + x]) { if (!x || !bin[y * w + x - 1]) start = x; continue; }
        if (!x || !bin[y * w + x - 1]) continue;
        const mid = (start + x - 1) >> 1, hz = across(bin, y * w, 1, w, mid);  // a dark run just ended: its middle
        if (!hz) continue;
        const cx = Math.round(hz[0] - .5), vt = across(bin, cx, w, h, y);
        if (!vt || Math.abs(vt[1] - hz[1]) > .5 * hz[1] + .5) continue;
        const again = across(bin, Math.round(vt[0] - .5) * w, 1, w, cx);
        if (!again) continue;
        const p = {x: again[0], y: vt[0], m: (again[1] + vt[1]) / 2, n: 1};
        const same = out.find(q => Math.abs(q.x - p.x) < 2 * p.m && Math.abs(q.y - p.y) < 2 * p.m);
        if (same) { const n = same.n; ['x', 'y', 'm'].forEach(k => { same[k] = (same[k] * n + p[k]) / (n + 1); }); same.n++; } else out.push(p);
      }
    }
    return out;
  }

  const sample = ({w, h, px}, x, y) => {  // between the pixels; outside: white
    const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
    const g = (i, j) => i < 0 || j < 0 || i >= w || j >= h ? 255 : px[j * w + i];
    return (g(x0, y0) * (1 - fx) + g(x0 + 1, y0) * fx) * (1 - fy) + (g(x0, y0 + 1) * (1 - fx) + g(x0 + 1, y0 + 1) * fx) * fy;
  };

  // [{text, tl, ex, ey}]: tl the code's corner in the picture, ex and ey its whole side along the row and down it
  function codes(img, read) {
    const bin = binary(img), ps = corners(bin, img.w, img.h), found = [], K = 5, Q = 4;  // pixels a module, white modules around
    for (const a of ps) {
      const near = ps.filter(b => b !== a && Math.max(a.m, b.m) < 1.5 * Math.min(a.m, b.m) + .5).map(b => ({x: b.x - a.x, y: b.y - a.y, d: Math.hypot(b.x - a.x, b.y - a.y) / a.m}))
        .filter(v => v.d > 10 && v.d < 75);
      for (const b of near) for (const c of near) {
        if (Math.max(b.d, c.d) > 1.25 * Math.min(b.d, c.d)) continue;
        const cos = (b.x * c.x + b.y * c.y) / (b.d * c.d * a.m * a.m), turn = b.x * c.y - b.y * c.x;
        if (Math.abs(cos) > .2 || turn <= 0) continue;
        const n = Math.max(21, 17 + 4 * Math.round(((b.d + c.d) / 2 + 7 - 17) / 4));  // modules a side: 21, 25, 29...
        const ex = {x: b.x / (n - 7), y: b.y / (n - 7)}, ey = {x: c.x / (n - 7), y: c.y / (n - 7)};  // one module along, one down
        const tl = {x: a.x - 3.5 * (ex.x + ey.x), y: a.y - 3.5 * (ex.y + ey.y)};
        if (found.some(f => Math.hypot(f.tl.x - tl.x, f.tl.y - tl.y) < 4 * a.m)) continue;
        const side = (n + 2 * Q) * K, data = new Uint8ClampedArray(side * side * 4).fill(255);
        for (let j = Q * K; j < side - Q * K; j++) for (let i = Q * K; i < side - Q * K; i++) {  // set upright, alone on white
          const u = (i + .5) / K - Q, v = (j + .5) / K - Q, o = (j * side + i) * 4;
          data[o] = data[o + 1] = data[o + 2] = sample(img, tl.x + u * ex.x + v * ey.x - .5, tl.y + u * ex.y + v * ey.y - .5);
        }
        const r = read(data, side, side);
        if (r && r.data) found.push({text: r.data, tl, ex: {x: ex.x * n, y: ex.y * n}, ey: {x: ey.x * n, y: ey.y * n}});
      }
    }
    return found;
  }

  // the signing sheet's columns, in points from its left edge (as core.sign_layout), then its signature boxes from the row's code
  const ROW = 36, QR = 26, PAD = 5;
  function boxes(rtl, n) {
    const W = n > 3 ? 841.89 : 595.28, inner = W - 60, sw = n === 1 ? 120 : Math.max(64, Math.min(110, (inner - 26 - 36 - 54 - 170) / n));
    const cols = [26, 36, inner - 26 - 36 - 54 - sw * n, 54, ...Array(n).fill(sw)];
    let x = rtl ? W - 30 : 30;
    const at = cols.map(c => { const from = rtl ? x - c : x; x += rtl ? -c : c; return [from, from + c]; }), qx = at[1][0] + PAD;
    return at.slice(4).map(([a, b]) => [a - qx, b - qx]);
  }

  // one box of a row: {ink: the share of dark pixels, its edges left out, pic: {w, h, px} the box itself}
  function box(img, code, [u0, u1]) {
    const mu = (u1 - u0) * .12, mv = ROW * .14, a = u0 + mu, b = u1 - mu, c = -PAD + mv, d = ROW - PAD - mv;
    const k = Math.max(1, Math.min(3, Math.hypot(code.ex.x, code.ex.y) / QR)), w = Math.round((b - a) * k), h = Math.round((d - c) * k), px = new Uint8Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const u = (a + (i + .5) / k) / QR, v = (c + (j + .5) / k) / QR;
      px[j * w + i] = sample(img, code.tl.x + u * code.ex.x + v * code.ey.x - .5, code.tl.y + u * code.ex.y + v * code.ey.y - .5);
    }
    const paper = Uint8Array.from(px).sort()[Math.floor(px.length * .8)];  // the paper's own shade, shadows and all
    return {ink: px.reduce((s, p) => s + (p < paper * .6), 0) / px.length, pic: {w, h, px}};
  }

  return {codes, boxes, box};
})();
if (typeof module !== 'undefined') module.exports = Papers;
