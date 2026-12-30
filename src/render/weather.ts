import {
  BufferAttribute, BufferGeometry, CustomBlending, DoubleSide, DynamicDrawUsage, FramebufferTexture, LinearFilter, Mesh, OneFactor, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, type Camera, type Texture, type Vector3, type WebGLRenderer,
} from 'three';
import { Fog } from './fog.ts';
import { BALL_R, RIM, RIM_R, RIM_TUBE, ROOM } from '../physics/dimensions.ts';

/** Seconds a bolt can be seen, and how much weaker the light is for whoever asked their phone for less motion. */
const BOLT = 0.42, GENTLE = 0.3;
const SEGMENTS = 150, ARCS = 7;

/** Sparks and lightning: short glowing lines that face the screen. */
class Sparks {
  private readonly at = new Float32Array(SEGMENTS * 12);
  private readonly along = new Float32Array(SEGMENTS * 16);
  private readonly geometry = new BufferGeometry();
  readonly mesh: Mesh<BufferGeometry, ShaderMaterial>;
  private n = 0;

  constructor() {
    const index: number[] = [];
    for (let i = 0; i < SEGMENTS; i++) index.push(4 * i, 4 * i + 1, 4 * i + 2, 4 * i + 2, 4 * i + 1, 4 * i + 3);
    this.geometry.setIndex(index);
    this.geometry.setAttribute('position', new BufferAttribute(this.at, 3).setUsage(DynamicDrawUsage));
    this.geometry.setAttribute('aAlong', new BufferAttribute(this.along, 4).setUsage(DynamicDrawUsage));
    this.mesh = new Mesh(this.geometry, new ShaderMaterial({
      transparent: true, depthWrite: false, side: DoubleSide, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneFactor,
      uniforms: { uGlow: { value: 1 } },
      vertexShader: 'attribute vec4 aAlong; varying vec4 vA; void main() { vA = aAlong; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      // How far from the line, in widths of its halo: x along it, y across, z its length, w its brightness.
      fragmentShader: `varying vec4 vA; uniform float uGlow;
        void main() {
          float d = length(vec2(vA.x - clamp(vA.x, 0.0, vA.z), vA.y)), core = smoothstep(0.12, 0.04, d), halo = pow(max(0.0, 1.0 - d), 2.6);
          vec3 c = vec3(0.10, 0.52, 0.75) * halo * 0.75 + vec3(0.85, 0.95, 1.0) * core;
          gl_FragColor = vec4(min(c, 1.0) * vA.w * uGlow, 0.0);
        }`,
    }));
    this.mesh.frustumCulled = false;
  }

  clear(): void { this.n = 0; }

  line(ax: number, ay: number, az: number, bx: number, by: number, bz: number, wide: number, bright: number): void {
    if (this.n >= SEGMENTS) return;
    const { at, along } = this, i = this.n++;
    const long = Math.hypot(bx - ax, by - ay) || 1e-4, x = ((bx - ax) / long) * wide, y = ((by - ay) / long) * wide;
    for (let k = 0; k < 4; k++) {
      const end = k > 1, side = k % 2 ? 1 : -1;
      at.set([(end ? bx + x : ax - x) - y * side, (end ? by + y : ay - y) + x * side, end ? bz : az], (i * 4 + k) * 3);
      along.set([end ? long / wide + 1 : -1, side, long / wide, bright], (i * 4 + k) * 4);
    }
  }

  done(): void {
    this.geometry.setDrawRange(0, this.n * 6);
    this.geometry.attributes.position.needsUpdate = this.geometry.attributes.aAlong.needsUpdate = true;
    this.mesh.visible = this.n > 0;
  }
}

