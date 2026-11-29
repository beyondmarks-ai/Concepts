const cacheable = (pathname) =>
  /^\/(?:_next\/static|assets|brand|course-audio)\//.test(pathname);

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const response = await fetch("/", { cache: "reload" });
      if (!response.ok) throw new Error("Course shell unavailable");
      const html = await response.clone().text();
      const deps = [
        ...html.matchAll(
          /(?:src|href)="(\/(?:_next\/static|assets|brand)\/[^"]+)"/g,
        ),
      ].map((m) => m[1]);
      await cache.addAll([...new Set([...deps, ...PRECACHE, "/manifest.webmanifest"])]);
      await cache.put("/", response);
      await self.skipWaiting();
    })(),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith("concept-atlas-") && key !== CACHE)
          await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});
// Resources used during the first page load may precede service-worker activation.
self.addEventListener("message", (event) => {
  if (event.data?.type !== "prime" || !Array.isArray(event.data.urls)) return;
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await Promise.allSettled(
        event.data.urls.map(async (value) => {
          const url = new URL(value, self.location.origin);
          if (
            url.origin !== self.location.origin ||
            !cacheable(url.pathname) ||
            (await cache.match(url.href))
          )
            return;
          await cache.add(url.href);
        }),
      );
    })(),
  );
});

async function cachedAsset(req) {
  const cache = await caches.open(CACHE);
  const url = new URL(req.url);
  let response = await cache.match(req.url);
  if (!response) {
    response = await fetch(req.url);
    if (response.status === 200) await cache.put(req.url, response.clone());
  }
  const range = req.headers.get("range");
  if (!range || !url.pathname.endsWith(".mp3") || response.status !== 200)
    return response;
  const bytes = await response.arrayBuffer();
  const match = /^bytes=(\d+)-(\d*)$/.exec(range);
  if (!match) return new Response(bytes, { headers: response.headers });
  const start = Number(match[1]),
    end = match[2]
      ? Math.min(Number(match[2]), bytes.byteLength - 1)
      : bytes.byteLength - 1;
  if (start > end)
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": "bytes */" + bytes.byteLength },
    });
  return new Response(bytes.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": "audio/mpeg",
      "Accept-Ranges": "bytes",
      "Content-Length": String(end - start + 1),
      "Content-Range": `bytes ${start}-${end}/${bytes.byteLength}`,
    },
  });
}
self.addEventListener("fetch", (event) => {
  const req = event.request,
    url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  if (req.mode === "navigate" && ["/", "/index.html"].includes(url.pathname)) {
    event.respondWith(fetch(req).catch(() => caches.match("/")));
    return;
  }
  if (cacheable(url.pathname)) event.respondWith(cachedAsset(req));
});
