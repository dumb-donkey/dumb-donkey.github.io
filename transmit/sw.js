// Transmit phone app: keeps the app shell on the phone so it opens fast and offline; always asks the network first so an update shows up as soon as it exists.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('version.json')) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open('tx-shell').then((k) => k.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((m) => m || Response.error())));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => (cs[0] ? cs[0].focus() : self.clients.openWindow('./'))));
});

// A push from the alert helper carries no text. If the app is not on screen, show a generic alert (unless Do Not Disturb is on).
const dndOn = () => new Promise((res) => {
  try { const r = indexedDB.open('transmit'); r.onerror = () => res(false); r.onsuccess = () => { try { const g = r.result.transaction('meta', 'readonly').objectStore('meta').get('settings'); g.onsuccess = () => res(((g.result || {}).dndUntil || 0) > Date.now() / 1000); g.onerror = () => res(false); } catch (e) { res(false); } }; } catch (e) { res(false); }
});
self.addEventListener('push', (e) => {
  e.waitUntil((async () => {
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (cs.some((c) => c.visibilityState === 'visible')) return; // already looking at it
    const quiet = await dndOn();
    await self.registration.showNotification('Transmit', { body: 'New message', tag: 'tx-new', renotify: !quiet, silent: quiet, icon: 'icons/icon192.png', badge: 'icons/icon48.png' });
    if (quiet) setTimeout(async () => { for (const n of await self.registration.getNotifications({ tag: 'tx-new' })) n.close(); }, 800); // the browser insists a push shows something: show it silently and take it away
  })());
});
