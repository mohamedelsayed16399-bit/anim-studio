/* AnimStudio unified SW v4: network-first shell, cache-first versioned
   app/merge scripts, font and art library. Scripts carry ?v= so a new
   index.html (network-first) always points at fresh code, while repeat
   visits and offline use the cached copy instantly. */
const CACHE = "animstudio-unified-v250-charlib";
/* r68: merge/editor خارج قشرة التثبيت (386KB) — كانا ينزلان مع أول
   زيارة رغم تحميلهما الكسول؛ تدفئة الخمول بعد الإقلاع تجلبهما
   بأولوية منخفضة (وتحترم توفير البيانات)، وأي فتح لهما يُكاش. */
/* r151: app.js خارج قشرة التثبيت — معالج الجلب cache-first يكاشه عند أول تحميل فعلي، فلا يُعاد إضافته (1.9MB) مع كل تحديث SW، والأوفلاين بعد أول زيارة كما هو. */
const SHELL = ["./", "./index.html",
  "./assets/kufi.woff2", "./manifest.webmanifest", "./icon.svg",
  "./icon-192.png", "./icon-512.png"];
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
    /* r68: شبكة بطيئة لا تحبس الفتح — بعد 3.5ث نعرض النسخة
       المخزنة ونحدّثها في الخلفية عند وصول الرد. */
    const net = fetch(req).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put("./index.html", copy)).catch(() => {}); }
      return res;
    });
    e.respondWith(Promise.race([
      net,
      new Promise((r) => setTimeout(() => r(null), 3500)),
    ]).then(async (res) => {
      if (res) return res;
      const hit = await caches.match("./index.html") || await caches.match("./");
      return hit || net;
    }).catch(() => caches.match("./index.html").then((hit) => hit || caches.match("./"))));
    return;
  }
  if (/\/(assets\/|icon-|icon\.svg|manifest|app\.js|merge\.js|editor\.js)/.test(url.pathname)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}); }
      return res;
    })));
  }
});
