// Ofertă rapidă – Pădurea Verde: funcționează și fără internet după prima deschidere.
// La o versiune nouă a aplicației, schimbă numărul de mai jos.
const V = 'pdv-oferta-v1';
const FILES = ["./", "index.html", "manifest.webmanifest", "apple-touch-icon.png", "apta-1.jpg", "apta-2.jpg", "apta-3.jpg", "apta-4.jpg", "aptb-1.jpg", "aptb-2.jpg", "aptb-3.jpg", "aptb-4.jpg", "deluxe-1.jpg", "deluxe-2.jpg", "deluxe-3.jpg", "deluxe-4.jpg", "dubla-1.jpg", "dubla-2.jpg", "dubla-3.jpg", "dubla-4.jpg", "economy-1.jpg", "economy-2.jpg", "economy-3.jpg", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "logo.png", "studio-1.jpg", "studio-2.jpg", "studio-3.jpg", "studio-4.jpg", "tripla-1.jpg", "tripla-2.jpg", "tripla-3.jpg", "tripla-4.jpg"];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) { e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); return res; }).catch(() => m))); return; }
  // pagina: întâi rețeaua (ca să apară versiunea nouă), altfel din memorie
  if (r.mode === 'navigate') { e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put('./', c)); return res; }).catch(() => caches.match('./').then(m => m || caches.match('index.html')))); return; }
  e.respondWith(caches.match(r).then(m => m || fetch(r)));
});
