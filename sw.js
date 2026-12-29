// Filled in by finish_web.py. A new build has a new CACHE name; it is
// downloaded in the background and used the next time the app is opened.
const CACHE = 'callguard360-810fa33e46af';
const FILES = [
 "./",
 "assets/AssetManifest.bin",
 "assets/AssetManifest.bin.json",
 "assets/FontManifest.json",
 "assets/NOTICES",
 "assets/fonts/MaterialIcons-Regular.otf",
 "assets/fonts/Roboto-Bold.ttf",
 "assets/fonts/Roboto-Medium.ttf",
 "assets/fonts/Roboto-Regular.ttf",
 "assets/shaders/ink_sparkle.frag",
 "assets/shaders/stretch_effect.frag",
 "canvaskit/canvaskit.js",
 "canvaskit/canvaskit.wasm",
 "flutter.js",
 "flutter.js.map",
 "flutter_bootstrap.js",
 "icons/icon-180.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "index.html",
 "main.dart.js",
 "manifest.json",
 "register.js",
 "version.json"
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) =>
    cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith('callguard360-') && name !== CACHE) {
        await caches.delete(name);
      }
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' ||
      new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = request.mode === 'navigate'
        ? await cache.match('./')
        : await cache.match(request, { ignoreSearch: true });
    return saved || fetch(request);
  })());
});
