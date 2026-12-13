const CACHE_NAME = 'bublyashik-v2';
const ASSETS = [
  './', './index.html', './manifest.json',
  './icons/icon-192.png', './icons/icon-512.png',
  './images/1797099853872.png', './images/1797099894311.png',
  './images/1797099941122.png', './images/1797099975369.png',
  './images/1797100004782.png', './images/1797100028058.png',
  './images/1797100097030.png', './images/1797100128139.png',
  './images/1797100157215.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
