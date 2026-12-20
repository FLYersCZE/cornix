// Cornix: minimální service worker, aby šla hra přidat na plochu jako aplikace.
// Nic neukládá, všechno se načítá normálně ze sítě.
self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function(){});
