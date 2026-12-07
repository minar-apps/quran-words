// Offline cache: serve from cache instantly, refresh in the background.
// Bump VERSION when you change the app so phones pick up the new files.
const VERSION = "quranwords-v4";
const SHELL = ["./", "index.html", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/AmiriQuran.woff2",
  "data/index.json", "data/occ.json", "data/examples.json"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(SHELL.map(u => fetch(u).then(r => c.put(u, r)).catch(() => {})))));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  // keep surah files from the old cache so the phone doesn't have to download them again
  e.waitUntil(caches.keys().then(async ks => {
    const cur = await caches.open(VERSION);
    for (const k of ks.filter(k => k !== VERSION)) {
      const old = await caches.open(k);
      for (const req of await old.keys()) if (req.url.includes("/data/s/") && !(await cur.match(req))) await cur.put(req, await old.match(req));
      await caches.delete(k);
    }
  }).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  const url = new URL(e.request.url);
  // the page itself: try the network first (so updates show straight away), fall back to the saved copy offline
  if (e.request.mode === "navigate" || url.pathname.endsWith("/index.html") || url.pathname.endsWith("/")) {
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(h => h || caches.match("index.html"))));
    return;
  }
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
