// V1.3.6: network only; no cache of private data.
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim())); // Network only: no caching of exams, assets or API responses.
