/* Gitara mashqlari: service worker.
   VERSION must match APP_VERSION in index.html (CI checks it). Changing it makes browsers fetch
   the new app; the page shows "Yangi versiya tayyor" and switches over only when the user taps it. */
const VERSION = '1.9.0';
const APP = 'gitara-app-' + VERSION;
const FONTS = 'gitara-fonts-v1';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './routines.json',
  './icons/favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  // cache: 'reload' skips the HTTP cache so a new version never stores a stale file
  e.waitUntil(caches.open(APP).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keep = new Set([APP, FONTS]);
    for (const k of await caches.keys()) if (!keep.has(k)) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => {
  if (e.data === 'skip') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: serve from cache, refresh in the background
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(staleWhileRevalidate(req, FONTS));
    return;
  }
  if (url.origin !== location.origin) return;

  // routines.json: network first so new routines arrive without an app update; cached copy when offline
  if (url.pathname.endsWith('/routines.json')) {
    e.respondWith(fetch(req).then(r => {
      if (r.ok) { const c = r.clone(); caches.open(APP).then(x => x.put('./routines.json', c)); }
      return r;
    }).catch(() => caches.match('./routines.json', { cacheName: APP })));
    return;
  }

  // The app shell: cache first, so it opens instantly and offline. Updates arrive through a new sw.js.
  if (req.mode === 'navigate') {
    e.respondWith(caches.match('./index.html', { cacheName: APP }).then(r => r || fetch(req)));
    return;
  }
  e.respondWith(caches.match(req, { cacheName: APP }).then(r => r || fetch(req)));
});

async function staleWhileRevalidate(req, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  const net = fetch(req).then(r => {
    if (r && (r.ok || r.type === 'opaque')) cache.put(req, r.clone());
    return r;
  }).catch(() => hit);
  return hit || net;
}
