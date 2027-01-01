import {
  type BufferGeometry, Color, GLSL3, Group, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshStandardMaterial, NoBlending, ObjectSpaceNormalMap,
  OrthographicCamera, PlaneGeometry, Quaternion, RawShaderMaterial, RepeatWrapping, Scene, SphereGeometry,
  SRGBColorSpace, type Texture, TextureLoader, Vector3, WebGLRenderTarget, type WebGLRenderer,
} from 'three';
import type { BallDesign } from '../game/progress.ts';
import { BALL_R } from '../physics/dimensions.ts';
import { flatShadow, flatten, setFlat } from './flat.ts';
import { latticeGeometry } from './lattice.ts';
import { MirrorBall } from './mirrorball.ts';

/**
 * Bakes the ball's skin once per design: an albedo map (roughness in alpha is not
 * needed) and an object-space normal map with ~5,000 pebbles and recessed seams.
 */
const BAKE = /* glsl */ `
precision highp float;
precision highp int;
uniform vec3 uA, uB, uSeam;
uniform int uPattern;
uniform bool uNormal;
uniform sampler2D uPhoto;
in vec2 vUv;
out vec4 outColor;
const float PI = 3.14159265359;
const float PHI = 1.61803398875;

float hash(float n) { return fract(sin(n) * 43758.5453); }
float hash3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { return noise(p) * 0.5 + noise(p * 2.03) * 0.27 + noise(p * 4.1) * 0.15 + noise(p * 8.3) * 0.08; }

// Nearest point of a Fibonacci lattice on the sphere (after Keinert et al., via I. Quilez).
vec2 inverseSF(vec3 p, float n) {
  float m = 1.0 - 1.0 / n;
  float phi = min(atan(p.y, p.x), PI), cosT = p.z;
  float k = max(2.0, floor(log(n * PI * sqrt(5.0) * (1.0 - cosT * cosT)) / log(PHI + 1.0)));
  float Fk = pow(PHI, k) / sqrt(5.0);
  vec2 F = vec2(round(Fk), round(Fk * PHI));
  vec2 ka = 2.0 * F / n;
  vec2 kb = 2.0 * PI * (fract((F + 1.0) * PHI) - (PHI - 1.0));
  mat2 iB = mat2(ka.y, -ka.x, kb.y, -kb.x) / (ka.y * kb.x - ka.x * kb.y);
  vec2 c = floor(iB * vec2(phi, cosT - m));
  float d = 8.0, j = 0.0;
  for (int s = 0; s < 4; s++) {
    vec2 uv = vec2(float(s - 2 * (s / 2)), float(s / 2));
    float z = m - dot(ka, uv + c);
    float ct = clamp(z, -1.0, 1.0) * 2.0 - z;
    float i = floor(n * 0.5 - ct * n * 0.5);
    float ph = 2.0 * PI * fract(i * PHI);
    ct = 1.0 - (2.0 * i + 1.0) / n;
    float st = sqrt(1.0 - ct * ct);
    vec3 q = vec3(cos(ph) * st, sin(ph) * st, ct);
    float dd = dot(q - p, q - p);
    if (dd < d) { d = dd; j = i; }
  }
  return vec2(j, sqrt(d));
}

// Signed fields whose zero sets are the seams: two great circles and a pair of ovals.
vec3 fields(vec3 p) {
  float oval = p.x * p.x - 0.27 - 0.62 * p.y * p.y;
  vec3 g = vec3(2.0 * p.x, -1.24 * p.y, 0.0);
  g -= p * dot(g, p);
  return vec3(p.x, p.y, oval / max(length(g), 0.2));
}

const int CAMO = 6, LEOPARD = 7, ZEBRA = 8, TENNIS = 9, FOOTBALL = 10, BEACH = 11, EIGHT = 13, BASEBALL = 14, VOLLEY = 15, CANDY = 17, BERRY = 18, GOLF = 20, SKY = 21, JUPITER = 22, EYE = 23, RAINBOW = 25, PANELS = 26, WORN = 28, SPECTRUM = 29, NEON = 30, SWIRL = 31, WOOD = 32, GALAXY = 33, CROWN = 34, DOTS = 35, PATCHES = 36, STARRY = 37, WAVES = 38, CIRCUIT = 39, SUNDOWN = 40, CHECKER = 41, OCEAN = 42, LAVA = 43, TIEDYE = 44;

// A tennis ball's one winding seam, as a signed distance.
float tennis(vec3 p) {
  const float k = 3.4;
  vec3 g = vec3(-k * p.y, -k * p.x, 1.0);
  g -= p * dot(g, p);
  return (p.z - k * p.x * p.y) / length(g);
}

// A football's 32 faces: how far to the nearest edge, and whether this one is a pentagon.
vec2 football(vec3 p) {
  float best = -1.0, next = -1.0, pent = 0.0;
  for (int i = 0; i < 32; i++) {
    int axis = i % 3;
    float s1 = (i / 3) % 2 == 0 ? 1.0 : -1.0, s2 = (i / 6) % 2 == 0 ? 1.0 : -1.0;
    vec3 c;
    if (i < 12) c = vec3(0.0, s1, s2 * PHI) / 1.902113;
    else if (i < 24) c = vec3(0.0, s1 * PHI, s2 / PHI) / 1.7320508;
    else { int j = i - 24; axis = 0; c = vec3(j % 2 == 0 ? 1.0 : -1.0, (j / 2) % 2 == 0 ? 1.0 : -1.0, j / 4 == 0 ? 1.0 : -1.0) / 1.7320508; }
    if (axis == 1) c = c.zxy; else if (axis == 2) c = c.yzx;
    float d = dot(p, c) / (i < 12 ? 0.9393 : 0.9149);
    if (d > best) { next = best; best = d; pent = i < 12 ? 1.0 : 0.0; } else next = max(next, d);
  }
  return vec2((best - next) * 1.35, pent);
}

// A baseball's red stitches: slanted threads across the seam. One is about 7 degrees long.
float stitches(vec3 p) {
  float d = tennis(p) * 0.62, a = abs(d);
  float along = atan(p.y, p.x) / (2.0 * PI) * 60.0 + a * 11.0;
  float thread = abs(fract(along) - 0.5) / 60.0 * 2.0 * PI * length(p.xy);
  return smoothstep(0.024, 0.014, thread) * smoothstep(0.100, 0.090, a) * smoothstep(0.010, 0.018, a);
}

// Three strips on each of six sides. Gives the distance to the nearest edge, and which strip.
vec2 volley(vec3 p) {
  vec3 a = abs(p); float across, side;
  if (a.x >= a.y && a.x >= a.z) { across = p.y / a.x; side = a.x - max(a.y, a.z); }
  else if (a.y >= a.z) { across = p.z / a.y; side = a.y - max(a.x, a.z); }
  else { across = p.x / a.z; side = a.z - max(a.x, a.y); }
  across = atan(across) / (PI / 4.0) * 1.5 + 1.5;
  float k = clamp(floor(across), 0.0, 2.0), e = across < 0.5 || across > 2.5 ? 1.0 : abs(fract(across + 0.5) - 0.5);
  return vec2(min(e * 0.52, side * 0.7), k);
}

float gore(vec3 p) { return atan(p.y, p.x) / (2.0 * PI) * 6.0 + 3.0; }

// Eight wedges that wind from one pole to the other.
float swirl(vec3 p) { return (atan(p.y, p.x) + 1.3 * p.z) / (2.0 * PI) * 8.0 + 8.0; }

float seamDistance(vec3 p) {
  if (uPattern == SWIRL) return abs(fract(swirl(p) + 0.5) - 0.5) * 0.785 * length(p.xy) * 0.80;
  if (uPattern == TENNIS) return abs(tennis(p)) * 0.62;
  if (uPattern == FOOTBALL) return football(p).x;
  if (uPattern == BEACH) return min(abs(fract(gore(p) + 0.5) - 0.5) * 1.05 * length(p.xy), max(0.0, acos(abs(p.z)) - 0.2));
  vec3 f = abs(fields(p));
  return min(f.x, min(f.y, f.z));
}

// The green cap of a strawberry.
float leaf(vec3 p) {
  float r = acos(clamp(p.z, -1.0, 1.0)), a = atan(p.y, p.x);
  return smoothstep(0.03, -0.01, r - 0.20 - 0.50 * pow(0.5 + 0.5 * cos(a * 7.0 + 0.5 * sin(a * 2.0)), 0.8) * (0.85 + 0.3 * noise(vec3(cos(a), sin(a), 0.0) * 2.0)));
}
vec3 photo(vec2 uv) { return texture(uPhoto, uv).rgb; }

// The middle of a point of that lattice.
vec3 latticeAt(float i, float n) { float ph = 2.0 * PI * fract(i * PHI), ct = 1.0 - (2.0 * i + 1.0) / n, st = sqrt(1.0 - ct * ct); return vec3(cos(ph) * st, sin(ph) * st, ct); }

// Cracked rock: how far it is to the nearest crack, and a number for each piece.
vec2 rocks(vec3 p) {
  vec3 q = p * 3.3 + 0.16 * (vec3(noise(p * 9.0), noise(p * 9.0 + 7.0), noise(p * 9.0 + 13.0)) - 0.5), c0 = floor(q), near = vec3(0.0); float best = 9.0, own = 0.0;
  for (int i = 0; i < 27; i++) { vec3 c = c0 + vec3(i % 3 - 1, (i / 3) % 3 - 1, i / 9 - 1), o = c + 0.15 + 0.7 * vec3(hash3(c), hash3(c + 17.3), hash3(c + 41.7)); float d = dot(o - q, o - q); if (d < best) { best = d; near = o; own = hash3(c + 5.1); } }
  float edge = 9.0;
  for (int i = 0; i < 27; i++) { vec3 c = c0 + vec3(i % 3 - 1, (i / 3) % 3 - 1, i / 9 - 1), o = c + 0.15 + 0.7 * vec3(hash3(c), hash3(c + 17.3), hash3(c + 41.7)), d = o - near; if (dot(d, d) > 1e-5) edge = min(edge, dot(0.5 * (o + near) - q, normalize(d))); }
  return vec2(edge / 3.3, own);
}

float height(vec3 p) {
  if (uPattern == LAVA) { float e = min(rocks(p).x, seamDistance(p) - 0.018); return 0.040 * smoothstep(0.004, 0.050, e) + 0.014 * fbm(p * 11.0) + 0.006 * noise(p * 45.0); }
  float s = seamDistance(p);
  float land = smoothstep(0.029, 0.055, s);
  float d = inverseSF(p, 5200.0).y;
  float pebble = 1.0 - smoothstep(0.004, 0.024, d);
  if (uPattern == 4 || uPattern == 5) pebble *= 0.35;
  if (uPattern == BASEBALL) return stitches(p) * 0.012 + smoothstep(0.0, 0.014, abs(tennis(p)) * 0.62) * 0.008 + fbm(p * 30.0) * 0.004;
  if (uPattern == VOLLEY) return smoothstep(0.0, 0.045, volley(p).x) * 0.022 + pebble * 0.003;
  if (uPattern == EIGHT || uPattern == CANDY || uPattern == EYE) return 0.0;
  if (uPattern == SKY || uPattern == JUPITER) return pebble * 0.004 * land;
  if (uPattern == GOLF) { float r = inverseSF(p, 300.0).y; return smoothstep(0.0, 0.094, r) * 0.021; }
  if (uPattern == BERRY) { vec2 q = inverseSF(p, 170.0); return smoothstep(0.02, 0.10, q.y) * 0.016 * smoothstep(0.62, 0.80, acos(p.z)) + leaf(p) * 0.03; }
  if (uPattern == TENNIS) return smoothstep(0.02, 0.05, s) * 0.010 + (noise(p * 85.0) + noise(p * 47.0)) * 0.007;
  if (uPattern == FOOTBALL) return smoothstep(0.0, 0.05, s) * 0.030 + pebble * 0.002;
  if (uPattern == BEACH) return smoothstep(0.0, 0.03, s) * 0.006;
  return land * 0.017 + pebble * 0.0115 * land + fbm(p * 5.0) * 0.004;
}

// How much light a spot gives off of its own.
float glowing = 0.0;
// On a grid on the six sides of a cube: how far it is to the nearest line of a printed circuit, and to the nearest pad.
vec3 circuit(vec3 p) {
  vec3 a = abs(p); vec2 q; float side;
  if (a.x >= a.y && a.x >= a.z) { q = p.yz / a.x; side = p.x > 0.0 ? 1.0 : 2.0; } else if (a.y >= a.z) { q = p.xz / a.y; side = p.y > 0.0 ? 3.0 : 4.0; } else { q = p.xy / a.z; side = p.z > 0.0 ? 5.0 : 6.0; }
  q = (atan(q) / (PI / 4.0) * 0.5 + 0.5) * 5.0; vec2 c = clamp(floor(q), 0.0, 4.0), f = q - c - 0.5;
  float k = hash3(vec3(c * 1.7, side * 3.1) + 2.0), m = hash3(vec3(c * 2.3, side * 5.3) + 9.0), line = 9.0, pad = 9.0;
  if (k < 0.5) f.x = -f.x;
  // Either two bends at 45 degrees, or a line straight on and one that ends in a pad.
  if (m < 0.62) { line = min(abs(f.x + f.y - 0.5), abs(f.x + f.y + 0.5)) * 0.7071; }
  else { line = abs(f.x); pad = max(abs(f.x), abs(f.y)) - 0.02; if (f.y < 0.0 && m > 0.90) line = 9.0; }
  return vec3(line, pad, hash3(floor(p * 1.6 + 8.0)));
}

vec3 albedo(vec3 p) {
  vec3 f = fields(p);
  vec3 col = uA;
  if (uPattern == 1) {
    float k = f.z > 0.0 ? 0.0 : (f.y > 0.0 ? 1.0 : 2.0);
    vec3 cream = vec3(0.86, 0.82, 0.74);
    col = k < 0.5 ? cream : (k < 1.5 ? uA : uB);
    if (f.z > 0.0 && f.y * f.x > 0.0) col = mix(uA, uB, step(0.0, f.y));
  } else if (uPattern == 2) {
    col = f.z > 0.0 ? uB : uA;
  } else if (uPattern == PANELS) { // every panel in the other colour than its neighbours
    col = f.x * f.y * f.z > 0.0 ? uB : uA;
  } else if (uPattern == SWIRL) {
    col = mod(floor(swirl(p)), 2.0) < 0.5 ? uB : uA;
  } else if (uPattern == WORN) { // leather that has cracked and faded in patches, with scuffs
    float patches = fbm(p * 6.0 + 2.0 * noise(p * 11.0)), fine = noise(p * 26.0 + 3.0 * noise(p * 9.0));
    col = mix(uA, uB, 0.62 * smoothstep(0.46, 0.60, patches) * (0.55 + 0.45 * fine));
    col = mix(col, uA * 1.35 + 0.02, 0.55 * smoothstep(0.42, 0.30, patches));
    float vein = abs(noise(p * 7.0 + 1.5 * noise(p * 15.0) + 4.0) - 0.5);
    col = mix(col, vec3(0.80, 0.46, 0.28), 0.45 * smoothstep(0.016, 0.003, vein) * smoothstep(0.4, 0.6, noise(p * 4.0 + 9.0)));
  } else if (uPattern == SPECTRUM) { // colours that run into each other all the way round
    vec3 sum = vec3(0.0); float all = 0.0;
    for (int i = 0; i < 7; i++) {
      vec3 d = i == 0 ? vec3(0.75, -0.60, 0.25) : i == 1 ? vec3(0.45, 0.70, 0.55) : i == 2 ? vec3(-0.55, 0.45, 0.70) : i == 3 ? vec3(-0.10, -0.80, 0.60) : i == 4 ? vec3(-0.90, -0.30, -0.30) : i == 5 ? vec3(0.10, 0.60, -0.80) : vec3(0.40, -0.50, -0.77);
      vec3 c = i == 0 ? vec3(0.07, 0.62, 0.78) : i == 1 ? vec3(0.98, 0.58, 0.04) : i == 2 ? vec3(0.90, 0.10, 0.10) : i == 3 ? vec3(0.12, 0.09, 0.74) : i == 4 ? vec3(0.50, 0.04, 0.52) : i == 5 ? vec3(0.86, 0.04, 0.26) : vec3(0.10, 0.50, 0.30);
      float w = exp(8.0 * dot(p, normalize(d)));
      sum += c * w; all += w;
    }
    col = sum / all;
  } else if (uPattern == WOOD) { // boards' grain, bent a little, with the knife's cuts in it
    vec3 q = p + 0.10 * vec3(noise(p * 2.3), noise(p * 2.3 + 4.0), noise(p * 2.3 + 8.0));
    float grain = fbm(vec3(q.x * 1.6, q.y * 1.6, q.z * 15.0)), fine = noise(vec3(q.xy * 5.0, q.z * 70.0));
    col = mix(uA, uB, 0.55 * smoothstep(0.42, 0.68, grain) + 0.16 * fine);
    float cut = abs(fract(q.z * 6.5 + 0.5 * noise(q * vec3(2.0, 2.0, 3.0))) - 0.5);
    col = mix(col, uB * 0.55, 0.85 * smoothstep(0.035, 0.010, cut) * smoothstep(0.46, 0.60, noise(vec3(q.xy * 3.4, floor(q.z * 6.5) * 3.7))));
  } else if (uPattern == GALAXY) { // clouds in blue, violet and pink, with stars
    vec3 q = p * 1.3 + 0.7 * vec3(noise(p * 1.8), noise(p * 1.8 + 5.0), noise(p * 1.8 + 9.0));
    float puff = fbm(q * 2.1 + 3.0), side = smoothstep(0.36, 0.62, noise(p * 1.5 + 21.0));
    col = mix(vec3(0.035, 0.03, 0.30), vec3(0.17, 0.035, 0.46), side);
    vec3 cloud = mix(vec3(0.05, 0.30, 0.86), vec3(0.62, 0.10, 0.58), side);
    col = mix(col, cloud, smoothstep(0.42, 0.62, puff));
    col = mix(col, cloud * 1.25 + 0.12, 0.8 * smoothstep(0.56, 0.72, puff + 0.10 * (noise(p * 12.0) - 0.5)));
    vec2 star = inverseSF(p, 520.0);
    float size = hash(star.x + 3.0);
    col += vec3(0.9, 0.92, 1.0) * smoothstep(0.006 + 0.013 * size * size, 0.0, star.y) * step(0.62, hash(star.x));
    return mix(uSeam, col, smoothstep(0.026, 0.033, seamDistance(p)));
  } else if (uPattern == STARRY) { // a violet night with golden stars of four points
    float mist = fbm(p * 2.2 + 0.8 * noise(p * 3.0)); col = mix(uA * 0.75, uB, smoothstep(0.36, 0.74, mist));
    vec2 dust = inverseSF(p, 900.0); col += vec3(0.75, 0.68, 1.0) * smoothstep(0.011 * hash(dust.x + 1.0) + 0.002, 0.0, dust.y) * step(0.55, hash(dust.x));
    vec2 s = inverseSF(p, 70.0); vec3 m = latticeAt(s.x, 70.0), rx = normalize(cross(vec3(0.30, 0.94, 0.16), m)), ry = cross(m, rx); vec2 q = abs(vec2(dot(p - m, rx), dot(p - m, ry)));
    float big = step(0.42, hash(s.x + 7.0)) * (0.045 + 0.055 * hash(s.x + 2.0)), star = smoothstep(0.0, 0.14, sqrt(max(big, 0.001)) - sqrt(q.x) - sqrt(q.y) + 0.06) * step(0.01, big);
    col = mix(col, vec3(1.0, 0.72, 0.28), star); col += uB * 0.9 * exp(-s.y * 30.0) * step(0.01, big); glowing = star * 0.5;
    return mix(uSeam, col, smoothstep(0.026, 0.033, seamDistance(p)));
  } else if (uPattern == WAVES) { // broad bent bands in two colours, each with fine lines like a wave or the grain of wood
    vec3 q = p + 0.16 * vec3(noise(p * 1.9), noise(p * 1.9 + 4.0), noise(p * 1.9 + 8.0));
    float band = q.y * 2.5 + 0.55 * sin(q.x * 2.4 + 0.6) + 0.25 * q.z, in_ = fract(band), mint = smoothstep(0.0, 0.012, in_ - 0.02) * smoothstep(0.0, 0.012, 0.52 - in_);
    float lines = abs(fract(band * 7.0 + 1.1 * noise(vec3(q.x * 2.4, q.y * 6.0, q.z * 2.4))) - 0.5);
    col = mix(uB * (0.90 + 0.10 * smoothstep(0.05, 0.20, lines)), mix(uA * 0.66, uA * 1.08, smoothstep(0.04, 0.16, lines)), mint);
  } else if (uPattern == CIRCUIT) {
    vec3 w = circuit(p); float s = seamDistance(p), line = smoothstep(0.050, 0.034, w.x), pad = smoothstep(0.02, 0.0, w.y - 0.11), clear = smoothstep(0.075, 0.095, s);
    vec3 tone = f.x * f.y * f.z > 0.0 ? uB : uSeam; col = uA * (0.75 + 0.5 * noise(p * 4.0)); col = mix(col, uA * 2.2, smoothstep(0.12, 0.10, w.x) * clear * 0.6);
    col += tone * 0.22 * clear * exp(-max(0.0, min(w.x - 0.034, w.y - 0.11)) * 9.0);
    float on = max(line, pad) * clear; col = mix(col, tone, on);
    float twin = smoothstep(0.017, 0.022, s) * smoothstep(0.044, 0.038, s); vec3 rim = p.x * p.y > 0.0 ? uSeam : uB;
    col = mix(mix(uA * 0.5, col, smoothstep(0.048, 0.054, s)), rim, twin); glowing = 0.55 * max(on, twin); return col;
  } else if (uPattern == SUNDOWN) { // the sky after the sun has gone, with a grain in it
    float h = dot(p, normalize(vec3(0.30, 0.25, 0.92))) + 0.10 * (fbm(p * 2.0) - 0.5); vec3 mid = vec3(0.98, 0.10, 0.17);
    col = h > 0.05 ? mix(mid, uA, smoothstep(0.05, 0.85, h)) : mix(mid, uB, smoothstep(0.05, -0.75, h));
    col *= 0.90 + 0.20 * noise(p * 120.0); col += 0.10 * step(0.93, noise(p * 75.0));
  } else if (uPattern == CHECKER) {
    vec3 q = vec3(p.y, p.z, p.x); float lon = atan(q.y, q.x) / (2.0 * PI) * 12.0, lat = asin(clamp(q.z, -1.0, 1.0)) / PI * 9.0 + 4.5; vec2 f2 = fract(vec2(lon, lat));
    float on = mod(floor(lon) + floor(lat), 2.0), near = min(min(f2.x, 1.0 - f2.x) * 0.45 * sqrt(1.0 - q.z * q.z), min(f2.y, 1.0 - f2.y) * 0.35);
    if (lat < 1.0 || lat > 8.0) { on = lat < 1.0 ? 1.0 : 0.0; near = 1.0; } // a plain cap, where the squares would run together
    col = mix(uB, uA, abs(on - smoothstep(0.004, -0.004, near) * 0.5)); col *= 0.86 + 0.14 * smoothstep(0.0, 0.02, near); col *= 0.93 + 0.14 * fbm(p * 7.0);
  } else if (uPattern == OCEAN) { // curling waves with foam along their backs
    vec3 q = p; for (int i = 0; i < 3; i++) { vec2 s = inverseSF(q, 11.0); vec3 m = latticeAt(s.x, 11.0); float t = 2.6 * exp(-s.y * s.y * 7.0) * (hash(s.x) < 0.5 ? -1.0 : 1.0); q = q * cos(t) + cross(m, q) * sin(t) + m * dot(m, q) * (1.0 - cos(t)); q = normalize(q); }
    float v = q.y * 2.1 + 0.9 * fbm(q * 1.7) + 0.25 * sin(q.x * 3.0), b = fract(v), step_ = floor(v * 1.0);
    vec3 dark = uA * 0.55, light = vec3(0.07, 0.52, 0.66), pale = vec3(0.30, 0.78, 0.82);
    col = mix(dark, uA, smoothstep(0.02, 0.06, b)); col = mix(col, light, smoothstep(0.30, 0.33, b + 0.05 * noise(p * 9.0))); col = mix(col, pale, smoothstep(0.62, 0.65, b + 0.05 * noise(p * 8.0 + 3.0)));
    col = mix(col, uB, smoothstep(0.84, 0.87, b + 0.03 * noise(p * 14.0))); float drop = inverseSF(p, 420.0).y; col = mix(col, uB, smoothstep(0.014, 0.008, drop) * step(0.70, hash(inverseSF(p, 420.0).x)));
  } else if (uPattern == LAVA) { // black rock on fire underneath
    vec2 k = rocks(p); float e = min(k.x, seamDistance(p) - 0.018), heat = 0.75 + 0.5 * noise(p * 4.0);
    vec3 rock = uA * (1.1 + 1.0 * k.y) * (0.55 + 0.9 * fbm(p * 13.0)); float vein = abs(noise(p * 10.0 + 2.0 * noise(p * 16.0)) - 0.5);
    rock = mix(rock * 0.3, rock, smoothstep(0.004, 0.030, vein));
    vec3 fire = mix(uB, uSeam, smoothstep(0.016, -0.014, e) * heat); float hot = smoothstep(0.022, 0.008, e), warm = exp(-max(0.0, e) * 34.0) * 0.55;
    glowing = max(hot, warm * 0.7) * heat; return mix(rock + uB * warm * heat * 0.8, fire, hot);
  } else if (uPattern == TIEDYE) { // dye that ran outwards in a spiral from where the cloth was tied
    vec3 c = normalize(vec3(0.446, -0.868, 0.217)); if (dot(p, c) < 0.0) c = -c; vec3 rx = normalize(cross(vec3(0.0, 0.0, 1.0), c)), ry = cross(c, rx); vec2 q = vec2(dot(p, rx), dot(p, ry));
    float r = acos(clamp(dot(p, c), -1.0, 1.0)), turn = atan(q.y, q.x) / (2.0 * PI), run = 0.20 * (fbm(p * 5.0) - 0.5) + 0.05 * (noise(p * 24.0) - 0.5);
    float t = fract(turn * 2.0 + r * 1.45 + run * 0.6) * 5.0; vec3 dye[5] = vec3[5](vec3(0.72, 0.38, 0.78), vec3(0.94, 0.42, 0.52), vec3(0.95, 0.80, 0.34), vec3(0.40, 0.82, 0.60), vec3(0.36, 0.62, 0.92));
    int i = int(t) % 5; col = mix(dye[i], dye[(i + 1) % 5], smoothstep(0.30, 0.95, fract(t))); col = mix(col, vec3(0.97, 0.94, 0.95), 0.42 * smoothstep(0.50, 0.72, fbm(p * 6.0 + 9.0)) + 0.10);
  } else if (uPattern == CROWN) {
    vec3 c = normalize(vec3(0.446, -0.868, 0.217)); // on a big panel, and on the one opposite
    if (dot(p, c) < 0.0) c = -c;
    vec3 right = normalize(cross(vec3(-0.301, 0.392, 0.869), c)), up = cross(c, right);
    vec2 q = vec2(dot(p, right), dot(p, up)) / 0.235;
    float x = abs(q.x), top = x < 0.5 ? mix(0.62, -0.05, x / 0.5) : mix(-0.05, 0.62, (x - 0.5) / 0.55);
    float d = max(max(q.y - top, -0.62 - q.y), x - 0.86 - 0.20 * q.y);
    col = mix(uB, uA, smoothstep(-0.02, 0.02, d));
  } else if (uPattern == DOTS) { // printed dots that grow towards one side
    vec2 near = inverseSF(p, 1500.0);
    float g = dot(p, normalize(vec3(0.45, -0.75, 0.30))) + 0.12 * (noise(p * 3.0) - 0.5);
    float r = 0.050 * smoothstep(-0.05, 0.95, g);
    col = mix(uB, uA, smoothstep(r - 0.004, r + 0.004, near.y + (r > 0.004 ? 0.0 : 1.0)));
  } else if (uPattern == RAINBOW) { // eight panels, eight colours
    vec3 near = f.y > 0.0 ? vec3(0.80, 0.02, 0.03) : vec3(0.02, 0.13, 0.62), side = f.y > 0.0 ? vec3(0.95, 0.52, 0.01) : vec3(0.02, 0.40, 0.12);
    vec3 near2 = f.y > 0.0 ? vec3(0.02, 0.42, 0.55) : vec3(0.92, 0.20, 0.01), side2 = f.y > 0.0 ? vec3(0.26, 0.03, 0.48) : vec3(0.85, 0.07, 0.30);
    col = f.x > 0.0 ? (f.z > 0.0 ? side : near) : (f.z > 0.0 ? side2 : near2);
  } else if (uPattern == 3) {
    vec3 best = vec3(9.0);
    vec3 q = p * 5.5, c0 = floor(q);
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
      vec3 c = c0 + vec3(x, y, z);
      vec3 o = vec3(hash3(c), hash3(c + 7.7), hash3(c + 3.3));
      vec3 r = q - c - o;
      r = r * mat3(0.8, 0.6, 0.0, -0.6, 0.8, 0.0, 0.0, 0.0, 1.0) * vec3(1.0, 1.7, 1.2);
      float d = max(max(abs(r.x), abs(r.y)), abs(r.x + r.y + r.z) * 0.6) / (0.14 + 0.26 * hash3(c + 1.1));
      if (d < best.x) best = vec3(d, hash3(c + 5.5), 0.0);
    }
    vec3 chip = best.y < 0.35 ? uB : best.y < 0.6 ? vec3(0.08, 0.17, 0.16) : best.y < 0.8 ? vec3(0.62, 0.40, 0.12) : vec3(0.45, 0.50, 0.48);
    col = mix(chip, uA, smoothstep(0.92, 1.0, best.x));
  } else if (uPattern == 4) {
    float w = fbm(p * 2.2 + 3.0 * vec3(fbm(p * 1.6), fbm(p * 1.6 + 4.0), fbm(p * 1.6 + 9.0)));
    col = mix(uA * 0.55, uA, smoothstep(0.25, 0.62, w));
    col = mix(col, uB, 1.0 - smoothstep(0.0, 0.028, abs(w - 0.52)));
  } else if (uPattern == 5) {
    float a = atan(p.z, p.x);
    float stripe = sin(a * 9.0 + 2.4 * (fbm(p * 7.0) - 0.5) * 3.0);
    col = mix(uB, uA, smoothstep(-0.25, 0.2, stripe));
    col *= 0.85 + 0.3 * fbm(p * 11.0);
  } else if (uPattern == CAMO) {
    vec3 q = p * vec3(1.0, 1.0, 1.7) + 0.12 * vec3(noise(p * 9.0), noise(p * 9.0 + 5.0), noise(p * 9.0 + 9.0));
    float edge = 0.012;
    col = uB;
    col = mix(col, uA, smoothstep(-edge, edge, fbm(q * 2.6 + 3.0) - 0.47));
    col = mix(col, uA * 0.30, smoothstep(-edge, edge, fbm(q * 2.9 + 21.0) - 0.54));
    col = mix(col, uSeam, smoothstep(-edge, edge, fbm(q * 3.6 + 47.0) - 0.61));
  } else if (uPattern == PATCHES) { // camouflage in large, round shapes
    vec3 q = p * vec3(1.0, 1.0, 1.5) + 0.10 * vec3(noise(p * 6.0), noise(p * 6.0 + 5.0), noise(p * 6.0 + 9.0));
    col = mix(uA, uA * 0.62, smoothstep(-0.012, 0.012, noise(q * 3.1 + 7.0) - 0.56));
    col = mix(col, uB, smoothstep(-0.012, 0.012, noise(q * 3.3 + 31.0) * 0.8 + noise(q * 6.4 + 3.0) * 0.2 - 0.57));
  } else if (uPattern == LEOPARD) {
    // Rings with gaps around darker centres, one near each point of a scattered lattice.
    vec3 w = normalize(p + 0.05 * (vec3(noise(p * 7.0), noise(p * 7.0 + 3.0), noise(p * 7.0 + 6.0)) - 0.5));
    vec2 near = inverseSF(w, 150.0);
    float size = 0.075 + 0.030 * hash(near.x);
    float ragged = 0.022 * (noise(p * 26.0) - 0.5);
    float ring = abs(near.y + ragged - size * 0.82) - 0.021;
    float gap = noise(p * 15.0 + near.x) - 0.36;
    float spot = max(ring, -gap * 0.12);
    col = mix(uA, uB, smoothstep(0.004, -0.004, near.y + ragged - size * 0.75));
    col = mix(uSeam, col, smoothstep(-0.004, 0.004, spot));
  } else if (uPattern == ZEBRA) {
    float stripe = sin(p.z * 19.0 + 7.0 * (fbm(p * vec3(2.1, 2.1, 1.2) + 4.0) - 0.5) + 2.5 * abs(p.x)) + 0.5 * (noise(p * vec3(5.0, 5.0, 2.0)) - 0.5);
    col = mix(uB, uA, smoothstep(-0.10, 0.10, stripe + 0.12));
  } else if (uPattern == TENNIS) {
    col = uA * (0.80 + 0.40 * noise(p * vec3(60.0, 75.0, 50.0)));
    return mix(uSeam, col, smoothstep(0.022, 0.032, seamDistance(p)));
  } else if (uPattern == FOOTBALL) {
    col = football(p).y > 0.5 ? uB : uA;
    return mix(uSeam, col, smoothstep(0.004, 0.013, seamDistance(p)));
  } else if (uPattern == BEACH) {
    int k = int(floor(gore(p))) % 6;
    col = k % 2 == 1 ? uA : k == 0 ? vec3(0.85, 0.03, 0.05) : k == 2 ? vec3(0.95, 0.55, 0.01) : vec3(0.01, 0.20, 0.75);
    if (acos(abs(p.z)) < 0.2) col = uA;
    return col * mix(0.80, 1.0, smoothstep(0.0, 0.012, seamDistance(p)));
  } else if (uPattern == EIGHT) {
    float r = acos(clamp(abs(p.x), 0.0, 1.0)); // a white spot on two sides, with the number in it
    vec2 q = vec2(p.x > 0.0 ? p.y : -p.y, p.z);
    float top = abs(length((q - vec2(0.0, 0.115)) * vec2(1.0, 1.05)) - 0.085), low = abs(length((q + vec2(0.0, 0.085)) * vec2(0.92, 1.0)) - 0.110);
    float ink = min(top - 0.034, low - 0.038);
    return mix(uA, mix(uA, uB, smoothstep(-0.004, 0.004, ink)), smoothstep(0.405, 0.395, r));
  } else if (uPattern == BASEBALL) {
    col = uA * (0.93 + 0.10 * fbm(p * 5.0));
    col *= mix(0.62, 1.0, smoothstep(0.002, 0.012, abs(tennis(p)) * 0.62));
    return mix(col, uSeam, stitches(p));
  } else if (uPattern == VOLLEY) {
    vec2 v = volley(p);
    col = v.y == 1.0 ? uB : uA;
    return mix(uSeam, col * (0.95 + 0.08 * fbm(p * 8.0)), smoothstep(0.004, 0.012, v.x));
  } else if (uPattern == CANDY) {
    float turn = atan(p.y, p.x) / (2.0 * PI) * 5.0 + p.z * 1.6, w = abs(fract(turn) - 0.5);
    return mix(uB, uA, smoothstep(-0.008, 0.008, (w - 0.25) * length(p.xy)));
  } else if (uPattern == BERRY) {
    vec2 q = inverseSF(p, 170.0);
    float r = acos(clamp(p.z, -1.0, 1.0)), green = leaf(p), a = atan(p.y, p.x);
    col = mix(uA, uA * vec3(0.62, 0.30, 0.45), smoothstep(1.6, 3.1, r)) * mix(0.72, 1.06, smoothstep(0.02, 0.10, q.y));
    col = mix(col, vec3(0.95, 0.62, 0.18), smoothstep(0.034, 0.024, q.y) * smoothstep(0.62, 0.72, r));
    vec3 cap = mix(vec3(0.05, 0.30, 0.03), vec3(0.20, 0.55, 0.07), 0.5 + 0.5 * cos(a * 7.0 + 0.5 * sin(a * 2.0))) * (0.8 + 0.4 * noise(p * 30.0));
    return mix(mix(col, col * 0.55, smoothstep(0.10, 0.0, r - 0.55) * 0.5), cap, green);
  } else if (uPattern == GOLF) {
    return uA * mix(0.80, 1.0, smoothstep(0.02, 0.09, inverseSF(p, 300.0).y));
  } else if (uPattern == SKY) {
    vec3 w = pow(abs(p), vec3(4.0)); w /= w.x + w.y + w.z;
    col = photo(p.yz * 0.46 + 0.5) * w.x + photo(p.zx * 0.46 + 0.5) * w.y + photo(p.xy * 0.46 + 0.5) * w.z;
    vec2 star = inverseSF(p, 420.0);
    float size = hash(star.x + 3.0);
    col += vec3(1.0, 0.95, 0.9) * smoothstep(0.004 + 0.016 * size * size * size, 0.0, star.y) * step(0.45, hash(star.x));
    return mix(uSeam, col, smoothstep(0.024, 0.031, seamDistance(p)));
  } else if (uPattern == JUPITER) {
    // Belts drawn out by the wind, with eddies along their edges, and the great red storm.
    float z = p.z;
    vec3 q = p * vec3(2.2, 2.2, 7.0);
    float swirl = fbm(q + 2.2 * vec3(fbm(q * 1.3 + 3.0), fbm(q * 1.3 + 8.0), 0.0));
    vec2 spot = vec2(atan(p.y, p.x) - 0.35, (z + 0.36) * 1.9);
    float eye = length(spot * vec2(1.0, 1.15)), round_ = smoothstep(0.62, 0.22, eye);
    z += (swirl - 0.5) * 0.17 + 0.05 * sin(atan(p.y, p.x) * 9.0 + swirl * 8.0) * smoothstep(0.5, 0.1, abs(z)) * 0.35;
    z += round_ * 0.09 * sign(spot.y);
    float belts = 0.5 + 0.5 * sin(z * 17.0 + 1.1) * 0.75 + 0.18 * sin(z * 41.0 + 2.0);
    col = mix(uB, uA, smoothstep(0.15, 0.85, belts));
    col = mix(col, uSeam, smoothstep(0.62, 0.95, 0.5 + 0.5 * sin(z * 8.5 + 0.4)) * 0.75);
    col = mix(col, vec3(0.42, 0.40, 0.42), smoothstep(0.62, 1.0, abs(p.z)) * 0.55);
    col *= 0.80 + 0.42 * fbm(vec3(p.xy * 4.0, z * 46.0));
    float whirl = eye * 30.0 + atan(spot.y, spot.x) * 1.0;
    col = mix(col, uB * 1.05, smoothstep(0.32, 0.27, eye));
    return mix(col, vec3(0.66, 0.13, 0.05) * (0.85 + 0.25 * sin(whirl)), smoothstep(0.255, 0.215, eye));
  } else if (uPattern == EYE) {
    float r = acos(clamp(p.x, -1.0, 1.0)), a = atan(p.z, p.y), edge = 0.50 + 0.008 * noise(vec3(cos(a), sin(a), 0.0) * 9.0);
    vec3 q = vec3(cos(a), sin(a), r * 0.6);
    float vein = abs(noise(q * vec3(4.5, 4.5, 3.0) + 0.8 * noise(p * 9.0)) - 0.5), fine = abs(noise(q * vec3(10.0, 10.0, 5.0) + noise(p * 14.0)) - 0.5);
    col = mix(uA, vec3(0.92, 0.55, 0.50), smoothstep(1.1, 3.0, r) * 0.6);
    col = mix(col, vec3(0.72, 0.03, 0.04), smoothstep(0.75, 1.5, r) * (smoothstep(0.022, 0.004, vein) + 0.6 * smoothstep(0.028, 0.004, fine)) * 0.9);
    float ray = noise(vec3(cos(a) * 16.0, sin(a) * 16.0, r * 5.0)) * 0.6 + noise(vec3(cos(a) * 40.0, sin(a) * 40.0, r * 9.0)) * 0.4;
    vec3 iris = mix(uB * 0.45, mix(uB, vec3(0.75, 0.95, 0.95), 0.45), ray) * mix(1.0, 0.25, smoothstep(0.40, 0.50, r));
    iris = mix(vec3(0.90, 0.62, 0.15), iris, smoothstep(0.22, 0.32, r + 0.06 * ray));
    col = mix(iris, col, smoothstep(edge - 0.012, edge + 0.018, r));
    return mix(uSeam, col, smoothstep(0.205, 0.222, r));
  }
  // Handling marks and slightly uneven dye.
  float wear = fbm(p * 3.1 + 11.0);
  col *= 0.93 + 0.14 * wear;
  col = mix(col, col * 0.72, smoothstep(0.58, 0.75, fbm(p * 9.0 + 2.0)) * 0.12);
  float d = inverseSF(p, 5200.0).y;
  col *= mix(0.86, 1.05, 1.0 - smoothstep(0.006, 0.026, d));
  vec3 seam = uPattern == NEON ? mix(uB, uSeam, smoothstep(-0.30, 0.40, sin(p.x * 2.6 + p.y * 2.2 + p.z * 1.9 + 0.9))) : uSeam;
  return mix(seam, col, smoothstep(0.026, 0.033, seamDistance(p)));
}

void main() {
  float phi = vUv.x * 2.0 * PI, theta = (1.0 - vUv.y) * PI;
  vec3 p = vec3(-cos(phi) * sin(theta), cos(theta), sin(phi) * sin(theta)); // three's SphereGeometry
  vec3 s = p.zxy; // keep the lattice poles off the texture poles
  if (!uNormal) { vec3 c = albedo(normalize(s)); outColor = vec4(c, 1.0 - glowing); return; }
  vec3 up = abs(s.y) < 0.9 ? vec3(0, 1, 0) : vec3(1, 0, 0);
  vec3 t = normalize(cross(up, s)), b = cross(s, t);
  float e = 0.0035;
  float gx = height(normalize(s + t * e)) - height(normalize(s - t * e));
  float gy = height(normalize(s + b * e)) - height(normalize(s - b * e));
  vec3 n = normalize(s - (t * gx + b * gy) / (2.0 * e) * 1.15);
  outColor = vec4(n.yzx * 0.5 + 0.5, 1.0);
}
`;

