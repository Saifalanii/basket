import type { Weave } from './weaves.ts';
import type { Pattern } from './patterns.ts';

/** Colours for the case, the court and the screens around them. */
export interface Theme {
  id: string; name: string; needs: string | null; price?: number;
  /** The studio outside the glass, top to bottom. */
  out: [string, string, string];
  /** The back panel behind the hoop, top to bottom. */
  wall: [string, string, string];
  /** Court ground, and the painted zone. With `wood` the ground is boards of that colour and only the lane is painted. */
  ground: string; zone: string; wood?: boolean;
  /** Outline of the glass. */
  line: string;
  /** Panels, the shade under big letters, and the main button with its edge. */
  panel: string; shade: string; button: string; edge: string;
  /** Its wall is white: letters that stand on it are dark. */
  bright?: boolean;
}

export const THEMES: Theme[] = [
  { id: 'purple', name: 'Purple', needs: null, out: ['#8a4df0', '#ac7bff', '#cda8ff'], wall: ['#6a1ce6', '#8f3bff', '#b061ff'],
    ground: '#cf9a5f', zone: '#6a22d8', wood: true, line: '#3c109a', panel: '#3d1090', shade: '#4a129c', button: '#ff2f92', edge: '#b3125f' },
  { id: 'teal', name: 'Teal', needs: null, price: 1500, out: ['#7fb0ab', '#a3cbc3', '#b9d8cd'], wall: ['#a9dcd4', '#c6ebe2', '#e2f7ee'],
    ground: '#343746', zone: '#3d9be0', line: '#336b6b', panel: '#1c5552', shade: '#2f6663', button: '#f4511e', edge: '#a8320c' },
  { id: 'blue', name: 'Blue', needs: null, price: 2000, out: ['#4b8df0', '#7fb4ff', '#b0d3ff'], wall: ['#1f6be8', '#3f8dff', '#74b2ff'],
    ground: '#1b2c5c', zone: '#ffc93a', line: '#123c94', panel: '#123a8a', shade: '#123f9c', button: '#ff2f92', edge: '#b3125f' },
  { id: 'red', name: 'Red', needs: null, price: 2000, out: ['#ee6a6a', '#ff9a94', '#ffc4bd'], wall: ['#d4202f', '#ec3c46', '#fb6d6c'],
    ground: '#3a1c28', zone: '#ff8d80', line: '#7d101c', panel: '#82141f', shade: '#86121e', button: '#2f6bff', edge: '#1a41ad' },
  { id: 'green', name: 'Green', needs: null, price: 2000, out: ['#4fc08a', '#86dcae', '#b9efcf'], wall: ['#12a061', '#2fc27d', '#66dba2'],
    ground: '#173a33', zone: '#ffcf3a', line: '#0c5c39', panel: '#0e5638', shade: '#0d633d', button: '#ff2f92', edge: '#b3125f' },
  { id: 'pink', name: 'Pink', needs: null, price: 2500, out: ['#ff86bd', '#ffadd3', '#ffd0e5'], wall: ['#ff4b9f', '#ff76b8', '#ffa3d0'],
    ground: '#46204a', zone: '#8b3dff', line: '#a01d62', panel: '#93195a', shade: '#a31f66', button: '#6a24e8', edge: '#4312a0' },
  { id: 'yellow', name: 'Yellow', needs: null, price: 2500, out: ['#ffd75e', '#ffe48e', '#fff0bd'], wall: ['#ffbe1a', '#ffcf45', '#ffe07d'],
    ground: '#3b3040', zone: '#2f8fe0', line: '#9a6500', panel: '#6b4300', shade: '#a86800', button: '#ff2f92', edge: '#b3125f' },
  { id: 'black', name: 'Black', needs: null, price: 3000, out: ['#4a4d5a', '#62667a', '#80859a'], wall: ['#23252e', '#30333f', '#414555'],
    ground: '#15161c', zone: '#ff2f92', line: '#0c0d12', panel: '#1b1d25', shade: '#0b0c10', button: '#ff2f92', edge: '#b3125f' },
  { id: 'lagoon', name: 'Lagoon', needs: null, price: 4000, out: ['#1f9fb0', '#56c6cc', '#a4e6dd'], wall: ['#0d3f73', '#125b94', '#1c7fb4'],
    ground: '#f0c98a', zone: '#ff7a59', line: '#08294e', panel: '#0b3563', shade: '#0a3a66', button: '#ff5d3b', edge: '#b03217' },
  { id: 'mandarin', name: 'Mandarin', needs: null, price: 2500, out: ['#ff9d5c', '#ffbd8a', '#ffdcbd'], wall: ['#f4600c', '#ff7d2b', '#ffa05a'],
    ground: '#43233a', zone: '#ffd23e', line: '#9a3400', panel: '#7a2a05', shade: '#8f3300', button: '#6a24e8', edge: '#4312a0' },
  { id: 'navy', name: 'Navy', needs: null, price: 3500, out: ['#3f5f9e', '#6a8ac4', '#a3bbe2'], wall: ['#101f4a', '#1a3068', '#2b4a90'],
    ground: '#d9a464', zone: '#c4242f', wood: true, line: '#0a1433', panel: '#0f1d45', shade: '#0c1838', button: '#ff3b4e', edge: '#a3142a' },
  { id: 'coral', name: 'Coral', needs: null, price: 3000, out: ['#ff9d92', '#ffbcb0', '#ffdcd2'], wall: ['#ff6b5e', '#ff877a', '#ffaa9c'],
    ground: '#1f4a5c', zone: '#ffd9a0', line: '#a3322a', panel: '#7d2430', shade: '#a33a34', button: '#0fa3a3', edge: '#066464' },
  { id: 'palace', name: 'Palace', needs: null, price: 5000, out: ['#cfccc6', '#e2dfd9', '#f1eee8'], wall: ['#e6e9dd', '#f1f4e8', '#fcfef4'],
    ground: '#1b1a1e', zone: '#f2b90f', line: '#1b1a1e', panel: '#1d1c20', shade: '#1b1a1e', button: '#e8a800', edge: '#8a6000', bright: true },
];

