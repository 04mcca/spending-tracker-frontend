// Simplified service worker with versioned cache and network-first navigation.
const CACHE_VERSION = 'v2'
const CACHE_NAME = `spending-tracker-${CACHE_VERSION}`
const ASSETS = [
    '/manifest.json'
]

self.addEventListener('install', event => {
    self.skipWaiting()
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).catch(() => { })
    )
})

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => Promise.all(
            keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
        ))
    )
    self.clients.claim()
})

function networkFirst(request) {
    return fetch(request).then(response => {
        const copy = response.clone()
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy))
        return response
    }).catch(() => caches.match(request))
}

self.addEventListener('fetch', event => {
    const url = new URL(event.request.url)

    // Only handle requests for this origin; let others pass through.
    if (url.origin !== location.origin) return

    // Do NOT cache API responses — always go to network (no fallback to cache).
    if (url.pathname.startsWith('/api/')) {
        event.respondWith(fetch(event.request))
        return
    }

    // Always try network-first for navigations / index.html so the PWA gets the latest HTML.
    if (event.request.mode === 'navigate' || (event.request.method === 'GET' && event.request.headers.get('accept') && event.request.headers.get('accept').includes('text/html'))) {
        event.respondWith(networkFirst(event.request))
        return
    }

    // For other assets, use cache-first then network fallback.
    event.respondWith(caches.match(event.request).then(r => r || fetch(event.request)))
})