/** Fire light falls on the ball's edges, since the flame stands behind it. */
function lightFromBehind(m: MeshStandardMaterial): MeshStandardMaterial {
  m.onBeforeCompile = (shader) => {
    flatten(shader);
    // What its picture lacks in alpha is light of its own: glowing lava, or a lit line.
    shader.fragmentShader = shader.fragmentShader.replace('#include <lights_fragment_begin>', 'totalEmissiveRadiance += diffuseColor.rgb * (1.0 - diffuseColor.a);\n#include <lights_fragment_begin>');
    shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>',
      'totalEmissiveRadiance *= 0.06 + pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.0);');
  };
  return m;
}

export class BallView {
  readonly group = new Group();
  readonly material = lightFromBehind(new MeshStandardMaterial({ roughness: 0.6, normalMapType: ObjectSpaceNormalMap }));

  private readonly mesh: Mesh<SphereGeometry, MeshStandardMaterial>;
  /** The printed, see-through ball; made the first time it is worn. */
  private lattice: Mesh<BufferGeometry, MeshStandardMaterial> | null = null;
  private readonly albedo: WebGLRenderTarget;
  private readonly normals: WebGLRenderTarget;
  private readonly baker: RawShaderMaterial;
  private readonly renderer: WebGLRenderer;

