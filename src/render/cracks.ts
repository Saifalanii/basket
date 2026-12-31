import {
  BackSide, BufferAttribute, BufferGeometry, Color, DataTexture, DoubleSide, FloatType, FrontSide, Group, Mesh, MeshBasicMaterial, RGBAFormat, ShaderMaterial, SRGBColorSpace, TextureLoader, Vector3, type Texture,
} from 'three';
import { GLASS_TOP } from './room.ts';
import { ROOM, sideAt } from '../physics/dimensions.ts';
import { room, ROOM_LIGHT } from '../toys/parts.ts';

type P2 = [number, number];
const SIZE = 1.9;
/** The furthest from the back that a side or the roof is marked. */
const BACK = 0.18;

/** Keep what lies inside a convex outline that runs anticlockwise. */
function clipped(shape: P2[], edge: P2[]): P2[] {
  edge.forEach(([ax, ay], i) => {
    const [bx, by] = edge[(i + 1) % edge.length], inside = ([x, y]: P2) => (bx - ax) * (y - ay) - (by - ay) * (x - ax), cut: P2[] = [];
    shape.forEach((p, k) => {
      const q = shape[(k + 1) % shape.length], a = inside(p), b = inside(q);
      if (a >= 0) cut.push(p);
      if (a * b < 0) { const t = a / (a - b); cut.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
    });
    shape = cut;
  });
  return shape;
}
/** The back panel: its upper corners are round. */
function panel(): P2[] {
  const w = sideAt(-ROOM.depth) - 0.035, r = 0.27, top = GLASS_TOP - 0.008, s: P2[] = [[-w, ROOM.floor], [w, ROOM.floor]];
  for (const from of [0, 1]) for (let i = 0; i <= 8; i++) { const a = ((from + i / 8) * Math.PI) / 2; s.push([(from ? -1 : 1) * (w - r) + r * Math.cos(a), top - r + r * Math.sin(a)]); }
  return s;
}
const oblong = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

/** The part of a crack that lies on one pane, around the blow at (x, y). It ends where the pane ends. */
function patch(x: number, y: number, edge: P2[], turn: number): BufferGeometry {
  const r = SIZE / 2, shape = clipped(oblong(x - r, x + r, y - r, y + r), edge).map(([u, v]): P2 => [u - x, v - y]), g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(shape.flatMap(([u, v]) => [u, v, 0])), 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array(shape.flatMap(([u, v]) => [0.5 + (u * Math.cos(turn) - v * Math.sin(turn)) / SIZE, 0.5 + (u * Math.sin(turn) + v * Math.cos(turn)) / SIZE])), 2));
  g.setIndex(Array.from({ length: Math.max(0, shape.length - 2) }, (_, i) => [0, i + 1, i + 2]).flat());
  return g;
}

const THICK = 0.019;
/** One of three cracks, made beforehand (tools/cracks.py). */
export function star(k = 2): Texture { const t = new TextureLoader().load(`./glass/crack-${k}.webp`); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; }
/** One fall, worked out beforehand (tools/shatter.mjs): the outline of every piece, and where it is in every frame. */
interface Fall { shape: BufferGeometry; film: DataTexture; frames: number; fps: number }
async function fall(name: string): Promise<Fall> {
  const bytes = await fetch(`./glass/fall-${name}.bin`).then((r) => r.arrayBuffer()), [n, frames, fps, long] = new Int32Array(bytes, 0, 4), pts = new Int16Array(bytes, 16, long);
  const place = new Int16Array(bytes, 16 + long * 2, frames * n * 3), way = new Int8Array(bytes, 16 + long * 2 + place.byteLength, frames * n * 4);
  const at: number[] = [], facing: number[] = [], piece: number[] = [], index: number[] = [];
  for (let i = 0, k = 0; k < n; k++) {
    const m = pts[i], back = pts[i + 1], shape = Array.from({ length: m }, (_, j): P2 => [pts[i + 2 + j * 2] / 16384, pts[i + 3 + j * 2] / 16384]);
    i += 2 + m * 2;
    const put = (x: number, y: number, z: number, nx: number, ny: number, nz: number, edge: number) => { at.push(x, y, z); facing.push(nx, ny, nz); piece.push(k, edge, back); };
    for (const z of [1, -1]) {
      const first = at.length / 3; for (const p of shape) put(p[0], p[1], (z * THICK) / 2, 0, 0, z, 0);
      for (let j = 1; j < m - 1; j++) index.push(first, first + (z > 0 ? j : j + 1), first + (z > 0 ? j + 1 : j));
    }
    shape.forEach((p, j) => {
      const o = shape[(j + 1) % m], l = Math.hypot(o[0] - p[0], o[1] - p[1]) || 1, nx = (o[1] - p[1]) / l, ny = (p[0] - o[0]) / l, first = at.length / 3;
      for (const [q, z] of [[p, 1], [p, -1], [o, -1], [o, 1]] as const) put(q[0], q[1], (z * THICK) / 2, nx, ny, 0, 1);
      index.push(first, first + 1, first + 2, first, first + 2, first + 3);
    });
  }
  const shape = new BufferGeometry();
  for (const [key, list] of [['position', at], ['normal', facing], ['aPiece', piece]] as const) shape.setAttribute(key, new BufferAttribute(new Float32Array(list), 3));
  shape.setIndex(index);
  // One row a frame: for each piece first its place, then how it is turned.
  const all = new Float32Array(frames * n * 8);
  for (let i = 0; i < frames * n; i++) { for (let j = 0; j < 3; j++) all[i * 8 + j] = place[i * 3 + j] / 4096; for (let j = 0; j < 4; j++) all[i * 8 + 4 + j] = way[i * 4 + j] / 127; }
  const film = new DataTexture(all, n * 2, frames, RGBAFormat, FloatType);
  film.needsUpdate = true;
  return { shape, film, frames, fps };
}
/** How high the case was in that fall. */
const HIGH = 4.308;

