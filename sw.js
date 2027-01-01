// Garde toute l'appli dans le téléphone. Changer V à chaque nouvelle version des fichiers.
// Les fichiers sont rangés dans une base propre à Pierres, et non dans le cache commun à
// l'adresse github.io : aucune autre appli de la même adresse ne peut les effacer par son ménage.
const V=5;
const F=['index.html','app.js','anthropic.js','fiches.json','leaflet.js','leaflet.css','france.json','gloock.woff2','figtree.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const base=()=>new Promise((ok,ko)=>{const r=indexedDB.open('pierres-fichiers',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)});
const lit=async k=>{const b=await base();try{return await new Promise((ok,ko)=>{const r=b.transaction('f').objectStore('f').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)})}finally{b.close()}};
const charge=async k=>{const r=await fetch(k,{cache:'reload'});if(!r.ok)throw Error(k);return[k,{type:r.headers.get('content-type')||'',corps:await r.arrayBuffer()}]};
const range=async l=>{const b=await base();try{await new Promise((ok,ko)=>{const t=b.transaction('f','readwrite');for(const[k,v]of l)t.objectStore('f').put(v,k);t.oncomplete=ok;t.onerror=t.onabort=()=>ko(t.error)})}finally{b.close()}};
// tout est téléchargé avant d'être rangé : jamais un mélange de deux versions
self.addEventListener('install',e=>{e.waitUntil(Promise.all(F.map(charge)).then(range).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pierres-foret-')).map(x=>caches.delete(x)))).catch(()=>{}).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),racine=new URL('./',self.location).pathname;
  if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(racine))return;
  const k=e.request.mode==='navigate'?'index.html':u.pathname.slice(racine.length);
  if(!F.includes(k))return;
  e.respondWith((async()=>{const h=await lit(k).catch(()=>null);return h?new Response(h.corps,{headers:{'content-type':h.type}}):fetch(e.request)})());
});
// réparation : remet les fichiers manquants
self.addEventListener('message',e=>{if(e.data!=='verifie')return;e.waitUntil((async()=>{let ok=true;for(const k of F)try{if(!await lit(k))await range([await charge(k)])}catch(x){ok=false}e.source?.postMessage({pret:ok,v:V})})())});
