const C='planb-eventosur-app-v1';
const F=["planb_eventosur_app.html", "planb_eventosur_app.webmanifest", "planb_eventosur_icon_192.png", "planb_eventosur_icon_512.png", "planb_eventosur_icon_180.png", "ios-instalar.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(!F.some(f=>u.pathname.endsWith('/'+f))&&!/planb_eventosur_[a-z]+\.jpg$/.test(u.pathname))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
