// Permite abrir la app sin señal. Con internet siempre usa la versión más nueva.
var CACHE = 'asistencia-v1';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var c = r.clone(); e.waitUntil(caches.open(CACHE).then(function (k) { return k.put(e.request, c); })); }
    return r;
  }).catch(function () {
    return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('./'); })
      .then(function (r) { return r || Response.error(); });
  }));
});
