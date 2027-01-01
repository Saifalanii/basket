import { ConeGeometry, CylinderGeometry, DoubleSide, MeshPhysicalMaterial, MeshStandardMaterial, type BufferGeometry } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { lit } from './bounce.ts';
import { threads } from './cords.ts';

/** Nets whose cords have a pattern of their own. Each piece knows its row (a web's piece: how light it is), a number of its own, and if it is a knot. */
export type Weave = 'camo' | 'volcano' | 'frost' | 'tiger' | 'cosmic' | 'wire' | 'checks' | 'toxic' | 'web';

const CHAOS = /* glsl */ `
varying vec3 vOwn, vAt; varying float vShade; uniform float uTime;
float wh(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wn(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(wh(i), wh(i + vec3(1, 0, 0)), f.x), mix(wh(i + vec3(0, 1, 0)), wh(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(wh(i + vec3(0, 0, 1)), wh(i + vec3(1, 0, 1)), f.x), mix(wh(i + vec3(0, 1, 1)), wh(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
vec3 burn;
/** What the cord is dyed here. All lengths in cords: one piece of it is about six long. */
vec3 dyed() {
  burn = vec3(0.0);
  bool tie = vOwn.b > 0.5; float row = vOwn.r, own = vOwn.g * 60.0, a = atan(vAt.x, vAt.z), y = tie ? vAt.y * 60.0 : vAt.y * 6.0;
  vec3 q = vec3(vAt.x * 60.0, y, vAt.z * 60.0) + own, c = vec3(1.0);
  float deep = 1.0 - smoothstep(0.70, 0.95, vShade);
`;
const DYES: Record<Weave, string> = {
  camo: `float one = wn(q * 0.62), two = wn(q * 0.62 + 31.0), three = wn(q * 0.75 + 67.0);
    c = vec3(0.155, 0.175, 0.055); c = mix(c, vec3(0.42, 0.34, 0.16), smoothstep(0.52, 0.56, one)); c = mix(c, vec3(0.055, 0.075, 0.03), smoothstep(0.55, 0.59, two)); c = mix(c, vec3(0.13, 0.06, 0.025), smoothstep(0.64, 0.68, three));`,
  // Charred rope that still glows where its strands meet, the most in the lower half.
  volcano: `float heat = smoothstep(0.02, 0.62, row) * (1.0 - 0.45 * smoothstep(0.75, 1.0, row)), breath = 0.72 + 0.28 * sin(uTime * 1.7 + own) * sin(uTime * 0.9 + row * 5.0);
    float ash = wn(q * 1.9), ember = smoothstep(0.34, 0.88, deep * 0.62 + 0.75 * wn(q * 0.8 + vec3(0.0, uTime * 0.25, 0.0)) * heat);
    c = mix(vec3(0.030, 0.022, 0.022), vec3(0.11, 0.085, 0.08), ash);
    burn = mix(vec3(1.0, 0.05, 0.0), vec3(1.0, 0.36, 0.03), ember * heat) * ember * heat * breath * 3.0 + vec3(0.26, 0.014, 0.0) * heat * heat * breath;`,
  frost: `float rime = wn(q * 2.6), glint = step(0.985, wh(floor(q * 2.4)));
    c = mix(vec3(0.30, 0.62, 0.86), vec3(0.90, 0.97, 1.0), smoothstep(0.25, 0.75, wn(q * 0.9)) * 0.55 + 0.30 * rime); burn = vec3(0.10, 0.20, 0.28) * (0.5 + deep) + glint * 0.5;`,
  // Rings round the cord, each a little askew and not all as wide.
  tiger: `float band = abs(fract(y / (tie ? 3.0 : 2.0) + 0.07 * sin(a + own) + 0.12 * (wn(q * 0.6) - 0.5)) - 0.5) * 2.0; c = mix(vec3(0.95, 0.24, 0.012), vec3(1.0, 0.42, 0.05), wn(q * 1.2)); c = mix(c, vec3(0.022, 0.014, 0.012), smoothstep(0.64, 0.70, band)); if (tie) c = vec3(0.022, 0.014, 0.012);`,
  cosmic: `float cloud = wn(q * 0.42); c = mix(vec3(0.05, 0.055, 0.50), vec3(0.32, 0.05, 0.56), smoothstep(0.0, 0.75, row + 0.55 * (cloud - 0.5))); c = mix(c, vec3(0.80, 0.14, 0.58), 0.65 * smoothstep(0.58, 0.78, wn(q * 0.5 + 19.0)));
    vec3 cell = floor(q * 2.3); float star = step(0.955, wh(cell)) * smoothstep(0.55, 0.10, length(fract(q * 2.3) - 0.5)), blink = 0.55 + 0.45 * sin(uTime * 2.2 + 40.0 * wh(cell + 3.0));
    c = mix(c, vec3(1.0, 0.86, 0.52), star); burn = c * 0.10 + vec3(1.0, 0.80, 0.42) * star * blink;`,
  wire: `c = tie ? vec3(0.50, 0.52, 0.56) : mix(vec3(0.10, 0.105, 0.12), vec3(0.62, 0.65, 0.70), smoothstep(0.68, 1.0, vShade));`,
  checks: `float side = tie ? 0.0 : step(0.5, fract(y / 3.0 + 0.25)); c = mix(vec3(0.022), vec3(0.93, 0.91, 0.87), side);`,
  toxic: `float turn = fract(y / 3.0 + a / 6.2831853), on = tie ? 0.0 : smoothstep(0.24, 0.27, turn) * smoothstep(1.0, 0.96, turn);
    c = mix(vec3(0.022, 0.030, 0.018), vec3(0.42, 0.90, 0.02), on); burn = vec3(0.19, 0.46, 0.0) * on * (0.65 + 0.25 * sin(uTime * 2.0 + row * 6.0));`,
  web: `float dew = smoothstep(0.93, 0.98, wh(floor(q * 1.2))); c = vec3(0.84, 0.86, 0.94) * row; burn = (vec3(0.26, 0.27, 0.34) + dew * 0.5) * row * row;`,
};

