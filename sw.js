const CACHE_NAME = "btht-ad250-v14";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./knowledge.js",
  "./qr.js",
  "./app.js",
  "./sync.js",
  "./icon.svg",
  "./manifest.webmanifest"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  // Never cache GitHub API sync calls
  if (event.request.url.startsWith("https://api.github.com/")) return;
  event.respondWith(
    fetch(event.request)
      .then(res => {
        if (res && res.ok && event.request.url.startsWith(self.location.origin)) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
