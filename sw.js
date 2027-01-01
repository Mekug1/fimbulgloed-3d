/* Newest version first; the stored copy is used when there is no network, or it is too slow. */
const C='fimbulgloed-2',F=['./','skal.js','skal.css','three.min.js','ikon-180.png','ikon-512.png','skrift/skrift.css','skrift/grenze-gotisch-500.woff2','skrift/alegreya-sans-500.woff2','skrift/alegreya-sans-800.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),net=fetch(q).then(r=>{if(r.status===200)e.waitUntil(c.put(q,r.clone()));return r}),old=await c.match(q,{ignoreSearch:true});
  if(!old)return net;net.catch(()=>{});return Promise.race([net.catch(()=>old),new Promise(f=>setTimeout(f,6000,old))])})())});
