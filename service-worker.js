const CACHE_NAME='rexx-cpns-academy-shell-v7.54.0';
const APP_SHELL=[
 './',
 './index.html',
 './styles.css',
 './app.js',
 './manifest.webmanifest',
 './favicon.svg',
 './icons/rexx-192.png',
 './icons/rexx-512.png'
];
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE_NAME);
  await Promise.allSettled(APP_SHELL.map(path=>cache.add(path)));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith('rexx-cpns-academy-shell-')&&key!==CACHE_NAME).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;
 if(request.mode==='navigate'){
  event.respondWith((async()=>{
   try{
    const response=await fetch(request);
    if(response&&response.ok){const cache=await caches.open(CACHE_NAME);cache.put('./index.html',response.clone());}
    return response;
   }catch(error){
    const cache=await caches.open(CACHE_NAME);
    return (await cache.match(request))||(await cache.match('./index.html'))||Response.error();
   }
  })());
  return;
 }
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE_NAME),cached=await cache.match(request);
  if(cached)return cached;
  try{
   const response=await fetch(request);
   if(response&&response.ok)cache.put(request,response.clone());
   return response;
  }catch(error){return cached||Response.error();}
 })());
});
