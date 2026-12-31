// Cache-first for this build's files. A new build installs beside the old one and
// takes over when the player asks or the game is next opened, never in the middle of a round.
const PREFIX = 'pocket-hoops-';
const CACHE = PREFIX + 'a6c31fbc5b0f';
const FILES = ["./","assets/index-CZYFPvt8.js","assets/index-Drj9kYmL.css","assets/sofia-sans-extra-condensed-latin-wght-normal-BaZmhfCQ.woff2","assets/sofia-sans-latin-wght-normal-BGkb8aGa.woff2","frost.jpg","manifest.webmanifest","paw.webp","balls/CREDITS.md","balls/denim.jpg","balls/nebula.jpg","combo/CREDITS.md","combo/edge.webp","combo/ink.webp","combo/word.webp","fire/CREDITS.md","fire/fire.webp","floors/CREDITS.md","floors/asphalt.jpg","floors/desert.jpg","floors/herringbone.jpg","floors/logs.jpg","floors/mats.jpg","floors/planks.jpg","floors/pool.jpg","floors/rubber.jpg","floors/steel.jpg","floors/street.jpg","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","places/CREDITS.md","places/beach-small.jpg","places/bulb.jpg","places/city.jpg","places/dust.jpg","places/fern.bin","places/fern.webp","places/forest-small.jpg","places/forest.jpg","places/leaves-n.jpg","places/leaves.jpg","places/moon-small.jpg","places/moon.jpg","places/moss.jpg","places/pebbles-n.jpg","places/pebbles.jpg","places/roof-small.jpg","places/sand-n.jpg","places/sand.jpg","sounds/CREDITS.md","sounds/beach-1.mp3","sounds/beach.mp3","sounds/board-1.mp3","sounds/bounce-1.mp3","sounds/bounce-2.mp3","sounds/bounce-3.mp3","sounds/breeze.mp3","sounds/chain-1.mp3","sounds/chain-2.mp3","sounds/chime-79.mp3","sounds/chime-84.mp3","sounds/chime-91.mp3","sounds/chime-96.mp3","sounds/clack-1.mp3","sounds/clapping-1.mp3","sounds/clapping-2.mp3","sounds/clink.mp3","sounds/coin-1.mp3","sounds/coin-2.mp3","sounds/coindrop.mp3","sounds/cookie.mp3","sounds/crack-1.mp3","sounds/crack-2.mp3","sounds/cradle-1.mp3","sounds/cradle-2.mp3","sounds/cradle-3.mp3","sounds/deflate.mp3","sounds/fizz.mp3","sounds/football-1.mp3","sounds/football-2.mp3","sounds/forest.mp3","sounds/glass-1.mp3","sounds/glass-2.mp3","sounds/golf-1.mp3","sounds/horn.mp3","sounds/ice-1.mp3","sounds/ice-2.mp3","sounds/ice-3.mp3","sounds/ignite.mp3","sounds/inflate.mp3","sounds/jungle.mp3","sounds/lava.mp3","sounds/marble-1.mp3","sounds/marble-2.mp3","sounds/marble-3.mp3","sounds/marble-4.mp3","sounds/marble-5.mp3","sounds/menu.mp3","sounds/meow.mp3","sounds/moon.mp3","sounds/musicbox.mp3","sounds/net-1.mp3","sounds/net-2.mp3","sounds/ooh-big.mp3","sounds/ooh-small.mp3","sounds/paper.mp3","sounds/plastic-1.mp3","sounds/plastic-2.mp3","sounds/pop-1.mp3","sounds/pop-2.mp3","sounds/pour.mp3","sounds/rain.mp3","sounds/rim-1.mp3","sounds/rim-2.mp3","sounds/rim-3.mp3","sounds/roof.mp3","sounds/rustle-1.mp3","sounds/rustle-2.mp3","sounds/rustle-3.mp3","sounds/sand.mp3","sounds/scratch.mp3","sounds/shatter.mp3","sounds/shock.mp3","sounds/sleigh-1.mp3","sounds/sleigh-2.mp3","sounds/sleigh-3.mp3","sounds/slice.mp3","sounds/slosh-1.mp3","sounds/slosh-2.mp3","sounds/slosh-3.mp3","sounds/smash.mp3","sounds/splash-1.mp3","sounds/splash-2.mp3","sounds/tada.mp3","sounds/tennis-1.mp3","sounds/tennis-2.mp3","sounds/thunder-1.mp3","sounds/thunder-2.mp3","sounds/thunder-3.mp3","sounds/tick.mp3","sounds/tom-high.mp3","sounds/tom-low.mp3","sounds/tom-mid.mp3","sounds/toss.mp3","sounds/waves.mp3","sounds/whistle.mp3","sounds/wipe-1.mp3","sounds/wipe-2.mp3","sounds/wipe-3.mp3","sounds/wobble.mp3","sounds/wool-1.mp3","sounds/wool-2.mp3","toys/CREDITS.md","toys/earth-sky.jpg","toys/earth.jpg"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('message', (e) => { if (e.data === 'take over') self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(CACHE).then((c) => c.match(key, { ignoreVary: true })).then((hit) => hit ?? fetch(e.request)));
});
