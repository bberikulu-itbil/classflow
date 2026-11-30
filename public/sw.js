// ClassFlow service worker: only makes the site installable (PWA). Nothing is cached for later:
// every page comes from the network, so each deploy reaches the installed app at once.
// Offline, the last loaded page is shown instead of the browser's error page.
const PAGE = 'cf-page-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return; // scripts, pictures, Supabase: the browser as usual
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(PAGE).then(x => x.put('./', c)); return r; })
    .catch(() => caches.match('./')));
});