  // Squash: a damped spring along the last impact normal.
  private squash = 0;
  private squashVel = 0;
  private readonly normal = new Vector3(0, 1, 0);
  private readonly align = new Quaternion();
  private readonly inverse = new Quaternion();

  constructor(renderer: WebGLRenderer, width = 2048) {
    this.renderer = renderer;
    this.albedo = this.target(true, width);
    this.normals = this.target(false, width);
    this.baker = new RawShaderMaterial({
      glslVersion: GLSL3, blending: NoBlending, depthTest: false, depthWrite: false,
      uniforms: {
        uA: { value: new Color() }, uB: { value: new Color() }, uSeam: { value: new Color() },
        uPattern: { value: 0 }, uNormal: { value: false }, uPhoto: { value: null as Texture | null },
      },
      vertexShader: 'in vec3 position; in vec2 uv; out vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: BAKE,
    });
    this.material.map = this.albedo.texture;
    this.material.normalMap = this.normals.texture;
    this.material.normalScale.set(0.35, 0.35);
    this.mesh = new Mesh(new SphereGeometry(BALL_R, 64, 40), this.material);
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.customDepthMaterial = flatShadow();
    this.group.add(this.mesh);
  }

  private target(srgb: boolean, width: number): WebGLRenderTarget {
    const t = new WebGLRenderTarget(width, width / 2, {
      depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, anisotropy: 8, wrapS: RepeatWrapping,
    });
    if (srgb) t.texture.colorSpace = SRGBColorSpace;
    return t;
  }

