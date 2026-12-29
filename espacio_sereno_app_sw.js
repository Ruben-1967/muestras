const C='espacio-sereno-v1';
const F=['espacio_sereno_app.html','espacio_sereno_app.webmanifest','espacio_sereno_icon_180.png','espacio_sereno_icon_192.png','espacio_sereno_icon_512.png','psicologia_daniela_consulta.jpg','psicologo_fernando_poster.jpg','ios-instalar.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(!F.some(f=>u.pathname.endsWith('/'+f)))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
