// Garde toute l'appli dans le téléphone. Changer V à chaque nouvelle version des fichiers.
const V='pierres-foret-v1';
const F=['./','./index.html','./app.js','./anthropic.js','./fiches.json','./gloock.woff2','./figtree.woff2','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
// ne supprime que ses propres anciennes versions : d'autres applis peuvent partager la même adresse
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pierres-foret-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/ping.txt'))return;
  e.respondWith((async()=>{const c=await caches.open(V),k=e.request.mode==='navigate'?'./index.html':e.request,h=await c.match(k,{ignoreSearch:true});if(h)return h;const r=await fetch(e.request);if(r.ok)e.waitUntil(c.put(k,r.clone()));return r})());
});
// réparation : remet les fichiers manquants
self.addEventListener('message',e=>{if(e.data!=='verifie')return;e.waitUntil((async()=>{const c=await caches.open(V);let ok=true;for(const u of F)if(!await c.match(u)){try{await c.add(new Request(u,{cache:'reload'}))}catch(x){ok=false}}e.source?.postMessage({pret:ok})})())});
