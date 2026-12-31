import { BufferGeometry, Color, Float32BufferAttribute, Vector3 } from 'three';
import { NECK, RIM_TUBE } from '../physics/dimensions.ts';
import { doughnut } from './doughnut.ts';
import { seeded } from './skins.ts';

const TAU = Math.PI * 2;
/** Gathers a mesh with its colours, and how shiny each part is (see `gloss` in doughnut.ts: 0.25 is dull, 0.75 shines). */
class Shape {
  private readonly at: number[] = [];
  private readonly colour: number[] = [];
  private readonly uv: number[] = [];
  private readonly index: number[] = [];
  private put(p: Vector3, c: Color, uv: [number, number]): void { this.at.push(p.x, p.y, p.z); this.colour.push(c.r, c.g, c.b); this.uv.push(...uv); }
  /** A skin of `long` by `round` points that meets itself round the tube, and along it too if it is `closed`. */
  skin(long: number, round: number, closed: boolean, point: (i: number, k: number, p: Vector3, c: Color) => number | [number, number]): void {
    const from = this.at.length / 3, p = new Vector3(), c = new Color();
    for (let i = 0; i < long; i++) for (let k = 0; k < round; k++) { const shine = point(i, k, p, c); this.put(p, c, typeof shine === 'number' ? [shine, 0.5] : shine); }
    for (let i = 0; i < (closed ? long : long - 1); i++) for (let k = 0; k < round; k++) {
      const a = from + i * round + k, b = from + i * round + ((k + 1) % round), d = from + ((i + 1) % long) * round + k, e = from + ((i + 1) % long) * round + ((k + 1) % round);
      this.index.push(a, d, b, b, d, e);
    }
  }
  done(): BufferGeometry {
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(this.at, 3));
    g.setAttribute('color', new Float32BufferAttribute(this.colour, 3));
    g.setAttribute('uv', new Float32BufferAttribute(this.uv, 2));
    g.setIndex(this.index);
    g.computeVertexNormals();
    return g;
  }
}
/** A point beside the middle of the ring's tube: `out` from the ring's middle, `up` towards the ceiling. */
const beside = (p: Vector3, radius: number, u: number, out: number, up: number) => {
  // Where it goes into the bracket it gets thinner, or the two would cut each other raggedly.
  const off = NECK.half.x + 0.012 - Math.abs(Math.cos(u)) * radius, in_ = Math.sin(u) < 0 ? 1 - 0.3 * Math.max(0, Math.min(1, off / 0.022)) : 1;
  return p.set(Math.cos(u) * (radius + out * in_), Math.sin(u) * (radius + out * in_), -up * in_);
};

/** Pulled sugar: bands that lie a little raised beside each other and were twisted while it was soft. */
function twisted(radius: number, turns: number, bands: [colour: string, share: number][]): BufferGeometry {
  const s = new Shape(), round = 40, at: { v: number; high: number; c: Color }[] = [];
  let from = 0;
  for (const [colour, share] of bands) {
    // Points on both sides of every seam, so that the colours meet in a clean line.
    const n = Math.max(3, Math.round(share * round));
    for (let i = 0; i < n; i++) { const k = i / (n - 1); at.push({ v: from + share * (0.004 + 0.992 * k), high: Math.min(1, Math.sin(k * Math.PI) * 2.2) * Math.min(1, share * 6), c: new Color(colour) }); }
    from += share;
  }
  s.skin(300, at.length, true, (i, k, p, c) => {
    const u = (i / 300) * TAU, { v, high, c: own } = at[k], a = v * TAU - u * turns, r = RIM_TUBE * (0.905 + 0.085 * high);
    beside(p, radius, u, r * Math.sin(a), r * Math.cos(a));
    c.copy(own).multiplyScalar(0.72 + 0.28 * high);
    return 0.75;
  });
  return s.done();
}

