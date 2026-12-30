const V='kakshah-1c9e5ef3bd', F='kakshah-fonts', SHELL=['./','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kakshah-')&&n!==V&&n!==F).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate'&&u.href.startsWith(self.registration.scope))e.respondWith(fetch(r).catch(()=>caches.match('./',{cacheName:V})));
 else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open(F).then(async c=>{const m=await c.match(r);if(m)return m;const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}));
});
