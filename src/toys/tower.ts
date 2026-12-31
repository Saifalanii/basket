import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, CylinderGeometry, DoubleSide, Group, Mesh, MeshStandardMaterial, Points, Quaternion, ShaderMaterial, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { dice, matte, painted, part, type Toy } from './parts.ts';
import { Sparks } from './sparks.ts';

const FOOT = -1.13, TIP = 1.2, FIRST = FOOT + 0.42, SECOND = FOOT + 0.82, THIRD = FOOT + 1.95;
const LAMPS = 620;

/** The Eiffel Tower at night. Shaken, it sparkles all over with white lights, as it does in Paris on every hour. */
export class Tower implements Toy {
  readonly group = new Group();
  readonly up = new Vector3(0, 1, 0);
  readonly loaded: Promise<void>;
  /** How much it has been stirred, 0 to 1. */
  energy = 0;
  private lit = false;
  private lights = 0;
  private readonly iron = new MeshStandardMaterial({ vertexColors: true, roughness: 0.46, metalness: 0.35, emissive: '#ffb04a', emissiveIntensity: 0.3 });
  private readonly look = { uTime: { value: 0 }, uOn: { value: 0 }, uHigh: { value: 1 }, uGold: { value: 0.3 } };
  private readonly beams = new Group();
  private readonly beam: ShaderMaterial;
  private readonly sparks = new Sparks(150, true);
  private readonly random = dice(89);
  private due = 0;
  private said = 0;

