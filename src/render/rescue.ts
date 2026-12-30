import {
  BufferAttribute, BufferGeometry, CanvasTexture, CircleGeometry, DoubleSide, Group, IcosahedronGeometry, InstancedMesh, LatheGeometry, Matrix4, Mesh, MeshBasicMaterial, MeshDepthMaterial, MeshStandardMaterial, ShaderMaterial, type Material,
  PlaneGeometry, Quaternion, RepeatWrapping, SRGBColorSpace, Vector2, Vector3,
} from 'three';
import { FATE_SECONDS, type Fate, type Rescue } from '../game/power.ts';
import { ROOM } from '../physics/dimensions.ts';

/** What the paper in a cookie says. The last line is what it means. */
export const FORTUNES: Partial<Record<Fate, [string, string]>> = {
  more: ['The clock smiles on you', '10 more seconds'],
  big: ['A wide door opens', '15 more seconds and a bigger rim'],
  triple: ['One shot is worth three', '5 seconds. The next basket counts triple'],
  luck: ['Better luck next time', 'No more seconds in this one'],
  refund: ['What you give comes back', 'Your coins, but not your time'],
};

const FONT = '"Sofia Sans Extra Condensed Variable", sans-serif';
const canvasOf = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void): CanvasTexture => {
  const el = document.createElement('canvas');
  el.width = w; el.height = h;
  draw(el.getContext('2d')!);
  const t = new CanvasTexture(el);
  t.anisotropy = 4;
  return t;
};

// ---- the coin ----

const R = 0.46, THICK = 0.032;
/** One side of the coin as relief: white is high. */
function stamp(c: CanvasRenderingContext2D, side: 'HEADS' | 'TAILS', low: string, high: string): void {
  const S = 512;
  c.fillStyle = low; c.fillRect(0, 0, S, S);
  c.translate(S / 2, S / 2);
  c.strokeStyle = c.fillStyle = high;
  c.lineCap = c.lineJoin = 'round';
  for (let i = 0; i < 60; i++) { const a = (i / 60) * 2 * Math.PI; c.beginPath(); c.arc(Math.cos(a) * 232, Math.sin(a) * 232, 6.5, 0, 7); c.fill(); }
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = `900 92px ${FONT}`;
  c.fillText(side, 0, 152);
  c.translate(0, -42);
  if (side === 'HEADS') {
    c.beginPath(); c.arc(0, 0, 128, 0, 7); c.fill();
    c.strokeStyle = low; c.lineWidth = 11;
    c.beginPath(); c.moveTo(0, -128); c.lineTo(0, 128); c.moveTo(-128, 0); c.lineTo(128, 0); c.stroke();
    for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 172, 0, 118, s < 0 ? -0.86 : Math.PI - 0.86, s < 0 ? 0.86 : Math.PI + 0.86); c.stroke(); }
  } else {
    c.lineWidth = 13;
    c.beginPath(); c.roundRect(-140, -138, 280, 176, 26); c.stroke();
    c.lineWidth = 9; c.strokeRect(-48, -66, 96, 72);
    c.lineWidth = 17; c.beginPath(); c.ellipse(0, 34, 74, 15, 0, 0, 7); c.stroke();
    c.lineWidth = 6;
    c.beginPath();
    for (let i = 0; i <= 6; i++) for (const d of [-1, 1]) { const x = -66 + i * 22, to = Math.max(0, Math.min(6, i + d * 2)); c.moveTo(x, 44); c.lineTo((-66 + to * 22) * 0.66, 122); }
    c.stroke();
  }
}

