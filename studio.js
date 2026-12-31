// The certificate editor, the same in the app and on the dashboard: every element is a picture of its own on the page, exactly as it
// will print, moved and stretched under the pointer; nothing is written over the design. The page that opens it gives:
//   root, lang ('ar', 'fr', 'en'), page [width, height] in points, layout {key: {x, y, size, w...}} ((x, y): the element's centre),
//   names {key: label} (what can be placed), fonts [[value, label]], background (its node, as wide as the page),
//   draw({key: element}, scale) -> {key: {node, dx, dy, w, h}} (pictures and their place from the element's centre, in points; none: nothing to print),
//   changed(layout), addImage() -> {w, ar, file...} or null, fontNote(font) -> text (optional), aside (a node under the panel, optional).
(function () {
  const WORDS = {
    ar: {undo: 'تراجع (Ctrl+Z)', redo: 'إعادة (Ctrl+Y)', zoomIn: 'تكبير', zoomOut: 'تصغير', fit: 'ملاءمة الصفحة', add: 'إضافة عنصر', addD: 'انقر العنصر أو اسحبه إلى الشهادة.', text: 'نص حر', image: 'صورة (شعار، توقيع، ختم)',
      placed: 'العناصر على الشهادة', none: 'لا عنصر بعد: أضف الاسم أولاً.', pick: 'اختر عنصراً من الشهادة لتعديله', many: n => n + ' عناصر محددة', font: 'الخط', dflt: 'الخط الافتراضي', size: 'حجم الخط', smaller: 'أصغر', bigger: 'أكبر', color: 'اللون', bold: 'عريض',
      right: 'محاذاة لليمين', center: 'توسيط النص', left: 'محاذاة لليسار', midH: 'توسيط أفقي على الصفحة', midV: 'توسيط عمودي على الصفحة', copy: 'نسخ العنصر (Ctrl+D)', del: 'حذف (Delete)', brush: 'نسخ التنسيق: انقر بعده نصاً آخر ليأخذ الخط والحجم واللون',
      front: 'إلى الأمام', back: 'إلى الخلف', exact: 'ضبط دقيق', x: 'أفقي X', y: 'عمودي Y', w: 'عرض الإطار', side: 'ضلع الرمز', width: 'العرض', lines: 'عدد الأسطر', digits: 'الأرقام', latin: '2026', arabic: '٢٠٢٦', date: 'صيغة التاريخ',
      long: '25 أكتوبر 2026', words: 'النص', gender: 'صيغة حسب الجنس: {حضر|حضرت} تُكتب «حضر» للذكور و«حضرت» للإناث.', shrink: 'النص الأطول من الإطار يُصغَّر وحده ليبقى داخله.', gone: 'لم يعد يُطبع', img: 'صورة',
      help: 'اسحب للتحريك · المقابض للحجم والعرض · Shift لتحديد عدة عناصر · الأسهم للتحريك الدقيق · Ctrl أثناء السحب يوقف الالتصاق'},
    fr: {undo: 'Annuler (Ctrl+Z)', redo: 'Rétablir (Ctrl+Y)', zoomIn: 'Agrandir', zoomOut: 'Réduire', fit: 'Ajuster la page', add: 'Ajouter un élément', addD: 'Cliquez sur l’élément ou faites-le glisser sur l’attestation.', text: 'Texte libre', image: 'Image (logo, signature, cachet)',
      placed: 'Éléments sur l’attestation', none: 'Aucun élément : commencez par le nom.', pick: 'Choisissez un élément sur l’attestation pour le modifier', many: n => n + ' éléments sélectionnés', font: 'Police', dflt: 'Police par défaut', size: 'Taille', smaller: 'Plus petit', bigger: 'Plus grand', color: 'Couleur', bold: 'Gras',
      right: 'Aligner à droite', center: 'Centrer le texte', left: 'Aligner à gauche', midH: 'Centrer horizontalement sur la page', midV: 'Centrer verticalement sur la page', copy: 'Dupliquer (Ctrl+D)', del: 'Supprimer (Suppr)', brush: 'Copier la mise en forme : cliquez ensuite un autre texte',
      front: 'Avancer', back: 'Reculer', exact: 'Réglage précis', x: 'Horizontal X', y: 'Vertical Y', w: 'Largeur du cadre', side: 'Côté du code', width: 'Largeur', lines: 'Lignes', digits: 'Chiffres', latin: '2026', arabic: '٢٠٢٦', date: 'Format de la date',
      long: '25 octobre 2026', words: 'Texte', gender: 'Selon le genre : {inscrit|inscrite} s’écrit « inscrit » ou « inscrite ».', shrink: 'Un texte plus long que son cadre est réduit pour y tenir.', gone: 'n’est plus imprimé', img: 'Image',
      help: 'Glissez pour déplacer · poignées pour la taille et la largeur · Maj pour en choisir plusieurs · flèches pour un réglage fin · Ctrl pendant le glissement : sans aimant'},
    en: {undo: 'Undo (Ctrl+Z)', redo: 'Redo (Ctrl+Y)', zoomIn: 'Zoom in', zoomOut: 'Zoom out', fit: 'Fit the page', add: 'Add an element', addD: 'Click an element, or drag it onto the certificate.', text: 'Free text', image: 'Picture (logo, signature, stamp)',
      placed: 'Elements on the certificate', none: 'Nothing yet: start with the name.', pick: 'Choose an element on the certificate to change it', many: n => n + ' elements selected', font: 'Font', dflt: 'Default font', size: 'Size', smaller: 'Smaller', bigger: 'Bigger', color: 'Colour', bold: 'Bold',
      right: 'Align right', center: 'Centre the text', left: 'Align left', midH: 'Centre across the page', midV: 'Centre down the page', copy: 'Duplicate (Ctrl+D)', del: 'Delete (Del)', brush: 'Copy the style: then click another text',
      front: 'Forward', back: 'Backward', exact: 'Exact settings', x: 'Across X', y: 'Down Y', w: 'Box width', side: 'Side of the code', width: 'Width', lines: 'Lines', digits: 'Digits', latin: '2026', arabic: '٢٠٢٦', date: 'Date format',
      long: '25 October 2026', words: 'Text', gender: 'By gender: {he|she} prints one or the other.', shrink: 'A text longer than its box is made smaller to fit in it.', gone: 'no longer printed', img: 'Picture',
      help: 'Drag to move · handles for size and width · Shift to choose several · arrows for small steps · Ctrl while dragging: no snapping'},
  };
  const ICONS = {undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3', redo: 'M15 14l5-5-5-5M20 9H10a6 6 0 000 12h3', minus: 'M5 12h14', plus: 'M12 5v14M5 12h14', fit: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
    right: 'M4 6h16M10 12h10M6 18h14', center: 'M4 6h16M7 12h10M5 18h14', left: 'M4 6h16M4 12h10M4 18h14', midH: 'M12 3v18M6 8h12v8H6z', midV: 'M3 12h18M8 6h8v12H8z', copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
    del: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13', brush: 'M5 4h12v5H5zM17 6h3v6h-8v3M10 15h4v6h-4z', front: 'M12 19V5M6 11l6-6 6 6', back: 'M12 5v14M6 13l6 6 6-6', text: 'M5 6V4h14v2M12 4v16M9 20h6', img: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4', qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2M20 14v6h-4'};

  const h = (tag, props, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null) continue;
      if (k === 'style') n.style.cssText = v; else if (k in n) n[k] = v; else n.setAttribute(k, v);
    }
    n.append(...kids.flat().filter(x => x != null && x !== false));
    return n;
  };
  const icon = name => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS(s.namespaceURI, 'path');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ic'); s.setAttribute('aria-hidden', 'true');
    p.setAttribute('d', ICONS[name]); s.append(p);
    return s;
  };
  const isImg = k => k.startsWith('img'), isFree = k => k.startsWith('txt'), isText = k => k !== 'qr' && !isImg(k);
  const round = v => Math.round(v * 10) / 10;

  window.Studio = function (o) {
    const W = WORDS[o.lang] || WORDS.ar, [PW, PH] = o.page;
    let layout = o.layout, sel = [], brush = null, zoom = 0, fitted = true, stamp = 0, shown = null;
    let past = [JSON.stringify(layout, (k, v) => k[0] === '_' ? undefined : v)], at = 0, lastTag = '', lastAt = 0;
    const nodes = new Map();  // key -> its element on the page; ._pic: its picture and what it was drawn from

    const label = k => isFree(k) ? (layout[k] || {}).text || W.text : isImg(k) ? W.img + ' ' + k.slice(3) : o.names[k] || k + ' — ' + W.gone;
    const size = k => { const f = layout[k]; return k === 'qr' ? [f.size, f.size] : isImg(k) ? [f.w, f.w * f.ar] : [f.w || 400, f.size * 1.4 * (f.lines || 1)]; };
    const boxOf = k => { const [w, t] = size(k), f = layout[k]; return [f.x - w / 2, f.y - t / 2, f.x + w / 2, f.y + t / 2]; };
    const defaults = k => k === 'qr' ? {size: 70} : {size: k.startsWith('name') ? 28 : 16, w: k.startsWith('name') ? 460 : 320, lines: 1, color: '#000000', font: '', bold: k.startsWith('name'), align: 'center'};
    const free = p => { let i = 1; while (layout[p + i]) i++; return p + i; };

    // ---- the page ----
    const lines = ['v', 'h'].map(c => h('i', {className: 'st-line ' + c, hidden: true})), band = h('i', {className: 'st-band', hidden: true});
    const pictures = h('div', {className: 'st-pics'}), paper = h('div', {className: 'st-page'}, o.background, pictures, ...lines, band), view = h('div', {className: 'st-view', tabIndex: -1}, h('div', {className: 'st-desk'}, paper));
    const bar = h('div', {className: 'st-bar', role: 'toolbar'}), panel = h('div', {className: 'st-panel'}), pct = h('span', {className: 'st-pct'});
    const tool = (name, run, on, off) => h('button', {type: 'button', className: 'st-t' + (on ? ' on' : ''), title: W[name], 'aria-label': W[name], 'aria-pressed': on == null ? null : String(!!on), disabled: !!off, onclick: run}, icon(name in ICONS ? name : 'text'));
    const zooms = h('div', {className: 'st-zoom', role: 'group'}, h('button', {type: 'button', className: 'st-t', title: W.zoomOut, 'aria-label': W.zoomOut, onclick: () => setZoom(zoom / 1.2)}, icon('minus')), pct,
      h('button', {type: 'button', className: 'st-t', title: W.zoomIn, 'aria-label': W.zoomIn, onclick: () => setZoom(zoom * 1.2)}, icon('plus')), h('button', {type: 'button', className: 'st-t', title: W.fit, 'aria-label': W.fit, onclick: () => fit()}, icon('fit')));
    o.root.replaceChildren(h('div', {className: 'studio'}, bar, h('div', {className: 'st-main'}, h('div', {className: 'st-stage'}, view, zooms), h('div', {className: 'st-side'}, panel, o.aside)), h('p', {className: 'st-help', textContent: W.help})));

    function setZoom(z, keep) {  // z: pixels a point
      const old = zoom, cx = view.scrollLeft + view.clientWidth / 2, cy = view.scrollTop + view.clientHeight / 2;
      zoom = Math.max(.25, Math.min(6, z)); fitted = !!keep;
      paper.style.width = PW * zoom + 'px'; paper.style.height = PH * zoom + 'px';
      pct.textContent = Math.round(zoom * 75) + '%';
      nodes.forEach((n, k) => { if (layout[k]) place(k); });
      if (old) { view.scrollLeft = cx * zoom / old - view.clientWidth / 2; view.scrollTop = cy * zoom / old - view.clientHeight / 2; }
    }
    function fit() {
      const w = view.clientWidth - 48, t = Math.max(260, innerHeight * .74) - 48;
      if (w > 0) setZoom(Math.min(w / PW, t / PH), true);
    }
    new ResizeObserver(() => { if (fitted || !zoom) fit(); }).observe(view);
    view.addEventListener('wheel', e => { if (e.ctrlKey || e.metaKey) { e.preventDefault(); setZoom(zoom * (e.deltaY < 0 ? 1.1 : 1 / 1.1)); } }, {passive: false});

    // ---- elements ----
    const place = k => {  // its box, and its picture where it was drawn, scaled with it until it is drawn again
      const n = nodes.get(k), f = layout[k], [w, t] = size(k), p = n._pic;
      n.style.left = (f.x - w / 2) / PW * 100 + '%'; n.style.top = (f.y - t / 2) / PH * 100 + '%';
      n.style.width = w / PW * 100 + '%'; n.style.height = t / PH * 100 + '%';
      n.classList.toggle('low', t * zoom < 34);
      if (!p) return;
      const r = isImg(k) ? f.w / p.of.w : f.size / p.of.size;
      p.node.style.left = (f.x + p.dx * r) / PW * 100 + '%'; p.node.style.top = (f.y + p.dy * r) / PH * 100 + '%';
      p.node.style.width = p.w * r / PW * 100 + '%'; p.node.style.height = p.h * r / PH * 100 + '%';
    };
    const plain = (k, v) => k[0] === '_' ? undefined : v;  // a picture in memory is not part of the layout's text
    const looks = k => { const {x, y, ...rest} = layout[k]; return stamp + JSON.stringify(rest, plain); };  // what its picture depends on: not its place
    let drawing = false;
    async function paint() {  // the pictures out of date, drawn together; what changes meanwhile is drawn next
      if (drawing) return;
      drawing = true;
      try {
        for (;;) {
          const old = Object.keys(layout).filter(k => nodes.has(k) && nodes.get(k)._of !== looks(k));
          if (!old.length) break;
          const was = Object.fromEntries(old.map(k => [k, looks(k)])), of = Object.fromEntries(old.map(k => [k, Object.assign({}, layout[k])]));
          const got = await o.draw(of, Math.min(4, Math.max(2, zoom * (window.devicePixelRatio || 1)))).catch(() => null);
          old.forEach(k => {
            const n = nodes.get(k), d = got && got[k];
            if (!n || !layout[k]) return;
            n._of = was[k];
            if (!got) return;  // could not be drawn now (no connection): the picture it had stays
            if (n._pic) n._pic.node.remove();
            n._pic = d ? Object.assign({of: of[k]}, d) : null;
            n.classList.toggle('blank', !d); n.dataset.name = d ? '' : label(k);  // nothing to print for this person: its name in grey, in its place
            if (d) { d.node.classList.add('st-pic'); pictures.append(d.node); }
            place(k);
          });
          stack();
        }
      } finally { drawing = false; }
    }
    const stack = () => Object.keys(layout).forEach((k, i) => { const n = nodes.get(k); if (n && n._pic) n._pic.node.style.zIndex = i; });  // the last placed is on top
    function sync() {  // the page as the layout says: elements made, removed, in their order
      for (const [k, n] of nodes) if (!layout[k]) { n.remove(); if (n._pic) n._pic.node.remove(); nodes.delete(k); }
      sel = sel.filter(k => layout[k]);
      const there = [...paper.querySelectorAll('.st-el')], moved = Object.keys(layout).some((k, i) => !nodes.has(k) || nodes.get(k) !== there[i]);
      Object.keys(layout).forEach(k => {
        let n = nodes.get(k);
        if (!n) {
          n = h('div', {className: 'st-el', onpointerdown: e => grab(e, k), onpointerenter: () => hot(k, true), onpointerleave: () => hot(k, false), ondblclick: () => { const i = panel.querySelector('textarea'); if (isFree(k) && i) { i.focus(); i.select(); } }});
          nodes.set(k, n);
        }
        if (moved) paper.insertBefore(n, lines[0]);
        n.setAttribute('aria-label', label(k));
        n.classList.toggle('on', sel.includes(k)); n.classList.toggle('one', sel.length === 1 && sel[0] === k);
        n.querySelectorAll('b').forEach(x => x.remove());
        if (sel.length === 1 && sel[0] === k) n.append(...[...(isText(k) ? ['e', 'w'] : []), 'nw', 'ne', 'sw', 'se'].map(c => h('b', {className: c, onpointerdown: e => stretch(e, k, c)})));
        place(k);
      });
      stack();
      paint();
    }
    const hot = (k, on) => { const n = nodes.get(k), r = panel.querySelector(`[data-row="${CSS.escape(k)}"]`); if (n) n.classList.toggle('hot', on); if (r) r.classList.toggle('hot', on); };
    function select(keys) { sel = keys; sync(); tools(); side(); }

    // ---- history ----
    function commit(tag) {  // a change made: kept to come back to (typing or nudging in one go counts as one), then said to the page
      const s = JSON.stringify(layout, plain), now = Date.now();
      if (s === past[at]) return;
      past.length = at + 1;
      if (tag && tag === lastTag && now - lastAt < 900 && at) past[at] = s; else { past.push(s); if (past.length > 100) past.shift(); at = past.length - 1; }
      lastTag = tag || ''; lastAt = now;
      o.changed(layout);
    }
    const pics = {};  // what a layout's text cannot hold (a picture just chosen, not saved yet), by element
    const back = i => {
      if (past[i] === undefined) return;
      Object.entries(layout).forEach(([k, f]) => Object.entries(f).forEach(([p, v]) => { if (p[0] === '_') (pics[k] = pics[k] || {})[p] = v; }));
      at = i; lastTag = ''; layout = JSON.parse(past[i]);
      Object.entries(pics).forEach(([k, p]) => { if (layout[k]) Object.assign(layout[k], p); });
      sync(); tools(); side(); o.changed(layout);
    };
    const change = (tag, only) => { sync(); if (!only) side(); tools(); commit(tag); };

    // ---- moving, stretching ----
    const point = e => { const r = paper.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * PW, (e.clientY - r.top) / r.height * PH]; };
    const follow = (e, move, end) => {  // until the pointer is let go
      const stop = ev => { removeEventListener('pointermove', move); removeEventListener('pointerup', stop); removeEventListener('pointercancel', stop); end(ev); };
      addEventListener('pointermove', move); addEventListener('pointerup', stop); addEventListener('pointercancel', stop);
    };
    function guides(box, others) {  // the shift that lines the box up with the page or another element, and the lines to show
      const near = 6 / zoom, out = [0, 0], show = [null, null];
      [0, 1].forEach(i => {
        const mine = [(box[i] + box[i + 2]) / 2, box[i], box[i + 2]], full = [PW, PH][i];
        const to = [full / 2, ...others.flatMap(b => [(b[i] + b[i + 2]) / 2, b[i], b[i + 2]]), 0, full];
        let best = near;
        to.forEach(t => mine.forEach(m => { const d = Math.abs(t - m); if (d < best - .01) { best = d; out[i] = t - m; show[i] = t; } }));
      });
      return [out, show];
    }
    const lay = show => lines.forEach((l, i) => { l.hidden = show[i] == null; if (show[i] != null) l.style[i ? 'top' : 'left'] = show[i] / [PW, PH][i] * 100 + '%'; });
    function grab(e, k) {
      if (e.button) return;
      e.preventDefault(); e.stopPropagation();
      view.focus({preventScroll: true});
      if (brush && isText(k)) { Object.assign(layout[k], brush); brush = null; sel = [k]; return change(); }
      if (e.shiftKey) return select(sel.includes(k) ? sel.filter(x => x !== k) : [...sel, k]);
      const several = sel.length > 1 && sel.includes(k);
      if (!sel.includes(k)) select([k]);
      const from = point(e), start = sel.map(x => [x, layout[x].x, layout[x].y]), others = Object.keys(layout).filter(x => !sel.includes(x)).map(boxOf);
      const all = sel.map(boxOf), box = [0, 1].map(i => Math.min(...all.map(b => b[i]))).concat([2, 3].map(i => Math.max(...all.map(b => b[i]))));
      let moved = false;
      follow(e, ev => {  // a click only selects: a hand's tremble must not move it (and outdate the certificates)
        if (!moved && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) < (e.pointerType === 'touch' ? 8 : 4)) return;
        moved = true; paper.classList.add('busy');
        let [dx, dy] = point(ev).map((v, i) => v - from[i]);
        if (ev.shiftKey) { if (Math.abs(dx) > Math.abs(dy)) dy = 0; else dx = 0; }  // straight
        const [[sx, sy], show] = ev.ctrlKey || ev.metaKey ? [[0, 0], [null, null]] : guides([box[0] + dx, box[1] + dy, box[2] + dx, box[3] + dy], others);
        lay(show);
        start.forEach(([x, ox, oy]) => { layout[x].x = round(ox + dx + sx); layout[x].y = round(oy + dy + sy); place(x); });
        values();
      }, () => { paper.classList.remove('busy'); lay([null, null]); if (moved) change(); else if (several) select([k]); });
    }
    function stretch(e, k, c) {
      if (e.button) return;
      e.preventDefault(); e.stopPropagation();
      const f = layout[k], was = Object.assign({}, f), b = boxOf(k), mid = isText(k) && (f.align || 'center') === 'center';  // centred text grows on both sides: it stays centred
      const right = c.includes('e'), down = c.includes('s'), side = c.length === 1, w0 = b[2] - b[0], h0 = b[3] - b[1];
      let moved = false;
      follow(e, ev => {
        const [x, y] = point(ev);
        moved = true; paper.classList.add('busy');
        const far = mid ? was.x : right ? b[0] : b[2], w = Math.abs(x - far) * (mid ? 2 : 1);
        if (side) f.w = Math.round(Math.max(30, w));
        else {
          const fy = mid ? was.y : down ? b[1] : b[3], r = Math.max(.05, Math.max(w / w0, Math.abs(y - fy) * (mid ? 2 : 1) / h0));
          if (isImg(k)) f.w = round(Math.max(8, was.w * r));
          else { f.size = Math.max(k === 'qr' ? 20 : 5, k === 'qr' ? Math.round(was.size * r) : round(was.size * r)); if (isText(k)) f.w = Math.round(Math.max(30, (was.w || 400) * f.size / was.size)); }
        }
        if (!mid) {  // the opposite side, or corner, does not move
          const [nw, nh] = size(k);
          f.x = round(right ? b[0] + nw / 2 : b[2] - nw / 2);
          if (!side) f.y = round(down ? b[1] + nh / 2 : b[3] - nh / 2);
        }
        place(k); paint(); values();
      }, () => { paper.classList.remove('busy'); if (moved) change(); });
    }
    paper.addEventListener('pointerdown', e => {  // the bare page: nothing chosen, or a rectangle that chooses what it touches
      if (e.button) return;
      brush = null; view.focus({preventScroll: true});
      if (sel.length) select([]);
      if (e.pointerType === 'touch') return;
      e.preventDefault();
      const [x0, y0] = point(e);
      let r = null;
      follow(e, ev => {
        const [x, y] = point(ev);
        r = [Math.min(x, x0), Math.min(y, y0), Math.max(x, x0), Math.max(y, y0)];
        band.hidden = false;
        band.style.cssText = `left:${r[0] / PW * 100}%;top:${r[1] / PH * 100}%;width:${(r[2] - r[0]) / PW * 100}%;height:${(r[3] - r[1]) / PH * 100}%`;
      }, () => { band.hidden = true; if (r) select(Object.keys(layout).filter(k => { const b = boxOf(k); return b[0] < r[2] && b[2] > r[0] && b[1] < r[3] && b[3] > r[1]; })); });
    });

    // ---- adding, copying, removing ----
    function add(k, x = PW / 2, y = PH / 2) {
      if (k === 'txt') k = free('txt');
      layout[k] = Object.assign(defaults(k), {x: round(x), y: round(y)}, isFree(k) ? {text: W.text} : {});
      sel = [k]; change();
      if (isFree(k)) { const i = panel.querySelector('textarea'); if (i) { i.focus(); i.select(); } }
    }
    async function addImage() {
      const f = await o.addImage();
      if (!f) return;
      const k = free('img');
      layout[k] = Object.assign({w: 120}, f, {x: round(f.x || PW / 2), y: round(f.y || PH / 2)});
      sel = [k]; change();
    }
    const drop = () => { if (!sel.length) return; sel.forEach(k => { delete layout[k]; }); sel = []; change(); };
    const twin = () => {  // free texts and pictures: the others are on a certificate once
      const made = sel.filter(k => isFree(k) || isImg(k)).map(k => { const n = free(k.slice(0, 3)); layout[n] = Object.assign({}, layout[k], {x: round(layout[k].x + 12), y: round(layout[k].y + 12)}); return n; });
      if (made.length) { sel = made; change(); }
    };
    const order = up => {
      const keys = Object.keys(layout), rest = keys.filter(k => !sel.includes(k)), i = keys.indexOf(sel[0]), j = rest.filter(k => keys.indexOf(k) < i).length + (up ? 1 : -1);
      rest.splice(Math.max(0, j), 0, ...sel);
      const was = Object.assign({}, layout);
      keys.forEach(k => delete layout[k]);
      rest.forEach(k => { layout[k] = was[k]; });
      change();
    };
    const middle = i => { sel.forEach(k => { layout[k]['xy'[i]] = round([PW, PH][i] / 2); }); change(); };
    const set = (p, v, tag, only) => { sel.filter(isText).forEach(k => { layout[k][p] = v; }); change(tag, only); };

    // ---- the bar over the page: what is changed most ----
    function tools() {
      const texts = sel.filter(isText), f = layout[texts[0]], gap = () => h('i', {className: 'st-gap'});
      const kids = [tool('undo', () => back(at - 1), null, !at), tool('redo', () => back(at + 1), null, at >= past.length - 1), gap()];
      if (!sel.length) kids.push(h('span', {className: 'st-hint', textContent: W.pick}));
      else {
        if (sel.length > 1) kids.push(h('b', {className: 'st-name', textContent: W.many(sel.length)}));
        if (f) {
          const fonts = o.fonts.some(([v]) => v === (f.font || '')) || !f.font ? o.fonts : [[f.font, f.font], ...o.fonts];
          const num = h('input', {type: 'number', className: 'st-size', min: 4, max: 400, step: 1, value: f.size, title: W.size, 'aria-label': W.size, onchange: e => { const v = Number(e.target.value); if (v >= 4) set('size', Math.min(400, v)); }});
          const step = d => () => { sel.filter(isText).forEach(k => { layout[k].size = Math.max(4, Math.round(layout[k].size) + d); }); change('size'); };
          kids.push(h('select', {className: 'st-font', title: W.font, 'aria-label': W.font, onchange: e => set('font', e.target.value)}, h('option', {value: '', textContent: W.dflt}), ...fonts.map(([v, n]) => h('option', {value: v, textContent: n, selected: v === f.font}))),
            h('span', {className: 'st-step'}, h('button', {type: 'button', className: 'st-t', title: W.smaller, 'aria-label': W.smaller, onclick: step(-1)}, icon('minus')), num, h('button', {type: 'button', className: 'st-t', title: W.bigger, 'aria-label': W.bigger, onclick: step(1)}, icon('plus'))),
            h('label', {className: 'st-color', title: W.color}, h('input', {type: 'color', value: f.color || '#000000', 'aria-label': W.color, oninput: e => { sel.filter(isText).forEach(k => { layout[k].color = e.target.value; }); sync(); commit('color'); }})),
            h('button', {type: 'button', className: 'st-t st-b' + (f.bold ? ' on' : ''), title: W.bold, 'aria-label': W.bold, 'aria-pressed': String(!!f.bold), onclick: () => set('bold', !f.bold), textContent: 'B'}),
            ...['right', 'center', 'left'].map(v => tool(v, () => set('align', v), (f.align || 'center') === v)), gap());
        }
        kids.push(tool('midH', () => middle(0)), tool('midV', () => middle(1)), gap());
        if (f && sel.length === 1) kids.push(tool('brush', () => { brush = brush ? null : Object.fromEntries(['size', 'color', 'font', 'bold', 'align', 'digits'].filter(p => p in f).map(p => [p, f[p]])); tools(); }, !!brush));
        if (sel.some(k => isFree(k) || isImg(k))) kids.push(tool('copy', twin));
        kids.push(tool('front', () => order(true)), tool('back', () => order(false)), tool('del', drop));
      }
      paper.classList.toggle('brush', !!brush);
      const had = bar.contains(document.activeElement) && document.activeElement.getAttribute('aria-label');  // the button pressed keeps the keyboard
      bar.replaceChildren(...kids);
      if (had) { const b = [...bar.querySelectorAll('[aria-label]')].find(x => x.getAttribute('aria-label') === had); if (b) b.focus({preventScroll: true}); }
    }

    // ---- the panel: what is on the certificate, what can be added, exact values ----
    const values = () => { const f = layout[sel[0]]; if (f) panel.querySelectorAll('[data-p]').forEach(i => { if (i !== document.activeElement && f[i.dataset.p] != null) i.value = f[i.dataset.p]; }); };
    function side() {
      const k = sel.length === 1 ? sel[0] : null, f = k && layout[k], kids = [];
      if (f) {
        const num = (p, name, min) => h('label', {}, name, (() => { const i = h('input', {type: 'number', step: 1, min, value: f[p] == null ? (p === 'lines' ? 1 : '') : f[p], oninput: e => { const v = Number(e.target.value); if (e.target.value === '' || !Number.isFinite(v) || (min != null && v < min)) return; f[p] = v; change(p, true); }}); i.dataset.p = p; return i; })());
        const pick = (p, name, opts) => h('label', {}, name, h('select', {onchange: e => { f[p] = e.target.value; change(); }}, ...opts.map(([v, n]) => h('option', {value: v, textContent: n, selected: (f[p] || opts[0][0]) === v}))));
        const note = h('small', {className: 'bad'});
        if (isText(k) && f.font && o.fontNote) o.fontNote(f.font).then(x => { note.textContent = x || ''; }).catch(() => {});
        kids.push(h('section', {}, h('h3', {dir: 'auto', textContent: label(k)}),
          isFree(k) ? [h('textarea', {rows: 2, dir: 'auto', value: f.text || '', 'aria-label': W.words, oninput: e => { f.text = e.target.value; change('text', true); }}), h('small', {textContent: W.gender})] : null,
          h('div', {className: 'st-grid'}, num('x', W.x), num('y', W.y), ...(k === 'qr' ? [num('size', W.side, 20)] : isImg(k) ? [num('w', W.width, 5)] : [num('w', W.w, 20), num('lines', W.lines, 1),
            pick('digits', W.digits, [['latin', W.latin], ['arabic', W.arabic]]), k === 'issue_date' ? pick('datefmt', W.date, [['short', '25/10/2026'], ['long', W.long]]) : null])), note,
          isText(k) ? h('small', {textContent: W.shrink}) : null));
      }
      const chip = (key, name, run) => {  // pressed: in the middle of the page; dragged: where it is let go
        let dragged = false;
        return h('button', {type: 'button', className: 'st-add', onclick: () => { if (!dragged) run(); }, onpointerdown: e => {
          dragged = false;
          if (e.button || !key) return;
          const ghost = h('span', {className: 'st-ghost', textContent: name});
          follow(e, ev => {
            if (!dragged && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) < 6) return;
            if (!dragged) { dragged = true; document.body.append(ghost); }
            ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
          }, ev => { ghost.remove(); const [x, y] = point(ev); if (dragged && x > 0 && y > 0 && x < PW && y < PH) add(key, x, y); });
        }}, icon(key === 'qr' ? 'qr' : key ? 'text' : 'img'), name);
      };
      const on = Object.keys(layout);
      kids.push(h('section', {}, h('h3', {textContent: W.placed}), on.length ? h('div', {className: 'st-rows'}, ...on.slice().reverse().map(x => {
        const b = h('button', {type: 'button', className: 'st-row' + (sel.includes(x) ? ' on' : ''), dir: 'auto', onclick: e => select(e.shiftKey ? sel.includes(x) ? sel.filter(y => y !== x) : [...sel, x] : [x]), onpointerenter: () => hot(x, true), onpointerleave: () => hot(x, false)},
          icon(x === 'qr' ? 'qr' : isImg(x) ? 'img' : 'text'), h('span', {textContent: label(x)}));
        b.dataset.row = x;
        return b;
      })) : h('p', {className: 'muted', textContent: W.none})),
      h('section', {}, h('h3', {textContent: W.add}), h('small', {textContent: W.addD}), h('div', {className: 'st-adds'}, ...Object.entries(o.names).filter(([x]) => !layout[x]).map(([x, n]) => chip(x, n, () => add(x))),
        chip('txt', W.text, () => add('txt')), chip('', W.image, addImage))));
      panel.replaceChildren(...kids);
      if (k && k !== shown) panel.parentNode.scrollTop = 0;  // another element chosen: its settings in view
      shown = k;
    }

    // ---- keyboard: while the editor is on screen and nothing is being typed ----
    const keys = e => {
      if (!o.root.isConnected) return document.removeEventListener('keydown', keys);
      if (!o.root.offsetParent || document.querySelector('dialog[open]') || ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      const c = e.ctrlKey || e.metaKey, key = e.key.toLowerCase(), d = e.shiftKey ? 10 : 1;
      const mv = {arrowleft: [-d, 0], arrowright: [d, 0], arrowup: [0, -d], arrowdown: [0, d]}[key];
      const run = c && key === 'z' && !e.shiftKey ? () => back(at - 1) : c && (key === 'y' || key === 'z') ? () => back(at + 1) : c && key === 'a' ? () => select(Object.keys(layout))
        : c && key === 'd' ? twin : c ? null : !sel.length ? null : key === 'delete' || key === 'backspace' ? drop : key === 'escape' ? () => { brush = null; select([]); }
        : mv ? () => { sel.forEach(k => { layout[k].x = round(layout[k].x + mv[0]); layout[k].y = round(layout[k].y + mv[1]); }); change('nudge'); } : null;
      if (run) { e.preventDefault(); run(); }
    };
    document.addEventListener('keydown', keys);

    sync(); tools(); side(); fit();
    return {
      get layout() { return layout; },
      set(l) { layout = l; sel = []; change(); },  // another layout in its place (a preset): undone like any change
      redraw() { stamp++; paint(); },  // shown for someone else
    };
  };
})();
