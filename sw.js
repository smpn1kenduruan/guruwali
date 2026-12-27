/* Menyimpan halaman pemasang saja. Isi aplikasi sekolah tidak pernah disimpan di sini. */
var NAMA = 'guruwali-1', ISI = ['./', './index.html', './sekolah.js', './manifest.webmanifest', './ikon-192.png', './ikon-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(NAMA).then(function (c) { return c.addAll(ISI); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n !== NAMA && n.indexOf('guruwali-') === 0; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(function (r) { if (r.ok) { var s = r.clone(); caches.open(NAMA).then(function (c) { c.put(u.origin + u.pathname, s); }); } return r; })
    .catch(function () { return caches.match(u.origin + u.pathname).then(function (r) { return r || caches.match('./index.html'); }); }));
});
