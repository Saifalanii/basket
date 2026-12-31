import {
  BufferAttribute, BufferGeometry, CustomBlending, DoubleSide, LinearFilter, Mesh, OneFactor, OneMinusSrcAlphaFactor, PlaneGeometry, ShaderMaterial, TextureLoader, Vector2, Vector3, type Camera, type Texture,
} from 'three';
import { RIM, RIM_R, RIM_TUBE } from '../physics/dimensions.ts';

/** Seconds in which a bolt finds its way down, before the flash. */
export const LEAD = 0.075;
/** How many bolts there are in the picture, how big they are, and the same for the sparks that run round the rim. */
const BOLTS = 4, WIDE = 2.4, HIGH = 2.6, RINGS = 4, BAND = 0.4;
/** The picture of the bolts, in pixels: the hot channel above, below it the light in the air and how far along the bolt each spot is. */
const TILE = 640, CORE = 693, SMALL = 260, SHEET = CORE + SMALL;
const load = (file: string): Texture => {
  const t = new TextureLoader().load(`./power/${file}.webp`);
  t.generateMipmaps = false; t.minFilter = LinearFilter;
  return t;
};
/** Light on top of what is there. It covers a little of it too, or it could not be seen in front of a white board. */
const GLOWING = { transparent: true, depthWrite: false, side: DoubleSide, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor } as const;

/** A bolt of lightning that strikes the rim. */
export class Bolt {
  readonly mesh: Mesh<PlaneGeometry, ShaderMaterial>;
  /** Where it strikes. */
  readonly foot = new Vector3();
  private which = 0;
  private readonly u = { uBolts: { value: null as Texture | null }, uT: { value: 9 }, uLight: { value: 0 }, uWhich: { value: 0 }, uFlip: { value: 0 } };

  constructor() {
    this.mesh = new Mesh(new PlaneGeometry(WIDE, HIGH).translate(0, HIGH / 2, 0), new ShaderMaterial({
      ...GLOWING, uniforms: this.u,
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `varying vec2 vUv; uniform sampler2D uBolts; uniform float uT, uLight, uWhich, uFlip;
        vec2 px(float x, float y) { return vec2((uWhich * ${TILE}.0 + x) / ${TILE * BOLTS}.0, y / ${SHEET}.0); }
        void main() {
          vec2 uv = vec2(uFlip > 0.5 ? 1.0 - vUv.x : vUv.x, vUv.y), low = clamp(uv, 0.004, 0.996);
          float core = texture2D(uBolts, px(uv.x * ${TILE}.0, ${SMALL}.0 + uv.y * ${CORE}.0)).r;
          float air = texture2D(uBolts, px(low.x * 240.0, low.y * ${SMALL}.0)).r, way = texture2D(uBolts, px(240.0 + low.x * 240.0, low.y * ${SMALL}.0)).r;
          air *= smoothstep(0.0, 0.16, uv.x) * smoothstep(1.0, 0.84, uv.x);
          float hot, haze;
          if (uT < 0.0) { // it feels its way down
            float front = 1.06 + 1.06 * uT / ${LEAD}, been = smoothstep(front, front - 0.03, way), tip = exp(-abs(way - front) * 16.0) * been;
            hot = core * (0.42 * been + tip); haze = air * (0.16 * been + 0.7 * tip);
          } else { // the flash. The branches die first, the way down stays hot
            float main_ = smoothstep(0.80, 0.98, core), side = exp(-uT * 13.0);
            hot = core * mix(side, uLight, main_); haze = air * uLight;
            hot += smoothstep(0.42, 0.95, air) * 0.7 * exp(-uT * 22.0); // so bright at first that it looks thicker
          }
          haze = 1.0 - exp(-haze * 1.5); hot = min(1.0, hot * 1.5);
          gl_FragColor = vec4(mix(vec3(0.10, 0.52, 1.0) * haze * 0.9, vec3(0.94, 0.98, 1.0), hot), max(hot, haze * 0.72));
        }`,
    }));
    this.mesh.frustumCulled = false;
  }

  ready(): void { this.u.uBolts.value ??= load('bolts'); }

  strike(): void {
    this.ready();
    this.which = (this.which + 1 + Math.floor(Math.random() * (BOLTS - 1))) % BOLTS;
    this.u.uWhich.value = this.which; this.u.uFlip.value = Math.random() < 0.5 ? 1 : 0;
    // Somewhere on the front of the rim.
    const a = Math.PI * (0.22 + 0.56 * Math.random());
    this.foot.set(RIM.x + Math.cos(a) * RIM_R, RIM.y + RIM_TUBE * 0.6, RIM.z + Math.sin(a) * RIM_R);
    this.mesh.position.copy(this.foot);
  }

