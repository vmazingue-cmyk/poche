// Garde les fichiers de la page pour l'ouvrir sans réseau. Rien d'autre n'est gardé ici.
const V = 'poche-12f1bf8f76', F = ["./", "./_expo/static/js/web/index-f0ec7dc4b4f080d52196db4a24389efa.js", "./assets/assets/poli.3926d9ec7c6a34dfb8ba493641dbad60.png", "./assets/node_modules/@expo-google-fonts/nunito/400Regular/Nunito_400Regular.f04f0e9ff969fd52a75deade3a9761cd.ttf", "./assets/node_modules/@expo-google-fonts/nunito/600SemiBold/Nunito_600SemiBold.b1364260246b29fd9393a1a071f3af61.ttf", "./assets/node_modules/@expo-google-fonts/nunito/700Bold/Nunito_700Bold.c133c0b8cd169e7798d0cd239477cf32.ttf", "./assets/node_modules/@expo-google-fonts/nunito/800ExtraBold/Nunito_800ExtraBold.2b1bb82750274fc2d1043bf3891cb531.ttf", "./assets/node_modules/@expo-google-fonts/nunito/900Black/Nunito_900Black.3ffae19d12dc67269f5cdd8d7a0aaeaf.ttf", "./demarrer.js", "./favicon.ico", "./icone-180.png"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(F.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k !== V && k.startsWith('poche-')).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin) return;
  e.respondWith(caches.open(V).then((c) => c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true })).then((x) => x || fetch(r)));
});
