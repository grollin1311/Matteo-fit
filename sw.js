const C='matteofit-v2.1.1';
const assets=['./index.html','./manifest.webmanifest','./icon.png','./icon512.png'];
const index=new URL('./index.html',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(assets.map(a=>new Request(new URL(a,self.registration.scope),{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();await Promise.all((await caches.keys()).filter(k=>k.startsWith('matteofit-')&&k!==C).map(k=>caches.delete(k)));})()));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')e.waitUntil(self.skipWaiting());});
self.addEventListener('fetch',e=>{const r=e.request;const u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C);try{const res=await fetch(r,{cache:'no-store'});if(!res.ok)throw Error('HTTP '+res.status);if(res.headers.get('content-type')?.includes('text/html'))await c.put(index,res.clone());return res;}catch(err){return (await c.match(index))||Response.error();}})());return;}
e.respondWith((async()=>{const c=await caches.open(C);return (await c.match(r))||fetch(r);})());});
