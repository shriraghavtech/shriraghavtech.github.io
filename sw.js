/* ============================================================
   SHRI RAGHAV TECH — PROGRESSIVE WEB APP SERVICE WORKER
   Provides standalone app caching, fast asset loading, and
   reliable offline fallback across all site pages.
   ============================================================ */

const CACHE_NAME = 'srt-pwa-v3';
const OFFLINE_URL = './offline.html';

const CORE_ASSETS = [
  './',
  './index.html',
  './services.html',
  './diagnostics.html',
  './contact.html',
  './drivers-warranty.html',
  './reviews.html',
  './about.html',
  './privacy-policy.html',
  './keyboard-customizer.html',
  './mouse-customizer.html',
  './ram-storage.html',
  './hardware-diagnostics.html',
  './offline.html',
  './manifest.json',
  './styles/apple-glass.css',
  './styles/grid-system.css',
  './js/ram-storage-3d-engine.js',
  './js/tricolor-chakra-bg.js',
  './js/side-info-drawer.js',
  './js/side-shortcut-badges.js',
  './assets/favicons/new logo.png',
  './assets/favicons/android-chrome-512x512.png',
  './assets/favicons/apple-touch-icon.png',
  './assets/favicons/favicon-32x32.png',
  './assets/images/Shri 1.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        CORE_ASSETS.map((asset) =>
          cache.add(new Request(asset, { cache: 'reload' })).catch(() => null)
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests: Network-first with cached page & offline fallback
  if (request.mode === 'navigate' || (request.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          const offlineFallback = await caches.match(OFFLINE_URL);
          return offlineFallback || caches.match('./index.html');
        })
    );
    return;
  }

  // Static local assets: Stale-while-revalidate
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