  /** `t` seconds after the flash, less than 0 before it. */
  show(t: number, light: number): void { this.mesh.visible = t < 0.6 && t >= -LEAD; this.u.uT.value = t; this.u.uLight.value = light; }

  /** Where it strikes and where it comes from, on the screen, 0 to 1. */
  onScreen(camera: Camera, foot: Vector2, top: Vector2): void {
    A.copy(this.foot).project(camera); foot.set(A.x * 0.5 + 0.5, A.y * 0.5 + 0.5);
    A.copy(this.foot).setY(this.foot.y + HIGH).project(camera); top.set(A.x * 0.5 + 0.5, A.y * 0.5 + 0.5);
  }
}

/** Sparks that run round the charged rim: a band that follows it and always faces the eye. */
export class Ring {
  readonly mesh: Mesh<BufferGeometry, ShaderMaterial>;
  private wait = 0;
  private readonly u = { uSparks: { value: null as Texture | null }, uRim: { value: new Vector3() }, uRadius: { value: RIM_R }, uOff: { value: new Vector3() }, uPower: { value: 1 } };

  constructor() {
    const n = 72, at = new Float32Array((n + 1) * 2 * 3), index: number[] = [];
    for (let i = 0; i <= n; i++) for (let k = 0; k < 2; k++) at.set([i / n, k, 0], (i * 2 + k) * 3);
    for (let i = 0; i < n; i++) index.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(at, 3)); g.setIndex(index);
    this.mesh = new Mesh(g, new ShaderMaterial({
      ...GLOWING, uniforms: this.u,
      vertexShader: `varying vec2 vUv; uniform vec3 uRim; uniform float uRadius;
        void main() {
          float a = position.x * 6.2831853; vUv = position.xy;
          vec3 at = uRim + uRadius * vec3(cos(a), 0.0, sin(a)), along = vec3(-sin(a), 0.0, cos(a)), across = normalize(cross(along, cameraPosition - at));
          at += across * (position.y - 0.5) * ${BAND} * mix(0.6, 1.0, abs(sin(a))) + normalize(cameraPosition - at) * 0.06;
          gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.0);
        }`,
      fragmentShader: `varying vec2 vUv; uniform sampler2D uSparks; uniform vec3 uOff; uniform float uPower;
        void main() {
          vec2 uv = vec2(vUv.x + uOff.x, uOff.z > 0.5 ? 1.0 - vUv.y : vUv.y), low = vec2(0.0);
          uv.x = fract(uv.x); low = vec2(uv.x, clamp(uv.y, 0.01, 0.99));
          float hot = texture2D(uSparks, vec2(uv.x, (${RINGS * 80}.0 + (uOff.y + low.y) * 160.0) / ${RINGS * 240}.0)).r, haze = texture2D(uSparks, vec2(uv.x, (uOff.y + low.y) * 80.0 / ${RINGS * 240}.0)).r;
          haze *= smoothstep(0.0, 0.3, uv.y) * smoothstep(1.0, 0.7, uv.y);
          haze = 1.0 - exp(-haze * 2.6); hot = min(1.0, hot * 1.7);
          gl_FragColor = vec4(mix(vec3(0.08, 0.60, 1.0) * haze, vec3(0.92, 0.98, 1.0), hot), max(hot, haze * 0.55)) * uPower;
        }`,
    }));
    this.mesh.frustumCulled = false; this.mesh.visible = false;
  }

  ready(): void { this.u.uSparks.value ??= load('sparks'); }

  update(on: boolean, dt: number): void {
    this.mesh.visible = on;
    if (!on) return;
    this.ready();
    this.u.uRim.value.set(RIM.x, RIM.y + RIM_TUBE * 0.5, RIM.z); this.u.uRadius.value = RIM_R + RIM_TUBE * 0.5;
    if ((this.wait -= dt) > 0) return;
    this.wait = 0.06;
    this.u.uOff.value.set(Math.random(), Math.floor(Math.random() * RINGS), Math.random() < 0.5 ? 1 : 0);
    this.u.uPower.value = 0.8 + 0.2 * Math.random();
  }
}
const A = new Vector3();
