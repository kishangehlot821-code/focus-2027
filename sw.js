const C='focus2027-v1',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const FONTS=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,font=FONTS.test(r.url);
  if(r.method!=='GET'||(!font&&!r.url.startsWith(self.registration.scope)))return;
  const net=()=>fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x});
  e.respondWith(font?caches.match(r).then(m=>m||net()):net().catch(()=>caches.match(r,{ignoreSearch:true})));
});
