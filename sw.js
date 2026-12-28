/* AnimStudio service worker: network-first shell, offline fallback.
   Stale cache must never block a fix: always try the network first,
   fall back to the cached shell only when offline. */
const CACHE110 = "animstudio-unified-v1";
const SHELL110 = ["./", "./index.html"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE110).then((c) =>
      Promise.all(SHELL110.map((u) => c.add(u).catch(() => {})))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE110).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const isShell = req.mode === "navigate" || /\/(index\.html)?$/.test(url.pathname);
  if (!isShell) return;
  const net = fetch(req).then((res) => {
    if (res && res.ok) {
      const copy = res.clone();
      caches.open(CACHE110).then((c) => c.put("./index.html", copy)).catch(() => {});
    }
    return res;
  });
  const offline = () => {
    return net.catch(() =>
      caches.match("./index.html").then((hit) => hit || caches.match("./"))
    );
  };
  e.respondWith(offline());
});
