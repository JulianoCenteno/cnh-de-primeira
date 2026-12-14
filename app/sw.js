// Cache simples: app e dados funcionam offline depois da 1ª visita; PDFs e áudios vêm da rede (e ficam em cache quando abertos).
const C = 'cnh-v2';
const BASE = ['./', 'index.html', 'config.js', 'dados/placas.js', 'dados/simulados.js', 'manifest.json', 'icon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || e.request.headers.has('range')) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok && !/\.(mp3|mp4)$/.test(u.pathname)) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; })
    .catch(() => caches.match(e.request)));
});