const RAIN = /* glsl */ `
varying vec2 vUv;
uniform sampler2D uSeen, uFog, uFrost; uniform vec2 uSize; uniform float uTime, uStorm, uFlash, uRain, uFoggy, uCold;
float h1(float n) { return fract(sin(n * 91.345) * 47453.5453); }
vec3 h3(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
float soft(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(h3(i).x, h3(i + vec2(1, 0)).x, f.x), mix(h3(i + vec2(0, 1)).x, h3(i + vec2(1, 1)).x, f.x), f.y); }
/** A drop: the way from its middle in radii, and how much of it covers this point. */
void drop(vec2 d, float r, inout vec3 best) {
  float l = length(d) / max(r, 1e-4), a = smoothstep(1.0, 0.86, l);
  if (a > best.z) best = vec3(d / max(r, 1e-4), a);
}
/** Drops that hit the glass, stay for a while and dry up. */
void still(vec2 p, float size, float seed, float share, inout vec3 best) {
  vec2 q = p / size, c = floor(q);
  vec3 h = h3(c + seed);
  float room = smoothstep(0.0, 0.07, share - h.z); // the more it rains, the more of them there are
  if (room <= 0.0) return;
  float t = fract(uTime * (0.05 + 0.07 * h.x) + h.y), turn = floor(uTime * (0.05 + 0.07 * h.x) + h.y);
  vec3 k = h3(c + seed + turn * 7.3);
  vec2 d = q - c - 0.5 - (k.xy - 0.5) * 0.5;
  d.y *= 0.9 - 0.12 * k.z; d.x += 0.05 * sin(d.y * 14.0 + k.x * 6.0);
  drop(d, room * (0.09 + 0.17 * k.z * k.z) * smoothstep(0.0, 0.015, t) * (1.0 - smoothstep(0.6, 1.0, t)), best);
}
/** Drops that run down in fits and starts, and leave beads behind. */
void running(vec2 p, float wide, float seed, float share, inout vec3 best) {
  float col = floor(p.x / wide), a = h1(col + seed), b = h1(col * 1.7 + seed + 4.0);
  float t = uTime * (0.10 + 0.09 * b) + a * 9.0, turn = floor(t), f = fract(t);
  float gone = f + 0.055 * sin(f * 6.283 * 3.0) * smoothstep(0.0, 0.2, f) * smoothstep(1.0, 0.8, f);
  float c = h1(col + turn * 3.1 + seed), y = 1.12 - 1.3 * gone;
  float room = smoothstep(0.0, 0.1, share - c);
  if (room <= 0.0) return;
  float bend = 0.08 * sin(p.y * 17.0 + c * 40.0) + 0.04 * sin(p.y * 41.0 + c * 11.0);
  vec2 d = vec2(p.x / wide - col - 0.5 - (c - 0.36) * 0.34 - bend, (p.y - y) / wide);
  float up = d.y;
  drop(vec2(d.x, d.y * (d.y > 0.0 ? 0.62 : 0.95)), room * (0.18 + 0.06 * b), best);
  if (up > 0.2) {
    float step_ = 0.42, n = floor((p.y / wide) / step_);
    vec3 k = h3(vec2(col + seed, n));
    float left = 1.0 - smoothstep(0.0, 5.5, up);
    drop(vec2(d.x - (k.x - 0.5) * 0.12, p.y / wide - (n + 0.5 + (k.y - 0.5) * 0.4) * step_), (0.05 + 0.09 * k.z) * left * room, best);
  }
}
void main() {
  vec2 p = vec2(vUv.x * uSize.x / uSize.y, vUv.y);
  vec3 b = vec3(0.0);
  if (uRain > 0.0) {
    float mid = smoothstep(0.1, 0.9, uRain), big = smoothstep(0.4, 1.0, uRain);
    still(p, 0.030, 3.0, 0.52 * smoothstep(0.0, 0.6, uRain), b); still(p + 0.013, 0.052, 17.0, 0.49 * mid, b); still(p + 0.031, 0.095, 41.0, 0.41 * big, b);
    running(p, 0.062, 5.0, 0.8 * big, b); running(p + 0.023, 0.088, 29.0, 0.8 * big, b);
  }
  vec3 seen = texture2D(uSeen, vUv).rgb;
  // The night, deepest at the edges. Lightning turns it into day.
  vec2 e = vUv - vec2(0.5, 0.55);
  vec3 night = mix(vec3(1.0), vec3(0.40, 0.46, 0.66) * (1.0 - 0.75 * dot(e, e)), uStorm);
  vec3 dark = seen * night, day = seen * vec3(1.02, 1.08, 1.15) + vec3(0.10, 0.14, 0.20);
  vec3 col = mix(dark, day, uFlash);
  if (b.z > 0.0) {
    // A drop is a tiny lens and shows everything behind it, small and upside down.
    vec2 at = vUv - b.xy * vec2(uSize.y / uSize.x, 1.0) * 0.075;
    float l = length(b.xy);
    vec3 lens = texture2D(uSeen, clamp(at, 0.002, 0.998)).rgb;
    lens = mix(lens * mix(night, vec3(1.0), 0.30), lens + vec3(0.2, 0.24, 0.3), uFlash);
    lens *= 1.0 - 0.55 * smoothstep(0.55, 1.0, l) * smoothstep(-0.7, 0.8, b.y);
    lens += vec3(0.50, 0.60, 0.75) * smoothstep(0.62, 0.95, l) * smoothstep(-0.1, -0.9, b.y) * (0.35 + uFlash);
    lens += vec3(0.95) * smoothstep(0.26, 0.12, distance(b.xy, vec2(-0.32, 0.44)));
    col = mix(col, lens, b.z);
  }
  if (uFoggy > 0.0) {
    // Breath on cold glass: a million tiny drops that blur what is behind them and glow a little.
    float f = texture2D(uFog, vUv).r;
    vec2 q = p * 9.0;
    float cloud = soft(q) * 0.6 + soft(q * 2.7 + 4.0) * 0.4, thick = smoothstep(0.02, 0.98, f * 1.25 + (cloud - 0.5) * 0.5 * smoothstep(0.0, 0.15, f) * (1.4 - f));
    // It is only a film, so a wiped edge has no depth: the mist just thins out into finer and fewer drops.
    float speck = soft(p * 430.0) * 0.55 + soft(p * 190.0 + 7.0) * 0.45;
    thick *= mix(smoothstep(speck - 0.65, speck + 0.5, thick * 1.2), 1.0, smoothstep(0.6, 1.0, thick));
    if (thick > 0.0) {
      vec3 sum = vec3(0.0); float turn = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715)))) * 6.283;
      for (int i = 0; i < 12; i++) {
        float a = turn + float(i) * 2.39996, r = sqrt((float(i) + 0.5) / 12.0) * 0.045 * thick;
        sum += texture2D(uSeen, clamp(vUv + r * vec2(cos(a) * uSize.y / uSize.x, sin(a)), 0.002, 0.998)).rgb;
      }
      float fine = soft(p * 420.0);
      vec3 mist = mix(sum / 12.0, vec3(0.86, 0.89, 0.95), 0.66 + 0.05 * cloud) + (fine - 0.5) * 0.018;
      col = mix(col, mist, thick * 0.97);
    }
  }
  if (uCold > 0.0) {
    // Frost grows in from the edge of the glass, furthest where its needles are.
    vec2 e = min(vUv, 1.0 - vUv) * vec2(uSize.x / uSize.y, 1.0);
    float g = dot(texture2D(uFrost, p * 1.35 + vec2(0.1, 0.37)).rgb, vec3(0.333)), near_ = -log(exp(-e.x * 26.0) + exp(-e.y * 26.0)) / 26.0;
    // It leaves the score and the pause button at the top and the clock and the coins at the bottom alone.
    vec2 q = vec2(abs(vUv.x - 0.5) * 2.0, vUv.y);
    float words = max(smoothstep(0.62, 0.40, q.x) * smoothstep(0.80, 0.86, q.y), smoothstep(0.16, 0.10, q.y) * smoothstep(0.99, 0.90, q.x));
    words = max(words, smoothstep(0.085, 0.05, distance(vUv * vec2(uSize.x / uSize.y, 1.0), vec2(0.062, 0.955))));
    float ice = smoothstep(0.0, 0.03, uCold * (0.034 + (g - 0.42) * 0.075) - near_) * (1.0 - 0.9 * words);
    if (ice > 0.0) {
      vec3 behind = texture2D(uSeen, clamp(vUv + (g - 0.5) * 0.03, 0.002, 0.998)).rgb;
      col = mix(col, mix(behind, vec3(0.90, 0.96, 1.0), 0.18 + 0.72 * smoothstep(0.35, 0.9, g)), ice * 0.92);
    }
  }
  gl_FragColor = vec4(col, 1.0);
}`;

