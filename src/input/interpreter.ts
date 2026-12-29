import { Euler, Quaternion, Vector3 } from 'three';
import { GRAVITY, NEUTRAL_LEAN } from '../physics/dimensions.ts';

const EARTH = 9.81;
/** World units of field per m/s² of real acceleration. */
const SCALE = GRAVITY / EARTH;
const RAD = Math.PI / 180;
/** Rough distance from the wrist to the middle of the phone, in metres. */
const WRIST = 0.13;
/** Fastest turning (rad/s) and change of turning (rad/s²) believed; more is a glitch. */
const MAX_TURN = 20;
const MAX_TWIST = 300;
/** A lean beyond this (radians) is meant. */
const MAX_HOLD = 0.21;
/** Turning slower than this (rad/s) is a hand at rest. */
const CALM = 0.7;
/** A lift that goes this much sideways for its height is a shake, not a shot. */
const MAX_SLANT = 0.7;
/**
 * How much more than its share of gravity a slide of the phone moves the ball. The ball should
 * all but stay where it is while the phone moves under it; the bare forces hardly show, because
 * the game runs at the pace of a full-size ball.
 */
const SLIDE = 3;
/** Turning this many times more sideways than away from you is a twist, not a throw. */
const SIDEWAYS = 4;
/** Below this rate (degrees/s) a throw is so weak that it has to be a clean one. */
const WEAK = 200;
/** Above this rate a throw counts even if it stops short of where the wind-up began. */
const SNAP = 250;
const WEAK_SIDEWAYS = 1.3;
/** Share of a forward or back lean that acts on a shot in the air. */
const SHOT_LEAN = 0.4;
/** The most of it, so a flick from a phone lying flat still flies like one from an upright phone. */
const MAX_SHOT_LEAN = GRAVITY * 0.25;
/** With gravity pulling down the screen less than this, the phone is lying back. */
const UPRIGHT = GRAVITY * 0.8;
/** After a shot the phone takes hold of the ball again over this long (s), so nothing jumps. */
const HANDOVER = 0.1;

/** Where gravity points, in toy space, when the phone is held in its neutral pose. */
export const NEUTRAL_DOWN = new Vector3(0, -Math.cos(NEUTRAL_LEAN), Math.sin(NEUTRAL_LEAN));

/** Default upward speed (m/s) of a comfortable wrist flick. */
export const DEFAULT_FLICK = 0.85;

export interface InterpreterEvents {
  flick: (strength: number, side: number, rawSpeed: number, rawSlant: number) => void;
  /** One jerk of a shake. `first` marks the start of a new shake. */
  shake: (direction: Vector3, energy: number, first: boolean) => void;
}

/** Gravity in the W3C device frame (x right, y top of phone, z out of screen). */
export function gravityFromOrientation(beta: number, gamma: number, out: Vector3): Vector3 {
  const b = beta * RAD;
  const g = gamma * RAD;
  return out.set(Math.cos(b) * Math.sin(g), -Math.sin(b), -Math.cos(b) * Math.cos(g));
}

/**
 * Turns raw sensor samples into a force field for the chamber plus two discrete
 * gestures. No DOM here, so it can be tested with synthetic samples.
 *
 * - Orientation (sensor-fused, steady) gives gravity.
 * - Linear acceleration gives the inertial force of the moving toy.
 * - A throw tips the top of the phone away, towards the hoop. It counts when the
 *   wrist is at its fastest, and the hand coming back never counts.
 * - A lift is also a flick: the moment an upward stroke starts to brake: exactly when a real
 *   ball would leave the floor. Its strength is the stroke's speed.
 * - A shake is several hard reversals in quick succession. From then on every jerk
 *   throws the ball, and nothing counts as a flick until the hand is calm.
 */
export class MotionInterpreter {
  tiltGain = 1;
  /** Player's nominal flick speed in m/s, divided by the sensitivity setting. */
  nominalFlick = DEFAULT_FLICK;
  sensitivity = 1;
  /** Whether shots in the air teach it how the player naturally holds the phone. */
  learnsHold = true;
  /** The player's usual sideways slant, taken off every stroke. */
  usualSlant = 0;