  private design: BallDesign | null = null;
  /** The mirror ball; made the first time it is worn. */
  mirror: MirrorBall | null = null;

  setDesign(d: BallDesign): void {
    if (d === this.design) return;
    this.design = d;
    const open = d.pattern === LATTICE, shiny = d.pattern === MIRROR;
    this.mesh.visible = !open && !shiny;
    if (shiny && !this.mirror) this.group.add((this.mirror = new MirrorBall()).body);
    if (this.mirror) this.mirror.body.visible = shiny;
    if (open && !this.lattice) {
      const skin = lightFromBehind(new MeshStandardMaterial({ vertexColors: true, roughness: 0.78 }));
      this.lattice = new Mesh(latticeGeometry(BALL_R, d.a, d.seam), skin);
      this.lattice.castShadow = this.lattice.receiveShadow = true;
      this.lattice.customDepthMaterial = this.mesh.customDepthMaterial;
      this.group.add(this.lattice);
    }
    if (this.lattice) this.lattice.visible = open;
    if (open || shiny) return;
    if (d.photo) {
      if (!photoOf(d)) {
        // Plain until its picture has come.
        this.bake({ ...d, pattern: 0 });
        void loadPhoto(d).then(() => { if (this.design === d) this.bake(d); }, () => { if (this.design === d) this.design = null; });
        return;
      }
    }
    this.bake(d);
  }

