const CACHE_NAME = 'bikeinhouse-v10-loja';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './privacidade.html',
  './icon-512.png',
  './assets/musica-bikeinhouse.mp3',
  './assets/loja/logo-bikeinhouse-crop.jpg',
  './assets/loja/on-cloudmonster-3.jpg',
  './assets/loja/olympikus-corre-grafeno-3.jpg',
  './assets/loja/on-cloudsurfer-2.jpg',
  './assets/loja/camiseta-columbia.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
  );
});
