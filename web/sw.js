// Prima la rete, così gli aggiornamenti arrivano subito; la copia serve senza connessione.
const CACHE = 'quiete-2';
const FILES = ['./', 'index.html', 'privacy.html', 'fonts.css', 'manifest.webmanifest', 'icon-192.png',
  'fonts/karla-latin-400-normal.woff2', 'fonts/karla-latin-500-normal.woff2',
  'fonts/karla-latin-600-normal.woff2', 'fonts/marcellus-latin-400-normal.woff2'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })),
  );
});