  private bake(d: BallDesign): void {
    const u = this.baker.uniforms;
    if (d.photo) u.uPhoto.value = photoOf(d);
    u.uA.value.set(d.a); u.uB.value.set(d.b); u.uSeam.value.set(d.seam);
    u.uPattern.value = d.pattern;
    this.material.roughness = d.metal ? 0.36 : 0.92 - d.gloss * 0.3;
    this.material.metalness = d.metal;
    const scene = new Scene();
    const quad = new Mesh(new PlaneGeometry(2, 2), this.baker);
    quad.frustumCulled = false;
    scene.add(quad);
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const previous = this.renderer.getRenderTarget();
    for (const [target, normal] of [[this.albedo, false], [this.normals, true]] as const) {
      u.uNormal.value = normal;
      this.renderer.setRenderTarget(target);
      this.renderer.render(scene, camera);
    }
    this.renderer.setRenderTarget(previous);
    quad.geometry.dispose();
  }

  /** Turn to gold and back. The gold skin is made once, ahead of play, and only shown here. */
  gild(on: boolean, gold: BallDesign): void {
    if (!this.gilt) {
      this.gilt = new BallView(this.renderer, 1024);
      this.gilt.setDesign(gold);
      this.gilt.mesh.scale.setScalar(1.004);
      this.group.add(this.gilt.mesh);
    }
    this.gilt.mesh.visible = on;
    this.mesh.material = on ? HIDDEN : this.material;
    if (this.lattice) this.lattice.material.visible = !on;
    if (this.mirror && this.design?.pattern === MIRROR) this.mirror.body.visible = !on;
  }
  private gilt: BallView | null = null;