/** Three strands laid round each other, each of them spun from yarns, with loose fibres standing off. */
function laid(radius: number): BufferGeometry {
  const s = new Shape(), rnd = seeded(7), long = 360, round = 32, turns = 13, light = new Color('#ffdc9c').multiplyScalar(1.25), dark = new Color('#5e3a18');
  const mid = RIM_TUBE * 0.49, uneven = (u: number, n: number) => 0.022 * Math.sin(u * 7 + n * 2) + 0.016 * Math.sin(u * 17 + n * 5) + 0.012 * Math.sin(u * 31 + n);
  /** On strand `n`, `v` round it. */
  const on = (p: Vector3, u: number, n: number, v: number, r: number) => { const lay = u * turns + (n / 3) * TAU; return beside(p, radius, u, mid * Math.sin(lay) + r * Math.sin(v), mid * Math.cos(lay) + r * Math.cos(v)); };
  for (let n = 0; n < 3; n++) {
    // No yarn is quite as thick or as pale as the next.
    const yarns = Array.from({ length: 8 }, () => [0.85 + 0.3 * rnd(), 0.8 + 0.32 * rnd()]);
    s.skin(long + 1, round + 1, false, (i, k, p, c) => {
      const u = (i / long) * TAU - TAU / 4, lay = u * turns + (n / 3) * TAU, v = lay + Math.PI + (k / round) * TAU;
      const spun = (v * 4 - u * 36) / Math.PI, yarn = Math.abs(Math.sin(spun * Math.PI)) ** 0.6, [fat, pale] = yarns[((Math.floor(spun) % 8) + 8) % 8];
      const r = RIM_TUBE * (0.42 + 0.065 * yarn * fat + uneven(u, n));
      on(p, u, n, v, r);
      const deep = Math.min(1, Math.max(0, (Math.hypot(mid * Math.sin(lay) + r * Math.sin(v), mid * Math.cos(lay) + r * Math.cos(v)) / RIM_TUBE - 0.52) / 0.42));
      c.copy(dark).lerp(light, deep * (0.55 + 0.45 * yarn) * pale);
      // Where on the picture of fibres it is: they run along the yarns.
      return [(k / round) * 3 + i / long * 20, (i / long) * 60];
    });
  }
  const a = new Vector3(), away = new Vector3(), way = new Vector3();
  for (let q = 0; q < 420; q++) {
    const u = rnd() * TAU, n = Math.floor(rnd() * 3), v = u * turns + (n / 3) * TAU + (rnd() - 0.5) * 2.6, far = 0.006 + 0.016 * rnd() ** 2, tone = 0.6 + 0.35 * rnd();
    on(a, u, n, v, RIM_TUBE * 0.45); on(away, u, n, v, RIM_TUBE * 0.6).sub(a).normalize();
    way.set(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).addScaledVector(new Vector3(-Math.sin(u), Math.cos(u), 0), rnd() < 0.5 ? 0.9 : -0.9).normalize();
    s.skin(5, 3, false, (i, k, p, c) => {
      const t = i / 4, w = 0.00055 * (1 - 0.75 * t), turn = (k / 3) * TAU;
      p.copy(a).addScaledVector(away, far * (0.9 * t - 0.45 * t * t) + w * Math.sin(turn)).addScaledVector(way, far * t * (0.5 + 0.5 * t));
      p.z += w * Math.cos(turn);
      c.copy(light).multiplyScalar(tone);
      return [0.5, 0.5];
    });
  }
  return s.done();
}
/** Dry fibres close together, for the colour and the relief of the rope. It repeats. */
export function fibres(): HTMLCanvasElement {
  const n = 256, c = document.createElement('canvas'), x = c.getContext('2d')!, rnd = seeded(3);
  c.width = c.height = n;
  x.fillStyle = '#d2c9ba'; x.fillRect(0, 0, n, n);
  x.lineCap = 'round';
  for (let i = 0; i < 1500; i++) {
    const v = 140 + 115 * rnd(), px = rnd() * n, py = rnd() * n, long = 25 + 70 * rnd(), lean = (rnd() - 0.5) * 14;
    x.strokeStyle = `rgba(${v},${v * 0.965},${v * 0.9},${0.35 + 0.5 * rnd()})`; x.lineWidth = 0.7 + 1.7 * rnd();
    for (const dx of [0, px > n / 2 ? -n : n]) for (const dy of [0, py > n / 2 ? -n : n]) { x.beginPath(); x.moveTo(px + dx, py + dy); x.quadraticCurveTo(px + dx + lean, py + dy + long / 2, px + dx, py + dy + long); x.stroke(); }
  }
  return c;
}

