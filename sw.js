const CACHE = 'ielts-master-7-v1';
const ASSETS = ['./', './index.html', './academy_data.js', './pro_modules.js', './manifest.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  if (e.request.url.includes('wikipedia.org') || e.request.url.includes('datamuse.com') || e.request.url.includes('dictionaryapi.dev')) {
    e.respondWith(fetch(e.request).catch(() => new Response('{}', {headers:{'Content-Type':'application/json'}})));
    return;
  }
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});
