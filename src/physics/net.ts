import { BALL_R, GRAVITY, NET_COLS, NET_LENGTH, NET_ROWS, PHYSICS_DT, RIM, RIM_R, RIM_TUBE, USUAL_RIM_R } from './dimensions.ts';

const COUNT = NET_ROWS * NET_COLS;
const TAU = Math.PI * 2;
/** Coupling mass of one knot relative to the ball. */
const KNOT_MASS = 0.0026;
const CORD = 0.017;
/** The net is narrower than the ball, so it closes round it and rubs off its sideways speed and spin in about this long (s). */
const GRASP = 0.03;
/** How far over it hangs when the phone is tilted: this share of what a loose net would. */
const LOOSE = 0.95;
/**
 * What it is made of. `swing` is how fast it swings (rad/s) and `calm` how soon that dies out, 1 being at once.
 * `fall` is what draws a knot down that has been thrown up (1/s2), `keep` the speed that a knot keeps from one
 * step to the next, and `toss` the same on its way up.
 */
interface Weave { swing: number; calm: number; fall: number; keep: number; toss: number }
const CORDS: Weave = { swing: 9, calm: 0.32, fall: 300, keep: 0.985, toss: 0.975 };
const CHAIN: Weave = { swing: 6.8, calm: 0.13, fall: 520, keep: 0.980, toss: 0.93 };

export interface NetBall {
  px: number; py: number; pz: number;
  vx: number; vy: number; vz: number;
}

/**
 * A diamond-weave cord net: Verlet particles, distance constraints, and a weak
 * shape memory so it springs back. The ball pushes the knots; the knots push back.
 * All of it is measured from the middle of the hoop, which may be sliding.
 */
export class Net {
  readonly pos = new Float32Array(COUNT * 3);
  readonly prev = new Float32Array(COUNT * 3);
  readonly rest = new Float32Array(COUNT * 3);
  /** Pairs of particle indices. */
  readonly links: Uint16Array;
  private readonly lengths: Float32Array;
  /** Steel chain instead of cords: heavier, so it hardly flies up, and swings for longer. */
  chain = false;
  /** Where the hem hangs, sideways and back, from straight below the hoop. */
  readonly sway = { x: 0, z: 0 };
  private readonly swaying = { x: 0, z: 0 };
  /** Knots touched by the ball in the latest step. */
  touching = 0;
  /** Share of the ball's spin rubbed off in the latest step. */
  grasp = 0;
  /** Smoothed measure of how far the net is from rest, for audio and lighting. */
  energy = 0;

  constructor() {
    const links: number[] = [];
    for (let j = 0; j < NET_ROWS - 1; j++) {
      for (let i = 0; i < NET_COLS; i++) {
        const other = j % 2 === 0 ? (i + NET_COLS - 1) % NET_COLS : (i + 1) % NET_COLS;
        links.push(j * NET_COLS + i, (j + 1) * NET_COLS + i);
        links.push(j * NET_COLS + i, (j + 1) * NET_COLS + other);
      }
    }
    this.links = new Uint16Array(links);
    this.lengths = new Float32Array(links.length / 2);
    this.hang();
  }

  /** Hang the net from the ring as it is now. */
  hang(): void {
    for (let j = 0; j < NET_ROWS; j++) {
      const t = j / (NET_ROWS - 1);
      const radius = (RIM_R - RIM_TUBE) * (1 - t) + (0.15 * RIM_R) / USUAL_RIM_R * t - 0.03 * Math.sin(Math.PI * t);
      for (let i = 0; i < NET_COLS; i++) {
        const a = ((i + (j % 2) * 0.5) / NET_COLS) * TAU;
        const k = (j * NET_COLS + i) * 3;
        this.rest[k] = Math.cos(a) * radius;
        this.rest[k + 1] = RIM.y - RIM_TUBE * 0.6 - t * NET_LENGTH;
        this.rest[k + 2] = RIM.z + Math.sin(a) * radius;
      }
    }
    this.sway.x = this.sway.z = this.swaying.x = this.swaying.z = 0;
    this.pos.set(this.rest);
    this.prev.set(this.rest);
    const { links } = this;
    for (let l = 0; l < this.lengths.length; l++) {
      const a = links[l * 2] * 3;
      const b = links[l * 2 + 1] * 3;
      this.lengths[l] = Math.hypot(
        this.rest[a] - this.rest[b], this.rest[a + 1] - this.rest[b + 1], this.rest[a + 2] - this.rest[b + 2],
      );
    }
  }

