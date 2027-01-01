import { CatmullRomCurve3, Color, CylinderGeometry, DoubleSide, DynamicDrawUsage, Euler, Group, InstancedMesh, LatheGeometry, Matrix4, MeshPhongMaterial, MeshPhysicalMaterial, MeshStandardMaterial, MirroredRepeatWrapping, PlaneGeometry, Quaternion, SphereGeometry, SplineCurve, TubeGeometry, Vector2, Vector3, type Texture } from 'three';
import { seams } from './crown.ts';
import { dice, part, photo, room, type Toy } from './parts.ts';

/** Pieces of confetti, the colours they come in, and how many lie in the cup to begin with. */
const MANY = 190, COLOURS = ['#ffc21f', '#ff2f86', '#fff6e8', '#16c7b5', '#8b46ff', '#ff6a1c'];
/** How big the cup is, where its foot and its mouth are, and the top of the stone it stands on. */
const BIG = 1.12, FOOT = -0.50, MOUTH = FOOT + 0.99 * BIG, WIDE = 0.335 * BIG, FLOOR = -0.845, STONE = 0.66;
/** The cup from the side: outside from the foot up to the lip, and down again inside. The same as at the top of the steps (tools/summit.py). */
const OUTSIDE = [[0.27, 0], [0.28, 0.03], [0.25, 0.075], [0.13, 0.11], [0.065, 0.17], [0.05, 0.24], [0.085, 0.285], [0.05, 0.325], [0.07, 0.37], [0.17, 0.42], [0.265, 0.52], [0.315, 0.68], [0.335, 0.88], [0.352, 0.99]];
const INSIDE = [[0.352, 0.99], [0.342, 1.005], [0.326, 0.985], [0.30, 0.75], [0.235, 0.54], [0.10, 0.455], [0.002, 0.45]];

interface Bit { p: Vector3; v: Vector3; q: Quaternion; spin: Vector3; state: 'in' | 'air' | 'down'; age: number; size: Vector3 }

/** The cup of the champion, full of confetti. Shaken, it flies out, flutters down and lies where it falls. */
export class Trophy implements Toy {
  readonly group = new Group();
  readonly up = new Vector3(0, 1, 0);
  readonly loaded: Promise<void>;
  private readonly random = dice(48);
  private readonly bits: Bit[] = [];
  private readonly paper = new InstancedMesh(curl(), new MeshPhongMaterial({ side: DoubleSide, specular: '#ffffff', shininess: 40 }), MANY);
  readonly beside = this.paper;
  private fuel = 0;
  private cheers = 0;
  private quiet = 0;

  constructor() {
    this.paper.instanceMatrix.setUsage(DynamicDrawUsage);
    this.paper.frustumCulled = false;
    for (let i = 0; i < MANY; i++) {
      this.paper.setColorAt(i, new Color(COLOURS[i % COLOURS.length]));
      this.bits.push({ p: new Vector3(), v: new Vector3(), q: new Quaternion(), spin: new Vector3(), state: 'in', age: 0, size: [new Vector3(0.020, 0.085, 0.085), new Vector3(0.028, 0.055, 0.055), new Vector3(0.036, 0.038, 0.038)][i % 3] });
    }
    this.reset();
    this.loaded = typeof document === 'undefined' ? Promise.resolve() : this.load().catch(() => { /* not there without a connection */ });
  }

  private async load(): Promise<void> {
    const [around, stone] = await Promise.all([room(), photo('trophy')]), turned = (l: number[][], n: number) => new LatheGeometry(new SplineCurve(l.map(([r, y]) => new Vector2(r * BIG, FOOT + y * BIG))).getPoints(n), 96);
    const gold = (c: string, rough: number) => studio(new MeshStandardMaterial({ color: c, metalness: 1, roughness: rough, envMap: around, envMapIntensity: 3.4, side: DoubleSide }));
    const shine = gold('#ffbd38', 0.15);
    this.group.add(part(turned(OUTSIDE, 120), shine), part(turned(INSIDE, 60), gold('#e0962a', 0.34)));
    for (const s of [-1, 1]) {
      const arm = new CatmullRomCurve3([[0.318, 0.90], [0.43, 0.955], [0.545, 0.90], [0.56, 0.76], [0.47, 0.62], [0.345, 0.545], [0.235, 0.50]].map(([x, y]) => new Vector3(s * x * BIG, FOOT + y * BIG, 0)));
      this.group.add(part(new TubeGeometry(arm, 72, 0.027 * BIG, 14), shine));
    }
    this.badge(around);
    this.stand(stone, around);
  }

