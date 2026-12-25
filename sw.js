const CACHE = 'english-v11';
const V = '?v=11';
const FILES = [
  'index.html','style.css','data-core.js','data-b1.js','data-b1b.js','data-b1c.js',
  'data-b2.js','data-b2b.js','data-b2c.js','data-c1.js','data-c2.js','data-diag.js',
  'data-shadow.js','data-i18n.js','data-listen.js','data-listen2.js','course.js',
  'app-core.js','app-ui.js','app-diag.js','app-extra.js','app-practice.js','app.js',
  'manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'
];
const ASSETS = ['./'].concat(FILES.map(f => './' + f + (f.endsWith('.png') || f.endsWith('.webmanifest') ? '' : V)));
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
