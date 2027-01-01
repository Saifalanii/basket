import { DataTexture, FloatType, Matrix3, Matrix4, MeshDepthMaterial, RGBADepthPacking, RGBAFormat, type Quaternion, type WebGLProgramParametersWithUniforms } from 'three';

/** The file (tools/flat.py): for 64 by 33 directions, 8 moments long, where the skin of a ball has gone and where it then faces. */
const WIDE = 64, HIGH = 33, KEYS = 8;
const u = { uFlat: { value: null as DataTexture | null }, uLimp: { value: 0 }, uTurn: { value: new Matrix3() } };
const M = new Matrix4();

let coming: Promise<void> | null = null;
/** Fetched ahead of the first round in which a ball can lose its air. */
export const loadFlat = (): Promise<void> => (coming ??= fetch('./balls/flat.bin').then(async (r) => {
  if (!r.ok) throw new Error('flat');
  const from = new Int16Array(await r.arrayBuffer()), n = WIDE * HIGH * KEYS, to = new Float32Array(n * 8);
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { to[i * 4 + k] = (from[i * 6 + k] / 32767) * 2; to[(n + i) * 4 + k] = (from[i * 6 + 3 + k] / 32767) * 2; }
  const t = new DataTexture(to, WIDE, HIGH * KEYS * 2, RGBAFormat, FloatType);
  t.needsUpdate = true;
  u.uFlat.value = t;
}).catch(() => { coming = null; }));

/** How flat the ball is, 0 to 1, and how it is turned. Gives whether that can be shown. */
export function setFlat(limp: number, turned: Quaternion): boolean {
  u.uLimp.value = u.uFlat.value ? limp : 0;
  if (u.uLimp.value) u.uTurn.value.setFromMatrix4(M.makeRotationFromQuaternion(turned));
  return u.uLimp.value > 0;
}

const TURN = /* glsl */ `
vec3 alongWith(vec3 n, vec3 from, vec3 to) { // turned as from turns to to
  vec3 v = cross(from, to); float c = max(dot(from, to), -0.98);
  return n * c + cross(v, n) + v * dot(v, n) / (1.0 + c);
}`;
/** Gives `crumple(position, normal)` for a vertex shader: it moves a point of a ball to where it is on the empty skin. */
export const CRUMPLE = /* glsl */ `
uniform highp sampler2D uFlat; uniform float uLimp; uniform mat3 uTurn;
${TURN}
vec3 skinAt(ivec2 a, vec2 f, int page) {
  int b = (a.x + 1) % ${WIDE}, c = min(a.y + 1, ${HIGH - 1});
  return mix(mix(texelFetch(uFlat, ivec2(a.x, a.y + page), 0).xyz, texelFetch(uFlat, ivec2(b, a.y + page), 0).xyz, f.x),
             mix(texelFetch(uFlat, ivec2(a.x, c + page), 0).xyz, texelFetch(uFlat, ivec2(b, c + page), 0).xyz, f.x), f.y);
}
void crumple(inout vec3 p, inout vec3 n, out vec3 from, out vec3 to) {
  from = normalize(p); to = from;
  if (uLimp <= 0.0) return;
  vec3 d = uTurn * from;
  vec2 at = vec2(fract(atan(d.z, -d.x) / 6.2831853) * ${WIDE}.0, acos(clamp(d.y, -1.0, 1.0)) / 3.14159265 * ${HIGH - 1}.0);
  ivec2 a = ivec2(at); a.x = a.x % ${WIDE}; vec2 f = fract(at);
  float t = uLimp * ${KEYS - 1}.0; int k = min(int(t), ${KEYS - 2}); t -= float(k);
  vec3 q = mix(skinAt(a, f, k * ${HIGH}), skinAt(a, f, (k + 1) * ${HIGH}), t);
  to = normalize(mix(skinAt(a, f, (k + ${KEYS}) * ${HIGH}), skinAt(a, f, (k + ${KEYS + 1}) * ${HIGH}), t)) * uTurn;
  p = (q * length(p)) * uTurn;
  n = alongWith(n, from, to);
}`;
export const FLAT_UNIFORMS = u;

/** Lets a standard material's ball go flat, with the grain of its skin. */
export function flatten(shader: WebGLProgramParametersWithUniforms): void {
  Object.assign(shader.uniforms, u);
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>\n${CRUMPLE}\nvarying vec3 vFrom, vTo; vec3 flatAt;`)
    .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nflatAt = position; crumple(flatAt, objectNormal, vFrom, vTo);')
    .replace('#include <begin_vertex>', 'vec3 transformed = flatAt;');
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>\nvarying vec3 vFrom, vTo; uniform float uLimp;\n${TURN}`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
#ifdef USE_NORMALMAP_OBJECTSPACE
  if (uLimp > 0.0) normal = normalize(normalMatrix * alongWith(texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0, normalize(vFrom), normalize(vTo)));
#endif`);
}
/** For its shadow. */
export function flatShadow(): MeshDepthMaterial {
  const m = new MeshDepthMaterial({ depthPacking: RGBADepthPacking });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${CRUMPLE}`)
      .replace('#include <begin_vertex>', 'vec3 transformed = position, nn = vec3(0.0), ff, tt; crumple(transformed, nn, ff, tt);');
  };
  return m;
}
