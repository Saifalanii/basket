import { Quaternion, Vector3 } from 'three';
import {
  BALL_R, BOARD, CHAMBER_R, GRAVITY, NECK, PHYSICS_DT, RIM, RIM_R, RIM_TUBE,
} from './dimensions.ts';
import { Net, type NetBall } from './net.ts';

export type Surface = 'shell' | 'rim' | 'board';

export interface Impact {
  surface: Surface;
  /** Closing speed along the contact normal. */
  speed: number;
  /** Unit normal pointing from the surface into the ball. */
  normal: Vector3;
  point: Vector3;
}

interface Material { restitution: number; friction: number }

const MATERIALS: Record<Surface, Material> = {
  shell: { restitution: 0.62, friction: 0.55 },
  rim: { restitution: 0.58, friction: 0.4 },
  board: { restitution: 0.62, friction: 0.45 },
};

const STEP = PHYSICS_DT;
const MAX_SPEED = 8.5;
/** Thin-walled sphere: I = 2/3 m r². */
const INERTIA = (2 / 3) * BALL_R * BALL_R;
/** Fraction of slip removed by a sticking contact = 1 / (1 + m r² / I). */
const STICK = 1 / 2.5;
/** Below this closing speed a contact is treated as resting, with no bounce. */
const REST_SPEED = 0.22;
const ROLL_DRAG = 2.4;
const AIR_DRAG = 0.05;
const SPIN_DRAG = 0.25;

/**
 * One rigid ball in a spherical chamber with a hoop. Impulse-based contacts with
 * Coulomb friction, integrated at a fixed 240 Hz. Everything the ball does comes
 * from gravity, the inertial force of the moving phone, and these contacts.
 */
export class World {
  readonly pos = new Vector3(0, -(CHAMBER_R - BALL_R), 0);
  readonly vel = new Vector3();
  /** Angular velocity, rad/s. */
  readonly spin = new Vector3();
  readonly rot = new Quaternion();
  readonly net = new Net();

  /** Acceleration field inside the chamber: gravity plus inertial force. */
  readonly field = new Vector3(0, -GRAVITY, 0);

  onImpact: ((impact: Impact) => void) | null = null;
  onStep: ((world: World, dt: number) => void) | null = null;

  /** Whether the ball touched the shell in the last step, and the rolling speed. */
  grounded = false;
  rollSpeed = 0;
  time = 0;

  /** Pre-step position, so rendering can interpolate between fixed steps. */
  readonly prevPos = new Vector3().copy(this.pos);
  readonly prevRot = new Quaternion();

  private accumulator = 0;
  private thrust: { target: Vector3; left: number } | null = null;

  private readonly n = new Vector3();
  private readonly t = new Vector3();
  private readonly arm = new Vector3();
  private readonly tmp = new Vector3();
  private readonly dq = new Quaternion();
  private readonly netBall: NetBall = { px: 0, py: 0, pz: 0, vx: 0, vy: 0, vz: 0 };

  /**
   * Push the ball towards a velocity over a few hundredths of a second, as the
   * wall of a flicked toy would. A force, not a teleport: contacts still apply.
   */
  launch(velocity: Vector3, duration = 0.06): void {
    this.thrust = { target: velocity.clone().clampLength(0, MAX_SPEED), left: duration };
  }

  get launching(): boolean { return this.thrust !== null; }

  /** Add momentum directly (shakes). */
  kick(dv: Vector3): void { this.vel.add(dv).clampLength(0, MAX_SPEED); }

  /** Advance by wall-clock time; returns the interpolation factor for rendering. */
  advance(seconds: number): number {
    this.accumulator += Math.min(seconds, 0.1);
    while (this.accumulator >= STEP) {
      this.step();
      this.accumulator -= STEP;
    }
    return this.accumulator / STEP;
  }

