const C='eq-33';
const FILES=['./','index.html','manifest.webmanifest','icon.png','rpg.css','rpg.js','territoires.webp','artefacts.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>/^eq-\d+$/.test(k)&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const clone=r.clone();caches.open(C).then(c=>c.put(e.request,clone));}return r}).catch(async()=>await caches.match(e.request)||(e.request.mode==='navigate'?await caches.match('index.html'):Response.error())));
});
