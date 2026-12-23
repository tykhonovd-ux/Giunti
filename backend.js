/* Связь с Supabase: вход, база записей, фото, офлайн-очередь.
   Даёт приложению тот же интерфейс, что был у артефакта: claude.use('db'|'assets'|'downloads'). */
(function(){
'use strict';
const CFG=window.APP_CONFIG||{};
const lang=()=>{try{return localStorage.getItem('ui')||'ru'}catch(e){return 'ru'}};
const TX={
 ru:{title:'Вход',email:'Эл. почта',pass:'Пароль',go:'Войти',bad:'Неверная почта или пароль',net:'Нет связи с сервером. Попробуйте позже.',cfg:'Приложение ещё не подключено к базе: нет адреса и ключа в config.js.',wait:'Вход…',denied:'Этого адреса нет в списке участников. Попросите владельца добавить его.'},
 it:{title:'Accesso',email:'Email',pass:'Password',go:'Entra',bad:'Email o password errati',net:'Server non raggiungibile. Riprova più tardi.',cfg:'App non collegata al database: mancano URL e chiave in config.js.',wait:'Accesso…',denied:'Questo indirizzo non è tra i membri. Chiedi al proprietario di aggiungerlo.'},
 en:{title:'Sign in',email:'Email',pass:'Password',go:'Sign in',bad:'Wrong email or password',net:'Cannot reach the server. Try again later.',cfg:'The app is not connected to a database yet: config.js has no URL and key.',wait:'Signing in…',denied:'This address is not on the members list. Ask the owner to add it.'}
};
const tx=()=>TX[lang()]||TX.ru;
const ok=CFG.SUPABASE_URL&&CFG.SUPABASE_KEY&&!/YOUR|ВАШ/i.test(CFG.SUPABASE_URL+CFG.SUPABASE_KEY);
const sb=ok&&window.supabase?window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true}}):null;
window.SB=sb;

/* ---------- local storage helpers ---------- */
const LSget=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const LSset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let cache=LSget('sb_cache',{});      // id -> doc (последнее известное с сервера)
let outbox=LSget('sb_outbox',[]);    // [{op:'set'|'del',id,doc}]
// фото, уже загруженные на сервер: ключ -> ссылка (нужно, если запись изменили во время отправки)
let uploaded=LSget('sb_uploaded',{});
const markUp=(k,url)=>{uploaded[k]=url;const ks=Object.keys(uploaded);if(ks.length>500)delete uploaded[ks[0]];LSset('sb_uploaded',uploaded)};
const saveLocal=()=>{LSset('sb_cache',cache);LSset('sb_outbox',outbox)};

