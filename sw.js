// HYPE CALL service worker — rev20.
// index.html is network-first so a new deploy lands immediately while online
// (the old cache-first handler + a cache name pinned to the game version
// string 9.3.0 kept serving stale builds forever: the SW never updated
// because sw.js bytes never changed and the cache name never changed).
// When offline, the cached copy is served so booth play still works.
// card.html is deliberately NOT cached: the end-screen QR is opened on the
// player's own phone, so the booth SW cache is irrelevant for it.
const CACHE_VERSION = 'rev20';
const cachePrefix = `hype-call:${self.registration.scope}:`;
const cacheName = cachePrefix + CACHE_VERSION + '-offline-game';
const assets = ['index.html', 'manifest.webmanifest'];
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
    if (key === assetURLs[0]) {
      // index.html: network-first. Revalidate with the server so updates
      // land on the next navigation; fall back to the cache when offline.
      try {
        const fresh = await fetch(event.request, { cache: 'no-cache' });
        if (fresh && fresh.ok) {
          cache.put(key, fresh.clone());
          return fresh;
        }
        return (await cache.match(key)) || fresh;
      } catch (e) {
        return await cache.match(key);
      }
    }
    // manifest: cache-first (rarely changes).
    return (await cache.match(key)) || fetch(event.request);
  })());
});
