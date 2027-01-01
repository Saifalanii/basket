import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, Group, LatheGeometry, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, Points, Quaternion, ShaderMaterial, SphereGeometry, Vector2, Vector3, type Texture } from 'three';
import { dice, glass, part, room, ROOM_LIGHT, shapes, type Toy } from './parts.ts';
import { Sparks } from './sparks.ts';

/** What the file holds, in this order. */
const PARTS = ['gold', 'velvet', 'gems', 'pearls', 'base'] as const;
/** Red, blue and green stones and clear ones. */
const STONES = ['#ff0a2e', '#0b3cff', '#00b04a', '#e6f2ff'];
/** So many corners in the file make up one cut stone. */
const CUT = 54 * 3;
/** What each part is painted with, by the number its corners carry. */
const PAINT: Partial<Record<(typeof PARTS)[number], string[]>> = {
  gold: ['#ffc53d', '#ffa02c', '#f2b43c'], velvet: ['#1f1b26', '#b00a20'], pearls: ['#fff6ea'], base: ['#131217'],
};

/** A king's crown on a black velvet cushion, under a glass dome. Shaken, its jewels sparkle. Modelled in Blender. */
export class Crown implements Toy {
  readonly group = new Group();
  readonly up = new Vector3(0, 1, 0);
  readonly loaded: Promise<void>;
  /** How much it has been stirred, 0 to 1. */
  energy = 0;
  private lit = false;
  private said = 0;
  private due = 0;
  private readonly random = dice(61);
  private readonly look = { uTime: { value: 0 }, uOn: { value: 0 }, uHigh: { value: 1 } };
  private readonly dust = new Sparks(130, true);
  private readonly stones: Vector3[] = [];

  constructor() {
    // The dome: straight sides and a round top with a knob.
    const line = [new Vector2(0.985, -0.855)];
    for (let i = 0; i <= 20; i++) { const a = (i / 20) * (Math.PI / 2); line.push(new Vector2(Math.max(0.0001, 0.985 * Math.cos(a)), 0.68 * Math.sin(a))); }
    const dome = new LatheGeometry(line, 72), back = new Mesh(dome, glass('#dfe9ff', 1, 0.35)), front = new Mesh(dome, glass('#eef4ff', 0, 0.9));
    back.renderOrder = 1; front.renderOrder = 5;
    this.group.add(back, front, this.dust.points);
    this.loaded = typeof document === 'undefined' ? Promise.resolve() : this.load().catch(() => { /* the empty dome, without a connection */ });
  }

  private async load(): Promise<void> {
    const [around, all] = await Promise.all([room(), shapes('crown', PARTS.length)]);
    const look = {
      gold: new MeshStandardMaterial({ vertexColors: true, metalness: 1, roughness: 0.17, envMap: around, envMapIntensity: 4.2 }),
      velvet: new MeshPhysicalMaterial({ vertexColors: true, roughness: 0.95, sheen: 1, sheenRoughness: 0.42, sheenColor: new Color('#6f6480') }),
      pearls: new MeshStandardMaterial({ vertexColors: true, roughness: 0.22, envMap: around, envMapIntensity: 1.1 }),
      base: new MeshStandardMaterial({ vertexColors: true, roughness: 0.2, envMap: around, envMapIntensity: 1.6 }),
    };
    // The knob to lift the dome by.
    const gold = new MeshStandardMaterial({ color: PAINT.gold![0], metalness: 1, roughness: 0.17, envMap: around, envMapIntensity: 4.2 });
    this.group.add(part(new LatheGeometry([[0.0001, 0.672], [0.075, 0.670], [0.082, 0.682], [0.070, 0.694], [0.026, 0.704], [0.022, 0.722], [0.042, 0.738], [0.058, 0.764], [0.060, 0.786], [0.048, 0.814], [0.024, 0.834], [0.0001, 0.840]].map(([x, y]) => new Vector2(x, y)), 32), gold));
    this.group.add(orb(gold.clone()));
    PARTS.forEach((p, i) => {
      const g = all[i].geometry, uv = g.attributes.uv as BufferAttribute;
      if (p === 'gems') { this.stones.push(...centres(g)); this.group.add(part(g, this.cut(around)), this.glints()); return; }
      const colour = new Float32Array(uv.count * 3), paints = PAINT[p]!.map((c) => new Color(c));
      // Where little light gets to, it is darker.
      for (let k = 0; k < uv.count; k++) { const c = paints[Math.round(uv.getY(k) * 8)] ?? paints[0], d = uv.getX(k); colour.set([c.r * d, c.g * d, c.b * d], k * 3); }
      g.setAttribute('color', new BufferAttribute(colour, 3));
      this.group.add(part(g, look[p]));
    });
  }

