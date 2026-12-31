const C='medintegral-app-v1';
const F=['medintegral_app.html','medintegral_app.webmanifest','medintegral_icon_180.png','medintegral_icon_192.png','medintegral_icon_512.png','medintegral_logo.png','medintegral_equipo.jpg','ios-instalar.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(!F.some(f=>u.pathname.endsWith('/'+f)))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
