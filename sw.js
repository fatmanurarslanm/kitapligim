const C="kitaplik-v3",A=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==location.origin)return;
 if(q.mode==="navigate"){e.respondWith(Promise.race([fetch(q,{cache:"no-store"}),new Promise((_,j)=>setTimeout(j,4000))]).then(n=>{if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put("index.html",c))}return n}).catch(()=>caches.match("index.html").then(r=>r||caches.match("./"))));return}
 e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q).then(n=>{if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put(q,c))}return n})))});