  /** On the front of the cup: a golden basketball in a ring. */
  private badge(around: Texture): void {
    const gold = new MeshStandardMaterial({ color: '#ffb52e', metalness: 1, roughness: 0.2, envMap: around, envMapIntensity: 4 });
    seams(gold);
    const ball = part(new SphereGeometry(0.15, 48, 32), gold), flat = new Group();
    ball.rotation.set(0.35, 0.5, 0.15);
    flat.add(ball); flat.position.set(0, FOOT + 0.735 * BIG, 0.318 * BIG); flat.scale.z = 0.42; flat.rotation.x = 0.08;
    this.group.add(flat);
  }

  /** What it stands on: two steps of the white marble of the summit, with a plate of gold. */
  private stand(stone: Texture, around: Texture): void {
    stone.wrapS = stone.wrapT = MirroredRepeatWrapping;
    const marble = new MeshPhysicalMaterial({ map: stone, color: new Color(1.45, 1.42, 1.34), roughness: 0.32, envMap: around, envMapIntensity: 0.5, clearcoat: 0.5, clearcoatRoughness: 0.15 });
    const step = (r: number, y: number, h: number) => { const b = 0.018, l = [[0.0001, y], [r - b, y], [r, y - b], [r, y - h + b], [r - b, y - h], [0.0001, y - h]].reverse().map(([a, c]) => new Vector2(a, c)); const g = new LatheGeometry(l, 96).toNonIndexed(); g.computeVertexNormals(); round(g); return part(g, marble); };
    this.group.add(step(0.44, FOOT, 0.17), step(STONE, FOOT - 0.17, 0.175));
    const plate = new CylinderGeometry(0.445, 0.445, 0.085, 48, 1, true, -0.42, 0.84);
    this.group.add(part(plate, studio(new MeshStandardMaterial({ color: '#ffc24a', metalness: 1, roughness: 0.25, envMap: around, envMapIntensity: 3.6 })), 0, FOOT - 0.085));
  }

  /** All the confetti back into the cup. */
  reset(): void {
    this.fuel = this.cheers = this.quiet = 0;
    for (const b of this.bits) this.fill(b);
    this.draw();
  }
  private fill(b: Bit): void {
    const r = this.random, a = r() * 2 * Math.PI, o = WIDE * 0.86 * Math.sqrt(r());
    b.state = 'in'; b.age = 0;
    // Heaped up in the middle.
    b.p.set(o * Math.cos(a), MOUTH - 0.10 + 0.10 * (1 - (o / WIDE) ** 2) + 0.035 * r(), o * Math.sin(a));
    b.q.setFromEuler(E.set(-Math.PI / 2 + (r() - 0.5) * 1.1, (r() - 0.5) * 1.1, r() * 6.3));
  }

