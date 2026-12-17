const CACHE = "pocket-ledger-v9";
const ASSETS = [
  "./",
  "./index.html",
  "./pocket-ledger.webmanifest",
  "./pocket-ledger-icon-192.png",
  "./pocket-ledger-icon.svg"
];

self.addEventListener("install", function(event) {
  event.waitUntil(caches.open(CACHE).then(function(cache) {
    return cache.addAll(ASSETS);
  }));
  self.skipWaiting();
});

self.addEventListener("activate", function(event) {
  event.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(keys.filter(function(key) { return key !== CACHE; }).map(function(key) {
        return caches.delete(key);
      }));
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function(event) {
  if(event.request.method !== "GET") return;
  if(event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).then(function(response) {
        if(response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE).then(function(cache) { cache.put(event.request, copy); });
        }
        return response;
      }).catch(function() {
        return caches.match(event.request).then(function(cached) {
          return cached || caches.match("./index.html");
        });
      })
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then(function(cached) {
      return cached || fetch(event.request).then(function(response) {
        if(response && response.ok && new URL(event.request.url).origin === location.origin) {
          var copy = response.clone();
          caches.open(CACHE).then(function(cache) { cache.put(event.request, copy); });
        }
        return response;
      }).catch(function() {
        return caches.match("./index.html");
      });
    })
  );
});
