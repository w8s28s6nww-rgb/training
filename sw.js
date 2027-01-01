const CACHE="oh-training-v7";
const ASSETS=["./","index.html","styles.css","plan.js","muscles.js","app.js","nut.js","vendor/zxing-browser.min.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/apple-touch-icon.png","icons/icon-192.png?v=5","icons/icon-512.png?v=5","icons/icon-maskable-512.png?v=5","icons/apple-touch-icon.png?v=5"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const url=new URL(e.request.url);
  if(url.origin!==location.origin){e.respondWith(fetch(e.request));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}
    return res}).catch(()=>e.request.mode==="navigate"?caches.match("index.html"):undefined)));
});