  update(dt: number, down: Vector3, _spin: Vector3, shake: number): void {
    dt = Math.min(dt, 0.05);
    const r = this.random, { group } = this;
    this.quiet = Math.max(0, this.quiet - dt);
    // A hard shake throws out a handful at a time.
    if (shake > 0.18) {
      this.fuel = Math.min(40, this.fuel + dt * 260 * Math.min(1, shake));
      if (this.quiet === 0 && shake > 0.3) { this.cheers++; this.quiet = 4; }
    } else this.fuel = 0;
    for (const b of this.bits) {
      if (this.fuel < 1) break;
      if (b.state !== 'in' || r() < 0.5) continue;
      this.fuel--;
      b.state = 'air'; b.age = 0;
      b.p.applyQuaternion(group.quaternion).add(group.position);
      b.v.set((r() - 0.5) * 2.1, 1.9 + 2.0 * r(), (r() - 0.5) * 1.5).applyQuaternion(group.quaternion);
      b.spin.set((r() - 0.5) * 16, (r() - 0.5) * 12, (r() - 0.5) * 8);
    }
    for (const b of this.bits) {
      if (b.state === 'in') continue;
      b.age += dt;
      if (b.state === 'down') { if (b.age > 6) this.fill(b); continue; }
      // Paper: it falls slowly, and sways as it does.
      b.v.addScaledVector(down, 3.6 * dt).multiplyScalar(Math.exp(-dt * 1.7));
      b.p.addScaledVector(b.v, dt); b.p.x += Math.sin(b.age * 5 + b.spin.x) * 0.22 * dt; b.p.z += Math.cos(b.age * 4 + b.spin.y) * 0.16 * dt;
      b.q.multiply(Q.setFromEuler(E.set(b.spin.x * dt, b.spin.y * dt, b.spin.z * dt)));
      const o = Math.hypot(b.p.x, b.p.z), on = group.position.y + (o < 0.43 ? FOOT : o < STONE ? FOOT - 0.17 : FLOOR), inside = o < WIDE * 0.9;
      if (b.v.y < 0 && inside && b.p.y < group.position.y + MOUTH - 0.03 && b.p.y > group.position.y + MOUTH - 0.25) { this.fill(b); continue; }
      if (b.v.y < 0 && b.p.y < on + 0.008 && b.p.y > on - 0.15) { b.state = 'down'; b.age = -2 * r(); b.p.y = on + 0.006 + 0.006 * r(); b.q.setFromEuler(E.set(-Math.PI / 2 + (r() - 0.5) * 0.3, (r() - 0.5) * 0.3, r() * 6.3)); }
      else if (b.age > 7 || b.p.y < -4) this.fill(b);
    }
    this.draw();
  }

  private draw(): void {
    const { group } = this;
    this.bits.forEach((b, i) => {
      const k = b.state === 'down' ? Math.min(1, Math.max(0, (6 - b.age) / 0.6)) : 1;
      if (b.state === 'in') M.compose(P.copy(b.p).applyQuaternion(group.quaternion).add(group.position), Q.copy(group.quaternion).multiply(b.q), b.size);
      else M.compose(b.p, b.q, S.copy(b.size).multiplyScalar(Math.max(0.001, k)));
      this.paper.setMatrixAt(i, M);
    });
    this.paper.instanceMatrix.needsUpdate = true;
  }

  /** How many pieces are in the air. */
  get flying(): number { return this.bits.reduce((n, b) => n + (b.state === 'air' ? 1 : 0), 0); }
  /** Whether it has just been shaken hard: time for the brass. */
  cheer(): boolean { if (!this.cheers) return false; this.cheers--; return true; }
}

/** Two tall lamps, left and right of the eye, mirrored in the gold: without them an upright side shows nothing but the dark of the room. */
function studio(m: MeshStandardMaterial): MeshStandardMaterial {
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
      vec3 mirrored = reflect(-normalize(vViewPosition), normal); float round = atan(mirrored.x, mirrored.z), tall = smoothstep(-0.75, -0.1, mirrored.y) * smoothstep(1.0, 0.75, mirrored.y);
      float lamps = smoothstep(0.34, 0.20, abs(round + 1.05)) * 1.25 + smoothstep(0.55, 0.15, abs(round - 0.95)) * 0.55 + smoothstep(1.3, 0.2, abs(round + 0.2)) * 0.42;
      outgoingLight += diffuseColor.rgb * lamps * tall * 0.95;
      #include <opaque_fragment>`);
  };
  return m;
}
/** Cut from a roll, so it keeps a curl. */
function curl(): PlaneGeometry {
  const g = new PlaneGeometry(1, 1, 1, 6), p = g.attributes.position, bend = 1.5;
  for (let i = 0; i < p.count; i++) { const a = p.getY(i) * bend; p.setY(i, Math.sin(a) / bend); p.setZ(i, (1 - Math.cos(a)) / bend); }
  g.computeVertexNormals();
  return g;
}
/** The veins of the marble run on over its edges: it is painted from above, and from the side. */
function round(g: LatheGeometry | ReturnType<LatheGeometry['toNonIndexed']>): void {
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) if (Math.abs(n.getY(i)) > 0.6) uv.setXY(i, p.getX(i) * 0.62 + 0.5, p.getZ(i) * 0.62 + 0.5); else uv.setXY(i, uv.getX(i) * 3, p.getY(i) * 0.62);
}
const P = new Vector3(), S = new Vector3(), Q = new Quaternion(), E = new Euler(), M = new Matrix4();