  /** Unit gravity in the device frame. */
  readonly gravity = new Vector3(0, -Math.SQRT1_2, -Math.SQRT1_2);
  /** Slowly filtered toy-space field: the player's aim, ignoring the flick's own wobble. */
  readonly aim = new Vector3().copy(NEUTRAL_DOWN).multiplyScalar(GRAVITY);
  /** Toy-space inertial field. */
  readonly inertial = new Vector3();
  /** How fast the phone turns (rad/s) and how fast that changes, about the screen's own axes. */
  readonly turn = new Vector3();
  readonly twist = new Vector3();
  /** How much of the turning the ball may feel now, 0 to 1. */
  turning = 0;
  private readonly pose = new Quaternion();
  private readonly lastPose = new Quaternion();
  private poseAge = -1;
  private posed = false;

  /** Gravity averaged over the last moments, so levelling ignores a shaky hand. */
  private readonly steady = new Vector3().copy(this.gravity);
  private settled = false;
  private readonly toToy = new Quaternion();
  private flightUntil = -1;
  /** Shots since the phone was last levelled. */
  private held = 0;
  /** How far the phone has the ball again after a shot, 0 to 1. */
  private grip = 1;
  private readonly fast = new Vector3().copy(NEUTRAL_DOWN).multiplyScalar(GRAVITY);
  private hasOrientation = false;
  private hasMotion = false;
  /** +1 when the browser reports true acceleration, -1 for iOS's inverted sign. 0 = not yet known. */
  private sign = 0;
  private signVotes = 0;

  private vUp = 0;
  private vSide = 0;
  /** How far the phone has risen lately. Negative while a dip is being undone. */
  private rise = 0;
  /** Upward speed that forgets slowly, for working out the rise. */
  private vRise = 0;
  /** How deep the last dip went. */
  private dip = 0;
  /** Pitch in degrees now, at rest, and its rate; tipping the top away is negative. */
  private pitch = 45;
  private restPitch = 45;
  private pitchRate = 0;
  private fastest = 0;
  /** Sideways speed at the heart of the throw, before braking eats it. */
  private throwSide = 0;
  private hasPitch = false;
  /** Until when the hand may still be coming back from a throw. */
  private returnUntil = -1;
  private quietUntil = 0;
  private holdUntil = 0;
  private lastPeak = new Vector3();
  private lastPeakAt = -1;
  private reversals: number[] = [];
  private shakeUntil = -1;
  private shot = false;
  private loose = false;
  private stillSince = 0;
  private wasShaking = false;

  private readonly a = new Vector3();
  private readonly q = new Quaternion();
  private readonly euler = new Euler();
  private readonly tmp = new Vector3();
  private readonly axis = new Vector3();
  private events: InterpreterEvents;

  constructor(events: InterpreterEvents) {
    this.events = events;
    this.calibrate();
  }

  /** Make the current pose neutral: however you hold the phone now is "level". */
  calibrate(): void {
    this.toToy.setFromUnitVectors(this.tmp.copy(this.steady).normalize(), NEUTRAL_DOWN);
    this.fast.copy(NEUTRAL_DOWN).multiplyScalar(GRAVITY);
    this.aim.copy(this.fast);
    this.vUp = this.vSide = this.vRise = this.rise = 0;
    this.restPitch = this.pitch;
    this.held = 0;
    this.fastest = 0;
    this.returnUntil = -1;
  }

  orientation(beta: number, gamma: number, alpha = 0): void {
    gravityFromOrientation(beta, gamma, this.gravity);
    this.pose.setFromEuler(this.euler.set(beta * RAD, gamma * RAD, alpha * RAD, 'ZXY'));
    this.posed = true;
    this.hasOrientation = true;
    if (!this.settled) { this.steady.copy(this.gravity); this.settled = true; }
  }