function coin(): Group {
  const g = new Group();
  const gold = (more = {}) => new MeshStandardMaterial({ color: '#ffc02e', roughness: 0.36, metalness: 0.55, envMapIntensity: 2.4, emissive: '#7a4300', emissiveIntensity: 0.4, ...more });
  const edge = [[0, -0.6], [0.88, -0.6], [0.91, -1], [0.975, -1], [1, -0.7], [1, 0.7], [0.975, 1], [0.91, 1], [0.88, 0.6], [0, 0.6]].map(([r, y]) => new Vector2(r * R, y * THICK));
  g.add(new Mesh(new LatheGeometry(edge, 96), gold()));
  for (const side of ['HEADS', 'TAILS'] as const) {
    const map = canvasOf(512, 512, (c) => stamp(c, side, '#d08a10', '#ffe08a'));
    map.colorSpace = SRGBColorSpace;
    const face = new Mesh(new CircleGeometry(R * 0.89, 72), gold({ color: '#ffffff', map, bumpMap: canvasOf(512, 512, (c) => stamp(c, side, '#000', '#fff')), bumpScale: 5 }));
    // Lying flat with this side up, its top points away from the player.
    face.rotation.x = side === 'HEADS' ? -Math.PI / 2 : Math.PI / 2;
    face.position.y = (side === 'HEADS' ? 1 : -1) * THICK * 0.63;
    g.add(face);
  }
  return g;
}

// ---- the cookie ----

const REACH = 2.25;
const noise = (a: number, b: number) => Math.sin(a * 3.1 + b * 1.7) * 0.5 + Math.sin(a * 7.3 - b * 2.9 + 1) * 0.3 + Math.sin(a * 13.7 + b * 5.1 + 2) * 0.2;
/**
 * A round wafer, folded and then bent over the edge of a cup: two hollow horns that point down, a crease between
 * them, and the open lips of the fold round the outside. `a` goes from horn to horn and `f` round the hollow.
 */
function wafer(a: number, f: number, out: Vector3): Vector3 {
  const k = Math.abs(a) / REACH, tip = Math.max(0, 1 - k ** 2.1) ** 0.62;
  const crease = Math.exp(-((a / 0.34) ** 2));
  const inner = 0.04 + 0.3 * k * k, outer = inner + 0.66 * (0.05 + 0.95 * tip) - 0.05 * crease;
  const mid = (inner + outer) / 2, half = (outer - inner) / 2;
  const c = Math.cos(f), s = Math.sin(f), off = Math.atan2(s, c);
  // The open fold (f = 0): two lips that curl outwards, with a dark slit between them.
  const slit = Math.exp(-((off / 0.2) ** 2)), curl = Math.exp(-(((Math.abs(off) - 0.42) / 0.2) ** 2));
  const fat = (0.25 * (1 - 0.5 * crease) + 0.01) * (0.12 + 0.88 * tip);
  const r = mid + half * c - slit * 0.2 * tip + curl * 0.035 * tip + 0.007 * noise(a * 1.4, f);
  const z = fat * Math.sign(s) * Math.abs(s) ** 0.8 * (1 - 0.5 * Math.max(0, c) ** 1.5) + Math.sign(s) * curl * 0.035 * tip + 0.05 * Math.sin(a * 1.7 + 0.5) * Math.max(0, c) ** 2 + 0.008 * noise(a * 2 + 5, c * 2);
  return out.set(Math.sin(a) * r * 1.06, Math.cos(a) * r, z);
}

/** The cookie's middle, above the fold's hinge: in its own space, and as seen. */
const MIDDLE = 0.24, SEEN = 0.2;
/** Where the cut goes, in the cookie's own space, and whether there is one yet. */
interface Cut { across: { value: Vector3 }; along: { value: Vector3 }; on: { value: number } }

/** Leaves away whatever lies on the other side of the cut, along a ragged line as baked things break. */
function cutting(m: Material, cut: Cut, side: number): Material {
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uAcross: cut.across, uAlong: cut.along, uCut: cut.on, uSide: { value: side } });
    sh.vertexShader = sh.vertexShader.replace('void main() {', 'varying vec3 vCookie;\nvoid main() {\n  vCookie = position;');
    sh.fragmentShader = sh.fragmentShader.replace('void main() {', `varying vec3 vCookie; uniform vec3 uAcross, uAlong; uniform float uCut, uSide;
void main() {
  if (uCut > 0.5) {
    float s = dot(vCookie, uAlong), z = vCookie.z;
    float ragged = 0.022 * sin(s * 17.0 + z * 9.0 + 1.0) + 0.016 * sin(s * 41.0 - z * 23.0) + 0.012 * sin(s * 83.0 + z * 47.0 + 2.0);
    vec3 p = vCookie - vec3(0.0, ${MIDDLE.toFixed(2)}, 0.0);
    if ((dot(p, uAcross) + ragged) * uSide < 0.0) discard;
  } else if (uSide < 0.0) discard;`);
  };
  m.customProgramCacheKey = () => 'cut';
  return m;
}