/** What the weather does to the glass and the light: rain, a dark sky, lightning that charges the hoop, and fog. */
export class WeatherView {
  /** 0 to 1: how much it should rain, and how dark it should be. Both follow slowly. */
  rain = 0;
  night = 0;
  /** 0 to 1: how much of the edge of the glass is covered in frost. */
  frost = 0;
  private cold = 0;
  readonly fog = new Fog();
  /** The hoop is charged. */
  charged = false;
  private wet = 0;
  private dark = 0;
  private flash = 9;
  private time = 0;
  private flicker = 0;
  private readonly gentle = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  private seen: FramebufferTexture | null = null;
  private readonly size = new Vector2();
  private readonly u = { uSeen: { value: null as FramebufferTexture | null }, uSize: { value: this.size }, uTime: { value: 0 }, uStorm: { value: 0 }, uFlash: { value: 0 }, uRain: { value: 0 }, uFoggy: { value: 0 }, uFog: { value: this.fog.texture }, uCold: { value: 0 }, uFrost: { value: null as Texture | null } };
  set frostPhoto(t: Texture) { this.u.uFrost.value = t; }
  private readonly pane = new Scene();
  private readonly flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly air = new Scene();
  private readonly bolt = new Sparks();
  private readonly arcs = new Sparks();
  private readonly skin = new Sparks();
  /** The ball, and how strongly lightning runs over it, 0 to 1. */
  struck: { at: Vector3; power: number } | null = null;