  step(): void {
    const { pos, vel, spin } = this;
    this.prevPos.copy(pos);
    this.prevRot.copy(this.rot);

    vel.addScaledVector(this.field, STEP);
    if (this.thrust) {
      const th = this.thrust;
      const share = Math.min(1, STEP / Math.max(th.left, STEP));
      this.tmp.copy(th.target).sub(vel).multiplyScalar(share);
      vel.add(this.tmp);
      th.left -= STEP;
      if (th.left <= 0) this.thrust = null;
    }
    vel.multiplyScalar(1 - AIR_DRAG * STEP).clampLength(0, MAX_SPEED);
    spin.multiplyScalar(1 - SPIN_DRAG * STEP);
    pos.addScaledVector(vel, STEP);

    this.grounded = false;
    // A few passes so a ball wedged between two surfaces resolves cleanly.
    for (let i = 0; i < 3; i++) {
      const a = this.hitBox(BOARD, 'board');
      const b = this.hitBox(NECK, 'rim');
      const c = this.hitRim();
      const d = this.hitShell();
      if (!(a || b || c || d)) break;
    }

    if (this.grounded) {
      const drag = 1 - ROLL_DRAG * STEP;
      vel.multiplyScalar(drag);
      spin.multiplyScalar(drag);
    }
    this.rollSpeed = this.grounded ? vel.length() : 0;

    const nb = this.netBall;
    nb.px = pos.x; nb.py = pos.y; nb.pz = pos.z;
    nb.vx = vel.x; nb.vy = vel.y; nb.vz = vel.z;
    this.net.step(this.field.x, this.field.y, this.field.z, nb);
    vel.set(nb.vx, nb.vy, nb.vz);

    const w = spin.length();
    if (w > 1e-5) {
      this.dq.setFromAxisAngle(this.tmp.copy(spin).divideScalar(w), w * STEP);
      this.rot.premultiply(this.dq).normalize();
    }
    this.time += STEP;
    this.onStep?.(this, STEP);
  }

  private hitShell(): boolean {
    const limit = CHAMBER_R - BALL_R;
    const d = this.pos.length();
    if (d <= limit) return false;
    this.n.copy(this.pos).multiplyScalar(-1 / d);
    this.resolve('shell', this.n, d - limit);
    this.grounded = true;
    return true;
  }

  private hitRim(): boolean {
    // Closest point on the rim's centre circle, then a sphere–tube test.
    const dx = this.pos.x - RIM.x;
    const dz = this.pos.z - RIM.z;
    const radial = Math.hypot(dx, dz);
    if (radial < 1e-6) return false;
    const cx = RIM.x + (dx / radial) * RIM_R;
    const cz = RIM.z + (dz / radial) * RIM_R;
    this.n.set(this.pos.x - cx, this.pos.y - RIM.y, this.pos.z - cz);
    const d = this.n.length();
    const pen = BALL_R + RIM_TUBE - d;
    if (pen <= 0 || d < 1e-6) return false;
    this.resolve('rim', this.n.divideScalar(d), pen);
    return true;
  }

  private hitBox(box: typeof BOARD, surface: Surface): boolean {
    const { center: c, half: h } = box;
    const qx = c.x + Math.max(-h.x, Math.min(h.x, this.pos.x - c.x));
    const qy = c.y + Math.max(-h.y, Math.min(h.y, this.pos.y - c.y));
    const qz = c.z + Math.max(-h.z, Math.min(h.z, this.pos.z - c.z));
    this.n.set(this.pos.x - qx, this.pos.y - qy, this.pos.z - qz);
    const d = this.n.length();
    if (d >= BALL_R || d < 1e-6) return false;
    this.resolve(surface, this.n.divideScalar(d), BALL_R - d);
    return true;
  }

  private resolve(surface: Surface, n: Vector3, penetration: number): void {
    const { vel, spin } = this;
    const mat = MATERIALS[surface];
    this.pos.addScaledVector(n, penetration);

    const vn = vel.dot(n);
    if (vn >= 0) return;
    const closing = -vn;
    const e = closing < REST_SPEED ? 0 : mat.restitution * Math.min(1, 0.55 + closing * 0.3);
    const jn = (1 + e) * closing;
    vel.addScaledVector(n, jn);

    // Slip velocity of the ball's skin at the contact point.
    this.arm.copy(n).multiplyScalar(-BALL_R);
    this.t.crossVectors(spin, this.arm).add(vel);
    this.t.addScaledVector(n, -this.t.dot(n));
    const slip = this.t.length();
    if (slip > 1e-6) {
      this.t.divideScalar(slip);
      const jt = -Math.min(mat.friction * jn, STICK * slip);
      vel.addScaledVector(this.t, jt);
      spin.addScaledVector(this.tmp.crossVectors(this.arm, this.t), jt / INERTIA);
    }

    if (closing >= REST_SPEED && this.onImpact) {
      this.onImpact({
        surface, speed: closing, normal: n.clone(),
        point: this.pos.clone().addScaledVector(n, -BALL_R),
      });
    }
  }
}
