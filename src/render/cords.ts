import { BufferGeometry, CanvasTexture, Color, Curve, Float32BufferAttribute, RepeatWrapping, SphereGeometry, SRGBColorSpace, TubeGeometry, Vector3, type Texture } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { fibres } from './rims.ts';
import { seeded } from './skins.ts';

const TAU = Math.PI * 2, TWIST = 1.15;

/** A piece of cord, 1 long and this thick: three strands laid round each other, dark where they meet, with `fuzz` loose fibres. */
export function cord(thick: number, fuzz: number, dark: number): BufferGeometry {
  const long = 11, round = 18, at: number[] = [], colour: number[] = [], uv: number[] = [], index: number[] = [], rnd = seeded(17), c = new Color();
  const mid = 0.5, strand = 0.5;
  /** How far the skin of the three strands is from the middle of the cord in this direction. */
  const skin = (a: number) => { const off = Math.abs((((a % (TAU / 3)) + TAU / 3) % (TAU / 3)) - TAU / 6); return mid * Math.cos(off) + Math.sqrt(strand ** 2 - (mid * Math.sin(off)) ** 2); };
  const low = skin(0);
  const put = (x: number, y: number, z: number, shade: number, u: number, v: number) => { at.push(x, y, z); c.setScalar(shade); colour.push(c.r, c.g, c.b); uv.push(u, v); };
  for (let i = 0; i <= long; i++) for (let k = 0; k <= round; k++) {
    const y = i / long - 0.5, lay = -y * TWIST * TAU, a = (k / round) * TAU, own = a - lay, r = skin(own), deep = Math.min(1, (r - low) / (0.62 * (1 - low)));
    put(thick * r * Math.sin(a), y, thick * r * Math.cos(a), dark + (1 - dark) * deep ** 0.7, (own / TAU) * 3 - (i / long) * 3 * TWIST * 0.72, (i / long) * 1.3);
  }
  for (let i = 0; i < long; i++) for (let k = 0; k < round; k++) { const a = i * (round + 1) + k, b = a + round + 1; index.push(a, a + 1, b, a + 1, b + 1, b); }
  for (let q = 0; q < fuzz; q++) {
    // Lengths along the cord are measured in cords here, which are about ten times as long as thick.
    const a = rnd() * TAU, y = rnd() - 0.5, way = rnd() < 0.5 ? 1 : -1, far = 0.05 + 0.09 * rnd(), turn = (rnd() - 0.5) * 2, up = 0.12 + 0.75 * rnd() ** 3, shade = 0.75 + 0.35 * rnd(), from = at.length / 3, w = 0.032;
    for (let i = 0; i < 4; i++) for (let k = 0; k < 2; k++) {
      const t = i / 3, r = thick * (0.98 + up * Math.sin(t * 2.3)), b = a + turn * t + (k - 0.5) * w * (1 - 0.7 * t);
      put(r * Math.sin(b), y + way * far * t + (k - 0.5) * 0.002, r * Math.cos(b), shade, 0.5, 0.5);
    }
    for (let i = 0; i < 3; i++) { const p = from + i * 2; index.push(p, p + 1, p + 2, p + 1, p + 3, p + 2, p, p + 2, p + 1, p + 1, p + 2, p + 3); }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(at, 3)); g.setAttribute('color', new Float32BufferAttribute(colour, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  g.setIndex(index); g.computeVertexNormals();
  return g;
}

class Tied extends Curve<Vector3> {
  private readonly size: number;
  constructor(size: number) { super(); this.size = size; }
  override getPoint(t: number, to = new Vector3()): Vector3 {
    const a = t * TAU, r = 2 + Math.cos(3 * a);
    return to.set(r * Math.cos(2 * a) * 0.36, r * Math.sin(2 * a) * 0.42, Math.sin(3 * a) * 0.55).multiplyScalar(this.size);
  }
}
/** Where two cords are tied together. */
export function knot(thick: number, dark: number): BufferGeometry {
  const tied = new TubeGeometry(new Tied(thick), 39, thick * 0.6, 6, true), core = new SphereGeometry(thick * 0.95, 8, 6);
  for (const g of [tied, core]) {
    const p = g.getAttribute('position'), n = g.getAttribute('normal'), shade: number[] = [], uv = g.getAttribute('uv');
    // Dark inside, where the turns lie on each other.
    for (let i = 0; i < p.count; i++) {
      const out = Math.hypot(p.getX(i), p.getY(i), p.getZ(i)) / thick, k = g === core ? dark : Math.min(1, Math.max(dark, dark + (out - 0.8) * 0.9 + 0.12 * n.getZ(i)));
      shade.push(k, k, k);
      if (g === tied) uv.setXY(i, uv.getY(i) * 1, uv.getX(i) * 4);
    }
    g.setAttribute('color', new Float32BufferAttribute(shade, 3));
  }
  return mergeGeometries([tied, core])!;
}

/** The threads of cotton, or of the hemp that ropes are made of. */
export function threads(hemp: boolean): { map: Texture; bumpMap: Texture } {
  const [map, bumpMap] = [0, 1].map(() => {
    const t = new CanvasTexture(fibres(!hemp));
    t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 4;
    return t;
  });
  map.colorSpace = SRGBColorSpace;
  return { map, bumpMap };
}
