/* Kocka padla sa presťahovala na /kockapadla/. Tento súbor nahradí starý service worker a odregistruje ho.
   Cache nemaže: nová adresa je na tom istom webe a používa tie isté názvy cache. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.registration.unregister()));
