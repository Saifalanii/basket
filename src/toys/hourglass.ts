import {
  CylinderGeometry, DynamicDrawUsage, FrontSide, BackSide, Group, IcosahedronGeometry, InstancedMesh, LatheGeometry, Matrix4, Mesh, MeshStandardMaterial, Quaternion, ShaderMaterial, TorusGeometry, Vector2, Vector3,
} from 'three';
import { dice, fuse, glass, matte, part, wood, type Toy } from './parts.ts';

/** It stands along y, with its neck in the middle. */
const NECK = 0.036, WIDE = 0.47, END = 0.95, CURVE = 0.2, OPEN = 0.66;
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Inside radius at a height; the shader has the same. */
export function bulb(y: number): number {
  const h = Math.abs(y);
  if (h > END) return 0;
  const body = NECK + (WIDE - NECK) * smooth(0, OPEN, h), e = h - END + CURVE;
  return e > 0 ? body - CURVE + Math.sqrt(Math.max(0, CURVE * CURVE - e * e)) : body;
}
const f = (x: number) => x.toFixed(4);
const BULB = /* glsl */ `
float bulb(float y) {
  float h = abs(y), body = mix(${f(NECK)}, ${f(WIDE)}, smoothstep(0.0, ${f(OPEN)}, h)), e = h - ${f(END - CURVE)};
  return e > 0.0 ? body - ${f(CURVE)} + sqrt(max(0.0, ${f(CURVE * CURVE)} - e * e)) : body;
}`;
/** How much of one bulb all the sand takes, and the seconds it runs. */
const SAND = 0.6;
export const MINUTE = 60;
/** Sand lies still on a slope up to this steep (rad), and heaps up to nearly that. */
const REPOSE = 0.58, HEAP = 0.52;
const POINTS = 1200, GRAINS = 220, SOFT = 0.0012;

/** The sand in one bulb: everything below a surface that leans along `n` and is a heap, or a pit, about `c`. */
interface Heap { share: number; n: Vector3; slope: number; c: Vector3; high: number; side: 1 | -1 }

/** An hourglass that runs for one minute, whichever end is up. */
export class Hourglass implements Toy {
  readonly group = new Group();
  private readonly end = new Vector3(0, 1, 0);
  readonly heaps: [Heap, Heap];
  private readonly points: Vector3[] = [];
  private readonly values = new Float32Array(POINTS);
  private readonly sand: ShaderMaterial;
  private readonly stream: Mesh;
  private readonly grains: InstancedMesh;
  private readonly loose = Array.from({ length: GRAINS }, () => ({ p: new Vector3(), v: new Vector3(), life: 0, size: 1 }));
  private next = 0;
  private readonly random = dice(31);
  private ran = 0;
  /** Whether sand is falling through the neck, and how fast the rest of it slides (0 to 1). */
  runs = false;
  slides = 0;

