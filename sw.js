const CACHE="shawali-optical-shell-v47";
const ASSETS=[
 "./",
 "./index.html?v=patient-colors-reference-20270107",
 "./styles.css?v=patient-colors-reference-20270107",
 "./app.js?v=patient-colors-reference-20270107",
 "./manifest.webmanifest",
 "./icons/quick-actions.webp",
 "./icons/shawali-premium-3d.svg?v=patient-colors-reference-20270107",
 "./login-background.svg?v=4"
];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request).then(res=>{
  const copy=res.clone();
  caches.open(CACHE).then(c=>c.put(e.request,copy));
  return res;
 }).catch(()=>caches.match(e.request).then(hit=>hit||caches.match("./index.html"))));
});