  step(gx: number, gy: number, gz: number, ball: NetBall): void {
    const { pos, prev, rest } = this;
    const dt2 = PHYSICS_DT * PHYSICS_DT;
    let deviation = 0;
    const w = this.chain ? CHAIN : CORDS;
    const lift = (gy + GRAVITY) * 0.55; // the rest shape already hangs straight down
    this.swingTo(gx, gy, gz, w);
    const { sway } = this;

    for (let j = 1; j < NET_ROWS; j++) {
      const t = j / (NET_ROWS - 1), sx = sway.x * t, sz = sway.z * t;
      for (let i = 0; i < NET_COLS; i++) {
        const k = (j * NET_COLS + i) * 3, x = pos[k], y = pos[k + 1], z = pos[k + 2];
        const ox = rest[k] + sx - x, oy = rest[k + 1] - y, oz = rest[k + 2] + sz - z;
        deviation += Math.abs(ox) + Math.abs(oy) + Math.abs(oz);
        const vy = y - prev[k + 1];
        pos[k] = x + (x - prev[k]) * w.keep + ox * 130 * dt2;
        pos[k + 1] = y + vy * (vy > 0 ? w.toss : w.keep) + (oy * (oy < 0 ? w.fall : 130) + lift) * dt2;
        pos[k + 2] = z + (z - prev[k + 2]) * w.keep + oz * 130 * dt2;
        prev[k] = x; prev[k + 1] = y; prev[k + 2] = z;
      }
    }
    this.energy = deviation / COUNT;

    for (let iter = 0; iter < 3; iter++) {
      for (let l = 0; l < this.lengths.length; l++) {
        const a = this.links[l * 2] * 3;
        const b = this.links[l * 2 + 1] * 3;
        const dx = pos[b] - pos[a];
        const dy = pos[b + 1] - pos[a + 1];
        const dz = pos[b + 2] - pos[a + 2];
        const d = Math.hypot(dx, dy, dz) || 1e-6;
        // Cord resists stretch firmly and compression only slightly.
        const stiff = d > this.lengths[l] ? 0.8 : 0.12;
        const f = ((d - this.lengths[l]) / d) * stiff;
        const fixedA = a < NET_COLS * 3;
        const wa = fixedA ? 0 : 0.5;
        const wb = fixedA ? 1 : 0.5;
        pos[a] += dx * f * wa; pos[a + 1] += dy * f * wa; pos[a + 2] += dz * f * wa;
        pos[b] -= dx * f * wb; pos[b + 1] -= dy * f * wb; pos[b + 2] -= dz * f * wb;
      }
    }

    this.collide(ball);
  }

  /** The net as a whole swings like a pendulum, towards where it would hang now. */
  private swingTo(gx: number, gy: number, gz: number, w: Weave): void {
    const { sway, swaying } = this, far = (LOOSE * NET_LENGTH) / Math.hypot(gx, gz, Math.max(9, -gy));
    for (const [c, g] of [['x', gx], ['z', gz]] as const) {
      swaying[c] += ((g * far - sway[c]) * w.swing * w.swing - 2 * w.calm * w.swing * swaying[c]) * PHYSICS_DT;
      sway[c] += swaying[c] * PHYSICS_DT;
    }
  }

  private collide(ball: NetBall): void {
    const { pos } = this;
    const reach = BALL_R + CORD;
    this.touching = this.grasp = 0;
    const ex = ball.px;
    const ey = ball.py - (RIM.y - NET_LENGTH / 2);
    const ez = ball.pz - RIM.z;
    if (ex * ex + ey * ey + ez * ez > 1.1 * 1.1) return;

    let rx = 0, ry = 0, rz = 0;
    for (let k = NET_COLS * 3; k < COUNT * 3; k += 3) {
      const dx = pos[k] - ball.px;
      const dy = pos[k + 1] - ball.py;
      const dz = pos[k + 2] - ball.pz;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 >= reach * reach) continue;
      const d = Math.sqrt(d2) || 1e-6;
      const push = (reach - d) / d;
      pos[k] += dx * push; pos[k + 1] += dy * push; pos[k + 2] += dz * push;
      rx -= dx * push; ry -= dy * push; rz -= dz * push;
      this.touching++;
    }
    if (!this.touching) return;

    // Reaction. The net may only slow the ball or steer it, never fling it.
    const m = KNOT_MASS / PHYSICS_DT;
    let ix = rx * m, iy = ry * m, iz = rz * m;
    const mag = Math.hypot(ix, iy, iz);
    const speed = Math.hypot(ball.vx, ball.vy, ball.vz);
    const limit = Math.min(0.16, speed * 0.05);
    if (mag > limit) { const s = limit / mag; ix *= s; iy *= s; iz *= s; }
    if (ball.vy < 0 && ball.vy > -1.2) iy = Math.min(iy, 0);
    // Cords swing aside: they slow sideways movement, but do not throw the ball across.
    const across = ball.vx * ball.vx + ball.vz * ball.vz;
    const along = ix * ball.vx + iz * ball.vz;
    const inside = ball.py < RIM.y && ex * ex + ez * ez < RIM_R * RIM_R;
    this.grasp = inside ? (Math.min(1, this.touching / 4) * PHYSICS_DT) / GRASP : 0;
    const slow = Math.max(-1, (across > 1e-8 ? Math.min(0, along / across) : 0) - this.grasp);
    ball.vx += ball.vx * slow; ball.vy += iy; ball.vz += ball.vz * slow;
  }
}
