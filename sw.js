// Mode hors connexion : sert la copie en cache et la rafraîchit en arrière-plan.
const CACHE = "cap-daeu-v5";
const CORE = ["./", "index.html", "styles.css", "js/app.js", "js/chat.js", "js/render.js", "js/store.js", "js/tools.js", "js/figures.js", "content/index.js", "vendor/katex/katex.min.css", "vendor/katex/katex.mjs", "vendor/marked/marked.esm.js", "vendor/anthropic/anthropic.js", "favicon.svg", "manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  // Seuls les fichiers du site passent par le cache ; les appels à l'API Claude vont toujours au réseau.
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(request, { ignoreSearch: true });
      const fresh = fetch(request)
        .then((res) => {
          if (res.ok) cache.put(request, res.clone());
          return res;
        })
        .catch(() => cached);
      return cached || fresh;
    }),
  );
});
