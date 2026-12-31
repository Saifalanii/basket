import { AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, Color, ConeGeometry, CylinderGeometry, Group, Mesh, MeshStandardMaterial, Points, Quaternion, ShaderMaterial, TorusGeometry, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { dice, fuse, matte, part, type Toy } from './parts.ts';
import { Sparks } from './sparks.ts';

const FOOT = -1.13, TIP = 1.2, FIRST = FOOT + 0.42, SECOND = FOOT + 0.82, THIRD = FOOT + 1.95;
/** How far out the corners stand at a height. */
const wide = (y: number): number => 0.028 + 0.437 * Math.exp(-(y - FOOT) * 1.55) * Math.max(0, 1 - (y - FOOT) / 6);
/** How thick a leg is. */
const thick = (y: number): number => 0.155 * (1 - (y - FOOT) / (SECOND - FOOT)) + 0.075;
const LAMPS = 620;

/** The Eiffel Tower at night. Shaken, it sparkles all over with white lights, as it does in Paris on every hour. */
export class Tower implements Toy {
  readonly group = new Group();
  readonly up = new Vector3(0, 1, 0);
  /** How much it has been stirred, 0 to 1. */
  energy = 0;
  private lit = false;
  private lights = 0;
  private readonly iron = new MeshStandardMaterial({ color: '#b98a4e', roughness: 0.42, metalness: 0.55, emissive: '#ffa83a', emissiveIntensity: 0.3 });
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
        totalEmissiveRadiance *= uGold / 0.3 * (0.22 + 1.7 * exp(-from * 5.0));`);
    };
    const { places, body } = this.build();
    this.group.add(body, this.bulbs(places));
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

  private build(): { body: Group; places: Vector3[] } {
    const all = new Group(), { iron } = this, places: Vector3[] = [], pieces: Mesh[] = [];
    const bar = (a: Vector3, b: Vector3, k: number, lamps = 0) => {
      const long = a.distanceTo(b), m = part(new BoxGeometry(k, long, k), iron); m.position.copy(a).add(b).multiplyScalar(0.5);
      m.quaternion.copy(Q.setFromUnitVectors(Y, W.copy(b).sub(a).normalize())); pieces.push(m);
      for (let i = 0; i < lamps; i++) places.push(a.clone().lerp(b, (i + 0.5) / lamps));
    };
    const V = (x: number, y: number, z: number) => new Vector3(x, y, z);
    // The four legs, each a square mast of its own, up to the second floor.
    const steps: number[] = [];
    for (let i = 0; i <= 5; i++) steps.push(FOOT + 0.045 + (FIRST - 0.02 - FOOT - 0.045) * i / 5);
    for (let i = 1; i <= 5; i++) steps.push(FIRST + 0.03 + (SECOND - FIRST - 0.03) * i / 5);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const corners = steps.map((y) => { const w = wide(y), t = Math.min(thick(y), w * 0.86); return [V(sx * w, y, sz * w), V(sx * (w - t), y, sz * w), V(sx * (w - t), y, sz * (w - t)), V(sx * w, y, sz * (w - t))]; });
      for (let i = 0; i + 1 < corners.length; i++) for (let c = 0; c < 4; c++) {
        const d = (c + 1) % 4, a = corners[i], b = corners[i + 1];
        bar(a[c], b[c], 0.0135, c < 2 ? 2 : 1); bar(a[c], b[d], 0.0062, 1); bar(a[d], b[c], 0.0062); bar(b[c], b[d], 0.0075);
      }
      const w = wide(FOOT) - 0.075; all.add(part(new RoundedBoxGeometry(0.215, 0.10, 0.215, 3, 0.014), this.stone, sx * w, FOOT + 0.01, sz * w));
    }
    // One mast from there to the top.
    const n = 17, up = (i: number) => SECOND + 0.03 + (THIRD - SECOND - 0.03) * (1 - (1 - i / n) ** 1.25);
    for (let i = 0; i < n; i++) {
      const y = up(i), y2 = up(i + 1), a = wide(y), b = wide(y2);
      for (let c = 0; c < 4; c++) {
        const p = (w: number, h: number, k: number) => V(k % 4 === 0 || k % 4 === 3 ? w : -w, h, k % 4 < 2 ? w : -w);
        bar(p(a, y, c), p(b, y2, c), 0.012, 2); bar(p(a, y, c), p(b, y2, c + 1), 0.0055, 1); bar(p(a, y, c + 1), p(b, y2, c), 0.0055, 1); bar(p(b, y2, c), p(b, y2, c + 1), 0.0065);
      }
    }
    // The arches between the legs, with their lacework.
    const r = 0.262, foot = FIRST - 0.06 - r;
    for (let side = 0; side < 4; side++) {
      const face = new Group(), at = (a: number, k: number) => V(Math.cos(a) * k, foot + Math.sin(a) * k, 0), own: Mesh[] = [], keep = pieces.length;
      for (const [k, t] of [[r, 0.017], [r + 0.036, 0.012]]) { const m = part(new TorusGeometry(k, t / 2, 6, 40, Math.PI), iron); m.position.y = foot; own.push(m); }
      for (let i = 0; i < 26; i++) { const a = Math.PI * i / 26, b = Math.PI * (i + 1) / 26; bar(at(a, r), at(b, r + 0.036), 0.0045); bar(at(b, r), at(a, r + 0.036), 0.0045); }
      own.push(...pieces.splice(keep));
      face.add(...own); face.position.z = wide(FIRST - 0.12) + 0.004; const turn = new Group(); turn.add(face); turn.rotation.y = side * Math.PI / 2; all.add(turn);
    }
    // The floors, with their railings and a row of windows.
    const floor = (y: number, w: number, h: number, posts: number) => {
      all.add(part(new BoxGeometry(2 * w, h, 2 * w), iron, 0, y, 0), part(new BoxGeometry(2 * w + 0.028, 0.012, 2 * w + 0.028), iron, 0, y + h / 2, 0), part(new BoxGeometry(2 * w + 0.02, 0.01, 2 * w + 0.02), iron, 0, y - h / 2, 0));
      for (let c = 0; c < 4; c++) {
        const e = w + 0.012, p = (k: number, up: number) => W.set(k * e, y + h / 2 + up, e).applyAxisAngle(Y, c * Math.PI / 2).clone();
        bar(p(-1, 0.036), p(1, 0.036), 0.006, posts / 2);
        for (let i = 0; i < posts; i++) bar(p(2 * i / posts - 1, 0), p(2 * i / posts - 1, 0.036), 0.0045);
      }
    };
    floor(FIRST, wide(FIRST) + 0.022, 0.052, 22); floor(SECOND, wide(SECOND) + 0.02, 0.04, 14); floor(THIRD, 0.056, 0.03, 8);
    const cabin = part(new CylinderGeometry(0.036, 0.046, 0.075, 8), iron, 0, THIRD + 0.055), dome = part(new ConeGeometry(0.043, 0.05, 12), iron, 0, THIRD + 0.115);
    all.add(cabin, dome, part(new CylinderGeometry(0.004, 0.011, TIP - THIRD - 0.13, 8), iron, 0, (TIP + THIRD + 0.13) / 2));
    for (const y of [0.2, 0.25]) all.add(part(new CylinderGeometry(0.017, 0.017, 0.006, 10), iron, 0, THIRD + y));
    all.add(...pieces);
    // The square it stands on.
    all.add(part(new RoundedBoxGeometry(1.22, 0.10, 1.22, 4, 0.035), new MeshStandardMaterial({ color: '#14121c', roughness: 0.3, metalness: 0.2 }), 0, FOOT - 0.10), part(new RoundedBoxGeometry(1.12, 0.03, 1.12, 3, 0.012), this.stone, 0, FOOT - 0.045));
    const hedge = matte('#2f6b34', 0.95), r2 = this.random;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let i = 0; i < 5; i++) for (const flip of [0, 1]) {
      const a = 0.505, b = 0.17 + i * 0.077, k = 0.036 + 0.014 * r2(), m = part(new RoundedBoxGeometry(k * 2, k * 2, k * 2, 3, k * 0.8), hedge, sx * (flip ? b : a), FOOT - 0.03 + k * 0.9, sz * (flip ? a : b)); all.add(m);
    }
    return { body: fuse(all), places };
  }
  private readonly stone = matte('#cfc3b4', 0.9);

  /** Twenty thousand flash bulbs, less a few. */
  private bulbs(places: Vector3[]): Points {
    const r = this.random, g = new BufferGeometry(), at = new Float32Array(LAMPS * 3), who = new Float32Array(LAMPS * 2);
    for (let i = 0; i < LAMPS; i++) {
      const p = places[Math.floor(r() * places.length)], k = 1 + 0.012 / Math.max(0.05, Math.hypot(p.x, p.z));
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
const Y = new Vector3(0, 1, 0), W = new Vector3(), P = new Vector3(), Q = new Quaternion(), GOLD = new Color();
