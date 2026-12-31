import {
  BackSide, Color, CylinderGeometry, DynamicDrawUsage, FrontSide, Group, InstancedBufferAttribute, InstancedMesh, LatheGeometry, Matrix4, Mesh, MeshStandardMaterial, Quaternion, ShaderMaterial, SphereGeometry, Vector2, Vector3,
} from 'three';
import { crystal, dice, LAMPS, part, picture, type Toy } from './parts.ts';

/** The bottle stands along y: a round body, a shoulder and a wide neck with a cork. */
const BODY = 0.53, NECK = 0.24, FLOOR = -1, SHOULDER = 0.4, THROAT = 0.72, TOP = 0.96, CURVE = 0.13, WALL = 0.045, SLAB = 0.11;
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function inside(y: number): number {
  if (y < FLOOR || y > TOP) return 0;
  const body = BODY + (NECK - BODY) * smooth(SHOULDER, THROAT, y), e = FLOOR + CURVE - y;
  return e > 0 ? body - CURVE + Math.sqrt(Math.max(0, CURVE * CURVE - e * e)) : body;
}
/** How far the glass is from a point inside, on a grid of distance from the axis and height. */
const CELL = 0.02, ACROSS = 34, HIGH = 106;
const room = (() => {
  const line: [number, number][] = [[0, FLOOR]];
  for (let i = 0; i <= 160; i++) { const y = FLOOR + 0.0005 + ((TOP - FLOOR - 0.001) * i) / 160; line.push([inside(y), y]); }
  line.push([0, TOP]);
  const grid = new Float32Array(ACROSS * HIGH);
  for (let j = 0; j < HIGH; j++) for (let i = 0; i < ACROSS; i++) {
    const x = i * CELL, y = FLOOR - 0.06 + j * CELL;
    let near = 9;
    for (let k = 1; k < line.length; k++) {
      const [ax, ay] = line[k - 1], [bx, by] = line[k], dx = bx - ax, dy = by - ay;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
      near = Math.min(near, Math.hypot(x - ax - dx * t, y - ay - dy * t));
    }
    grid[j * ACROSS + i] = x < inside(y) ? near : -near;
  }
  return (x: number, y: number) => {
    const u = Math.min(ACROSS - 1.001, x / CELL), v = Math.max(0, Math.min(HIGH - 1.001, (y - FLOOR + 0.06) / CELL)), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = j * ACROSS + i;
    return (grid[k] * (1 - a) + grid[k + 1] * a) * (1 - b) + (grid[k + ACROSS] * (1 - a) + grid[k + ACROSS + 1] * a) * b;
  };
})();

export const COUNT = 44;
const STEP = 1 / 300, PULL = 9, GRIP = [0.07, 0.2], TIMES = 3, LAZY = Math.exp(-4 * STEP);
/** Cat's eyes in their colours, two at a time, and how many are swirls all through. */
const COLOURS = [['#ff2f5e', '#ffd23e'], ['#1fb6ff', '#ffffff'], ['#19c37d', '#ffe34d'], ['#ff7a1c', '#ffffff'], ['#7a4bff', '#ff5dc8'], ['#ffffff', '#ff3d3d'], ['#00d1c7', '#2743ff'], ['#ffd23e', '#ff5a1f']];

/** Glass marbles in a corked bottle. Each one rolls, falls and knocks against the others by itself. */
export class Marbles implements Toy {
  readonly group = new Group();
  readonly pos: Vector3[] = [];
  readonly vel: Vector3[] = [];
  readonly size: number[] = [];
  private readonly roll: Vector3[] = [];
  private readonly turn: Quaternion[] = [];
  private readonly mesh: InstancedMesh;
  private readonly before = new Vector3();
  private rest = 0;
  private hit = 0;

