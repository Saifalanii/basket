import { AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CircleGeometry, Color, ConeGeometry, CylinderGeometry, Group, IcosahedronGeometry, LatheGeometry, Mesh, MeshStandardMaterial, PlaneGeometry, ShaderMaterial, Vector2, Vector3 } from 'three';
import { noise } from '../render/beach.ts';
import { dice, fuse, matte, part, type Toy } from './parts.ts';
import { Smoke } from './smoke.ts';
import { Sparks } from './sparks.ts';

/** The mountain: how wide and high it is, and where it stands on its foot. */
const R = 0.96, HIGH = 1.02, BACK = -0.17, LOW = -0.72, CRATER = 0.105;
const around = (a: number, k: number, r: number) => noise(Math.cos(a) * k + 20, Math.sin(a) * k + r);
/** Gullies that the rain has cut: narrow at the top, wide further down. */
const gully = (a: number, r: number) => Math.abs(2 * around(a, 5.5, r * 1.2) - 1) * 0.65 + Math.abs(2 * around(a, 13, r * 2.3 + 7) - 1) * 0.35;
export function slope(x: number, z: number): number {
  const r = Math.hypot(x, z - BACK) / R, a = Math.atan2(z - BACK, x);
  if (r >= 1) return 0;
  const cone = (Math.exp(-2.5 * r) - Math.exp(-2.5)) / (1 - Math.exp(-2.5)), rim = (Math.exp(-2.5 * CRATER) - Math.exp(-2.5)) / (1 - Math.exp(-2.5));
  // The top is open, and its rim uneven.
  const jag = 0.018 * around(a, 3, 2);
  if (r < CRATER) return HIGH * (rim - 0.10 * Math.cos((r / CRATER) * Math.PI / 2)) + jag * (r / CRATER);
  return HIGH * cone + jag * Math.exp(-(r - CRATER) / 0.05) - 0.085 * gully(a, r) * Math.min(1, (r - CRATER) * 6) * Math.min(1, (1 - r) * 3.2);
}
const TOP = HIGH * 0.72;
/** Where the lava finds its way down, as angles. */
const RUNS = [1.25, 1.95, 0.45, 2.75, 4.6];

/** Mount Fuji. Shaken it wakes up: it smokes, throws out glowing rock, and lava runs down through the snow. */
export class Fuji implements Toy {
  readonly group = new Group();
  readonly up = new Vector3(0, 1, 0);
  readonly beside = new Group();
  /** How awake it is, how hot the lava is, and how far down it has come: each 0 to 1. */
  energy = 0;
  heat = 0;
  flow = 0;
  private readonly fire = { uHeat: { value: 0 }, uFlow: { value: 0 }, uTime: { value: 0 } };
  private readonly ash = new Smoke(46, '#b9a8a6', '#3a2f3a', 0.92);
  private readonly rocks = new Sparks(170);
  private readonly random = dice(29);
  private owedAsh = 0;
  private owedRock = 0;
  private awake = false;
  private bang = false;

