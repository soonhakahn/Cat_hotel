// 한 번 열면 인터넷 없이도 됩니다. 새 판이 있으면 먼저 받습니다.
const C = 'darae-game';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['./index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png']))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET') return; e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, k))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))); });
