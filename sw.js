const CACHE = 'daybook-v6';
const SHELL = ['./', './index.html', './manifest.json', './favicon.ico'];

self.addEventListener('install', e => {
  self.skipWaiting();
  // Add files one at a time so a missing optional file cannot stop the worker installing.
  e.waitUntil(
    caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {}))))
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  // Leave Google sign-in, Drive, map tiles, fonts and Leaflet to the network untouched.
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(openApp(req));
    return;
  }
  e.respondWith(staleWhileRevalidate(req));
});

// Network first for the app page, but fall back to the saved copy after 4 seconds
// so a weak phone signal cannot leave the installed app on a blank screen.
function openApp(req) {
  const net = fetch(req).then(res => {
    if (res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put('./index.html', copy));
    }
    return res;
  });
  const timeout = new Promise((_, reject) => setTimeout(reject, 4000));
  return Promise.race([net, timeout]).catch(() =>
    caches.match('./index.html').then(saved => saved || net)
  );
}

// Same-origin files (manifest, icons): show the saved copy now, refresh it in the background.
function staleWhileRevalidate(req) {
  return caches.open(CACHE).then(c =>
    c.match(req).then(saved => {
      const net = fetch(req)
        .then(res => {
          if (res.ok) c.put(req, res.clone());
          return res;
        })
        .catch(() => saved || Response.error());
      return saved || net;
    })
  );
}
