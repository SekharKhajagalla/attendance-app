const CACHE_NAME = 'shift-ot-pwa-v1';
   const SHELL_FILES = ['./', './index.html'];

   self.addEventListener('install', (e) => {
     e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_FILES)));
     self.skipWaiting();
   });

   self.addEventListener('activate', (e) => {
     e.waitUntil(self.clients.claim());
   });

   self.addEventListener('fetch', (e) => {
     if (e.request.url.includes('supabase.co')) return;
     e.respondWith(
       fetch(e.request)
         .then((res) => {
           const copy = res.clone();
           caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
           return res;
         })
         .catch(() => caches.match(e.request))
     );
   });
