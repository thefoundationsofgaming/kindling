/** Network-only shell worker. No root assets or saves are cached or rewritten. */
self.addEventListener('install',function(event){event.waitUntil(self.skipWaiting());});
self.addEventListener('activate',function(event){event.waitUntil(self.clients.claim());});
/** A fetch handler for the scoped launcher, not an offline copy of the root game. */
self.addEventListener('fetch',function(event){
 if(event.request.method==='GET')event.respondWith(fetch(event.request));
});
