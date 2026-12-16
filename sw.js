// Funciona sin conexión: primero intenta la red (para tener siempre la última versión) y, si no hay, usa la copia guardada.
// Al añadir o renombrar un archivo, ponlo en la lista y sube la versión de CACHE.
// Las tipografías de otros alfabetos (cirílico, griego, vietnamita) no se guardan al instalar: se guardan la primera vez que se usan.
// Sin conexión se ignora el ?v= de las direcciones (styles.css?v=8 usa la copia de styles.css).
const CACHE="escribiendo-v1";
const FILES=["./","index.html","styles.css","app.js","css/fuentes.css","img/lacado.jpg","img/madera.jpg","img/papel.jpg","img/patina.png","fuentes/courier-prime-latin-400-italic.woff2","fuentes/courier-prime-latin-400-normal.woff2","fuentes/courier-prime-latin-700-normal.woff2","fuentes/courier-prime-latin-ext-400-italic.woff2","fuentes/courier-prime-latin-ext-400-normal.woff2","fuentes/courier-prime-latin-ext-700-normal.woff2","fuentes/eb-garamond-latin-400-italic.woff2","fuentes/eb-garamond-latin-ext-400-italic.woff2","fuentes/eb-garamond-latin-ext-wght-normal.woff2","fuentes/eb-garamond-latin-wght-normal.woff2"];
self.addEventListener("install",e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("escribiendo-")&&x!==CACHE) /* solo las copias de esta app */.map(x=>caches.delete(x)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch",e=>{ const r=e.request; if(r.method!=="GET"||new URL(r.url).origin!==location.origin) return;
  e.respondWith(fetch(r).then(res=>{ if(res.ok){ const cp=res.clone(); caches.open(CACHE).then(c=>c.put(r,cp)); } return res; })
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?caches.match("index.html"):undefined)))); });
