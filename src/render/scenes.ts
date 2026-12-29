/** Pictures for the back panel, drawn in code. The hoop hides the middle, so what matters sits above and below it. */
export type SceneId = 'sunset' | 'city' | 'space' | 'neon';

/** The panel's size in world units, and where its top and middle are. */
export const PANEL = { w: 2.11, h: 4.73, top: 2.13 };
const U = 1024 / PANEL.w;
export const SCENE_SIZE = { w: 1024, h: Math.round(PANEL.h * U) };
const X = (x: number) => (x + PANEL.w / 2) * U;
const Y = (y: number) => (PANEL.top - y) * U;

type Ctx = CanvasRenderingContext2D;
/** The same picture every time. */
function dice(seed: number): () => number { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }

function sky(x: Ctx, ...stops: [number, string][]): void {
  const g = x.createLinearGradient(0, Y(PANEL.top), 0, Y(-2.6));
  for (const [y, c] of stops) g.addColorStop((PANEL.top - y) / PANEL.h, c);
  x.fillStyle = g;
  x.fillRect(0, 0, SCENE_SIZE.w, SCENE_SIZE.h);
}
function disc(x: Ctx, cx: number, cy: number, r: number, fill: string | CanvasGradient): void {
  x.fillStyle = fill; x.beginPath(); x.arc(X(cx), Y(cy), r * U, 0, 7); x.fill();
}
function glow(x: Ctx, cx: number, cy: number, r: number, c: string): void {
  const g = x.createRadialGradient(X(cx), Y(cy), 0, X(cx), Y(cy), r * U);
  g.addColorStop(0, c); g.addColorStop(1, `${c.slice(0, 7)}00`);
  x.fillStyle = g; x.fillRect(0, 0, SCENE_SIZE.w, SCENE_SIZE.h);
}
function stars(x: Ctx, n: number, low: number, rnd: () => number): void {
  for (let i = 0; i < n; i++) disc(x, (rnd() - 0.5) * PANEL.w, PANEL.top - rnd() * (PANEL.top - low), 0.003 + rnd() ** 4 * 0.011, `rgba(255,255,255,${0.35 + rnd() * 0.6})`);
}

function palm(x: Ctx, foot: number, base: number, tall: number, lean: number): void {
  const tx = foot + lean, ty = base + tall;
  x.strokeStyle = x.fillStyle = '#4a1050'; x.lineCap = 'round';
  for (let i = 0; i < 24; i++) { // a trunk that thins out
    const at = (t: number): [number, number] => [X(foot + lean * t * t), Y(base + tall * t)];
    x.lineWidth = (0.05 - 0.028 * (i / 24)) * U;
    x.beginPath(); x.moveTo(...at(i / 24)); x.lineTo(...at((i + 1) / 24)); x.stroke();
  }
  for (const [a, l] of [[-0.35, 0.4], [0.35, 0.36], [0.95, 0.3], [2.1, 0.3], [2.75, 0.38], [3.5, 0.4]]) {
    const ex = tx + Math.cos(a) * l, ey = ty + Math.sin(a) * l * 0.6 - 0.1, mx = tx + Math.cos(a) * l * 0.55, my = ty + Math.sin(a) * l * 0.7 + 0.12;
    x.beginPath(); x.moveTo(X(tx), Y(ty));
    x.quadraticCurveTo(X(mx), Y(my), X(ex), Y(ey));
    x.quadraticCurveTo(X(mx), Y(my - 0.13), X(tx), Y(ty - 0.03));
    x.fill();
  }
}

function sunset(x: Ctx): void {
  sky(x, [2.13, '#5a2a9c'], [1.1, '#b43a92'], [0.1, '#f0566e'], [-0.7, '#ff8f4a'], [-1.1, '#ffc65c'], [-1.12, '#c9447c'], [-2.6, '#5c2280']);
  const sea = -1.12;
  glow(x, 0, sea + 0.3, 1.3, '#ffe08aa0');
  x.save(); x.beginPath(); x.rect(0, 0, SCENE_SIZE.w, Y(sea)); x.clip();
  disc(x, 0, sea + 0.24, 0.5, '#fff0a8'); x.restore();
  const rnd = dice(5);
  for (const [cy, n] of [[1.75, 3], [0.05, 4], [-0.35, 3]]) for (let i = 0; i < n; i++) { // long, flat clouds
    const cx = (rnd() - 0.5) * 2.2, w = 0.25 + rnd() * 0.4;
    x.fillStyle = 'rgba(255,205,190,.34)'; x.beginPath(); x.ellipse(X(cx), Y(cy + rnd() * 0.12), w * U, 0.028 * U, 0, 0, 7); x.fill();
  }
  for (let i = 0; i < 26; i++) { // the sun's path on the water
    const t = i / 26, y = sea - 0.02 - t * t * 1.3, w = (0.42 - 0.2 * t) * (0.55 + rnd() * 0.6);
    x.fillStyle = `rgba(255,226,140,${0.75 - 0.5 * t})`; x.beginPath(); x.ellipse(X((rnd() - 0.5) * 0.16), Y(y), w * U, (0.006 + 0.012 * t) * U, 0, 0, 7); x.fill();
  }
  palm(x, -0.98, -1.5, 1.05, 0.2); palm(x, 1.0, -1.6, 0.85, -0.16);
  for (const [cx, w, y] of [[-1.05, 0.75, -1.42], [1.1, 0.7, -1.5]]) { x.fillStyle = '#4a1050'; x.beginPath(); x.ellipse(X(cx), Y(y - 0.2), w * U, 0.24 * U, 0, 0, 7); x.fill(); }
  x.fillRect(0, Y(-1.95), SCENE_SIZE.w, U);
}

