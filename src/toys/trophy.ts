import { Color, DoubleSide, DynamicDrawUsage, EquirectangularReflectionMapping, Euler, Group, InstancedMesh, LatheGeometry, Matrix4, Mesh, Vector2, MeshPhongMaterial, MeshPhysicalMaterial, MeshStandardMaterial, PlaneGeometry, Quaternion, Vector3, BufferAttribute } from 'three';
import { mirroring } from './mirror.ts';
import { dice, part, photo, shapes, type Toy } from './parts.ts';

/** What the file holds, in this order (tools/trophy.py). */
const PARTS = ['gold', 'satin', 'ball', 'black', 'groove'] as const;
/** Pieces of confetti, and the colours they come in. */
const MANY = 190, COLOURS = ['#ffc21f', '#ff2f86', '#fff6e8', '#16c7b5', '#8b46ff', '#ff6a1c'];
/** Where its mouth is and how wide. Below it are the two steps of the base, each with its top and how far it reaches, and the table. */
const MOUTH = 0.592, WIDE = 0.34, STEPS = [[-0.548, 0.41], [-0.785, 0.47]] as const, FLOOR = -0.845;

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
    this.group.add(...heap(this.random));
    this.reset();
    this.loaded = typeof document === 'undefined' ? Promise.resolve() : this.load().catch(() => { /* not there without a connection */ });
  }

  private async load(): Promise<void> {
    const [around, all] = await Promise.all([photo('studio'), shapes('trophy', PARTS.length)]);
    around.mapping = EquirectangularReflectionMapping;
    // The picture of the studio is sixteen times darker than the studio, so that its lamps fit in.
    const gold = (r: number, g: number, b: number, roughness: number) => new MeshStandardMaterial({ color: new Color(r, g, b), metalness: 1, roughness, envMap: around, envMapIntensity: 21, side: DoubleSide });
    const look: Record<(typeof PARTS)[number], MeshStandardMaterial> = {
      gold: mirroring(gold(1, 0.60, 0.16, 0.13)), satin: mirroring(gold(1, 0.56, 0.15, 0.36), 2), ball: mirroring(leather(gold(1, 0.40, 0.07, 0.34)), 1.95),
      black: mirroring(new MeshPhysicalMaterial({ color: new Color(0.006, 0.006, 0.008), roughness: 0.09, envMap: around, envMapIntensity: 16 })), groove: mirroring(gold(0.10, 0.035, 0.006, 0.5), 3),
    };
    PARTS.forEach((p, i) => {
      const g = all[i].geometry, uv = g.attributes.uv as BufferAttribute, shade = new Float32Array(uv.count * 3);
      // Where little light gets to, gold mirrors gold: it is darker, and redder.
      for (let k = 0; k < uv.count; k++) { const d = 0.45 + 0.55 * uv.getX(k); shade.set([d ** 0.75, d, d ** 1.35], k * 3); }
      g.setAttribute('color', new BufferAttribute(shade, 3));
      look[p].vertexColors = true;
      this.group.add(part(g, look[p]));
    });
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
    // On top of the heap.
    b.p.set(o * Math.cos(a), crown(o) + 0.010 + 0.016 * r(), o * Math.sin(a));
    b.q.setFromEuler(E.set(-Math.PI / 2 + (r() - 0.5) * 0.8, (r() - 0.5) * 0.8, r() * 6.3));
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
      const o = Math.hypot(b.p.x, b.p.z), on = group.position.y + (STEPS.find(([, reach]) => o < reach)?.[0] ?? FLOOR), inside = o < WIDE * 0.9;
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

/** How high the heap in the cup is, so far from its middle. At the side it meets the gold. */
const crown = (o: number) => MOUTH - 0.125 + 0.115 * (1 - (o / 0.332) ** 2);
/** The cup is full: a heap of paper up to its sides, which stays when the loose pieces on top of it fly out. */
function heap(r: () => number): [Mesh, InstancedMesh] {
  const many = 620, below = new Mesh(new LatheGeometry(Array.from({ length: 12 }, (_, i) => new Vector2(0.001 + 0.331 * i / 11, crown(0.332 * i / 11))), 40), new MeshPhongMaterial({ color: '#5a2358', side: DoubleSide, shininess: 5 }));
  const all = new InstancedMesh(curl(), new MeshPhongMaterial({ side: DoubleSide, specular: '#ffffff', shininess: 30 }), many), c = new Color();
  for (let i = 0; i < many; i++) {
    const o = 0.318 * Math.sqrt((i + 0.5) / many), a = i * 2.39996 + r() * 0.5, k = 0.9 + 0.5 * r(), lean = 0.55 * (1 - 0.6 * (o / 0.318) ** 4);
    M.compose(P.set(o * Math.cos(a), crown(o) + 0.004 + 0.010 * r(), o * Math.sin(a)), Q.setFromEuler(E.set(-Math.PI / 2 + (r() - 0.5) * lean, (r() - 0.5) * lean, r() * 6.3)), S.set(i % 3 ? 0.034 * k : 0.022 * k, i % 3 ? 0.046 * k : 0.075 * k, 0.05));
    all.setMatrixAt(i, M);
    // What lies deeper is darker.
    all.setColorAt(i, c.set(COLOURS[Math.floor(r() * COLOURS.length)]).multiplyScalar(0.62 + 0.38 * r()));
  }
  all.receiveShadow = true;
  return [below, all];
}
/** The seams of a basketball and its pebbled skin, in gold. */
function leather(m: MeshStandardMaterial): MeshStandardMaterial {
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBall;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBall = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vBall;
const mat3 LIES = mat3(0.7645, -0.5458, 0.3429, -0.0179, 0.5138, 0.8577, -0.6443, -0.6619, 0.3830);
float seamed(vec3 q) { return min(min(abs(q.x), abs(q.y)), abs(abs(q.x) - sqrt(0.30 + 0.22 * q.y * q.y))); }
float skin(vec3 p) {
  float seam = seamed(normalize(p)); vec3 a = abs(p); p *= 24.0; vec2 q = a.x > a.y && a.x > a.z ? p.yz : a.y > a.z ? p.xz : p.xy; q.x += 0.5 * mod(floor(q.y), 2.0);
  return 0.0005 * smoothstep(0.50, 0.08, length(fract(q) - 0.5)) * smoothstep(0.05, 0.07, seam) - 0.005 * smoothstep(0.055, 0.020, seam);
}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      vec3 q = LIES * normalize(vBall); float line = smoothstep(0.046, 0.030, seamed(q)), h = skin(q), hx = skin(q + dFdx(q)) - h, hy = skin(q + dFdy(q)) - h;
      vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1);
      normal = normalize(abs(det) * normal - sign(det) * (hx * r1 + hy * r2));
      diffuseColor.rgb *= 1.0 - 0.93 * line;`);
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
const P = new Vector3(), S = new Vector3(), Q = new Quaternion(), E = new Euler(), M = new Matrix4();
