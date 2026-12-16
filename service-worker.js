/* My Little Life – offline-first service worker */
const VERSION = "v22";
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
  // Optional artwork and loops: missing files are tolerated until the art phase is complete.
  "./media/cardigan.webp","./media/lamp.webp","./media/plant.webp","./media/journals.webp","./media/casual.webp","./media/shelf.webp","./media/rug.webp","./media/vase.webp","./media/raincoat.webp","./media/lights.webp","./media/mug.webp","./media/pen.webp","./media/throw.webp","./media/cushion.webp","./media/candle.webp","./media/map.webp","./media/passport.webp","./media/uniposter.webp","./media/monstera.webp","./media/pframe.webp","./media/stool.webp","./media/drafts.webp","./media/matcha.webp","./media/globe.webp","./media/labcoat.webp","./media/desk2.webp","./media/labbook.webp","./media/cat.webp","./media/floral.webp","./media/gradcap.webp","./media/microscope.webp","./media/record.webp","./media/print.webp","./media/sundress.webp","./media/teaset.webp","./media/cert.webp","./media/blazer.webp","./media/sofa.webp","./media/badge.webp","./media/whitesuit.webp","./media/lamp2.webp","./media/vine.webp","./media/typewriter.webp","./media/notes.webp","./media/dress.webp","./media/armchair.webp","./media/manuscript.webp","./media/bigrug.webp","./media/book.webp","./media/trench.webp","./media/award.webp","./media/ladder.webp","./media/gold.webp","./media/dream.webp","./media/avatar_cardigan.webp","./media/avatar_casual.webp","./media/avatar_raincoat.webp","./media/avatar_floral.webp","./media/avatar_labcoat.webp","./media/avatar_sundress.webp","./media/avatar_blazer.webp","./media/avatar_whitesuit.webp","./media/avatar_dress.webp","./media/avatar_trench.webp","./media/room_s1.webp","./media/room_s2.webp","./media/room_s3.webp","./media/room_s4.webp","./media/room_s5.webp","./media/hero_s1.webp","./media/hero_s2.webp","./media/hero_s3.webp","./media/hero_s4.webp","./media/hero_s5.webp","./media/read_scene_s1.jpg","./media/read_scene_s2.jpg","./media/read_scene_s3.jpg","./media/read_scene_s4.jpg","./media/read_scene_s5.jpg","./media/study_scene_s1.jpg","./media/study_scene_s2.jpg","./media/study_scene_s3.jpg","./media/study_scene_s4.jpg","./media/study_scene_s5.jpg","./media/write_scene_s1.jpg","./media/write_scene_s2.jpg","./media/write_scene_s3.jpg","./media/write_scene_s4.jpg","./media/write_scene_s5.jpg","./media/cook_scene_s1.jpg","./media/cook_scene_s2.jpg","./media/cook_scene_s3.jpg","./media/cook_scene_s4.jpg","./media/cook_scene_s5.jpg","./media/exercise_scene_s1.jpg","./media/exercise_scene_s2.jpg","./media/exercise_scene_s3.jpg","./media/exercise_scene_s4.jpg","./media/exercise_scene_s5.jpg","./media/work_scene_s1.jpg","./media/work_scene_s2.jpg","./media/work_scene_s3.jpg","./media/work_scene_s4.jpg","./media/work_scene_s5.jpg","./media/read_loop_s1.mp4","./media/read_loop_s2.mp4","./media/read_loop_s3.mp4","./media/read_loop_s4.mp4","./media/read_loop_s5.mp4","./media/study_loop_s1.mp4","./media/study_loop_s2.mp4","./media/study_loop_s3.mp4","./media/study_loop_s4.mp4","./media/study_loop_s5.mp4","./media/write_loop_s1.mp4","./media/write_loop_s2.mp4","./media/write_loop_s3.mp4","./media/write_loop_s4.mp4","./media/write_loop_s5.mp4","./media/cook_loop_s1.mp4","./media/cook_loop_s2.mp4","./media/cook_loop_s3.mp4","./media/cook_loop_s4.mp4","./media/cook_loop_s5.mp4","./media/exercise_loop_s1.mp4","./media/exercise_loop_s2.mp4","./media/exercise_loop_s3.mp4","./media/exercise_loop_s4.mp4","./media/exercise_loop_s5.mp4","./media/work_loop_s1.mp4","./media/work_loop_s2.mp4","./media/work_loop_s3.mp4","./media/work_loop_s4.mp4","./media/work_loop_s5.mp4"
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
    const now = new Date(), hour = now.getHours(), today = now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0")+"-"+String(now.getDate()).padStart(2,"0");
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
