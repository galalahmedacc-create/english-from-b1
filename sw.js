const CACHE = 'english-v8';
const ASSETS = [
  './','./index.html','./style.css?v=3',
  './data-core.js?v=6','./data-b1.js?v=6','./data-b1b.js?v=6','./data-b2b.js?v=6','./data-b2.js?v=6','./data-c1.js?v=6','./data-c2.js?v=6',
  './data-diag.js?v=6','./data-shadow.js?v=6','./data-listen.js?v=6','./course.js?v=6',
  './app-core.js?v=6','./app-ui.js?v=6','./app-diag.js?v=6','./app-extra.js?v=6','./app-practice.js?v=6','./app.js?v=6',
  './manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res && res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
    return res;
  }).catch(() => caches.match('./index.html'))));
});
