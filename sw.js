// Pages come from the network first; the last copy is kept, so a page already opened once (the scanning page at an event,
// above all) still opens when the connection drops or is too slow. A file whose address names its version is answered from
// its copy at once: the library of a CDN never changes, ours (?v=) is looked at again behind it. Calls to Google are never cached.
const CACHE = 'shawahid-v10';
const SLOW = 4000;  // ms a page waits for the network before its last copy opens
const QR = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
const KEEP = ['scan.html', 'reg.html', 'me.html', 'ui.css?v=6', 'ui.js?v=9', 'ask.js?v=1', QR];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(KEEP.map(u => c.add(u).catch(() => {})))));  // one missing never stops the others
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url), own = url.origin === location.origin, page = e.request.mode === 'navigate';
  if (e.request.method !== 'GET' || !(own || ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com'].includes(url.hostname))) return;
  const key = page ? url.origin + url.pathname : e.request;  // one copy of a page, whatever certificate its address asks for
  const kept = () => caches.match(key);
  // a page asks the server each time (GitHub lets browsers keep it 10 minutes): just published, it is the new one
  const net = () => (page ? fetch(e.request.url, {cache: 'no-cache', credentials: 'same-origin'}) : fetch(e.request)).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
    return res;
  });
  if (!own) return e.respondWith(kept().then(hit => hit || net()));
  const got = net();
  e.waitUntil(got.catch(() => {}));
  if (!page && url.searchParams.has('v')) return e.respondWith(kept().then(hit => hit || got));
  const late = new Promise(ok => setTimeout(ok, SLOW)).then(kept).then(hit => hit || got);
  e.respondWith(Promise.race([got, late]).catch(kept));
});
