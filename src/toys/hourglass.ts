import {
  Color, CylinderGeometry, DynamicDrawUsage, FrontSide, BackSide, Group, IcosahedronGeometry, InstancedMesh, LatheGeometry, Matrix4, Mesh, Quaternion, ShaderMaterial, Vector2, Vector3,
} from 'three';
import { crystal, dice, matte, type Toy } from './parts.ts';

/** It stands along y, with its neck in the middle. */
const NECK = 0.036, WIDE = 0.47, END = 0.95, CURVE = 0.2, OPEN = 0.66, WALL = 0.036, SLAB = 0.1;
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
/** Round grains, packed close. Which one is at `p`: its colour, the way its skin faces, and how deep it is there. */
const GRAIN = /* glsl */ `
uniform float uPixel;
vec4 dice(vec3 p) { vec4 q = fract(p.xyzx * vec4(0.1031, 0.1030, 0.0973, 0.1099)); q += dot(q, q.wzxy + 33.33); return fract((q.xxyz + q.yzzw) * q.zywx); }
vec3 grain(vec3 p, out vec3 lean, out float glint) {
  vec3 base = floor(p - 0.5), best = vec3(0.0); float near = 9.0; vec4 kind = vec4(0.5);
  for (int i = 0; i < 8; i++) {
    vec3 c = base + vec3(float(i & 1), float((i >> 1) & 1), float((i >> 2) & 1)); vec4 h = dice(c);
    vec3 d = p - c - 0.5 - (h.xyz - 0.5) * 0.7; float r = dot(d, d) * (0.8 + 0.5 * h.w);
    if (r < near) { near = r; best = d; kind = h; }
  }
  lean = best * 1.7;
  // Clear and honey-coloured quartz for the most part, with some rust and a few dark ones among it.
  vec3 c = mix(vec3(0.82, 0.43, 0.10), vec3(1.0, 0.72, 0.29), kind.x);
  c = kind.y > 0.92 ? vec3(1.0, 0.88, 0.62) : kind.y < 0.08 ? vec3(0.56, 0.23, 0.06) : kind.y < 0.095 ? vec3(0.20, 0.10, 0.05) : c;
  glint = step(0.965, kind.z);
  return c * (1.0 - 0.42 * smoothstep(0.10, 0.62, near)); // dark between them
}
const vec3 MEAN = vec3(0.80, 0.50, 0.17);`;
const GRAINY = 310;
/** How much of one bulb all the sand takes, and the seconds it runs. */
const SAND = 0.6;
export const MINUTE = 60;
/** Sand lies still on a slope up to this steep (rad), and heaps up to nearly that. */
const REPOSE = 0.58, HEAP = 0.52;
/** The stream: how thick it is after some way, in how many pieces its path is, and how many rows close its top. */
const STEPS = 24, CAP = 8;
const thin = (s: number) => { const k = smooth(0, 0.085, s) ** 0.6; return (NECK - 0.0035) * (1 - k) + 0.0105 * k + 0.007 * smooth(0.15, 0.9, s); };
const POINTS = 1200, GRAINS = 420, SOFT = 0.0012;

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
  /** Across one pixel, at a distance of 1. */
  private readonly pixel = { value: 0.001 };
  private readonly stream: Mesh<CylinderGeometry, ShaderMaterial>;
  /** Where it runs, from the neck to the sand below, in steps of the same length. */
  readonly path = Array.from({ length: STEPS + 1 }, () => new Vector3());
  private readonly trail: Vector3[] = Array.from({ length: 240 }, () => new Vector3());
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
    const side = ys.map((y) => new Vector2(Math.max(0.0001, bulb(y) - 0.003), y)), inner = new LatheGeometry(side, 72);
    // For the sand the flat ends are closed too: what lies on them is seen from below when the glass leans.
    const closed = new LatheGeometry([new Vector2(0.0001, -END), ...side, new Vector2(0.0001, END)], 72);
    const v = () => ({ value: [new Vector3(), new Vector3()] });
    this.sand = new ShaderMaterial({
      uniforms: { uEye: { value: new Vector3() }, uSun: { value: new Vector3() }, uSky: { value: new Vector3() }, uPixel: this.pixel, uN: v(), uC: v(), uHigh: { value: [0, 0] }, uSlope: { value: [0, 0] } },
      vertexShader: 'varying vec3 vL, vG; void main(){ vL = position; vG = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
varying vec3 vL, vG; uniform vec3 uEye, uSun, uSky, uN[2], uC[2]; uniform float uHigh[2], uSlope[2]; uniform mat4 modelViewMatrix, projectionMatrix; ${BULB} ${GRAIN}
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
  // Too small to be seen one by one, they are only their mean colour.
  float far = clamp(uPixel * length(p - uEye) * ${f(GRAINY)} * 1.1 - 0.25, 0.0, 0.6), glint; vec3 lean;
  vec3 col = mix(grain(p * ${f(GRAINY)}, lean, glint), MEAN, far);
  n = normalize(n + lean * 0.7 * (1.0 - far));
  float sun = max(0.0, dot(n, uSun)), sky = 0.5 + 0.5 * dot(n, uSky);
  col *= 0.32 + 0.30 * sky + 0.80 * sun * (pressed ? 0.7 : 1.0);
  // The sand lies in its own shade along the glass, and brightest where it is open to the light.
  col *= pressed ? 0.86 : 0.80 + 0.20 * smoothstep(0.0, 0.05, bulb(p.y) - length(p.xz));
  col += vec3(1.0, 0.93, 0.78) * glint * pow(sun, 3.0) * 0.8 * (1.0 - far);
  gl_FragColor = vec4(col, 1.0);
  vec4 c = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_FragDepth = c.z / c.w * 0.5 + 0.5;
  #include <colorspace_fragment>
}`,
    });
    const sand = new Mesh(closed, this.sand);
    sand.onBeforeRender = (renderer, _s, camera) => {
      this.pixel.value = 2 / (camera.projectionMatrix.elements[5] * renderer.getDrawingBufferSize(SIZE).y);
      const u = this.sand.uniforms, back = Q.copy(this.group.quaternion).invert();
      u.uEye.value.copy(camera.position).sub(this.group.position).applyQuaternion(back);
      u.uSun.value.set(-2.4, 4.2, 3.6).normalize().applyQuaternion(back);
      u.uSky.value.set(0, 1, 0).applyQuaternion(back);
    };
    // It fills the neck, draws together as it falls faster, and frays towards its end.
    this.stream = new Mesh(new CylinderGeometry(1, 1, 1, 20, STEPS + CAP, true).translate(0, 0.5, 0), new ShaderMaterial({
      uniforms: { uLong: { value: 1 }, uAll: { value: 1 }, uPath: { value: this.path }, uTime: { value: 0 }, uPixel: this.pixel },
      vertexShader: /* glsl */ `
uniform float uLong, uAll; uniform vec3 uPath[${STEPS + 1}]; varying vec3 vN, vE; varying vec2 vA;
void main() {
  // The first rows are a round top that plugs the neck, so there is no way to look into it from any side.
  float row = position.y * ${f(STEPS + CAP)}, turn = min(1.0, row / ${f(CAP)}) * 1.5707963, s = max(0.0, row - ${f(CAP)}) / ${f(STEPS)} * uLong;
  float r = (mix(${f(NECK - 0.0035)}, 0.0105, pow(smoothstep(0.0, 0.085, s), 0.6)) + 0.007 * smoothstep(0.15, 0.9, s)) * sin(turn);
  float at = min(s / uAll, 0.9999) * ${f(STEPS)}; int i = int(at);
  vec3 way = normalize(uPath[i + 1] - uPath[i]), side = normalize(cross(way, vec3(0.0, 0.0, 1.0))), front = cross(side, way);
  vec3 p = mix(uPath[i], uPath[i + 1], fract(at)) - way * cos(turn) * ${f(NECK - 0.0035)};
  s -= cos(turn) * ${f(NECK - 0.0035)};
  vA = vec2(atan(position.x, position.z), s);
  vec4 e = modelViewMatrix * vec4(p + (side * position.x + front * position.z) * r, 1.0);
  vN = normalMatrix * ((side * position.x + front * position.z) * sin(turn) - way * cos(turn)); vE = -e.xyz;
  gl_Position = projectionMatrix * e;
}`,
      fragmentShader: /* glsl */ `
uniform float uTime, uLong; varying vec3 vN, vE; varying vec2 vA; ${GRAIN}
void main() {
  vec3 n = normalize(vN), lean; float glint, face = max(0.0, dot(n, normalize(vE)));
  // Grains stretched a little by their speed, on two layers that do not fall alike.
  float s = vA.y, fast = smoothstep(0.0, 0.12, s);
  vec3 at = vec3(vec2(sin(vA.x), cos(vA.x)) * 3.4, (s - uTime * 0.9) * ${f(GRAINY)} * mix(0.95, 0.6, fast)).xzy;
  vec3 col = grain(at + 40.0, lean, glint);
  float loose = mix(dice(floor(at * 2.3 + 90.0)).x, dice(floor(at * vec3(1.1, 0.5, 1.1) + 60.0)).y, 0.35);
  if (s > 0.02 && loose > smoothstep(0.0, mix(0.10, 0.75, fast), face) * (1.0 - 0.22 * fast * smoothstep(0.3, 1.0, s / max(0.2, uLong)))) discard;
  float sun = max(0.0, dot(normalize(n + lean * 0.6), normalize(vec3(-2.4, 4.2, 3.6))));
  gl_FragColor = vec4(mix(col, MEAN, 0.25) * (0.52 + 0.75 * sun) * mix(0.70, 1.0, fast), 1.0);
  #include <colorspace_fragment>
}` }));
    this.stream.frustumCulled = false;
    this.grains = new InstancedMesh(new IcosahedronGeometry(0.0032, 1), matte('#ffffff', 0.9), GRAINS);
    const tones = ['#f3cf8e', '#e2ab58', '#fbe6bd', '#c98a3f', '#eebf74', '#a8622c'].map((c) => new Color(c));
    for (let i = 0; i < GRAINS; i++) this.grains.setColorAt(i, tones[i % tones.length]);
    this.grains.instanceMatrix.setUsage(DynamicDrawUsage);
    this.grains.frustumCulled = false;

    // Nothing but glass: thin at the neck, and a thick flat foot at either end, clear enough to show the sand from below.
    const lathe = (at: number[][]) => new LatheGeometry(at.map(([x, y]) => new Vector2(x, y)), 96);
    const half = [...ys.filter((y) => y >= 0 && y < END - CURVE).map((y) => [bulb(y) + WALL, y]), ...Array.from({ length: 15 }, (_, i) => {
      const a = (i / 14) * (Math.PI / 2), k = 0.1;
      return [WIDE + WALL - k + k * Math.cos(a), END + SLAB - k + k * Math.sin(a)];
    }), [0.2, END + SLAB], [0, END + SLAB]];
    const outer = lathe([...half.slice(1).reverse().map(([x, y]) => [x, -y]), ...half]);
    const walls = [new Mesh(outer, crystal(BackSide, 0.5)), new Mesh(inner, crystal(BackSide, 0.35)), new Mesh(inner, crystal(FrontSide, 0.45)), new Mesh(outer, crystal(FrontSide, 1, true))];
    walls.forEach((w, i) => { w.renderOrder = i < 2 ? 1 + i : 3 + i; });
    this.group.add(sand, this.stream, this.grains, ...walls);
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
      const foot = this.path[STEPS];
      to.slope += (HEAP - to.slope) * k * 1.6; to.c.lerp(foot, Math.min(1, k * 4));
    }
    this.level();
    this.pour(dt, up, long, sliding);

    const u = this.sand.uniforms;
    this.heaps.forEach((h, i) => { u.uN.value[i].copy(h.n); u.uC.value[i].copy(h.c); u.uHigh.value[i] = h.high; u.uSlope.value[i] = h.slope; });
  }

  /** Lets the stream fall until it meets sand, and gives how long it is. Where the glass is in its way it slides down that. */
  private fall(to: Heap, up: Vector3): number {
    const { trail, path } = this, step = 0.008; let n = 0, long = 0;
    trail[0].set(0, 0, 0); FLOW.copy(up).multiplyScalar(-0.5);
    while (n < trail.length - 1) {
      const from = trail[n], p = trail[n + 1];
      FLOW.addScaledVector(up, -6 * step); p.copy(from).addScaledVector(FLOW, step);
      const out = Math.hypot(p.x, p.z), room = Math.max(0, bulb(p.y) - thin(long) - 0.003);
      if (out > room) { p.x *= room / out; p.z *= room / out; FLOW.subVectors(p, from).divideScalar(step); }
      n++; long += p.distanceTo(from);
      if (Math.abs(p.y) > END - 0.012 || (long > 0.03 && this.over(to, p) < 0)) break;
    }
    // The same way again in even steps.
    for (let i = 0, k = 0, gone = 0; i <= STEPS; i++) {
      const want = (long * i) / STEPS; let piece = trail[k].distanceTo(trail[k + 1]);
      while (gone + piece < want && k < n - 1) { gone += piece; k++; piece = trail[k].distanceTo(trail[k + 1]); }
      path[i].lerpVectors(trail[k], trail[k + 1], piece > 0 ? Math.min(1, (want - gone) / piece) : 0);
    }
    return long;
  }
  /** The point of the stream after a part of its way. */
  private along(part: number): Vector3 { const at = Math.min(0.9999, Math.max(0, part)) * STEPS, i = Math.floor(at); return P.lerpVectors(this.path[i], this.path[i + 1], at - i); }

  private pour(dt: number, up: Vector3, long: number, sliding: number): void {
    const { stream, random } = this, reach = Math.min(long, 4 * this.ran * this.ran + 0.02);
    stream.visible = this.runs;
    if (this.runs) {
      const u = stream.material.uniforms;
      u.uLong.value = reach; u.uAll.value = long; u.uTime.value = this.ran % 60;
    }
    const throwOne = (p: Vector3, spread: number, lift: number) => {
      const d = this.loose[this.next++ % GRAINS];
      d.p.copy(p); d.life = 0.9; d.size = 0.6 + random() * 0.8;
      d.v.set(random() - 0.5, random() - 0.5, random() - 0.5).multiplyScalar(spread).addScaledVector(up, lift);
    };
    if (this.runs) {
      for (let i = 0; i < 3; i++) if (random() < dt * 60) throwOne(this.along((random() * reach) / long).add(B.set((random() - 0.5) * 0.034, 0, (random() - 0.5) * 0.034)), 0.06, -1.2);
      if (reach >= long) for (let i = 0; i < 5; i++) if (random() < dt * 55) throwOne(this.along(1).addScaledVector(up, 0.012).add(B.set((random() - 0.5) * 0.03, 0, (random() - 0.5) * 0.03)), 0.75, 0.2 + random() ** 3 * 0.8);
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
const Y = new Vector3(0, 1, 0), A = new Vector3(), B = new Vector3(), P = new Vector3(), FLOW = new Vector3(), UP = new Vector3(), G = new Vector3(), Q = new Quaternion(), M = new Matrix4(), SIZE = new Vector2();
