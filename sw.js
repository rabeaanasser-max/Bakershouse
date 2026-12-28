var C='att-bakery-v37';
var CORE=['./','./index.html','./manifest.json','./firebase-config.js','./push-config.js','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
var CDN=['https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js'];
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(C).then(function(c){
  return Promise.all(CORE.map(function(u){return c.add(u).catch(function(){})})
   .concat(CDN.map(function(u){return c.add(new Request(u,{mode:'cors'})).catch(function(){})})))
 }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
 var r=e.request;if(r.method!='GET')return;
 var u=new URL(r.url);
 if(u.origin==location.origin){
  e.respondWith(caches.match(r).then(function(m){
   var net=fetch(r).then(function(res){
    if(res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}return res;
   }).catch(function(){return m});
   return m||net;
  }));
  return;
 }
 if(/unpkg\.com$/.test(u.hostname)&&u.pathname.indexOf('/leaflet@')>-1){
  e.respondWith(caches.match(r).then(function(m){
   return m||fetch(r).then(function(res){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)});return res})
  }));
  return;
 }
 if(/gstatic\.com$/.test(u.hostname)&&u.pathname.indexOf('/firebasejs/')>-1){
  e.respondWith(caches.match(r).then(function(m){
   return m||fetch(r).then(function(res){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)});return res});
  }));
 }
});
