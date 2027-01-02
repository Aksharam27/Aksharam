/* Offline support. Change V whenever you upload new files. */
var V="aksh-v4";
var FILES=["./","index.html","features.js","i18n.js","jsqr.js","qrcode.js","manifest.json","icon-192.png","icon-512.png","mahant-swami.jpg","sm-floor-1.webp","sm-floor-2.webp","sm-floor-3.webp"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!=V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
 var r=e.request,u=new URL(r.url);
 if(r.method!="GET"||u.origin!=location.origin)return;  /* Supabase and Google calls are never cached */
 var fresh=fetch(r).then(function(res){if(res.ok){var copy=res.clone();e.waitUntil(caches.open(V).then(function(c){return c.put(r,copy)}))}return res});
 /* pages and code: network first, so updates arrive together; images: cache first */
 if(/\.(png|jpg|webp)$/.test(u.pathname))e.respondWith(caches.match(r).then(function(m){return m||fresh}));
 else e.respondWith(fresh.catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match("index.html")})}));
});