const PLAYED = /* glsl */ `
  attribute vec3 aPiece; uniform float uFrame, uMirror, uTall, uBack, uNow; uniform highp sampler2D uFilm;
  vec3 turn(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
  void played(out vec3 p, out vec4 q) {
    int i = int(aPiece.x) * 2, f = int(uFrame), g = min(f + 1, textureSize(uFilm, 0).y - 1); float k = fract(uFrame);
    p = mix(texelFetch(uFilm, ivec2(i, f), 0).xyz, texelFetch(uFilm, ivec2(i, g), 0).xyz, k); p.y *= uTall;
    q = normalize(mix(texelFetch(uFilm, ivec2(i + 1, f), 0), texelFetch(uFilm, ivec2(i + 1, g), 0), k));
  }`;

/** The marks that hard hits leave on the glass, and the pane coming down after the last one. */
export class CracksView {
  readonly group = new Group();
  private readonly marks: Mesh<BufferGeometry, MeshBasicMaterial>[] = [];
  private readonly shards: Mesh<BufferGeometry, ShaderMaterial>;

  /** What the pieces keep from the light. */
  private readonly shades: Mesh<BufferGeometry, ShaderMaterial>;
  private readonly falls: Partial<Record<'side' | 'back', Fall>> = {};
  private now: Fall | null = null;
  private readonly stars = [1, 2, 3].map((k) => star(k));
  private next = 0;

