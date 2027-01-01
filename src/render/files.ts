/** The files that each environment is made of. The page asks for the chosen one's before the game itself has loaded (see vite.config.ts). */
export const FILES: Record<string, string[]> = {
  beach: ['sand.jpg', 'sand-n.jpg', 'beach-front.webp'],
  forest: ['leaves.jpg', 'leaves-n.jpg', 'moss.jpg', 'forest.jpg', 'forest-back.webp', 'forest-fern.webp', 'forest-front.webp'],
  roof: ['pebbles.jpg', 'pebbles-n.jpg', 'city.jpg', 'bulb.jpg'],
  moon: ['dust.jpg', 'moon.jpg'],
  tokyo: ['tar.jpg', 'tokyo.jpg'],
  london: ['setts.jpg', 'london.jpg'],
  sahara: ['sand.jpg', 'sahara.jpg'],
  antarctica: ['snow.jpg', 'antarctica.jpg', 'ice-front.webp', 'ice-middle.webp'],
  paris: ['pave.jpg', 'paris.jpg'],
  graveyard: ['graves.jpg', 'graveyard.jpg', 'graves-back.webp', 'graves-front.webp', 'graves-candle.jpg'],
  reef: ['sand.jpg', 'reef.jpg', 'reef-front.webp', 'reef-middle.webp', 'reef-back.webp'],
  window: ['window.jpg'],
  palace: ['marble.jpg', 'palace.jpg'],
  playroom: ['playroom.jpg'],
  cell: ['cell.jpg'], summit: ['summit.jpg'],
  ruins: ['tar.jpg', 'ruins.jpg', 'grime.jpg'],
};
