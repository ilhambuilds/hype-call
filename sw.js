// HYPE CALL service worker — rev201-sw2 (slow-Wi-Fi timeout).
// index.html AND card.html are network-first so a new deploy lands
// immediately while online (card.html was cache-first with a cache name
// pinned to rev28, so it kept serving a stale card — with the old crowned
// FOXY — forever: the SW never updated because sw.js bytes never changed
// and the cache name never changed. bumping CACHE_VERSION here forces the
// SW to install, delete the old rev28 cache, and fetch fresh copies).
// When offline, the cached copy is served so booth play still works.
// card.html is cached under its stripped URL (ignoreSearch) because the
// end-screen QR encodes an absolute URL with query params (?n=...&w=...),
// so card.html?n=... matches the cached copy.
const CACHE_VERSION = 'rev201-sw2';
const cachePrefix = `hype-call:${self.registration.scope}:`;
const cacheName = cachePrefix + CACHE_VERSION + '-offline-game';
const assets = ['index.html', 'card.html', 'manifest.webmanifest'];
const assetURLs = assets.map(asset => new URL(asset, self.registration.scope).href);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assetURLs);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(cachePrefix) && name !== cacheName)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  url.hash = '';
  let key = url.href;
  if (key === self.registration.scope && event.request.mode === 'navigate') key = assetURLs[0];
  if (!assetURLs.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if (key === assetURLs[0] || key === assetURLs[1]) {
      // index.html + card.html: network-first. Revalidate with the server
      // so updates land on the next navigation; fall back to the cache when
      // offline. card.html is cached under its stripped URL key, so the
      // ?n=...&w=... query params from the QR still match the cached copy.
      // Booth Wi-Fi can be "connected but crawling": never wait on it for
      // more than 2.5 s when a cached copy exists.
      const cached = await cache.match(key, { ignoreSearch: true });
      const network = fetch(event.request, { cache: 'no-cache' }).then(async fresh => {
        if (fresh.ok) await cache.put(key, fresh.clone());
        return fresh;
      });
      if (!cached) return network;
      event.waitUntil(network.catch(() => {}));
      const timeout = new Promise(resolve => setTimeout(() => resolve(cached), 2500));
      return Promise.race([network.then(r => (r.ok ? r : cached), () => cached), timeout]);
    }
    // manifest: cache-first (rarely changes).
    return (await cache.match(key, { ignoreSearch: true })) || fetch(event.request);
  })());
});
