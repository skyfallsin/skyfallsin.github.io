// Files whose address carries ?v=<build> never change, so they are kept and
// served from the cache. Everything else (the page, the copy, the catalogs) is
// fetched fresh and only falls back to the cache when offline. A new build
// changes the addresses, so nobody is left on old binaries.
const CACHE = "light-files";

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("light-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function versioned(req, url) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) {
    // Drop older builds of the same file before keeping this one.
    for (const old of await cache.keys()) {
      if (new URL(old.url).pathname === url.pathname) await cache.delete(old);
    }
    await cache.put(req, res.clone());
  }
  return res;
}

async function fresh(req) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res.ok) {
      const kept = await cache.match(req);
      const tag = res.headers.get("etag");
      if (!kept || !tag || kept.headers.get("etag") !== tag) cache.put(req, res.clone());
    }
    return res;
  } catch (error) {
    const kept = await cache.match(req);
    if (kept) return kept;
    throw error;
  }
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(url.searchParams.has("v") ? versioned(req, url) : fresh(req));
});
