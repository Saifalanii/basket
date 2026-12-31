import { BufferAttribute, BufferGeometry, CapsuleGeometry, ConeGeometry, DoubleSide, DynamicDrawUsage, Group, InstancedMesh, LatheGeometry, Mesh, MeshStandardMaterial, Object3D, Points, Quaternion, ShaderMaterial, SphereGeometry, Vector2, Vector3 } from 'three';
import { noise } from '../render/beach.ts';
import { dice, fuse, matte, part, type Toy } from './parts.ts';

const SPINES = 230, AIR = 46, FOOT = -1.02;
const smooth = (a: number, b: number, x: number): number => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Along the fish from its mouth (0) to its tail (1): how thick it is while it is calm. */
const LINE: [at: number, thick: number][] = [[0, 0.02], [0.03, 0.12], [0.10, 0.22], [0.22, 0.315], [0.36, 0.35], [0.52, 0.32], [0.68, 0.235], [0.82, 0.145], [0.93, 0.085], [1, 0.02]];
const thick = (t: number): number => { let i = 1; while (i < LINE.length - 1 && LINE[i][0] < t) i++; const [a, x] = LINE[i - 1], [b, y] = LINE[i]; return x + (y - x) * smooth(a, b, t) ; };
/** A point of its skin, for a direction out of its middle: calm, and blown up. `z` is ahead. */
function skin(d: Vector3, puff: number, out: Vector3): Vector3 {
  const t = Math.acos(Math.max(-1, Math.min(1, d.z))) / Math.PI, round = Math.hypot(d.x, d.y) || 1, k = thick(t), up = d.y / round, side = d.x / round;
  const calm = CALM.set(side * k * 0.98, up * k * (up < 0 ? 0.92 : 1.02), 0.62 - 1.24 * t);
  // Its belly takes in the most; mouth and tail stay as they were, at either end.
  const nose = Math.max(0, d.z - 0.93) / 0.07, tail = Math.max(0, -d.z - 0.93) / 0.07;
  const big = BIG.copy(d).multiplyScalar(0.70); big.y = big.y * (d.y < 0 ? 1.08 : 0.95) - 0.03 * (1 - Math.abs(d.z)); big.z = d.z * 0.68 + 0.05 * nose - 0.10 * tail;
  return out.copy(calm).lerp(big, puff);
}
const CALM = new Vector3(), BIG = new Vector3();
/** The lips as one ring: wide, thickest in the middle of each, thin in the corners, which lie further back. */
function pout(): BufferGeometry {
  const g = new BufferGeometry(), n = 72, m = 18, at: number[] = [], index: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), up = s > 0;
    // The upper one dips a little in its middle.
    const full = 0.011 + (up ? 0.017 : 0.021) * Math.abs(s) ** 0.9 - (up ? 0.004 * Math.exp(-((c / 0.22) ** 2)) : 0);
    const x = 0.083 * c, y = 0.047 * s - (up ? 0.004 * Math.exp(-((c / 0.25) ** 2)) : 0), z = 0.010 - 0.020 * c * c, l = Math.hypot(c / 0.083, s / 0.047), nx = c / 0.083 / l, ny = s / 0.047 / l;
    for (let j = 0; j < m; j++) { const b = (j / m) * Math.PI * 2, o = full * Math.cos(b); at.push(x + nx * o, y + ny * o, z + full * 1.05 * Math.sin(b)); const q = i * m + j, r = i * m + (j + 1) % m, w = ((i + 1) % n) * m + j, v = ((i + 1) % n) * m + (j + 1) % m; index.push(q, w, r, r, w, v); }
  }
  g.setIndex(index); g.setAttribute('position', new BufferAttribute(new Float32Array(at), 3)); g.computeVertexNormals();
  return g;
}