  constructor() {
    const r = this.random;
    while (this.points.length < POINTS) {
      const p = new Vector3((r() * 2 - 1) * WIDE, r() * END, (r() * 2 - 1) * WIDE);
      if (Math.hypot(p.x, p.z) < bulb(p.y)) this.points.push(p);
    }
    const heap = (share: number, side: 1 | -1): Heap => ({ share, n: new Vector3(0, 1, 0), slope: side < 0 ? HEAP : -HEAP, c: new Vector3(), high: 0, side });
    this.heaps = [heap(SAND * 0.62, 1), heap(SAND * 0.38, -1)]; // on the shelf it is running already

    const ys = Array.from({ length: 121 }, (_, i) => END * (i / 60 - 1));
    const inner = new LatheGeometry(ys.map((y) => new Vector2(Math.max(0.0001, bulb(y) - 0.003), y)), 72);
    const wall = ys.map((y) => new Vector2(bulb(y) + 0.03, y * 1.02));
    const v = () => ({ value: [new Vector3(), new Vector3()] });
    this.sand = new ShaderMaterial({
      uniforms: { uEye: { value: new Vector3() }, uSun: { value: new Vector3() }, uSky: { value: new Vector3() }, uN: v(), uC: v(), uHigh: { value: [0, 0] }, uSlope: { value: [0, 0] } },
      vertexShader: 'varying vec3 vL, vG; void main(){ vL = position; vG = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
varying vec3 vL, vG; uniform vec3 uEye, uSun, uSky, uN[2], uC[2]; uniform float uHigh[2], uSlope[2]; uniform mat4 modelViewMatrix, projectionMatrix; ${BULB}
float hash(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float over(vec3 p, out vec3 n) {
  int i = p.y > 0.0 ? 0 : 1;
  vec3 d = p - uC[i]; d -= uN[i] * dot(d, uN[i]);
  float r = sqrt(dot(d, d) + ${SOFT});
  n = uN[i] + d * (uSlope[i] / r);
  return dot(p, uN[i]) + uSlope[i] * r - uHigh[i];
}
void main() {
  vec3 dir = normalize(vL - uEye), p = vL, n; float t = 0.0; bool hit = false;
  for (int i = 0; i < 56; i++) {
    p = vL + dir * t;
    if (t > 0.02 && (abs(p.y) > ${f(END)} || length(p.xz) > bulb(p.y))) break;
    float d = over(p, n);
    if (d < 0.0008) { hit = true; break; }
    t += max(d * 0.8, 0.004);
  }
  if (!hit) discard;
  bool pressed = t < 0.004;
  n = normalize(pressed ? vG : n);
  // Every grain catches the light its own way.
  vec3 cell = floor(p * 170.0); float g = hash(cell), g2 = hash(cell + 7.0);
  n = normalize(n + (vec3(g, g2, hash(cell + 19.0)) - 0.5) * 0.75);
  float sun = max(0.0, dot(n, uSun)), sky = 0.5 + 0.5 * dot(n, uSky);
  vec3 col = mix(vec3(0.80, 0.40, 0.075), vec3(1.0, 0.72, 0.27), g * 0.75 + 0.12);
  if (g2 > 0.94) col = mix(col, vec3(0.38, 0.16, 0.04), 0.6);
  col *= 0.34 + 0.22 * sky + 0.62 * sun * (pressed ? 0.75 : 1.0);
  col += vec3(1.0, 0.9, 0.7) * step(0.985, g) * sun * 0.5;
  gl_FragColor = vec4(col, 1.0);
  vec4 c = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_FragDepth = c.z / c.w * 0.5 + 0.5;
  #include <colorspace_fragment>
}`,
    });
    const sand = new Mesh(inner, this.sand);
    sand.onBeforeRender = (_r, _s, camera) => {
      const u = this.sand.uniforms, back = Q.copy(this.group.quaternion).invert();
      u.uEye.value.copy(camera.position).sub(this.group.position).applyQuaternion(back);
      u.uSun.value.set(-2.4, 4.2, 3.6).normalize().applyQuaternion(back);
      u.uSky.value.set(0, 1, 0).applyQuaternion(back);
    };
    const gold = matte('#f0a93c', 1);
    this.stream = new Mesh(new CylinderGeometry(0.0125, 0.016, 1, 10).translate(0, 0.5, 0), gold);
    this.stream.frustumCulled = false;
    this.grains = new InstancedMesh(new IcosahedronGeometry(0.0072, 0), matte('#f6b94e', 1), GRAINS);
    this.grains.instanceMatrix.setUsage(DynamicDrawUsage);
    this.grains.frustumCulled = false;

    // Two turned ends and three turned posts, with brass where the glass is held.
    const still = new Group(), dark = new MeshStandardMaterial({ map: wood('#8a4a24', '#34160a', 5), roughness: 0.45 }), brass = new MeshStandardMaterial({ color: '#e6b04a', roughness: 0.3, metalness: 0.75, envMapIntensity: 3 });
    for (const s of [1, -1]) {
      const at = [[0, 0.99], [0.42, 0.99], [0.45, 0.965], [0.63, 0.965], [0.665, 0.985], [0.67, 1.03], [0.65, 1.05], [0.68, 1.075], [0.68, 1.12], [0.655, 1.14], [0, 1.14]].map(([x, y]) => new Vector2(x, s * y));
      still.add(part(new LatheGeometry(s > 0 ? at : at.reverse(), 72), dark));
      still.add(part(new TorusGeometry(0.4, 0.028, 12, 60).rotateX(Math.PI / 2), brass, 0, s * 0.955));
      for (let i = 0; i < 3; i++) { const a = Math.PI / 6 + (i * 2 * Math.PI) / 3; still.add(part(new CylinderGeometry(0.05, 0.05, 0.022, 24), brass, Math.cos(a) * 0.572, s * 0.955, Math.sin(a) * 0.572)); }
    }
    const turned = Array.from({ length: 61 }, (_, i) => { const y = i / 30 - 1, h = Math.abs(y); return new Vector2(0.025 + 0.012 * Math.exp(-(((h - 0.45) / 0.22) ** 2)) + 0.02 * Math.exp(-(((h - 0.86) / 0.035) ** 2)) + 0.022 * Math.exp(-((h / 0.045) ** 2)) + 0.013 * Math.exp(-(((h - 0.1) / 0.02) ** 2)), y * 0.97); });
    for (let i = 0; i < 3; i++) { const a = Math.PI / 6 + (i * 2 * Math.PI) / 3; still.add(part(new LatheGeometry(turned, 20), dark, Math.cos(a) * 0.572, 0, Math.sin(a) * 0.572)); }
    still.add(part(new TorusGeometry(NECK + 0.036, 0.014, 12, 40).rotateX(Math.PI / 2), brass));

    const shell = new LatheGeometry(wall, 72), back = new Mesh(shell, glass('#dfe9ff', BackSide, 0.45)), front = new Mesh(shell, glass('#f2f6ff', FrontSide));
    back.renderOrder = 1; front.renderOrder = 5;
    this.group.add(fuse(still), sand, this.stream, this.grains, back, front);
    this.level();
  }

  /** It stands on whichever end is lower. */
  get up(): Vector3 { return this.end.set(0, Y.set(0, 1, 0).applyQuaternion(this.group.quaternion).y < 0 ? -1 : 1, 0); }

  /** The share that has run into the lower bulb, 0 to 1. */
  get past(): number { return this.heaps[this.up.y > 0 ? 1 : 0].share / SAND; }

  /** How far a point of a bulb is above its sand. */
  private over(h: Heap, p: Vector3): number {
    A.subVectors(p, h.c); A.addScaledVector(h.n, -A.dot(h.n));
    return p.dot(h.n) + h.slope * Math.sqrt(A.lengthSq() + SOFT) - h.high;
  }

  /** Finds how high the sand stands, so that it is always the same amount. */
  private level(): void {
    for (const h of this.heaps) {
      if (h.share < 1e-4) { h.high = -9; continue; }
      const { values } = this, { n, c, slope, side } = h;
      for (let i = 0; i < POINTS; i++) {
        const q = this.points[i], y = q.y * side, x = q.x - c.x, w = y - c.y, z = q.z - c.z, k = x * n.x + w * n.y + z * n.z;
        values[i] = q.x * n.x + y * n.y + q.z * n.z + slope * Math.sqrt(Math.max(0, x * x + w * w + z * z - k * k) + SOFT);
      }
      values.sort();
      const at = Math.min(POINTS - 1.001, h.share * POINTS), i = Math.floor(at);
      h.high = values[i] + (values[i + 1] - values[i]) * (at - i);
    }
  }

  update(dt: number, down: Vector3, _spin: Vector3, shake: number): void {
    Q.copy(this.group.quaternion).invert();
    const g = G.copy(down).applyQuaternion(Q), up = UP.copy(g).multiplyScalar(-1 / Math.max(0.05, g.length()));
    let sliding = 0;
    for (const h of this.heaps) {
      // Sand keeps its slope until that is too steep, and then slides until it no longer is.
      const off = Math.acos(Math.max(-1, Math.min(1, h.n.dot(up)))), hold = Math.max(0, REPOSE - 0.45 * Math.abs(h.slope)) * Math.exp(-shake * 9);
      const go = Math.max(0, off - hold) * (1 - Math.exp(-dt * 8));
      if (go > 1e-5) {
        const axis = A.crossVectors(h.n, up);
        if (axis.lengthSq() < 1e-6) axis.set(1, 0, 0).addScaledVector(h.n, -h.n.x);
        h.n.applyAxisAngle(axis.normalize(), go).normalize();
        h.slope *= Math.exp(-go * 2.2);
      }
      h.slope *= Math.exp(-dt * shake * 9);
      if (h.share > 0.01) sliding = Math.max(sliding, (go / dt) * Math.min(1, h.share * 5));
    }
    this.slides += (Math.min(1, sliding / 4) - this.slides) * (1 - Math.exp(-dt * 12));

    const from = this.heaps[up.y > 0 ? 0 : 1], to = this.heaps[up.y > 0 ? 1 : 0];
    this.runs = Math.abs(up.y) > 0.4 && from.share > 0 && this.over(from, P.set(0, from.side * 0.02, 0)) < 0.05;
    this.ran = this.runs ? this.ran + dt : 0;
    let long = 0;
    if (this.runs) {
      const pass = Math.min(from.share, (SAND / MINUTE) * dt);
      from.share -= pass; to.share += pass;
      if (from.share < 1e-6) { to.share += from.share; from.share = 0; }
      // A pit above, and a heap wherever the stream comes down.
      const k = 1 - Math.exp(-dt * 0.45);
      from.slope += (-HEAP - from.slope) * k; from.c.lerp(P.set(0, 0, 0), k);
      long = this.fall(to, up);
      to.slope += (HEAP - to.slope) * k * 1.6; to.c.lerp(P.copy(up).multiplyScalar(-long), Math.min(1, k * 4));
    }
    this.level();
    this.pour(dt, up, long, sliding);

    const u = this.sand.uniforms;
    this.heaps.forEach((h, i) => { u.uN.value[i].copy(h.n); u.uC.value[i].copy(h.c); u.uHigh.value[i] = h.high; u.uSlope.value[i] = h.slope; });
  }

  /** How far the stream falls before it meets sand or glass. */
  private fall(to: Heap, up: Vector3): number {
    let t = 0.03;
    for (; t < 1.2; t += 0.012) {
      P.copy(up).multiplyScalar(-t);
      if (Math.abs(P.y) > END - 0.005 || Math.hypot(P.x, P.z) > bulb(P.y) - 0.012 || this.over(to, P) < 0) break;
    }
    return t;
  }

  private pour(dt: number, up: Vector3, long: number, sliding: number): void {
    const { stream, random } = this, reach = Math.min(long, 4 * this.ran * this.ran + 0.02);
    stream.visible = this.runs;
    if (this.runs) {
      stream.quaternion.setFromUnitVectors(Y.set(0, 1, 0), P.copy(up).negate());
      const w = 0.92 + 0.16 * random();
      stream.scale.set(w, reach, w);
    }
    const throwOne = (p: Vector3, spread: number, lift: number) => {
      const d = this.loose[this.next++ % GRAINS];
      d.p.copy(p); d.life = 0.9; d.size = 0.6 + random() * 0.8;
      d.v.set(random() - 0.5, random() - 0.5, random() - 0.5).multiplyScalar(spread).addScaledVector(up, lift);
    };
    if (this.runs) {
      for (let i = 0; i < 2; i++) if (random() < dt * 60) throwOne(P.set((random() - 0.5) * 0.03, 0, (random() - 0.5) * 0.03).addScaledVector(up, -random() * reach), 0.06, -1.2);
      if (reach >= long) for (let i = 0; i < 2; i++) if (random() < dt * 50) throwOne(P.copy(up).multiplyScalar(-long + 0.015), 0.8, 0.35 + random() * 0.5);
    }
    // Loose grains run ahead of sand that slides.
    if (sliding > 0.6) for (const h of this.heaps) for (let i = 0; i < Math.min(6, sliding * 2 * h.share * 3); i++) {
      const q = this.points[Math.floor(random() * POINTS)];
      P.set(q.x, q.y * h.side, q.z);
      P.addScaledVector(h.n, 0.012 - this.over(h, P));
      if (Math.abs(P.y) < END && P.y * h.side > 0 && Math.hypot(P.x, P.z) < bulb(P.y) - 0.01) throwOne(B.copy(P), 0.7, 0.1);
    }
    this.loose.forEach((d, i) => {
      if (d.life > 0) {
        d.life -= dt;
        d.v.addScaledVector(up, -6 * dt);
        d.p.addScaledVector(d.v, dt);
        const r = bulb(d.p.y) - 0.008, out = Math.hypot(d.p.x, d.p.z);
        if (Math.abs(d.p.y) > END || r <= 0) d.life = 0;
        else if (out > r) { d.p.x *= r / out; d.p.z *= r / out; d.v.multiplyScalar(0.6); }
        if (this.over(d.p.y > 0 ? this.heaps[0] : this.heaps[1], d.p) < 0) d.life = 0;
      }
      const s = d.life > 0 ? d.size : 0;
      this.grains.setMatrixAt(i, M.makeScale(s, s, s).setPosition(d.p));
    });
    this.grains.instanceMatrix.needsUpdate = true;
  }
}
const Y = new Vector3(0, 1, 0), A = new Vector3(), B = new Vector3(), P = new Vector3(), UP = new Vector3(), G = new Vector3(), Q = new Quaternion(), M = new Matrix4();
