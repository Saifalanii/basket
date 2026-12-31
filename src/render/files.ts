/** The files that each environment is made of. The page asks for the chosen one's before the game itself has loaded (see vite.config.ts). */
export const FILES: Record<string, string[]> = {
  beach: ['sand.jpg', 'sand-n.jpg'],
  forest: ['leaves.jpg', 'leaves-n.jpg', 'moss.jpg', 'forest.jpg', 'fern.webp'],
  roof: ['pebbles.jpg', 'pebbles-n.jpg', 'city.jpg', 'bulb.jpg'],
  moon: ['dust.jpg', 'moon.jpg'],
  ruins: ['tar.jpg', 'ruins.jpg', 'grime.jpg'],
};