/** A pufferfish over a bit of reef. Shaken, it gulps itself full until its spines stand up, and lets it all out again. */
export class Pufferfish implements Toy {
  readonly group = new Group();
  readonly up = new Vector3(0, 1, 0);
  /** How full it is, 0 to 1. */
  puff = 0;
  private goal = 0;
  private keep = 0;
  private speed = 0;
  private leaking = false;
  private readonly fish = new Group();
  private readonly look = { uPuff: { value: 0 }, uTime: { value: 0 }, uHigh: { value: 1 } };
  private readonly spines: InstancedMesh;
  private readonly ways: { d: Vector3; back: Vector3; size: number }[] = [];
  private readonly eyes: { at: Vector3; g: Group; lid: Mesh }[] = [];
  private readonly mouth = new Group();
  private readonly fins: { g: Group; at: Vector3; kind: 'side' | 'back' | 'belly' | 'tail'; s: number }[] = [];
  private readonly air: { p: Vector3; age: number; size: number; own: number }[] = [];
  private readonly bubbles: Points<BufferGeometry, ShaderMaterial>;
  private readonly random = dice(17);
  private next = 0;
  private due = 0;
  private clock = 0;
  private wag = 0;
  private drift = 0;
  private readonly said: ('gulp' | 'bubbles')[] = [];

  constructor() {
    this.fish.add(this.body());
    const r = this.random;
    // The spines, evenly all round, but none at its mouth, its eyes and its tail.
    for (let i = 0; i < SPINES * 1.5 && this.ways.length < SPINES; i++) {
      const y = 1 - 2 * (i + 0.5) / (SPINES * 1.28), a = i * 2.39996, k = Math.sqrt(Math.max(0, 1 - y * y)), d = new Vector3(k * Math.cos(a), y, k * Math.sin(a));
      if (y < -1 || d.z > 0.80 || d.z < -0.86 || (Math.abs(d.x) > 0.36 && d.z > 0.44 && d.y > 0.02 && d.y < 0.62)) continue;
      const back = new Vector3(d.x * 0.25, d.y * 0.25, -1).normalize(); this.ways.push({ d, back, size: 0.8 + 0.4 * r() });
    }
    const cone = new ConeGeometry(0.0135, 0.15, 8, 1).translate(0, 0.068, 0);
    this.spines = new InstancedMesh(cone, new MeshStandardMaterial({ color: '#fff0c9', roughness: 0.4 }), this.ways.length);
    this.spines.instanceMatrix.setUsage(DynamicDrawUsage); this.spines.frustumCulled = false;
    this.fish.add(this.spines, this.mouth);
    this.face(); this.finned();
    this.fish.position.y = 0.16;
    this.group.add(this.fish, this.reef(), this.bubbles = this.rising());
    for (let i = 0; i < AIR; i++) this.air.push({ p: new Vector3(), age: 9, size: 0, own: r() });
    this.shape();
    this.update(0, new Vector3(0, -1, 0), V, 0);
  }

