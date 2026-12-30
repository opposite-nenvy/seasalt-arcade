const prefix='seasalt-arcade-',name=prefix+'f924b5f0dc6756',files=["cat.html","cat.jpg","icon.png","index.html","manifest.webmanifest","offline.js","pour.html","pour.jpg","qr.png","slice.html","slice.jpg","small.png","summer.png","vertical.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const file=e.request.url.slice(self.registration.scope.length).split('?')[0]||'index.html';
 if(!files.includes(file))return;
 e.respondWith(caches.open(name).then(c=>c.match(file)).then(r=>r||fetch(e.request)))
});