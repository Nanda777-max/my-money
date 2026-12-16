/* My Money service worker – keeps the app working offline.
   When you change any app file, bump CACHE_VERSION so phones pick up the new version. */
const CACHE_VERSION = "mymoney-v2.4.2";
const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./privacy.html",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./fonts/schibsted-grotesk-latin-400-normal.woff2",
  "./fonts/schibsted-grotesk-latin-600-normal.woff2",
  "./fonts/schibsted-grotesk-latin-700-normal.woff2",
  "./fonts/schibsted-grotesk-latin-800-normal.woff2",
  "./fonts/ibm-plex-mono-latin-400-normal.woff2",
  "./fonts/ibm-plex-mono-latin-700-normal.woff2"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("mymoney-") && k !== CACHE_VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache first, then network. Only same-origin GET requests are handled.
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req, {ignoreSearch: req.mode === "navigate"}).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res.ok && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => req.mode === "navigate" ? caches.match("./index.html") : Response.error());
    })
  );
});
