const CACHE = "katalog-v1";
const ASSETS = [
    "./",
    "./index.html",
    "./styles.css",
    "./app.js",
    "./products.js",
    "./manifest.json"
];

self.addEventListener("install", (event) => {
    event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
        )
    );
    self.clients.claim();
});

self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET") return;
    event.respondWith(
        caches.match(event.request).then((cached) => {
            if (cached) return cached;
            return fetch(event.request)
                .then((res) => {
                    // Cache successful same-origin responses
                    if (res.ok && new URL(event.request.url).origin === location.origin) {
                        const copy = res.clone();
                        caches.open(CACHE).then((c) => c.put(event.request, copy));
                    }
                    return res;
                })
                .catch(() => cached);
        })
    );
});
