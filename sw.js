const V='ica-20261223163009';
const FILES=[];
const T=ms=>new Promise((_,j)=>setTimeout(()=>j(new Error('t')),ms));
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.allSettled(FILES.map(f=>c.add(new Request(f,{cache:'reload'}))))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const put=(r,res)=>{if(res&&res.status===200){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp)).catch(()=>{})}return res};
const hit=r=>caches.match(r,{ignoreSearch:true});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(u.pathname.endsWith('/version.json'))return;
  const fresh=r.mode==='navigate'||/\.(html|json)$/.test(u.pathname)||u.pathname.endsWith('/');
  if(fresh) e.respondWith(Promise.race([fetch(r).then(res=>put(r,res)),T(4000)]).catch(()=>hit(r).then(m=>m||fetch(r))));
  else e.respondWith(hit(r).then(m=>m||fetch(r).then(res=>put(r,res))));
});