/** Floors and glass go with any theme. `rank` is the rank that brings it, instead of an award. */
export interface Floor { id: string; name: string; needs: string | null; rank?: number; price?: number; ground: string | null; zone?: string; wood?: boolean;
  /** A photograph in public/floors: how often it repeats across, and the paint on it. With the `zone` in the colour of the ground only lines are painted.
   *  With `relief` there is a second picture, of which way its surface faces (tools/floors.py). */
  photo?: { tiles: number; lines: string; relief?: boolean };
  /** Drawn all over the court: see patterns.ts. `lines` is the paint on it. */
  pattern?: { kind: Pattern; colours: string[]; lines: string };
  /** How much of a varnish shows on it: 1 unless given, 0 is dull. */
  gloss?: number }
export const FLOORS: Floor[] = [
  { id: 'match', name: 'As theme', needs: null, ground: null },
  { id: 'walnut', name: 'Walnut', needs: null, rank: 3, ground: '#70432a', wood: true },
  { id: 'maple', name: 'Maple', needs: null, rank: 7, ground: '#ecd2a4', wood: true },
  { id: 'painted', name: 'Painted red', needs: 'power3', ground: '#d3323a', zone: '#8c1420' },
  { id: 'street', name: 'Street court', needs: null, rank: 10, ground: '#3c3d3f', zone: '#e8b21c', gloss: 0, photo: { tiles: 2, lines: '#f4efe2' } },
  { id: 'planks', name: 'Old planks', needs: null, rank: 13, ground: '#54402f', gloss: 0.35, photo: { tiles: 1.5, lines: '#fff3d8' } },
  { id: 'desert', name: 'Desert', needs: null, rank: 16, ground: '#d59a63', zone: '#b4432a', gloss: 0, photo: { tiles: 1.5, lines: '#fff6e6' } },
  { id: 'pool', name: 'Pool tiles', needs: 'dry', ground: '#2fb8de', photo: { tiles: 2, lines: '#ffffff' } },
  { id: 'steel', name: 'Steel plate', needs: 'thunder', ground: '#6d7a7a', zone: '#ffc21f', gloss: 0.8, photo: { tiles: 2, lines: '#ffffff', relief: true } },
  { id: 'logs', name: 'Log slices', needs: 'hundred', ground: '#c98a45', gloss: 0.4, photo: { tiles: 1, lines: '#ffffff', relief: true } },
  { id: 'midnight', name: 'Midnight', needs: null, price: 2000, ground: '#1c1d4d', zone: '#ff2f92' },
  { id: 'flamingo', name: 'Flamingo', needs: null, price: 2000, ground: '#ffb3c9', zone: '#f2487f' },
  { id: 'asphalt', name: 'Asphalt', needs: null, ground: '#64656a', zone: '#64656a', gloss: 0, photo: { tiles: 1.5, lines: '#ffffff' } },
  { id: 'rubber', name: 'Rubber', needs: null, rank: 19, ground: '#a34a42', zone: '#3f78e0', gloss: 0, photo: { tiles: 1.5, lines: '#ffffff' } },
  { id: 'gym', name: 'School gym', needs: null, price: 1500, ground: '#3c9a8c', gloss: 0.7, pattern: { kind: 'gym', colours: ['#3c9a8c'], lines: '#ffffff' } },
  { id: 'mats', name: 'Rubber tiles', needs: null, rank: 20, ground: '#33353a', zone: '#e02b3a', gloss: 0, photo: { tiles: 1, lines: '#ffffff' } },
  { id: 'herringbone', name: 'Herringbone', needs: null, price: 3000, ground: '#b98a55', zone: '#3560b8', photo: { tiles: 1.6, lines: '#ffffff' } },
  { id: 'checker', name: 'Checkerboard', needs: null, price: 2500, ground: '#8f8c8a', pattern: { kind: 'checker', colours: ['#f4efe4', '#22222a'], lines: '#ff3b4e' } },
  { id: 'honeycomb', name: 'Honeycomb', needs: null, price: 3000, ground: '#f2a71f', pattern: { kind: 'honeycomb', colours: ['#ffc53a', '#f7a71c', '#ea8a12', '#ffd76a'], lines: '#ffffff' } },
  { id: 'mural', name: 'Street mural', needs: null, price: 5000, ground: '#ff6f61', gloss: 0.3, pattern: { kind: 'mural', colours: ['#ff5d6c', '#ffb52e', '#1fb8c9', '#5a35d6', '#ff9ec4', '#13357a'], lines: '#ffffff' } },
  { id: 'seventies', name: 'Seventies', needs: null, price: 4000, ground: '#d9692a', pattern: { kind: 'waves', colours: ['#f6e3bd', '#f2a63a', '#dc5f2a', '#7a2f22'], lines: '#ffffff' } },
];
/** Hold the photograph of a floor, once it is there. */
const photos = new Map<string, HTMLImageElement>();
export function photoOf(f: Floor, then: () => void): HTMLImageElement | null {
  if (!f.photo) return null;
  const known = photos.get(f.id);
  if (known?.complete && known.naturalWidth) return known;
  const image = known ?? new Image();
  image.addEventListener('load', then, { once: true });
  if (!known) { photos.set(f.id, image); image.src = `./floors/${f.id}.jpg`; }
  return null;
}
export interface Glass { id: string; name: string; needs: string | null; rank?: number; price?: number; tint: string | null }
export const GLASSES: Glass[] = [
  { id: 'clear', name: 'Clear', needs: null, tint: null },
  { id: 'blue', name: 'Blue', needs: null, rank: 4, tint: '#2f8dff' },
  { id: 'pink', name: 'Pink', needs: null, rank: 8, tint: '#ff4fa8' },
  { id: 'gold', name: 'Gold', needs: null, rank: 12, tint: '#ffb81f' },
  { id: 'green', name: 'Green', needs: 'power5', tint: '#1fdc6a' },
  { id: 'violet', name: 'Violet', needs: null, price: 1500, tint: '#9a4dff' },
  { id: 'tangerine', name: 'Tangerine', needs: null, price: 1500, tint: '#ff7a2a' },
  { id: 'aquamarine', name: 'Aqua', needs: null, price: 1500, tint: '#1fd6d0' },
  { id: 'ruby', name: 'Ruby', needs: null, price: 2000, tint: '#f0263c' },
  { id: 'indigo', name: 'Indigo', needs: null, price: 2000, tint: '#2a1cff' },
  { id: 'smoke', name: 'Smoke', needs: null, price: 3000, tint: '#050509' },
];

