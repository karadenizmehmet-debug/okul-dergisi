/* Sürüm, js/app.js içindeki APP_VERSION ile aynı olmalı */
const CACHE='okul-dergisi-v0.12.0';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./manifest.json'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('okul-dergisi-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const al=()=>fetch(e.request.mode==='navigate'?e.request.url:e.request,{cache:/\.(jpg|png|woff2)$/.test(u.pathname)?'default':'no-cache'}).then(c=>{if(c.ok){const k=c.clone();caches.open(CACHE).then(x=>x.put(e.request,k))}return c});
 /* görsel ve yazı tipi önbellekten, gerisi önce internetten */
 e.respondWith(/\.(jpg|png|woff2)$/.test(u.pathname)?caches.match(e.request).then(c=>c||al()):al().catch(()=>caches.match(e.request).then(c=>c||Response.error())))});