  constructor() {
    this.iron.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.look);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vHigh;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvHigh = position.y;');
      // Lamps at its feet and on every floor shine up through the iron.
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHigh; uniform float uGold, uTime, uOn;').replace('#include <emissivemap_fragment>', `
        float from = vHigh < ${FIRST.toFixed(3)} ? vHigh - ${FOOT.toFixed(3)} : vHigh < ${SECOND.toFixed(3)} ? vHigh - ${FIRST.toFixed(3)} : (vHigh - ${SECOND.toFixed(3)}) * 0.55;
        totalEmissiveRadiance *= uGold / 0.3 * (0.12 + 1.5 * exp(-from * 5.0)) * min(2.4, dot(vColor.rgb, vec3(0.5, 0.4, 0.1)) * 7.5);`);
    };
    // The black square it stands on.
    this.group.add(part(new RoundedBoxGeometry(1.22, 0.10, 1.22, 4, 0.035), new MeshStandardMaterial({ color: '#14121c', roughness: 0.3, metalness: 0.2 }), 0, FOOT - 0.10), part(new RoundedBoxGeometry(1.14, 0.03, 1.14, 3, 0.012), matte('#cfc3b4', 0.9), 0, FOOT - 0.0455));
    this.loaded = typeof document === 'undefined' ? Promise.resolve() : this.load().catch(() => { /* the square alone, without a connection */ });
    this.beam = new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, side: 2, uniforms: { uOn: { value: 0 } },
      vertexShader: 'varying float vK; varying vec3 vN, vV; void main() { vK = uv.y; vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -p.xyz; gl_Position = projectionMatrix * p; }',
      fragmentShader: 'varying float vK; varying vec3 vN, vV; uniform float uOn; void main() { float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.6); gl_FragColor = vec4(vec3(1.0, 0.93, 0.74) * edge * uOn * 0.42 * pow(vK, 1.7), 1.0); }',
    });
    const cone = new CylinderGeometry(0.004, 0.19, 1.7, 28, 1, true).translate(0, -0.85, 0);
    for (const s of [-1, 1]) { const m = new Mesh(cone, this.beam); m.rotation.z = s * (Math.PI / 2 + 0.06); m.renderOrder = 7; this.beams.add(m); }
    this.beams.position.y = THIRD + 0.075;
    this.group.add(this.beams, this.sparks.points);
  }

  /** The iron, the feet and the park, made in Blender (tools/tower.py). */
  private async load(): Promise<void> {
    const [iron, park] = await Promise.all([painted('tower'), painted('tower-park')]);
    this.group.add(part(iron, this.iron), part(park, new MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: DoubleSide })), this.bulbs(iron.attributes.position as BufferAttribute));
  }

  /** Twenty thousand flash bulbs, less a few. */
  private bulbs(iron: BufferAttribute): Points {
    const r = this.random, g = new BufferGeometry(), at = new Float32Array(LAMPS * 3), who = new Float32Array(LAMPS * 2);
    for (let i = 0; i < LAMPS; i++) {
      const p = P.fromBufferAttribute(iron, Math.floor(r() * iron.count)), k = 1 + 0.012 / Math.max(0.05, Math.hypot(p.x, p.z));
      at.set([p.x * k, p.y, p.z * k], i * 3); who.set([r(), r()], i * 2);
    }
    g.setAttribute('position', new BufferAttribute(at, 3)); g.setAttribute('aWho', new BufferAttribute(who, 2));
    const m = new Points(g, new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: this.look,
      vertexShader: `attribute vec2 aWho; uniform float uTime, uOn, uHigh; varying float vK;
        void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p;
          // Each one flashes for a moment and is dark for longer.
          float t = uTime * (1.5 + 1.8 * aWho.y) + aWho.x * 31.0, n = fract(sin(floor(t) * 12.9 + aWho.x * 78.2) * 43758.5), flash = exp(-fract(t) * 7.0) * step(1.0 - 0.75 * uOn, n);
          vK = flash * min(1.0, uOn * 3.0); gl_PointSize = (0.05 + 0.075 * aWho.y * flash) * uHigh * projectionMatrix[1][1] * 0.5 / -p.z * step(0.01, vK); }`,
      fragmentShader: `varying float vK; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float d = length(q), k = pow(max(0.0, 1.0 - d), 3.0) * 1.5 + smoothstep(0.24, 0.05, d) + pow(max(0.0, 1.0 - abs(q.x)) * max(0.0, 1.0 - abs(q.y) * 14.0) + max(0.0, 1.0 - abs(q.y)) * max(0.0, 1.0 - abs(q.x) * 14.0), 2.0) * 0.6;
        gl_FragColor = vec4(vec3(1.0, 0.96, 0.86) * k * vK, 1.0); }`,
    }));
    m.frustumCulled = false; m.renderOrder = 8;
    const size = new Vector3();
    m.onBeforeRender = (renderer) => { renderer.getDrawingBufferSize(size as never); this.look.uHigh.value = size.y; };
    return m;
  }

  update(dt: number, down: Vector3, _spin: Vector3, shake: number): void {
    const { look } = this;
    this.energy = shake > 0.1 ? Math.min(1, this.energy + Math.min(1, shake * 2) * dt * 0.62) : Math.max(0, this.energy - dt * 0.095);
    if (!this.lit && this.energy > 0.55) { this.lit = true; this.said++; for (let i = 0; i < 60; i++) this.spark(1.1); }
    if (this.lit && this.energy < 0.12) this.lit = false;
    const goal = this.lit ? 1 : Math.min(0.45, this.energy * 0.8);
    this.lights += (goal - this.lights) * (1 - Math.exp(-dt * (goal > this.lights ? 3.5 : 1.2)));
    look.uTime.value += dt; look.uOn.value = this.lights < 0.01 ? 0 : this.lights;
    look.uGold.value = 0.30 + 0.55 * this.lights;
    this.beam.uniforms.uOn.value = this.lit || this.lights > 0.5 ? this.lights : 0;
    this.beams.visible = this.beam.uniforms.uOn.value > 0.01;
    this.beams.rotation.y += dt * 0.9;
    if (this.lit) for (this.due += dt * 16 * this.lights; this.due > 1; this.due--) this.spark(0.5);
    this.sparks.update(dt, P.copy(down).applyQuaternion(Q.copy(this.group.quaternion).invert()));
  }
  private spark(k: number): void {
    const r = this.random, a = r() * 6.283, o = Math.sqrt(r()) * 0.55 * k;
    this.sparks.add(P.set(0, TIP - 0.02, 0), W.set(Math.cos(a) * o, (0.35 + 0.7 * r()) * k, Math.sin(a) * o), 0.04 + 0.05 * r(), 1.1 + 1.1 * r(), GOLD.set(r() < 0.7 ? '#ffe000' : '#fff2b0'), 0.75, 0.9);
  }
  /** How much it sparkles, for the bells. */
  get sparkle(): number { return this.lights; }
  /** Whether all its lights have just come on. */
  shimmer(): boolean { if (!this.said) return false; this.said--; return true; }
}
const W = new Vector3(), P = new Vector3(), Q = new Quaternion(), GOLD = new Color();