  constructor() {
    const still = new Group(), r = this.random;
    this.group.add(this.mountain());
    // The meadow, the lake and the foot.
    const rim = [[0, LOW - 0.27], [1.06, LOW - 0.27], [1.09, LOW - 0.25], [1.09, LOW - 0.2], [1.05, LOW - 0.17], [1.05, LOW - 0.05], [1.09, LOW - 0.02], [1.09, LOW + 0.01], [1.06, LOW + 0.025], [1.03, LOW + 0.01], [1.03, LOW - 0.02]];
    still.add(part(new LatheGeometry(rim.map(([x, y]) => new Vector2(x, y)), 96), new MeshStandardMaterial({ color: '#121116', roughness: 0.36, envMapIntensity: 1.8 })));
    const gold = matte('#d8a43a', 0.35, 0.7);
    still.add(part(new CylinderGeometry(1.053, 1.053, 0.018, 96, 1, true), gold, 0, LOW - 0.11));
    still.add(part(new CircleGeometry(1.04, 72).rotateX(-Math.PI / 2), matte('#4f8a43', 1), 0, LOW));
    const lake = part(new CircleGeometry(1, 60).rotateX(-Math.PI / 2), new MeshStandardMaterial({ color: '#2f7fb4', roughness: 0.12, metalness: 0.15, envMapIntensity: 3 }), 0.27, LOW + 0.006, 0.76);
    lake.scale.set(0.42, 1, 0.19); lake.rotation.y = 0.2;
    const shore = part(new CircleGeometry(1, 60).rotateX(-Math.PI / 2), matte('#d9c08e', 1), 0.27, LOW + 0.003, 0.76);
    shore.scale.set(0.455, 1, 0.22); shore.rotation.y = 0.2;
    still.add(lake, shore, this.gate(), this.pagoda());
    // Cherry trees in blossom, and dark pines.
    const trunk = matte('#5a3a34', 1), blossoms = [matte('#ffb3d1', 1), matte('#ff93bd', 1), matte('#ffd0e2', 1)], pine = matte('#1f5a3c', 1);
    const spots = [[-0.80, 0.52, 1], [-0.86, 0.34, 0.8], [-0.24, 0.85, 1.05], [-0.10, 0.70, 0.75], [0.80, 0.50, 1], [0.88, 0.30, 0.8], [-0.37, 0.94, 0.7], [0.72, 0.68, 0.7]];
    for (const [x, z, k] of spots) {
      still.add(part(new CylinderGeometry(0.008 * k, 0.014 * k, 0.1 * k, 7), trunk, x, LOW + 0.05 * k, z));
      for (let i = 0; i < 7; i++) { const a = r() * 7, d = 0.045 * k * r(), ball = part(new IcosahedronGeometry((0.032 + 0.018 * r()) * k, 1), blossoms[i % 3], x + d * Math.cos(a), LOW + (0.105 + 0.05 * r()) * k, z + d * Math.sin(a)); ball.scale.y = 0.8; still.add(ball); }
    }
    for (let i = 0; i < 46; i++) {
      const a = r() * 6.283, d = 0.83 + 0.16 * r(), x = d * Math.cos(a), z = d * Math.sin(a) * 0.98;
      if (z > 0.38 || slope(x, z) > 0.05) continue;
      const k = 0.7 + 0.6 * r();
      still.add(part(new ConeGeometry(0.028 * k, 0.09 * k, 7), pine, x, LOW + slope(x, z) + 0.045 * k, z));
    }
    this.group.add(fuse(still));

    this.ash.mesh.renderOrder = 6;
    this.beside.add(this.ash.mesh, this.rocks.points, this.halo());
  }

