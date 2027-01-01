import { AdditiveBlending, Color, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, ShaderMaterial, Vector2 } from 'three';

/** The gas in a tube: nearly white in its middle, its own colour around that. `u` runs from the middle (0) to the edge (1). */
const GAS = /* glsl */ `
vec3 gas(vec3 c, float u, float hot) { return mix(c, vec3(1.0), (0.34 + 0.45 * hot) * pow(max(0.0, 1.0 - u * u), 1.5)) * mix(1.0, 0.72, u * u); }`;
/** Two soft windows and a strip, as they show in polished glass. */
const ROOM = /* glsl */ `
float lamps(vec3 r) {
  float a = smoothstep(0.80, 0.93, dot(r, normalize(vec3(-0.45, 0.80, 0.40)))), b = smoothstep(0.90, 0.97, dot(r, normalize(vec3(0.70, 0.55, 0.45))));
  return a * 0.95 + b * 0.5 + 0.16 * smoothstep(-0.1, 0.9, r.y);
}`;

/**
 * A hoop of solid, clear acrylic with a tube of light in it. The ring lies in its own xy plane. Every look into it is
 * bent at the surface as in real acrylic, and followed past the tube: so the light fills the glass, and moves in it.
 */
export function neonRing(ring: number, tube: number): ShaderMaterial {
  return new ShaderMaterial({
    transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
    uniforms: { uC: { value: new Color() }, uHot: { value: 0 }, uSize: { value: new Vector2(ring, tube) } },
    vertexShader: /* glsl */ `varying vec3 vP, vN, vE, vW, vO;
      void main() { vP = position; vN = normal; vE = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
        vec4 w = modelMatrix * vec4(position, 1.0); vO = w.xyz - cameraPosition; vW = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */ `varying vec3 vP, vN, vE, vW, vO; uniform vec3 uC; uniform float uHot; uniform vec2 uSize;
      ${GAS}${ROOM}
      void main() {
        vec3 n = normalize(vN), v = normalize(vP - vE), out_ = vec3(normalize(vP.xy), 0.0), in_ = refract(v, n, 1.0 / 1.49);
        float facing = clamp(-dot(v, n), 0.0, 1.0), fresnel = 0.04 + 0.96 * pow(1.0 - facing, 5.0), R = uSize.y, r = R * 0.17;
        // Across the hoop's section: how near this look passes to the middle, where the tube is.
        vec2 p = vec2(dot(vP - out_ * uSize.x, out_), vP.z), d = normalize(vec2(dot(in_, out_), in_.z) + 1e-5);
        float off = abs(p.x * d.y - p.y * d.x), ahead = step(0.0, -dot(p, d));
        float soft = fwidth(off) + 0.0006, lit = (1.0 - smoothstep(r - soft, r + soft, off)) * ahead;
        // Where the tube ends, next to what holds the hoop: a black sleeve round the glass, with a metal band.
        float back = abs(atan(vP.x, -vP.y)), cap = 1.0 - smoothstep(0.300, 0.306, back), band = (1.0 - smoothstep(0.340, 0.346, back)) * (1.0 - cap);
        float u = min(1.0, off / r); vec3 deep = uC * uC, c = mix(mix(uC, vec3(1.0), 0.25), vec3(1.0), 0.9 * pow(1.0 - u * u, 0.8)) * lit;
        float haze = exp(-max(0.0, off - r) / R * 7.5) * (1.0 - lit) * (0.95 + 0.2 * uHot), a = lit;
        haze = min(1.0, haze); c += mix(deep, uC, haze) * haze; a = max(a, haze * 0.95);
        // Thick, clear walls: a little darker towards their edge, and then bright.
        float wall = pow(1.0 - facing, 3.0);
        c = c * (1.0 - 0.35 * wall); a = max(a, 0.06 + 0.6 * wall);
        c += mix(uC, vec3(1.0), 0.45) * 0.8 * wall;
        vec3 end = mix(mix(vec3(0.05, 0.05, 0.07), vec3(0.17, 0.18, 0.23), smoothstep(0.1, 0.9, normalize(vW).y)), vec3(0.80, 0.84, 0.90) * (0.45 + 0.55 * smoothstep(-0.5, 0.8, normalize(vW).y)), band);
        float inside = cap + band;
        c = mix(c * (1.0 - 0.9 * cap), end, inside); a = max(a, inside);
        float shine = lamps(reflect(normalize(vO), normalize(vW))) * (0.16 + 0.84 * fresnel) * 2.6;
        shine = min(shine * (1.0 - 0.8 * inside), 0.9);
        gl_FragColor = vec4(c * (1.0 - shine * 0.5) + vec3(0.96, 0.99, 1.0) * shine, clamp(a + shine, 0.0, 1.0));
      }`,
  });
}

/** What the tube throws onto the board behind it. The board's own x and y; the hoop is at `at`. */
export function neonCast(at: Vector2, ring: number): ShaderMaterial {
  return new ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uC: { value: new Color() }, uHot: { value: 0 }, uAt: { value: at }, uR: { value: ring } },
    vertexShader: 'varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `varying vec2 vP; uniform vec3 uC; uniform vec2 uAt; uniform float uR, uHot;
      void main() { vec2 q = vP - uAt; float d = length(vec2(max(0.0, abs(q.x) - uR * 0.55), q.y));
        gl_FragColor = vec4(uC, (0.62 + 0.3 * uHot) / (1.0 + 26.0 * d * d) * smoothstep(0.95, 0.15, d)); }`,
  });
}

/** Strands of thin tube for a net, each in its own colour. `soft` is the light in the air round them. */
export function neonStrand(kind: 'tube' | 'joint' | 'soft'): ShaderMaterial {
  const soft = kind === 'soft';
  return new ShaderMaterial({
    uniforms: { uHot: { value: 0 } }, transparent: soft, depthWrite: !soft, ...(soft ? { blending: AdditiveBlending } : {}),
    vertexShader: /* glsl */ `varying vec3 vN, vV, vC; varying float vL;
      void main() { mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.0); vC = instanceColor; vL = position.y;
        vN = normalize(mat3(m) * normal); vV = cameraPosition - w.xyz;
        ${kind === 'joint' ? '' : 'vec3 along = normalize(mat3(m)[1]); vV -= along * dot(vV, along); // across the tube, however it leans'}
        gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: soft
      ? 'varying vec3 vN, vV, vC; varying float vL; uniform float uHot; void main() { float f = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0); gl_FragColor = vec4(vC, pow(f, 2.6) * smoothstep(0.5, 0.25, abs(vL)) * (0.26 + 0.25 * uHot)); }'
      : /* glsl */ `varying vec3 vN, vV, vC; uniform float uHot; ${GAS}${ROOM}
      void main() { vec3 n = normalize(vN), v = normalize(vV); float f = clamp(dot(n, v), 0.0, 1.0), u = sqrt(1.0 - f * f) / 0.72;
        vec3 c = u < 1.0 ? gas(vC, u, uHot) : vC * 0.45;
        c = mix(c, vC * 0.42, smoothstep(0.92, 1.08, u)) + 0.16 * smoothstep(0.5, 1.0, lamps(reflect(-v, n)));
        gl_FragColor = vec4(c, 1.0); }`,
  });
}
