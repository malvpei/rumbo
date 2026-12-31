// Rumbo: guarda la web en el dispositivo para que abra al momento y funcione sin conexión.
// Siempre intenta traer la versión más nueva; si no hay red (o tarda), usa la copia guardada.
// Las llamadas a Supabase (tus datos) no pasan por aquí: van siempre directas a la red.
const CACHE = 'rumbo-v12';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-192.png', 'icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.endsWith('/version.json')) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const net = fetch(req.url, { cache: 'no-cache' }).then(res => { if (res.ok) cache.put(req, res.clone()); return res; });
    net.catch(() => {});
    try {
      const res = await Promise.race([net, new Promise((_, no) => setTimeout(() => no(new Error('lento')), 3500))]);
      return res.ok ? res : (await cache.match(req, { ignoreSearch: true })) || res; // si el servidor falla, la copia guardada
    } catch (err) {
      const hit = (await cache.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? await cache.match('./') : null);
      return hit || net;
    }
  })());
});