/** Where the case stands. Without a place it is in a plain room, and its back wall is solid. */
export interface Place { id: string; name: string; needs: string | null; rank?: number;
  /** Its colours, from the top down. */
  view: string[];
  /** What is behind the hoop is white: letters on it are dark. */
  bright?: boolean }
export const PLACES: Place[] = [
  { id: 'none', name: 'None', needs: null, view: [] },
  { id: 'beach', name: 'Beach', needs: 'seaside', view: ['#6fb1ea', '#a9dcf0', '#c9ecf4', '#17a3a6', '#d9efe9', '#dcab66', '#dcab66'] },
  { id: 'forest', name: 'Forest', needs: 'woodland', view: ['#e9f3c4', '#a9c46a', '#6f8a3c', '#4f6a2a', '#5c7a22', '#5a4a26'] },
  { id: 'roof', name: 'City Roof', needs: 'rooftop', view: ['#1d1b3a', '#2a2450', '#4a2f86', '#7a4a6a', '#5a3b34', '#4a3a34'] },
  { id: 'moon', name: 'Moon', needs: 'liftoff', view: ['#0b0b16', '#14122a', '#1c1838', '#2a2a34', '#8a8883', '#6f6c68'] },
  { id: 'ruins', name: 'Apocalypse', needs: 'laststand', view: ['#1a1212', '#3a2118', '#8a4a20', '#b86c30', '#4a3626', '#3a3028'] },
  { id: 'tokyo', name: 'Tokyo', needs: 'redeye', view: ['#1b1028', '#2a1d44', '#4a3a70', '#6a5570', '#2b2836', '#23222c'] },
  { id: 'london', name: 'London', needs: 'teatime', view: ['#2a3a66', '#4a5f92', '#8d8fae', '#b9977a', '#5b5f6b', '#494c57'] },
  { id: 'sahara', name: 'Sahara', needs: 'caravan', view: ['#4a78c8', '#8d9fd0', '#e0b3b0', '#ffc27a', '#cf6f34', '#a8501f'] },
  { id: 'antarctica', name: 'Antarctica', needs: 'frostbite', view: ['#070f24', '#0c2338', '#14503f', '#1a4a5c', '#7fb4d0', '#6a9cbc'] },
  { id: 'paris', name: 'Paris', needs: 'bonjour', view: ['#5a78c0', '#a9a4cc', '#f0bfa0', '#ffcf80', '#8a7466', '#6d5f58'] },
  { id: 'graveyard', name: 'Graveyard', needs: 'midnight', view: ['#0d1226', '#1b2744', '#2f4260', '#22303a', '#33302a', '#231f1a'] },
  { id: 'reef', name: 'Coral Reef', needs: 'divein', view: ['#8fe6f4', '#2fb4dc', '#0f7fc0', '#0a5c96', '#5fa8a8', '#7fb0a0'] },
  { id: 'window', name: 'Rainy Window', needs: 'cosy', view: ['#a4afb8', '#8f9088', '#a07a4a', '#6f7a3a', '#c9c1b2', '#b5ab9b'] },
  { id: 'palace', name: 'Palace', needs: 'royal', view: ['#f4f2ee', '#e9e6e1', '#dedad4', '#f6f4f1', '#8d8b8b', '#efedea'], bright: true },
  { id: 'playroom', name: 'Playroom', needs: 'playtime', view: ['#7fb3ad', '#93c2ba', '#a9cfc4', '#f1ead9', '#c98a4c', '#dba468'] },
  { id: 'cell', name: 'Prison Cell', needs: 'locked', view: ['#1c2438', '#5a4020', '#c98a35', '#8a5a22', '#3a4158', '#565d74'] },
  { id: 'summit', name: 'The Summit', needs: 'topworld', view: ['#9fb4cf', '#c9c3cf', '#f2cdb4', '#e9dbe0', '#c6cddd', '#efece9'] },
];

