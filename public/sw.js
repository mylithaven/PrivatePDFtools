// Service worker template. During `vite build`, vite.config.ts replaces
// CACHE_NAME with a SHA-256 content hash of built files and PRECACHE_URLS
// with only the main app shell URLs. Tool chunks are cached on first use.
const CACHE_NAME = 'private-toolkit-dev-v1';
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.ico',
  '/icon.svg',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/pwa-maskable-512x512.png',
  '/apple-touch-icon.png',
];

function normalizeNavigationKey(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          PRECACHE_URLS.map((url) =>
            cache.add(url).catch(() => undefined)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('private-toolkit-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'GET_CACHE_NAME' && event.ports?.[0]) {
    event.ports[0].postMessage({ cacheName: CACHE_NAME });
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/sw.js') return;

  // Large local OCR assets live in "toolkit-ocr-v1" and are saved only by the
  // "Make OCR available offline" button. Read if cached; never store here.
  if (url.pathname.startsWith('/tesseract/')) {
    event.respondWith(
      caches.open('toolkit-ocr-v1').then((cache) =>
        cache.match(request).then((cached) => cached || fetch(request))
      )
    );
    return;
  }

  // PDF.js WASM decoders are saved into "toolkit-ocr-v1" by "Make OCR available offline"
  // so they survive app-shell cache upgrades. Check toolkit-ocr-v1 first, then CACHE_NAME, then network.
  if (url.pathname.startsWith('/pdfjs-wasm/')) {
    event.respondWith(
      caches.open('toolkit-ocr-v1').then((ocrCache) =>
        ocrCache.match(request).then((ocrCached) => {
          if (ocrCached) return ocrCached;
          return caches
            .open(CACHE_NAME)
            .then((appCache) => appCache.match(request))
            .then((appCached) => appCached || fetch(request));
        })
      )
    );
    return;
  }

  // Large local ML model & ONNX Runtime assets live in "toolkit-models-v1" and are
  // saved only by the "Download model" button. Read if cached; never store here.
  if (url.pathname.startsWith('/models/') || url.pathname.startsWith('/ort/')) {
    event.respondWith(
      caches.open('toolkit-models-v1').then((cache) =>
        cache.match(request).then((cached) => cached || fetch(request))
      )
    );
    return;
  }

  // Navigation requests: network-first, caching each page under its own URL.
  if (request.mode === 'navigate') {
    const navKey = normalizeNavigationKey(url.pathname);
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(navKey, copy));
          }
          return response;
        })
        .catch(() =>
          caches.open(CACHE_NAME).then((cache) =>
            cache.match(navKey).then((exact) => {
              if (exact) return exact;
              if (navKey !== '/') {
                return cache.match(`${navKey}/index.html`).then(
                  (nested) => nested || cache.match('/index.html') || cache.match('/')
                );
              }
              return cache.match('/index.html') || cache.match('/');
            })
          )
        )
    );
    return;
  }

  // Static assets, lazy tool chunks, workers, and WASM: cache-first in CACHE_NAME,
  // caching on first use. (/tesseract/, /pdfjs-wasm/, /models/, and /ort/ are handled above.)
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(request).then((cached) => {
        if (cached) return cached;
        return caches.match(request).then((otherCached) => {
          if (otherCached) return otherCached;
          return fetch(request).then((response) => {
            if (response.ok && response.type === 'basic') {
              cache.put(request, response.clone());
            }
            return response;
          });
        });
      })
    )
  );
});
