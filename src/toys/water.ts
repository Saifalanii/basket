import { fetchOcean, OCEAN, RIPPLED } from '../render/ocean.ts';
import { Color, DoubleSide, DynamicDrawUsage, IcosahedronGeometry, InstancedMesh, Matrix4, ShaderMaterial, Vector3, type Side } from 'three';
/** Ripples: each a direction and length in the bottle, a speed, and its share of the height. */
const RIPPLES: [x: number, y: number, z: number, speed: number, high: number][] = [
  [6.2, 2.1, 3.4, 5.4, 0.42], [-4.1, 5.2, 7.3, 6.3, 0.3], [9.7, -4.4, -5.6, 7.9, 0.17], [-12.3, 8.1, 9.4, 9.6, 0.11],
];
const WAVES = /* glsl */ `
uniform highp float uTime, uRough;
float waves(vec3 p) { return uRough * (${RIPPLES.map(([x, y, z, s, h]) => `${h.toFixed(3)} * sin(dot(p, vec3(${x.toFixed(2)}, ${y.toFixed(2)}, ${z.toFixed(2)})) + uTime * ${s.toFixed(2)})`).join(' + ')}); }
vec3 slope(vec3 p) { return uRough * (${RIPPLES.map(([x, y, z, s, h]) => `${h.toFixed(3)} * cos(dot(p, vec3(${x.toFixed(2)}, ${y.toFixed(2)}, ${z.toFixed(2)})) + uTime * ${s.toFixed(2)}) * vec3(${x.toFixed(2)}, ${y.toFixed(2)}, ${z.toFixed(2)})`).join(' + ')}); }`;


/** What the shaders have to know of a liquid. The colours are for shallow and deep, the line where it meets the glass, and the dark and light of its waves. */
export const liquid = () => (fetchOcean(), {
  uOcean: OCEAN,
  uUp: { value: new Vector3(0, 1, 0) }, uHigh: { value: 0 }, uTime: { value: 0 }, uRough: { value: 0 },
  uShallow: { value: new Color(0.012, 0.29, 0.46) }, uDeep: { value: new Color(0.003, 0.045, 0.20) }, uLine: { value: new Color(0.18, 0.372, 0.396) },
  uDark: { value: new Color(0.005, 0.15, 0.34) }, uLight: { value: new Color(0.03, 0.42, 0.56) }, uClear: { value: 0.3 },
});
export type Liquid = ReturnType<typeof liquid>;

