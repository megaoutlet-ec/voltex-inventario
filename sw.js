/* VOLTEX Inventario — service worker (PWA instalable)
   Estrategia:
   - HTML/navegación: red primero (las actualizaciones llegan al abrir con
     internet); sin internet se sirve la copia guardada.
   - Íconos y manifiesto (mismo origen): copia guardada al instante y
     actualización en segundo plano.
   - Firebase/Firestore/Auth y cualquier otro origen: pasan directo a la
     red, nunca se guardan en caché, para no romper la sesión ni la
     sincronización. */
var CACHE = "voltex-inventario-v1";
var SHELL = [
  "./inventario-nube.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) { return cache.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (key) {
          return key === CACHE ? null : caches.delete(key);
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;

  var url = new URL(req.url);
  /* Otro origen (Firebase, Firestore, Auth, CDN): directo a la red. */
  if (url.origin !== self.location.origin) return;

  var esNavegacion = req.mode === "navigate" || /\.html$/.test(url.pathname);
  if (esNavegacion) {
    /* Red primero: con internet siempre la versión nueva. */
    event.respondWith(
      fetch(req)
        .then(function (resp) {
          var copia = resp.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put("./inventario-nube.html", copia);
          });
          return resp;
        })
        .catch(function () {
          return caches.match("./inventario-nube.html", { ignoreSearch: true });
        })
    );
    return;
  }

  /* Archivos propios (íconos, manifiesto): guardado al instante,
     actualización en segundo plano. */
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (guardado) {
      var red = fetch(req)
        .then(function (resp) {
          if (resp && resp.ok) {
            var copia = resp.clone();
            caches.open(CACHE).then(function (cache) { cache.put(req, copia); });
          }
          return resp;
        })
        .catch(function () { return guardado; });
      return guardado || red;
    })
  );
});
