import { BufferAttribute, BufferGeometry, Group, Mesh, MeshPhysicalMaterial, SRGBColorSpace, Texture, Vector3 } from 'three';
import type { Toy } from './parts.ts';

/** Seconds of hard shaking that wind it up all the way, and how many hops that is good for. */
const WINDING = 2.2;
export const HOPS = 14;
/** One hop, in seconds, and how much of it the frog is in the air. */
const HOP = 0.46, AIR = 0.66;
/** Its parts in the file, in this order. */
const PARTS = ['body', 'hindL', 'hindR', 'frontL', 'frontR', 'key'] as const;
type Part = (typeof PARTS)[number];

/** A tin frog with a key in its side. Shaking winds it up. Then it hops until the spring has run down. Modelled in Blender. */
export class TinFrog implements Toy {
  readonly group = new Group();
  readonly up = new Vector3(0, 1, 0);
  readonly loaded: Promise<void>;
  /** How far the spring is wound, 0 to 1. */
  wound = 0;
  /** How high it is off the table. */
  height = 0;
  /** It hops until the spring has run down. */
  hopping = false;
  private phase = 0;
  private still = 0;
  private clock = 0;
  private stroke = 0;
  private dip = 0;
  private readonly said: ('wind' | 'hop')[] = [];
  private readonly frog = new Group();
  private readonly parts: Partial<Record<Part, Group>> = {};

  constructor() {
    this.group.add(this.frog);
    this.frog.scale.setScalar(1.12);
    for (const p of PARTS) this.frog.add(this.parts[p] = new Group());
    this.pose(0);
    this.loaded = this.load().catch(() => { /* not there without a connection */ });
  }

  private async load(): Promise<void> {
    const image = async (name: string, colour: boolean): Promise<Texture> => {
      const i = new Image(); i.src = `./toys/${name}.jpg`; await i.decode();
      const t = new Texture(i); if (colour) t.colorSpace = SRGBColorSpace; t.flipY = true; t.anisotropy = 8; t.needsUpdate = true; return t;
    };
    const [paint, tin, bytes] = await Promise.all([image('frog', true), image('frog-tin', false), fetch('./toys/frog.bin').then((r) => { if (!r.ok) throw new Error('frog'); return r.arrayBuffer(); })]);
    // Red: how open a spot is. Green: how rough. Blue: where the bare tin shows.
    const look = new MeshPhysicalMaterial({ map: paint, roughnessMap: tin, metalnessMap: tin, roughness: 1, metalness: 1, clearcoat: 0.55, clearcoatRoughness: 0.08, envMapIntensity: 1.7 });
    const head = new Float32Array(bytes, 0, PARTS.length * 5);
    let at = head.byteLength;
    const shapes = PARTS.map((_, i) => { const n = head[i * 5], v = new Int16Array(bytes, at, n * 8); at += v.byteLength; return v; });
    PARTS.forEach((p, i) => {
      const [, count, x, y, z] = head.subarray(i * 5), v = shapes[i], n = v.length / 8, g = new BufferGeometry();
      // Where, facing where, and where in the paint, as whole numbers. A place is up to one and a half away.
      const take = (from: number, size: number, most: number): BufferAttribute => {
        const a = new Float32Array(n * size);
        for (let k = 0; k < n; k++) for (let j = 0; j < size; j++) a[k * size + j] = (v[k * 8 + from + j] / 32767) * most;
        return new BufferAttribute(a, size);
      };
      g.setAttribute('position', take(0, 3, 1.5)); g.setAttribute('normal', take(3, 3, 1)); g.setAttribute('uv', take(6, 2, 1));
      g.setIndex(new BufferAttribute(new Uint16Array(bytes, at, count), 1)); at += count * 2;
      const m = new Mesh(g, look); m.castShadow = m.receiveShadow = true;
      this.parts[p]!.position.set(x, y, z);
      this.parts[p]!.add(m);
    });
  }

  /** What there is to hear since the last time. */
  heard(): 'wind' | 'hop' | undefined { return this.said.shift(); }

  update(dt: number, _down: Vector3, _spin: Vector3, shake: number): void {
    this.clock += dt;
    if (shake > 0.15) {
      this.still = 0;
      const more = Math.min(1 - this.wound, (dt / WINDING) * Math.min(1, shake / 0.7));
      this.wound += more;
      // The key goes round in strokes, as fingers would turn it.
      if (more > 0 && (this.stroke -= dt) <= 0) { this.stroke = 0.75; this.said.push('wind'); }
    } else {
      this.still += dt; this.stroke = Math.max(0, this.stroke - dt);
      if (!this.hopping && this.still > 0.45 && this.wound > 0.06) { this.hopping = true; this.phase = 0; this.said.push('hop'); }
    }
    if (this.hopping) {
      this.phase += dt / HOP;
      this.wound = Math.max(0, this.wound - dt / (HOP * HOPS));
      if (this.phase >= 1) {
        this.phase -= 1;
        if (this.wound > 0 && this.still > 0) this.said.push('hop'); else { this.hopping = false; this.phase = 0; }
      }
    }
    this.pose(shake);
  }

  private pose(shake: number): void {
    const { parts, frog, phase, hopping } = this, air = hopping && phase < AIR ? phase / AIR : -1;
    // A tired spring makes small hops.
    const power = 0.45 + 0.55 * Math.min(1, this.wound * 2.2);
    this.height = air >= 0 ? 4 * air * (1 - air) * 0.30 * power : 0;
    // Before and after, it gives a little.
    const land = hopping && air < 0 ? Math.sin(((phase - AIR) / (1 - AIR)) * Math.PI) : 0;
    this.dip = land * 0.030;
    const rattle = Math.min(1, shake) * 0.035;
    frog.position.set(Math.sin(this.clock * 61) * rattle, this.height - this.dip - 0.30 + Math.abs(Math.sin(this.clock * 47)) * rattle, 0);
    const pitch = air >= 0 ? -0.26 * Math.cos(air * Math.PI) * power : 0.05 * land;
    frog.rotation.set(pitch, 0, Math.sin(this.clock * 53) * rattle);
    // The hind legs push off and trail, the front ones reach ahead.
    const push = air >= 0 ? Math.sin(Math.min(1, air * 1.25) * Math.PI) * power : 0;
    parts.hindL!.rotation.x = parts.hindR!.rotation.x = push * 0.75 - land * 0.06;
    parts.frontL!.rotation.x = parts.frontR!.rotation.x = -push * 0.7 + land * 0.08;
    parts.key!.rotation.x = this.wound * Math.PI * 12;
  }
}
