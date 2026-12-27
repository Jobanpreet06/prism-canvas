// Service worker: keeps a copy of the app so it opens without the server
const CACHE = 'prism-v25';
const FILES = ['./', 'style.css', 'js/main.js', 'js/camera.js', 'js/storage.js', 'js/export.js', 'js/quadtree.js', 'js/crdt.js', 'js/tokens.js', 'js/snapping.js', 'js/starter.js', 'js/variables.js', 'js/cursors.js', 'js/render-worker.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

// Use the server when it is running, otherwise the saved copy
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
