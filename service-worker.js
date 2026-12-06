const CACHE_NAME = 'am-servicos-v1';
const urlsToCache = [
  '/AntonioManuel/',
  '/AntonioManuel/index.html',
  '/AntonioManuel/login.html',
  '/AntonioManuel/painel.html',
  '/AntonioManuel/style.css',
  '/AntonioManuel/script.js',
  'https://ui-avatars.com/api/?name=AM&background=1a365d&color=d4af37&size=192'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
