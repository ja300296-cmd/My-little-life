/* My Little Life – offline-first service worker */
const VERSION = "v13";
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
  "./media/hero_s1.jpg","./media/hero_s2.jpg","./media/hero_s3.jpg","./media/hero_s4.jpg","./media/hero_s5.jpg",
  "./media/avatar_cardigan.webp",
  "./media/room_s1.jpg","./media/room_s2.jpg","./media/room_s3.jpg","./media/room_s4.jpg","./media/room_s5.jpg",
  ...["cardigan","casual","raincoat","floral","labcoat","sundress","blazer","whitesuit","dress","trench"].map(id => "./media/avatar_" + id + ".webp"),
  ...["cardigan","lamp","plant","journals","casual","shelf","rug","vase","raincoat","lights","mug","pen","throw","cushion","candle","map","passport","uniposter","monstera","pframe","stool","drafts","matcha","globe","labcoat","desk2","labbook","cat","floral","gradcap","microscope","record","print","sundress","teaset","cert","blazer","sofa","badge","whitesuit","lamp2","vine","typewriter","notes","dress","armchair","manuscript","bigrug","book","trench","award","ladder","gold","dream"].map(id => "./media/" + id + ".webp"),
  ...Array.from({length:5},(_,i) => "./media/room_s" + (i+1) + ".webp"),
  ...Array.from({length:5},(_,i) => "./media/hero_s" + (i+1) + ".webp"),
  ...["read","study","write","cook","exercise","work"].flatMap(activity => Array.from({length:5},(_,i) => "./media/" + activity + "_scene_s" + (i+1) + ".jpg")),
  ...["read","study","write","cook","exercise","work"].flatMap(activity => Array.from({length:5},(_,i) => "./media/" + activity + "_loop_s" + (i+1) + ".mp4"))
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

const REMINDER_STATE_URL = new URL("reminder-state.json", self.registration.scope);
const REMINDER_SENT_URL = new URL("reminder-sent.json", self.registration.scope);
async function readCacheJson(url, fallback) {
  const cache = await caches.open(CACHE), response = await cache.match(url);
  if (!response) return fallback;
  try { return await response.json(); } catch (_) { return fallback; }
}
async function writeCacheJson(url, value) {
  const cache = await caches.open(CACHE);
  await cache.put(url, new Response(JSON.stringify(value), {headers: {"Content-Type":"application/json"}}));
}
self.addEventListener("message", (event) => {
  if (event.data?.type === "MLL_STATE" && event.data.state) {
    event.waitUntil(writeCacheJson(REMINDER_STATE_URL, event.data.state));
  }
});
self.addEventListener("periodicsync", (event) => {
  if (event.tag !== "mll-reminders") return;
  event.waitUntil((async () => {
    const state = await readCacheJson(REMINDER_STATE_URL, null);
    if (!state) return;
    const now = new Date(), hour = now.getHours(), today = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
    const sent = await readCacheJson(REMINDER_SENT_URL, {});
    const sendOnce = async (key, title, body) => {
      if (sent[key] === today) return;
      await self.registration.showNotification(title, {body, icon:"./icon-192.png", badge:"./icon-192.png", tag:key, renotify:false});
      sent[key] = today;
      await writeCacheJson(REMINDER_SENT_URL, sent);
    };
    const pending = (state.tasks || []).filter(t => !t.done).slice(0,6);
    const completedToday = (state.completedDates || []).includes(today) || (state.tasks || []).some(t => t.done);
    if (hour >= 6 && hour < 12) {
      const close = state.identity === "Woman" ? "You can get it, girl 💜" : "You can get it, " + (state.name || "friend") + " 💜";
      const body = pending.length ? "This is your to-do list for today:\n" + pending.map(t => "• " + t.name).join("\n") + "\n" + close : "A free day. Rest counts too.";
      await sendOnce("morning", "Good morning bad beautiful bitch ✨", body);
    }
    if (hour >= 18 && (state.streak || 0) > 0 && !completedToday) {
      await sendOnce("streak", "Your " + state.streak + "-day streak is about to end", (state.name || "Friend") + ", you're letting go of your dream. One small thing today keeps it alive.");
    }
    if (hour >= 10 && hour <= 21 && Date.now() - (state.lastOpen || Date.now()) > 86400000) {
      await sendOnce("absence", "Mira misses you", (state.name || "Friend") + ", your dream is still waiting: " + (state.dream || "your dream") + ".");
    }
  })());
});
