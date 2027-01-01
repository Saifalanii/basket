import {
  BufferAttribute, BufferGeometry, CustomBlending, DoubleSide, DynamicDrawUsage, FramebufferTexture, LinearFilter, Mesh, NearestFilter, OneFactor, OrthographicCamera, PlaneGeometry, RepeatWrapping, Scene, ShaderMaterial, TextureLoader, Vector2, Vector4, type Camera, type Texture, type Vector3, type WebGLRenderer,
} from 'three';
import { Fog } from './fog.ts';
import { Bolt, LEAD, Ring } from './bolt.ts';
import { BALL_R } from '../physics/dimensions.ts';

/** How much weaker the light is for whoever asked their phone for less motion. */
const GENTLE = 0.3;
const SEGMENTS = 90;

/** Sparks: short glowing lines that face the screen. */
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
uniform sampler2D uSeen, uFog, uFrost, uDrops, uWhen, uRuns; uniform vec2 uSize; uniform vec4 uBolt; uniform float uTime, uStorm, uFlash, uRain, uFoggy, uCold;
float h1(float n) { return fract(sin(n * 91.345) * 47453.5453); }
vec3 h3(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
float soft(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(h3(i).x, h3(i + vec2(1, 0)).x, f.x), mix(h3(i + vec2(0, 1)).x, h3(i + vec2(1, 1)).x, f.x), f.y); }
/** A drop: the way from its middle in radii, and how much of it covers this point. */
void drop(vec2 d, float r, inout vec3 best) {
  float l = length(d) / max(r, 1e-4), a = smoothstep(1.0, 0.86, l);
  if (a > best.z) best = vec3(d / max(r, 1e-4), a);
}
/** Water as Blender has modelled it: where its surface faces, and how much of it covers this point. less: how much of it is gone: it draws in from its edge. */
void water(vec3 s, float less, inout vec3 best) {
  float a = smoothstep(less, less + 0.42, s.z);
  if (a > best.z) best = vec3((s.xy - 0.5) * 2.0 * (1.0 + 0.5 * less), a);
}
/** Drops that hit the glass, stay for a while and dry up. dry: where one that runs has taken them along. */
void still(vec2 p, float size, float share, float dry, inout vec3 best) {
  vec2 q = p / size; float own = texture2D(uWhen, q).r, rate = 0.05 + 0.07 * h1(own + 2.0), t = uTime * rate + own * 37.0, turn = floor(t); t -= turn;
  float here = smoothstep(0.0, 0.07, share - h1(own * 7.0 + turn)) * (1.0 - dry); // the more it rains, the more of them there are
  if (here <= 0.0) return;
  water(texture2D(uDrops, q).rgb, 0.98 - 0.96 * here * smoothstep(0.0, 0.012, t) * (1.0 - smoothstep(0.6, 1.0, t)), best);
}
/** Drops that run down in fits and starts. They take along what lies in their way, and leave a wet trail that breaks up into beads. */
void running(vec2 p, float wide, float seed, float share, inout vec3 best, inout float dry, inout vec3 wet) {
  float col = floor(p.x / wide), a = h1(col + seed), b = h1(col * 1.7 + seed + 4.0);
  float t = uTime * (0.10 + 0.09 * b) + a * 9.0, turn = floor(t), f = fract(t);
  float gone = f + 0.055 * sin(f * 6.283 * 3.0) * smoothstep(0.0, 0.2, f) * smoothstep(1.0, 0.8, f);
  float c = h1(col + turn * 3.1 + seed), y = 1.15 - 1.4 * gone;
  float here = smoothstep(0.0, 0.1, share - c);
  if (here <= 0.0) return;
  float bend = 0.10 * sin(p.y * 13.0 + c * 40.0) + 0.045 * sin(p.y * 37.0 + c * 11.0), r = (0.13 + 0.07 * b) * here;
  vec2 d = vec2(p.x / wide - col - 0.5 - (c - 0.36) * 0.34 - bend, (p.y - y) / wide);
  vec2 at = vec2(d.x / r, d.y / r);
  if (abs(at.x) < 1.45 && at.y > -2.3 && at.y < 5.4) water(texture2D(uRuns, vec2((floor(c * 31.0 - 6.0 * floor(c * 31.0 / 6.0)) + 0.5 + at.x / 3.0) / 6.0, (at.y + 2.4) / 8.0)).rgb, 0.0, best);
  if (d.y > 0.0) {
    float old = smoothstep(0.0, 9.0, d.y), rough = soft(vec2(col * 9.0 + seed, p.y / wide * 3.1)), w = r * (0.80 - 0.50 * old) * (0.50 + 0.65 * rough);
    dry = max(dry, here * smoothstep(r * 1.15, r * 0.8, abs(d.x)) * (1.0 - smoothstep(6.0, 11.0, d.y)));
    // The film of water first, and then what has drawn together of it.
    float film = smoothstep(1.0, 0.72, abs(d.x) / max(w, 1e-4)) * (1.0 - smoothstep(0.15, 0.75, old + 0.5 * (rough - 0.5)));
    wet += vec3(-0.011 * (d.x / max(w, 1e-4)) * film, 0.004 * (rough - 0.5) * film, film * smoothstep(0.45, 0.95, abs(d.x) / max(w, 1e-4)) * sign(-d.x));
    float step_ = 0.30, n = floor((p.y / wide) / step_); vec3 k = h3(vec2(col + seed, n));
    vec2 e = vec2(d.x - (k.x - 0.5) * 0.10, p.y / wide - (n + 0.5 + (k.y - 0.5) * 0.5) * step_); e.y *= 0.55 + 0.4 * k.x; e.x *= 1.0 + 0.8 * e.y / step_ * (k.z - 0.3);
    drop(e, (0.02 + 0.055 * k.z * k.z) * (1.0 - smoothstep(0.5, 1.0, old)) * smoothstep(0.03, 0.25, old) * here, best);
  }
}
/** Rain that falls behind the glass: thin streaks, the further away the finer. */
float falling(vec2 p, float wide, float fast, float seed) {
  p.x += p.y * 0.07; float col = floor(p.x / wide), a = h1(col + seed), long_ = 0.10 + 0.10 * a, y = p.y / (long_ * 5.0) + uTime * fast * (0.85 + 0.3 * a) + a * 17.0, n = floor(y); y -= n;
  float x = fract(p.x / wide) - 0.2 - 0.6 * h1(n + col * 3.7 + seed);
  return step(0.45, h1(n * 1.3 + col + seed)) * smoothstep(0.11, 0.0, abs(x)) * smoothstep(0.0, 0.14, y) * smoothstep(0.20, 0.15, y);
}
void main() {
  vec2 p = vec2(vUv.x * uSize.x / uSize.y, vUv.y);
  vec3 b = vec3(0.0), wet = vec3(0.0); // wet: how a film of water bends what is behind it, and the light along its side
  if (uRain > 0.0) {
    float mid = smoothstep(0.1, 0.9, uRain), big = smoothstep(0.4, 1.0, uRain);
    float dry = 0.0;
    running(p, 0.070, 5.0, 0.62 * big, b, dry, wet); running(p + 0.023, 0.105, 29.0, 0.55 * big, b, dry, wet);
    still(p, 0.52, 0.30 * smoothstep(0.0, 0.6, uRain) + 0.34 * big, dry, b); still(p + vec2(0.13, 0.31), 0.33, 0.42 * mid, dry, b);
  }
  vec3 seen = texture2D(uSeen, vUv + wet.xy).rgb * (1.0 + 0.22 * wet.z) + 0.018 * max(0.0, wet.z);
  if (uRain > 0.3) seen += (falling(p, 0.016, 2.6, 3.0) * 0.5 + falling(p, 0.027, 3.3, 8.0)) * smoothstep(0.3, 1.0, uRain) * (0.085 + 0.12 * seen + 0.25 * uFlash) * vec3(0.85, 0.93, 1.0);
  // The night, deepest at the edges. Lightning turns it into day.
  vec2 e = vUv - vec2(0.5, 0.55);
  vec3 night = mix(vec3(1.0), vec3(0.40, 0.46, 0.66) * (1.0 - 0.75 * dot(e, e)), uStorm);
  // How near this is to the bolt: what is next to it gets the most light.
  float shape = uSize.y / uSize.x; vec2 foot = vec2(uBolt.x / shape, uBolt.y), up = vec2(uBolt.z / shape, uBolt.w) - foot, from = p - foot;
  vec2 bolt = from - up * clamp(dot(from, up) / max(dot(up, up), 1e-4), 0.0, 1.0);
  float near_ = exp(-length(bolt) * 5.5);
  vec3 dark = seen * night, day = seen * (vec3(0.80, 0.90, 1.12) + vec3(0.62, 0.74, 0.95) * near_) + vec3(0.05, 0.08, 0.16) * (0.4 + near_);
  day = min(day, 0.70 + (day - 0.70) * 0.45); // white things stay a little darker than the bolt itself
  vec3 col = mix(dark, day, uFlash);
  if (b.z > 0.0) {
    // A drop is a tiny lens and shows everything behind it, small and upside down.
    vec2 at = vUv - b.xy * vec2(uSize.y / uSize.x, 1.0) * 0.075;
    float l = length(b.xy);
    vec3 lens = texture2D(uSeen, clamp(at, 0.002, 0.998)).rgb;
    lens = mix(lens * mix(night, vec3(1.0), 0.30), lens + vec3(0.2, 0.24, 0.3), uFlash);
    lens *= 1.0 - 0.55 * smoothstep(0.55, 1.0, l) * smoothstep(-0.7, 0.8, b.y);
    lens += vec3(0.50, 0.60, 0.75) * smoothstep(0.62, 0.95, l) * smoothstep(-0.1, -0.9, b.y) * (0.35 + uFlash);
    lens += vec3(0.75, 0.88, 1.0) * uFlash * (0.35 + near_) * smoothstep(0.55, 0.9, l) * smoothstep(0.35, 0.95, dot(b.xy / max(l, 1e-3), -normalize(bolt + 1e-4))); // the bolt in its rim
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
    float big = dot(texture2D(uFrost, p * 2.3 + vec2(0.1, 0.37)).rgb, vec3(0.333)), small = dot(texture2D(uFrost, p.yx * 5.7 + 0.21).rgb, vec3(0.333)), g = big * 0.68 + small * 0.32;
    float near_ = -log(exp(-e.x * 26.0) + exp(-e.y * 26.0)) / 26.0;
    // It leaves the score and the pause button at the top and the clock and the coins at the bottom alone.
    vec2 q = vec2(abs(vUv.x - 0.5) * 2.0, vUv.y);
    float words = max(smoothstep(0.62, 0.40, q.x) * smoothstep(0.80, 0.86, q.y) * smoothstep(0.965, 0.935, q.y), smoothstep(0.16, 0.10, q.y) * smoothstep(0.99, 0.90, q.x));
    words = max(words, smoothstep(0.050, 0.026, distance(vUv * vec2(uSize.x / uSize.y, 1.0), vec2(0.062, 0.900))));
    float ice = smoothstep(0.0, 0.014, uCold * (0.029 + (g - 0.42) * 0.105) - near_) * (1.0 - 0.94 * words);
    if (ice > 0.0) {
      vec3 behind = texture2D(uSeen, clamp(vUv + (g - 0.5) * 0.03, 0.002, 0.998)).rgb;
      // Thick and white right at the edge, and clear blue ice between its needles further in.
      float rime = smoothstep(0.040, 0.004, near_ / uCold), white = clamp(0.16 + 0.95 * smoothstep(0.30, 0.72, g) + 0.55 * rime, 0.0, 1.0);
      vec3 snow = mix(vec3(0.66, 0.84, 0.97), vec3(0.97, 0.99, 1.0), smoothstep(0.25, 0.75, g * 0.75 + rime * 0.35));
      col = mix(col, mix(mix(behind, vec3(0.55, 0.80, 0.98), 0.25), snow, white), ice * 0.96);
    }
  }
  gl_FragColor = vec4(col, 1.0);
}`;

/** Gives the phone the pictures before the first storm, so that it does not falter when that begins. */
let early: WebGLRenderer | null = null;
/** Drops made by tools/rain.py. */
function water(name: string, filter: typeof LinearFilter | typeof NearestFilter): Texture {
  const t = new TextureLoader().load(`./rain/${name}.webp`, (done) => { early?.initTexture(done); });
  t.wrapS = t.wrapT = RepeatWrapping; t.generateMipmaps = false; t.minFilter = t.magFilter = filter;
  return t;
}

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
  private readonly u = { uSeen: { value: null as FramebufferTexture | null }, uSize: { value: this.size }, uTime: { value: 0 }, uStorm: { value: 0 }, uFlash: { value: 0 }, uRain: { value: 0 }, uFoggy: { value: 0 }, uFog: { value: this.fog.texture }, uCold: { value: 0 }, uFrost: { value: null as Texture | null }, uDrops: { value: water('drops', LinearFilter) }, uWhen: { value: water('when', NearestFilter) }, uRuns: { value: water('runs', LinearFilter) }, uBolt: { value: new Vector4(0.5, 0.6, 0.5, 1.2) } };
  set frostPhoto(t: Texture) { this.u.uFrost.value = t; }
  private readonly pane = new Scene();
  private readonly flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly air = new Scene();
  private readonly bolt = new Bolt();
  private readonly ring = new Ring();
  private readonly skin = new Sparks();
  /** The ball, and how strongly lightning runs over it, 0 to 1. */
  struck: { at: Vector3; power: number } | null = null;

  constructor() {
    const pane = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: this.u, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: RAIN }));
    pane.frustumCulled = false;
    this.pane.add(pane);
    this.air.add(this.bolt.mesh, this.ring.mesh, this.skin.mesh);
  }

  /** Have the shaders ready before they are needed. */
  prepare(renderer: WebGLRenderer, camera: Camera): void {
    this.bolt.ready(); this.ring.ready();
    early = renderer;
    for (const { value } of [this.u.uDrops, this.u.uWhen, this.u.uRuns]) if (value.image) renderer.initTexture(value);
    renderer.compile(this.pane, this.flat);
    renderer.compile(this.air, camera);
  }

  /** Lightning strikes the hoop. */
  strike(): void { this.flash = -LEAD; this.bolt.strike(); }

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
    const light = t < 0 ? 0 : Math.exp(-t * 11) + (t > 0.13 ? 0.8 * Math.exp(-(t - 0.13) * 5.5) : 0);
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

    this.bolt.show(t, Math.min(1, light * 1.4));
    if (t < 1) { this.bolt.onScreen(camera, FOOT, HEAD); u.uBolt.value.set(FOOT.x, FOOT.y, HEAD.x, HEAD.y); }
    this.ring.update(this.charged && t > 0, dt);
    this.crackle(dt);
    const { autoClear } = renderer, { autoUpdate } = renderer.shadowMap;
    renderer.autoClear = renderer.shadowMap.autoUpdate = false;
    renderer.render(this.pane, this.flat);
    renderer.render(this.air, camera); // not dimmed by the night, but still behind the ball
    renderer.autoClear = autoClear;
    renderer.shadowMap.autoUpdate = autoUpdate;
  }

  private crackle(dt: number): void {
    if (!this.struck) { this.skin.clear(); this.skin.done(); }
    if ((this.flicker -= dt) > 0) return;
    this.flicker = 0.055;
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
}
const FOOT = new Vector2(), HEAD = new Vector2();
