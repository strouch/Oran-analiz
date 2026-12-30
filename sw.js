// Servis isci: uygulamanin telefona yuklenebilmesi icin. Hicbir seyi onbellege almaz, her sey internetten gelir.
// 30 Ara (Ersoy 'takip ettiklerim kupon paylasinca bildirim gelsin'): telefon bildirimi gosterir.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = {baslik: 'Orandaş', metin: e.data ? e.data.text() : ''}; }
  e.waitUntil(self.registration.showNotification(d.baslik || 'Orandaş', {
    body: d.metin || 'Yeni kupon paylaşıldı', icon: 'ikon-192.png', badge: 'ikon-192.png',
    tag: d.etiket || 'orandas', renotify: true, data: {url: d.url || './?orandas=1'}
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './?orandas=1', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(L => {
    for (const c of L) if (c.url.startsWith(self.registration.scope) && 'focus' in c) { c.postMessage({orandas: 1}); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
