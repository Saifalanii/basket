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
/**
 * How much more than its share of gravity a slide of the phone moves the ball. The ball should
 * all but stay where it is while the phone moves under it; the bare forces hardly show, because
 * the game runs at the pace of a full-size ball.
 */
const SLIDE = 3;
/** Turning this many times more sideways than away from you is a twist, not a throw. */
const SIDEWAYS = 4;
/**
 * What makes a throw: the top of the phone snaps away this fast (degrees/s), with this much of
 * a jolt (m/s²). In recorded play, moving the phone about reached 271, or had a jolt below 4.1;
 * real flicks began at 338 with 6.8.
 */
const SNAP = 300;
const JOLT = 5;
/** A toss of a coin: the phone snaps any way at all this fast (degrees/s) with the same jolt, or is jerked this hard (m/s²). */
const TOSS = 240;
const JERK = 9;
/** From this rate on it may be a throw, and the ball no longer feels the hand. */
const MAYBE = 150;
/** Share of a lean that acts on a shot in the air. */
const SHOT_LEAN = 0.4;
/**
 * The most of it. Players lean the phone back to wind up; flying under that lean, a shot would
 * have to go so deep to get there that it hits the front of the ring on its way up. And a
 * wrist that twists a little with the flick would bend the shot sideways in mid-air.
 */
const MAX_SHOT_LEAN = GRAVITY * 0.03;
/** With gravity pulling down the screen less than this, the phone is lying back. */
const UPRIGHT = GRAVITY * 0.8;
/**
 * A sideways lean below the first (degrees) is a hand that thinks it is level, and does nothing;
 * from the second on it counts in full. In recorded play the wrist rests 2 to 5 degrees to one
 * side after most flicks, without the player knowing.
 */
const LEVEL = 3;
const LEANING = 10;
/** Levelling by itself, the game believes true level sideways unless the phone is held more askew than this. */
const ASKEW = 7;
/**
 * The way the phone is held has changed for good when it is this much (degrees) from what counts as
 * level, and has kept within `CALM` degrees for `REST` seconds. It is then level within `EASE` seconds.
 */
const MOVED = 25;
const REST = 1.5;
const CALM = 4;
const EASE = 0.6;
/**
 * Reading a throw from the turning sensor. It gives a smooth hill, so the shot can go at the first reading past the
 * top. It reads a little higher than turning worked out from the pose; this makes the two agree.
 */
const TOP = 0.985;
const AGREES = 0.95;
/** How long after the top the jolt of the wrist braking still counts (s). */
const BRAKES = 0.08;
/**
 * Straight throws of one player differ this much in how far the wrist twists for how far it tips, so less than that
 * steers nothing. Beyond it, steering grows by `STEER` up to `MOST_STEER`. `CURL` turns twist into spin (rad/s).
 */
const WOBBLE = 0.2;
const STEER = 0.35;
const MOST_STEER = 0.2;
const CURL = 12;
const MOST_CURL = 6;
/** After a shot the phone takes hold of the ball again over this long (s), so nothing jumps. */
const HANDOVER = 0.1;

/** Where gravity points, in toy space, when the phone is held in its neutral pose. */
export const NEUTRAL_DOWN = new Vector3(0, -Math.cos(NEUTRAL_LEAN), Math.sin(NEUTRAL_LEAN));

/** Default upward speed (m/s) of a comfortable wrist flick. */
export const DEFAULT_FLICK = 0.85;

export interface InterpreterEvents {
  flick: (strength: number, side: number, rawSpeed: number, rawSlant: number, curl: number) => void;
  /** A quick move of the wrist or arm in any direction, as one tosses a coin. Every throw is one as well. */
  toss?: (strength: number) => void;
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
 * - A throw snaps the top of the phone away, towards the hoop. It counts when the wrist is
 *   at its fastest, and the hand coming back never counts. Raising, sliding or tilting the
 *   phone is never a throw: it only moves the ball.
 * - A shake is several hard reversals in quick succession. From then on every jerk
 *   throws the ball, and nothing counts as a flick until the hand is calm.
 */
export class MotionInterpreter {
  tiltGain = 1;
  /** Player's nominal flick speed in m/s, divided by the sensitivity setting. */
  nominalFlick = DEFAULT_FLICK;
  sensitivity = 1;
  /** The player's usual sideways slant, taken off every stroke. */
  usualSlant = 0;
  /** Read throws from the turning sensor, where the phone hands it over, instead of from the pose. */
  direct = false;
  /** What the turning sensor says (rad/s, about the phone's axes), and how far it has turned in the throw under way. */
  private readonly rate = new Vector3();
  private sensed = false;
  private readonly stroke = new Vector3();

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
  /** Where `toToy` is going, and how it got there. */
  private readonly level = new Quaternion();
  private readonly oldLevel = new Quaternion();
  private easing = 1;
  /** The pose that the phone has kept since `restSince`. */
  private readonly rest = new Vector3();
  private restSince = -1;
  private flightUntil = -1;
  /** How far the phone has the ball again after a shot, 0 to 1. */
  private grip = 1;
  private readonly fast = new Vector3().copy(NEUTRAL_DOWN).multiplyScalar(GRAVITY);
  private hasOrientation = false;
  private hasMotion = false;
  /** +1 when the browser reports true acceleration, -1 for iOS's inverted sign. 0 = not yet known. */
  private sign = 0;
  private signVotes = 0;

