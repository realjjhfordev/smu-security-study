// Cache only this app's public shell and assets. Account data is loaded from the API.
const PREFIX = "smu-study-";
const VERSION = PREFIX + "v2";
const OFFLINE_PAGES = ["/", "/learn"];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(OFFLINE_PAGES);
    // The first page's scripts and styles can finish loading before this worker takes control.
    const assets = new Set();
    for (const path of OFFLINE_PAGES) {
      const html = await (await cache.match(path)).text();
      for (const match of html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+\.(?:js|css)(?:\?[^"]*)?)"/g)) {
        assets.add(match[1].replaceAll("&amp;", "&"));
      }
    }
    await cache.addAll([...assets]);
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== VERSION).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function fetchAndCache(cache, request, key) {
  const response = await fetch(request);
  if (response.ok) await cache.put(key, response.clone()).catch(() => {});
  return response;
}

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;
  if (request.mode === "navigate") {
    // Keep the last successfully visited public page available offline.
    event.respondWith((async () => {
      const cache = await caches.open(VERSION);
      try { return await fetchAndCache(cache, request, url.pathname); }
      catch { return (await cache.match(url.pathname)) || (await cache.match("/")) || Response.error(); }
    })());
  } else if (url.pathname.startsWith("/_next/static/") || /\.(png|jpg|jpeg|svg|webp|woff2?)$/.test(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(VERSION);
      return (await cache.match(request)) || fetchAndCache(cache, request, request);
    })());
  }
});