function wholeCookie(): BufferGeometry[] {
  const N = 144, M = 72, pos: number[] = [], nor: number[] = [], col: number[] = [], uv: number[] = [], at: number[] = [];
  const p = new Vector3(), u = new Vector3(), v = new Vector3(), n = new Vector3();
  for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) {
    const f = (j / M) * 2 * Math.PI, k = (i / N) * 2 - 1, a = REACH * 0.999 * Math.sign(k) * Math.abs(k) ** 1.1;
    wafer(a, f, p);
    wafer(a + 0.004, f, u).sub(wafer(a - 0.004, f, v));
    const ua = u.clone();
    wafer(a, f + 0.01, u).sub(wafer(a, f - 0.01, v));
    n.crossVectors(ua, u).normalize();
    if (n.lengthSq() < 0.5) n.set(Math.sign(a), 0, 0);
    pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); uv.push(a * 1.3, f * 0.45);
    // Baked: pale where it bulges, brown along the lips, at the horns and in spots.
    const off = Math.abs(Math.atan2(Math.sin(f), Math.cos(f))), dark = Math.exp(-((off / 0.17) ** 2));
    const brown = Math.min(1, Math.max(0, 0.85 * Math.exp(-(((off - 0.36) / 0.34) ** 2)) + 0.9 * (Math.abs(a) / REACH) ** 3 + 0.26 * noise(a * 2.2, f * 2) + 0.16)), burnt = 1 - 0.8 * dark;
    col.push((0.86 - 0.5 * brown) * burnt, (0.47 - 0.35 * brown) * burnt, (0.13 - 0.1 * brown) * burnt);
    if (i < N && j < M) { const q = i * (M + 1) + j; at.push(q, q + 1, q + M + 1, q + 1, q + M + 2, q + M + 1); }
  }
  const make = (depth: number) => {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(pos.map((x, i) => x - nor[i] * depth)), 3));
    g.setAttribute('normal', new BufferAttribute(new Float32Array(depth ? nor.map((x) => -x) : nor), 3));
    g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
    g.setAttribute('color', new BufferAttribute(new Float32Array(depth ? col.map((x) => Math.min(1, x * 0.92 + 0.03)) : col), 3));
    g.setIndex(at);
    return g;
  };
  return [make(0), make(0.022)];
}

/** One side of the cookie. Before it is cut, one of the two is all of it. */
function half(side: 1 | -1, [outside, inside]: BufferGeometry[], crumb: CanvasTexture, cut: Cut): Group {
  const look = { vertexColors: true, bumpMap: crumb, bumpScale: 1.6, side: DoubleSide, envMapIntensity: 1.2 };
  const g = new Group();
  for (const [shell, roughness] of [[outside, 0.62], [inside, 0.9]] as const) {
    const m = new Mesh(shell, cutting(new MeshStandardMaterial({ ...look, roughness }), cut, side));
    m.customDepthMaterial = cutting(new MeshDepthMaterial(), cut, side);
    g.add(m);
  }
  return g;
}

