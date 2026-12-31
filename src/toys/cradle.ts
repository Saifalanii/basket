import { BoxGeometry, CylinderGeometry, Group, Mesh, ShaderMaterial, SphereGeometry, TorusGeometry, Vector3 } from 'three';
import { fuse, LAMPS, matte, part, type Toy } from './parts.ts';

export const COUNT = 5;
/** A ball, the length of its threads, where they are tied, and how far the rails are from the middle. */
const R = 0.165, LONG = 1.12, TOP = 0.78, RAIL = 0.4, WIDE = 1.02, FOOT = -0.86;
const GRAVITY = 13, STEP = 1 / 480;
/** What is left of the speed after a knock, and what the air takes (1/s). */
const SPRING = 0.992, AIR = 0.035;
const MOST = 0.95;

/** Polished steel, in the light of the room. */
const steel = () => new ShaderMaterial({
  vertexShader: 'varying vec3 vN, vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: /* glsl */ `
varying vec3 vN, vP; ${LAMPS}
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN), r = reflect(-v, n);
  // A light ceiling, a violet wall all round and the dark table, with a sharp edge between them.
  vec3 c = mix(vec3(0.42, 0.33, 0.66), vec3(0.80, 0.77, 0.95), smoothstep(-0.05, 0.75, r.y));
  c = mix(c, vec3(0.97, 0.96, 1.0), smoothstep(0.55, 0.95, r.y));
  c = mix(vec3(0.07, 0.055, 0.13) + 0.22 * smoothstep(-0.5, -1.0, r.y), c, smoothstep(-0.52, -0.40, r.y));
  c *= 0.82 + 0.25 * smoothstep(-0.6, 0.9, r.z);
  c += vec3(1.0, 0.98, 0.94) * lamps(r) * 1.7;
  c = mix(c, vec3(0.85, 0.82, 1.0), 0.45 * pow(1.0 - max(0.0, dot(n, v)), 4.0));
  gl_FragColor = vec4(c, 1.0);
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

  constructor() {
    const chrome = steel(), still = new Group(), base = matte('#17151f', 0.42), thread = matte('#cfcbe0', 0.6);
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
    still.add(part(new BoxGeometry(2 * WIDE + 0.2, 0.11, 2 * RAIL + 0.24), base, 0, FOOT + 0.055, 0));
    this.group.add(fuse(still));
    const ball = new SphereGeometry(R, 40, 28), rest = LONG - R * 0.96, long = Math.hypot(rest, RAIL);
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

  private show(): void { this.arms.forEach((arm, i) => { arm.rotation.z = this.angle[i]; }); }
}
const X = new Vector3();
