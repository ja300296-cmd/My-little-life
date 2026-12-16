/* My Little Life – offline-first service worker */
const VERSION = "v4";
const CACHE = `mll-${VERSION}`;

// Everything needed to run with no network (all same-origin, relative to this file)
const PRECACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./fonts.css",
  "./lucide.min.js",
  "./fredoka-latin-400-normal.woff2",
  "./fredoka-latin-500-normal.woff2",
  "./fredoka-latin-600-normal.woff2",
  "./nunito-latin-400-normal.woff2",
  "./nunito-latin-600-normal.woff2",
  "./nunito-latin-700-normal.woff2",
  "./nunito-latin-800-normal.woff2",
  "./icon-192.png",
  "./icon-512.png",
  "./maskable-192.png",
  "./maskable-512.png",
  "./apple-touch-icon.png",
  "./media/hero_s1.webp","./media/hero_s2.webp","./media/hero_s3.webp","./media/hero_s4.webp","./media/hero_s5.webp",
  "./media/room_s1.webp","./media/room_s2.webp","./media/room_s3.webp","./media/room_s4.webp","./media/room_s5.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      await Promise.allSettled(PRECACHE.map(async (url) => {
        try { const response = await fetch(url); if (response.ok) await cache.put(url, response); }
        catch (_) { /* A missing optional asset must not block installation. */ }
      }));
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("mll-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // ignore cross-origin

  // Page navigations: network-first so updates arrive, fall back to cached shell offline
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put("./index.html", copy));
          return res;
        })
        .catch(() => caches.match("./index.html").then((r) => r || caches.match("./")))
    );
    return;
  }

  // Static assets: cache-first, then network (and cache the result)
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
    for (const client of clients) if ("focus" in client) return client.focus();
    if (self.clients.openWindow) return self.clients.openWindow("./index.html");
  }));
});
