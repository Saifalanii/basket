import { BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, ConeGeometry, CustomBlending, DynamicDrawUsage, Group, IcosahedronGeometry, InstancedMesh, LatheGeometry, Mesh, MeshStandardMaterial, Object3D, OneFactor, OneMinusSrcAlphaFactor, Quaternion, ShaderMaterial, SphereGeometry, Vector2, Vector3, BackSide, FrontSide, type Side } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { noise } from '../render/beach.ts';
import { dice, fuse, LAMPS, matte, part, type Toy } from './parts.ts';

/** The block: half of its width, height and depth. */
const W = 0.60, H = 0.80, D = 0.46, FLOE = -0.86, BITS = 84;
type Said = 'crack' | 'burst' | 'freeze' | 'squawk';

/** A penguin caught in a block of ice. Shaking cracks it, and out it comes, until the cold closes over it again. */
export class FrozenPenguin implements Toy {
  readonly group = new Group();
  readonly up = new Vector3(0, 1, 0);
  /** How far the ice has cracked, how far it has grown back, and the seconds the penguin is still free. */
  cracked = 0;
  ice = 1;
  free = 0;
  private readonly bird = new Group();
  private readonly head = new Group();
  private readonly flippers: Group[] = [];
  private readonly feet: Mesh[] = [];
  private readonly look = { uCrack: { value: 0 }, uGrown: { value: 1 }, uAt: { value: new Vector3(0.25, 0.2, D) }, uTime: { value: 0 } };
  private readonly block = new Group();
  private readonly bits: InstancedMesh;
  private readonly loose: { p: Vector3; v: Vector3; turn: Vector3; spin: Vector3; size: Vector3; left: number }[] = [];
  private readonly random = dice(53);
  private readonly said: Said[] = [];
  private step = 0;
  private hop = 0;
  private lift = 0;
  private excited = 0;
  private quack = 0;
  private clock = 0;

  constructor() {
    const r = this.random;
    this.group.add(this.floe(), this.bird, this.block);
    this.build();
    const shape = new RoundedBoxGeometry(2 * W, 2 * H, 2 * D, 10, 0.09), at = shape.attributes.position as BufferAttribute;
    // Its sides are not quite flat, as ice that has melted a little and frozen again.
    for (let i = 0; i < at.count; i++) {
      V.fromBufferAttribute(at, i); const k = 1 + 0.045 * (noise(V.x * 3 + V.z * 2 + 9, V.y * 3) - 0.5) - 0.03 * (V.y / H);
      at.setXYZ(i, V.x * k, V.y, V.z * k);
    }
    shape.computeVertexNormals();
    const inside = new Mesh(shape, this.frozen(BackSide)), outside = new Mesh(shape, this.frozen(FrontSide));
    inside.renderOrder = 5; outside.renderOrder = 6;
    this.block.add(inside, outside);
    this.block.position.y = FLOE + H + 0.02;

    const chip = new IcosahedronGeometry(1, 0), p = chip.attributes.position as BufferAttribute;
    for (let i = 0; i < p.count; i++) { V.fromBufferAttribute(p, i); const k = 0.7 + 0.5 * noise(V.x * 2 + 5, V.y * 2 + V.z * 3 + 7); p.setXYZ(i, V.x * k, V.y * k, V.z * k); }
    chip.computeVertexNormals();
    this.bits = new InstancedMesh(chip, new MeshStandardMaterial({ color: '#bfe9ff', roughness: 0.08, metalness: 0.05, envMapIntensity: 3.4, transparent: true, opacity: 0.72, emissive: '#2a7fb8', emissiveIntensity: 0.22 }), BITS);
    this.bits.instanceMatrix.setUsage(DynamicDrawUsage); this.bits.frustumCulled = false; this.bits.count = 0;
    this.group.add(this.bits);
    for (let i = 0; i < 5; i++) r();
  }

