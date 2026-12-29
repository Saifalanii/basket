import {
  BackSide, Mesh, PMREMGenerator, Scene, ShaderMaterial, SphereGeometry, type Texture, type WebGLRenderer,
} from 'three';

/**
 * The photo studio the toy sits in: softboxes and bounce cards as a function of
 * direction. The same lights feed the glass reflections and the environment map.
 */
export const STUDIO_GLSL = /* glsl */ `
float studioPanel(vec3 d, vec3 c, vec3 u, vec3 v, vec2 hs, float f) {
  float z = dot(d, c);
  if (z <= 0.02) return 0.0;
  vec2 q = abs(vec2(dot(d, u), dot(d, v)) / z) - hs + 0.09;
  float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.09;
  return 1.0 - smoothstep(-f, f, sd);
}
vec3 studio(vec3 d, float f) {
  vec3 wall = mix(vec3(0.10, 0.17, 0.17), vec3(0.27, 0.38, 0.37), smoothstep(-0.7, 0.9, d.y));
  wall *= 0.75 + 0.25 * d.z;
  // Key: a big softbox, high on the left, in front.
  vec3 c = normalize(vec3(-0.80, 0.66, 0.30));
  vec3 u = normalize(cross(vec3(0.0, 1.0, 0.0), c));
  vec3 v = cross(c, u);
  float key = studioPanel(d, c, u, v, vec2(0.34, 0.46), f);
  // A soft gradient across the diffuser, so the highlight is not a flat sticker.
  float fall = 0.25 + 0.75 * smoothstep(-0.55, 0.45, dot(d, v) / max(dot(d, c), 0.1));
  vec3 col = wall + vec3(1.0, 0.95, 0.88) * 9.0 * key * fall;
  // Strip light, right and slightly behind.
  c = normalize(vec3(0.94, 0.12, -0.10));
  u = normalize(cross(vec3(0.0, 1.0, 0.0), c));
  v = cross(c, u);
  col += vec3(0.86, 0.95, 1.0) * 5.0 * studioPanel(d, c, u, v, vec2(0.10, 0.85), f);
  // Overhead panel.
  c = vec3(0.0, 1.0, 0.0);
  col += vec3(1.0, 0.98, 0.95) * 2.6 * studioPanel(d, c, vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, 1.0), vec2(0.62, 0.16), f * 2.2);
  // Warm bounce from the floor.
  col += vec3(0.30, 0.26, 0.21) * smoothstep(-0.2, -1.0, d.y);
  return col;
}
`;

export function createStudioEnvironment(renderer: WebGLRenderer): Texture {
  const scene = new Scene();
  const material = new ShaderMaterial({
    side: BackSide,
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `${STUDIO_GLSL} varying vec3 vDir; void main(){ gl_FragColor = vec4(studio(normalize(vDir), 0.05), 1.0); }`,
  });
  const dome = new Mesh(new SphereGeometry(10, 48, 24), material);
  scene.add(dome);
  const pmrem = new PMREMGenerator(renderer);
  const texture = pmrem.fromScene(scene, 0, 0.1, 100).texture;
  pmrem.dispose();
  dome.geometry.dispose();
  material.dispose();
  return texture;
}
