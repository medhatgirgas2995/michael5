self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('app').then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!/^https:\/\/(fonts\.|cdn\.jsdelivr)/.test(r.url)&&new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open('app').then(k=>k.put(r,c))}return x}).catch(()=>caches.match(r)));
});
