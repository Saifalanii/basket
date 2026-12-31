import { Vector4, type Material, type ShaderMaterial } from 'three';

/** Something flat that comes down on the ground: half its width, how long it is, where it turns, and how high it lies there. */
const uUnder = { value: new Vector4(0, 0, 0, 1e3) };
/** How steeply it still stands: it climbs this much for each unit away from where it turns. */
const uClimb = { value: 0 };

/** What lies on the ground stays below it, and slopes up again beside it. In the coordinates of the world. */
const PRESSED = /* glsl */ `
uniform vec4 uUnder; uniform float uClimb;
vec4 pressed(vec4 p) {
  float s = uUnder.z - p.z, beside = length(max(vec2(abs(p.x) - uUnder.x, max(s - uUnder.y, -s)), 0.0));
  p.y = min(p.y, uUnder.w + max(0.0, s) * uClimb + 1.1 * beside);
  return p;
}
`;

/** `angle` is how far it has come down, from 0 upright to a quarter turn. */
export function press(half: number, long: number, z: number, y: number, angle: number): void {
  uUnder.value.set(half + 0.05, long + 0.05, z, y - 0.015);
  uClimb.value = Math.max(0, 1 / Math.tan(Math.max(0.001, angle)));
}
/** Nothing lies on the ground. */
export function unpress(): void { uUnder.value.w = 1e3; }

/** This gives way to what comes down on it. For one of the built-in materials, after its own changes to the shader. */
export function yields<T extends Material>(m: T): T {
  const own = m.onBeforeCompile, key = m.customProgramCacheKey(); // its own name if it has one: the same code can still write another shader for each place
  m.onBeforeCompile = (s, renderer) => {
    own.call(m, s, renderer);
    Object.assign(s.uniforms, { uUnder, uClimb });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${PRESSED}`).replace('#include <project_vertex>', `vec4 lies = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        lies = instanceMatrix * lies;
      #endif
      vec4 mvPosition = viewMatrix * pressed(modelMatrix * lies);
      gl_Position = projectionMatrix * mvPosition;`);
  };
  m.customProgramCacheKey = () => `yields ${key}`;
  return m;
}
/** The same for a shader of our own, which places a point with `modelViewMatrix * `. */
export function yieldsToo(m: ShaderMaterial): ShaderMaterial {
  Object.assign(m.uniforms, { uUnder, uClimb });
  m.vertexShader = PRESSED + m.vertexShader.replace(/projectionMatrix \* modelViewMatrix \* ([^;]+);/, 'projectionMatrix * viewMatrix * pressed(modelMatrix * $1);');
  return m;
}
