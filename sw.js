/* © 2026 Jan Brink. Alle rechten voorbehouden. */
const CACHE='tante-chantal-v39';
const ASSETS=['./','./index.html','./help.js','./src/config.js?v=39','./src/questions.js?v=39','./src/learning.js','./src/gameplay.js','./src/campaign.js?v=39','./src/game-ui.js?v=32-1','./src/character.js?v=39','./src/voice.js?v=39','./src/character.css?v=37','./src/pet-ui.js?v=37','./assets/tante-chantal.png','./manifest.webmanifest','./icons/tante-chantal-icon.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put('./index.html', copy));
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(hit => hit || fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
      return response;
    }))
  );
});