  constructor() {
    const r = dice(17);
    for (let i = 0; i < COUNT; i++) {
      this.size.push(i < 3 ? 0.148 : 0.092 + r() * 0.016);
      const a = i * 2.4, d = 0.12 + 0.2 * r();
      this.pos.push(new Vector3(Math.cos(a) * d, FLOOR + 0.2 + i * 0.026, Math.sin(a) * d));
      this.vel.push(new Vector3()); this.roll.push(new Vector3());
      this.turn.push(new Quaternion(r() - 0.5, r() - 0.5, r() - 0.5, r() - 0.5).normalize());
    }
    const ball = new SphereGeometry(1, 30, 22), first = new Float32Array(COUNT * 3), second = new Float32Array(COUNT * 3), kind = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      const [a, b] = COLOURS[i % COLOURS.length];
      new Color(a).toArray(first, i * 3); new Color(b).toArray(second, i * 3);
      kind[i] = i === 1 ? 2 : i % 5 === 4 ? 1 : 0; // one of them is a basketball
    }
    ball.setAttribute('aOne', new InstancedBufferAttribute(first, 3));
    ball.setAttribute('aTwo', new InstancedBufferAttribute(second, 3));
    ball.setAttribute('aKind', new InstancedBufferAttribute(kind, 1));
    this.mesh = new InstancedMesh(ball, marble(), COUNT);
    this.mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    this.mesh.frustumCulled = false;