  /** One devicemotion sample. `t` is in seconds; vectors are in m/s². */
  motion(
    t: number, dt: number, acc: { x: number; y: number; z: number } | null,
    withGravity: { x: number; y: number; z: number } | null, turnRate: number, inverted: boolean,
  ): void {
    if (!this.hasOrientation && withGravity) {
      // No orientation events: fall back to a low-passed accelerometer.
      const s = inverted ? 1 : -1;
      this.tmp.set(withGravity.x, withGravity.y, withGravity.z).multiplyScalar(s / EARTH);
      this.gravity.lerp(this.tmp, this.hasMotion ? 0.12 : 1).normalize();
    }
    if (!this.settled) { this.steady.copy(this.gravity); this.settled = true; }
    this.steady.lerp(this.gravity, 1 - Math.exp(-dt / 0.09));
    this.hasMotion = true;
    if (!acc) return;

    // iOS reports acceleration with the opposite sign to the specification.
    // Decide from the data: the gravity left after subtraction shows which it is.
    if (withGravity && this.hasOrientation && Math.abs(this.signVotes) < 12) {
      this.tmp.set(withGravity.x - acc.x, withGravity.y - acc.y, withGravity.z - acc.z);
      const agree = this.tmp.dot(this.gravity);
      if (Math.abs(agree) > 5) this.signVotes += agree > 0 ? -1 : 1;
      this.sign = Math.sign(this.signVotes);
    }
    const sign = this.sign || (inverted ? -1 : 1);
    this.a.set(acc.x, acc.y, acc.z).multiplyScalar(sign);
    const mag = this.a.length();

    this.detectShake(t, mag);
    // Speed is worked out by adding up small readings, so errors pile up. A hand at rest,
    // or one that has just finished shaking, is a chance to start again from zero.
    if (mag > 0.6) this.stillSince = t;
    const shaking = t < this.shakeUntil;
    if ((this.wasShaking && !shaking) || t - this.stillSince > 0.4) this.vUp = this.vSide = this.vRise = this.rise = this.dip = 0;
    if (this.wasShaking && !shaking) { this.reversals.length = 0; this.lastPeakAt = -1; }
    this.wasShaking = shaking;
    this.trackPitch(dt);
    this.trackTurn(dt);
    this.detectThrow(t);
    this.detectFlick(t, dt, mag, turnRate);
    if (this.learnsHold && t < this.flightUntil && t > this.quietUntil - 0.2) this.learnHold(dt);

    // A shot's own movement, and a shake (which throws the ball itself), are not counted here.
    this.shot = t < this.quietUntil || this.fastest > 0;
    this.loose = !this.shot && !shaking;
    // The chamber accelerates by a, so its contents feel -a.
    if (this.shot || mag < 0.5) this.inertial.set(0, 0, 0);
    else {
      this.inertial.copy(this.a).applyQuaternion(this.toToy)
        .multiplyScalar(-SCALE * 0.8 * this.sensitivity);
      this.inertial.x *= SLIDE;
      this.inertial.z *= SLIDE;
      this.inertial.clampLength(0, 60);
    }
  }

  /** Turning, from how the pose changed since the last reading. */
  private trackTurn(dt: number): void {
    if (this.poseAge >= 0) this.poseAge += dt;
    if (!this.posed) return;
    this.posed = false;
    const since = this.poseAge;
    this.q.copy(this.lastPose).invert().multiply(this.pose);
    this.lastPose.copy(this.pose);
    this.poseAge = 0;
    if (since <= 0 || since > 0.1) { this.turn.set(0, 0, 0); this.twist.set(0, 0, 0); return; }
    const s = (this.q.w < 0 ? -2 : 2) / since;
    this.tmp.set(this.q.x, this.q.y, this.q.z).multiplyScalar(s);
    if (this.tmp.length() > MAX_TURN * 1.5) return; // the compass jumped, not the phone
    this.axis.copy(this.turn);
    this.turn.lerp(this.tmp, 1 - Math.exp(-since / 0.02)).clampLength(0, MAX_TURN);
    this.axis.subVectors(this.turn, this.axis).divideScalar(since);
    this.twist.lerp(this.axis, 1 - Math.exp(-since / 0.02)).clampLength(0, MAX_TWIST);
  }

  private trackPitch(dt: number): void {
    const { y, z } = this.gravity;
    if (y * y + z * z < 0.2) { this.pitchRate = 0; return; } // on its side: pitch means nothing
    const now = Math.atan2(-y, -z) / RAD;
    if (!this.hasPitch) { this.pitch = this.restPitch = now; this.hasPitch = true; }
    const turned = ((now - this.pitch + 540) % 360) - 180;
    this.pitch = now;
    // No wrist turns this far between two readings: the phone was picked up or readings paused.
    if (Math.abs(turned) > 40) { this.restPitch = now; this.pitchRate = 0; return; }
    this.pitchRate += (turned / Math.max(dt, 0.004) - this.pitchRate) * (1 - Math.exp(-dt / 0.02));
    if (Math.abs(this.pitchRate) < 60) this.restPitch += this.tipped() * (1 - Math.exp(-dt / 0.35));
  }

  /** Degrees from the resting pitch; negative when the top is tipped away. */
  private tipped(): number { return ((this.pitch - this.restPitch + 540) % 360) - 180; }

