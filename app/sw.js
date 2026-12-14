const CACHE_NAME = 'palmaestro-pwa-v4';
const PRECACHE_URLS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon.svg',
  '../theme/palmaestro-theme.css',
  '../theme/palmaestro-tour.js',
  '../apps/cubicacion/index.html',
  '../apps/cubicacion/styles.css',
  '../apps/cubicacion/app.js',
  '../apps/dimensionador/index.html',
  '../apps/dimensionador/styles.css',
  '../apps/dimensionador/app.js',
  '../apps/tarifario/index.html',
  '../apps/tarifario/styles.css',
  '../apps/tarifario/app.js',
  '../apps/glosario/index.html',
  '../apps/glosario/styles.css',
  '../apps/glosario/app.js',
  '../apps/cachai-o-no.html',
  '../apps/cachai-o-no-data/preguntas.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS).catch(() => {}))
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
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // No cachear llamadas de API externas (Render descargador, Meta, etc.)
  if (url.origin !== self.location.origin) return;

  // Network-first para HTML, JSON, JS y CSS (siempre muestra novedades al instante y cae a caché si no hay señal)
  if (
    req.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.json') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.css')
  ) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((m) => m || caches.match('./index.html')))
    );
    return;
  }

  // Stale-while-revalidate para CSS, JS e imágenes
  event.respondWith(
    caches.match(req).then((cached) => {
      const net = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || net;
    })
  );
});