/* ---------- IndexedDB for photos taken offline ---------- */
const idb=()=>new Promise((res,rej)=>{const r=indexedDB.open('journal',1);r.onupgradeneeded=()=>r.result.createObjectStore('blobs');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const idbDo=async(mode,fn)=>{const d=await idb();return new Promise((res,rej)=>{const tr=d.transaction('blobs',mode);const q=fn(tr.objectStore('blobs'));tr.oncomplete=()=>res(q&&q.result);tr.onerror=()=>rej(tr.error)})};
const putBlob=(k,b)=>idbDo('readwrite',s=>s.put(b,k));
const getBlob=k=>idbDo('readonly',s=>s.get(k));
const delBlob=k=>idbDo('readwrite',s=>s.delete(k));
const objURL={};
async function fixPendingImgs(root){
 for(const img of (root||document).querySelectorAll('img[src^="pending:"]')){
  const k=img.getAttribute('src').slice(8);
  if(!objURL[k]){const b=await getBlob(k).catch(()=>null);if(!b)continue;objURL[k]=URL.createObjectURL(b)}
  img.src=objURL[k];
 }
}
new MutationObserver(()=>fixPendingImgs()).observe(document.documentElement,{subtree:true,childList:true});

/* ---------- login ---------- */
let user=null,member=true;
function loginScreen(msg){
 return new Promise(resolve=>{
  const T=tx();let el=document.getElementById('login');
  if(!el){el=document.createElement('div');el.id='login';document.body.appendChild(el)}
  el.innerHTML=`<form class="wrap f" style="max-width:420px;margin:12vh auto 0">
   <h2 style="font-family:'Barlow Condensed',sans-serif;font-size:32px;margin:0">${T.title}</h2>
   <label>${T.email}<input class="in" name="e" type="email" autocomplete="username" required></label>
   <label>${T.pass}<input class="in" name="p" type="password" autocomplete="current-password" required></label>
   <button class="btn pri big" type="submit">${T.go}</button>
   <p class="note" id="lgMsg">${msg||''}</p></form>`;
  el.hidden=false;
  if(!sb){el.querySelector('#lgMsg').textContent=T.cfg;return}
  el.querySelector('form').onsubmit=async e=>{
   e.preventDefault();const f=e.target;const m=el.querySelector('#lgMsg');m.textContent=T.wait;
   try{const {data,error}=await sb.auth.signInWithPassword({email:f.e.value.trim(),password:f.p.value});
    if(error){const em=String(error.message||'');m.textContent=(/fetch|network/i.test(em)?T.net:/api key/i.test(em)?'Invalid API key: '+T.cfg:/not confirmed/i.test(em)?'Email not confirmed':T.bad)+' ['+em+']';return}
    user=data.user;el.hidden=true;resolve(user)}catch(err){m.textContent=T.net}
  };
 });
}
const authReady=(async()=>{
 if(!sb){await loginScreen();return}
 const {data}=await sb.auth.getSession();
 if(data&&data.session){user=data.session.user;return}
 // офлайн и сессия уже была: работаем из кэша
 if(!navigator.onLine&&LSget('sb_user',null)){user=LSget('sb_user',null);return}
 await loginScreen();
})().then(()=>{if(user)LSset('sb_user',{id:user.id,email:user.email})});

/* ---------- sync ---------- */
const listeners=[];
function merged(){
 const m={...cache};
 for(const o of outbox){if(o.op==='del')delete m[o.id];else m[o.id]=o.doc}
 return m;
}
function emit(fromCache){
 const m=merged();
 const snap={docs:Object.keys(m).map(id=>({id,data:()=>m[id]})),metadata:{fromCache:!!fromCache}};
 listeners.forEach(l=>{try{l.cb(snap)}catch(e){console.error(e)}});
 window.dispatchEvent(new CustomEvent('sb-status'));
}
async function pull(){
 if(!sb||!navigator.onLine)return false;
 const all={};let from=0;const N=1000;
 for(;;){const {data,error}=await sb.from('jobs').select('id,doc').order('id').range(from,from+N-1);
  if(error){if(/permission|policy|42501/i.test(error.message+error.code)){member=false;window.dispatchEvent(new CustomEvent('sb-status'))}throw error}
  data.forEach(r=>all[r.id]=r.doc);if(data.length<N)break;from+=N}
 member=true;cache=all;saveLocal();return true;
}
let flushing=null;
async function uploadBlob(key,blob,bucket){
 const type=blob.type||'image/jpeg';const ext=type==='application/pdf'?'pdf':type==='image/png'?'png':'jpg';
 const path=`${user?user.id:'anon'}/${key}.${ext}`;
 const {error}=await sb.storage.from(bucket||'photos').upload(path,blob,{contentType:type,upsert:true});
 if(error)throw error;
 if(bucket==='docs')return 'doc:'+path;
 return sb.storage.from('photos').getPublicUrl(path).data.publicUrl;
}
async function flush(){
 if(flushing)return flushing;
 flushing=(async()=>{
  const failed=new Set();let lastErr=null;
  while(sb&&navigator.onLine){
   const o=outbox.find(x=>!failed.has(x));if(!o)break;
   try{
   if(o.op==='set'){
    // сначала догружаем фото, снятые без связи
    for(const p of (o.doc.photos||[])){
     if(String(p.url).startsWith('pending:')){const k=p.url.slice(8);if(uploaded[k]){p.url=uploaded[k];p.id=k;continue}const b=await getBlob(k);
      if(b){p.url=await uploadBlob(k,b);p.id=k;markUp(k,p.url);await delBlob(k).catch(()=>{})}}
    }
    for(const p of (o.doc.files||[])){
     if(String(p.url).startsWith('pending:')){const k=p.url.slice(8);if(uploaded[k]){p.url=uploaded[k];continue}const b=await getBlob(k);
      if(b){p.url=await uploadBlob(k,b,'docs');markUp(k,p.url);await delBlob(k).catch(()=>{})}}
    }
    const {error}=await sb.from('jobs').upsert({id:o.id,doc:o.doc,updated_at:new Date().toISOString()});
    if(error)throw error;cache[o.id]=o.doc;
   }else{
    const {error}=await sb.from('jobs').delete().eq('id',o.id);if(error)throw error;delete cache[o.id];
   }
   outbox=outbox.filter(x=>x!==o);saveLocal();
   }catch(e){failed.add(o);lastErr=e;if(/fetch|network/i.test(String(e&&e.message||e)))break}
  }
  if(lastErr)throw lastErr;
 })().then(()=>true).catch(e=>{console.warn('sync',e);return false}).then(okRun=>{flushing=null;emit(false);if(okRun&&outbox.length&&sb&&navigator.onLine)setTimeout(flush,300)});
 return flushing;
}
async function refresh(){try{await flush();if(await pull())emit(false)}catch(e){console.warn('pull',e);emit(true)}}
let rt=null;
function realtime(){
 if(!sb||rt)return;
 let tm;rt=sb.channel('jobs-live').on('postgres_changes',{event:'*',schema:'public',table:'jobs'},()=>{clearTimeout(tm);tm=setTimeout(refresh,600)}).subscribe();
}
window.addEventListener('online',refresh);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});

