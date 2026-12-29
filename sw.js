/* AnimStudio unified SW v4: network-first shell, cache-first versioned
   app/merge scripts, font and art library. Scripts carry ?v= so a new
   index.html (network-first) always points at fresh code, while repeat
   visits and offline use the cached copy instantly. */
const CACHE = "animstudio-unified-v52-depth3d";
const SHELL = ["./", "./index.html", "./app.js?v=r25",
  "./assets/kufi.woff2", "./manifest.webmanifest", "./icon.svg",
  "./icon-192.png", "./icon-512.png",
  "./three.min.js?v=160", "./anim-depth3d.js?v=2"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  /* جولة 12: رحّل مكتبة الصور من الكاش القديم قبل حذفه، فلا تُعاد
     تنزيل ~10MB ولا تضيع مكتبة الأوفلاين مع كل تحديث. */
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    for (const k of await caches.keys()) {
      if (k === CACHE) continue;
      try {
        const old = await caches.open(k);
        for (const req of await old.keys()) {
          if (/\/assets\/art\//.test(new URL(req.url).pathname) && !(await cache.match(req))) {
            const res = await old.match(req);
            if (res) await cache.put(req, res);
          }
        }
      } catch (_) {}
      await caches.delete(k);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const isShell = req.mode === "navigate" || /\/(index\.html)?$/.test(url.pathname);
  if (isShell) {
    e.respondWith(fetch(req).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put("./index.html", copy)).catch(() => {}); }
      return res;
    }).catch(() => caches.match("./index.html").then((hit) => hit || caches.match("./"))));
    return;
  }
  if (/\/(assets\/|icon-|manifest|app\.js|merge\.js|editor\.js|three\.min\.js|anim-depth3d\.js)/.test(url.pathname)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}); }
      return res;
    })));
  }
});
