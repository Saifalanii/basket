import { DataTexture, type Texture } from 'three';
import { picture } from './pictures.ts';

/** Real waves on open water, made in Blender (tools/ocean.py), for every shader that has water in it. Flat until they are here. */
export const OCEAN: { value: Texture } = { value: new DataTexture(new Uint8Array([128, 128, 0, 255]), 1, 1) };
OCEAN.value.needsUpdate = true;
let asked = false;
export function fetchOcean(): void {
  if (asked || typeof document === 'undefined') return;
  asked = true;
  picture('ocean.webp', false).then((t) => { t.anisotropy = 1; OCEAN.value = t; }, () => { asked = false; });
}
/** How steep the waves are there (x, y), and where they break (z): two seas that run through each other, so that it never repeats. */
export const RIPPLED = /* glsl */ `
uniform sampler2D uOcean;
vec3 rippled(vec2 p, float t) {
  vec3 a = texture2D(uOcean, p + t * vec2(0.031, 0.017)).xyz, b = texture2D(uOcean, vec2(0.37, 0.61) + mat2(0.8, 0.6, -0.6, 0.8) * p * 1.37 - t * vec2(0.013, 0.036)).xyz;
  return vec3((a.xy - 0.5) * 1.2 + mat2(0.8, -0.6, 0.6, 0.8) * (b.xy - 0.5) * 1.2, a.z * b.z * 2.0);
}
`;