    const ys = Array.from({ length: 90 }, (_, i) => FLOOR + ((TOP - FLOOR) * i) / 89);
    // The wall has two faces, and the bottom is a slab.
    const bend = (r: number, y: number, k: number) => Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * (Math.PI / 2); return [r - k + k * Math.sin(a), y + k - k * Math.cos(a)]; });
    const lathe = (at: number[][]) => new LatheGeometry(at.map(([a, b]) => new Vector2(a, b)), 96);
    const outer = lathe([[0, FLOOR - SLAB], [0.2, FLOOR - SLAB], ...bend(BODY + WALL, FLOOR - SLAB, 0.1), ...ys.filter((y) => y > FLOOR + 0.04).map((y) => [inside(y) + WALL - (y < FLOOR + CURVE ? inside(y) - BODY : 0), y]),
      [NECK + WALL, 0.98], [NECK + 0.055, 0.99], [NECK + 0.07, 1.01], [NECK + 0.075, 1.035], [NECK + 0.075, 1.07], [NECK + 0.068, 1.092], [NECK + 0.05, 1.105], [NECK + 0.025, 1.11], [NECK + 0.008, 1.1], [NECK, 1.08]]);
    const inner = lathe([[0, FLOOR], ...ys.map((y) => [inside(y), y]), [NECK, 1.08]]);
    const bark = picture(256, 256, (c) => {
      c.fillStyle = '#c99a62'; c.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 900; i++) { c.fillStyle = r() > 0.5 ? 'rgba(92,54,22,.35)' : 'rgba(255,226,180,.3)'; c.beginPath(); c.ellipse(r() * 256, r() * 256, 1 + r() * 5, 1 + r() * 2, r() * 3, 0, 7); c.fill(); }
    });
    const cork = part(new CylinderGeometry(NECK + 0.02, NECK - 0.004, 0.26, 48), new MeshStandardMaterial({ map: bark, roughness: 1 }), 0, TOP + 0.13);
    const walls = [new Mesh(outer, crystal(BackSide, 0.5)), new Mesh(inner, crystal(BackSide, 0.35)), new Mesh(inner, crystal(FrontSide, 0.45)), new Mesh(outer, crystal())];
    walls.forEach((w, i) => { w.renderOrder = i < 2 ? 1 + i : 3 + i; });
    this.group.add(this.mesh, cork, ...walls);
    for (let i = 0; i < 700; i++) this.step(G.set(0, -PULL, 0), W.set(0, 0, 0), E.set(0, 0, 0));
    this.hit = 0;
    this.draw();
  }

  /** How hard the hardest knock was since this was last asked. */
  knock(): number { const k = this.hit; this.hit = 0; return k; }

  update(dt: number, down: Vector3, spin: Vector3, _shake: number): void {
    // Seen from the bottle, which may be turning: then they are thrown outwards and lag behind.
    Q.copy(this.group.quaternion).invert();
    const g = G.copy(down).multiplyScalar(PULL).applyQuaternion(Q), w = W.copy(spin).applyQuaternion(Q);
    const jerk = E.subVectors(w, this.before).divideScalar(dt).clampLength(0, 60);
    this.before.copy(w);
    this.rest = Math.min(0.05, this.rest + dt);
    while (this.rest >= STEP) { this.rest -= STEP; this.step(g, w, jerk); }
    this.draw();
  }

  private step(g: Vector3, w: Vector3, jerk: Vector3): void {
    const { pos, vel, roll, turn } = this, slow = Math.exp(-0.25 * STEP), stop = Math.exp(-0.9 * STEP);
    for (let i = 0; i < COUNT; i++) {
      const p = pos[i], v = vel[i];
      v.addScaledVector(g, STEP);
      v.addScaledVector(A.crossVectors(w, v), -2 * STEP).addScaledVector(B.crossVectors(w, A.crossVectors(w, p)), -STEP).addScaledVector(A.crossVectors(jerk, p), -STEP);
      v.multiplyScalar(slow).clampLength(0, 9);
      roll[i].multiplyScalar(stop);
      // Nearly still, it stays where it is.
      if (v.lengthSq() < 0.03) { v.multiplyScalar(LAZY); roll[i].multiplyScalar(LAZY); }
      p.addScaledVector(v, STEP);
      const s = roll[i].length();
      if (s > 0.01) turn[i].premultiply(T.setFromAxisAngle(A.copy(roll[i]).divideScalar(s), s * STEP)).normalize();
    }
    // Several times over, so that a pile can carry itself.
    for (let again = 0; again < TIMES; again++) this.meet();
  }

  private meet(): void {
    const { pos, size } = this;
    for (let i = 0; i < COUNT; i++) for (let j = i + 1; j < COUNT; j++) {
      const n = N.subVectors(pos[i], pos[j]), r = size[i] + size[j], d2 = n.lengthSq();
      if (d2 >= r * r || d2 === 0) continue;
      const d = Math.sqrt(d2), a = size[j] ** 3 / (size[i] ** 3 + size[j] ** 3);
      n.divideScalar(d);
      const deep = Math.max(0, r - d - 0.0006) * 0.4;
      pos[i].addScaledVector(n, deep * a); pos[j].addScaledVector(n, -deep * (1 - a));
      this.touch(i, j, n, a);
    }
    for (let i = 0; i < COUNT; i++) {
      const p = pos[i];
      for (let k = 0; k < 2; k++) { // it can lie against two walls at once
        const out = Math.hypot(p.x, p.z), at = room(out, p.y);
        if (at >= size[i]) break;
        const e = 0.012, dx = room(out + e, p.y) - room(Math.abs(out - e), p.y), dy = room(out, p.y + e) - room(out, p.y - e), l = Math.hypot(dx, dy) || 1;
        N.set(out > 1e-5 ? (p.x / out) * (dx / l) : 0, dy / l, out > 1e-5 ? (p.z / out) * (dx / l) : 0).normalize();
        p.addScaledVector(N, size[i] - at);
        this.touch(i, -1, N, 1);
      }
    }
  }

  /** Marble i touches marble j, or the glass. `share` is how much of the push i takes. */
  private touch(i: number, j: number, n: Vector3, share: number): void {
    const { vel, roll, size } = this;
    const v = A.copy(vel[i]).add(B.crossVectors(roll[i], n).multiplyScalar(-size[i]));
    if (j >= 0) v.sub(vel[j]).sub(B.crossVectors(roll[j], n).multiplyScalar(size[j]));
    const into = v.dot(n);
    if (into >= 0) return;
    if (-into > this.hit && -into > 0.25) this.hit = -into;
    const push = -into * (1 + (into < -0.35 ? 0.55 : 0));
    vel[i].addScaledVector(n, push * share);
    if (j >= 0) vel[j].addScaledVector(n, -push * (1 - share));
    // Friction makes it roll: a solid ball gives way 2/7 in speed and the rest in spin.
    v.addScaledVector(n, -into);
    const slip = v.length();
    if (slip < 1e-5) return;
    const f = Math.min(GRIP[j < 0 ? 1 : 0] * push, slip * (2 / 7)) / slip;
    vel[i].addScaledVector(v, -f * share);
    roll[i].addScaledVector(B.crossVectors(n, v), (2.5 * f * share) / size[i]);
    if (j >= 0) {
      vel[j].addScaledVector(v, f * (1 - share));
      roll[j].addScaledVector(B.crossVectors(n, v), (2.5 * f * (1 - share)) / size[j]);
    }
  }

  private draw(): void {
    for (let i = 0; i < COUNT; i++) this.mesh.setMatrixAt(i, M.compose(this.pos[i], this.turn[i], S.setScalar(this.size[i])));
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
const A = new Vector3(), B = new Vector3(), N = new Vector3(), G = new Vector3(), W = new Vector3(), E = new Vector3(), S = new Vector3(), Q = new Quaternion(), T = new Quaternion(), M = new Matrix4();

/** Glass with twisted vanes of colour in it: the light is bent where it enters, and then followed through. */
const marble = () => new ShaderMaterial({
  vertexShader: /* glsl */ `
attribute vec3 aOne, aTwo; attribute float aKind; varying vec3 vL, vD, vN, vV, vOne, vTwo; varying float vKind;
void main() {
  mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.0);
  vL = position; vV = w.xyz - cameraPosition; vD = transpose(mat3(m)) * vV; vN = mat3(m) * position;
  vOne = aOne; vTwo = aTwo; vKind = aKind;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,
  fragmentShader: /* glsl */ `
varying vec3 vL, vD, vN, vV, vOne, vTwo; varying float vKind; ${LAMPS}
void main() {
  vec3 l = normalize(vL), d = normalize(vD), n = normalize(vN), v = normalize(vV), sun = normalize(vec3(-2.4, 4.2, 3.6)), col;
  float lit = max(0.0, dot(n, sun)), sky = 0.5 + 0.5 * n.y;
  if (vKind > 1.5) {
    float seam = min(min(abs(l.x), abs(l.y)), abs(length(l.xz - vec2(sign(l.x) * 1.15, 0.0)) - 0.78));
    col = mix(vec3(0.06, 0.02, 0.05), vec3(1.0, 0.24, 0.02), smoothstep(0.03, 0.05, seam)) * (0.35 + 0.25 * sky + 0.6 * lit);
  } else if (vKind > 0.5) {
    float s = sin(atan(l.z, l.x) * 2.0 + l.y * 5.0 + sin(l.y * 7.0 + l.x * 3.0) * 0.8);
    col = mix(vOne, vTwo, smoothstep(-0.12, 0.12, s)) * (0.35 + 0.25 * sky + 0.6 * lit);
  } else {
    vec3 r = refract(d, l, 0.66); float far = 2.0 * abs(dot(r, l)), left = 1.0; vec3 sum = vec3(0.0);
    for (int i = 0; i < 14; i++) {
      vec3 p = l + r * far * (float(i) + 0.5) / 14.0;
      float a = p.y * 2.2, c = cos(a), s = sin(a); vec2 q = vec2(c * p.x - s * p.z, s * p.x + c * p.z);
      float o = length(q), turn = atan(q.y, q.x), vane = abs(sin(turn * 1.5)) * o * 0.66, reach = 0.72 * sqrt(max(0.0, 1.0 - p.y * p.y * 1.15));
      float k = smoothstep(0.075, 0.03, vane) * smoothstep(reach, reach - 0.1, o) * 0.8;
      vec3 paint = mix(vOne, vTwo, smoothstep(-0.2, 0.2, sin(turn * 1.5 + 0.8) * cos(turn * 0.5)));
      sum += left * k * paint * (0.7 + 0.5 * lit + 0.25 * p.y); left *= 1.0 - k;
    }
    // Clear glass gathers the light on the side away from the lamp.
    float glow = pow(max(0.0, dot(-n, sun) * 0.5 + 0.5), 3.0);
    vec3 clear = mix(vec3(0.10, 0.16, 0.42), vec3(0.62, 1.0, 1.05), 0.22 * sky + glow * 1.05);
    col = sum + left * clear;
  }
  float f = 0.04 + 0.96 * pow(1.0 - max(0.0, dot(n, -v)), 4.0);
  col = mix(col, vec3(0.72, 0.74, 0.95) * (0.35 + 0.65 * sky), f * 0.65);
  vec3 m = reflect(v, n);
  col += lamps(m) * 1.1 + vec3(1.0, 0.97, 0.9) * pow(max(0.0, dot(m, sun)), 160.0) * 0.7;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`,
});
