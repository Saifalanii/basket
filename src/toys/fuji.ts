import { AdditiveBlending, BufferAttribute, CircleGeometry, Color, CylinderGeometry, DoubleSide, Group, LatheGeometry, Mesh, MeshStandardMaterial, ObjectSpaceNormalMap, PlaneGeometry, ShaderMaterial, Vector2, Vector3 } from 'three';
import { noise } from '../render/beach.ts';
import { dice, fuse, matte, painted, part, photo, shapes, type Toy } from './parts.ts';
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
  readonly loaded: Promise<void>;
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
    const still = new Group();
    // The lake and the foot.
    const rim = [[0, LOW - 0.27], [1.06, LOW - 0.27], [1.09, LOW - 0.25], [1.09, LOW - 0.2], [1.05, LOW - 0.17], [1.05, LOW - 0.05], [1.09, LOW - 0.02], [1.09, LOW + 0.01], [1.06, LOW + 0.025], [1.03, LOW + 0.01], [1.03, LOW - 0.02]];
    still.add(part(new LatheGeometry(rim.map(([x, y]) => new Vector2(x, y)), 96), new MeshStandardMaterial({ color: '#121116', roughness: 0.36, envMapIntensity: 1.8 })));
    const gold = matte('#d8a43a', 0.35, 0.7);
    still.add(part(new CylinderGeometry(1.053, 1.053, 0.018, 96, 1, true), gold, 0, LOW - 0.11));
    const lake = part(new CircleGeometry(1, 60).rotateX(-Math.PI / 2), new MeshStandardMaterial({ color: '#1f7fa8', roughness: 0.10, metalness: 0.15, envMapIntensity: 3 }), 0.27, LOW - 0.004, 0.76);
    lake.scale.set(0.44, 1, 0.205); lake.rotation.y = 0.2;
    still.add(lake);
    this.group.add(fuse(still));

    this.ash.mesh.renderOrder = 6;
    this.beside.add(this.ash.mesh, this.rocks.points, this.halo());
    this.loaded = typeof document === 'undefined' ? Promise.resolve() : this.load().catch(() => { /* its foot alone, without a connection */ });
  }

  /** The mountain in its meadow, with the trees and houses round it. Made in Blender (tools/fuji.py). */
  private async load(): Promise<void> {
    const [[land], small, colour, facing] = await Promise.all([shapes('fuji-land', 1), painted('fuji'), photo('fuji-land'), photo('fuji-facing', false)]);
    const g = land.geometry, at = g.attributes.position, lava: number[] = [];
    for (let i = 0; i < at.count; i++) {
      const x = at.getX(i), z = at.getZ(i) - BACK, r = Math.hypot(x, z), t = r / R, a = Math.atan2(z, x);
      let run = 0;
      RUNS.forEach((way, k) => {
        const bend = way + 0.34 * (noise(t * 5 + k * 9, k * 3) - 0.5) * Math.min(1, t * 4) + 0.10 * Math.sin(t * 21 + k), off = Math.abs(Math.atan2(Math.sin(a - bend), Math.cos(a - bend))) * Math.max(0.09, r), wide = (0.017 + 0.022 * t) * (0.7 + 0.8 * noise(t * 13 + k * 5, 2));
        run = Math.max(run, Math.min(1, Math.max(0, 1.6 - off / wide)) * (t < [0.82, 0.74, 0.60, 0.68, 0.5][k] ? 1 : 0));
      });
      lava.push(t < CRATER * 0.95 ? 1 : run, t < CRATER ? 0 : (t - CRATER) / 0.75);
    }
    g.setAttribute('aLava', new BufferAttribute(new Float32Array(lava), 2));
    const m = new MeshStandardMaterial({ map: colour, normalMap: facing, normalMapType: ObjectSpaceNormalMap, roughness: 0.95 });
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
    this.group.add(part(g, m), part(small, new MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: DoubleSide })));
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
