const C='catavas-app-v3';
const F=['huevos_catavas_app.html','huevos_catavas_app.webmanifest','huevos_catavas_icon_192.png','huevos_catavas_icon_512.png','ios-instalar.js','huevos_catavas_icon_180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(!F.some(f=>u.pathname.endsWith('/'+f)))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
