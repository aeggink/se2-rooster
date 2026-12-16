const C='se2-de6c50c4';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('se2-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const bewaar=async(q,r)=>{if(r.ok||r.type==='opaque')await(await caches.open(C)).put(q,r.clone());return r};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 if(q.mode==='navigate')e.respondWith(fetch(q).then(r=>bewaar('./',r)).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>bewaar(q,r))));
});
