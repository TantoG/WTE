// Primero la red (así la base se actualiza); sin conexión, la última copia.
const C='wte1-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','Base/WTE1.db','vendor/sqljs/sql-wasm-browser.js','vendor/sqljs/sql-wasm-browser.wasm'])))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