/** The wall behind the hoop, where there is something to see through it. */
export interface Wall { id: string; name: string; needs: string | null; rank?: number; solid: boolean }
export const WALLS: Wall[] = [
  { id: 'clear', name: 'See-through', needs: null, solid: false },
  { id: 'theme', name: 'Theme colour', needs: null, solid: true },
];

/** `win` is the challenge that brings it, `price` what it costs in coins: a thing is either won or bought, never both. `frame` is the shooter's square. */
export interface Board {
  id: string; name: string; needs: string | null; rank?: number; win?: string; price?: number;
  colour: string; frame: string; finish?: 'wood' | 'glass';
  /** The shooter's square, if it is not the frame's colour. */
  square?: string;
  /** A picture of the paint that is left on the frame. */
  worn?: string;
  /** What is painted on it: see skins.ts. Then `colour` is what it looks like from afar. */
  art?: string;
}
export const BOARDS: Board[] = [
  { id: 'white', name: 'White', needs: null, colour: '#fffaf5', frame: '#ff2f92' },
  { id: 'sunset', name: 'Sunset', needs: null, colour: '#ff6a6a', frame: '#ffffff', art: 'sunset' },
  { id: 'blue', name: 'Blue', needs: null, win: 'rattle', colour: '#2673f0', frame: '#ffffff' },
  { id: 'green', name: 'Green', needs: null, win: 'one-of-each', colour: '#17a566', frame: '#ffffff' },
  { id: 'purple', name: 'Purple', needs: null, win: 'last-second', colour: '#6a2bd9', frame: '#ffd23e' },
  { id: 'red', name: 'Red', needs: null, win: 'quick-start', colour: '#dc2833', frame: '#ffffff' },
  { id: 'yellow', name: 'Yellow', needs: null, win: 'big-score', colour: '#ffc21f', frame: '#1f2026' },
  { id: 'pink', name: 'Pink', needs: null, win: 'silky', colour: '#ff62a8', frame: '#ffffff' },
  { id: 'wood', name: 'Plywood', needs: null, win: 'carpenter', colour: '#d3a266', frame: '#ffffff', finish: 'wood' },
  { id: 'black', name: 'Black', needs: null, win: 'ten-straight', colour: '#22232a', frame: '#ff7a1c' },
  { id: 'orange', name: 'Orange', needs: null, win: 'rim-run', colour: '#ff7a1c', frame: '#ffffff' },
  { id: 'teal', name: 'Teal', needs: null, win: 'two-each', colour: '#12b3a6', frame: '#fff3c4' },
  { id: 'gold', name: 'Gold', needs: null, win: 'long-minute', colour: '#d9a12c', frame: '#4a1a3a' },
  { id: 'chalk', name: 'Chalkboard', needs: null, win: 'no-mistakes', colour: '#24493d', frame: '#f6faf4', art: 'chalk' },
  { id: 'glassblue', name: 'Blue glass', needs: null, win: 'back-to-back', colour: '#2f8dff', frame: '#ffffff', finish: 'glass' },
  { id: 'glassgold', name: 'Amber glass', needs: null, win: 'off-the-glass', colour: '#ffb01f', frame: '#ffffff', finish: 'glass' },
  { id: 'glassred', name: 'Red glass', needs: null, win: 'rush-hour', colour: '#f0263c', frame: '#ffffff', finish: 'glass' },
  { id: 'paws', name: 'Paw prints', needs: 'scratched', colour: '#ffb03a', frame: '#7a2f12', art: 'paws' },
  { id: 'barn', name: 'Barn door', needs: 'barn', colour: '#a52a26', frame: '#fff6e6', art: 'barn' },
  { id: 'steel', name: 'Bolted steel', needs: 'metal', colour: '#8f9aa3', frame: '#ffc21f', art: 'steel' },
  { id: 'glass', name: 'Real glass', needs: 'slam', colour: '#d5efee', frame: '#ffffff', finish: 'glass' },
  { id: 'waves', name: 'Waves', needs: null, price: 2500, colour: '#1d5fa8', frame: '#ff4d3d', art: 'waves' },
  { id: 'glassaqua', name: 'Aqua glass', needs: null, price: 3000, colour: '#1fd6d0', frame: '#ffffff', finish: 'glass' },
  { id: 'retro', name: 'Arcade', needs: null, price: 6000, colour: '#1a1147', frame: '#3df2ff', art: 'arcade' },
  { id: 'graffiti', name: 'Graffiti', needs: null, price: 9000, colour: '#4a3a78', frame: '#6a34d6', square: '#f7f4ee', worn: 'boards/frame.jpg', art: 'graffiti' },
  { id: 'glassgreen', name: 'Green glass', needs: null, win: 'lucky-day', colour: '#1fcf6a', frame: '#ffffff', finish: 'glass' },
  { id: 'glassviolet', name: 'Violet glass', needs: null, win: 'silk-road', colour: '#c9a0ff', frame: '#ffffff', finish: 'glass' },
  { id: 'glasspink', name: 'Pink glass', needs: null, win: 'one-shot', colour: '#ff4fa8', frame: '#ffffff', finish: 'glass' },
  { id: 'navy', name: 'Navy and gold', needs: null, win: 'window', colour: '#14285c', frame: '#ffc83a' },
  { id: 'glasssmoke', name: 'Smoked glass', needs: null, price: 5000, colour: '#23232c', frame: '#ffffff', finish: 'glass' },
];

