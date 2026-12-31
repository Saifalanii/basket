import {
  AdditiveBlending, BackSide, BoxGeometry, CircleGeometry, CylinderGeometry, Group, InstancedMesh, LatheGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, Quaternion, ShaderMaterial, SphereGeometry, Vector2, Vector3,
} from 'three';
import { dice, fuse, glass, part, picture, type Toy } from './parts.ts';

/** The glass stands along y. */
const R = 0.5, HIGH = 0.72, FULL = 0.46;
const f = (x: number) => x.toFixed(4);
const BUBBLES = 26;

/** Something dark in a sealed canister. Shaken it wakes up and glows, and a Geiger counter with it; left alone it goes dark again. */
export class Toxic implements Toy {
  readonly group = new Group();
  readonly up = new Vector3(0, 1, 0);
  readonly beside = new Group();
  /** How awake it is, 0 to 1. */
  energy = 0;
  /** Which way the liquid's surface looks, as the canister sees it: it swings after gravity and beyond. */
  readonly level = new Vector3(0, 1, 0);
  private readonly swing = new Vector3();
  private readonly look: ShaderMaterial;
  private readonly lit = { value: 0 };
  private readonly bubbles: InstancedMesh;
  private readonly at: { p: Vector3; size: number; pace: number }[] = [];
  private readonly random = dice(17);
  private clock = 0;
  private due = 0;
  private next = 1;

