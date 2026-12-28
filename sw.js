/* AnimStudio unified SW v4: network-first shell, cache-first versioned
   app/merge scripts, font and art library. Scripts carry ?v= so a new
   index.html (network-first) always points at fresh code, while repeat
   visits and offline use the cached copy instantly. */
const CACHE = "animstudio-unified-v12";
const SHELL = ["./", "./index.html", "./app.js?v=r11", "./merge.js?v=r11",
  "./assets/kufi.woff2", "./manifest.webmanifest", "./icon.svg",
  "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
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
  if (/\/(assets\/|icon-|manifest|app\.js|merge\.js)/.test(url.pathname)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}); }
      return res;
    })));
  }
});
