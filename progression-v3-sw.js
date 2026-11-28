/* Progression Pau FC (v3) : la page s'ouvre même sans réseau (dernière version vue). Les données passent par le script du club : jamais mises en cache ici, l'outil garde ses saisies dans le téléphone et les envoie au retour du réseau. */
const C="progression-v3-paufc-v1";const FILES=["progression-v3.html","progression-v3.webmanifest","progression-icon-192.png","progression-icon-512.png","progression-icon-180.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("progression-v3-paufc")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