  private detectThrow(t: number): void {
    const away = -this.pitchRate;
    const tipped = this.tipped();
    // Twisting the phone sideways also changes its pitch, but it is not a throw. A throw with
    // a crooked wrist is, so only turning that is mostly sideways is left out.
    const limit = Math.max(this.fastest, away) < WEAK ? WEAK_SIDEWAYS : SIDEWAYS;
    const twisting = Math.hypot(this.turn.y, this.turn.z) > limit * Math.abs(this.turn.x);
    if (t < this.returnUntil) {
      // The hand is coming back: nothing it does is a shot.
      if (tipped < -8) this.quietUntil = Math.max(this.quietUntil, t + 0.15);
      else if (t >= this.quietUntil) this.returnUntil = -1;
    }
    const snapped = Math.max(this.fastest, away) > SNAP;
    if (t < this.quietUntil || t < this.shakeUntil || away < 80 || (tipped > -3 && !snapped) || twisting) { this.fastest = 0; return; }
    if (this.fastest === 0 || Math.abs(this.vSide) > Math.abs(this.throwSide)) this.throwSide = this.vSide;
    this.fastest = Math.max(this.fastest, away);
    this.holdUntil = t + 0.12; // freeze the aim while the wrist is moving
    if (this.fastest < 135 / this.sensitivity || (tipped > -8 && !snapped) || away > this.fastest * 0.88) return;
    if (this.recentReversals(t, 0.5) >= 2) return;
    const speed = this.fastest * RAD * WRIST;
    this.returnUntil = t + 1.4;
    this.fire(t, speed, this.throwSide / Math.max(0.3, speed));
  }

  /**
   * While a shot is in the air the phone cannot steer it, so a calm hand is just resting. Any
   * sideways lean it has then is how the player holds the phone after a flick, which is
   * what the ball will feel when it comes down. The first shot sets it; later ones average.
   */
  private learnHold(dt: number): void {
    this.tmp.copy(this.gravity).applyQuaternion(this.toToy);
    const lean = Math.atan2(this.tmp.x, Math.hypot(this.tmp.y, this.tmp.z));
    if (this.turn.length() > CALM || Math.abs(lean) > MAX_HOLD) return; // moving, or leaning on purpose
    this.toToy.premultiply(this.q.setFromAxisAngle(this.axis.set(0, 0, 1), -lean * (1 - Math.exp(-dt / (this.held > 1 ? 1.5 : 0.2)))));
  }

  private fire(t: number, speed: number, slant: number): void {
    const lean = slant - this.usualSlant;
    const aimed = Math.abs(lean) < 0.18 ? 0 : (lean - Math.sign(lean) * 0.18) * 0.7;
    this.quietUntil = t + 0.42;
    this.holdUntil = t + 0.4;
    this.flightUntil = t + 1.2;
    this.held++;
    this.grip = 0;
    this.vUp = this.vSide = this.vRise = this.rise = this.fastest = 0;
    this.events.flick(
      (speed * this.sensitivity) / this.nominalFlick, Math.max(-0.8, Math.min(0.8, aimed)), speed, slant,
    );
  }

  private detectFlick(t: number, dt: number, mag: number, turnRate: number): void {
    const aUp = -this.a.dot(this.gravity);
    const side = this.tmp.copy(this.a).applyQuaternion(this.toToy).x;
    const leak = Math.exp(-dt / 0.3);
    this.vUp = this.vUp * leak + (Math.abs(aUp) > 0.4 ? aUp * dt : 0);
    this.vSide = this.vSide * leak + (Math.abs(side) > 0.4 ? side * dt : 0);

    const quiet = t < this.quietUntil;
    this.vRise = quiet ? 0 : (this.vRise + aUp * dt) * Math.exp(-dt / 2);
    this.rise = quiet ? 0 : (this.rise + this.vRise * dt) * Math.exp(-dt / 1.2);
    this.dip = quiet ? 0 : Math.max(-this.rise, this.dip * Math.exp(-dt / 1.2));

    if (this.vUp > 0.12) this.holdUntil = t + 0.12; // freeze the aim while a stroke is under way
    if (t < this.quietUntil || t < this.shakeUntil) return;

    // A wrist flick turns the phone as well as lifting it; credit the rotation.
    const speed = this.vUp + Math.min(0.25, Math.max(0, turnRate - 60) * 0.0006);
    const needed = 0.3 / this.sensitivity;
    // Coming back up from a dip is not a lift, so the phone has to rise past where it was.
    if (this.vUp > needed && this.rise > Math.max(0.006, this.dip * 0.6) && aUp < -0.6 && mag > 1
      && Math.abs(this.vSide) < MAX_SLANT * Math.max(0.3, this.vUp) && this.recentReversals(t, 0.5) < 2) {
      this.fire(t, speed, this.vSide / Math.max(0.3, this.vUp));
    }
  }

