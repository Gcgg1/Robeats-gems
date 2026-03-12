const CACHE = 'robeats-gems-v1';
const BASE = '/robeats-gems/';
const ASSETS = [
  BASE, BASE+'index.html', BASE+'manifest.json',
  BASE+'icon-72.svg', BASE+'icon-96.svg', BASE+'icon-128.svg',
  BASE+'icon-144.svg', BASE+'icon-152.svg', BASE+'icon-192.svg',
  BASE+'icon-384.svg', BASE+'icon-512.svg', BASE+'icon-maskable-512.svg'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(cached => cached || fetch(e.request)));
});
