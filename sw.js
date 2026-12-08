// IQMe · funciona sin conexión: guarda una copia de la app en el móvil
const V = 'iqme-v68';
const FILES = ['./', 'app.js','lame.min.js','caras.js','busca3.js','imagenes-caras.js','apple.png','c4.js','damas.js','three.module.min.js','firebase-config.js','icon.webp','icons.js','imagenes-inicio.js','imagenes-oca.js','imagenes-parchis.js','imagenes-park.js','imagenes-parejas.js','imagenes-pelotas.js','imagenes-solitario.js','imagenes-tetris.js','imagenes-candy.js','imagenes-pajaros.js','imagenes-puzle.js','puzle.js','sopa.js','mastermind.js','comepanes.js','cartas.js','marcianos.js','tetris.js','candy.js','ingenio.js','ingenio-banco.js','ingenio-puntuacion.js','crucigrama.js','crucigrama-palabras.js','index.html','oca.js','parchis.js','parejas.js','park.js','pelotas.js','psy.js','reflex.js','solitario.js','stroop.js','sudoku.js', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.hostname.includes('firestore') || u.hostname.includes('googleapis.com') && u.pathname.includes('/google.firestore')) return; // datos en vivo: nunca de la copia
  const mine = u.origin === location.origin, lib = /gstatic\.com|fonts\.googleapis\.com/.test(u.hostname);
  if (!mine && !lib) return;
  // primero internet (para tener siempre lo último); si no hay, la copia guardada
  e.respondWith(fetch(mine ? new Request(r, { cache: 'no-cache' }) : r).then(res => { if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
