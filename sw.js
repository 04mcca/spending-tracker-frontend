const CACHE_NAME = 'spending-tracker-v1'
const ASSETS = [
    '/',
    '/index.html',
    '/manifest.json'
]

self.addEventListener('install', event => {
    event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)))
    self.skipWaiting()
})

self.addEventListener('activate', event => {
    event.waitUntil(clients.claim())
})

self.addEventListener('fetch', event => {
    // network-first for API, cache-first for assets
    if (event.request.url.includes('/api/')) {
        event.respondWith(fetch(event.request).catch(() => caches.match(event.request)))
        return
    }
    event.respondWith(caches.match(event.request).then(r => r || fetch(event.request)))
})