/** `colours` run from the ring down. */
export interface NetDesign { id: string; name: string; needs: string | null; rank?: number; win?: string; price?: number; colours: string[]; chain?: boolean; weave?: Weave; /** Of the straw that the rope hoop is made of. */ hemp?: boolean }
export const NETS: NetDesign[] = [
  { id: 'cotton', name: 'White', needs: null, colours: ['#ffffff'] },
  { id: 'tricolour', name: 'Red, white and blue', needs: null, colours: ['#f0283c', '#ffffff', '#2a5cff'] },
  { id: 'lime', name: 'Lime', needs: null, win: 'warm-up', colours: ['#a6f02a'] },
  { id: 'floss', name: 'Candyfloss', needs: null, win: 'soft-hands', colours: ['#ff8fc8', '#ffc4e2', '#a9e4ff', '#6fcbff'] },
  { id: 'rainbow', name: 'Rainbow', needs: null, win: 'high-five', colours: ['#ff3b4e', '#ff9a26', '#ffe03a', '#38d46a', '#2f95ff', '#9a55ff'] },
  { id: 'black', name: 'Black', needs: 'dark', colours: ['#2b2a33'] },
  { id: 'sunset', name: 'Sunset', needs: 'sharp', colours: ['#ffc52e', '#ff9a2e', '#ff6a4a', '#ff4a86', '#d94ad0', '#9a55ff'] },
  { id: 'chain', name: 'Chain', needs: 'playground', colours: ['#cfd3dc'], chain: true },
  { id: 'hemp', name: 'Ship\u2019s rope', needs: 'hands', colours: ['#fff0d2'], hemp: true },
  { id: 'gold', name: 'Gold', needs: 'overtime', colours: ['#ffc22e'] },
  { id: 'mint', name: 'Mint', needs: null, price: 1000, colours: ['#8ff5cf'] },
  { id: 'reef', name: 'Reef', needs: null, price: 1500, colours: ['#1240b0', '#1f8be8', '#5fe0f5', '#e8ffff'] },
  { id: 'lava', name: 'Lava', needs: null, price: 3500, colours: ['#ffd23e', '#ff7a1c', '#e8202c', '#5a0f1c'] },
  { id: 'bumblebee', name: 'Bumblebee', needs: null, win: 'marathon', colours: ['#ffcb1f', '#22222a', '#ffcb1f', '#22222a', '#ffcb1f', '#22222a'] },
  { id: 'icicle', name: 'Icicle', needs: null, win: 'three-each', colours: ['#ffffff', '#d9f4ff', '#9fdcff', '#5fb8ff'] },
  { id: 'camonet', name: 'Camo', needs: null, price: 3000, colours: ['#6b6f3c'], weave: 'camo' },
  { id: 'checkered', name: 'Checkered', needs: null, price: 3000, colours: ['#ffffff'], weave: 'checks' },
  { id: 'tigernet', name: 'Tiger', needs: null, price: 4000, colours: ['#ff8a1c'], weave: 'tiger' },
  { id: 'wire', name: 'Steel wire', needs: null, price: 4500, colours: ['#aeb4be'], weave: 'wire' },
  { id: 'toxic', name: 'Toxic', needs: null, price: 5000, colours: ['#a6f02a'], weave: 'toxic' },
  { id: 'cosmic', name: 'Cosmic', needs: null, price: 5000, colours: ['#6a3cf0'], weave: 'cosmic' },
  { id: 'frozen', name: 'Frozen', needs: null, price: 6000, colours: ['#c8ecff'], weave: 'frost' },
  { id: 'volcano', name: 'Volcano', needs: null, price: 7000, colours: ['#ff5a1c'], weave: 'volcano' },
  { id: 'spiderweb', name: 'Spider web', needs: null, price: 8000, colours: ['#e6e8f2'], weave: 'web' },
  { id: 'aurora', name: 'Northern lights', needs: null, price: 2500, colours: ['#3df0a0', '#25c9c0', '#3f7df0', '#8a45f0', '#d94ad0'] },
];

/** Colour the page around the canvas to match. */
export function paintPage(t: Theme): void {
  const s = document.documentElement.style;
  for (const [k, v] of Object.entries({ deep: t.panel, shade: t.shade, button: t.button, edge: t.edge, ink: t.out[2] })) s.setProperty(`--${k}`, v);
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', t.wall[0]);
}