function city(x: Ctx): void {
  sky(x, [2.13, '#0c1440'], [0.4, '#23348c'], [-0.9, '#6b55c0'], [-1.7, '#f08a86'], [-2.6, '#f08a86']);
  const rnd = dice(21);
  stars(x, 90, 0, rnd);
  glow(x, 0.74, 1.24, 0.5, '#fff3c460');
  // A crescent: the moon's outer edge one way, its shadow's edge back.
  x.fillStyle = '#fff6d6'; x.beginPath(); x.arc(X(0.74), Y(1.24), 0.15 * U, 0.9, 5.0); x.quadraticCurveTo(X(0.64), Y(1.2), X(0.74 + 0.15 * Math.cos(0.9)), Y(1.24 - 0.15 * Math.sin(0.9))); x.fill();
  const row = (colour: string, low: number, high: number, wide: number, lights: number, seed: number) => {
    const r = dice(seed);
    for (let cx = -1.1; cx < 1.1;) {
      const w = wide * (0.7 + r() * 0.7), top = low + (high - low) * r();
      x.fillStyle = colour; x.fillRect(X(cx), Y(top), w * U + 1, SCENE_SIZE.h);
      const roof = r();
      if (roof > 0.72) x.fillRect(X(cx + w / 2) - 2, Y(top + 0.16), 4, 0.17 * U);
      else if (roof < 0.28) x.fillRect(X(cx + w * 0.25), Y(top + 0.06), w * 0.5 * U, 0.07 * U);
      if (lights) for (let wy = top - 0.07; wy > -2.5; wy -= 0.085) for (let wx = cx + 0.035; wx < cx + w - 0.045; wx += 0.062) if (r() < lights) {
        x.fillStyle = r() > 0.2 ? '#ffd98a' : '#9fe0ff'; x.globalAlpha = 0.55 + r() * 0.45;
        x.fillRect(X(wx), Y(wy), 0.03 * U, 0.044 * U); x.globalAlpha = 1;
      }
      cx += w + 0.012;
    }
  };
  row('#4a45a0', -0.75, -0.1, 0.24, 0, 3);
  row('#2a2c78', -1.15, -0.45, 0.28, 0.3, 11);
  row('#141a4c', -1.75, -0.95, 0.34, 0.5, 8);
}

function space(x: Ctx): void {
  sky(x, [2.13, '#0d0726'], [0.6, '#1d0f4a'], [-0.8, '#33166e'], [-2.6, '#140a35']);
  const rnd = dice(77);
  glow(x, -0.6, 1.2, 0.9, '#7a2fd070'); glow(x, 0.7, -0.6, 1.0, '#d02f9c55'); glow(x, -0.5, -1.5, 0.9, '#2f7ad060');
  stars(x, 330, -2.4, rnd);
  for (const [cx, cy, r] of [[-0.85, 0.35, 0.05], [0.88, 1.85, 0.04], [0.3, -0.75, 0.05]]) { // four-pointed stars
    x.fillStyle = '#fff'; x.beginPath();
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, q = i % 2 ? r * 0.16 : r; x.lineTo(X(cx + Math.cos(a) * q), Y(cy + Math.sin(a) * q)); }
    x.fill();
  }
  const planet = (cx: number, cy: number, r: number, light: string, dark: string, bands: string | null) => {
    const g = x.createRadialGradient(X(cx - r * 0.4), Y(cy + r * 0.45), 0, X(cx), Y(cy), r * U * 1.15);
    g.addColorStop(0, light); g.addColorStop(1, dark);
    disc(x, cx, cy, r, g);
    if (!bands) return;
    x.save(); x.beginPath(); x.arc(X(cx), Y(cy), r * U, 0, 7); x.clip(); x.fillStyle = bands;
    for (const k of [0.55, 0.1, -0.45]) { x.beginPath(); x.ellipse(X(cx), Y(cy + r * k), r * 1.2 * U, r * 0.11 * U, -0.3, 0, 7); x.fill(); }
    x.restore();
  };
  const ring = (from: number, to: number) => {
    for (const [r, w, c] of [[0.6, 0.035, '#ffd9a0'], [0.68, 0.02, '#e79ad0']] as [number, number, string][]) {
      x.strokeStyle = c; x.lineWidth = w * U; x.beginPath(); x.ellipse(X(-0.42), Y(-1.15), r * U, r * 0.24 * U, -0.3, from, to); x.stroke();
    }
  };
  ring(Math.PI, 2 * Math.PI);
  planet(-0.42, -1.15, 0.38, '#ffc46b', '#b8326e', 'rgba(255,240,210,.3)');
  ring(0, Math.PI);
  planet(0.78, -0.5, 0.15, '#9df3ff', '#2c5fc4', null);
  planet(-0.84, 1.28, 0.09, '#e6dcff', '#7a63b8', null);
}

