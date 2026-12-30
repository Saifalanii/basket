import type { Board, NetDesign } from './themes.ts';

/** A board's picture is this many units wide and high, and starts this far below the rim's own height of zero. */
export const ART = { size: 1.6, low: 0.32 };
const PX = 1024;

const seeded = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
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
  /** Rings to aim at, round the shooter's square. */
  target(x) {
    x.fillStyle = '#e8263a'; x.fillRect(0, 0, PX, PX);
    for (let i = 5; i >= 0; i--) { x.fillStyle = i % 2 ? '#fffaf0' : '#e8263a'; x.beginPath(); x.arc(512, 552, 62 + i * 84, 0, 7); x.fill(); }
  },
  /** The flag at the end of a race, blowing a little. */
  flag(x) {
    const N = 11, step = PX / N, at = (i: number, j: number): [number, number] => [i * step + 9 * Math.sin(j * 0.9), j * step + 20 * Math.sin(i * 0.8 + 0.6)];
    x.fillStyle = '#f8f6f2'; x.fillRect(0, 0, PX, PX);
    x.fillStyle = '#1a1a20';
    for (let j = -1; j <= N; j++) for (let i = -1; i <= N; i++) if ((i + j) % 2 === 0) { x.beginPath(); for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) x.lineTo(...at(i + a, j + b)); x.fill(); }
  },
  /** Rays and printed dots from a comic book. */
  comic(x) {
    x.fillStyle = '#ffd21f'; x.fillRect(0, 0, PX, PX);
    x.fillStyle = '#ffab00';
    for (let i = 0; i < 14; i++) { const a = (i / 14) * 2 * Math.PI, b = a + Math.PI / 14; x.beginPath(); x.moveTo(512, 552); x.lineTo(512 + 900 * Math.cos(a), 552 + 900 * Math.sin(a)); x.lineTo(512 + 900 * Math.cos(b), 552 + 900 * Math.sin(b)); x.fill(); }
    x.fillStyle = '#ff2d4a';
    for (let j = 0; j < 46; j++) for (let i = 0; i < 46; i++) {
      const px = i * 24 + (j % 2) * 12, py = j * 24, d = Math.hypot((px - 512) / 1.15, py - 552);
      const r = Math.min(11.5, Math.max(0, (d - 250) / 17));
      if (r > 1) { x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
    }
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
  /** Pink icing with sugar on it. */
  sprinkles(x) {
    const rnd = seeded(11), done: [number, number][] = [], colours = ['#ffffff', '#6a2bd9', '#ffd23e', '#19c3b2', '#ff3b5c', '#3f8dff'];
    x.fillStyle = '#ff9cc4'; x.fillRect(0, 0, PX, PX);
    x.lineCap = 'round';
    for (let n = 0; n < 4000 && done.length < 210; n++) {
      const px = rnd() * PX, py = rnd() * PX, a = rnd() * Math.PI, dx = 17 * Math.cos(a), dy = 17 * Math.sin(a);
      if (done.some(([u, v]) => Math.hypot(u - px, v - py) < 56)) continue;
      done.push([px, py]);
      for (const [c, w, by] of [['#c2447c80', 17, 5], [colours[done.length % colours.length], 16, 0], ['#ffffff70', 4, -4]] as const) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(px - dx, py - dy + by); x.lineTo(px + dx, py + dy + by); x.stroke(); }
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
  /** Tread plate, bolted on. */
  steel(x, photo) {
    x.fillStyle = '#87929a'; x.fillRect(0, 0, PX, PX);
    if (photo) for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) x.drawImage(photo, i * 512, j * 512, 512, 512);
    x.globalCompositeOperation = 'soft-light'; x.fillStyle = 'rgba(230,240,255,.55)'; x.fillRect(0, 0, PX, PX);
    x.globalCompositeOperation = 'source-over';
    for (const [px, py] of [[92, 720], [92, 560], [168, 372], [320, 240], [512, 198], [704, 240], [856, 372], [932, 560], [932, 720]]) {
      x.fillStyle = 'rgba(10,14,20,.45)'; x.beginPath(); x.arc(px + 3, py + 6, 25, 0, 7); x.fill();
      const g = x.createRadialGradient(px - 7, py - 9, 2, px, py, 24); g.addColorStop(0, '#f2f6fa'); g.addColorStop(0.55, '#a9b4bd'); g.addColorStop(1, '#5d6871');
      x.fillStyle = g; x.beginPath(); x.arc(px, py, 22, 0, 7); x.fill();
    }
  },
};
/** Some use a photograph that a floor has as well. */
const PHOTOS: Record<string, string> = { barn: 'planks', steel: 'steel' };

const images = new Map<string, HTMLImageElement>();
function photo(name: string, then: () => void): HTMLImageElement | null {
  const known = images.get(name);
  if (known?.complete && known.naturalWidth) return known;
  const image = known ?? new Image();
  image.addEventListener('load', then, { once: true });
  if (!known) { images.set(name, image); image.src = `./floors/${name}.jpg`; }
  return null;
}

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
  caution(x) { slants(x, 10, [['#ffc800', 1], ['#17171a', 0.5]]); },
  rainbow(x) {
    const f = x.createLinearGradient(0, 0, RING.w, 0), c = ['#ff2f45', '#ff8a1c', '#ffd91f', '#22c55e', '#1f8bff', '#8a3dff', '#ff3fa4', '#ff2f45'];
    c.forEach((v, i) => f.addColorStop(i / (c.length - 1), v));
    x.fillStyle = f; x.fillRect(0, 0, RING.w, RING.h);
  },
  /** Icing over the top half, which runs down a little, with sprinkles. */
  doughnut(x) {
    const rnd = seeded(9), { w, h } = RING;
    x.fillStyle = '#d8964c'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#f0c080'; x.fillRect(0, h * 0.6, w, 7); x.fillRect(0, h * 0.92, w, 7);
    const edge = (at: number, k: number) => { for (let i = 0; i <= w; i += 8) x.lineTo(k > 0 ? i : w - i, at + 9 * Math.sin(((k > 0 ? i : w - i) / w) * 2 * Math.PI * 11) * k + 5 * Math.sin((i / w) * 2 * Math.PI * 7)); };
    x.fillStyle = '#ff6fae'; x.beginPath(); edge(h * 0.52, 1); edge(-20, -1); x.fill();
    x.fillStyle = '#ff6fae'; x.fillRect(0, h - 10, w, 10);
    const dots = ['#ffffff', '#ffe03a', '#35c8ff', '#7a3dff', '#3ddc6a', '#ff2f45'];
    for (let i = 0; i < 120; i++) {
      x.save(); x.translate((i / 120) * w + 4 * rnd(), 5 + rnd() * h * 0.42); x.rotate(rnd() * 3.1); x.strokeStyle = dots[i % dots.length]; x.lineWidth = 5; x.lineCap = 'round';
      x.beginPath(); x.moveTo(-5, 0); x.lineTo(5, 0); x.stroke(); x.restore();
    }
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
    if (d.art === 'neon') {
      x.shadowColor = d.colour; x.shadowBlur = 22; x.strokeStyle = d.colour; x.lineWidth = 15;
      x.beginPath(); x.arc(87, 87, 62, 0, 7); x.stroke(); x.stroke();
      x.shadowBlur = 0; x.strokeStyle = '#fff0fa'; x.lineWidth = 6; x.beginPath(); x.arc(87, 87, 62, 0, 7); x.stroke();
      return;
    }
    for (let i = 0; i < N; i++) {
      const wide = (2 * Math.PI * (R + 14)) / N + 1;
      x.save(); x.translate(87, 87); x.rotate((i / N) * 2 * Math.PI);
      if (art) x.drawImage(art, (i / N) * art.width, 0, art.width / N, art.height * (d.art === 'doughnut' ? 0.5 : 1), -wide / 2, -R - 13, wide, 27);
      else { x.fillStyle = i % 4 < 2 ? d.colour : '#a87c46'; x.transform(1, 0, 0.7, 1, 0, 0); x.fillRect(-wide / 2 + R * 0.7, -R - 13, wide, 27); }
      x.restore();
    }
  });
}
export function netPicture(n: NetDesign): string {
  return small(`net-${n.id}`, 174, 174, (x) => {
    const rows = 5, cols = 5, at = (i: number, j: number): [number, number] => {
      const t = j / rows, half = 74 - 34 * t + (j === rows ? 4 : 0);
      return [87 + ((i + (j % 2) * 0.5) / cols - 0.5) * 2 * half, 20 + 138 * t];
    };
    x.lineCap = 'round';
    for (let j = 0; j < rows; j++) for (let i = 0; i <= cols; i++) for (const to of j % 2 ? [i, i + 1] : [i, i - 1]) {
      if (to < 0 || to > cols || (j % 2 && i === cols) || (!(j % 2) && to === cols)) continue;
      const [a, b] = [at(i, j), at(to, j + 1)];
      const line = (c: string, w: number, dash: number[] = []) => { x.strokeStyle = c; x.lineWidth = w; x.setLineDash(dash); x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.stroke(); };
      line('rgba(20,0,50,.35)', 12);
      if (n.chain) line(netColour(n, j / rows), 8, [5, 10]); else line(netColour(n, j / rows), 8);
    }
    x.setLineDash([]); x.strokeStyle = '#ff5a1f'; x.lineWidth = 11; x.beginPath(); x.moveTo(8, 17); x.lineTo(166, 17); x.stroke();
  });
}
