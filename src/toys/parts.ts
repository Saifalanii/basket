import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  BufferAttribute, CanvasTexture, Group, CustomBlending, FrontSide, Mesh, MeshStandardMaterial, OneFactor, OneMinusSrcAlphaFactor, ShaderMaterial, SRGBColorSpace, Texture, BufferGeometry, EquirectangularReflectionMapping, RepeatWrapping,
   type Material, type Object3D, type Quaternion, type Side, type Vector3,
} from 'three';

/** One toy: a thing in the hand that answers to gravity, to a shake and to being turned. */
export interface Toy {
  /** `down` is the pull on it in the room (length 1 at rest), `spin` how it turns (rad/s). */
  update(dt: number, down: Vector3, spin: Vector3, shake: number): void;
  readonly group: Group;
  /** Its own upward direction, if it stands on a foot and goes back on it when it is let go. */
  readonly up?: Vector3;
  /** It has no foot: tipped towards you or away it stays so, and only comes upright sideways. */
  readonly leans?: boolean;
  /** Settles when its pictures have come, if it has any. */
  readonly loaded?: Promise<void>;
  /** What belongs to it but does not turn with it. */
  readonly beside?: Object3D;
  /** Where it wants to turn by itself. Whoever turns it there takes this away. */
  turnTo?: Quaternion | null;
  /** It is taken hold of instead of being turned: a finger, at a point of the plane through the middle of the room. */
  take?(what: 'down' | 'move' | 'up', x: number, y: number): void;
  reset?(): void;
  /** What it has to say, if anything. */
  readonly says?: string;
}

/** Up to 1 where a mirrored ray `r` meets the window of four panes, up on the left, or a softer light low on the right. */
export const LAMPS = /* glsl */ `
float lamp(vec2 p, vec2 c, vec2 h, float f) { vec2 d = abs(p - c) - h; return (1.0 - smoothstep(-f, f, d.x)) * (1.0 - smoothstep(-f, f, d.y)); }
float lamps(vec3 r) {
  vec2 a = vec2(atan(r.x, r.z), r.y);
  float window = lamp(a, vec2(-0.95, 0.52), vec2(0.23, 0.17), 0.012) * smoothstep(0.010, 0.022, abs(a.x + 0.95)) * smoothstep(0.008, 0.018, abs(a.y - 0.52));
  return window * 0.62 + lamp(a, vec2(1.35, -0.25), vec2(0.10, 0.30), 0.10) * 0.22;
}`;

export const matte = (color: string, roughness = 0.75, metalness = 0) => new MeshStandardMaterial({ color, roughness, metalness });
export function part(g: BufferGeometry, m: Material, x = 0, y = 0, z = 0): Mesh {
  const p = new Mesh(g, m);
  p.position.set(x, y, z);
  p.castShadow = p.receiveShadow = true;
  return p;
}
/** Makes one mesh of everything that shares a material, so that a toy of a hundred parts is drawn in a dozen strokes. */
export function fuse(from: Group): Group {
  from.updateMatrixWorld(true);
  const kinds = new Map<Material, BufferGeometry[]>();
  from.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    const g = (o.geometry as BufferGeometry).clone().applyMatrix4(o.matrixWorld), n = g.attributes.position.count;
    if (!g.attributes.uv) g.setAttribute('uv', new BufferAttribute(new Float32Array(n * 2), 2));
    if (!g.index) g.setIndex(Array.from({ length: n }, (_, i) => i));
    const m = o.material as Material;
    kinds.set(m, [...(kinds.get(m) ?? []), g]);
  });
  const whole = new Group();
  for (const [m, pieces] of kinds) whole.add(part(mergeGeometries(pieces), m));
  return whole;
}
export function picture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  draw(canvas.getContext('2d')!);
  const t = new CanvasTexture(canvas);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