  private mountain(): Mesh {
    const rings = 110, spokes = 220, at: number[] = [], tint: number[] = [], lava: number[] = [], index: number[] = [], c = new Color();
    const snow = new Color('#f4f7ff'), rock = new Color('#6a6684'), dark = new Color('#4a4562'), wood = new Color('#3f7040'), scar = new Color('#8a4a3c');
    for (let i = 0; i <= rings; i++) for (let j = 0; j < spokes; j++) {
      const t = i / rings, r = t * R, a = (j / spokes) * 2 * Math.PI, x = r * Math.cos(a), z = BACK + r * Math.sin(a), g = gully(a, t);
      at.push(x, LOW + slope(x, z), z);
      // Snow reaches further down in the gullies, and ends in ragged fingers.
      const line = 0.37 + 0.20 * (g - 0.4) + 0.12 * (around(a, 9, 3) - 0.5) + 0.06 * (around(a, 26, 9) - 0.5), white = Math.min(1, Math.max(0, (line - t) / 0.025));
      c.copy(dark).lerp(rock, Math.min(1, 0.35 + g)).lerp(wood, Math.min(1, Math.max(0, (t - 0.60 - 0.10 * around(a, 7, 1)) / 0.12))).lerp(snow, white);
      if (t < CRATER) c.copy(scar).multiplyScalar(0.25 + 0.7 * (t / CRATER) ** 3);
      c.toArray(tint, tint.length);
      let run = 0;
      RUNS.forEach((way, k) => {
        const bend = way + 0.34 * (noise(t * 5 + k * 9, k * 3) - 0.5) * Math.min(1, t * 4) + 0.10 * Math.sin(t * 21 + k), off = Math.abs(Math.atan2(Math.sin(a - bend), Math.cos(a - bend))) * Math.max(0.09, r), wide = (0.017 + 0.022 * t) * (0.7 + 0.8 * noise(t * 13 + k * 5, 2));
        run = Math.max(run, Math.min(1, Math.max(0, 1.6 - off / wide)) * (t < [0.82, 0.74, 0.60, 0.68, 0.5][k] ? 1 : 0));
      });
      lava.push(t < CRATER * 0.95 ? 1 : run, t < CRATER ? 0 : (t - CRATER) / 0.75);
      if (i < rings) { const n = (j + 1) % spokes, q = i * spokes; index.push(q + j, q + n, q + spokes + j, q + n, q + spokes + n, q + spokes + j); }
    }
    const g = new BufferGeometry();
    g.setIndex(index); g.setAttribute('position', new BufferAttribute(new Float32Array(at), 3)); g.setAttribute('color', new BufferAttribute(new Float32Array(tint), 3)); g.setAttribute('aLava', new BufferAttribute(new Float32Array(lava), 2));
    g.computeVertexNormals();
    const m = new MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.fire);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aLava; varying vec2 vLava; varying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLava = aLava; vAt = position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
          varying vec2 vLava; varying vec3 vAt; uniform float uHeat, uFlow, uTime;
          float h(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
          float n(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
            return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float grain = n(vAt * vec3(38.0, 22.0, 38.0) + vec3(0.0, uTime * 1.9, 0.0));
          float here = smoothstep(0.35, 0.75, vLava.x + 0.35 * (grain - 0.5)) * smoothstep(uFlow + 0.01, uFlow - 0.05, vLava.y);
          diffuseColor.rgb = mix(diffuseColor.rgb * (0.88 + 0.24 * n(vAt * 60.0)), vec3(0.05, 0.03, 0.035), here * min(1.0, uHeat * 3.0));`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          float hot = uHeat * (1.05 - 0.45 * vLava.y) * (0.55 + 0.75 * grain) * smoothstep(0.4, 1.0, vLava.x + 0.2);
          totalEmissiveRadiance += here * mix(vec3(0.55, 0.02, 0.0), vec3(2.3, 0.42, 0.015), smoothstep(0.30, 1.15, hot)) * min(1.0, hot * 1.6);
          // Its light on the snow beside it, and on the slope from the fire above.
          totalEmissiveRadiance += (1.0 - here) * diffuseColor.rgb * vec3(1.0, 0.30, 0.06) * uHeat * (0.9 * exp(-max(0.0, ${(LOW + TOP + 0.02).toFixed(3)} - vAt.y) * 5.0) + 0.5 * vLava.x * smoothstep(uFlow + 0.05, uFlow - 0.05, vLava.y));`);
    };
    return part(g, m);
  }

  /** The red gate that stands in the lake. */
  private gate(): Group {
    const g = new Group(), red = matte('#e2371f', 0.55), black = matte('#1d1a22', 0.6);
    for (const s of [-1, 1]) {
      const post = part(new CylinderGeometry(0.011, 0.014, 0.2, 12), red, s * 0.07, 0.1); post.rotation.z = s * 0.06;
      g.add(post, part(new CylinderGeometry(0.017, 0.018, 0.025, 12), black, s * 0.078, 0.012));
    }
    g.add(part(new BoxGeometry(0.19, 0.014, 0.016), red, 0, 0.15), part(new BoxGeometry(0.014, 0.04, 0.012), red, 0, 0.175));
    for (let i = 0; i < 8; i++) { // the beam on top bends up at its ends
      const x = -0.112 + 0.032 * i, bend = 0.014 * (x / 0.11) ** 2;
      g.add(part(new BoxGeometry(0.034, 0.016, 0.026), red, x, 0.198 + bend), part(new BoxGeometry(0.036, 0.009, 0.034), black, x, 0.211 + bend));
    }
    g.position.set(0.26, LOW, 0.76); g.rotation.y = -0.12; g.scale.setScalar(1.15);
    return g;
  }

  /** A pagoda of five floors. */
  private pagoda(): Group {
    const g = new Group(), red = matte('#c93a28', 0.7), cream = matte('#f3e6cf', 0.9), roof = matte('#3a3f52', 0.6), gold = matte('#e0ae45', 0.35, 0.7);
    for (let i = 0; i < 5; i++) {
      const k = 1 - i * 0.12, y = i * 0.072;
      g.add(part(new BoxGeometry(0.092 * k, 0.045, 0.092 * k), cream, 0, y + 0.022), part(new BoxGeometry(0.098 * k, 0.009, 0.098 * k), red, 0, y + 0.042));
      for (const s of [-1, 1]) for (const q of [-1, 1]) g.add(part(new BoxGeometry(0.01, 0.045, 0.01), red, s * 0.045 * k, y + 0.022, q * 0.045 * k));
      const cap = part(new ConeGeometry(0.115 * k, 0.034, 4, 1), roof, 0, y + 0.061); cap.rotation.y = Math.PI / 4; g.add(cap);
    }
    g.add(part(new CylinderGeometry(0.003, 0.005, 0.1, 8), gold, 0, 0.42));
    g.position.set(-0.55, LOW, 0.70); g.rotation.y = 0.35; g.scale.setScalar(1.12);
    return g;
  }

  /** The glow over the crater. */
  private halo(): Mesh {
    const m = new Mesh(new PlaneGeometry(5, 5), new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: this.fire,
      vertexShader: 'varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec2 vQ; uniform float uHeat, uTime; void main() { float d = length(vQ * vec2(1.0, 0.85)); float k = uHeat * (0.9 + 0.1 * sin(uTime * 13.0) * sin(uTime * 7.3)); gl_FragColor = vec4((vec3(1.0, 0.34, 0.07) * exp(-d * 2.6) * 0.62 + vec3(0.6, 0.12, 0.05) * exp(-d * 1.0) * 0.30) * k * smoothstep(2.5, 1.6, d), 1.0); }',
    }));
    m.position.set(0, LOW + TOP + 0.1, -1.1);
    m.renderOrder = 0;
    return m;
  }

  update(dt: number, down: Vector3, _spin: Vector3, shake: number): void {
    this.energy = Math.min(1, this.energy * Math.exp(-dt / 5.5) + (shake > 0.05 ? shake * dt * 0.95 : 0));
    const power = Math.min(1, Math.max(0, (this.energy - 0.28) / 0.45));
    if (power > 0.35 && !this.awake) { this.awake = this.bang = true; for (let i = 0; i < 60; i++) this.throw(1.25); for (let i = 0; i < 7; i++) this.steam(1.5, 1); }
    if (power <= 0) this.awake = false;
    this.heat += (Math.max(power, 0.25 * Math.min(1, this.energy * 3)) - this.heat) * (1 - Math.exp(-dt * (power > this.heat ? 4 : 0.75)));
    this.flow = power > 0.05 ? Math.min(1.1, this.flow + dt * 0.20 * (0.4 + power)) : this.heat < 0.03 ? 0 : this.flow;
    this.fire.uHeat.value = this.heat; this.fire.uFlow.value = this.flow; this.fire.uTime.value += dt;
    this.owedRock += dt * 62 * power; while (this.owedRock > 1) { this.owedRock--; this.throw(0.75 + 0.35 * power); }
    this.owedAsh += dt * (1.6 + 9 * power); while (this.owedAsh > 1) { this.owedAsh--; this.steam(0.35 + 0.9 * power, power); }
    this.ash.glow = GLOW.setRGB(0.75, 0.20, 0.03).multiplyScalar(this.heat * 0.9);
    UP.copy(down).negate().normalize();
    this.ash.update(dt, UP, 0.10, 0.9);
    this.rocks.update(dt, down, (x, y, z) => { V.set(x, y, z).applyQuaternion(this.group.quaternion.clone().invert()); return V.y < LOW + (Math.hypot(V.x, V.z) < 1.08 ? slope(V.x, V.z) : -9); });
  }
  /** Whether it has just blown its top. */
  boom(): boolean { const b = this.bang; this.bang = false; return b; }

  private mouth(): Vector3 { const a = this.random() * 6.283, d = 0.045 * Math.sqrt(this.random()); return A.set(d * Math.cos(a), LOW + TOP - 0.06, BACK + d * Math.sin(a)).applyQuaternion(this.group.quaternion); }
  private throw(k: number): void {
    const r = this.random, a = r() * 6.283, out = 0.34 * r() ** 0.7 * k, p = this.mouth();
    V.set(out * Math.cos(a), (0.85 + 0.75 * r()) * k, out * Math.sin(a)).applyQuaternion(this.group.quaternion);
    p.addScaledVector(V, 0.09);
    this.rocks.add(p, V, 0.022 + 0.034 * r() ** 2, 1.5 + 1.1 * r(), HOT.setRGB(2.6, 0.75 + 0.65 * r(), 0.12), 1.55, 0.12);
  }
  private steam(k: number, dark: number): void {
    const r = this.random, p = this.mouth(), u = this.ash.mesh.material.uniforms;
    // White steam while it sleeps, brown ash when it does not.
    (u.uLight.value as Color).set('#f3effa').lerp(C.set('#a8928c'), Math.min(1, this.heat * 1.4)); (u.uDeep.value as Color).set('#a99fc6').lerp(C.set('#352a35'), Math.min(1, this.heat * 1.4)); u.uDense.value = 0.45 + 0.47 * Math.min(1, this.heat * 1.5);
    V.set((r() - 0.5) * 0.16 * k, (0.22 + 0.5 * r()) * k, (r() - 0.5) * 0.16 * k).applyQuaternion(this.group.quaternion);
    this.ash.puff(p, V, 0.035 + 0.05 * dark, 0.10 + 0.30 * dark * (0.7 + 0.6 * r()), 2.3 + 1.6 * r());
  }
}
const A = new Vector3(), V = new Vector3(), UP = new Vector3(), HOT = new Color(), GLOW = new Color(), C = new Color();
