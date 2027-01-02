// Al publicar cambios, sube el número de versión para que se actualice la copia sin internet.
const CACHE='blitz-v8-3',ARCHIVOS=['./','index.html','manifest.webmanifest','src/estilo.css',
 ...['nucleo','operaciones','consejos','ajustes','registro','partida','resultado','examen','rafaga','objetivo','lluvia','eco','bloques','inicio'].map(n=>`src/${n}.js`),
 ...['barlow-latin-500','barlow-latin-600','barlow-condensed-latin-600','barlow-condensed-latin-700'].map(n=>`assets/fuentes/${n}-normal.woff2`),
 ...[180,192,512].map(n=>`assets/iconos/icono-${n}.png`)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('blitz-')&&x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
