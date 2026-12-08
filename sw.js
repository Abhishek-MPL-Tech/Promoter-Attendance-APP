const CACHE_NAME = 'promoter-attendance-v1';

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll([
        './',
        './index.html',
        './manifest.json',
        './icon.svg'
      ])
    )
  );

  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    self.clients.claim()
  );
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Never cache attendance submissions or Google Apps Script pages.
  if (url.hostname.includes('google.com') ||
      url.hostname.includes('googleusercontent.com')) {
    return;
  }

  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request).then(response =>
        response || new Response('You are offline. Please reconnect.', {
          headers: { 'Content-Type': 'text/plain' }
        })
      )
    )
  );
});
