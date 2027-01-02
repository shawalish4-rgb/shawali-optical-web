const CACHE="shawali-optical-shell-v58-refrapro-exam";
const ASSETS=[
 "./",
 "./index.html",
 "./styles.css?v=photo-dashboard-v3-20270101",
 "./dashboard-refine.css?v=refrapro-exam-20270102",
 "./app.js?v=refrapro-exam-20270102b",
 "./manifest.webmanifest",
 "./icons/quick-actions.webp",
 "./icons/shawali-premium-3d.svg?v=patient-directory-screen-20270110",
 "./login-background.svg?v=4"
];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request).then(res=>{
  if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
  return res;
 }).catch(()=>caches.match(e.request).then(hit=>hit||caches.match("./index.html"))));
});