/** The same numbers every time. */
export function dice(seed: number): () => number {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
/** Turned wood: rings and long grain. */
export function wood(base: string, dark: string, seed: number): CanvasTexture {
  return picture(1024, 256, (c) => {
    const r = dice(seed);
    c.fillStyle = base; c.fillRect(0, 0, 1024, 256);
    for (let i = 0; i < 260; i++) {
      c.globalAlpha = 0.05 + r() * 0.16;
      c.strokeStyle = r() > 0.25 ? dark : '#ffe2b4';
      c.lineWidth = 0.6 + r() * 2.2;
      const y = r() * 256, wave = r() * 5, at = r() * 9;
      c.beginPath();
      for (let x = 0; x <= 1024; x += 32) c.lineTo(x, y + Math.sin(x / 1024 * Math.PI * 2 + at) * wave);
      c.stroke();
    }
    c.globalAlpha = 1;
  });
}

/**
 * Clear glass: nearly nothing seen straight on, bright along its edge, with a window and a lamp
 * mirrored in it. The reflections stay put while the glass turns, as they do in the hand.
 */
export function glass(edge: string, side: Side = FrontSide, strength = 1): ShaderMaterial {
  return new ShaderMaterial({
    side, transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
    uniforms: { uEdge: { value: new MeshStandardMaterial({ color: edge }).color }, uStrength: { value: strength } },
    vertexShader: 'varying vec3 vN, vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */ `
varying vec3 vN, vP; uniform vec3 uEdge; uniform float uStrength; ${LAMPS}
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN);
  if (dot(n, v) < 0.0) n = -n; // gl_FrontFacing cannot tell: three.js turns it round for a back side
  float c = max(0.0, dot(n, v)), f = 0.03 + 0.97 * pow(1.0 - c, 3.6);
  float light = lamps(reflect(-v, n)) * uStrength;
  float rim = f * 0.62 * uStrength;
  gl_FragColor = vec4(sRGBTransferOETF(vec4(uEdge, 1.0)).rgb * rim + vec3(light), clamp(rim * 0.6 + light, 0.0, 1.0));
}`,
  });
}

/**
 * Thick, polished glass: clear where it is seen straight on, darker where one looks along the wall, with a bright
 * outline and long lamps mirrored in it. Used for both faces of the wall, so its thickness shows.
 */
export function crystal(side: Side = FrontSide, strength = 1, clearEnds = false): ShaderMaterial {
  return new ShaderMaterial({
    side, transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
    uniforms: { uStrength: { value: strength } },
    vertexShader: 'varying vec3 vN, vP; varying float vEnd; void main(){ vEnd = abs(normal.y); vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */ `
varying vec3 vN, vP; varying float vEnd; uniform float uStrength; ${LAMPS}
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN);
  if (dot(n, v) < 0.0) n = -n;
  float c = max(0.0, dot(n, v)), f = 0.02 + 0.98 * pow(1.0 - c, 5.0);
  vec3 r = reflect(-v, n);
  vec2 a = vec2(atan(r.x, r.z), r.y);
  // The studio: a tall lamp on the left, a narrow one on the right, and the light room above a dark floor.
  float tall = lamp(a, vec2(-1.62, 0.04), vec2(0.17, 0.62), 0.02), slim = lamp(a, vec2(1.72, 0.0), vec2(0.05, 0.7), 0.015);
  float light = (tall * 0.5 + slim * 0.42) * (0.75 + 0.25 * r.y) + lamps(r) * 1.25;
  vec3 room = mix(vec3(0.30, 0.16, 0.62), vec3(0.95, 0.90, 1.0), smoothstep(-0.7, 0.8, r.y));
  // Along the wall the light has a long way through the glass.
  float thick = smoothstep(0.62, 0.16, c) * 0.34;
  float line = smoothstep(0.20, 0.05, c) * 0.42;
  ${clearEnds ? 'thick *= 1.0 - smoothstep(0.90, 0.99, vEnd); line *= 1.0 - smoothstep(0.90, 0.99, vEnd);' : ''}
  vec3 col = room * (f + line) + vec3(light) + vec3(0.10, 0.05, 0.30) * thick;
  gl_FragColor = vec4(col * uStrength, clamp((f + line) * 0.8 + thick + light * 0.8, 0.0, 1.0) * uStrength);
}`,
  });
}

/** A picture of a toy. */
export async function photo(name: string, colour = true): Promise<Texture> {
  const i = new Image(); i.src = `./toys/${name}.jpg`; await i.decode();
  const t = new Texture(i); if (colour) t.colorSpace = SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t;
}
let studio: Promise<Texture> | null = null;
/** A photographed room with a big window behind the player's left shoulder: what polished metal mirrors. */
export function room(): Promise<Texture> {
  return (studio ??= photo('room').then((t) => { t.mapping = EquirectangularReflectionMapping; t.wrapS = RepeatWrapping; return t; }, (e) => { studio = null; throw e; }));
}
/** Where a ray `r` ends in that room. The lamps and the window are far brighter than a picture can say. */
export const ROOM_LIGHT = /* glsl */ `
vec3 roomed(sampler2D map, vec3 r, float soft) {
  float a = atan(r.x, r.z) / 6.2831853, b = fract(a);
  vec2 uv = vec2((fwidth(a) < fwidth(b) + 1e-6 ? a : b) + 0.5, asin(clamp(r.y, -1.0, 1.0)) / 3.14159265 + 0.5);
  vec3 c = texture2D(map, uv, soft).rgb; float l = max(c.r, max(c.g, c.b));
  return c * (1.0 + 1.6 * l * l * l);
}`;
export interface Shape { geometry: BufferGeometry; x: number; y: number; z: number }
/** What the scripts in tools/ made in Blender: for each part its sizes and its pivot, then where, facing where and where in the paint, as whole numbers. */
export async function shapes(name: string, parts: number, folder = 'toys'): Promise<Shape[]> {
  const r = await fetch(`./${folder}/${name}.bin`);
  if (!r.ok) throw new Error(name);
  const bytes = await r.arrayBuffer(), head = new Float32Array(bytes, 0, parts * 5), all: Shape[] = [];
  let at = head.byteLength;
  const numbers = Array.from({ length: parts }, (_, i) => { const v = new Int16Array(bytes, at, head[i * 5] * 8); at += v.byteLength; return v; });
  numbers.forEach((v, i) => {
    const [n, count, x, y, z] = head.subarray(i * 5), geometry = new BufferGeometry();
    const take = (from: number, size: number, most: number): BufferAttribute => {
      const a = new Float32Array(n * size);
      for (let k = 0; k < n; k++) for (let j = 0; j < size; j++) a[k * size + j] = (v[k * 8 + from + j] / 32767) * most;
      return new BufferAttribute(a, size);
    };
    geometry.setAttribute('position', take(0, 3, 1.5)); geometry.setAttribute('normal', take(3, 3, 1)); geometry.setAttribute('uv', take(6, 2, 1));
    geometry.setIndex(new BufferAttribute(new Uint16Array(bytes, at, count), 1)); at += count * 2;
    all.push({ geometry, x, y, z });
  });
  return all;
}

/** Small things whose colours, with the shade on them, are kept in their corners (tools/dio.py). */
export async function painted(name: string): Promise<BufferGeometry> {
  const r = await fetch(`./toys/${name}.bin`);
  if (!r.ok) throw new Error(name);
  const bytes = await r.arrayBuffer(), [n, count] = new Float32Array(bytes, 0, 2), where = new Int16Array(bytes, 8, n * 3), way = new Int8Array(bytes, 8 + n * 6, n * 3), shade = new Uint8Array(bytes, 8 + n * 9, n * 3), g = new BufferGeometry();
  const at = new Float32Array(n * 3), facing = new Float32Array(n * 3), colour = new Float32Array(n * 3);
  for (let i = 0; i < n * 3; i++) { at[i] = (where[i] / 32767) * 1.5; facing[i] = way[i] / 127; colour[i] = (shade[i] / 255) ** 2; }
  g.setAttribute('position', new BufferAttribute(at, 3)); g.setAttribute('normal', new BufferAttribute(facing, 3)); g.setAttribute('color', new BufferAttribute(colour, 3));
  g.setIndex(new BufferAttribute(new Uint16Array(bytes, 8 + n * 12, count), 1));
  return g;
}
