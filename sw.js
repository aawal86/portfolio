/* Portfolio offline-first service worker.
 * Pre-caches the complete local portfolio, documents and supporting assets.
 * External services (for example Google Translate) remain online-only.
 */
const CACHE_PREFIX = 'portfolio-';
const CACHE_NAME = CACHE_PREFIX + 'v7';
const APP_SHELL = [
  './',
  './index.html',
  './documents.html',
  './manifest.webmanifest',
  './offline-status.js',
  './icons/icon.svg',
  './assets/images/profile.jpg',
  './assets/images/g4s.jpg',
  './assets/images/iffco.png',
  './assets/images/fab.jpg',
  './assets/images/etisalat.svg',
  './assets/images/fgb.jpg',
  './assets/icons/phone.svg',
  './assets/icons/whatsapp.svg',
  './assets/icons/gmail.svg',
  './assets/icons/linkedin.svg',
  './assets/documents/google-digital-marketing.pdf',
  './assets/documents/iffco-appreciation.pdf',
  './assets/documents/g4s-appreciation.pdf',
  './assets/documents/basic-computer-course.pdf',
  './assets/documents/basic-hardware-course.pdf',
  './assets/documents/basic-network-course.pdf'
];

const STATIC_DESTINATIONS = new Set([
  'style', 'script', 'image', 'font', 'manifest', 'worker', 'sharedworker'
]);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Cache each asset independently so one missing optional file cannot
    // prevent the Service Worker from installing.
    await Promise.allSettled(APP_SHELL.map(async path => {
      const response = await fetch(path, { cache: 'reload' });
      if (response.ok) await cache.put(path, response);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // Never cache API or dynamic execution endpoints.
  if (/\/api(?:\/|$)|\/exec(?:\/|$)/i.test(url.pathname)) return;

  const isPdf = url.pathname.toLowerCase().endsWith('.pdf');
  const isStatic = STATIC_DESTINATIONS.has(request.destination) || isPdf;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request);
        if (response && response.ok) await cache.put(request, response.clone());
        return response;
      } catch (error) {
        return await cache.match(request)
          || await cache.match('./' + url.pathname.split('/').pop())
          || await cache.match('./index.html')
          || await cache.match('./');
      }
    })());
    return;
  }

  if (!isStatic) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) {
      // Refresh in the background when connectivity is available.
      event.waitUntil(fetch(request).then(response => {
        if (response && response.ok) return cache.put(request, response);
      }).catch(() => {}));
      return cached;
    }
    try {
      const response = await fetch(request);
      if (response && response.ok) await cache.put(request, response.clone());
      return response;
    } catch (error) {
      return Response.error();
    }
  })());
});
