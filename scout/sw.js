// Scout works with no signal: the app files are kept on the phone. With a signal it always fetches the newest files first (so an old copy can never get stuck).
// Bump CACHE with every release.
const CACHE = 'scout-0.15.0';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'scoutlogic.js', 'libsync.js', 'ai.js', 'bg.js', 'scoutcore.js', 'jsqr.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'fonts/chakra-petch-500.ttf', 'fonts/chakra-petch-700.ttf'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const r = await Promise.race([fetch(e.request, { cache: 'no-store' }), new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 3500))]);
      if (r && r.ok) cache.put(e.request, r.clone());
      return r;
    } catch (err) { return (await cache.match(e.request, { ignoreSearch: true })) || (await caches.match('index.html')) || Response.error(); }
  })());
});
