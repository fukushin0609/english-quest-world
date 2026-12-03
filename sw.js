const CACHE = 'eqw-app-1.1.1';
const SCOPE = new URL(self.registration.scope);
const SHELL = ['./index.html','./app.css','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil((async () => { for (const name of await caches.keys()) if (name.startsWith('eqw-app-') && name !== CACHE) await caches.delete(name); await self.clients.claim(); })()));
self.addEventListener('fetch', event => {
  const req=event.request, url=new URL(req.url);
  if(req.method !== 'GET' || url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname)) return;
  if(req.mode === 'navigate') { event.respondWith((async()=>{try{const r=await fetch(req); if(r.ok){ const cache=await caches.open(CACHE); await cache.put('./index.html',r.clone()); return r; }}catch(e){} return (await caches.match('./index.html')) || Response.error();})()); return; }
  if(SHELL.some(path => new URL(path,SCOPE).pathname === url.pathname)) event.respondWith((async()=>{const cache=await caches.open(CACHE); const cached=await cache.match(req,{ignoreSearch:true}); return cached || fetch(req);})());
});