/** Ice that froze in layers, with frost on top and short icicles below. */
function frozen(radius: number): BufferGeometry {
  const s = new Shape(), rnd = seeded(31), long = 300, round = 36;
  const deep = new Color('#0f78d2'), clear = new Color('#6fd0ff'), frost = new Color('#ffffff');
  // Broad facets, as where it was chipped, over slow lumps.
  const lump = (u: number, v: number) => 0.075 * Math.abs(Math.sin(u * 15 + v)) + 0.07 * Math.abs(Math.sin(u * 11 - v * 2 + 1)) - 0.07 + 0.03 * Math.sin(u * 13 + 2 * Math.sin(v + u * 3));
  s.skin(long, round, true, (i, k, p, c) => {
    const u = (i / long) * TAU, v = (k / round) * TAU, top = Math.cos(v), rough = lump(u, v), snow = Math.max(0, Math.min(1, (top - 0.84 - 0.34 * Math.sin(u * 17) * Math.sin(u * 7 + 1)) * 7));
    const r = RIM_TUBE * (0.95 + rough + 0.09 * snow + 0.02 * snow * rnd());
    beside(p, radius, u, r * Math.sin(v), r * top);
    c.copy(deep).lerp(clear, Math.max(0, Math.min(1, 0.35 + rough * 5 + 0.25 * top))).lerp(frost, snow);
    return snow > 0.5 ? 0.25 : 0.75;
  });
  const n = 30;
  for (let q = 0; q < n; q++) {
    const u = ((q + 0.7 * rnd()) / n) * TAU, far = RIM_TUBE * (0.55 + 1.5 * rnd() ** 2), wide = RIM_TUBE * (0.2 + 0.12 * rnd()), out = RIM_TUBE * (0.15 + 0.45 * rnd());
    s.skin(9, 9, false, (i, k, p, c) => {
      const t = i / 8, v = (k / 9) * TAU, r = i === 8 ? 0 : wide * ((1 - t) ** 0.75 + 0.06 * Math.sin(t * 16));
      beside(p, radius, u, 0, 0);
      p.addScaledVector(new Vector3(Math.cos(u), Math.sin(u), 0), out + r * Math.cos(v)).addScaledVector(new Vector3(-Math.sin(u), Math.cos(u), 0), -r * Math.sin(v));
      p.z = RIM_TUBE * 0.65 + far * t;
      c.copy(deep).lerp(clear, 0.35 + 0.65 * t);
      return 0.75;
    });
  }
  return s.done();
}

/** Hoops with a shape of their own, and how much of the room shows in what shines on them. */
export const RIMS: Record<string, { make: (radius: number) => BufferGeometry; shine: number; /** One sees through it. */ clear?: boolean; /** Made of fibres, which the picture of them covers. */ dry?: boolean }> = {
  doughnut: { make: doughnut, shine: 1 },
  candy: { make: (r) => twisted(r, 11, [['#e3142f', 0.42], ['#ffffff', 0.2], ['#1fa551', 0.08], ['#ffffff', 0.3]]), shine: 3 },
  sailor: { make: (r) => twisted(r, 9, [['#1f55c9', 0.5], ['#ffffff', 0.5]]), shine: 2 },
  rope: { make: laid, shine: 0.8, dry: true },
  ice: { make: frozen, shine: 5, clear: true },
};
