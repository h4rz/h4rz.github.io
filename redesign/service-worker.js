// Retire the previous React site's cache-first worker for returning visitors.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', event => event.waitUntil(self.registration.unregister()))
