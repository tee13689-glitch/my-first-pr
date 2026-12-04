/* เก็บไฟล์แอพไว้ในเครื่อง เปิดได้แม้ไม่มีเน็ต — เปลี่ยน VERSION ทุกครั้งที่อัปเดตแอพ */
var VERSION = 'jodngern-v2';
var SHELL = [
  './', 'index.html', 'styles.css', 'app.js', 'ocr.js', 'manifest.webmanifest',
  'icons/icon-180.png', 'icons/icon-192.png',
  'vendor/jsQR.js', 'vendor/tesseract/tesseract.min.js',
  'fonts/ibm-plex-sans-thai-thai-400-normal.woff2', 'fonts/ibm-plex-sans-thai-thai-500-normal.woff2',
  'fonts/ibm-plex-sans-thai-thai-600-normal.woff2', 'fonts/ibm-plex-sans-thai-thai-700-normal.woff2',
  'fonts/ibm-plex-sans-thai-latin-400-normal.woff2', 'fonts/ibm-plex-sans-thai-latin-500-normal.woff2',
  'fonts/ibm-plex-sans-thai-latin-600-normal.woff2', 'fonts/ibm-plex-sans-thai-latin-700-normal.woff2'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    return fetch(req).then(function (res) {
      if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
      return res;
    });
  }));
});
