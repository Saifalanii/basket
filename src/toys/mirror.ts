import { ShaderChunk, type MeshStandardMaterial } from 'three';

/** How film sees light: what is very bright loses its colour instead of turning into a flat patch (AgX, as in Blender, with a little more contrast). */
const FILM = /* glsl */ `
vec3 film(vec3 c) {
  c = mat3(0.856627153315983, 0.137318972929847, 0.11189821299995, 0.0951212405381588, 0.761241990602591, 0.0767994186031903, 0.0482516061458583, 0.101439036467562, 0.811302368396859)
    * (mat3(0.6274, 0.0691, 0.0164, 0.3293, 0.9195, 0.0880, 0.0433, 0.0113, 0.8956) * max(c, 0.0));
  c = clamp((log2(max(c, 1e-10)) + 12.47393) / 16.5, 0.0, 1.0);
  vec3 a = c * c, b = a * a;
  c = 15.5 * b * a - 40.14 * b * c + 31.96 * b - 6.868 * a * c + 0.4298 * a + 0.1191 * c - 0.00232;
  c = pow(max(c, 0.0), vec3(CONTRAST)); c = mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 1.28);
  c = mat3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826, -0.11060664309660323, 1.157823702216272, -0.11060664309660294, -0.016493938717834573, -0.016493938717834257, 1.2519364065950405) * c;
  return clamp(mat3(1.6605, -0.1246, -0.0182, -0.5876, 1.1329, -0.1006, -0.0728, -0.0083, 1.1187) * pow(max(c, 0.0), vec3(2.2)), 0.0, 1.0);
}`.replace('CONTRAST', '1.34');

