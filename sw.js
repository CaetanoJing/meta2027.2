const CACHE='meta2027-v2';
const ROOT=new URL('./',self.location.href).href;
const ASSETS=['./','./index.html','./styles.css','./app.js','./avatar.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('meta2027-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!ASSETS.includes(e.request.url)&&e.request.mode!=='navigate')return;if(!e.request.url.startsWith(ROOT))return;e.respondWith((async()=>{const cache=await caches.open(CACHE);if(e.request.mode==='navigate'){try{const r=await fetch(e.request);if(r.ok)return r;}catch{}return await cache.match(new URL('index.html',ROOT).href)||Response.error();}const cached=await cache.match(e.request);if(cached)return cached;return fetch(e.request);})());});
