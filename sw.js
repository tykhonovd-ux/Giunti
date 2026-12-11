/* Офлайн: оболочка приложения хранится на телефоне. Данные идут через backend.js. */
const V='giunti-v22';
const SHELL=['./','index.html','app.js','backend.js','config.js','manifest.webmanifest','lib/supabase.js','lib/leaflet.js','lib/leaflet.css','icons/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='giunti-tiles'&&k!=='giunti-photos').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 // база и вход: только сеть
 if(/supabase\.co$/.test(u.hostname)&&!u.pathname.includes('/storage/v1/object/public/'))return;
 // плитки карты и фото: кэш, затем сеть
 if(u.hostname.endsWith('tile.openstreetmap.org')||u.pathname.includes('/storage/v1/object/public/')){
  const name=u.hostname.endsWith('openstreetmap.org')?'giunti-tiles':'giunti-photos';
  e.respondWith(caches.open(name).then(async c=>{const hit=await c.match(r);if(hit)return hit;try{const res=await fetch(r);if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}catch(err){return hit||Response.error()}}));return;
 }
 if(u.origin!==location.origin)return;
 // свои файлы: сеть, при отсутствии связи кэш (так обновления приходят сразу)
 e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))));
});