/** The streak that a finger leaves on the glass: a blade of light that is gone at once. */
class Streak {
  static readonly MOST = 40;
  static readonly LIFE = 0.2;
  private readonly points: { x: number; y: number; age: number }[] = [];
  private readonly at = new BufferAttribute(new Float32Array(Streak.MOST * 2 * 3), 3);
  private readonly look = new BufferAttribute(new Float32Array(Streak.MOST * 2 * 2), 2);
  readonly mesh: Mesh;
  constructor() {
    const g = new BufferGeometry(), index: number[] = [];
    for (let i = 0; i < Streak.MOST - 1; i++) index.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2);
    g.setAttribute('position', this.at); g.setAttribute('look', this.look); g.setIndex(index);
    this.mesh = new Mesh(g, new ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false, side: DoubleSide,
      vertexShader: 'attribute vec2 look; varying vec2 vL; void main(){ vL = look; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec2 vL; void main(){ float e = 1.0 - abs(vL.x), core = smoothstep(0.42, 0.62, e);
  gl_FragColor = vec4(mix(vec3(0.62, 0.45, 1.0), vec3(1.0), core), max(core, 0.55 * e * e) * smoothstep(0.0, 0.25, vL.y)); }`,
    }));
    this.mesh.renderOrder = 24;
    this.mesh.frustumCulled = false;
  }
  add(x: number, y: number, fresh: boolean): void {
    if (fresh) this.points.length = 0;
    this.points.push({ x, y, age: 0 });
    if (this.points.length > Streak.MOST) this.points.shift();
  }
  clear(): void { this.points.length = 0; }
  update(dt: number): void {
    const { points, at, look } = this;
    for (const p of points) p.age += dt;
    while (points.length && points[0].age > Streak.LIFE) points.shift();
    const n = points.length;
    this.mesh.visible = n > 1;
    if (n < 2) return;
    for (let i = 0; i < n; i++) {
      const p = points[i], a = points[Math.max(0, i - 1)], b = points[Math.min(n - 1, i + 1)], long = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      // Widest just behind the finger, and pointed at both ends.
      const k = i / (n - 1), left = 1 - p.age / Streak.LIFE, w = 0.058 * left * Math.min(1, k * 1.6) * Math.min(1, (1 - k) * 5 + 0.05);
      const nx = (-(b.y - a.y) / long) * w, ny = ((b.x - a.x) / long) * w;
      at.setXYZ(2 * i, p.x + nx, p.y + ny, 0); at.setXYZ(2 * i + 1, p.x - nx, p.y - ny, 0);
      look.setXY(2 * i, 1, left); look.setXY(2 * i + 1, -1, left);
    }
    at.needsUpdate = look.needsUpdate = true;
    this.mesh.geometry.setDrawRange(0, (n - 1) * 6);
  }
}

// ---- both ----

const Y = new Vector3(0, 1, 0), X = new Vector3(1, 0, 0);
const ease = (k: number) => { const x = Math.min(1, Math.max(0, k)); return x * x * (3 - 2 * x); };
const CRUMBS = 46;
const REST = new Vector3(0, 0.1, -0.35);
const FLOOR_Z = -0.42;
/** The toss: how fast it goes up for a soft and a hard flick, and how it falls. Then two bounces and the wobble, in seconds. */
const UP = [4.2, 5.7], FALL = 7.4, BOUNCE = [2.9, 1.35], WOBBLE = 1.5, RISE = 0.6;
export type Cue = 'slice' | 'toss' | 'coindrop' | 'wobble' | 'cookie' | 'paper' | 'rattle';

/** The coin and the fortune cookie that can save a run, in front of the darkened court. */
export class RescueView {
  readonly group = new Group();
  /** What should be heard now. */
  onCue: (cue: Cue, level?: number) => void = () => {};
  /** The outcome can be read. */
  done = false;
  private readonly shade: Mesh<PlaneGeometry, MeshBasicMaterial>;
  private readonly coin = coin();
  private readonly cookie = new Group();
  private readonly halves: Group[];
  private readonly cut: Cut = { across: { value: new Vector3(1, 0, 0) }, along: { value: new Vector3(0, 1, 0) }, on: { value: 0 } };
  /** How the two halves fly once it is cut. */
  private readonly parts = [0, 1].map(() => ({ v: new Vector3(), w: new Vector3() }));
  private readonly streak = new Streak();
  private finger: { x: number; y: number; at: number }[] = [];
  private readonly crumbs: InstancedMesh;
  private readonly bits: { p: Vector3; v: Vector3; q: Quaternion; w: Vector3; s: number }[] = [];
  private readonly slip: Mesh<PlaneGeometry, MeshStandardMaterial>;
  private kind: Rescue | null = null;
  private fate: Fate | null = null;
  private t = 0;
  private heard = 0;
  private dark = 0;
  private from = 0;
  private idle = 0;

  constructor() {
    this.shade = new Mesh(new PlaneGeometry(12, 12), new MeshBasicMaterial({ color: '#12052e', transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false }));
    this.shade.position.z = -1;
    this.shade.renderOrder = 20;
    const crumb = canvasOf(256, 256, (c) => {
      c.fillStyle = '#808080'; c.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(${Math.random() < 0.5 ? '0,0,0' : '255,255,255'},${0.05 + Math.random() * 0.2})`; c.beginPath(); c.arc(Math.random() * 256, Math.random() * 256, 0.6 + Math.random() ** 3 * 5, 0, 7); c.fill(); }
    });
    crumb.wrapS = crumb.wrapT = RepeatWrapping;
    const shells = wholeCookie();
    this.halves = [half(-1, shells, crumb, this.cut), half(1, shells, crumb, this.cut)];
    this.cookie.add(...this.halves);
    this.crumbs = new InstancedMesh(new IcosahedronGeometry(1, 0), new MeshStandardMaterial({ color: '#d99a45', roughness: 0.85, flatShading: true }), CRUMBS);
    this.crumbs.frustumCulled = false;
    const paper = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.95, side: DoubleSide, envMapIntensity: 0.3 });
    this.slip = new Mesh(new PlaneGeometry(1.66, 0.535, 48, 1), paper);
    this.group.add(this.shade, this.coin, this.cookie, this.crumbs, this.slip, this.streak.mesh);
    // Drawn after the shade, which darkens everything that came before.
    for (const top of [this.coin, this.cookie, this.crumbs, this.slip]) top.traverse((o) => {
      if (!(o instanceof Mesh)) return;
      o.renderOrder = 21; o.castShadow = true;
      o.material.transparent = true;
    });
    // Nothing falls in front of what the paper says.
    this.slip.renderOrder = 22;
    paper.depthTest = false;
    this.group.visible = false;
  }

  start(kind: Rescue): void {
    this.kind = kind;
    this.fate = null;
    this.t = this.heard = this.idle = 0;
    this.done = false;
    this.group.visible = true;
    this.coin.visible = kind === 'coin';
    this.cookie.visible = kind === 'cookie';
    this.crumbs.visible = this.slip.visible = false;
    this.cut.on.value = 0;
    for (const h of this.halves) h.visible = true;
    this.finger = [];
    this.streak.clear();
    this.update(0);
  }

  /** Off it goes: the coin into the air, the cookie in two. */
  go(fate: Fate, strength = 1): void {
    if (!this.kind || this.fate) return;
    this.up = Math.min(UP[1], Math.max(UP[0], 5 * strength));
    this.fate = fate;
    this.t = this.heard = 0;
    if (this.kind === 'coin') { this.from = this.turned; this.yaw = Math.atan2(Math.sin(this.yaw), Math.cos(this.yaw)); this.onCue('toss'); return; }
    this.write(fate);
    this.halve(this.swipe.x, this.swipe.y, strength);
  }

  /** The last swipe through the cookie, as a direction. Straight down if there was none. */
  private readonly swipe = new Vector2(0, -1);

  /**
   * A finger on the glass, at a point of the plane z = 0, `at` seconds. Once it goes through the cookie fast enough this
   * gives the strength of that cut, about 1.
   */
  trace(x: number, y: number, at: number, fresh: boolean, eye: Vector3): number | null {
    if (this.kind !== 'cookie') return null;
    this.streak.add(x, y, fresh);
    if (fresh) this.finger = [];
    this.finger.push({ x, y, at });
    this.finger = this.finger.filter((p) => at - p.at < 0.25);
    if (!this.waiting) return null;
    // Where the cookie shows on the glass, and how much of the swipe lay on it.
    const { position } = this.cookie, k = eye.z / (eye.z - position.z), cx = eye.x + (position.x - eye.x) * k, cy = eye.y + (position.y + SEEN - eye.y) * k;
    let on = 0;
    for (let i = 1; i < this.finger.length; i++) {
      const a = this.finger[i - 1], b = this.finger[i];
      for (let q = 0; q < 8; q++) { const u = (q + 0.5) / 8; if (((a.x + (b.x - a.x) * u - cx) / 0.8) ** 2 + ((a.y + (b.y - a.y) * u - cy) / 0.46) ** 2 < 1) on += Math.hypot(b.x - a.x, b.y - a.y) / 8; }
    }
    if (on < 0.4) return null;
    const a = this.finger[0], dx = x - a.x, dy = y - a.y, far = Math.hypot(dx, dy);
    if (far < 0.4) return null; // back and forth on the spot
    this.swipe.set(dx, dy).divideScalar(far);
    return Math.min(1.7, Math.max(0.8, far / Math.max(0.03, at - a.at) / 5));
  }

  /** In two along that line, and off they fly. */
  private halve(dx: number, dy: number, strength: number): void {
    const nx = -dy, ny = dx, back = Q.copy(this.halves[0].quaternion).invert();
    this.cut.across.value.set(nx, ny, 0).applyQuaternion(back);
    this.cut.along.value.set(dx, dy, 0).applyQuaternion(back);
    this.cut.on.value = 1;
    this.halves.forEach((_, i) => {
      const s = i ? 1 : -1, { v, w } = this.parts[i];
      // Each goes its own way, also when one is above the other.
      const apart = Math.abs(nx) > 0.35 ? Math.sign(nx) * s : s;
      v.set(nx * s * 0.5 + apart * 0.22, ny * s * 0.9 + 1.3, 0.45).multiplyScalar(0.65 + 0.35 * strength);
      w.set(0.8, apart * 1.2, -apart * 2.3 * strength);
    });
    this.onCue('slice');
    this.onCue('cookie');
    this.scatter(dx, dy, strength);
  }

  /** They fall past the glass and off the screen, so that only the paper is left to look at. */
  private flyHalves(dt: number): void {
    this.halves.forEach((h, i) => {
      const { v, w } = this.parts[i], spin = w.length();
      if (h.position.y < -4) { h.visible = false; return; }
      v.y -= 6.5 * dt;
      h.position.addScaledVector(v, dt);
      h.quaternion.premultiply(Q.setFromAxisAngle(A.copy(w).divideScalar(spin), spin * dt));
    });
  }

  /** The court is light again. */
  stop(): void { this.kind = this.fate = null; this.dark = 0; this.group.visible = false; this.done = false; }
  get showing(): boolean { return this.kind !== null; }

  private write(fate: Fate): void {
    const [line, meaning] = FORTUNES[fate]!, { material } = this.slip, good = !!FATE_SECONDS[fate];
    material.map?.dispose();
    material.map = canvasOf(1024, 330, (c) => {
      c.fillStyle = '#fffaf0'; c.fillRect(0, 0, 1024, 330);
      for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(150,120,70,${Math.random() * 0.09})`; c.fillRect(Math.random() * 1024, Math.random() * 330, 2 + Math.random() * 16, 1.5); }
      c.strokeStyle = good ? '#1f9d55' : '#d4213d'; c.lineWidth = 7; c.setLineDash([2, 16]); c.lineCap = 'round';
      c.beginPath(); c.moveTo(34, 30); c.lineTo(990, 30); c.moveTo(34, 300); c.lineTo(990, 300); c.stroke();
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#d4213d'; c.font = `900 128px ${FONT}`; c.fillText(line, 512, 122, 940);
      c.fillStyle = '#2a1650'; c.font = `800 74px ${FONT}`; c.fillText(meaning, 512, 230, 940);
    });
    material.map.colorSpace = SRGBColorSpace;
    material.needsUpdate = true;
  }

  update(dt: number): void {
    if (!this.kind) return;
    this.t += dt;
    this.idle += dt;
    this.dark = Math.min(1, this.dark + dt * 3);
    this.shade.material.opacity = 0.62 * this.dark;
    this.streak.update(dt);
    if (this.kind === 'coin') this.moveCoin(); else this.moveCookie(dt);
  }

  private cue(n: number, cue: Cue, level?: number): void { if (this.heard < n) { this.heard = n; this.onCue(cue, level); } }

  /** How far the coin has turned about x, from lying with heads up. */
  private turned = Math.PI / 2;
  private yaw = 0;
  private up = 5;
  /** It has come to a stop in front of the player, so a flick is meant for it. */
  get waiting(): boolean { return this.kind !== null && !this.fate && this.idle > 0.6; }

  private moveCoin(): void {
    const { coin, t, fate } = this, floor = ROOM.floor + 0.012;
    if (!fate) {
      // It hangs there and shows both sides.
      const drop = 1 - ease(this.idle / 0.45);
      this.turned = Math.PI / 2;
      this.yaw = Math.sin(this.idle * 0.9) * 0.5 + (this.idle > 1.4 ? 2 * Math.PI * ease((this.idle % 3.6 - 1.4) / 0.9) : 0);
      coin.quaternion.setFromAxisAngle(X, Math.PI / 2).premultiply(Q.setFromAxisAngle(Y, this.yaw));
      coin.position.copy(REST).setY(REST.y + 0.03 * Math.sin(this.idle * 2.2) + drop * 2.6);
      return;
    }
    const flat = fate === 'heads' ? 0 : Math.PI, high = REST.y - floor;
    const down = (this.up + Math.sqrt(this.up ** 2 + 2 * FALL * high)) / FALL, one = down + (2 * BOUNCE[0]) / FALL, two = one + (2 * BOUNCE[1]) / FALL;
    // Whole turns until it lies on the right side; the last three quarters while it bounces.
    const end = flat + 14 * Math.PI, angle = t < down ? this.from + (end - 1.75 * Math.PI - this.from) * (t / down)
      : t < one ? end - 1.75 * Math.PI + 1.45 * Math.PI * ((t - down) / (one - down)) : t < two ? end - 0.3 * Math.PI * (1 - ease((t - one) / (two - one))) : end;
    const hop = t < down ? high + this.up * t - (FALL * t * t) / 2 - R * Math.abs(Math.sin(this.from)) * (1 - t / down)
      : t < one ? BOUNCE[0] * (t - down) - (FALL * (t - down) ** 2) / 2 : t < two ? BOUNCE[1] * (t - one) - (FALL * (t - one) ** 2) / 2 : 0;
    if (t >= down) this.cue(1, 'coindrop');
    if (t >= one) this.cue(2, 'coindrop', 0.45);
    let lean = Math.abs(Math.sin(angle));
    coin.quaternion.setFromAxisAngle(X, angle).premultiply(Q.setFromAxisAngle(Y, this.yaw * (1 - ease(t / 0.4))));
    if (t >= two) {
      const w = t - two, u = Math.min(1, w / WOBBLE);
      this.cue(3, 'wobble');
      const tip = 0.34 * ease(u * 6) * (1 - u) ** 0.75, round = 9 * w + 13 * w * w;
      coin.quaternion.premultiply(Q.setFromAxisAngle(A.set(Math.cos(round), 0, Math.sin(round)), tip));
      lean = Math.sin(tip);
    }
    coin.position.set(REST.x, floor + THICK + R * lean + Math.max(0, hop), REST.z + (FLOOR_Z - REST.z) * ease(t / down));
    const up = t - two - WOBBLE - 0.15;
    if (up > 0) {
      // It comes up to the glass, so that nobody has to guess.
      const k = ease(up / RISE);
      Q.setFromAxisAngle(X, flat + Math.PI / 2);
      coin.quaternion.slerp(Q, k);
      coin.position.lerp(A.copy(REST).setY(REST.y + 0.12), k);
      if (up > RISE) this.done = true;
    }
  }

  private moveCookie(dt: number): void {
    const { cookie, t, fate, slip } = this;
    // It drops in and hangs, and now and then something inside moves.
    const fall = Math.min(1, this.idle / 0.55), land = Math.exp(-Math.max(0, this.idle - 0.5) * 6) * Math.sin(Math.max(0, this.idle - 0.5) * 16) * 0.1;
    if (!fate) {
      const beat = this.idle % 1.7, itch = Math.max(0, 1 - Math.abs(beat - 1.25) / 0.22), shake = itch * 0.4;
      cookie.position.set(Math.sin(this.idle * 61) * 0.028 * shake, REST.y - 0.05 + 2.6 * (1 - fall * fall) - land + Math.sin(this.idle * 2) * 0.02, REST.z);
      cookie.scale.setScalar(1.12);
      for (const h of this.halves) { h.position.set(0, 0, 0); h.rotation.set(0.72, Math.sin(this.idle * 0.8) * 0.3, -0.16 + Math.sin(this.idle * 47) * 0.09 * shake); }
      if (itch > 0.5 && this.heard < 1) { this.heard = 1; this.onCue('rattle', 0.6); }
      if (itch === 0) this.heard = 0;
      return;
    }
    const w = t;
    this.flyHalves(dt);
    this.fly(dt);
    const out = ease((w - 0.12) / 0.75), unroll = ease((w - 0.3) / 0.75);
    slip.visible = w > 0.12;
    if (w > 0.3) this.cue(3, 'paper');
    slip.position.set(0, REST.y + 0.1 + 0.42 * out, REST.z + 0.24 * out);
    slip.scale.setScalar(0.22 + 0.78 * out);
    slip.rotation.set(-0.06 - 0.8 * (1 - out), Math.sin(this.idle * 1.1) * 0.05, (1 - out) * 0.5 - 0.03);
    this.curl((1 - unroll) * 5 + 0.36);
    if (w > 1.25) this.done = true;
  }

  /** Bends the paper round, by this many radians from end to end. */
  private curl(bend: number): void {
    const at = this.slip.geometry.attributes.position as BufferAttribute, wide = 1.66, r = wide / bend;
    for (let i = 0; i < at.count; i++) {
      const s = ((i % 49) / 48 - 0.5) * wide;
      at.setX(i, Math.sin(s / r) * r);
      at.setZ(i, (1 - Math.cos(s / r)) * r * 0.9 - bend * 0.03);
    }
    at.needsUpdate = true;
    this.slip.geometry.computeVertexNormals();
  }

  /** Crumbs along the cut. */
  private scatter(dx: number, dy: number, strength: number): void {
    this.crumbs.visible = true;
    const any = (k: number) => (Math.random() - 0.5) * 2 * k;
    for (let i = 0; i < CRUMBS; i++) {
      const along = any(0.42), off = any(0.9);
      this.bits[i] = {
        p: new Vector3(dx * along, this.cookie.position.y + SEEN + dy * along, REST.z + any(0.15)),
        v: new Vector3(-dy * off + dx * (0.5 + Math.random()) * strength, dx * off + dy * (0.3 + Math.random()) * strength + 0.7 + Math.random() * 1.3, any(0.5) + 0.05),
        q: new Quaternion().random(), w: new Vector3(any(9), any(9), any(9)), s: 0.008 + Math.random() ** 2.5 * 0.034,
      };
    }
  }

  private fly(dt: number): void {
    this.bits.forEach((b, i) => {
      b.v.y -= 7 * dt;
      b.p.addScaledVector(b.v, dt);
      b.p.z = Math.min(-0.05, b.p.z);
      const low = ROOM.floor + b.s * 0.7;
      if (b.p.y < low) { b.p.y = low; b.v.y = Math.abs(b.v.y) > 0.4 ? -b.v.y * 0.3 : 0; b.v.x *= 0.6; b.v.z *= 0.6; b.w.multiplyScalar(0.5); }
      b.q.premultiply(Q.setFromAxisAngle(A.copy(b.w).normalize(), b.w.length() * dt));
      this.crumbs.setMatrixAt(i, M.compose(b.p, b.q, A.set(b.s, b.s * 0.55, b.s * 0.9)));
    });
    this.crumbs.instanceMatrix.needsUpdate = true;
  }
}
const Q = new Quaternion(), A = new Vector3(), M = new Matrix4();
