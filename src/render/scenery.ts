import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Group, LatheGeometry, Mesh, MeshBasicMaterial, type Object3D, PlaneGeometry, ShaderMaterial, Vector2,
} from 'three';
import { picture } from './pictures.ts';
import { yields } from './press.ts';

type Clock = { value: number };
/** Things that stand in a place besides the ground, and when their pictures have come. */
export interface Scenery { things: Object3D[]; loaded?: Promise<unknown> }

/** What flies or swims past behind the case. `shape` gives how much of the point `q`, from -1 to 1, belongs to it, and its colour in `c`. */
function flock(clock: Clock, many: number, size: [least: number, more: number], pace: number, heights: [low: number, high: number], beat: string, shape: string): Object3D {
  const g = new BufferGeometry(), at: number[] = [], who: number[] = [], index: number[] = [], steps = 8;
  for (let i = 0; i < many; i++) {
    const r = (k: number) => { const v = Math.sin(i * 78.3 + k * 37.7) * 9375.3; return v - Math.floor(v); }, own = [r(1), r(2), r(3), r(4)];
    for (let k = 0; k <= steps; k++) for (const y of [-1, 1]) { at.push(2 * k / steps - 1, y, 0); who.push(...own); }
    for (let k = 0; k < steps; k++) { const a = (i * (steps + 1) + k) * 2; index.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  }
  g.setIndex(index); g.setAttribute('position', new BufferAttribute(new Float32Array(at), 3)); g.setAttribute('aWho', new BufferAttribute(new Float32Array(who), 4));
  const f = (x: number) => x.toFixed(3), m = new Mesh(g, new ShaderMaterial({
    transparent: true, depthWrite: false, side: 2, uniforms: { uTime: clock },
    vertexShader: `attribute vec4 aWho; uniform float uTime; varying vec2 vQ; varying vec4 vW;
      void main() { vQ = position.xy; vW = aWho; float way = aWho.z < 0.5 ? -1.0 : 1.0, go = fract(uTime * ${f(pace)} * (0.7 + 0.6 * aWho.w) + aWho.x), t = uTime * (0.8 + 0.4 * aWho.y);
        vec3 c = vec3(way * (-3.4 + 6.8 * go), mix(${f(heights[0])}, ${f(heights[1])}, aWho.y) + 0.12 * sin(t * 0.9 + aWho.x * 20.0) + 0.25 * sin(go * 6.3 + aWho.w * 9.0), -2.5 - 2.6 * aWho.w);
        vec3 q = vec3(position.xy, 0.0); ${beat}
        q.x *= way; vec4 p = modelViewMatrix * vec4(c + q * (${f(size[0])} + ${f(size[1])} * aWho.y), 1.0); gl_Position = projectionMatrix * p; }`,
    fragmentShader: `varying vec2 vQ; varying vec4 vW; void main() { vec2 q = vQ; vec3 c = vec3(0.0); float a = 0.0; ${shape} gl_FragColor = vec4(c, a); }`,
  }));
  m.frustumCulled = false; m.renderOrder = -4;
  return m;
}
const bats = (clock: Clock) => flock(clock, 13, [0.10, 0.10], 0.075, [1.2, 4.4],
  'float flap = sin(uTime * (11.0 + 5.0 * aWho.w) + aWho.x * 40.0); q.y += abs(position.x) * flap * 0.62; q.x *= 1.0 - 0.22 * abs(flap);', `
  float x = abs(q.x), top = 0.10 + 0.42 * sin(min(1.0, x * 1.25) * 2.4) * (1.0 - 0.45 * x), low = -0.34 + 0.55 * x + 0.17 * abs(sin(x * 8.6));
  float wing = smoothstep(0.0, 0.06, top - q.y) * smoothstep(0.0, 0.06, q.y - low) * smoothstep(0.98, 0.92, x);
  float body = smoothstep(1.0, 0.8, length((q - vec2(0.0, 0.02)) / vec2(0.13, 0.36))), ear = step(abs(x - 0.075), 0.045 * (1.0 - (q.y - 0.30) / 0.18)) * step(0.30, q.y) * step(q.y, 0.48);
  a = max(wing, max(body, ear)) * 0.92; c = vec3(0.035, 0.035, 0.075);`);
const fishes = (clock: Clock) => flock(clock, 26, [0.075, 0.09], 0.035, [0.7, 4.3],
  'float tail = smoothstep(0.35, -1.0, position.x); q.y *= 0.62; q.x *= 0.96 + 0.04 * sin(uTime * 9.0 + aWho.x * 30.0); q.y += tail * 0.10 * sin(uTime * 7.0 + aWho.x * 30.0); q.x += tail * 0.16 * (0.5 + 0.5 * sin(uTime * 8.0 + aWho.x * 30.0));', `
  vec2 b = (q - vec2(0.18, 0.0)) / vec2(0.70, 0.66); float edge = length(b * vec2(1.0, 1.0 + 0.25 * b.x));
  float body = smoothstep(1.0, 0.90, edge), t = -q.x - 0.36, fin = smoothstep(0.0, 0.06, t) * smoothstep(0.0, 0.08, 0.16 + 1.15 * t - abs(q.y)) * smoothstep(1.0, 0.9, -q.x + 0.22 * (1.0 - abs(q.y)));
  float top = smoothstep(0.0, 0.08, 0.92 - 0.9 * abs(q.x - 0.05) - abs(q.y)) * step(0.45, abs(q.y)) * 0.85;
  a = max(body, max(fin, top)); 
  vec3 sun = vec3(1.0, 0.78, 0.10), sea = vec3(0.12, 0.42, 0.95), coral = vec3(1.0, 0.45, 0.16), own = vW.z < 0.36 ? sun : vW.z < 0.7 ? coral : sea;
  float band = smoothstep(0.075, 0.05, abs(q.x - 0.42)) + smoothstep(0.085, 0.06, abs(q.x - 0.02)) + smoothstep(0.05, 0.03, abs(q.x + 0.34));
  c = mix(own * (0.72 + 0.45 * q.y), vW.z < 0.36 ? vec3(0.06, 0.07, 0.12) : vec3(0.96), clamp(band, 0.0, 1.0) * body);
  c = mix(c, vec3(0.02), smoothstep(0.085, 0.06, length(q - vec2(0.64, 0.14)))); c = mix(c, vec3(1.0), smoothstep(0.03, 0.015, length(q - vec2(0.66, 0.17))));
  // Further away there is more water in between.
  c = mix(c, vec3(0.10, 0.50, 0.78), 0.08 + 0.38 * vW.w); a *= 0.95;`);

/** Mist that creeps over the ground. */
function mist(clock: Clock): Object3D {
  const all = new Group();
  [[-2.35, 0.34, 0.55], [-3.1, 0.5, 0.75], [-4.2, 0.75, 0.9]].forEach(([z, y, k], i) => {
    const m = new Mesh(new PlaneGeometry(8, 1.5 + 0.4 * i), new ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uTime: clock },
      vertexShader: 'varying vec2 vP; varying vec2 vQ; void main() { vP = position.xy; vQ = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec2 vP, vQ; uniform float uTime;
        float h(vec2 p) { return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.55); }
        float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main() { vec2 p = vec2(vP.x + uTime * ${(0.09 - 0.02 * i).toFixed(3)}, vP.y * 1.7 - uTime * 0.03 + ${(i * 7).toFixed(1)});
          float k = 0.55 * n(p * 1.4) + 0.3 * n(p * 3.1 + 4.0) + 0.15 * n(p * 6.7);
          gl_FragColor = vec4(0.50, 0.62, 0.80, smoothstep(0.30, 0.80, k) * smoothstep(0.0, 0.35, vQ.y) * smoothstep(1.0, 0.3, vQ.y) * ${(0.62 * k).toFixed(3)}); }`,
    }));
    m.position.set(0, y, z); m.renderOrder = -3 - i;
    all.add(m);
  });
  return all;
}

/** Old stones, deep in dry leaves, and pumpkins with a candle in them. What the candles light is a picture of its own, that flickers. */
export function graves(clock: Clock): Scenery {
  const { all, loaded } = stands([{ file: 'graves-back.webp', at: [-2.1, 2.1, -0.06, 0.95, -3.2] }, { file: 'graves-front.webp', at: [-1.9, 1.9, -0.06, 0.92, -2.36] }, { file: 'graves-candle.jpg', at: [-1.9, 1.9, -0.06, 0.43, -2.36] }], (m, i) => {
    if (i < 2) return;
    m.blending = AdditiveBlending;
    m.onBeforeCompile = (s) => {
      s.uniforms.uTime = clock;
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uTime;')
        // Each candle by itself.
        .replace('#include <opaque_fragment>', 'float k = floor(vMapUv.x * 4.0) * 2.1, t = uTime * 7.0 + k; outgoingLight *= 0.93 + 0.05 * sin(t) + 0.04 * sin(t * 2.7 + 1.0);\n#include <opaque_fragment>');
    };
    m.customProgramCacheKey = () => 'candles';
  });
  return { things: [all, mist(clock), bats(clock)], loaded };
}

/** Where a face is cut into a pumpkin: `p` is how far round and how high, 0 at the edge and more inside. */
export const FACE = /* glsl */ `
float three(vec2 p, vec2 a, vec2 b, vec2 c) { vec2 e = b - a, f = c - b, g = a - c; return min(min(dot(p - a, vec2(-e.y, e.x)) / length(e), dot(p - b, vec2(-f.y, f.x)) / length(f)), dot(p - c, vec2(-g.y, g.x)) / length(g)); }
float cut(vec2 p) {
  float x = abs(p.x), eye = three(vec2(x, p.y), vec2(0.13, 0.12), vec2(0.52, 0.18), vec2(0.36, 0.47)), nose = three(vec2(x, p.y), vec2(-0.09, -0.05), vec2(0.075, -0.05), vec2(0.0, 0.08));
  float low = -0.50 + 0.62 * x * x, high = -0.24 + 0.36 * x * x, mouth = min(min(high - p.y, p.y - low), 0.68 - x);
  float upper = min(0.065 - abs(x - 0.21), p.y - (high - 0.12)), lower = min(0.075 - x, (low + 0.13) - p.y);
  mouth = min(mouth, -max(upper, lower));
  return max(max(eye, nose), mouth);
}`;
/** A pumpkin with its ribs, about 1 across from the middle to the side. */
export function pumpkin(round = 72, high = 40): BufferGeometry {
  const line: Vector2[] = [];
  for (let i = 0; i <= high; i++) { const a = Math.PI * i / high; line.push(new Vector2(Math.max(0, Math.sin(a) ** 0.82), -0.80 * Math.cos(a) * (1 - 0.13 * Math.exp(-((Math.sin(a) / 0.28) ** 2))))); }
  const g = new LatheGeometry(line, round), p = g.attributes.position as BufferAttribute;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(x, z), k = 1 - 0.075 * Math.abs(Math.cos(a * 5.5 + 1.57)) ** 7 - 0.012 * Math.sin(a * 3 + 1); p.setXYZ(i, x * k, p.getY(i), z * k); }
  g.computeVertexNormals();
  return g;
}
/** Upright pictures of what stands on the ground, made in Blender from where the camera is (tools/vista.py), the furthest first. They are clear where the ground is, but for the shadows. */
export function stands(rows: { file: string; at: [x0: number, x1: number, y0: number, y1: number, z: number] }[], change?: (m: MeshBasicMaterial, i: number) => void): { all: Group; loaded: Promise<unknown> } {
  const all = new Group();
  const loaded = Promise.all(rows.map(async ({ file, at: [x0, x1, y0, y1, z] }, i) => {
    const m = new MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false }), mesh = new Mesh(new PlaneGeometry(x1 - x0, y1 - y0, 24, 4), m);
    change?.(m, i); yields(m);
    mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, z); mesh.renderOrder = -4.9 + i * 0.1; mesh.visible = false; all.add(mesh);
    m.map = await picture(file); m.needsUpdate = true; mesh.visible = true;
  }));
  return { all, loaded };
}

/** Slabs of old sea ice, pushed up over each other and half snowed in. */
export function slabs(): Scenery {
  const { all, loaded } = stands([{ file: 'ice-middle.webp', at: [-2, 2, -0.06, 0.8, -2.95] }, { file: 'ice-front.webp', at: [-1.9, 1.9, -0.06, 0.66, -2.36] }]);
  return { things: [all], loaded };
}

/** A reef behind the case, with the light of the waves running over it. */
export function corals(clock: Clock): Scenery {
  const { all, loaded } = stands([
    { file: 'reef-back.webp', at: [-2.2, 2.2, -0.05, 0.95, -3.55] }, { file: 'reef-middle.webp', at: [-2, 2, -0.06, 0.8, -2.95] }, { file: 'reef-front.webp', at: [-1.9, 1.9, -0.06, 0.66, -2.36] },
  ], (m) => {
    m.onBeforeCompile = (s) => {
      s.uniforms.uTime = clock;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.0)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; uniform float uTime; ${WAVES}`).replace('#include <opaque_fragment>', 'outgoingLight *= 1.12 + 0.75 * waves(vec2(vW.x, vW.z - vW.y * 1.6), uTime);\noutgoingLight = mix(outgoingLight, vec3(0.015, 0.20, 0.46), 0.52 * smoothstep(-2.4, -3.5, vW.z));\n#include <opaque_fragment>');
    };
    m.customProgramCacheKey = () => 'reef';
  });
  return { things: [all, fishes(clock)], loaded };
}

/** The net of light that the waves above throw on what lies below. */
export const WAVES = /* glsl */ `
float waves(vec2 p, float t) {
  p = p * 4.2 - 250.0; vec2 q = p; float c = 1.0;
  for (int i = 0; i < 3; i++) { float s = t * 0.55 * (1.0 - 0.28 * float(i)); q = p + vec2(cos(s - q.x) + sin(s + q.y), sin(s - q.y) + cos(s + q.x)); c += 1.0 / length(vec2(p.x / (sin(q.x + s) / 0.005), p.y / (cos(q.y + s) / 0.005)) + 0.0001); }
  c = 1.17 - pow(c / 3.0, 1.4); return clamp(pow(abs(c), 8.0), 0.0, 1.0);
}`;
