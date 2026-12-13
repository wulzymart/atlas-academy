const CACHE='atlas-academy-pages-5.1'
const SHELL=['./','./index.html','./style.css','./lesson-copy.js','./weekly-resources.js','./academy.js','./manifest.webmanifest','./icon-192.png','./icon-512.png']
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE)
  await cache.addAll(SHELL.map(path=>new Request(path,{cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith('atlas-academy-pages-')&&name!==CACHE)await caches.delete(name)
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url)
  if(req.method!=='GET'||url.origin!==location.origin)return
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE)
    const cached=await cache.match(req,{ignoreSearch:true})
    if(cached)return cached
    try{return await fetch(req)}catch{
      return req.mode==='navigate'?await cache.match('./index.html'):Response.error()
    }
  })())
})
