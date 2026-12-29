const C='mrvita-guia-v5';
const F=['mrvita_app.html','mrvita_app.webmanifest','mrvita_icon_192.png','mrvita_icon_512.png','mrvita_app_logo.png','mrvita_app_holanda.jpg','mrvita_app_salida.jpg','mrvita_app_lascondes.jpg','mrvita_app_lastarria.jpg','ios-instalar.js','mrvita_icon_180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(!F.some(f=>u.pathname.endsWith('/'+f)))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
