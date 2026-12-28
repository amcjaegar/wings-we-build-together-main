const SHELL = [
  'index.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon-180.png',
  'favicon.svg',
];
const CACHE_NAME = 'wings-v1';

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))),
    ).then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  const url = new URL(request.url);

  // Same-origin only; skip non-GET and browser-extension-ish requests.
  if (url.origin !== self.location.origin || request.method !== 'GET') return;

  // Shell files: cache-first.
  if (SHELL.some((s) => url.pathname.endsWith(s))) {
    e.respondWith(
      caches.match(request).then(
        (cached) => cached || fetch(request).then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(request, copy));
          return res;
        }),
      ),
    );
    return;
  }

  // Everything else: network-first, fall back to cache.
  e.respondWith(
    fetch(request).catch(() => caches.match(request)),
  );
});