  private body(): Mesh {
    const g = new SphereGeometry(1, 120, 84).rotateX(Math.PI / 2), p = g.attributes.position as BufferAttribute, n = p.count, calm = new Float32Array(n * 3), big = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { V.fromBufferAttribute(p, i).normalize(); skin(V, 0, W).toArray(calm, i * 3); skin(V, 1, W).toArray(big, i * 3); }
    const normals = (at: Float32Array) => { const h = new BufferGeometry(); h.setIndex(g.index); h.setAttribute('position', new BufferAttribute(at, 3)); h.computeVertexNormals(); const m = h.attributes.normal as BufferAttribute;
      // Where the sheet is sewn together both sides have to agree.
      for (let j = 0; j <= 84; j++) { const a = j * 121, b = a + 120; V.fromBufferAttribute(m, a).add(W.fromBufferAttribute(m, b)).normalize(); m.setXYZ(a, V.x, V.y, V.z); m.setXYZ(b, V.x, V.y, V.z); } return m; };
    g.setAttribute('aWay', p.clone()); g.setAttribute('position', new BufferAttribute(calm, 3)); g.setAttribute('normal', normals(calm)); g.setAttribute('aBig', new BufferAttribute(big, 3)); g.setAttribute('aBigN', normals(big));
    const m = new MeshStandardMaterial({ roughness: 0.38, envMapIntensity: 1.2 });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.look);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aBig, aBigN, aWay; uniform float uPuff; varying vec3 vD;')
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normalize(mix(normal, aBigN, uPuff));').replace('#include <begin_vertex>', 'vD = aWay; vec3 transformed = mix(position, aBig, uPuff);');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vD; uniform float uPuff;
        float h(vec3 p) { return fract(sin(dot(p, vec3(12.99, 78.23, 37.7))) * 43758.55); }
        float n(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h(i), h(i + vec3(1, 0, 0)), f.x), mix(h(i + vec3(0, 1, 0)), h(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h(i + vec3(0, 0, 1)), h(i + vec3(1, 0, 1)), f.x), mix(h(i + vec3(0, 1, 1)), h(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
        float spots(vec3 p) { vec3 i = floor(p), f = fract(p); float d = 9.0; for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) { vec3 g = vec3(x, y, z), c = i + g, o = vec3(h(c), h(c + 7.0), h(c + 13.0)); d = min(d, length(g + 0.2 + 0.6 * o - f) - 0.13 * h(c + 3.0)); } return d; }`)
        .replace('#include <map_fragment>', `vec3 d = normalize(vD); float high = d.y + 0.10 * (n(d * 6.0) - 0.5) + 0.12 * d.z * d.z;
        vec3 back = mix(vec3(0.94, 0.58, 0.10), vec3(0.72, 0.36, 0.05), smoothstep(0.2, 0.95, high)), belly = vec3(1.0, 0.96, 0.86);
        vec3 c = mix(belly, back, smoothstep(-0.28, 0.10, high));
        float s = spots(d * 5.2 + 3.0); c = mix(c, vec3(0.20, 0.07, 0.02), 0.88 * smoothstep(0.27, 0.19, s) * smoothstep(-0.10, 0.12, high));
        // Around its mouth it is pale.
        c = mix(c, vec3(1.0, 0.80, 0.55), 0.7 * smoothstep(0.94, 0.985, d.z)); c *= 0.90 + 0.18 * n(d * 38.0);
        diffuseColor.rgb = c * c;`);
    };
    const mesh = part(g, m); mesh.frustumCulled = false;
    return mesh;
  }

  private face(): void {
    const white = new MeshStandardMaterial({ color: '#fffaf0', roughness: 0.12, envMapIntensity: 1.6 }), black = new MeshStandardMaterial({ color: '#05070c', roughness: 0.05, envMapIntensity: 2 }), shine = new MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.9 });
    const iris = new MeshStandardMaterial({ color: '#18a7a2', roughness: 0.25, emissive: '#0a5f66', emissiveIntensity: 0.4 }), lidded = matte('#d98f22', 0.5);
    for (const s of [-1, 1]) {
      const g = new Group(), ball = part(new SphereGeometry(0.118, 40, 28), white);
      const disc = (k: number, m: MeshStandardMaterial, z: number) => { const d = part(new SphereGeometry(k, 32, 20), m, 0, 0, z); d.scale.z = 0.32; return d; };
      g.add(ball, disc(0.082, iris, 0.090), disc(0.056, black, 0.106), part(new SphereGeometry(0.016, 12, 10), shine, -0.024, 0.030, 0.122), part(new SphereGeometry(0.008, 10, 8), shine, 0.022, -0.022, 0.123));
      const lid = part(new SphereGeometry(0.127, 36, 18, 0, Math.PI * 2, 0, Math.PI * 0.5), lidded); g.add(lid);
      this.eyes.push({ at: new Vector3(s * 0.62, 0.40, 0.68).normalize(), g, lid }); this.fish.add(g);
    }
    // Two full lips that meet in the corners, dark between them, and the four teeth of its beak.
    const lips = part(pout(), matte('#df7a5c', 0.36)), dark = part(new SphereGeometry(1, 28, 16), new MeshStandardMaterial({ color: '#2a0709', roughness: 0.9, envMapIntensity: 0.2 }), 0, 0, 0.006);
    dark.scale.set(0.080, 0.046, 0.013); this.mouth.add(dark, lips);
    const bone = new MeshStandardMaterial({ color: '#fff3da', roughness: 0.25 });
    for (const s of [-1, 1]) for (const up of [1, -1]) {
      const t = part(new SphereGeometry(1, 18, 14), bone, s * 0.0185, up * (up > 0 ? 0.026 : 0.029), 0.013);
      t.scale.set(0.0185, up > 0 ? 0.022 : 0.014, 0.010); this.mouth.add(t);
    }
  }

  /** Fins of thin skin between rays. */
  private finned(): void {
    const m = new MeshStandardMaterial({ color: '#ffb93a', roughness: 0.5, side: DoubleSide, transparent: true, opacity: 0.86, emissive: '#c25a08', emissiveIntensity: 0.22 });
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvR = uv;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vR;').replace('#include <map_fragment>', 'float ray = 0.5 + 0.5 * cos(vR.x * 62.8); diffuseColor.rgb *= mix(vec3(0.72, 0.42, 0.22), vec3(1.0), ray); diffuseColor.a *= mix(0.95, 0.62, smoothstep(0.2, 1.0, vR.y) * ray);');
    };
    const fan = (long: number, from: number, to: number, root: number) => {
      const g = new BufferGeometry(), at: number[] = [], uv: number[] = [], index: number[] = [], n = 40, k = 8;
      for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) {
        const u = i / n, v = j / k, a = from + (to - from) * u, l = long * (0.80 + 0.20 * Math.sin(u * Math.PI)) * (1 - 0.05 * Math.abs(Math.cos(u * 31.4)) ** 3) * v;
        at.push(Math.cos(a) * l, Math.sin(a) * l + root * (u - 0.5) * (1 - 0.3 * v), 0.045 * Math.sin(v * 2.2) * Math.sin(u * 3.14)); uv.push(u, v);
        if (i < n && j < k) { const q = i * (k + 1) + j; index.push(q, q + k + 1, q + 1, q + 1, q + k + 1, q + k + 2); }
      }
      g.setIndex(index); g.setAttribute('position', new BufferAttribute(new Float32Array(at), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); g.computeVertexNormals(); return g;
    };
    const add = (kind: 'side' | 'back' | 'belly' | 'tail', at: Vector3, g: BufferGeometry, s = 1) => { const o = new Group(); o.add(part(g, m)); this.fins.push({ g: o, at: at.normalize(), kind, s }); this.fish.add(o); };
    for (const s of [-1, 1]) add('side', new Vector3(s * 0.97, -0.10, 0.10), fan(0.30, -0.85, 0.75, 0.13), s);
    add('back', new Vector3(0, 0.72, -0.70), fan(0.26, 0.2, 1.35, 0.08)); add('belly', new Vector3(0, -0.66, -0.74), fan(0.22, -1.25, -0.15, 0.07)); add('tail', new Vector3(0, 0, -1), fan(0.34, -0.62, 0.62, 0.09));
  }

  private reef(): Group {
    const g = new Group(), r = dice(5), black = new MeshStandardMaterial({ color: '#14121c', roughness: 0.3, metalness: 0.2 }), sand = matte('#ead2a0', 1);
    g.add(part(new LatheGeometry([[0, -1.25], [0.62, -1.25], [0.66, -1.225], [0.66, -1.13], [0.635, -1.10], [0.60, -1.10]].map(([x, y]) => new Vector2(x, y)), 90), black));
    const bed = new LatheGeometry([[0.605, -1.12], [0.60, -1.09], [0.48, -1.065], [0.28, -1.04], [0.0, -1.03]].map(([x, y]) => new Vector2(x, y)), 80), p = bed.attributes.position as BufferAttribute;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + 0.02 * noise(p.getX(i) * 9 + 9, p.getZ(i) * 9 + 9)); bed.computeVertexNormals(); g.add(part(bed, sand));
    const finger = new CapsuleGeometry(0.016, 0.15, 5, 10, 8), q = finger.attributes.position as BufferAttribute;
    for (let i = 0; i < q.count; i++) { V.fromBufferAttribute(q, i); const k = 0.9 + 0.5 * (noise(V.x * 90 + 8, V.y * 40 + V.z * 60) - 0.2); q.setXYZ(i, V.x * k, V.y + 0.075, V.z * k); } finger.computeVertexNormals();
    for (const [x, z, k, many, c] of [[-0.36, 0.10, 1.1, 26, '#ff5d73'], [0.34, -0.18, 1.35, 28, '#9a63ff'], [0.05, -0.36, 1.2, 22, '#ff9a3c']] as const) {
      const m = matte(c, 0.7); for (let i = 0; i < many; i++) { const a = i * 2.4, o = Math.sqrt(i / many), b = part(finger, m, x + 0.075 * k * o * Math.cos(a), -1.065, z + 0.075 * k * o * Math.sin(a)); b.rotation.set(0.85 * o * Math.sin(a), 0, -0.85 * o * Math.cos(a)); b.scale.setScalar(k * (1 - 0.35 * o + 0.25 * r())); g.add(b); }
    }
    const star = new SphereGeometry(0.095, 60, 12), t = star.attributes.position as BufferAttribute;
    for (let i = 0; i < t.count; i++) { const a = Math.atan2(t.getZ(i), t.getX(i)), k = 0.36 + 0.64 * Math.abs(Math.cos(a * 2.5)) ** 2.2; t.setXYZ(i, t.getX(i) * k, t.getY(i) * 0.24 * (0.5 + 0.5 * k), t.getZ(i) * k); } star.computeVertexNormals();
    const s = part(star, matte('#ff7a1f', 0.85), 0.24, -1.035, 0.30); s.rotation.set(0.2, 0.5, 0); g.add(s);
    for (let i = 0; i < 9; i++) { const a = r() * 6.283, o = 0.2 + 0.32 * r(), k = 0.018 + 0.03 * r(), b = part(new SphereGeometry(k, 14, 10), matte(r() < 0.5 ? '#c9b8a4' : '#8f97a8', 0.8), Math.cos(a) * o, -1.055, Math.sin(a) * o); b.scale.y = 0.65; g.add(b); }
    return fuse(g);
  }

  private rising(): Points<BufferGeometry, ShaderMaterial> {
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(AIR * 3), 3).setUsage(DynamicDrawUsage)); g.setAttribute('aSize', new BufferAttribute(new Float32Array(AIR), 1).setUsage(DynamicDrawUsage));
    const m = new Points(g, new ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: this.look,
      vertexShader: 'attribute float aSize; uniform float uHigh; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_PointSize = aSize * uHigh * projectionMatrix[1][1] * 0.5 / -p.z; if (gl_PointSize < 5.0) gl_Position = vec4(0.0, 0.0, 9.0, 1.0); }',
      fragmentShader: 'void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float d = length(q); if (d > 1.0) discard; float k = smoothstep(1.0, 0.92, d) * (0.10 + 0.75 * smoothstep(0.6, 0.95, d)) + smoothstep(0.26, 0.14, length(q - vec2(-0.36, -0.40))); gl_FragColor = vec4(0.88, 0.98, 1.0, min(1.0, k)); }',
    }));
    m.frustumCulled = false; m.renderOrder = 8;
    const size = new Vector3(); m.onBeforeRender = (renderer) => { renderer.getDrawingBufferSize(size as never); this.look.uHigh.value = size.y; };
    return m;
  }
  private bubble(p: Vector3, size: number): void { const b = this.air[this.next]; this.next = (this.next + 1) % AIR; b.p.copy(p); b.age = 0; b.size = size; }

  /** Puts everything on its skin where that is now. */
  private shape(): void {
    const k = Math.max(0, this.puff); this.look.uPuff.value = k;
    this.ways.forEach(({ d, back, size }, i) => {
      skin(d, k, V); W.copy(back).lerp(d, Math.min(1, 0.12 + 1.1 * k)).normalize();
      O.position.copy(V); O.quaternion.setFromUnitVectors(Y, W); O.scale.set(1, size * (0.42 + 0.85 * k), 1).multiplyScalar(0.75 + 0.35 * k); O.updateMatrix(); this.spines.setMatrixAt(i, O.matrix);
    });
    this.spines.instanceMatrix.needsUpdate = true;
    for (const { at, g, lid } of this.eyes) { skin(at, k, g.position).multiplyScalar(0.94 - 0.02 * k); W.set(at.x * 0.9, at.y * 0.35, 0.75).normalize(); g.quaternion.setFromUnitVectors(Z, W); g.scale.setScalar(0.82 + 0.36 * k); lid.rotation.x = -0.10 - 0.75 * k; }
    skin(Z, k, this.mouth.position); this.mouth.position.z -= 0.012;
    for (const f of this.fins) skin(f.at, k, f.g.position).multiplyScalar(0.97);
  }

  update(dt: number, down: Vector3, _spin: Vector3, shake: number): void {
    const r = this.random; this.clock += dt; this.look.uTime.value = this.clock;
    if (shake > 0.12) {
      const before = this.goal; this.goal = Math.min(1, this.goal + Math.min(1, shake) * dt * 0.95); this.keep = 2.6;
      if (this.leaking || (before < 0.12 && this.goal >= 0.12)) this.said.push('gulp');
      this.leaking = false;
    } else if ((this.keep -= dt) <= 0 && this.goal > 0) {
      if (!this.leaking && this.goal > 0.25) { this.leaking = true; this.said.push('bubbles'); }
      this.goal = Math.max(0, this.goal - dt * 0.34); if (!this.goal) this.leaking = false;
    }
    // It fills in gulps, and wobbles like something full of water.
    const gulps = this.goal * 5, to = this.leaking ? this.goal : (Math.floor(gulps) + smooth(0.0, 0.55, gulps % 1)) / 5;
    this.speed += ((to - this.puff) * 90 - this.speed * 9) * dt; this.puff += this.speed * dt;
    const k = Math.max(0, Math.min(1.06, this.puff)); this.puff = k === 0 ? 0 : k; if (k === 0) this.speed = Math.max(0, this.speed);
    this.shape();

    const t = this.clock, busy = Math.min(1, shake) + (this.leaking ? 0.8 : 0);
    this.wag += dt * (6 + 8 * busy + 5 * k);
    P.copy(down).applyQuaternion(Q.copy(this.group.quaternion).invert());
    this.drift += ((this.leaking ? 1 : 0) - this.drift) * (1 - Math.exp(-dt * 2));
    // Letting it out pushes it about.
    this.fish.position.set(0.05 * Math.sin(t * 0.7) - 0.12 * P.x + this.drift * 0.05 * Math.sin(t * 7), 0.17 + 0.035 * Math.sin(t * 1.3) + this.drift * 0.05 * Math.sin(t * 9 + 1), 0.04 * Math.sin(t * 0.5) - 0.10 * this.drift);
    this.fish.rotation.set(0.06 * Math.sin(t * 0.9) + this.drift * 0.12 * Math.sin(t * 8), (1 - 0.35 * k) * 0.72 + 0.16 * Math.sin(t * 0.45), 0.05 * Math.sin(t * 1.1) - 0.3 * P.x + 0.05 * k * Math.sin(t * 3));
    const gape = this.leaking ? 1.1 : 0.75 + 0.22 * Math.sin(t * 2.4) + 0.6 * Math.max(0, Math.sin(gulps * 6.283)) * (shake > 0.12 && this.goal < 1 ? 1 : 0);
    this.mouth.scale.set(0.95 + 0.12 * k, gape, 1);
    for (const f of this.fins) {
      const w = Math.sin(this.wag + (f.s > 0 ? 0.6 : 0));
      if (f.kind === 'side') f.g.rotation.set(0.25 * w, (f.s > 0 ? 0.75 : Math.PI - 0.75) + f.s * 0.55 * w - f.s * 0.35 * k, 0);
      else if (f.kind === 'tail') f.g.rotation.set(0, Math.PI / 2 + 0.38 * Math.sin(this.wag * 0.7), 0);
      else f.g.rotation.set(0, Math.PI / 2 + 0.32 * Math.sin(this.wag * 0.8 + 1), 0);
    }

    // A few bubbles always, and a stream of them out of its mouth when it lets go.
    this.due += dt * (this.leaking ? 24 : 1.2);
    for (; this.due > 1; this.due--) { if (this.leaking) V.copy(this.mouth.position).applyEuler(this.fish.rotation).add(this.fish.position).add(W.set((r() - 0.5) * 0.08, (r() - 0.5) * 0.06, 0.04)); else V.set(0.4 * Math.cos(r() * 6.283), FOOT, 0.4 * Math.sin(r() * 6.283)); this.bubble(V, (this.leaking ? 0.035 : 0.022) + 0.045 * r() ** 2); }
    const at = this.bubbles.geometry.attributes.position as BufferAttribute, size = this.bubbles.geometry.attributes.aSize as BufferAttribute;
    this.air.forEach((b, i) => {
      b.age += dt; const v = 0.45 + 4 * b.size; b.p.addScaledVector(P, -v * dt); b.p.x += 0.09 * Math.sin(t * 5 + b.own * 30) * dt; b.p.z += 0.09 * Math.cos(t * 4 + b.own * 30) * dt;
      at.setXYZ(i, b.p.x, b.p.y, b.p.z); size.setX(i, b.age > 4 ? 0 : b.size * Math.min(1, b.age * 6) * Math.min(1, (4 - b.age) * 2));
    });
    at.needsUpdate = size.needsUpdate = true;
  }
  /** What has happened that can be heard, one at a time. */
  heard(): 'gulp' | 'bubbles' | undefined { return this.said.shift(); }
}
const Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1), V = new Vector3(), W = new Vector3(), P = new Vector3(), Q = new Quaternion(), O = new Object3D();