  constructor() {
    const pane = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: this.u, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: RAIN }));
    pane.frustumCulled = false;
    this.pane.add(pane);
    this.air.add(this.bolt.mesh, this.arcs.mesh, this.skin.mesh);
  }

  /** Have the shaders ready before they are needed. */
  prepare(renderer: WebGLRenderer, camera: Camera): void {
    renderer.compile(this.pane, this.flat);
    renderer.compile(this.air, camera);
  }

  /** Lightning strikes the hoop. */
  strike(): void {
    this.flash = 0;
    const { bolt } = this, any = () => Math.random() * 2 - 1;
    bolt.clear();
    const branch = (x: number, y: number, tx: number, ty: number, n: number, wide: number, bright: number, forks: number): void => {
      let ax = x, ay = y;
      for (let i = 1; i <= n; i++) {
        const k = i / n, loose = i === n ? 0 : 1;
        const bx = x + (tx - x) * k + any() * 0.085 * loose, by = y + (ty - y) * k + any() * 0.03 * loose;
        bolt.line(ax, ay, RIM.z, bx, by, RIM.z, wide * (1 - 0.35 * k), bright);
        if (forks > 0 && i > 1 && i < n - 1 && Math.random() < 0.42) {
          const side = Math.sign(any()) || 1, long = 0.25 + Math.random() * 0.4;
          branch(bx, by, bx + side * long * 0.8, by - long, 5, wide * 0.5, bright * 0.6, forks - 1);
        }
        ax = bx; ay = by;
      }
    };
    branch(RIM.x + any() * 0.7, ROOM.top + 0.5, RIM.x + any() * RIM_R * 0.6, RIM.y + 0.02, 15, 0.2, 1, 2);
    bolt.done();
  }

  /** Draws over what has just been drawn. */
  render(renderer: WebGLRenderer, camera: Camera, dt: number): void {
    const ease = 1 - Math.exp(-dt * 1.4), near = (now: number, goal: number) => (Math.abs(goal - now) < 0.004 ? goal : now + (goal - now) * ease);
    this.wet = near(this.wet, this.rain);
    this.dark = near(this.dark, this.night);
    this.cold = near(this.cold, this.frost);
    if (!this.wet && !this.dark && !this.fog.any && !this.cold) { this.flash = 9; return; }
    this.time = (this.time + dt) % 3600;
    this.flash += dt;
    const { u, flash: t } = this;
    // It flickers once and then fades.
    const light = Math.exp(-t * 11) + (t > 0.13 ? 0.8 * Math.exp(-(t - 0.13) * 5.5) : 0);
    u.uFlash.value = Math.min(1, light) * (this.gentle ? GENTLE : 1);
    u.uTime.value = this.time;
    u.uStorm.value = this.dark;
    u.uRain.value = this.wet;
    u.uCold.value = this.cold;
    u.uFoggy.value = this.fog.any ? 1 : 0;

    renderer.getDrawingBufferSize(this.size);
    if (!this.seen || this.seen.image.width !== this.size.x || this.seen.image.height !== this.size.y) {
      this.seen?.dispose();
      this.seen = new FramebufferTexture(this.size.x, this.size.y);
      this.seen.minFilter = this.seen.magFilter = LinearFilter;
      u.uSeen.value = this.seen;
    }
    renderer.copyFramebufferToTexture(this.seen);

    this.bolt.mesh.visible = t < BOLT;
    this.bolt.mesh.material.uniforms.uGlow.value = Math.min(1, light * 1.6);
    this.crackle(dt);
    const { autoClear } = renderer, { autoUpdate } = renderer.shadowMap;
    renderer.autoClear = renderer.shadowMap.autoUpdate = false;
    renderer.render(this.pane, this.flat);
    renderer.render(this.air, camera); // not dimmed by the night, but still behind the ball
    renderer.autoClear = autoClear;
    renderer.shadowMap.autoUpdate = autoUpdate;
  }

  private crackle(dt: number): void {
    if (!this.charged) { this.arcs.clear(); this.arcs.done(); }
    if (!this.struck) { this.skin.clear(); this.skin.done(); }
    if ((this.flicker -= dt) > 0) return;
    this.flicker = 0.055;
    if (this.charged) this.ring();
    if (this.struck) this.cage(this.struck.at, this.struck.power);
  }

  /** Lightning crawls over the front of the ball and leaps off it. */
  private cage(at: Vector3, power: number): void {
    const { skin } = this, any = () => Math.random() * 2 - 1, r = BALL_R * 1.03, round = 20;
    skin.clear();
    const spot = (a: number, out: number, wild = 0): [number, number, number] => {
      const w = Math.min(1, out), k = r * (out + any() * wild);
      return [at.x + Math.cos(a) * k, at.y + Math.sin(a) * k, at.z + r * Math.sqrt(1 - w * w) + 0.01];
    };
    for (let i = 0; i < round; i++) skin.line(...spot((i / round) * 2 * Math.PI, 1, 0.03), ...spot(((i + 1) / round) * 2 * Math.PI, 1, 0.03), 0.13, (0.3 + 0.4 * Math.random()) * power);
    // From one side of the ball to the other, bending on the way.
    for (let i = 0; i < 5; i++) {
      const a = Math.random() * 2 * Math.PI, b = a + Math.PI + any() * 1.1, n = 8;
      let from = spot(a, 1);
      for (let k = 1; k <= n; k++) {
        const t = k / n, x = Math.cos(a) * (1 - t) + Math.cos(b) * t + any() * 0.13, y = Math.sin(a) * (1 - t) + Math.sin(b) * t + any() * 0.13;
        const to = spot(Math.atan2(y, x), k === n ? 1 : Math.min(1, Math.hypot(x, y)));
        skin.line(...from, ...to, 0.09, power);
        from = to;
      }
    }
    for (let i = 0; i < 6; i++) {
      const a = Math.random() * 2 * Math.PI;
      let from = spot(a, 1);
      for (let k = 1; k <= 3; k++) { const to = spot(a + any() * 0.25, 1 + k * 0.16, 0.05); skin.line(...from, ...to, 0.075, power * (1.1 - k * 0.25)); from = to; }
    }
    skin.done();
  }

  /** Sparks run round the charged rim. */
  private ring(): void {
    const { arcs } = this;
    arcs.clear();
    const any = () => Math.random() * 2 - 1, r = RIM_R + RIM_TUBE * 0.9, round = 22;
    const spot = (a: number, wild: number): [number, number, number] => [RIM.x + Math.cos(a) * (r + any() * wild), RIM.y + RIM_TUBE * 0.9 + any() * wild, RIM.z + 0.03 + Math.sin(a) * (r + any() * wild)];
    for (let i = 0; i < round; i++) arcs.line(...spot((i / round) * 2 * Math.PI, 0.004), ...spot(((i + 1) / round) * 2 * Math.PI, 0.004), 0.17, 0.5 + 0.25 * Math.random());
    for (let i = 0; i < ARCS; i++) {
      let a = Math.random() * 2 * Math.PI, from = spot(a, 0.01);
      const n = 4 + Math.floor(Math.random() * 5), way = Math.random() < 0.5 ? 0.16 : -0.16;
      for (let k = 1; k <= n; k++) { const to = spot((a += way), k === n ? 0.01 : 0.08); arcs.line(...from, ...to, 0.1, 0.9); from = to; }
    }
    arcs.done();
  }
}