  /** A slab of old ice with snow on it. */
  private floe(): Group {
    const g = new Group(), ring = (at: number[][], c: MeshStandardMaterial, seed: number) => {
      const s = new LatheGeometry(at.map(([x, y]) => new Vector2(x, y)), 90), p = s.attributes.position as BufferAttribute;
      for (let i = 0; i < p.count; i++) { V.fromBufferAttribute(p, i); const a = Math.atan2(V.z, V.x), k = 1 + 0.10 * (noise(Math.cos(a) * 1.8 + seed, Math.sin(a) * 1.8 + seed) - 0.5) + 0.05 * (noise(Math.cos(a) * 6 + seed, Math.sin(a) * 6 + V.y * 9) - 0.5); p.setXYZ(i, V.x * k, V.y + 0.014 * noise(V.x * 7, V.z * 7), V.z * k * 0.9); }
      s.computeVertexNormals(); return part(s, c);
    };
    g.add(ring([[0, -1.17], [0.80, -1.17], [0.90, -1.11], [0.94, -1.0], [0.99, -0.93], [0.93, -0.9]], new MeshStandardMaterial({ color: '#5fb7e0', roughness: 0.22, envMapIntensity: 2.2, emissive: '#0d5f94', emissiveIntensity: 0.35 }), 3));
    g.add(ring([[1.0, -0.945], [1.015, -0.915], [0.98, -0.885], [0.86, -0.872], [0.4, -0.868], [0, -0.866]], matte('#f3f9ff', 0.95), 3));
    const blue = new MeshStandardMaterial({ color: '#9fdcf5', roughness: 0.15, envMapIntensity: 2.4, emissive: '#1a78ad', emissiveIntensity: 0.22 }), r = this.random;
    for (const [x, z, k] of [[-0.78, 0.18, 0.11], [-0.70, 0.36, 0.065], [0.80, 0.10, 0.09], [0.72, 0.34, 0.05], [0.76, -0.28, 0.14], [-0.74, -0.24, 0.13]]) { const s = part(new IcosahedronGeometry(k, 0), blue, x, FLOE + k * 0.35, z); s.rotation.set(r() * 3, r() * 3, r() * 3); g.add(s); }
    // A fish, kept for later.
    const fish = matte('#8fb0c8', 0.25, 0.5), body = part(new SphereGeometry(0.06, 20, 14), fish, 0.56, FLOE + 0.03, 0.56); body.scale.set(1.6, 0.42, 0.62); body.rotation.y = 0.5;
    const tail = part(new ConeGeometry(0.04, 0.06, 4), fish, 0.46, FLOE + 0.028, 0.615); tail.rotation.set(0, 0.5, -Math.PI / 2); tail.scale.z = 0.3;
    g.add(body, tail, part(new SphereGeometry(0.008, 8, 6), matte('#0c0f16', 0.2), 0.628, FLOE + 0.045, 0.555));
    return fuse(g);
  }