  constructor() {
    this.shards = new Mesh(new BufferGeometry(), new ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uFrame: { value: 0 }, uFilm: { value: null }, uMirror: { value: 1 }, uTall: { value: 1 }, uBack: { value: 0 }, uTint: { value: new Color('#ffffff') }, uDyed: { value: 0 }, uRoom: { value: null }, uNow: { value: 0 } },
      vertexShader: PLAYED + /* glsl */ `
        varying vec3 vN, vP; varying float vSide;
        void main() {
          vec3 p; vec4 q; played(p, q);
          vN = turn(q, normal); vP = p + turn(q, position); vSide = aPiece.y;
          vN.x *= uMirror; vP.x *= uMirror; vP.y += uNow;
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
          if (aPiece.z > uBack + 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); // there was no glass at the back
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uTint; uniform float uDyed; uniform sampler2D uRoom; varying vec3 vN, vP; varying float vSide; ${ROOM_LIGHT}
        void main() {
          vec3 n = normalize(vN), d = normalize(vP - cameraPosition); float c = max(0.0, -dot(d, n)), f = 0.04 + 0.96 * pow(1.0 - c, 5.0);
          vec3 seen = roomed(uRoom, reflect(d, n), 1.0), own = mix(vec3(0.62, 0.95, 0.88), uTint, uDyed);
          // A face mirrors the room, and only what is bright in it covers what is behind. A broken edge gathers the light.
          float shine = dot(seen, vec3(0.3, 0.6, 0.1)), a = mix(clamp(0.13 + 0.05 * uDyed + shine * (0.30 + 1.6 * f) + 0.22 * smoothstep(0.75, 1.5, shine), 0.0, 0.8), clamp(0.50 - 0.12 * uDyed + 0.45 * shine, 0.0, 0.95), vSide);
          gl_FragColor = vec4(mix(mix(own * 0.9, vec3(1.0), smoothstep(0.1, 0.8, shine)), mix(own, vec3(1.0), smoothstep(0.15, 0.7, shine)), vSide), a);
          #include <colorspace_fragment>
        }`,
    }));
    if (typeof document !== 'undefined') for (const k of ['side', 'back'] as const) fall(k).then((f) => { this.falls[k] = f; }, () => { /* then it is only gone */ });
    if (typeof document !== 'undefined') room().then((t) => { this.shards.material.uniforms.uRoom.value = t; }, () => { /* it mirrors nothing, without a connection */ });
    this.shards.renderOrder = 9;
    this.shards.frustumCulled = false;
    this.shards.visible = false;
    this.shades = new Mesh(this.shards.geometry, new ShaderMaterial({
      transparent: true, depthWrite: false, side: DoubleSide, uniforms: this.shards.material.uniforms,
      vertexShader: PLAYED + /* glsl */ `
        varying float vDark;
        void main() {
          vec3 p; vec4 q; played(p, q); p += turn(q, position);
          float on = step(abs(p.x), 1.0) * step(-${ROOM.depth.toFixed(2)}, p.z) * step(p.z, 0.0), ground = mix(-0.155, 0.006, on), up = max(0.0, p.y - ground);
          p.xz += vec2(0.13, -0.55) * up; // away from the sun
          vDark = 0.13 * exp(-up * 2.2) * (1.0 - aPiece.y);
          if (aPiece.z > uBack + 0.5) vDark = 0.0;
          gl_Position = vDark < 0.01 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(p.x * uMirror, ground + uNow, p.z, 1.0);
        }`,
      fragmentShader: 'varying float vDark; void main() { gl_FragColor = vec4(0.05, 0.03, 0.09, vDark); }',
    }));
    this.shades.renderOrder = 2; this.shades.frustumCulled = false; this.shades.visible = false;
    this.group.add(this.shades, this.shards);
  }

  /**
   * Mark the pane that was struck: a side, the back or the roof, never the front, which would look like
   * a broken phone. Side and roof are seen edge-on, so the crack is drawn well back and runs round the corner.
   */
  add(point: Vector3, normal: Vector3): void {
    const map = this.stars[this.next++ % this.stars.length], turn = Math.random() * 6;
    const z = Math.min(-ROOM.depth + BACK, point.z), wide = sideAt(-ROOM.depth), corner = -ROOM.depth - z;
    const lay = (along: number, up: number, edge: P2[], put: (m: Mesh) => void) => {
      const m = new Mesh(patch(along, up, edge, turn), new MeshBasicMaterial({ map, transparent: true, depthWrite: false, side: DoubleSide, toneMapped: false }));
      m.renderOrder = 1;
      put(m);
      m.scale.setScalar(0.3);
      this.marks.push(m);
      this.group.add(m);
    };
    // On every pane, `along` and `up` say where the blow was, as if the panes were unfolded.
    const back = (x: number, y: number) => lay(x, y, panel(), (m) => m.position.set(x, y, -ROOM.depth + 0.012));
    if (Math.abs(normal.x) > 0.7) {
      const s = Math.sign(point.x) || 1;
      lay(z, point.y, oblong(-ROOM.depth, -0.27, ROOM.floor, GLASS_TOP - 0.27), (m) => { m.position.set(s * (sideAt(z) - 0.02), point.y, z); m.rotation.y = -Math.PI / 2; });
      back(s * (wide - corner), point.y);
    } else if (normal.y < -0.7) {
      lay(point.x, -z, oblong(-0.73, 0.73, 0.27, ROOM.depth), (m) => { m.position.set(point.x, GLASS_TOP - 0.012, z); m.rotation.x = -Math.PI / 2; });
      back(point.x, GLASS_TOP - corner);
    } else back(point.x, point.y);
  }

  /** `clear`: the back is of glass as well. */
  smash(point: Vector3, clear: boolean): void {
    this.wipe();
    const kind = Math.abs(point.x) > 0.6 && point.z > -ROOM.depth + 0.05 ? 'side' : 'back', f = this.now = this.falls[kind] ?? this.falls.side ?? this.falls.back ?? null, u = this.shards.material.uniforms;
    if (!f) return;
    const mirror = kind === 'side' ? Math.sign(point.x) || 1 : point.x < 0 ? -1 : 1;
    this.shards.geometry = this.shades.geometry = f.shape;
    this.shards.material.side = mirror < 0 ? BackSide : FrontSide; // its outlines run the other way round then
    u.uFilm.value = f.film; u.uFrame.value = 0; u.uMirror.value = mirror; u.uTall.value = (GLASS_TOP - ROOM.floor) / HIGH; u.uBack.value = clear ? 1 : 0;
    this.shards.visible = this.shades.visible = true;
  }
  /** The colour of the glass, or none. */
  dye(c: string | null | undefined): void { const u = this.shards.material.uniforms; u.uDyed.value = c ? 1 : 0; if (c) u.uTint.value.set(c); }

  /** Whole glass again. */
  reset(): void { this.wipe(); this.shards.visible = this.shades.visible = false; }

  private wipe(): void { for (const m of this.marks.splice(0)) this.drop(m); }
  private drop(m: Mesh<BufferGeometry, MeshBasicMaterial>): void { this.group.remove(m); m.geometry.dispose(); m.material.dispose(); }

  update(dt: number): void {
    for (const m of this.marks) m.scale.setScalar(m.scale.x + (1 - m.scale.x) * (1 - Math.exp(-dt * 26))); // it runs out in a flash
    if (this.shards.visible) { const u = this.shards.material.uniforms; if (this.now) u.uFrame.value = Math.min(this.now.frames - 1, u.uFrame.value + dt * this.now.fps); u.uNow.value = ROOM.floor; }
  }
}
