const CACHE = 'ironlog-929a6ab065e5';
const FILES = ["./","./assets/index-dLhPxsNw.css","./assets/index-kvDwy6sf.js","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('ironlog-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(caches.open(CACHE).then(c => c.match(new URL('./index.html', self.registration.scope).href, {ignoreVary:true})).then(hit => hit || fetch(e.request))); return;
  }
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, {ignoreVary:true})).then(hit => hit || fetch(e.request)));
});