  /** A cut stone: the room mirrored in each face, and seen again in its depth, in the colour of the stone. */
  private cut(around: Texture): ShaderMaterial {
    return new ShaderMaterial({
      uniforms: { ...this.look, uRoom: { value: around }, uStone: { value: STONES.map((c) => new Color(c)) } },
      vertexShader: 'varying vec3 vN, vP; varying vec2 vU; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; vU = uv; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: /* glsl */ `
varying vec3 vN, vP; varying vec2 vU; uniform sampler2D uRoom; uniform vec3 uStone[4]; uniform float uTime, uOn; ${ROOM_LIGHT}
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN), stone = uStone[int(vU.y * 8.0 + 0.5)];
  float f = 0.06 + 0.94 * pow(1.0 - max(0.0, dot(n, v)), 5.0), clear = step(0.7, stone.r * stone.g);
  // Light goes in, is thrown back by the faces underneath and comes out again somewhere else.
  vec3 a = reflect(refract(-v, n, 0.56), normalize(n + vec3(0.55, 0.30, 0.0))), b = reflect(refract(-v, n, 0.56), normalize(n + vec3(-0.30, -0.45, 0.35)));
  float deep = dot(roomed(uRoom, a, 2.5) + roomed(uRoom, b, 2.5), vec3(0.30));
  float fire = pow(0.5 + 0.5 * sin(dot(n, vec3(17.0, 23.0, 13.0)) + uTime * 6.0), 6.0) * uOn;
  vec3 c = stone * (0.16 + 1.15 * deep + 1.6 * fire) + roomed(uRoom, reflect(-v, n), 1.0) * f * 1.5 + clear * vec3(0.10, 0.11, 0.13) + vec3(0.25) * fire;
  gl_FragColor = vec4(c * (0.45 + 0.55 * vU.x), 1.0);
  #include <colorspace_fragment>
}`,
    });
  }

  /** A star on every stone that has just caught the light: as it turns, or all over when it was shaken. */
  private glints(): Points {
    const r = this.random, g = new BufferGeometry(), many = this.stones.length, at = new Float32Array(many * 3), who = new Float32Array(many * 2);
    this.stones.forEach((p, i) => { const k = 1 + 0.035 / Math.max(0.2, Math.hypot(p.x, p.z)); at.set([p.x * k, p.y + 0.01, p.z * k], i * 3); who.set([r(), r()], i * 2); });
    g.setAttribute('position', new BufferAttribute(at, 3)); g.setAttribute('aWho', new BufferAttribute(who, 2));
    const m = new Points(g, new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: this.look,
      vertexShader: `attribute vec2 aWho; uniform float uTime, uOn, uHigh; varying float vK;
        void main() { vec3 w = mat3(modelMatrix) * position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p;
          float turned = pow(max(0.0, sin(atan(w.x, w.z) * 7.0 + aWho.x * 6.28 + w.y * 3.0)), 24.0);
          float t = uTime * (1.3 + 1.5 * aWho.y) + aWho.x * 31.0, n = fract(sin(floor(t) * 12.9 + aWho.x * 78.2) * 43758.5), flash = sin(3.14159 * min(1.0, fract(t) * 1.8)) * step(1.0 - 0.8 * uOn, n);
          vK = max(turned * 0.55, flash * min(1.0, uOn * 2.5)); gl_PointSize = (0.10 + 0.22 * aWho.y * flash) * uHigh * projectionMatrix[1][1] * 0.5 / -p.z * step(0.02, vK); }`,
      fragmentShader: `varying float vK; void main() { vec2 q = abs(gl_PointCoord * 2.0 - 1.0); float d = length(q), ray = pow(max(0.0, 1.0 - q.x) * max(0.0, 1.0 - q.y * 16.0) + max(0.0, 1.0 - q.y) * max(0.0, 1.0 - q.x * 16.0), 1.6);
        gl_FragColor = vec4(vec3(1.0, 0.97, 0.9) * (ray * 0.9 + pow(max(0.0, 1.0 - d), 4.0) * 0.9) * vK, 1.0); }`,
    }));
    m.frustumCulled = false; m.renderOrder = 4;
    const size = new Vector3();
    m.onBeforeRender = (renderer) => { renderer.getDrawingBufferSize(size as never); this.look.uHigh.value = size.y; };
    return m;
  }

  update(dt: number, down: Vector3, _spin: Vector3, shake: number): void {
    const { look } = this;
    this.energy = shake > 0.1 ? Math.min(1, this.energy + Math.min(1, shake * 2) * dt * 0.7) : Math.max(0, this.energy - dt * 0.11);
    if (!this.lit && this.energy > 0.55) { this.lit = true; this.said++; for (let i = 0; i < 70; i++) this.fleck(1.3); }
    if (this.lit && this.energy < 0.12) this.lit = false;
    const goal = this.lit ? 1 : Math.min(0.4, this.energy * 0.7);
    look.uOn.value += (goal - look.uOn.value) * (1 - Math.exp(-dt * (goal > look.uOn.value ? 4 : 1.3)));
    if (look.uOn.value < 0.004) look.uOn.value = 0;
    look.uTime.value += dt;
    if (this.lit) for (this.due += dt * 15; this.due > 1; this.due--) this.fleck(0.6);
    this.dust.update(dt, P.copy(down).applyQuaternion(Q.copy(this.group.quaternion).invert()), (x, y, z) => y < -0.84 || (x * x + z * z) / 0.92 + (y > 0 ? (y / 0.66) ** 2 : 0) > 1);
  }
  /** A fleck of light leaves a stone. It stays under the glass. */
  private fleck(k: number): void {
    const r = this.random, from = this.stones[Math.floor(r() * this.stones.length)];
    if (!from) return;
    const o = 0.22 + 0.45 * r();
    V.set(from.x, 0, from.z).normalize().multiplyScalar(o * k); V.y = (0.15 + 0.55 * r()) * k;
    this.dust.add(P.copy(from).multiplyScalar(1.02), V, 0.03 + 0.045 * r(), 0.9 + 1.1 * r(), C.set(r() < 0.75 ? '#ffd050' : '#fff3cf'), 0.35, 1.4);
  }
  /** How much it sparkles, for the bells. */
  get sparkle(): number { return this.look.uOn.value; }
  /** Whether all its jewels have just lit up. */
  shimmer(): boolean { if (!this.said) return false; this.said--; return true; }
}

/** Cuts the seams of a basketball into the gold of a ball. */
export function seams(gold: MeshStandardMaterial): void {
  gold.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBall;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBall = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vBall;').replace('#include <color_fragment>', `#include <color_fragment>
      vec3 q = normalize(vBall); float seam = min(min(abs(q.x), abs(q.y)), abs(abs(q.z) - sqrt(0.36 + 0.16 * q.x * q.x)));
      diffuseColor.rgb *= 1.0 - 0.90 * (1.0 - smoothstep(0.032, 0.032 + 1.5 * fwidth(seam) + 0.008, seam));`);
  };
}
/** On top, where a king has an orb: a golden basketball. */
function orb(gold: MeshStandardMaterial): Mesh {
  gold.color.set('#ffb52e');
  seams(gold);
  const ball = part(new SphereGeometry(0.118, 48, 32), gold, 0, 0.383);
  ball.rotation.set(0.35, 0.5, 0.15);
  return ball;
}

/** The middle of every stone. */
function centres(g: BufferGeometry): Vector3[] {
  const at = g.attributes.position as BufferAttribute, index = g.index!, all: Vector3[] = [];
  for (let i = 0; i + CUT <= index.count; i += CUT) {
    const c = new Vector3();
    for (let k = 0; k < CUT; k++) c.add(P.fromBufferAttribute(at, index.getX(i + k)));
    all.push(c.multiplyScalar(1 / CUT));
  }
  return all;
}
const P = new Vector3(), V = new Vector3(), Q = new Quaternion(), C = new Color();
