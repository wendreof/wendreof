var CACHE_NAME = "wendreof-profile-v18";
var CORE_ASSETS = [
  "./",
  "./index.html",
  "./design-system.css",
  "./styles.css",
  "./resume.pdf",
  "./activity-stats.json",
  "./manifest.webmanifest",
  "./images/icon.svg",
  "./images/profile-banner.svg",
  "./images/career-timeline.svg",
  "./images/career-timeline-pt.svg",
  "./images/work-footprint.svg",
  "./images/stack.svg",
  "./images/stack-pt.svg",
  "./images/certificates/senac-cloud-redacted.jpeg",
  "./images/certificates/famef-database-redacted.jpeg",
  "./images/certificates/ifsp-mobile-redacted.jpeg",
  "./images/certificates/unifeob-systems-redacted.jpeg",
  "./images/certificates/csharp-foundational.jpeg",
  "./images/awards/legacy-award.jpeg"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CORE_ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (key) {
        return key !== CACHE_NAME;
      }).map(function (key) {
        return caches.delete(key);
      }));
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).catch(function () {
        return caches.match("./index.html");
      })
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(function (cached) {
      return cached || fetch(event.request);
    })
  );
});
