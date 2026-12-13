const version="f7026187ab9b76",core=["./","index.html","landscape.glb?v=alpine","app.webmanifest","rail-192.png","rail-512.png","scenes/cabin.webp","scenes/ticket.webp","assets/index-CWoln5q6.css","assets/index-D2pF9lhB.js","assets/ride-DqVw5fW7.js"],extras=["scenes/fuji.webp","scenes/coast.webp","scenes/fields.webp","scenes/lake.webp","scenes/snow.webp","scenes/alps.webp","scenes/tokyo.webp","scenes/kyoto.webp","scenes/stars.webp","scenes/summer.webp","scenes/aurora.webp","scenes/canal.webp","audio/birds.ogg","audio/rain.ogg","audio/train.ogg","audio/waves.ogg","audio/wind.ogg","audio/credits.txt"];
const prefix = 'banrixian-' + self.registration.scope + '-'
const name = prefix + version
self.addEventListener('install', (event) =>
  event.waitUntil(
    (async () => {
      const cache = await caches.open(name)
      await cache.addAll(core.map((path) => new Request(path, { cache: 'reload' })))
      await Promise.allSettled(extras.map((path) => cache.add(path)))
    })(),
  ),
)
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith(prefix) && key !== name) await caches.delete(key)
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (event) => {
  const r = event.request
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return
  event.respondWith(
    (async () => {
      const cache = await caches.open(name)
      const hit = await cache.match(r, { ignoreSearch: r.mode === 'navigate', ignoreVary: true })
      if (hit) return hit
      const response = await fetch(r)
      if (response.ok && extras.includes(r.url.slice(self.registration.scope.length)))
        await cache.put(r, response.clone())
      return response
    })(),
  )
})