const time = { value: 0 };
/** The embers breathe and the stars twinkle. */
export const pass = (dt: number): void => { time.value = (time.value + dt) % 1000; };

export function weavePaint(kind: Weave): MeshStandardMaterial {
  const metal = kind === 'wire', ice = kind === 'frost';
  const m = new MeshStandardMaterial(metal ? { metalness: 0.72, roughness: 0.36, envMapIntensity: 3.0, vertexColors: true }
    : ice || kind === 'web' ? { roughness: ice ? 0.28 : 0.55, vertexColors: true } : { bumpMap: threads(false).bumpMap, bumpScale: 1.2, roughness: 1, vertexColors: true });
  m.customProgramCacheKey = () => `weave ${kind}`;
  m.onBeforeCompile = (s) => {
    s.uniforms.uTime = time;
    s.vertexShader = `varying vec3 vOwn, vAt; varying float vShade;\n${s.vertexShader}`.replace('#include <color_vertex>', '#include <color_vertex>\nvOwn = instanceColor; vAt = position; vShade = color.r;');
    s.fragmentShader = `${CHAOS}${DYES[kind]}\nreturn c; }\n${s.fragmentShader}`
      .replace('#include <color_fragment>', `diffuseColor.rgb *= dyed() * mix(${ice ? '0.6' : '0.28'}, 1.0, vShade);`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += burn;');
  };
  return metal ? m : lit(m, 'thing');
}

/** An icicle that hangs from its thick end, 1 long: two lengths grown together, and not quite round. */
export function icicle(): BufferGeometry {
  const g = mergeGeometries([new ConeGeometry(0.10, 1, 9, 7).rotateX(Math.PI).translate(0, -0.5, 0), new ConeGeometry(0.075, 0.62, 8, 4).rotateX(Math.PI).translate(0.07, -0.30, 0.02)])!, p = g.getAttribute('position');
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = 1 + 0.16 * Math.sin(y * 23) + 0.08 * Math.sin(y * 51); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
  g.computeVertexNormals();
  return g;
}
export const iciclePaint = (): MeshPhysicalMaterial => new MeshPhysicalMaterial({ color: '#cdeeff', roughness: 0.12, transparent: true, opacity: 0.82, emissive: '#2f6f98', emissiveIntensity: 0.55, side: DoubleSide, clearcoat: 1, clearcoatRoughness: 0.1 });

/** A piece of silk, 1 long. */
export const silk = (thick: number): BufferGeometry => {
  const g = new CylinderGeometry(thick, thick, 1, 6, 1, true);
  g.setAttribute('color', g.getAttribute('normal').clone());
  const c = g.getAttribute('color'); for (let i = 0; i < c.count; i++) c.setXYZ(i, 1, 1, 1);
  return g;
};
