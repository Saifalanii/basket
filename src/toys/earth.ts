import { AdditiveBlending, BackSide, Group, LinearMipmapLinearFilter, Mesh, PlaneGeometry, Quaternion, RepeatWrapping, ShaderMaterial, SphereGeometry, SRGBColorSpace, Texture, Vector3 } from 'three';
import type { Toy } from './parts.ts';

/** Seconds of hard shaking that sweep the sky clean, and seconds until all the clouds are back. */
const SWEEP = 1.5, RETURN = 15;
/** The sky stays clean for this long. */
const CLEAR = 2.5;
const SUN = new Vector3(-0.80, 0.33, 0.44).normalize();

/** The Earth. A shake blows the clouds away, and they slowly gather again. */
export class Earth implements Toy {
  readonly group = new Group();
  readonly up = new Vector3(0, 1, 0);
  /** It may be tipped towards the poles and stays like that, with north upwards. */
  readonly leans = true;
  readonly beside = new Group();
  readonly loaded: Promise<void>;
  /** How much of the clouds is gone, 0 to 1. */
  gone = 0;
  /** How far the wind has torn them from where they were. */
  torn = 0;
  private calm = 0;
  private clock = 0;
  private readonly look: ShaderMaterial;

  constructor() {
    this.look = new ShaderMaterial({
      uniforms: { uLand: { value: null }, uSky: { value: null }, uSun: { value: new Vector3() }, uEye: { value: new Vector3() }, uGone: { value: 0 }, uTorn: { value: 0 }, uTime: { value: 0 } },
      vertexShader: 'varying vec3 vL; void main(){ vL = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
varying vec3 vL; uniform sampler2D uLand, uSky; uniform vec3 uSun, uEye; uniform float uGone, uTorn, uTime;
float h(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float n(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
// A map laid round the ball. Where it closes, the jump must not blur it.
vec4 around(sampler2D map, vec3 p) {
  float a = atan(p.x, p.z) / 6.2831853, b = fract(a);
  vec2 uv = vec2((fwidth(a) < fwidth(b) + 1e-6 ? a : b) + 0.5, asin(clamp(p.y, -1.0, 1.0)) / 3.14159265 + 0.5);
  return texture2D(map, uv);
}
vec3 turned(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x); }
/** Whirls that carry the clouds along: bigger ones first, then what tears them. */
vec3 blown(vec3 p) {
  if (uTorn < 0.001) return p;
  for (int i = 0; i < 3; i++) {
    float k = i == 0 ? 1.7 : i == 1 ? 3.9 : 8.5, w = uTorn * (i == 0 ? 0.55 : i == 1 ? 0.26 : 0.12);
    vec3 q = p * k + float(i) * 7.3, e = vec3(0.09, 0.0, 0.0);
    float o = n(q);
    vec3 slope = vec3(n(q + e.xyy) - o, n(q + e.yxy) - o, n(q + e.yyx) - o) / 0.09;
    p = normalize(p + cross(p, slope) * w);
  }
  return p;
}
float clouds(vec3 p) {
  vec3 q = turned(blown(p), -uTime * 0.012 - uTorn * 0.35);
  float c = 1.0 - pow(1.0 - around(uSky, q).r, 1.7);
  // They come apart from the thin parts to the thick ones, in tatters.
  float hold = pow(uGone, 1.35) * 1.45 - 0.42 * n(p * 5.0 + 3.0) * smoothstep(0.0, 0.2, uGone) * (1.0 - uGone);
  return smoothstep(0.0, 1.0 - 0.45 * uGone, c - hold) * (1.0 - smoothstep(0.86, 1.0, uGone));
}
void main() {
  vec3 N = normalize(vL), V = normalize(uEye - vL);
  float up = dot(N, uSun), day = smoothstep(-0.10, 0.22, up), face = max(0.0, dot(N, V));
  vec3 land = around(uLand, N).rgb; vec4 sky = around(uSky, N);
  float water = smoothstep(0.4, 0.7, sky.b);
  land = mix(land * 1.35, land * 1.15 + vec3(0.0, 0.010, 0.035), water);
  float c = clouds(N), shade = clouds(normalize(N + (uSun - N * up) * 0.016));
  // Sunlight, with the shadow that the clouds throw.
  vec3 light = vec3(1.0, 0.97, 0.92) * max(0.0, up) * 1.35 + 0.05;
  vec3 col = land * light * (1.0 - 0.5 * shade * (1.0 - c));
  // The sun on the sea.
  vec3 H = normalize(uSun + V);
  float wave = 0.85 + 0.3 * n(N * 60.0);
  col += water * (1.0 - c) * vec3(1.0, 0.86, 0.66) * (0.42 * pow(max(0.0, dot(N, H)), 90.0) + 0.13 * pow(max(0.0, dot(N, H)), 14.0)) * wave * day;
  col = mix(col, vec3(0.93, 0.95, 0.98) * (light * (0.80 + 0.28 * (c - shade) + 0.12) ), c * 0.94);
  // Red light where the sun goes down, and then the lights of the cities.
  col *= mix(vec3(1.0), vec3(1.25, 0.82, 0.62), smoothstep(0.24, 0.0, up) * smoothstep(-0.12, 0.02, up));
  float night = 1.0 - smoothstep(-0.16, 0.05, up);
  col += vec3(1.0, 0.68, 0.30) * pow(max(0.0, sky.g - 0.12) * 1.13, 1.1) * 2.4 * night * (1.0 - water * 0.85) * (1.0 - 0.7 * c);
  col += land * vec3(0.05, 0.07, 0.13) * night + vec3(0.002, 0.004, 0.010) * night;
  // Air.
  float rim = pow(1.0 - face, 3.2);
  col = mix(col, vec3(0.28, 0.58, 1.0) * (0.10 + 1.0 * day), rim * (0.25 + 0.6 * day));
  col += vec3(0.05, 0.13, 0.30) * pow(1.0 - face, 1.4) * day * 0.6;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`,
    });
    const ball = new Mesh(new SphereGeometry(1, 128, 96), this.look);
    ball.onBeforeRender = (_r, _s, camera) => {
      const back = Q.copy(this.group.quaternion).invert(), u = this.look.uniforms;
      u.uEye.value.copy(camera.position).applyQuaternion(back);
      u.uSun.value.copy(SUN).applyQuaternion(back);
      Object.assign(u.uGone, { value: this.gone }); u.uTorn.value = this.torn; u.uTime.value = this.clock;
    };
    ball.visible = false;
    this.group.add(ball);

    // Night all around it, with stars, and the glow of its air.
    const space = new Mesh(new PlaneGeometry(14, 22), new ShaderMaterial({
      depthWrite: false,
      vertexShader: 'varying vec2 vQ; void main(){ vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `varying vec2 vQ;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
vec3 stars(vec2 p, float size, float some) { vec2 i = floor(p), at = vec2(h(i + 3.1), h(i + 7.7)) * 0.7 + 0.15; float k = h(i + 1.3); float d = length(p - i - at);
  return step(1.0 - some, k) * mix(vec3(1.0, 0.82, 0.66), vec3(0.72, 0.84, 1.0), h(i + 9.2)) * smoothstep(size, size * 0.25, d) * (0.25 + 0.75 * h(i + 5.5)); }
void main() {
  float cloud = n(vQ * 0.55 + 4.0) * 0.65 + n(vQ * 1.4) * 0.35, band = exp(-pow(vQ.y - 0.55 * vQ.x - 0.6, 2.0) * 0.28);
  vec3 c = vec3(0.0035, 0.004, 0.012) + vec3(0.020, 0.012, 0.045) * band * cloud * 1.4;
  c += stars(vQ * 5.0, 0.055, 0.30) * 0.9 + stars(vQ * 11.0 + 5.0, 0.085, 0.35) * 0.4 + stars(vQ * 2.1 + 9.0, 0.036, 0.35);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`,
    }));
    space.position.z = -2.9;
    space.renderOrder = -0.5;
    const air = new Mesh(new SphereGeometry(1.16, 96, 64), new ShaderMaterial({
      side: BackSide, transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uSun: { value: SUN } },
      vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `varying vec3 vW; uniform vec3 uSun; void main(){
        vec3 d = normalize(vW - cameraPosition), near = cameraPosition - d * dot(cameraPosition, d);
        float r = length(near), high = clamp((r - 1.0) / 0.16, 0.0, 1.0), lit = smoothstep(-0.45, 0.75, dot(near / r, uSun));
        gl_FragColor = vec4(vec3(0.16, 0.42, 1.0) * (0.62 * exp(-high * 7.0) + 0.10 * (1.0 - high)) * (1.0 - high) * lit, 1.0);
        #include <colorspace_fragment>
      }`,
    }));
    this.beside.add(space, air);
    this.loaded = this.load().then(() => { ball.visible = true; }, () => { /* only its glow, without a connection */ });
  }

  private async load(): Promise<void> {
    if (typeof Image === 'undefined') return;
    const [land, sky] = await Promise.all(['earth', 'earth-sky'].map(async (name) => {
      const image = new Image();
      image.src = `./toys/${name}.jpg`;
      await image.decode();
      const t = new Texture(image);
      t.wrapS = RepeatWrapping;
      t.minFilter = LinearMipmapLinearFilter;
      t.anisotropy = 8;
      t.needsUpdate = true;
      return t;
    }));
    land.colorSpace = SRGBColorSpace;
    this.look.uniforms.uLand.value = land;
    this.look.uniforms.uSky.value = sky;
  }

  update(dt: number, _down: Vector3, _spin: Vector3, shake: number): void {
    this.clock += dt;
    if (shake > 0.05) {
      this.gone = Math.min(1, this.gone + (shake * dt) / SWEEP);
      this.torn = Math.min(1.6, this.torn + shake * dt * 1.1);
      this.calm = CLEAR;
      return;
    }
    if ((this.calm -= dt) > 0) { this.torn = Math.min(1.6, this.torn + (this.torn > 0.01 ? 0.05 * dt : 0)); return; }
    // Nobody sees how the wind is put back while the sky is clean.
    if (this.gone >= 1) this.torn = Math.min(this.torn, 0.12);
    this.gone = Math.max(0, this.gone - dt / RETURN);
    this.torn *= Math.exp(-dt / 6);
  }
}
const Q = new Quaternion();
