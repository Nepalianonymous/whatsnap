// WhatsNep service worker — app-shell cache only.
// Firebase / PeerJS / call traffic is cross-origin and never cached.
const CACHE = 'whatsnep-v32-giftshower';
const SHELL = ['./', './index.html', './manifest.webmanifest', './logo.png',
  './icon-192.png', './icon-512.png', './icon-180.png', './icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') {
    // Network-first so updates arrive; cached shell when offline.
    e.respondWith(fetch(e.request)
      .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // Stale-while-revalidate for same-origin static files.
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});

// Chat/call notifications: tap garda app khulchha/focus huncha.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return clients.openWindow(url);
  }));
});
// Future push backend (VAPID) ko lagi handler — ahile server push chhaina,
// notification app khulla/background huda matra aauchha.
self.addEventListener('push', e => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch (err) { data = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(data.title || 'WhatsNep 🇳🇵', {
    body: data.body || 'Naya message/call aayo',
    icon: 'icon-192.png', badge: 'icon-192.png',
    tag: data.tag || 'whatsnep-push', vibrate: [200, 100, 200],
    data: { url: data.url || './' }
  }));
});
