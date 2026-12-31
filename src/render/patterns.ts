type Pen = CanvasRenderingContext2D;
/** The court is this wide and deep in the world. */
const W = 2.7, D = 2.12;
export type Pattern = 'gym' | 'checker' | 'honeycomb' | 'mural' | 'waves';

const seeded = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const DRAW: Record<Pattern, (x: Pen, c: string[]) => void> = {
  /** The smooth floor of a school's gym: flecked, and with the lines of all the other games on it. */
  gym(x, [ground]) {
    const rnd = seeded(5);
    x.fillStyle = ground; x.fillRect(-W / 2, 0, W, D);
    for (let i = 0; i < 9000; i++) {
      x.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,.13)' : 'rgba(0,30,30,.14)';
      x.beginPath(); x.ellipse((rnd() - 0.5) * W, rnd() * D, 0.002 + 0.004 * rnd(), 0.0015 + 0.002 * rnd(), rnd() * 3, 0, 7); x.fill();
    }
    x.lineWidth = 0.014;
    x.strokeStyle = '#ffd23a'; x.strokeRect(-0.78, 0.3, 1.56, 2.4); x.beginPath(); x.moveTo(-0.78, 1.18); x.lineTo(0.78, 1.18); x.stroke();
    x.strokeStyle = '#2b4fd0'; x.beginPath(); x.moveTo(-0.52, 0); x.lineTo(-0.52, D); x.moveTo(0.52, 0); x.lineTo(0.52, D); x.moveTo(-0.52, 0.62); x.lineTo(0.52, 0.62); x.stroke();
    x.strokeStyle = '#e8323c'; x.beginPath(); x.ellipse(0, 0.1, 1.16, 1.32, 0, 0, Math.PI); x.stroke();
  },
  checker(x, [light, dark]) {
    const s = 0.18;
    for (let j = 0; j * s < D; j++) for (let i = -8; i < 8; i++) { x.fillStyle = (i + j) % 2 ? dark : light; x.fillRect(i * s, j * s, s + 0.002, s + 0.002); }
  },
  honeycomb(x, c) {
    const rnd = seeded(11), r = 0.115, wide = r * Math.sqrt(3);
    x.fillStyle = '#b8640a'; x.fillRect(-W / 2, 0, W, D);
    for (let j = 0; j * r * 1.5 < D + r; j++) for (let i = -8; i <= 8; i++) {
      x.fillStyle = c[Math.floor(rnd() * c.length)];
      x.beginPath();
      for (let k = 0; k < 6; k++) { const a = (k + 0.5) * (Math.PI / 3); x.lineTo((i + (j % 2) / 2) * wide + 0.94 * r * Math.cos(a), j * r * 1.5 + 0.94 * r * Math.sin(a)); }
      x.fill();
    }
  },
  /** Big flat shapes, as painted all over a court in a city. */
  mural(x, [red, sun, sea, violet, pink, navy]) {
    x.fillStyle = navy; x.fillRect(-W / 2, 0, W, D);
    const blob = (colour: string, points: number[][]) => {
      x.fillStyle = colour; x.beginPath();
      const at = (i: number) => points[(i + points.length) % points.length], half = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] as const;
      x.moveTo(...half(at(-1), at(0)));
      points.forEach((p, i) => x.quadraticCurveTo(p[0], p[1], ...half(p, at(i + 1))));
      x.fill();
    };
    blob(red, [[-1.6, -0.3], [0.1, -0.4], [-0.05, 0.55], [-0.7, 0.6], [-0.75, 1.25], [-1.6, 1.3]]);
    blob(sea, [[0.1, -0.4], [1.7, -0.4], [1.7, 1], [0.95, 0.85], [0.6, 0.35], [0.1, 0.4]]);
    blob(sun, [[-0.55, 0.75], [0.15, 0.4], [0.75, 0.8], [0.6, 1.5], [-0.1, 1.45], [-0.55, 1.35]]);
    blob(violet, [[0.8, 1.05], [1.7, 0.85], [1.7, 2.5], [0.4, 2.5], [0.55, 1.75]]);
    blob(pink, [[-1.6, 1.4], [-0.75, 1.3], [-0.2, 1.65], [-0.35, 2.5], [-1.6, 2.5]]);
    x.fillStyle = sun; x.beginPath(); x.arc(1.02, 0.42, 0.2, 0, 7); x.fill();
    x.fillStyle = sea; x.beginPath(); x.arc(-0.92, 1.74, 0.17, 0, 7); x.fill();
    x.fillStyle = red; x.beginPath(); x.arc(0.98, 1.55, 0.22, 0, 7); x.fill();
  },
  /** Broad bands that swing from side to side. */
  waves(x, c) {
    const band = 0.115;
    for (let i = -7; i < 26; i++) {
      x.fillStyle = c[((i % c.length) + c.length) % c.length];
      x.beginPath();
      for (let k = 0; k <= 60; k++) { const y = (k / 60) * D; x.lineTo(-W / 2 + i * band + 0.2 * Math.sin((y / D) * 2 * Math.PI * 1.25 + 0.5), y); }
      x.lineTo(W / 2 + 1, D); x.lineTo(W / 2 + 1, 0); x.fill();
    }
  },
};
/** Covers the court from the wall towards the player. Zero is the middle of the wall. */
export function lay(x: Pen, kind: Pattern, colours: string[]): void { DRAW[kind](x, colours); }