  private vSide = 0;
  /** The hardest jolt of the last moments, m/s². */
  private jolt = 0;
  /** Pitch in degrees now, at rest, and its rate; tipping the top away is negative. */
  private pitch = 45;
  private restPitch = 45;
  private pitchRate = 0;
  private fastest = 0;
  private fastestAt = -1;
  /** The hardest moment of a toss under way, and until when the last one is not over. */
  private tossing = 0;
  private tossedUntil = -1;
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

  /**
   * Make the current pose neutral: however you hold the phone now is "level". When the game does
   * it by itself, a hand a little off to one side is not taken for level.
   */
  calibrate(byItself = false): void {
    this.easing = 1;
    this.restSince = -1;
    this.toToy.copy(this.levelFor(byItself));
    this.level.copy(this.toToy);
    this.fast.copy(NEUTRAL_DOWN).multiplyScalar(GRAVITY);
    this.aim.copy(this.fast);
    this.vSide = 0;
    this.restPitch = this.pitch;
    this.fastest = 0;
    this.returnUntil = -1;
  }

  private levelFor(byItself: boolean): Quaternion {
    this.tmp.copy(this.steady).normalize();
    if (byItself && Math.abs(this.tmp.x) < Math.sin(ASKEW * RAD)) this.tmp.setX(0).normalize();
    return this.q.setFromUnitVectors(this.tmp, NEUTRAL_DOWN);
  }

