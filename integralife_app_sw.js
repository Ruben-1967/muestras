const C='integralife-app-v1';
const F=['integralife_app.html','integralife_app.webmanifest','integralife_icon_192.png','integralife_icon_512.png','integralife_icon_180.png','integralife_app_logo.png','integralife_app_familia.jpg','ios-instalar.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(!F.some(f=>u.pathname.endsWith('/'+f))&&!/\/integralife_app_[a-z]+\.jpg$/.test(u.pathname))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
