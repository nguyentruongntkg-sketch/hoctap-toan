/* Toán AG1 – service worker
   - Tệp trong d/ có ?v=… (KaTeX, phông, ngân hàng đề từng khối): lấy từ bộ nhớ máy nếu đã có (tải 1 lần).
   - Các tệp khác: lấy bản mới khi có mạng, dùng bản đã lưu khi mất mạng. */
var C='toan-ag1-v2',CD='toan-ag1-d1';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png']).catch(function(){});}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C&&n!==CD;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);if(u.origin!==self.location.origin)return;
 if(/\/d\/[^/]+$/.test(u.pathname)&&/[?&]v=/.test(u.search)){
  e.respondWith(caches.open(CD).then(function(c){return c.match(r).then(function(m){return m||fetch(r).then(function(res){if(res&&res.ok){c.put(r,res.clone());
   c.keys().then(function(ks){var name=u.pathname.split('/').pop();ks.forEach(function(k){var ku=new URL(k.url);if(ku.pathname.split('/').pop()===name&&ku.search!==u.search)c.delete(k);});});}return res;});});}));return;}
 e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp);});}return res;}).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match('./index.html');});}));});