  dispose(): void {
    this.mirror?.dispose();
    this.lattice?.geometry.dispose(); this.lattice?.material.dispose();
    this.albedo.dispose(); this.normals.dispose(); this.baker.dispose(); this.material.dispose(); this.mesh.geometry.dispose();
  }

  /** Compress along an impact normal. */
  hit(normal: Vector3, speed: number): void {
    if (speed < 0.6) return;
    this.normal.copy(normal);
    this.squashVel = -Math.min(9, speed * 1.05);
  }

  /** How much of its air is gone, 0 to 1. */
  limp = 0;
  /** An empty skin caves in and comes to lie on whatever is below. */
  private sag(position: Vector3): void {
    this.align.identity(); this.inverse.identity();
    this.group.position.copy(position);
    this.group.quaternion.identity();
    this.group.scale.setScalar(1);
  }

  update(position: Vector3, rotation: Quaternion, dt: number): void {
    const steps = Math.max(1, Math.ceil(dt / 0.004));
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      this.squashVel += (-this.squash * 2600 - this.squashVel * 46) * h;
      this.squash += this.squashVel * h;
    }
    const s = Math.max(0.78, Math.min(1.12, 1 + this.squash * 1.6));
    const w = 1 / Math.sqrt(s);
    this.align.setFromUnitVectors(UP, this.normal);
    this.inverse.copy(this.align).invert();
    // The skin stays in contact with the surface, so the centre moves in.
    this.group.position.copy(position).addScaledVector(this.normal, Math.min(0, s - 1) * BALL_R);
    this.group.quaternion.copy(this.align);
    this.group.scale.set(w, s, w);
    if (setFlat(this.limp, rotation)) this.sag(position);
    this.mesh.quaternion.copy(this.inverse).multiply(rotation);
    if (this.gilt?.mesh.visible) {
      this.gilt.mesh.quaternion.copy(this.mesh.quaternion);
      this.gilt.material.emissive.copy(this.material.emissive);
      this.gilt.material.emissiveIntensity = this.material.emissiveIntensity;
    }
    if (this.mirror?.body.visible) {
      this.mirror.body.quaternion.copy(this.mesh.quaternion);
      this.mirror.update(dt, this.material.emissive, this.material.emissiveIntensity);
    }
    if (this.lattice?.visible) {
      this.lattice.quaternion.copy(this.mesh.quaternion);
      this.lattice.material.emissive.copy(this.material.emissive);
      this.lattice.material.emissiveIntensity = this.material.emissiveIntensity;
    }
  }
}

const HIDDEN = new MeshStandardMaterial({ visible: false });
/** The `pattern` of the airless ball. */
const LATTICE = 12, MIRROR = 16;
const UP = new Vector3(0, 1, 0);

/** Pictures some balls are covered with, once they are there. */
const photos = new Map<string, { texture: Texture | null; coming: Promise<void> }>();
export const photoOf = (d: BallDesign): Texture | null => photos.get(d.id)?.texture ?? null;
export function loadPhoto(d: BallDesign): Promise<void> {
  const known = photos.get(d.id);
  if (known) return known.coming;
  const entry = { texture: null as Texture | null, coming: Promise.resolve() };
  entry.coming = new TextureLoader().loadAsync(`./balls/${d.id}.jpg`).then((t) => {
    t.wrapS = t.wrapT = RepeatWrapping;
    t.colorSpace = SRGBColorSpace;
    // No smaller copies: where the picture meets itself, the wrong one would draw a line.
    t.generateMipmaps = false; t.minFilter = LinearFilter;
    entry.texture = t;
  }, (e: unknown) => { photos.delete(d.id); throw e; });
  photos.set(d.id, entry);
  return entry.coming;
}