function neon(x: Ctx): void {
  const rnd = dice(9);
  x.fillStyle = '#1d1430'; x.fillRect(0, 0, SCENE_SIZE.w, SCENE_SIZE.h);
  const bw = 0.2, bh = 0.085; // painted brick
  for (let j = 0; j * bh < PANEL.h; j++) for (let i = -1; i * bw < PANEL.w; i++) {
    const v = rnd();
    x.fillStyle = `rgb(${46 + v * 16},${32 + v * 11},${74 + v * 20})`;
    x.fillRect((i + (j % 2) / 2) * bw * U + 2, j * bh * U + 2, bw * U - 4, bh * U - 4);
  }
  /** A lit glass tube: a wide haze, the colour, and a nearly white core. */
  const tube = (c: string, draw: () => void, w = 0.026) => {
    x.lineCap = x.lineJoin = 'round';
    for (const [k, a, col] of [[7, 0.10, c], [4, 0.16, c], [2.2, 0.3, c], [1, 1, c], [0.36, 0.85, '#ffffff']] as [number, number, string][]) {
      x.globalAlpha = a; x.strokeStyle = col; x.lineWidth = w * k * U; x.beginPath(); draw(); x.stroke();
    }
    x.globalAlpha = 1;
  };
  const line = (...p: [number, number][]) => p.forEach(([a, b], i) => (i ? x.lineTo(X(a), Y(b)) : x.moveTo(X(a), Y(b))));
  const PINK = '#ff2fa0', BLUE = '#26d9ff', GOLD = '#ffd23e', LIME = '#7dff5a';
  glow(x, -0.5, -1.0, 0.9, '#ff2fa050'); glow(x, 0.6, -1.1, 0.9, '#26d9ff40');
  // Lines round the hoop that open out below it.
  tube(BLUE, () => { line([-0.93, 2.6], [-0.93, -0.25], [-0.72, -0.5]); line([0.93, 2.6], [0.93, -0.25], [0.72, -0.5]); });
  tube(PINK, () => { line([-0.85, 2.6], [-0.85, 1.35]); line([0.85, 2.6], [0.85, 1.35]); });
  // A ball, a bolt and a star.
  tube(PINK, () => { x.arc(X(-0.5), Y(-1.0), 0.27 * U, 0, 7); x.moveTo(X(-0.77), Y(-1)); x.lineTo(X(-0.23), Y(-1)); x.moveTo(X(-0.5), Y(-0.73)); x.lineTo(X(-0.5), Y(-1.27));
    x.moveTo(X(-0.69), Y(-0.81)); x.quadraticCurveTo(X(-0.5), Y(-1), X(-0.69), Y(-1.19)); x.moveTo(X(-0.31), Y(-0.81)); x.quadraticCurveTo(X(-0.5), Y(-1), X(-0.31), Y(-1.19)); });
  tube(GOLD, () => { line([0.62, -0.62], [0.36, -1.08], [0.55, -1.06], [0.44, -1.42], [0.76, -0.94], [0.57, -0.95], [0.62, -0.62]); });
  tube(LIME, () => { for (let i = 0; i <= 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.055 : 0.13; const p: [number, number] = [0.02 + Math.cos(a) * r, -1.62 + Math.sin(a) * r]; if (i) x.lineTo(X(p[0]), Y(p[1])); else x.moveTo(X(p[0]), Y(p[1])); } }, 0.02);
}

const SCENES: Record<SceneId, (x: Ctx) => void> = { sunset, city, space, neon };

export function drawScene(id: SceneId, x: Ctx): void { SCENES[id](x); }

/** A small picture of the part below the hoop, for the locker. */
export function scenePicture(id: SceneId): string {
  const big = document.createElement('canvas'), small = document.createElement('canvas');
  big.width = SCENE_SIZE.w; big.height = SCENE_SIZE.h; small.width = small.height = 174;
  drawScene(id, big.getContext('2d')!);
  const side = 1.75 * U;
  small.getContext('2d')!.drawImage(big, X(0) - side / 2, Y(-0.15), side, side, 0, 0, 174, 174);
  return small.toDataURL('image/jpeg', 0.88);
}