/** The cup itself, as round things that a ray can meet: the bowl, the ball, the foot and the two steps of the base. In the measure of tools/trophy.py. */
const CUP = /* glsl */ `
varying vec3 vCup; uniform mat4 modelMatrix;
void cone(vec3 o, vec3 d, vec2 a, vec2 b, float what, inout float t, inout vec3 n, inout float hit) {
  float k = (b.x - a.x) / (b.y - a.y), r = a.x + k * (o.y - a.y), A = dot(d.xz, d.xz) - k * k * d.y * d.y, B = dot(o.xz, d.xz) - r * k * d.y, D = B * B - A * (dot(o.xz, o.xz) - r * r);
  if (D < 0.0 || abs(A) < 1e-5) return;
  float s = (-B - sqrt(D)) / A; vec3 h = o + d * s;
  if (s < 0.03 || s > t || h.y < a.y || h.y > b.y) return;
  vec3 m = vec3(h.x, -k * (r + k * d.y * s), h.z);
  if (dot(m, d) < 0.0) { t = s; n = normalize(m); hit = what; }
}
void plate(vec3 o, vec3 d, float y, float r, inout float t, inout vec3 n, inout float hit) {
  float s = (y - o.y) / d.y; vec2 h = o.xz + d.xz * s;
  if (d.y < 0.0 && s > 0.01 && s < t && dot(h, h) < r * r) { t = s; n = vec3(0.0, 1.0, 0.0); hit = 3.0; }
}
vec3 room(vec3 way, float blur) { return textureLod(envMap, envMapRotation * (mat3(modelMatrix) * way), blur).rgb * envMapIntensity; }
/** What gold mirrors where the cup itself is in the way of the studio. */
vec3 itself(vec3 o, vec3 d, out float there) {
  vec3 n = vec3(0.0); there = 1.0;
  float t = 9.0, hit = 0.0;
  cone(o, d, vec2(0.060, 0.742), vec2(0.190, 0.782), 1.0, t, n, hit); cone(o, d, vec2(0.190, 0.782), vec2(0.250, 0.840), 1.0, t, n, hit); cone(o, d, vec2(0.250, 0.840), vec2(0.277, 0.942), 1.0, t, n, hit);
  cone(o, d, vec2(0.277, 0.942), vec2(0.300, 1.162), 1.0, t, n, hit); cone(o, d, vec2(0.300, 1.162), vec2(0.360, 1.300), 1.0, t, n, hit);
  cone(o, d, vec2(0.250, 0.285), vec2(0.150, 0.350), 4.0, t, n, hit); cone(o, d, vec2(0.150, 0.350), vec2(0.058, 0.415), 4.0, t, n, hit);
  cone(o, d, vec2(0.376, 0.055), vec2(0.375, 0.270), 3.0, t, n, hit); plate(o, d, 0.270, 0.378, t, n, hit); plate(o, d, 0.055, 0.430, t, n, hit);
  vec3 c = o - vec3(0.0, 0.588, 0.0); float B = dot(c, d), D = B * B - dot(c, c) + 0.0296;
  if (D > 0.0) { float s = -B - sqrt(D); if (s > 0.02 && s < t) { t = s; n = normalize(c + d * s); hit = 2.0; } }
  if (hit < 0.5) { there = 0.0; return n; }
  if (BLUR > 1.0 && dot(c, c) < 0.033 && hit > 2.5) return room(normalize(vec3(d.x, 0.35, d.z)), 3.0) * vec3(1.0, 0.60, 0.16) * 0.7; // below the ball are golden leaves
  vec3 h = o + d * t; float turn = atan(h.x, h.z);
  if (hit < 1.5) {
    // The bowl bends smoothly, and has ribs below.
    float s = h.y - 0.742, k = mix(3.2, 1.03, smoothstep(0.0, 0.07, s)); k = mix(k, 0.26, smoothstep(0.05, 0.15, s)); k = mix(k, 0.11, smoothstep(0.12, 0.25, s)); k = mix(k, 0.44, smoothstep(0.40, 0.53, s));
    n = vec3(normalize(h.xz), -k).xzy; n += vec3(n.z, 0.0, -n.x) * 0.7 * cos(turn * 24.0) * (1.0 - smoothstep(0.150, 0.172, s)); n = normalize(n);
  } else if (hit > 3.5) n = normalize(n + vec3(n.z, 0.0, -n.x) * 0.6 * cos(turn * 28.0));
  vec3 on = reflect(d, n), got = room(on, hit < 1.5 || hit > 3.5 ? 1.0 : hit < 2.5 ? 2.5 : 0.5);
  if (hit > 2.5 && hit < 3.5) return got * (0.04 + 0.96 * pow(1.0 - max(0.0, dot(on, n)), 5.0));
  if (hit < 2.5 && hit > 1.5) { vec3 q = abs(mat3(0.7645, -0.5458, 0.3429, -0.0179, 0.5138, 0.8577, -0.6443, -0.6619, 0.3830) * n); return got * GOLDEN_BALL * (1.0 - 0.9 * smoothstep(0.055, 0.030, min(min(q.x, q.y), abs(q.x - sqrt(0.30 + 0.22 * q.y * q.y))))); }
  return got * vec3(1.0, 0.60, 0.16) * mix(0.55, 1.0, smoothstep(0.0, 0.25, t));
}
vec3 mirrored(vec3 eye, vec3 normal) {
  vec3 w = reflect(-eye, normal); vec3 f = fwidth(w);
  // Where it bends a lot within one point of the screen, it shows all of what is there, and does not glitter.
  float blur = max(BLUR, min(4.0, log2(max(1.0, length(f) * 50.0)))); vec3 far = textureLod(envMap, envMapRotation * (vec4(w, 0.0) * viewMatrix).xyz, blur).rgb * envMapIntensity;
  
  vec3 d = normalize((vec4(w, 0.0) * viewMatrix).xyz * mat3(modelMatrix)), o = vec3(vCup.x, vCup.y + 0.845, vCup.z) / 1.10;
  // The leather has a grain. What it shows of the cup follows the round ball, or it breaks up into spots.
  if (BLUR > 1.0 && BLUR < 2.0) d = normalize(mix(d, normalize((vec4(reflect(-eye, normalize(vNormal)), 0.0) * viewMatrix).xyz * mat3(modelMatrix)), 0.93));
  float there; vec3 near_ = itself(o, d, there);
  // Small ribs and curls show too much at once for a sharp picture of it: there the two run together.
  // So does the underside of the bowl, where ribs show in ribs.
  float under = vCup.y > -0.02 ? smoothstep(-0.1, -0.5, normalize(vNormal * mat3(viewMatrix) * mat3(modelMatrix)).y) : 0.0;
  return mix(far, mix(near_, far * 0.35, clamp(0.12 + 0.30 * blur + 0.45 * under, 0.0, 0.8)), there);
}`.replace('GOLDEN_BALL', 'vec3(1.0, 0.40, 0.07)');

/** Makes a shiny material mirror the cup it is part of, and look as on film. `blur` is 0 for a polished one: what three.js takes for its roughness is far too soft. */
export function mirroring<M extends MeshStandardMaterial>(m: M, blur = 0): M {
  const before = m.onBeforeCompile;
  m.toneMapped = false;
  // Without this the ball would be drawn as plain gold: to three.js all of these look like the same program.
  m.customProgramCacheKey = () => `cup${blur}${before}`;
  m.onBeforeCompile = (s, r) => {
    before.call(m, s, r);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCup;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCup = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_pars_fragment>', `#include <lights_physical_pars_fragment>\n#define BLUR ${blur.toFixed(2)}
${FILM}${CUP}`)
      .replace('#include <lights_fragment_maps>', ShaderChunk.lights_fragment_maps.replace('radiance += iblRadiance;', 'radiance = mirrored(geometryViewDir, geometryNormal); // not added to what is there: the soft light of the room lay over the gold like a veil'))
      .replace('#include <opaque_fragment>', 'outgoingLight = film(outgoingLight); outgoingLight = max(vec3(0.0), mix(vec3(dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722))), outgoingLight, 1.13)); // film takes the colour out of bright gold\n#include <opaque_fragment>');
  };
  return m;
}
