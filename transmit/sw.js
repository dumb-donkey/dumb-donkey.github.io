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
  if (e.action === 'snooze') { e.waitUntil(writeSettings({ dndUntil: Math.floor(Date.now() / 1000) + 3600 })); return; }
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => (cs[0] ? cs[0].focus() : self.clients.openWindow('./'))));
});
// A push from the alert helper carries no text. If the app is not on screen, show a generic alert in Transmit's own style (unless Do Not Disturb is on).
const VIBES = { ping: [90, 60, 90, 60, 260], double: [220, 110, 220], long: [700], off: [] };
const readSettings = () => new Promise((res) => {
  try { const r = indexedDB.open('transmit'); r.onerror = () => res({}); r.onsuccess = () => { try { const g = r.result.transaction('meta', 'readonly').objectStore('meta').get('settings'); g.onsuccess = () => res(g.result || {}); g.onerror = () => res({}); } catch (e) { res({}); } }; } catch (e) { res({}); }
});
const writeSettings = (patch) => new Promise((res) => {
  try { const r = indexedDB.open('transmit'); r.onerror = () => res(); r.onsuccess = () => { try { const tx = r.result.transaction('meta', 'readwrite'), st = tx.objectStore('meta'), g = st.get('settings'); g.onsuccess = () => { st.put({ ...(g.result || {}), ...patch }, 'settings'); }; tx.oncomplete = () => res(); tx.onerror = () => res(); } catch (e) { res(); } }; } catch (e) { res(); }
});
self.addEventListener('push', (e) => {
  e.waitUntil((async () => {
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (cs.some((c) => c.visibilityState === 'visible')) return; // already looking at it
    const st = await readSettings(), quiet = (st.dndUntil || 0) > Date.now() / 1000, vibe = VIBES[st.alertVibe] || VIBES.ping;
    await self.registration.showNotification('TRANSMIT', { body: 'New message', tag: 'tx-new-' + Date.now() + '-' + Math.floor(Math.random() * 1e6), renotify: !quiet, silent: quiet, vibrate: quiet ? undefined : vibe, timestamp: Date.now(), icon: 'icons/icon192.png', badge: 'icons/badge96.png', actions: [{ action: 'open', title: 'Open' }, { action: 'snooze', title: 'Mute 1 hour' }] });
    if (quiet) setTimeout(async () => { for (const n of await self.registration.getNotifications()) if ((n.tag || '').startsWith('tx-new')) n.close(); }, 800); // the browser insists a push shows something: show it silently and take it away
  })());
});