const DB={collection:()=>({
 doc:id=>({
  set:async body=>{outbox=outbox.filter(o=>o.id!==id);outbox.push({op:'set',id,doc:JSON.parse(JSON.stringify(body))});saveLocal();emit(true);flush()},
  delete:async()=>{outbox=outbox.filter(o=>o.id!==id);outbox.push({op:'del',id});saveLocal();emit(true);flush()}
 }),
 onSnapshot:(cb,err)=>{listeners.push({cb,err});emit(true);refresh();realtime();return()=>{}}
})};
const ASSETS={upload:async(blob,opt)=>{
 const key=Date.now().toString(36)+Math.random().toString(36).slice(2,8);const bucket=opt&&opt.bucket;
 if(bucket==='docs')await putBlob('file:'+key,blob).catch(()=>{});
 if(sb&&navigator.onLine){try{return {id:key,url:await uploadBlob(key,blob,bucket)}}catch(e){console.warn('upload',e);window.SBX_lastErr=String(e&&e.message||e);if(!/fetch|network|Failed/i.test(window.SBX_lastErr))throw e}}
 await putBlob(key,blob);return {id:key,url:'pending:'+key};
}};
const DOWNLOADS={save:async({filename,data})=>{
 const type=/\.pdf$/i.test(filename)?'application/pdf':/\.xlsx$/i.test(filename)?'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':/\.json$/i.test(filename)?'application/json':'application/octet-stream';
 const blob=data instanceof Blob?data:new Blob([data],{type});
 const file=new File([blob],filename,{type});
 const mobile=/iPhone|iPad|Android/i.test(navigator.userAgent);
 if(mobile&&navigator.canShare&&navigator.canShare({files:[file]})){
  try{await navigator.share({files:[file],title:filename});return}catch(e){if(e&&e.name==='AbortError'){const x=new Error('declined');x.code='declined';throw x}}
 }
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.appendChild(a);a.click();
 setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);
}};

window.claude={use:async k=>{await authReady;return k==='db'?DB:k==='assets'?ASSETS:k==='downloads'?DOWNLOADS:null}};
window.SBX={
 status:()=>({online:navigator.onLine,pending:outbox.length,email:user&&user.email,member,configured:!!sb}),
 signOut:async()=>{try{await sb.auth.signOut()}catch(e){}localStorage.removeItem('sb_user');localStorage.removeItem('sb_cache');location.reload()},
 sync:refresh,
 importJSON:async list=>{const have=merged();const all=Object.entries(have).map(([id,v])=>({id,...v}));const nrm=s=>String(s||'').replace(/\s+/g,'');let n=0;for(const r of list){if(!r.id)continue;const {id,fix,dedupe,addPh,...doc}=r;const dupY=dedupe?all.find(y=>y.id!==id&&y.type===doc.type&&String(y.r||'')===String(doc.r||'')&&nrm(y.nums)===nrm(doc.nums)&&(dedupe==='trn'||y.date===doc.date)):null;
 if(addPh){const tid=have[id]?id:dupY?dupY.id:null;if(tid){const cur=have[tid];const ids=new Set((cur.photos||[]).map(p=>p.id));const add=addPh.filter(p=>!ids.has(p.id));if(add.length){outbox.push({op:'set',id:tid,doc:{...cur,photos:[...(cur.photos||[]),...add],updated:Date.now()}});n++}continue}else doc.photos=[...(doc.photos||[]),...addPh]}
 if(!have[id]&&dupY)continue;if(have[id]){if(fix&&Object.keys(fix).some(k=>have[id][k]!==fix[k])){outbox.push({op:'set',id,doc:{...have[id],...fix,updated:Date.now()}});n++}continue}outbox.push({op:'set',id,doc});n++}saveLocal();emit(true);await flush();return n},
 dump:()=>merged(),
 // документ из закрытой папки docs: сначала с телефона, потом с сервера (и сохраняем на телефоне)
 docBlob:async(id,url)=>{
  let b=await getBlob('file:'+id).catch(()=>null);if(b)return b;
  if(String(url).startsWith('pending:'))return getBlob(url.slice(8));
  if(!sb)throw new Error('offline');
  const path=String(url).replace(/^doc:/,'');
  const {data,error}=await sb.storage.from('docs').download(path);if(error)throw error;
  await putBlob('file:'+id,data).catch(()=>{});return data;
 },
 cacheGet:k=>getBlob(k).catch(()=>null),
 cachePut:(k,blob)=>putBlob(k,blob),
 cachePut:(k,v)=>putBlob(k,v).catch(()=>{})
};
})();
