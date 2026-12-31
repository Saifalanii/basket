import { CylinderGeometry, Group, Matrix3, Mesh, ShaderMaterial, SphereGeometry, TorusGeometry, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { fuse, matte, part, room, ROOM_LIGHT, type Toy } from './parts.ts';

export const COUNT = 5;
/** A ball, the length of its threads, where they are tied, and how far the rails are from the middle. */
const R = 0.165, LONG = 1.12, TOP = 0.78, RAIL = 0.4, WIDE = 1.02, FOOT = -0.86;
const GRAVITY = 13, STEP = 1 / 480;
/** What is left of the speed after a knock, and what the air takes (1/s). */
const SPRING = 0.992, AIR = 0.035;
const MOST = 0.95;

/**
 * Polished steel, or black lacquer. It mirrors the room, and the balls and the foot themselves: a ray is followed from
 * one to the next, twice.
 */
const polished = (share: { [k: string]: { value: unknown } }, lacquer = false) => new ShaderMaterial({
  uniforms: share, defines: lacquer ? { LACQUER: '' } : {},
  vertexShader: 'varying vec3 vN, vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: /* glsl */ `
varying vec3 vN, vP; uniform sampler2D uRoom; uniform vec3 uBall[${COUNT}]; uniform mat3 uTurn; ${ROOM_LIGHT}
/** Where a ray meets the balls, or the top of the foot. Returns how far, and the normal there; w is 1 for a ball, 2 for the foot. */
float meet(vec3 o, vec3 d, out vec4 n) {
  float near = 1e3; n = vec4(0.0);
  for (int i = 0; i < ${COUNT}; i++) {
    vec3 c = o - uBall[i]; float b = dot(c, d), h = b * b - dot(c, c) + ${(R * R).toFixed(5)};
    if (h > 0.0) { float t = -b - sqrt(h); if (t > 0.012 && t < near) { near = t; n = vec4((c + d * t) / ${R}, 1.0); } }
  }
  vec3 lo = o * uTurn, ld = d * uTurn; float t = (${(FOOT + 0.11).toFixed(3)} - lo.y) / ld.y;
  if (ld.y < -1e-3 && t > 0.012 && t < near) { vec3 q = lo + ld * t; if (abs(q.x) < ${(WIDE + 0.1).toFixed(2)} && abs(q.z) < ${(RAIL + 0.12).toFixed(2)}) { near = t; n = vec4(uTurn * vec3(0.0, 1.0, 0.0), 2.0); } }
  return near;
}
/** The room by day: its black beams are violet, as the wall behind the toy is. */
vec3 day(vec3 d, float soft) { vec3 c = roomed(uRoom, d, soft); return c * 1.25 + vec3(0.15, 0.06, 0.36) * (1.0 - min(1.0, 1.6 * c.g)); }
vec3 look(vec3 o, vec3 d, float soft) {
  vec3 take = vec3(1.0); vec4 n;
  for (int i = 0; i < 2; i++) {
    float t = meet(o, d, n);
    if (n.w < 0.5) return take * day(d, soft);
    float f = pow(1.0 - max(0.0, -dot(d, n.xyz)), 5.0);
    take *= n.w < 1.5 ? vec3(0.80, 0.81, 0.84) : vec3(0.05 + 0.6 * f);
    o += d * t; d = reflect(d, n.xyz); soft += 0.8;
  }
  return take * day(d, soft);
}
void main() {
  vec3 v = normalize(vP - cameraPosition), n = normalize(vN); float f = pow(1.0 - max(0.0, -dot(v, n)), 5.0);
  #ifdef LACQUER
  vec3 c = vec3(0.007, 0.006, 0.010) + look(vP, reflect(v, n), 1.5) * (0.035 + 0.75 * f);
  // The balls stand in their own shade.
  for (int i = 0; i < ${COUNT}; i++) { vec3 b = uBall[i] - vP; c *= 1.0 - 0.25 * ${(R * R).toFixed(5)} / dot(b, b) * max(0.0, dot(normalize(b), n)); }
  #else
  vec3 c = look(vP, reflect(v, n), 0.0) * mix(vec3(0.86, 0.87, 0.90), vec3(1.0), f);
  #endif
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`,
});

/** Five steel balls in a row: what goes in on one side comes out on the other. */
export class Cradle implements Toy {
  readonly group = new Group();
  /** How far each hangs aside (radians), and how fast that changes. */
  readonly angle = new Array<number>(COUNT).fill(0);
  readonly speed = new Array<number>(COUNT).fill(0);
  private readonly arms: Group[] = [];
  private held: number | null = null;
  private goal = 0;
  private grip = 0;
  private late = 0;
  private hit = 0;
  private readonly turned = new Matrix3();
  private readonly balls = Array.from({ length: COUNT }, () => new Vector3());
  private readonly share = { uRoom: { value: null as unknown }, uBall: { value: this.balls }, uTurn: { value: this.turned } };
  readonly loaded: Promise<void>;

  constructor() {
    const chrome = polished(this.share), still = new Group(), base = polished(this.share, true), thread = matte('#cfcbe0', 0.6);
    const t = 0.026, bend = 0.12;
    for (const z of [-RAIL, RAIL]) {
      const rod = (long: number, x: number, y: number, lie = false) => { const p = part(new CylinderGeometry(t, t, long, 14), chrome, x, y, z); if (lie) p.rotation.z = Math.PI / 2; still.add(p); };
      rod(2 * (WIDE - bend), 0, TOP, true);
      for (const s of [-1, 1]) {
        rod(TOP - bend - FOOT - 0.08, s * WIDE, (TOP - bend + FOOT + 0.08) / 2);
        const corner = part(new TorusGeometry(bend, t, 12, 14, Math.PI / 2), chrome, s * (WIDE - bend), TOP - bend, z);
        if (s < 0) corner.rotation.z = Math.PI / 2;
        still.add(corner);
      }
    }
    still.add(part(new RoundedBoxGeometry(2 * WIDE + 0.2, 0.11, 2 * RAIL + 0.24, 4, 0.022), base, 0, FOOT + 0.055, 0));
    this.group.add(fuse(still));
    const ball = new SphereGeometry(R, 56, 40), rest = LONG - R * 0.96, long = Math.hypot(rest, RAIL);
    for (let i = 0; i < COUNT; i++) {
      const arm = new Group();
      arm.position.set((i - (COUNT - 1) / 2) * 2 * R, TOP, 0);
      arm.add(part(ball, chrome, 0, -LONG, 0));
      const knob = part(new CylinderGeometry(0.02, 0.026, 0.05, 10), chrome, 0, -LONG + R + 0.012, 0);
      arm.add(knob);
      for (const s of [-1, 1]) {
        const line = new Mesh(new CylinderGeometry(0.0045, 0.0045, long, 5), thread);
        line.position.set(0, -rest / 2, (s * RAIL) / 2);
        line.rotation.x = s * Math.atan2(RAIL, rest);
        arm.add(line);
      }
      this.arms.push(arm);
      this.group.add(arm);
    }
    this.reset();
    this.loaded = typeof document === 'undefined' ? Promise.resolve() : room().then((t) => { this.share.uRoom.value = t; }, () => { /* dark, without a connection */ });
  }

  /** The first ball is let go once more. */
  reset(): void { this.angle.fill(0); this.speed.fill(0); this.angle[0] = -0.62; this.held = null; this.show(); }

  /** The hardest knock since this was last asked, 0 for none. */
  knock(): number { const h = this.hit; this.hit = 0; return h; }

  take(what: 'down' | 'move' | 'up', x: number, y: number): void {
    const across = this.across(x), at = (i: number) => this.arms[i].position.x + LONG * Math.sin(this.angle[i]);
    if (what === 'down') {
      let near = 0.34;
      this.held = null;
      for (let i = 0; i < COUNT; i++) { const d = Math.hypot(at(i) - across, TOP - LONG * Math.cos(this.angle[i]) - y); if (d < near) { near = d; this.held = i; this.grip = at(i) - across; this.goal = this.angle[i]; } }
    } else if (what === 'up') this.held = null;
    if (this.held !== null) this.goal = Math.asin(Math.max(-0.8, Math.min(0.8, (across + this.grip - this.arms[this.held].position.x) / LONG)));
  }
  /** From the room to along the row, as it stands a little turned. */
  private across(x: number): number { return x / Math.max(0.3, X.set(1, 0, 0).applyQuaternion(this.group.quaternion).x); }

  update(dt: number, down: Vector3): void {
    X.set(1, 0, 0).applyQuaternion(this.group.quaternion);
    const aside = Math.max(-2, Math.min(2, down.dot(X))) * GRAVITY, low = Math.max(-2.5, Math.min(2.5, down.y)) * GRAVITY;
    this.late = Math.min(0.1, this.late + dt);
    while (this.late >= STEP) { this.late -= STEP; this.step(aside, low); }
    this.show();
  }

  private step(aside: number, low: number): void {
    const { angle: a, speed: v, held } = this;
    for (let i = 0; i < COUNT; i++) {
      if (i === held) v[i] = Math.max(-7, Math.min(7, (this.goal - a[i]) * 22));
      else v[i] += (((aside * Math.cos(a[i]) + low * Math.sin(a[i])) / LONG) - AIR * v[i]) * STEP;
      a[i] += v[i] * STEP;
      if (Math.abs(a[i]) > MOST) { a[i] = Math.sign(a[i]) * MOST; if (v[i] * a[i] > 0) v[i] *= -0.3; }
    }
    // A knock runs through the row from ball to ball. Threads of one length: they touch when they hang at one angle.
    for (let round = 0; round < COUNT; round++) for (let k = 0; k < COUNT - 1; k++) {
      const i = round % 2 ? COUNT - 2 - k : k, j = i + 1, into = v[i] - v[j];
      if (a[i] < a[j] - 1e-5) continue;
      const over = a[i] - a[j];
      if (i === held) a[j] += over; else if (j === held) a[i] -= over; else { a[i] -= over / 2; a[j] += over / 2; }
      if (into <= 0) continue;
      this.hit = Math.max(this.hit, into * LONG > 0.06 ? into * LONG : 0);
      if (i === held) v[j] = v[i]; else if (j === held) v[i] = v[j];
      else { const mean = (v[i] + v[j]) / 2, half = (into / 2) * (into > 0.02 ? SPRING : 0); v[i] = mean - half; v[j] = mean + half; }
    }
  }

  private show(): void {
    this.arms.forEach((arm, i) => { arm.rotation.z = this.angle[i]; });
    // Where the balls are in the room, for what mirrors them.
    this.group.updateMatrixWorld(true); this.turned.setFromMatrix4(this.group.matrixWorld);
    this.arms.forEach((arm, i) => { this.balls[i].set(0, -LONG, 0).applyMatrix4(arm.matrixWorld); });
  }
}
const X = new Vector3();