  /** Called every frame: levels by itself, smoothly, once the phone rests in a very different position. True when that begins. */
  relevel(t: number, busy: boolean): boolean {
    this.tmp.copy(this.steady).normalize();
    if (this.restSince < 0 || t < this.restSince || this.tmp.angleTo(this.rest) > CALM * RAD || t < this.shakeUntil) { this.rest.copy(this.tmp); this.restSince = t; return false; }
    if (busy || this.easing < 1 || t - this.restSince < REST || t < this.flightUntil || t < this.quietUntil) return false;
    if (this.tmp.applyQuaternion(this.level).angleTo(NEUTRAL_DOWN) < MOVED * RAD) return false;
    this.oldLevel.copy(this.toToy);
    this.level.copy(this.levelFor(true));
    this.easing = 0;
    return true;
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
    withGravity: { x: number; y: number; z: number } | null, inverted: boolean,
    rate: { x: number; y: number; z: number } | null = null,
  ): void {
    this.sensed = this.direct && !!rate;
    if (rate) this.rate.set(rate.x, rate.y, rate.z);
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
    if ((this.wasShaking && !shaking) || t - this.stillSince > 0.4) this.vSide = 0;
    if (this.wasShaking && !shaking) { this.reversals.length = 0; this.lastPeakAt = -1; }
    this.wasShaking = shaking;
    this.trackPitch(dt);
    this.trackTurn(dt);
    this.trackPush(dt, mag);
    this.detectThrow(t, dt);
    this.detectToss(t, mag);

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

  private detectThrow(t: number, dt: number): void {
    const turn = this.sensed ? this.rate : this.turn;
    const away = this.sensed ? (-this.rate.x / RAD) * AGREES : -this.pitchRate;
    const tipped = this.tipped();
    // Twisting the phone sideways also changes its pitch, but it is not a throw. A throw with
    // a crooked wrist is, so only turning that is mostly sideways is left out.
    const twisting = Math.hypot(turn.y, turn.z) > SIDEWAYS * Math.abs(turn.x);
    if (t < this.returnUntil) {
      // The hand is coming back: nothing it does is a shot.
      if (tipped < -8) this.quietUntil = Math.max(this.quietUntil, t + 0.15);
      else if (t >= this.quietUntil) this.returnUntil = -1;
    }
    // In a soft throw the jolt comes as the wrist brakes, just after the top.
    const braking = this.sensed && this.fastest >= SNAP / this.sensitivity && t - this.fastestAt < BRAKES;
    if (t < this.quietUntil || t < this.shakeUntil || ((away < MAYBE || twisting) && !braking)) { this.fastest = 0; return; }
    if (this.fastest === 0 || Math.abs(this.vSide) > Math.abs(this.throwSide)) this.throwSide = this.vSide;
    if (this.fastest === 0) this.stroke.set(0, 0, 0);
    if (!braking || away >= this.fastest) this.stroke.addScaledVector(turn, dt);
    if (away >= this.fastest) this.fastestAt = t;
    this.fastest = Math.max(this.fastest, away);
    this.holdUntil = t + 0.12; // freeze the aim while the wrist is moving
    if (this.fastest < SNAP / this.sensitivity || this.jolt < JOLT || away > this.fastest * (this.sensed ? TOP : 0.88)) return;
    if (this.recentReversals(t, 0.5) >= 2) return;
    const speed = this.fastest * RAD * WRIST;
    this.returnUntil = t + 1.4;
    // The way the top of the phone goes: sideways for each bit away.
    if (this.sensed) this.fire(t, speed, this.stroke.z / this.stroke.x, this.stroke.y / -this.stroke.x);
    else this.fire(t, speed, this.throwSide / Math.max(0.3, speed));
  }

  /** How hard is told from the peak, so it counts just after it. */
  private detectToss(t: number, mag: number): void {
    if (t < this.tossedUntil) return;
    const snap = this.jolt < JOLT ? 0 : this.turn.length() / RAD / TOSS, now = Math.max(snap, mag / JERK) * this.sensitivity;
    if (now >= 1 && now >= this.tossing) { this.tossing = now; return; }
    if (this.tossing === 0) return;
    const strength = Math.min(1.6, 0.7 + 0.25 * this.tossing);
    this.tossing = 0;
    this.tossedUntil = t + 0.6;
    this.events.toss?.(strength);
  }

  private fire(t: number, speed: number, slant: number, twist = 0): void {
    const lean = slant - this.usualSlant;
    const beyond = (v: number, free: number) => (Math.abs(v) < free ? 0 : v - Math.sign(v) * free);
    const aimed = this.sensed ? Math.max(-MOST_STEER, Math.min(MOST_STEER, beyond(lean, WOBBLE) * STEER)) : beyond(lean, 0.18) * 0.7;
    const curl = Math.max(-MOST_CURL, Math.min(MOST_CURL, beyond(twist, WOBBLE) * CURL));
    this.quietUntil = t + 0.42;
    this.holdUntil = t + 0.4;
    this.flightUntil = t + 1.2;
    this.grip = 0;
    this.vSide = this.fastest = 0;
    this.events.flick(
      (speed * this.sensitivity) / this.nominalFlick, Math.max(-0.8, Math.min(0.8, aimed)), speed, slant, curl,
    );
  }

  /** Sideways speed and the strength of the push, both forgotten quickly. */
  private trackPush(dt: number, mag: number): void {
    const side = this.tmp.copy(this.a).applyQuaternion(this.toToy).x;
    this.vSide = this.vSide * Math.exp(-dt / 0.3) + (Math.abs(side) > 0.4 ? side * dt : 0);
    this.jolt = Math.max(mag, this.jolt * Math.exp(-dt / 0.15));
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
    this.vSide = this.fastest = 0;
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
    if (this.easing < 1) {
      this.easing = Math.min(1, this.easing + dt / EASE);
      this.toToy.slerpQuaternions(this.oldLevel, this.level, this.easing * this.easing * (3 - 2 * this.easing));
    }
    this.tmp.copy(this.gravity).applyQuaternion(this.toToy);
    if (this.tiltGain !== 1) {
      const angle = NEUTRAL_DOWN.angleTo(this.tmp);
      if (angle > 1e-4 && angle < 3) {
        this.axis.crossVectors(NEUTRAL_DOWN, this.tmp).normalize();
        this.q.setFromAxisAngle(this.axis, Math.min(Math.PI, angle * this.tiltGain));
        this.tmp.copy(NEUTRAL_DOWN).applyQuaternion(this.q);
      }
    }
    const { x, y, z } = this.tmp, off = Math.abs(x);
    if (off < Math.sin(LEANING * RAD)) {
      const k = Math.max(0, (Math.asin(off) / RAD - LEVEL) / (LEANING - LEVEL));
      const kept = x * k * k * (3 - 2 * k), rest = Math.hypot(y, z);
      const grow = Math.sqrt(1 - kept * kept) / rest;
      this.tmp.set(kept, y * grow, z * grow);
    }
    this.tmp.multiplyScalar(GRAVITY);
    this.fast.lerp(this.tmp, 1 - Math.exp(-dt / 0.035));
    const holding = t < this.holdUntil;
    // A ball in the air is a projectile: gravity as it was at the release, nothing else.
    // Where the hand goes afterwards cannot drag it into a wall.
    const flying = t < this.flightUntil;
    this.turning = this.loose && !flying ? this.grip : 0;
    if (!holding && !flying) {
      // Rolling feels the full tilt. A shot feels hardly any of it, because the full
      // amount would bend its arc into the rim or the glass.
      const part = (lean: number) => Math.max(-MAX_SHOT_LEAN, Math.min(MAX_SHOT_LEAN, lean * SHOT_LEAN));
      this.tmp.set(part(this.fast.x), Math.min(this.fast.y, -UPRIGHT), part(this.fast.z)).setLength(GRAVITY);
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
