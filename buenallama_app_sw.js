const C='buenallama-app-v2';
const F=["buenallama_app.html", "buenallama_app.webmanifest", "buenallama_icon_192.png", "buenallama_icon_512.png", "buenallama_app_equipo_pellet.jpg", "buenallama_app_equipo_aire.jpg", "buenallama_app_trabajo_slim.jpg", "buenallama_app_trabajo_esquina.jpg", "buenallama_app_trabajo_lena.jpg", "buenallama_app_trabajo_aires.jpg","ios-instalar.js","buenallama_icon_180.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(!F.some(f=>u.pathname.endsWith('/'+f)))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
