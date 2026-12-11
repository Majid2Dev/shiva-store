/* global self, caches */
const scope = new URL(self.registration.scope);
const cachePrefix = 'leeo-pwa:' + scope.pathname + ':';
// Bump the version when offline.html changes so existing installs get the new fallback.
const cacheName = cachePrefix + 'v1';
const offlineUrl = new URL('pwa/offline.html', scope).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.add(
    new Request(offlineUrl, { cache: 'reload', redirect: 'error' }),
  )));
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
  const { request } = event;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  const url = new URL(request.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const path = url.pathname.slice(scope.pathname.length);
  if (path === 'api' || path.startsWith('api/')) return;

  // Storefront pages, private account data and checkout always come from the network.
  event.respondWith(fetch(request).catch(async () => {
    const cache = await caches.open(cacheName);
    const offline = await cache.match(offlineUrl);
    if (!offline) return Response.error();
    return new Response(offline.body, {
      status: 503,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }));
});
