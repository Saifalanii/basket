import { BufferGeometry, Color, DataTexture, Float32BufferAttribute, LinearFilter, Vector3 } from 'three';
import { RIM_TUBE } from '../physics/dimensions.ts';
import { seeded } from './skins.ts';

const ROUND = 240, DOUGH = 34, ICE = 26, SPRINKLES = 104, TAU = Math.PI * 2;
/** How shiny it is: the dough on the left, the icing on the right (three reads green). */
export function gloss(): DataTexture {
  const t = new DataTexture(new Uint8Array([0, 225, 0, 255, 0, 66, 0, 255]), 2, 1);
  t.minFilter = t.magFilter = LinearFilter;
  t.needsUpdate = true;
  return t;
}

/** A ring of dough with thick icing that has run down it, and sprinkles lying on that. It lies as a TorusGeometry does in the hoop: its top looks to -z. */
export function doughnut(radius: number): BufferGeometry {
  const at: number[] = [], colour: number[] = [], uv: number[] = [], index: number[] = [], rnd = seeded(23), c = new Color();
  // The icing has run down in places, further on the outside than on the inside.
  const runs = (n: number, far: number) => Array.from({ length: n }, (_, i) => ({ u: ((i + 0.75 * (rnd() - 0.5)) / n) * TAU, long: far * (0.25 + 0.75 * rnd()), wide: 0.06 + 0.055 * rnd() }));
  const outer = runs(17, 1.0), inner = runs(13, 0.5);
  const run = (list: typeof outer, u: number) => list.reduce((most, d) => {
    const off = Math.abs(((u - d.u + 3 * Math.PI) % TAU) - Math.PI) / d.wide;
    return Math.max(most, d.long * Math.exp(-(off ** 2.6)));
  }, 0);
  const waver = (u: number) => 0.07 * Math.sin(u * 5 + 1) + 0.05 * Math.sin(u * 11 + 2);
  const edge = (u: number, out: boolean) => out ? 1.12 + waver(u) + run(outer, u) : 1.02 + waver(u + 2) + run(inner, u);
  const lump = (u: number, v: number) => 0.0013 * Math.sin(u * 7 + 2 * Math.sin(v)) + 0.0009 * Math.sin(u * 17 + v * 3);
  /** A point `r` from the middle of the ring's tube, `v` from its top: outwards if more than nothing. */
  const point = (u: number, v: number, r: number, to = new Vector3()) => { const out = radius + r * Math.sin(v); return to.set(Math.cos(u) * out, Math.sin(u) * out, -r * Math.cos(v)); };
  const body = RIM_TUBE * 0.88;
  const thick = (u: number, s: number) => {
    const e = edge(u, s > 0), fat = s > 0 ? run(outer, u) : run(inner, u);
    // Full nearly to the edge, then round; and a drop gathers at the foot of a run.
    return 0.0115 * (1 - Math.abs(s) ** 7) ** 0.5 + 0.008 * fat * Math.exp(-(((Math.abs(s) - 0.86) * e * 6) ** 2));
  };
  const sheet = (n: number, closed: boolean, make: (u: number, k: number) => void, shine: number) => {
    const from = at.length / 3, wide = closed ? n : n + 1;
    for (let i = 0; i < ROUND; i++) for (let k = 0; k < wide; k++) { make((i / ROUND) * TAU, k / n); uv.push(shine, 0.5); }
    for (let i = 0; i < ROUND; i++) for (let k = 0; k < n; k++) {
      const a = from + i * wide + k, b = from + i * wide + ((k + 1) % wide), d = from + ((i + 1) % ROUND) * wide + k, e = from + ((i + 1) % ROUND) * wide + ((k + 1) % wide);
      index.push(a, d, b, b, d, e);
    }
  };
  const put = (p: Vector3) => at.push(p.x, p.y, p.z), dye = () => colour.push(c.r, c.g, c.b);
  const crust = new Color('#c47a30'), pale = new Color('#f6cd86'), done = new Color('#a85c20');
  sheet(DOUGH, true, (u, k) => {
    const v = k * TAU > Math.PI ? k * TAU - TAU : k * TAU, a = Math.abs(v);
    put(point(u, v, body + lump(u, v)));
    // Baked brown, with the pale band round the middle that never touched the fat.
    c.copy(crust).lerp(done, Math.max(0, (a - 2.1) / 1.2) * 0.8 + 0.12 * Math.sin(u * 23 + v * 9)).lerp(pale, 0.9 * Math.exp(-(((a - 1.62 - 0.05 * Math.sin(u * 6)) / 0.36) ** 2)));
    c.multiplyScalar(1 - 0.38 * Math.exp(-Math.max(0, a - edge(u, v > 0)) / 0.11)); // in the shade of the icing
    dye();
  }, 0.25);
  const pink = new Color('#ff5fa6'), light = new Color('#ff9ccb');
  const coat = (u: number, s: number, to?: Vector3) => point(u, s * edge(u, s > 0), body - 0.0008 + lump(u, s) + thick(u, s) + 0.0006 * Math.sin(u * 13 + s * 4), to);
  sheet(ICE, false, (u, k) => {
    const s = -Math.cos(k * Math.PI); // closer together towards its edges
    put(coat(u, s));
    c.copy(pink).lerp(light, 0.35 * (1 - Math.abs(s)) + 0.12 * Math.sin(u * 9 + s * 3)); dye();
  }, 0.75);

  const hues = ['#ffffff', '#ffd91f', '#22b8ff', '#7a35ff', '#2fd05c', '#ff2f45'], lain: Vector3[] = [], p = new Vector3(), e1 = new Vector3(), e2 = new Vector3(), n = new Vector3(), along = new Vector3(), side = new Vector3();
  for (let tries = 0; lain.length < SPRINKLES && tries < 4000; tries++) {
    const u = rnd() * TAU, s = -0.7 + 1.5 * rnd() ** 0.8;
    coat(u, s, p);
    if (lain.some((q) => q.distanceTo(p) < 0.0245)) continue;
    lain.push(p.clone());
    e1.copy(coat(u + 0.01, s, e1)).sub(p); e2.copy(coat(u, s + 0.01, e2)).sub(p);
    n.crossVectors(e2, e1).normalize();
    if (n.z * p.z < 0 && Math.abs(s) < 0.5) n.negate();
    const turn = rnd() * Math.PI, long = 0.0108 + 0.003 * rnd(), r = 0.0046;
    along.copy(e1).normalize(); side.crossVectors(n, along);
    along.multiplyScalar(Math.cos(turn)).addScaledVector(side, Math.sin(turn)); side.crossVectors(n, along);
    c.set(hues[lain.length % hues.length]);
    const from = at.length / 3, rings: [number, number][] = [[-1.4, 0], [-1.25, 0.72], [-0.9, 1], [0.9, 1], [1.25, 0.72], [1.4, 0]];
    for (const [x, w] of rings) for (let k = 0; k < 7; k++) {
      const a = (k / 7) * TAU;
      put(e1.copy(p).addScaledVector(n, r * 0.55 + r * w * Math.sin(a)).addScaledVector(side, r * w * Math.cos(a)).addScaledVector(along, long * x * 0.8)); dye(); uv.push(0.75, 0.5);
    }
    for (let q = 0; q < rings.length - 1; q++) for (let k = 0; k < 7; k++) { const a = from + q * 7 + k, b = from + q * 7 + ((k + 1) % 7); index.push(a, b, a + 7, b, b + 7, a + 7); }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(at, 3));
  g.setAttribute('color', new Float32BufferAttribute(colour, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}
