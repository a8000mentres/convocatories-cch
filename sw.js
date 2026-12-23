// La pàgina: primer la xarxa, i si no n'hi ha, l'última còpia. La resta: la còpia, i es renova per sota.
const C='cch-2',BASE=['./','manifest.webmanifest','icona-192.png','icona-512.png','icona-180.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cch-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
 e.respondWith(caches.open(C).then(async c=>{
  if(r.mode==='navigate'){try{const n=await fetch(r,{cache:'no-cache'});if(n.ok)await c.put('./',n.clone());return n}catch(x){return(await c.match('./'))||Response.error()}}
  const old=await c.match(r),net=fetch(r).then(n=>{if(n.ok||n.type==='opaque')c.put(r,n.clone());return n});
  if(old){net.catch(()=>{});return old}return net}))});