  private build(): void {
    const coat = new MeshStandardMaterial({ vertexColors: true, roughness: 0.62 }), black = new Color('#1b2030'), blue = new Color('#2c3a58'), white = new Color('#fdfdfb'), cream = new Color('#ffeccb'), c = new Color();
    const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const dye = (g: BufferGeometry, f: (p: Vector3) => void) => { const p = g.attributes.position as BufferAttribute, k = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { f(V.fromBufferAttribute(p, i)); c.toArray(k, i * 3); } g.setAttribute('color', new BufferAttribute(k, 3)); return g; };
    const line = new CatmullRomCurve3([[0.0, 0], [0.20, 0.01], [0.315, 0.12], [0.345, 0.30], [0.315, 0.50], [0.245, 0.68], [0.18, 0.80], [0.12, 0.88], [0, 0.91]].map(([x, y]) => new Vector3(x, y, 0))).getPoints(60).map((p) => new Vector2(Math.max(0, p.x), p.y));
    const body = part(dye(new LatheGeometry(line, 100), (p) => {
      // White in front as far as the throat, black behind, with a clean edge.
      const a = Math.abs(Math.atan2(p.x, p.z)), edge = 1.12 - 0.55 * smooth(0.55, 0.80, p.y) - 0.2 * smooth(0.12, 0, p.y);
      c.copy(black).lerp(blue, 0.6 * smooth(0.2, 0.8, p.y) * smooth(2, 3, a)).lerp(white, smooth(edge + 0.05, edge - 0.03, a) * smooth(0.80, 0.755, p.y + 0.05 * a)).lerp(cream, 0.0);
    }), coat);
    body.scale.z = 0.92;
    const tail = part(dye(new ConeGeometry(0.10, 0.22, 16), () => { c.copy(black); }), coat, 0, 0.05, -0.31); tail.rotation.x = -2.2; tail.scale.z = 0.5;
    this.bird.add(body, tail);
    // The head, with the white ring round its eye.
    this.head.position.y = 0.86;
    const skull = part(dye(new SphereGeometry(0.185, 48, 36), (p) => { c.copy(black).lerp(blue, 0.45 * smooth(0, 0.18, p.y)); }), coat, 0, 0.09); skull.scale.set(1, 0.95, 1.04);
    this.head.add(skull);
    const beak = matte('#e8683a', 0.5), dark = matte('#0a0c12', 0.12), ring = matte('#ffffff', 0.5), shine = new MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.8 });
    const top = part(new ConeGeometry(0.052, 0.17, 20), beak, 0, 0.068, 0.235); top.rotation.x = Math.PI / 2 + 0.10; top.scale.set(0.9, 1, 0.62);
    const jaw = this.jaw = part(new ConeGeometry(0.038, 0.125, 18), matte('#c94f2a', 0.6), 0, 0.045, 0.215); jaw.rotation.x = Math.PI / 2 + 0.16; jaw.scale.set(0.9, 1, 0.5);
    this.head.add(top, jaw);
    for (const s of [-1, 1]) {
      const way = new Vector3(s * 0.60, 0.26, 0.76).normalize(), eye = new Group();
      eye.position.set(way.x * 0.176, 0.09 + way.y * 0.168, way.z * 0.183); eye.lookAt(eye.position.clone().add(way)); // local axes, before it is hung up
      const rim = part(new SphereGeometry(0.047, 24, 16), ring); rim.scale.z = 0.3;
      const ball = part(new SphereGeometry(0.034, 24, 16), dark, 0, 0, 0.009); ball.scale.z = 0.5;
      eye.add(rim, ball, part(new SphereGeometry(0.0095, 10, 8), shine, -0.010, 0.014, 0.024)); this.head.add(eye);
    }
    this.bird.add(this.head);
    for (const s of [-1, 1]) {
      const arm = new Group(), blade = part(dye(new SphereGeometry(1, 28, 20), (p) => { c.copy(black).lerp(white, smooth(0.86, 0.95, Math.hypot(p.y, p.z)) * 0.8); if (p.x * s < 0) c.lerp(white, 0.75); }), coat, 0, -0.215);
      blade.scale.set(0.030, 0.245, 0.088); arm.position.set(s * 0.262, 0.655, 0.01); arm.add(blade); this.flippers.push(arm); this.bird.add(arm);
      const foot = new Group(), web = matte('#e8683a', 0.6);
      for (const t of [-1, 0, 1]) { const toe = part(new SphereGeometry(0.04, 14, 10), web, t * 0.045, 0.018, 0.05 - Math.abs(t) * 0.014); toe.scale.set(0.72, 0.42, 1.7); toe.rotation.y = t * 0.32; foot.add(toe); }
      const pad = fuse(foot).children[0] as Mesh; pad.position.set(s * 0.125, 0, 0.17); this.feet.push(pad); this.bird.add(pad);
    }
    this.bird.position.y = FLOE + 0.02;
    this.bird.scale.setScalar(1.16);
  }
  private jaw!: Mesh;

  private frozen(side: Side): ShaderMaterial {
    return new ShaderMaterial({
      side, transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, uniforms: this.look,
      vertexShader: 'varying vec3 vN, vP, vO; void main() { vO = position; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: /* glsl */ `
        varying vec3 vN, vP, vO; uniform float uCrack, uGrown, uTime; uniform vec3 uAt; ${LAMPS}
        vec3 h3(vec3 p) { p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6))); return fract(sin(p) * 43758.5453); }
        float n(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(h3(i).x, h3(i + vec3(1,0,0)).x, f.x), mix(h3(i + vec3(0,1,0)).x, h3(i + vec3(1,1,0)).x, f.x), f.y), mix(mix(h3(i + vec3(0,0,1)).x, h3(i + vec3(1,0,1)).x, f.x), mix(h3(i + vec3(0,1,1)).x, h3(i + vec3(1,1,1)).x, f.x), f.y), f.z); }
        // How far it is to the nearest line between two pieces.
        vec2 pieces(vec3 p) { vec3 i = floor(p), f = fract(p); float a = 9.0, b = 9.0, who = 0.0;
          for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) { vec3 g = vec3(x, y, z), o = h3(i + g); float d = length(g + o - f); if (d < a) { b = a; a = d; who = o.x; } else if (d < b) b = d; }
          return vec2(b - a, who); }
        void main() {
          vec3 v = normalize(cameraPosition - vP), q = vO;
          // The ice grows from the ground up, with a ragged edge.
          float top = -${H.toFixed(2)} + ${(2 * H + 0.3).toFixed(2)} * uGrown, edge = top - vO.y + 0.16 * (n(vO * 7.0) - 0.5) + 0.05 * (n(vO * 25.0) - 0.5);
          if (edge < 0.0) discard;
          vec3 wave = vec3(n(q * 3.0), n(q * 3.0 + 7.0), n(q * 3.0 + 13.0)) - 0.5;
          vec3 m = normalize(normalize(vN) + wave * 0.34); if (dot(m, v) < 0.0) m = -m;
          float c = max(0.0, dot(m, v)), f = 0.03 + 0.97 * pow(1.0 - c, 3.0), light = lamps(reflect(-v, m));
          // White frost at the edges and in clouds, and bubbles caught on their way up.
          vec3 e = abs(vO) / vec3(${W}, ${H}, ${D}); float two = e.x + e.y + e.z - min(e.x, min(e.y, e.z)) - max(e.x, max(e.y, e.z));
          float frost = smoothstep(0.62, 1.0, two + 0.35 * (n(q * 9.0) - 0.5)) * 0.55 + smoothstep(0.55, 0.85, n(q * 2.1 + 3.0)) * 0.20 + smoothstep(0.07, 0.0, edge) * 0.6;
          frost *= 0.7 + 0.6 * n(q * 38.0);
          vec3 cell = q * vec3(17.0, 9.0, 17.0), own = h3(floor(cell)); float bubble = smoothstep(0.20, 0.10, length((fract(cell) - 0.5 - (own - 0.5) * 0.5) * vec3(1.0, 1.0 / 1.0, 1.0))) * step(0.87, own.y);
          vec3 near = wave * 0.25; vec2 big = vec2(1.0, 0.5), small = big;
          // Looking for the cracks takes long, so only where there are any, and only once in front.
          ${side === BackSide ? '' : 'if (uCrack > 0.0) { big = pieces(q * 2.7 + near); if (uCrack > 0.28) small = pieces(q * 6.5 + near + 4.0); }'}
          float reach = uCrack * 2.6 - distance(vO, uAt) + 0.4 * (n(q * 4.0) - 0.5), wide = 0.012 + 0.030 * uCrack;
          float crack = smoothstep(wide, wide * 0.25, big.x) * smoothstep(0.0, 0.12, reach) + 0.6 * smoothstep(wide * 1.2, wide * 0.3, small.x) * smoothstep(0.75, 1.0, reach);
          float facet = (big.y - 0.5) * smoothstep(0.0, 0.3, reach);
          vec3 body = vec3(0.22, 0.60, 0.86) * (0.8 + 0.5 * facet);
          float a = ${side === BackSide ? '0.34' : '0.17'} + 0.18 * f + 0.10 * abs(facet);
          vec3 col = body * a + vec3(0.75, 0.93, 1.0) * f * 0.5 + vec3(light) * 0.95;
          float w = clamp(frost + bubble * 0.4 + crack * 0.9, 0.0, 0.95);
          col = mix(col, vec3(0.90, 0.97, 1.0) * (0.72 + 0.28 * m.y + 0.2 * c), w); a = max(max(a + f * 0.35, w), light * 0.9);
          gl_FragColor = vec4(col, min(1.0, a));
        }`,
    });
  }

  update(dt: number, down: Vector3, _spin: Vector3, shake: number): void {
    const r = this.random;
    this.clock += dt; this.look.uTime.value = this.clock;
    if (this.free <= 0) {
      this.ice = Math.min(1, this.ice + dt * 0.42);
      const before = this.cracked;
      // Three good jolts. Cracks close up again if it is left alone.
      if (shake > 0.12 && this.ice > 0.9) this.cracked += Math.min(1, shake) * dt * 1.05; else this.cracked = Math.max(0, this.cracked - dt * 0.035);
      for (const k of [0.12, 0.36, 0.62, 0.84]) if (before < k && this.cracked >= k) { this.said.push('crack'); this.excited = 1; }
      if (this.cracked >= 1) this.burst();
    } else {
      this.free -= dt * (shake > 0.2 ? 0.25 : 1);
      if (this.free <= 0) { this.free = 0; this.ice = 0; this.cracked = 0; this.said.push('freeze'); }
      this.excited = Math.min(1, this.excited + shake * dt * 3);
      this.quack -= dt * (1 + 2 * this.excited);
      if (this.quack <= 0 && this.free > 1.2) { this.quack = 2 + 2.4 * r(); this.said.push('squawk'); this.mouth = 0.55; this.excited = Math.max(this.excited, 0.7); }
    }
    this.excited *= Math.exp(-dt / 1.3); this.mouth = Math.max(0, this.mouth - dt);
    this.look.uCrack.value = this.cracked; this.look.uGrown.value = this.ice; this.block.visible = this.free <= 0;
    this.pose(dt, down); this.chips(dt, down);
  }
  private mouth = 0;
  /** What has happened that can be heard, one at a time. */
  heard(): Said | undefined { return this.said.shift(); }

  private burst(): void {
    const r = this.random;
    this.said.push('burst', 'squawk'); this.free = 9; this.excited = 1; this.quack = 2.2; this.mouth = 0.6; this.lift = 1.5; this.loose.length = 0;
    for (let i = 0; i < BITS; i++) {
      const a = r() * 6.283, y = 2 * r() - 1, side = r() < 0.5, x = side ? Math.sign(Math.cos(a)) * W : W * (2 * r() - 1), z = side ? D * (2 * r() - 1) : Math.sign(Math.sin(a)) * D, k = 0.035 + 0.095 * r() ** 1.6;
      this.loose.push({ p: new Vector3(x, FLOE + H + y * H, z), v: new Vector3(x * (1.2 + 1.8 * r()), 0.9 + 1.9 * r(), z * (1.2 + 1.9 * r()) + 0.3), turn: new Vector3(r() * 6, r() * 6, 0), spin: new Vector3((r() - 0.5) * 14, (r() - 0.5) * 14, 0), size: new Vector3(k, k * (0.45 + 0.7 * r()), k * (0.6 + 0.6 * r())), left: 3.2 + 3.5 * r() });
    }
  }

  private chips(dt: number, down: Vector3): void {
    const { loose, bits } = this, pull = P.copy(down).applyQuaternion(Q.copy(this.group.quaternion).invert()).multiplyScalar(5);
    let n = 0;
    for (const s of loose) {
      if ((s.left -= dt) <= 0) continue;
      s.v.addScaledVector(pull, dt); s.p.addScaledVector(s.v, dt);
      const low = FLOE + s.size.y * 0.6, on = (s.p.x / 0.98) ** 2 + (s.p.z / 0.88) ** 2 < 1;
      if (on && s.p.y < low && s.p.y > low - 0.25) { s.p.y = low; if (s.v.y < 0) s.v.y *= -0.3; const k = Math.exp(-dt * 3); s.v.x *= k; s.v.z *= k; s.spin.multiplyScalar(Math.exp(-dt * 7)); }
      if (s.p.y < -3) continue;
      s.turn.addScaledVector(s.spin, dt);
      const k = Math.min(1, s.left / 1.2); O.position.copy(s.p); O.rotation.set(s.turn.x, s.turn.y, 0); O.scale.copy(s.size).multiplyScalar(k); O.updateMatrix(); bits.setMatrixAt(n, O.matrix);
      loose[n++] = s;
    }
    loose.length = n; bits.count = n; bits.instanceMatrix.needsUpdate = true;
  }

  private pose(dt: number, down: Vector3): void {
    const { bird, head, flippers, feet } = this, out = this.free > 0 ? 1 : Math.max(0, 1 - this.ice * 3), wild = this.excited * out;
    this.step += dt * (5 + 9 * wild) * out;
    // It hops for joy now and then.
    if (this.lift > 0 || this.hop > 0) { this.hop += this.lift * dt; this.lift -= 6.5 * dt; if (this.hop <= 0) { this.hop = 0; this.lift = wild > 0.45 ? 0.75 : 0; } }
    if (!out) this.hop = this.lift = 0;
    const s = Math.sin(this.step), sway = Math.max(-0.14, Math.min(0.14, down.x * 0.3)) * out;
    bird.position.y = FLOE + 0.02 + this.hop;
    bird.rotation.set(0, 0.12 * Math.sin(this.step * 0.23) * out - 0.18, s * 0.075 * out - sway);
    feet.forEach((f, i) => { f.position.y = 0.045 * Math.max(0, i ? s : -s) * out; });
    const flap = Math.sin(this.clock * 24) * wild;
    // In the ice one flipper is stuck in a wave.
    flippers.forEach((f, i) => { const side = i ? 1 : -1, stuck = i ? 0.5 : 2.25; f.rotation.z = side * (stuck + ((0.30 + 0.10 * s * side + 1.05 * wild + 0.75 * flap) - stuck) * out); });
    const shiver = this.free > 0 ? 0 : 0.012 * Math.sin(this.clock * 45) * this.excited;
    head.rotation.set(-0.10 * wild - 0.22 * (this.mouth > 0 ? 1 : 0), 0.45 * Math.sin(this.clock * 0.9) * out + shiver, 0.16 * Math.sin(this.clock * 1.3) * out);
    this.jaw.rotation.x = Math.PI / 2 + 0.16 + 0.5 * Math.min(1, this.mouth * 6) * (0.7 + 0.3 * Math.sin(this.clock * 30));
  }
}
const V = new Vector3(), P = new Vector3(), O = new Object3D();
const Q = new Quaternion();
