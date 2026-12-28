const CACHE_NAME = 'sbb-3d-v3';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/logo.png',
  '/icon-192.png',
  '/icon-512.png',
  '/images/dosa.jpg',
  '/images/idli.jpg',
  '/images/vada.jpg',
  '/images/pongal.jpg',
  '/images/coffee.jpg',
  '/images/chutney.jpg',
  '/images/veg-pulav.png',
  '/images/veg-biryani.png',
  '/images/pulihora.png',
  '/images/curd-rice.png',
  '/images/andhra-meals.png',
  '/images/maharashtra-thali.png',
  '/images/chapathi.png',
  '/images/parota.png',
  '/images/veg-fried-rice.png',
  '/images/gobi-fried-rice.png',
  '/images/mixed-fried-rice.png',
  '/images/mushroom-fried-rice.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