  constructor() {
    const r = this.random;
    this.look = new ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uEye: { value: new Vector3() }, uLevel: { value: this.level }, uChurn: { value: 0 }, uLit: this.lit, uClock: { value: 0 } },
      vertexShader: 'varying vec3 vL; void main() { vL = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
varying vec3 vL; uniform vec3 uEye, uLevel; uniform float uChurn, uLit, uClock;
/** Threads that fold through each other. */
float threads(vec3 p) { return abs(dot(sin(p), cos(p.yzx))); }
void main() {
  vec3 dir = normalize(vL - uEye), p = vL;
  // Where the ray leaves the glass again.
  float a = dot(dir.xz, dir.xz), b = dot(p.xz, dir.xz), far = (-b + sqrt(max(0.0, b * b - a * (dot(p.xz, p.xz) - ${f(R * R)})))) / max(a, 1e-4);
  far = min(far, dir.y > 0.0 ? (${f(HIGH)} - p.y) / max(dir.y, 1e-4) : (-${f(HIGH)} - p.y) / min(dir.y, -1e-4));
  float n = dot(p, uLevel) - ${f(FULL)}, slope = dot(dir, uLevel), from = 0.0, to = far;
  float top = -n / (abs(slope) < 1e-4 ? 1e-4 : slope);
  bool surface = false;
  if (n > 0.0) { if (slope >= 0.0 || top > far) { gl_FragColor = vec4(vec3(0.10, 0.42, 0.04) * uLit * 0.35, 0.12 * uLit); return; } from = top; surface = true; } else if (slope > 0.0) to = min(far, top);
  float path = to - from, stepped = path / 16.0, t = from + stepped * (0.5 + 0.45 * (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5) - 0.5)), clear = 1.0;
  vec3 sum = vec3(0.0);
  for (int i = 0; i < 16; i++) {
    vec3 q = p + dir * t;
    float turn = uChurn * 0.5 + 1.6 * q.y, co = cos(turn), si = sin(turn);
    q.xz = mat2(co, si, -si, co) * q.xz;
    vec3 w = q * 6.2 + vec3(0.0, -uChurn * 0.9, uChurn * 0.35);
    w += 0.55 * sin(w.zxy * 1.7 + uChurn * 0.6);
    float vein = threads(w), fine = threads(w * 2.3 + 4.0);
    float glow = pow(max(0.0, 1.0 - vein * 1.25), 7.0) * (0.45 + 1.1 * (1.0 - min(1.0, fine))) + 0.10 * (1.0 - min(1.0, vein));
    // It wakes from the middle outwards, and there it is never quite asleep.
    float heart = length(vec3(q.xz, q.y * 0.75 + 0.05)), awake = smoothstep(heart * 0.9 - 0.12, heart * 0.9 + 0.28, uLit * 0.95) * uLit;
    float ember = 0.05 * smoothstep(0.42, 0.0, heart) * (0.75 + 0.25 * sin(uClock * 1.3));
    vec3 c = mix(vec3(0.05, 0.85, 0.05), vec3(0.72, 1.0, 0.22), clamp(glow * 1.3, 0.0, 1.0));
    sum += c * (glow * (awake * (26.0 + 14.0 * uLit) + ember * 9.0) + awake * (1.3 + 1.6 * uLit) + ember * 0.25) * clear * stepped;
    clear *= exp(-stepped * mix(4.6, 2.1, uLit));
    t += stepped;
  }
  // Thick, oily sludge: nearly black, with the light of the room on its skin.
  vec3 col = vec3(0.0025, 0.0045, 0.0025) + sum;
  if (surface) { vec3 s = p + dir * from; float ring = smoothstep(${f(R - 0.05)}, ${f(R)}, length(s - uLevel * dot(s, uLevel))); col += vec3(0.035, 0.045, 0.035) * (0.35 + ring) + vec3(0.25, 0.8, 0.1) * uLit * (0.18 + 0.5 * ring); }
  col += (vec3(0.05, 0.07, 0.05) + vec3(0.3, 0.9, 0.12) * uLit * 0.7) * smoothstep(0.018, 0.0, abs(n));
  gl_FragColor = vec4(col / (1.0 + 0.18 * col), 0.985);
  #include <colorspace_fragment>
}`,
    });
    const body = new CylinderGeometry(R, R, 2 * HIGH, 56, 1, true), liquid = new Mesh(body, this.look);
    liquid.onBeforeRender = (_r, _s, camera) => { this.look.uniforms.uEye.value.copy(camera.position).applyQuaternion(Q.copy(this.group.quaternion).invert()); };

    // Heavy steel, worn at the edges. What glows in the glass shines on it.
    const shines = (m: MeshStandardMaterial) => {
      m.onBeforeCompile = (s) => {
        s.uniforms.uLit = this.lit;
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt, vOut;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position; vOut = normal;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt, vOut; uniform float uLit;')
          .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
            vec3 way = vec3(0.0, clamp(vAt.y, -0.6, 0.6), 0.0) - vAt; float off = length(way);
            totalEmissiveRadiance += vec3(0.22, 0.95, 0.10) * uLit * 2.6 * max(0.0, dot(normalize(vOut), way / off) + 0.12) * exp(-max(0.0, off - 0.5) * 3.2);`);
      };
      return m;
    };
    const steel = shines(new MeshStandardMaterial({ color: '#5b5d63', roughness: 0.42, metalness: 0.75, envMapIntensity: 2.2 }));
    const dark = shines(new MeshStandardMaterial({ color: '#23242a', roughness: 0.6, metalness: 0.4, envMapIntensity: 1.5 }));
    const stripes = shines(new MeshStandardMaterial({ roughness: 0.6, map: picture(1024, 64, (c) => {
      c.fillStyle = '#e8a90c'; c.fillRect(0, 0, 1024, 64); c.fillStyle = '#17150f';
      for (let i = -1; i < 17; i++) { c.beginPath(); c.moveTo(i * 64, 64); c.lineTo(i * 64 + 32, 64); c.lineTo(i * 64 + 80, 0); c.lineTo(i * 64 + 48, 0); c.fill(); }
      // Scraped and scuffed.
      for (let i = 0; i < 260; i++) { c.globalAlpha = 0.15 + 0.5 * r(); c.fillStyle = r() < 0.6 ? '#5d5348' : '#2c2620'; const w = 2 + 22 * r() ** 3; c.fillRect(r() * 1024, r() < 0.5 ? r() * 9 : 64 * r(), w, 1 + 4 * r() ** 2); }
      c.globalAlpha = 1;
    }) }));
    const still = new Group(), lathe = (at: number[][]) => new LatheGeometry(at.map(([x, y]) => new Vector2(x, y)), 72);
    const cap = [[0.44, HIGH - 0.05], [0.585, HIGH - 0.05], [0.61, HIGH - 0.025], [0.61, HIGH + 0.045], [0.595, HIGH + 0.06]];
    const lid = [[0.595, HIGH + 0.2], [0.61, HIGH + 0.215], [0.61, HIGH + 0.27], [0.58, HIGH + 0.3], [0.40, HIGH + 0.31], [0.385, HIGH + 0.33], [0.385, HIGH + 0.38], [0.36, HIGH + 0.40], [0, HIGH + 0.40]];
    for (const s of [1, -1]) {
      const turned = (at: number[][]) => (s > 0 ? at : at.map(([x, y]) => [x, -y]).reverse());
      still.add(part(lathe(turned(cap)), steel), part(lathe(turned(lid)), steel));
      still.add(part(new CylinderGeometry(0.595, 0.595, 0.14, 72, 1, true), stripes, 0, s * (HIGH + 0.13)));
      still.add(part(new CylinderGeometry(0.505, 0.505, 0.03, 60, 1, true), dark, 0, s * (HIGH - 0.06)));
      for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; still.add(part(new CylinderGeometry(0.032, 0.032, 0.03, 6), dark, 0.49 * Math.cos(a), s * (HIGH + 0.315), 0.49 * Math.sin(a))); }
    }
    // Four bars protect the glass.
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.62;
      still.add(part(new CylinderGeometry(0.03, 0.03, 2 * HIGH, 14), steel, 0.565 * Math.cos(a), 0, 0.565 * Math.sin(a)));
      for (const y of [-HIGH + 0.02, HIGH - 0.02]) still.add(part(new BoxGeometry(0.09, 0.07, 0.09), dark, 0.565 * Math.cos(a), y, 0.565 * Math.sin(a)));
    }
    const whole = fuse(still);
    // The warning sign, on the lid and on a plate in front.
    const sign = new MeshStandardMaterial({ roughness: 0.55, transparent: true, map: picture(256, 256, (c) => {
      c.translate(128, 128); c.fillStyle = '#e8a90c'; c.beginPath(); c.arc(0, 0, 124, 0, 7); c.fill(); c.strokeStyle = c.fillStyle = '#17150f'; c.lineWidth = 7; c.beginPath(); c.arc(0, 0, 112, 0, 7); c.stroke();
      for (let i = 0; i < 3; i++) { const a = Math.PI / 6 + (i * Math.PI * 2) / 3; c.beginPath(); c.arc(0, 0, 90, a, a + Math.PI / 3); c.arc(0, 0, 30, a + Math.PI / 3, a, true); c.fill(); }
      c.beginPath(); c.arc(0, 0, 19, 0, 7); c.fill();
      for (let i = 0; i < 90; i++) { c.globalAlpha = 0.2 + 0.4 * r(); c.fillStyle = r() < 0.5 ? '#b8860f' : '#6d5a35'; const a = r() * 7, d = 124 * r() ** 0.4; c.fillRect(d * Math.cos(a), d * Math.sin(a), 1 + 9 * r() ** 3, 1 + 3 * r()); }
      c.globalAlpha = 1;
    }) });
    whole.add(part(new CircleGeometry(0.31, 40).rotateX(-Math.PI / 2), sign, 0, HIGH + 0.403));
    const plate = new Mesh(new CylinderGeometry(R + 0.012, R + 0.012, 0.34, 20, 1, true, -0.34, 0.68), sign);
    plate.position.y = -0.36; plate.renderOrder = 6;

    this.bubbles = new InstancedMesh(new SphereGeometry(1, 10, 8), new MeshBasicMaterial({ color: '#b6ff5a', transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false }), BUBBLES);
    this.bubbles.renderOrder = 4; this.bubbles.frustumCulled = false;
    for (let i = 0; i < BUBBLES; i++) { const a = r() * 7, d = (R - 0.05) * Math.sqrt(r()); this.at.push({ p: new Vector3(d * Math.cos(a), (r() * 2 - 1) * HIGH * 0.95, d * Math.sin(a)), size: 0.007 + 0.018 * r() ** 2, pace: 0.5 + r() }); }

    const back = new Mesh(body, glass('#c9d6c4', BackSide, 0.35)), front = new Mesh(new CylinderGeometry(R + 0.008, R + 0.008, 2 * HIGH, 56, 1, true), glass('#dfe8dc'));
    back.renderOrder = 1; liquid.renderOrder = 3; front.renderOrder = 5;
    this.group.add(whole, back, liquid, this.bubbles, front, plate);

    // Its light on the wall behind and on the ground.
    const halo = (w: number, k: number, squash: number) => new Mesh(new PlaneGeometry(w, w), new ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uLit: this.lit },
      vertexShader: 'varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec2 vQ; uniform float uLit; void main() { float d = length(vQ * vec2(1.0, ${f(squash)})), e = smoothstep(${f(w / 2)}, ${f(w / 3)}, max(abs(vQ.x), abs(vQ.y))); gl_FragColor = vec4(vec3(0.10, 0.58, 0.06), uLit * ${f(k)} * exp(-d * d * 0.8) * e); }`,
    }));
    const wall = halo(9, 0.92, 0.75), ground = halo(5, 0.5, 1);
    wall.position.set(0, 0.05, -1.7);
    ground.rotation.x = -Math.PI / 2; ground.position.y = -HIGH - 0.395;
    this.beside.add(wall, ground);
    this.draw();
  }

  update(dt: number, down: Vector3, spin: Vector3, shake: number): void {
    this.clock += dt;
    this.energy = Math.min(1, this.energy * Math.exp(-dt / 4.5) + (shake > 0.05 ? shake * dt * 2.4 : 0));
    this.lit.value += (this.energy - this.lit.value) * (1 - Math.exp(-dt * 7));
    const u = this.look.uniforms;
    u.uClock.value = this.clock;
    Q.copy(this.group.quaternion).invert();
    // Thick stuff: it swings slowly, and comes to rest soon. Turning the canister drags it along.
    const goal = A.copy(down).multiplyScalar(-1).applyQuaternion(Q).normalize();
    this.swing.addScaledVector(B.subVectors(goal, this.level), 46 * dt).multiplyScalar(Math.exp(-dt * 4.5));
    // Turned right over there is no shorter way down: it has to choose a side.
    if (goal.dot(this.level) < -0.95) this.swing.addScaledVector(B.set(this.level.y, -this.level.x, 0.3), 12 * dt);
    this.level.addScaledVector(this.swing, dt).normalize();
    u.uChurn.value += dt * (0.10 + 2.6 * this.lit.value + 0.25 * Math.min(4, spin.length()));
    const o = O, { at, level } = this;
    at.forEach((b, i) => {
      b.p.addScaledVector(level, dt * b.pace * (0.03 + 0.55 * this.lit.value));
      const out = Math.hypot(b.p.x, b.p.z), most = R - 0.035;
      if (out > most) { b.p.x *= most / out; b.p.z *= most / out; }
      // Through the surface, or against a lid: a new one starts at the other end.
      if (b.p.dot(level) > FULL - 0.02 || Math.abs(b.p.y) > HIGH - 0.02) {
        const a = this.random() * 7, d = most * Math.sqrt(this.random());
        b.p.set(d * Math.cos(a), level.y >= 0 ? -HIGH + 0.03 : HIGH - 0.03, d * Math.sin(a));
        if (Math.abs(level.y) < 0.4) b.p.set(-level.x * most * 0.95, (this.random() * 2 - 1) * HIGH * 0.9, -level.z * most * 0.95);
      }
      o.position.copy(b.p); o.scale.setScalar(b.size); o.updateMatrix(); this.bubbles.setMatrixAt(i, o.matrix);
    });
    this.draw();
    // Radiation comes at random: now and then while it sleeps, in a rattle when it is awake.
    this.due += dt * (0.7 + 26 * this.lit.value ** 1.5);
  }

  /** Whether the counter clicks now. */
  clicks(): boolean {
    if (this.due < this.next) return false;
    this.due = 0;
    this.next = Math.min(4, -Math.log(1 - 0.999 * this.random()));
    return true;
  }

  private draw(): void {
    this.bubbles.instanceMatrix.needsUpdate = true;
    (this.bubbles.material as MeshBasicMaterial).opacity = 0.85 * this.lit.value;
  }
}
const A = new Vector3(), B = new Vector3(), Q = new Quaternion(), O = new Object3D();
