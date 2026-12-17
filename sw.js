'use strict';
const CACHE='piano-playroom-v2-3042cf04ba1b4cde';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)));
 // Do not replace an active game while it is being played.
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const names=await caches.keys();
  await Promise.all(names.filter(n=>n.startsWith('piano-playroom-v2-')&&n!==CACHE).map(n=>caches.delete(n)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==self.location.origin)return;
 const known=new Set(ASSETS.map(a=>new URL(a,self.registration.scope).pathname));
 if(!known.has(url.pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  // Serve the version installed together as a unit. Updates activate on a later visit.
  const found=await cache.match(url.pathname);
  if(found)return found;
  try{return await fetch(event.request);}
  catch(error){
   if(event.request.mode==='navigate')return cache.match('./index.html');
   throw error;
  }
 })());
});