/** The liquid as seen through the glass, on the far side or the near one. */
export const bodyOf = (uniforms: Liquid, side: Side) => new ShaderMaterial({
  side, transparent: true, depthWrite: false, uniforms,
  vertexShader: 'varying vec3 vL, vN, vP; void main(){ vL = position; vN = mat3(modelMatrix) * normal; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: /* glsl */ `
varying vec3 vL, vN, vP; uniform vec3 uUp, uShallow, uDeep, uLine; uniform float uHigh, uClear; ${WAVES}
void main() {
  float deep = uHigh + waves(vL) - dot(vL, uUp);
  if (deep < 0.0) discard;
  float c = abs(dot(normalize(vN), normalize(cameraPosition - vP)));
  // Light goes on through shallow water, and the depth is darker.
  vec3 sea = mix(uShallow, uDeep, smoothstep(0.0, 0.6, deep));
  // The waves above let the light through in soft shafts, that fade on the way down.
  float across = dot(vL, normalize(cross(uUp, vec3(0.0, 0.0, 1.0)) + vec3(1e-4))) + 0.4 * vL.z, shaft = sin(across * 9.0 + uTime * 0.7 + 1.6 * sin(across * 5.3 - uTime * 0.5)) * sin(across * 23.0 - uTime * 0.9);
  sea += uLine * (0.55 * smoothstep(0.0, 0.9, shaft) * exp(-deep * 3.2) + 0.20 * exp(-deep * 7.0));
  sea += uLine * 1.7 * exp(-pow((deep - 0.008) * 95.0, 2.0)); // the bright line where it meets the glass
  sea *= 1.0 - 0.35 * exp(-pow((deep - 0.034) * 60.0, 2.0)); // and the dark one below it
  gl_FragColor = vec4(sea, ${side ? '0.9' : 'mix(0.72, uClear, c)'});
  #include <colorspace_fragment>
}`,
});

/** Its surface: a sheet that waves, cut off at the glass by the bottle's own `radius(x)`. */
export const surfaceOf = (uniforms: Liquid, radius: string, bottle: Matrix4) => new ShaderMaterial({
  side: DoubleSide, transparent: true, depthWrite: false, uniforms: { ...uniforms, uBottle: { value: bottle } },
  vertexShader: /* glsl */ `
uniform vec3 uUp; uniform mat4 uBottle; ${WAVES} varying vec3 vL, vP, vT, vB; varying vec2 vS;
void main() {
  vS = position.xz; vT = mat3(modelMatrix) * vec3(1.0, 0.0, 0.0); vB = mat3(modelMatrix) * vec3(0.0, 0.0, 1.0);
  vec3 p = transpose(mat3(uBottle)) * ((modelMatrix * vec4(position, 1.0)).xyz - uBottle[3].xyz); // as the bottle sees it
  p += uUp * waves(p);
  vL = p; vec4 w = uBottle * vec4(p, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
}`,
  fragmentShader: /* glsl */ `
varying vec3 vL, vP, vT, vB; varying vec2 vS; uniform vec3 uUp, uDark, uLight; uniform mat4 uBottle; ${WAVES} ${radius} ${RIPPLED}
void main() {
  float r = radius(vL.x) - 0.004, edge = r - length(vL.yz);
  if (edge < 0.0) discard;
  // The swell by its shape, the small waves on it from the picture: more of them the more it is stirred.
  vec3 sm = rippled(vS * 0.62, uTime * 1.3); float wild = smoothstep(0.004, 0.05, uRough);
  vec3 g = slope(vL), n = normalize(mat3(uBottle) * (uUp - (g - uUp * dot(g, uUp))) - (vT * sm.x + vB * sm.y) * mix(0.30, 0.80, wild));
  vec3 v = normalize(cameraPosition - vP);
  if (dot(n, v) < 0.0) n = -n;
  float c = max(0.0, dot(n, v)), f = 0.03 + 0.97 * pow(1.0 - c, 5.0);
  vec3 s = reflect(-v, n);
  vec3 sky = mix(vec3(0.22, 0.56, 0.74), vec3(0.85, 0.94, 1.0), smoothstep(-0.1, 0.8, s.y));
  float sun = pow(max(0.0, dot(s, normalize(vec3(-0.45, 0.72, 0.52)))), 90.0);
  float high = waves(vL) / max(uRough, 0.004);
  vec3 sea = mix(uDark, uLight, clamp(0.40 + high * 0.30 + (sm.x - sm.y) * 0.75, -0.15, 1.35));
  sun += 0.5 * pow(max(0.0, dot(s, normalize(vec3(0.38, 0.80, 0.30)))), 220.0);
  float foam = smoothstep(0.022, 0.0, edge) * 0.55 + smoothstep(0.55, 1.0, waves(vL) / max(uRough, 0.004)) * smoothstep(0.022, 0.06, uRough) * (0.25 + 0.9 * sm.z) + smoothstep(0.35, 0.9, sm.z) * 0.55 * wild;
  vec3 col = mix(mix(sea, sky, f * 0.6), vec3(1.0), foam) + vec3(1.0, 0.97, 0.9) * sun * 0.9;
  gl_FragColor = vec4(col, 0.86);
  #include <colorspace_fragment>
}`,
});

/** A drop in the air. */
export interface Drop { p: Vector3; v: Vector3; life: number; size: number }
/** How large one is: many small ones and now and then a big one. */
export const dropSize = (random: number): number => 0.35 + 2.1 * random ** 3;
/** Drops as real ones look: clear in the middle, bright at the edge, no two alike and drawn out along the way they fly. */
export function dropsOf(uniforms: Liquid, count: number): InstancedMesh {
  const g = new IcosahedronGeometry(0.0135, 3), at = g.getAttribute('position');
  for (let i = 0; i < at.count; i++) {
    const x = at.getX(i) / 0.0135, y = at.getY(i) / 0.0135, z = at.getZ(i) / 0.0135;
    const k = (1 + 0.16 * Math.sin(x * 3.1 + y * 2.3 + 0.7) + 0.13 * Math.sin(z * 3.7 - x * 1.9)) * (1 - 0.28 * Math.max(0, -x)); // thinner at the tail
    at.setXYZ(i, at.getX(i) * k, at.getY(i) * k, at.getZ(i) * k);
  }
  g.computeVertexNormals();
  const m = new InstancedMesh(g, new ShaderMaterial({
    transparent: true, depthWrite: false, uniforms,
    vertexShader: 'varying vec3 vN, vP; void main() { mat4 k = modelMatrix * instanceMatrix; vN = mat3(k) * normal; vec4 w = k * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */ `
varying vec3 vN, vP; uniform vec3 uLight, uShallow;
void main() {
  vec3 n = normalize(vN), v = normalize(cameraPosition - vP);
  float c = max(0.0, dot(n, v)), rim = pow(1.0 - c, 2.0);
  float sun = smoothstep(0.93, 0.97, dot(n, normalize(vec3(-0.45, 0.62, 0.64)))), low = smoothstep(0.2, 0.9, dot(n, normalize(vec3(0.35, -0.8, 0.3))));
  // The light of above gathers at its foot.
  vec3 col = mix(uShallow, uLight * 1.6, low) + vec3(0.75, 0.9, 0.95) * rim * 0.55;
  gl_FragColor = vec4(mix(col, vec3(1.0), sun), clamp(0.42 + 0.5 * rim + 0.3 * low + sun, 0.0, 1.0));
  #include <colorspace_fragment>
}`,
  }), count);
  m.instanceMatrix.setUsage(DynamicDrawUsage);
  m.frustumCulled = false;
  return m;
}
export function putDrop(m: InstancedMesh, i: number, d: Drop): void {
  const s = d.life > 0 ? d.size * Math.min(1, d.life * 4) : 0, fast = d.v.length(), long = 1 + Math.min(1.4, fast * 0.6);
  F.copy(d.v).multiplyScalar(fast > 1e-3 ? 1 / fast : 0);
  if (fast <= 1e-3) F.set(0, 1, 0);
  A.set(F.z, F.x, F.y).cross(F).normalize(); G.crossVectors(F, A);
  const thin = s / Math.sqrt(long);
  m.setMatrixAt(i, PUT.makeBasis(F.multiplyScalar(s * long), A.multiplyScalar(thin), G.multiplyScalar(thin)).setPosition(d.p));
}
const F = new Vector3(), G = new Vector3(), PUT = new Matrix4();

/** How the surface of a liquid moves in something that is held in the hand. */
export class Slosh {
  /** Which way is up for it, in the room. It swings after gravity, as water in a bottle does. */
  readonly level = new Vector3(0, 1, 0);
  private readonly swing = new Vector3();
  rough = 0.012;
  clock = 0;
  /** How fast it swings (rad/s). */
  get upset(): number { return this.swing.length(); }

  /** `stirred` is whatever else ruffles it. */
  step(dt: number, down: Vector3, spin: Vector3, shake: number, stirred = 0): void {
    this.clock += dt;
    // It swings after gravity and past it, and comes to rest in a few seconds.
    const pull = Math.max(0.3, down.length());
    AIM.copy(down).multiplyScalar(-1 / pull);
    const n = Math.max(1, Math.ceil(dt / 0.008)), h = dt / n;
    for (let i = 0; i < n; i++) {
      this.swing.addScaledVector(A.subVectors(AIM, this.level), 62 * h);
      // Turning the bottle drags the water along with it a little.
      this.swing.addScaledVector(A.crossVectors(spin, this.level), 5 * h);
      this.swing.multiplyScalar(Math.exp(-1.5 * h));
      this.swing.addScaledVector(this.level, -this.swing.dot(this.level));
      const v = this.swing.length();
      if (v > 7) this.swing.multiplyScalar(7 / v);
      this.level.addScaledVector(this.swing, h).normalize();
    }
    const goal = Math.min(0.062, 0.007 + this.upset * 0.0085 + shake * 0.03 + stirred);
    this.rough += (goal - this.rough) * (1 - Math.exp(-dt / (goal > this.rough ? 0.12 : 1.1)));
  }

  /** How far a point of the surface stands above its middle. */
  wave(p: Vector3): number {
    let h = 0;
    for (const [x, y, z, s, high] of RIPPLES) h += high * Math.sin(p.x * x + p.y * y + p.z * z + this.clock * s);
    return h * this.rough;
  }
}
const AIM = new Vector3(), A = new Vector3();
