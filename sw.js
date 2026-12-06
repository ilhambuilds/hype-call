// HYPE CALL service worker — rev28 (fix-plan 2.7).
// index.html is network-first so a new deploy lands immediately while online
// (the old cache-first handler + a cache name pinned to the game version
// string 9.3.0 kept serving stale builds forever: the SW never updated
// because sw.js bytes never changed and the cache name never changed).
// When offline, the cached copy is served so booth play still works.
// card.html IS cached (added rev28): the end-screen QR encodes an absolute
// URL with query params (?n=...&w=...), so the lookup uses ignoreSearch and
// the stripped-URL key, letting card.html?n=... match the cached copy.
// HONEST LIMIT: caching helps only if the player's phone has loaded the
// card page before; the FIRST scan still needs internet on the player's own
// phone — the booth SW cache cannot fix that.
const CACHE_VERSION = 'rev28';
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
    // card.html + manifest: cache-first (rarely change). ignoreSearch so
    // card.html?n=...&w=... matches the cached card.html.
    return (await cache.match(key, { ignoreSearch: true })) || fetch(event.request);
  })());
});
