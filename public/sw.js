const CACHE_NAME = "qmai-pwa-v1"

function scopedPath(path) {
  const scope = new URL(self.registration.scope)
  return new URL(path, scope).toString()
}

const APP_SHELL = [
  scopedPath("./"),
  scopedPath("./index.html"),
  scopedPath("./manifest.webmanifest"),
  scopedPath("./icons/qmai-180.png"),
  scopedPath("./icons/qmai-192.png"),
  scopedPath("./icons/qmai-512.png"),
  scopedPath("./icons/qmai-maskable-512.png"),
]

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()),
  )
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return

  const url = new URL(event.request.url)
  if (url.origin !== self.location.origin) return

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(scopedPath("./index.html"), copy))
          return response
        })
        .catch(async () => {
          return await caches.match(event.request) ?? await caches.match(scopedPath("./index.html"))
        }),
    )
    return
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached
      return fetch(event.request).then((response) => {
        if (response.ok) {
          const copy = response.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy))
        }
        return response
      })
    }),
  )
})