  private recentReversals(t: number, window: number): number {
    let n = 0;
    for (const r of this.reversals) if (t - r < window) n++;
    return n;
  }

  private detectShake(t: number, mag: number): void {
    if (mag < 9 / this.sensitivity) return;
    let turned = false;
    let hardest = mag;
    if (this.lastPeakAt > 0 && t - this.lastPeakAt < 0.35) {
      const last = this.lastPeak.length();
      if (this.a.dot(this.lastPeak) / (mag * last) < -0.4) {
        this.reversals.push(t);
        turned = true;
        hardest = Math.max(mag, last); // the stroke that just ended tells how hard
        this.lastPeak.copy(this.a);
      } else if (mag > last) this.lastPeak.copy(this.a);
    } else this.lastPeak.copy(this.a);
    this.lastPeakAt = t;
    this.reversals = this.reversals.filter((r) => t - r < 0.9);
    if (!turned) return;

    const already = t < this.shakeUntil;
    if (!already && this.reversals.length < 3) return;
    this.shakeUntil = t + 0.35;
    // Anything the first jerk was taken for is over: the ball is loose now.
    this.quietUntil = this.holdUntil = 0;
    this.flightUntil = this.returnUntil = -1;
    this.grip = 1;
    this.vUp = this.vSide = this.vRise = this.rise = this.dip = this.fastest = 0;
    const dir = this.tmp.copy(this.a).applyQuaternion(this.toToy).multiplyScalar(-1).normalize().clone();
    this.events.shake(dir, Math.min(1, (hardest * this.sensitivity) / 32), !already);
  }

  /** How the phone's axes are turned to make the player's hold "level". */
  get levelled(): number[] { return this.toToy.toArray(); }

  /** Readings have stopped: forget the movement, keep the tilt. */
  still(): void { for (const v of [this.inertial, this.turn, this.twist]) v.set(0, 0, 0); }

  /** The ball has struck something, so its flight is over and the phone moves it again. */
  touched(): void { this.flightUntil = -1; }

  /** Force field for this frame, in toy space. */
  sample(t: number, dt: number, out: Vector3): Vector3 {
    this.tmp.copy(this.gravity).applyQuaternion(this.toToy);
    if (this.tiltGain !== 1) {
      const angle = NEUTRAL_DOWN.angleTo(this.tmp);
      if (angle > 1e-4 && angle < 3) {
        this.axis.crossVectors(NEUTRAL_DOWN, this.tmp).normalize();
        this.q.setFromAxisAngle(this.axis, Math.min(Math.PI, angle * this.tiltGain));
        this.tmp.copy(NEUTRAL_DOWN).applyQuaternion(this.q);
      }
    }
    this.tmp.multiplyScalar(GRAVITY);
    this.fast.lerp(this.tmp, 1 - Math.exp(-dt / 0.035));
    const holding = t < this.holdUntil;
    // A ball in the air is a projectile: gravity as it was at the release, nothing else.
    // Where the hand goes afterwards cannot drag it into a wall.
    const flying = t < this.flightUntil;
    this.turning = this.loose && !flying ? this.grip : 0;
    if (!holding && !flying) {
      // Rolling feels the full tilt. A shot feels less of a forward or back lean, because
      // the full amount would bend its arc into the rim or the glass.
      const z = Math.max(-MAX_SHOT_LEAN, Math.min(MAX_SHOT_LEAN, this.fast.z * SHOT_LEAN));
      this.tmp.set(this.fast.x, Math.min(this.fast.y, -UPRIGHT), z).setLength(GRAVITY);
      this.aim.lerp(this.tmp, 1 - Math.exp(-dt / 0.12));
    }
    if (flying || (holding && this.grip < 1)) return out.copy(this.aim);
    // Lying back, the ball rests on the glass, and freezing the aim would drop it off.
    const frozen = holding ? Math.max(0, Math.min(1, (-this.fast.y - UPRIGHT / 2) / (UPRIGHT / 2))) : 0;
    out.lerpVectors(this.fast, this.aim, frozen).add(this.inertial);
    if (this.grip >= 1) return out;
    this.grip = Math.min(1, this.grip + dt / HANDOVER);
    return out.lerpVectors(this.aim, out, this.grip);
  }
}
