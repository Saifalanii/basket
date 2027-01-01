import { lay, type Pattern } from './patterns.ts';
import type { Board, NetDesign } from './themes.ts';

/** A board's picture is this many units wide and high, and starts this far below the rim's own height of zero. */
export const ART = { size: 1.6, low: 0.32 };
const PX = 1024;

export const seeded = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
type Pen = CanvasRenderingContext2D;

const DRAW: Record<string, (x: Pen, photo: HTMLImageElement | null) => void> = {
  /** Evening over the sea, as on an old holiday poster. */
  sunset(x) {
    const f = x.createLinearGradient(0, 130, 0, 930);
    for (const [at, c] of [[0, '#3b1a8f'], [0.3, '#b52a9a'], [0.55, '#ff5a72'], [0.78, '#ff9a3d'], [1, '#ffd25a']] as const) f.addColorStop(at, c);
    x.fillStyle = f; x.fillRect(0, 0, PX, PX);
    const s = x.createLinearGradient(0, 300, 0, 800);
    s.addColorStop(0, '#fff1a0'); s.addColorStop(1, '#ff4f7b');
    x.save(); x.beginPath(); x.arc(512, 545, 262, 0, 7); x.clip(); x.fillStyle = s; x.fillRect(0, 0, PX, PX); x.restore();
    // The sun sinks in stripes that get wider.
    for (let i = 0; i < 6; i++) { const y = 520 + i * 48; x.fillStyle = f; x.fillRect(200, y, 624, 9 + i * 5); }
  },
  /** The coach's board, wiped many times, with a play drawn on it. */
  chalk(x) {
    const rnd = seeded(5);
    x.fillStyle = '#24493d'; x.fillRect(0, 0, PX, PX);
    for (let i = 0; i < 46; i++) {
      x.strokeStyle = `rgba(235,245,238,${0.012 + 0.03 * rnd()})`; x.lineWidth = 30 + 80 * rnd(); x.lineCap = 'round';
      const px = rnd() * PX, py = rnd() * PX; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + 150 - 300 * rnd(), py + 160 - 320 * rnd(), px + 260 - 520 * rnd(), py + 200 - 400 * rnd()); x.stroke();
    }
    const chalk = (draw: () => void, w = 11) => {
      x.strokeStyle = 'rgba(248,250,245,.88)'; x.lineWidth = w; x.lineCap = x.lineJoin = 'round';
      x.beginPath(); draw(); x.stroke();
    };
    const cross = (px: number, py: number, s = 25) => chalk(() => { x.moveTo(px - s, py - s); x.lineTo(px + s, py + s); x.moveTo(px + s, py - s); x.lineTo(px - s, py + s); });
    const ring = (px: number, py: number, s = 27) => chalk(() => { x.ellipse(px, py, s, s * 1.06, 0.4, 0.2, 6.35); });
    ring(150, 690); cross(190, 480); ring(300, 300); cross(512, 262); ring(724, 300); cross(842, 500); ring(874, 700);
    x.setLineDash([24, 22]);
    chalk(() => { x.moveTo(150, 640); x.quadraticCurveTo(82, 470, 236, 330); }, 9);
    chalk(() => { x.moveTo(770, 330); x.quadraticCurveTo(952, 420, 890, 650); }, 9);
    x.setLineDash([]);
    chalk(() => { x.moveTo(204, 338); x.lineTo(240, 326); x.lineTo(236, 364); x.moveTo(866, 622); x.lineTo(888, 654); x.lineTo(914, 626); }, 9);
    // Chalk skips over the grain of the board.
    x.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(36,73,61,${0.25 + 0.4 * rnd()})`; x.fillRect(rnd() * PX, rnd() * PX, 1.5 + 2 * rnd(), 1.5 + 2 * rnd()); }
  },
  /** Rows of curling waves, as on Japanese cloth. */
  waves(x) {
    const R = 104;
    x.fillStyle = '#123f7d'; x.fillRect(0, 0, PX, PX);
    for (let j = 0; j < 23; j++) for (let i = -1; i < 7; i++) {
      const px = i * R * 2 + (j % 2) * R, py = j * R * 0.5;
      [['#fdf6e6', 1], ['#1d5fa8', 0.88], ['#fdf6e6', 0.68], ['#2f86d0', 0.57], ['#fdf6e6', 0.37], ['#123f7d', 0.27]].forEach(([c, k]) => { x.fillStyle = c as string; x.beginPath(); x.arc(px, py, R * (k as number), 0, 7); x.fill(); });
    }
  },
  /** The glowing hills and grid of an old arcade game. */
  arcade(x) {
    const sky = x.createLinearGradient(0, 180, 0, 640);
    sky.addColorStop(0, '#120a3a'); sky.addColorStop(0.7, '#5a1a8c'); sky.addColorStop(1, '#ff3fa0');
    x.fillStyle = sky; x.fillRect(0, 0, PX, 640);
    const rnd = seeded(3);
    x.fillStyle = '#ffffff';
    for (let i = 0; i < 70; i++) { const s = 2 + 4 * rnd(); x.globalAlpha = 0.4 + 0.6 * rnd(); x.fillRect(rnd() * PX, 170 + rnd() * 300, s, s); }
    x.globalAlpha = 1;
    x.fillStyle = '#1b0d4a'; x.strokeStyle = '#3df2ff'; x.lineWidth = 7; x.lineJoin = 'round';
    x.beginPath(); x.moveTo(-20, 640); for (const [px, py] of [[90, 500], [180, 575], [300, 440], [420, 600], [512, 560], [610, 600], [740, 430], [850, 570], [940, 490], [1050, 640]]) x.lineTo(px, py); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#150a3c'; x.fillRect(0, 640, PX, PX - 640);
    x.strokeStyle = '#ff4fd0'; x.lineWidth = 6; x.shadowColor = '#ff4fd0'; x.shadowBlur = 16;
    for (let i = 0; i < 9; i++) { const y = 640 + 384 * (i / 8) ** 1.8; x.beginPath(); x.moveTo(0, y); x.lineTo(PX, y); x.stroke(); }
    for (let i = -14; i <= 14; i++) { x.beginPath(); x.moveTo(512 + i * 46, 640); x.lineTo(512 + i * 210, PX); x.stroke(); }
    x.shadowBlur = 0;
  },
  /** The cat has been here. */
  paws(x) {
    x.fillStyle = '#ffb03a'; x.fillRect(0, 0, PX, PX);
    const print = (px: number, py: number, s: number, a: number) => {
      x.save(); x.translate(px, py); x.rotate(a); x.scale(s, s); x.fillStyle = '#fffaf0';
      // One broad pad with three lobes, and four toes.
      x.beginPath(); x.moveTo(0, -20); x.bezierCurveTo(24, -20, 42, 8, 40, 26); x.bezierCurveTo(38, 44, 18, 42, 0, 36); x.bezierCurveTo(-18, 42, -38, 44, -40, 26); x.bezierCurveTo(-42, 8, -24, -20, 0, -20); x.fill();
      for (const [tx, ty, r] of [[-46, -18, -0.5], [-18, -46, -0.15], [18, -46, 0.15], [46, -18, 0.5]]) { x.beginPath(); x.ellipse(tx, ty, 14, 20, r, 0, 7); x.fill(); }
      x.restore();
    };
    for (const [px, py, s, a] of [[160, 640, 1.05, 0.35], [262, 442, 1.05, 0.62], [212, 312, 0.7, 0.2], [420, 268, 0.95, 1.0], [612, 282, 0.95, 1.45], [784, 330, 1.05, 2.0], [866, 512, 1.05, 2.6], [812, 706, 1.05, 2.9], [100, 470, 0.7, 0.1], [930, 640, 0.65, 2.4], [330, 820, 0.7, 0.4], [690, 830, 0.7, 2.9]]) print(px, py, s, a);
  },
  /** The big red door of a barn. */
  barn(x, photo) {
    x.fillStyle = '#7d5a40'; x.fillRect(0, 0, PX, PX);
    if (photo) { x.save(); x.translate(PX, 0); x.rotate(Math.PI / 2); x.drawImage(photo, 0, 0, PX, PX); x.restore(); }
    x.globalCompositeOperation = 'hard-light'; x.fillStyle = 'rgba(196,30,28,.82)'; x.fillRect(0, 0, PX, PX);
    x.globalCompositeOperation = 'source-over';
    for (let i = 1; i < 8; i++) { x.fillStyle = 'rgba(40,6,6,.55)'; x.fillRect(i * 128 - 3, 0, 6, PX); x.fillStyle = 'rgba(255,190,170,.16)'; x.fillRect(i * 128 + 3, 0, 4, PX); }
  },
  graffiti(x, photo) { x.fillStyle = '#3a2f5c'; x.fillRect(0, 0, PX, PX); if (photo) x.drawImage(photo, 0, 0, PX, PX); },
  /** Tread plate, bolted on. */
  steel(x, photo) {
    x.fillStyle = '#87929a'; x.fillRect(0, 0, PX, PX);
    if (photo) for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) x.drawImage(photo, i * 512, j * 512, 512, 512);
    x.globalCompositeOperation = 'soft-light'; x.fillStyle = 'rgba(230,240,255,.55)'; x.fillRect(0, 0, PX, PX);
    x.globalCompositeOperation = 'source-over';
    for (const [px, py] of [[128, 700], [128, 550], [196, 390], [334, 274], [512, 234], [690, 274], [828, 390], [896, 550], [896, 700]]) {
      x.fillStyle = 'rgba(10,14,20,.45)'; x.beginPath(); x.arc(px + 3, py + 6, 25, 0, 7); x.fill();
      const g = x.createRadialGradient(px - 7, py - 9, 2, px, py, 24); g.addColorStop(0, '#f2f6fa'); g.addColorStop(0.55, '#a9b4bd'); g.addColorStop(1, '#5d6871');
      x.fillStyle = g; x.beginPath(); x.arc(px, py, 22, 0, 7); x.fill();
    }
  },
};
/** Some use a photograph that a floor has as well, or a picture of their own (tools/graffiti.py). */
const PHOTOS: Record<string, string> = { barn: 'floors/planks', steel: 'floors/steel', graffiti: 'boards/graffiti' };

const images = new Map<string, HTMLImageElement>();
function photo(name: string, then: () => void): HTMLImageElement | null {
  const known = images.get(name);
  if (known?.complete && known.naturalWidth) return known;
  const image = known ?? new Image();
  image.addEventListener('load', then, { once: true });
  if (!known) { images.set(name, image); image.src = `./${name}.jpg`; }
  return null;
}

/** Whether the photograph a board needs is there. If not, `then` is called once it is. */
export const boardReady = (b: Board, then: () => void): boolean => !b.art || !PHOTOS[b.art] || !!photo(PHOTOS[b.art], then);

/** What is painted on a board. `again` is called once a photograph it needs has come. */
export function boardArt(b: Board, again: () => void): HTMLCanvasElement | null {
  if (!b.art) return null;
  const c = document.createElement('canvas');
  c.width = c.height = PX;
  const file = PHOTOS[b.art];
  DRAW[b.art](c.getContext('2d')!, file ? photo(file, again) : null);
  return c;
}

const RING = { w: 1024, h: 128 };
const HOOPS: Record<string, (x: Pen) => void> = {
  candy(x) { slants(x, 10, [['#ffffff', 1], ['#e3142f', 0.46], ['#ffffff', 0]]); slants(x, 10, [['#1fa551', 0.09]], 0.72, false); },
  sailor(x) { slants(x, 8, [['#ffffff', 1], ['#1f55c9', 0.5]]); },
  caution(x) { slants(x, 10, [['#ffc800', 1], ['#17171a', 0.5]]); },
  rainbow(x) {
    const f = x.createLinearGradient(0, 0, RING.w, 0), c = ['#ff2f45', '#ff8a1c', '#ffd91f', '#22c55e', '#1f8bff', '#8a3dff', '#ff3fa4', '#ff2f45'];
    c.forEach((v, i) => f.addColorStop(i / (c.length - 1), v));
    x.fillStyle = f; x.fillRect(0, 0, RING.w, RING.h);
  },
};
/** Slanting bands that go round and meet: each colour from its share of one repeat. */
function slants(x: Pen, times: number, bands: [string, number][], from = 0, fill = true): void {
  const { w, h } = RING, step = w / times;
  if (fill) { x.fillStyle = bands[0][0]; x.fillRect(0, 0, w, h); bands = bands.slice(1); }
  for (const [c, share] of bands) {
    x.fillStyle = c;
    for (let i = -2; i <= times; i++) { const a = (i + from) * step; x.beginPath(); x.moveTo(a, 0); x.lineTo(a + step * share, 0); x.lineTo(a + step * (share + 1), h); x.lineTo(a + step, h); x.fill(); }
  }
}
export function hoopArt(art: string): HTMLCanvasElement | null {
  if (!(art in HOOPS)) return null;
  const c = document.createElement('canvas');
  c.width = RING.w; c.height = RING.h;
  HOOPS[art](c.getContext('2d')!);
  return c;
}

/** A net's colour so far down it, from 0 at the ring to 1 at its lower edge. */
export function netColour(n: NetDesign, down: number): string {
  return n.colours[Math.min(n.colours.length - 1, Math.floor(down * n.colours.length))];
}

// ---- small pictures of all this for the locker ----

const pictures = new Map<string, string>();
function small(key: string, w: number, h: number, draw: (x: Pen) => void): string {
  let url = pictures.get(key);
  if (!url) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d')!);
    pictures.set(key, (url = c.toDataURL()));
  }
  return url;
}
export function boardPicture(b: Board, again: () => void): string {
  const key = `board-${b.id}`;
  return small(key, 210, 162, (x) => x.drawImage(boardArt(b, () => { pictures.delete(key); again(); })!, 51, 147, 922, 768, 0, 0, 210, 162));
}
export function hoopPicture(d: { id: string; art?: string; colour: string }): string {
  return small(`hoop-${d.id}`, 174, 174, (x) => {
    const art = hoopArt(d.art!), R = 73, N = 144;
    x.lineWidth = 27;
    if (d.art === 'tube') {
      const ring = (w: number, c: string) => { x.lineWidth = w; x.strokeStyle = c; x.beginPath(); x.arc(87, 87, 62, 0, 7); x.stroke(); };
      ring(34, '#0c6fa85c'); ring(30, '#d6f4ff40'); ring(25, '#07406e66');
      x.shadowColor = d.colour; x.shadowBlur = 24; ring(11, d.colour); ring(9, d.colour); x.shadowBlur = 0; ring(6, '#f2fdff');
      x.lineCap = 'round'; x.lineWidth = 4; x.strokeStyle = '#ffffffd9'; x.beginPath(); x.arc(87, 87, 75, 3.6, 4.6); x.stroke();
      x.lineCap = 'butt'; x.lineWidth = 32; x.strokeStyle = '#c9d2de'; x.beginPath(); x.arc(87, 87, 62, -1.94, -1.2); x.stroke();
      x.strokeStyle = '#16161e'; x.beginPath(); x.arc(87, 87, 62, -1.86, -1.28); x.stroke();
      return;
    }
    if (d.art === 'neon') {
      x.shadowColor = d.colour; x.shadowBlur = 22; x.strokeStyle = d.colour; x.lineWidth = 15;
      x.beginPath(); x.arc(87, 87, 62, 0, 7); x.stroke(); x.stroke();
      x.shadowBlur = 0; x.strokeStyle = '#fff0fa'; x.lineWidth = 6; x.beginPath(); x.arc(87, 87, 62, 0, 7); x.stroke();
      return;
    }
    if (d.art === 'doughnut') { doughnutAbove(x); return; }
    if (d.art === 'rope') { ropeAbove(x); return; }
    if (d.art === 'ice') { iceAbove(x); return; }
    for (let i = 0; i < N; i++) {
      const wide = (2 * Math.PI * (R + 14)) / N + 1;
      x.save(); x.translate(87, 87); x.rotate((i / N) * 2 * Math.PI);
      x.drawImage(art!, (i / N) * art!.width, 0, art!.width / N, art!.height, -wide / 2, -R - 13, wide, 27);
      x.restore();
    }
  });
}
/** The rope and the ice of rims.ts, seen from above. */
function ropeAbove(x: Pen): void {
  const n = 15, ring = (r: number, w: number, c: string) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.arc(87, 87, r, 0, 7); x.stroke(); };
  const across = (from: number, w: number, c: string) => {
    x.strokeStyle = c; x.lineWidth = w;
    for (let i = 0; i < n; i++) { x.beginPath(); for (let t = 0; t <= 8; t++) { const a = ((i + from) / n) * 2 * Math.PI + 0.62 * (t / 8), r = 57 + 27 * (t / 8); x.lineTo(87 + r * Math.cos(a), 87 + r * Math.sin(a)); } x.stroke(); }
  };
  ring(70.5, 28, '#d3ad74');
  across(0.5, 7, '#ecd0a0'); across(0.12, 5, '#a87c46'); across(0, 4, '#5a3816');
}
function iceAbove(x: Pen): void {
  const rnd = seeded(5), band = (r: number, w: number, c: string, wave: number, from = 0, to = 2 * Math.PI) => {
    x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.beginPath();
    for (let i = 0; i <= 90; i++) { const a = from + ((to - from) * i) / 90, k = r + wave * (Math.sin(a * 11) + 0.7 * Math.sin(a * 17 + 1)); x.lineTo(87 + k * Math.cos(a), 87 + k * Math.sin(a)); }
    x.stroke();
  };
  band(69, 29, '#2f97e4', 1.6); band(69, 21, '#6fccff', 1.6); band(75, 4, '#c8f1ff', 1.2);
  for (let i = 0; i < 9; i++) { const a = ((i + 0.6 * rnd()) / 9) * 2 * Math.PI; band(66 + 5 * rnd(), 11 + 4 * rnd(), '#ffffff', 1.4, a, a + 0.14 + 0.26 * rnd()); }
}
/** The doughnut (see doughnut.ts) as it lies on a plate. */
function doughnutAbove(x: Pen): void {
  const rnd = seeded(9), ring = (r: number, w: number, c: string, wave = 0) => {
    x.strokeStyle = c; x.lineWidth = w; x.beginPath();
    for (let i = 0; i <= 180; i++) { const a = (i / 90) * Math.PI, k = r + wave * (Math.sin(a * 9) + 0.6 * Math.sin(a * 14 + 1)); x.lineTo(87 + k * Math.cos(a), 87 + k * Math.sin(a)); }
    x.stroke();
  };
  ring(62, 46, '#a85c20'); ring(63, 40, '#e0a455');
  ring(64, 30, '#e0468c', 2.2); ring(63, 30, '#ff6fae', 2.2); ring(58, 6, '#ff9ccb', 1);
  const hues = ['#ffffff', '#ffd91f', '#22b8ff', '#7a35ff', '#2fd05c', '#ff2f45'];
  for (let i = 0; i < 36; i++) {
    const a = ((i + 0.6 * rnd()) / 36) * 2 * Math.PI, r = 53 + ((i * 7) % 20) + 2 * rnd();
    x.save(); x.translate(87 + r * Math.cos(a), 87 + r * Math.sin(a)); x.rotate(rnd() * 3.1); x.strokeStyle = hues[i % 6]; x.lineWidth = 4.6; x.lineCap = 'round';
    x.beginPath(); x.moveTo(-3.6, 0); x.lineTo(3.6, 0); x.stroke(); x.restore();
  }
}
/** A piece of a drawn floor with a line on it. */
export function floorPicture(f: { id: string; pattern?: { kind: Pattern; colours: string[]; lines: string } }): string {
  return small(`floor-${f.id}`, 174, 174, (x) => {
    x.save(); x.scale(145, 145); x.translate(0.6, -0.5); lay(x, f.pattern!.kind, f.pattern!.colours); x.restore();
    x.fillStyle = f.pattern!.lines; x.fillRect(0, 126, 174, 9);
  });
}
/** Nets are photographed in the game itself: see `stills` in stage.ts. */
export const netPicture = (n: NetDesign): string => `./nets/${n.id}.jpg`;
