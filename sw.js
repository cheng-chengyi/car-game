/* 你的權利・我來守護 PWA service worker */
const CACHE = 'car-game-v100';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'icon-maskable.svg'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (e.request.url.includes('_v=')) { e.respondWith(fetch(e.request,{cache:'no-store'})); return; }
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
self.addEventListener('message',(e)=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting();});
