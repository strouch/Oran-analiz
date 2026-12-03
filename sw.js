// Bos servis isci: uygulamanin telefona yuklenebilmesi icin. Hicbir seyi onbellege almaz, her sey internetten gelir.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
