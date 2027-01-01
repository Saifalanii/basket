import { Quaternion, Vector3 } from 'three';
import {
  BALL_R, PANE, BOARD, BOARD_OUTLINE, CASE, FRONT_Z, GRAVITY, HOLE, LID, lidCurve, METRES, NECK, PHYSICS_DT, RIM, RIM_R, RIM_TUBE, ROOM, sideAt, TURN_SCALE, waterAt,
} from './dimensions.ts';
import { Net, type NetBall } from './net.ts';

/** 'shell' is any wall, the ceiling or the floor. */
export type Surface = 'shell' | 'rim' | 'board' | 'ice';

export interface Impact {
  surface: Surface;
  /** Closing speed along the contact normal. */
  speed: number;
  /** Unit normal pointing from the surface into the ball. */
  normal: Vector3;
  point: Vector3;
}

interface Material { restitution: number; friction: number }

/**
 * Restitution: FIBA wants a ball dropped from 1800 mm to rebound to 1035-1085 mm, so it
 * keeps 0.758-0.776 of its speed. Shot simulations use 0.75 for the board. Friction on
 * the rim (0.5) and board (0.6) was measured by Okubo and Hubbard. The rim
 * itself is steel, so the ball's own bounce is used and the hoop's give is worked out below.
 */
const MATERIALS: Record<Surface, Material> = {
  shell: { restitution: 0.767, friction: 0.55 },
  rim: { restitution: 0.767, friction: 0.5 },
  board: { restitution: 0.75, friction: 0.6 },
  ice: { restitution: 0.5, friction: 0.05 },
};

const STEP = PHYSICS_DT;
/** As far as the board can go to each side and still clear the walls. */
export const MAX_REACH = 0.33;
const MAX_SPEED = 14;
/** Where the rim is hinged: the front face of the board. */
const HINGE_Z = BOARD.z + BOARD.halfDepth;
/**
 * Weight of the hoop at the middle of the ring, in balls. Lighter gives more. An estimate,
 * chosen with the ring's size so that a softer rim does not make scoring easier.
 */
const RIM_MASS = 20;
const pitchInertia = () => RIM_MASS * (RIM.z - HINGE_Z) ** 2;
const rollInertia = () => RIM_MASS * RIM_R ** 2;
/** The rim's spring and its damping, per unit of inertia: about seven quick shakes a second. */
const RIM_SPRING = 1900;
const RIM_DAMPING = 13;
/** Thin-walled sphere: I = 2/3 m r². */
const INERTIA = (2 / 3) * BALL_R * BALL_R;
/** Fraction of slip removed by a sticking contact = 1 / (1 + m r² / I). */
const STICK = 1 / 2.5;
/** Below this closing speed a contact is treated as resting, with no bounce. */
const REST_SPEED = 0.4;
/** Rolling resistance as a share of the ball's weight; measured balls lie near 0.01-0.025. */
const ROLL_RESIST = 0.015;
/** Game help, not physics: a slow ball is calmed so it can be lined up. A fast one rolls free. */
const SETTLE = 2.5;
const SETTLE_SPEED = 0.9;
/**
 * Game help, not physics: a slope pulls the ball this much harder than real, except
 * during a shot or up at the hoop, and so does the way home, so the ball answers the hand at
 * once yet comes to rest in the same places.
 */
export const ROLL_PULL = 2.5;
/**
 * The pull along the floor (about 20 degrees of tilt) that gets all of that help. A smaller one
 * gets its share, so a slight tilt rolls the ball gently and only a big one makes it race.
 */
const FULL_TILT = 6;
/** Game help, not physics: with the phone held still the ball stops swinging to and fro at this rate (1/s). */
const STILL_DRAG = 3;
/** The phone counts as still once the pull has stayed within this for about half a second. */
const STILL_FIELD = 0.8;
/** Air drag per unit of speed squared: half density x Cd 0.54 x area / mass, for a 0.62 kg ball. */
export const AIR_DRAG = ((0.5 * 1.2 * 0.54 * Math.PI * 0.12 ** 2) / 0.62) * METRES;
const SPIN_DRAG = 0.25;
/** Strongest fling from turning the phone; about twice gravity. */
const MAX_SWING = 36;
/** Game help, not physics: at its true strength the fling is too faint to see. */
const TURN_GAIN = 3;
/** Two turns a second. Players do add backspin; the amount is an estimate. */
const BACKSPIN = 4 * Math.PI;
/** A ball deeper than this is under the hoop, where going up only meets the rim. */
const CLEAR_Z = -0.62;
/** Speed at which a flick brings such a ball out first. */
const SCOOP = 7;

/**
 * The sea in High Tide: after a shot the ball is thrown back once. How fast the water answers (rad/s), and
 * the share that is left of any speed beyond the usual one.
 */
const SEA_RATE = 20;
const SEA_KEEPS = 0.45;
/** A ball off the middle is sent back that way (1/s2), and the water holds on to it a little (1/s). */
const SEA_HOME = 14;
const SEA_GRIP = 4;
/** Along the depth of the court it goes to where a shot is easy: how soon it does so (1/s), and the usual time in the air. */
const SEA_AIM = 16, SEA_AIR = 0.75, SEA_Z = -0.6;
/** The speed of the one bounce after a shot, to half the way up to the net, however high the water stands. */
const seaSpeed = (top: number) => Math.sqrt(GRAVITY * Math.max(0.5, RIM.y - 0.65 - top - BALL_R));
/** Shatter, when the glass is gone: how fast the ball goes to the side as it falls and once it has touched the court, how far back that is, and where it is out of sight. */
const OUT = { fall: 0.7, roll: 2.1, z: -0.4, far: 5 };
/** After that the ball is heavy, and lies in the water: how hard it falls (times gravity), and how firmly it drifts to where a shot is easy. */
const SEA_HEAVY = 1.35, SEA_LIE = 0.3;
/** The water slows it on the way down (1/s), so that it stays in sight. */
const SEA_THICK = 9;
/**
 * Game help, not physics: a ball coming off the hoop falls faster than a hand can answer. So it is
 * drawn a little to the middle (1/s2), out from under the hoop as well, and slowed (1/s), and a tilt has to do the rest.
 */
export const CATCH = { pull: 6, slow: 1.5 };
/** The same from behind, so that a ball that drops through the net comes out from under it. */
const UNDER = 13;
/** A popped ball: seconds until it stops flying about, how long it then still sinks together, and when the next ball comes. */
const POP = { air: 1, sink: 0.55, next: 2.2 };
/** How fast the ball goes sideways after a basket, at least and at most. */
const ASIDE = [0.35, 0.75];
/** In High Tide: how far from the middle the ball then floats, as a share of that. */
const WAVE = 0.6;
/** The wave passes, and lets go of the ball in about this many seconds. Until then it takes a tilt. */
const PASSES = 0.8;
/** It leaves the net that way already, this hard, or a quick player would shoot before it has moved. */
const SHOVE = 1.6;
/** What the wind does to a ball anywhere in the case, what it adds right in front of the hole, and to the net (1/s2). */
export const WIND = { all: 0.32, near: 1.0, net: 10 };
/** The ball floats: how deep it lies in the water at rest, and how fast the water slows it (1/s). */
const FLOAT = { deep: BALL_R * 0.85, drag: 3.2 };

/**
 * One rigid ball in a rounded room with a hoop. Impulse-based contacts with
 * Coulomb friction, integrated at a fixed 240 Hz. Everything the ball does comes
 * from gravity, the inertial force of the moving phone, and these contacts.
 */
export class World {
  readonly pos = new Vector3(0, ROOM.floor + BALL_R, ROOM.homeZ);
  readonly vel = new Vector3();
  /** Angular velocity, rad/s. */
  readonly spin = new Vector3();
  readonly rot = new Quaternion();
  readonly net = new Net();

  /** Acceleration field inside the chamber: gravity plus inertial force. */
  readonly field = new Vector3(0, -GRAVITY, 0);
  /** How fast the toy turns (rad/s), how fast that changes, and the share of it felt. */
  readonly turn = new Vector3();
  readonly twist = new Vector3();
  turning = 0;

  onImpact: ((impact: Impact) => void) | null = null;
  onStep: ((world: World, dt: number) => void) | null = null;

  /** Whether the ball touched the shell in the last step, and the rolling speed. */
  grounded = false;
  rollSpeed = 0;
  time = 0;

  /** Pre-step position, so rendering can interpolate between fixed steps. */
  readonly prevPos = new Vector3().copy(this.pos);
  readonly prevRot = new Quaternion();

  /** How far the hoop is bent on its hinge: down in front (pitch), down at the right (roll), in radians. */
  readonly rim = { pitch: 0, roll: 0, pitchV: 0, rollV: 0 };

  /** The hoop slides from side to side: how far each way, how fast (rad/s), and where in its swing it is. */
  private reach = 0;
  private reachGoal = 0;
  private rate = 0;
  private swingAt = 0;
  /** How fast it slides now, and how fast that changes. */
  private hoopV = 0;
  private hoopA = 0;

  /** The pull of late, and how long it has hardly changed, 0 to 1. */
  private readonly lately = new Vector3();
  private still = 0;
  /** How steadily the ball lies against a wall or the glass, 0 to 1. A bounce barely counts. */
  private leaning = 0;
  /** A shot is on its way and has touched nothing yet: it flies by gravity alone. */
  private shot = false;
  /** How much of the extra pull of a tilt acts, 0 to 1. */
  private steer = 1;
  private accumulator = 0;
  private scoop: ((from: Vector3, moving: Vector3) => Vector3) | null = null;
  private thrust: { target: Vector3; left: number } | null = null;

  /** The wind that comes in through the hole in the left wall, 0 to 1. It has breath, so it comes and goes a little. */
  wind = 0;
  get gust(): number { return this.wind * (0.8 + 0.2 * Math.sin(this.time * 1.3) * Math.sin(this.time * 0.47 + 1)); }

  /** Seconds since the ball was popped, or null. Its air drives it about, then it lies there empty until a new one drops in. */
  popped: number | null = null;
  private readonly jet = new Vector3();
  pop(): void {
    this.popped = 0;
    this.shot = false;
    this.scoop = this.thrust = null;
    this.jet.set(Math.random() < 0.5 ? -0.6 : 0.6, 1, 0.1);
  }
  /** How much of its air is gone, 0 to 1. */
  get limp(): number { return this.popped === null ? 0 : 0.5 * Math.min(1, this.popped / POP.air) + 0.5 * Math.min(1, Math.max(0, this.popped - POP.air) / POP.sink); }
  private lose(): void {
    const { pos, vel, spin, jet, tmp } = this, t = (this.popped! += STEP);
    if (t > POP.next) {
      this.popped = null;
      this.prevPos.copy(pos.set(0, ROOM.top - BALL_R - 0.05, ROOM.homeZ));
      vel.set(0, -1, 0); spin.set(1, 0, 0);
      return;
    }
    if (t < POP.air) {
      // It swerves as it goes, and stays below the hoop.
      const push = 75 * (1 - 0.55 * t / POP.air);
      jet.applyAxisAngle(tmp.set(0.2, 0.3, 1).normalize(), (9 + 7 * Math.sin(t * 9)) * STEP);
      if (pos.y > RIM.y - 0.6) jet.y = -Math.abs(jet.y);
      if (pos.y < ROOM.floor + BALL_R + 0.05) jet.y = Math.abs(jet.y) + 0.2;
      if (Math.abs(pos.x) > 0.6) jet.x = -Math.sign(pos.x) * Math.abs(jet.x);
      jet.z = (-0.5 - pos.z) * 1.5;
      jet.normalize();
      vel.addScaledVector(jet, push * STEP).multiplyScalar(1 - 7 * STEP);
      spin.set(3, 9, 14).multiplyScalar(1 - t / POP.air);
    } else {
      vel.x *= 1 - 8 * STEP; vel.z *= 1 - 8 * STEP;
      if (this.grounded) vel.y = Math.min(0, vel.y);
      spin.multiplyScalar(1 - 9 * STEP);
    }
  }

  /** A lid of ice closes the hoop. */
  lid = false;
  /** It breaks, and the ball that did it drops right through the middle. */
  breakLid(speed: number): void {
    this.lid = false;
    this.vel.set((RIM.x - this.pos.x) * 6, -Math.max(1.5, speed * 0.5), (RIM.z - this.pos.z) * 6);
  }

  /** There is water instead of a floor, and how deep the ball dips into it. */
  springy = false;
  sunk = 0;
  /** The water has stopped throwing, so a ball on it comes to rest. */
  quiet = false;
  /** Shatter: the glass is gone, and the hoop has come down. */
  open = false;
  /** How high the water stands over the court, and whether the hoop has gone under in it. */
  water = 0;
  drowned = false;
  private push = 1;
  /** It has had its one bounce, and lies in the water until the next shot. */
  private heavy = false;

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
  /** Spin of the next shot: backspin against the usual, and round its upright axis (rad/s). */
  readonly twirl = { back: 1, side: 0 };

  launch(velocity: Vector3 | ((from: Vector3, moving: Vector3) => Vector3), duration = 0.06): void {
    if (typeof velocity === 'function') {
      // Tipping the phone away throws its contents towards the glass (inertia acts
      // against the phone's own acceleration), so a ball under the hoop comes out first.
      if (this.pos.z < CLEAR_Z && (this.springy || this.pos.y < ROOM.floor + 1)) { this.scoop = velocity; this.thrust = null; return; }
      velocity = velocity(this.pos, this.vel);
    }
    this.scoop = null;
    this.heavy = this.wet = false;
    this.shot = true;
    this.steer = 0;
    this.thrust = { target: velocity.clone().clampLength(0, MAX_SPEED), left: duration };
  }

  get launching(): boolean { return this.thrust !== null || this.scoop !== null; }

  /** Rolling on a wall or the glass, so it can be shot from there. */
  get supported(): boolean { return this.leaning > 0.5; }

  /** Let the hoop slide `reach` to each side, once every `seconds`. Zero brings it back to the middle. */
  slideHoop(reach: number, seconds: number): void {
    this.reachGoal = Math.min(reach, MAX_REACH);
    if (seconds > 0) this.rate = (2 * Math.PI) / seconds;
  }

  /** Put the hoop in the middle at once. */
  centreHoop(): void { this.reach = this.reachGoal = this.swingAt = this.hoopV = this.hoopA = RIM.x = 0; }

  private moveHoop(): void {
    if (this.reach === 0 && this.reachGoal === 0) return;
    this.reach += (this.reachGoal - this.reach) * (STEP / 1.2);
    if (this.reachGoal === 0 && this.reach < 0.002) { this.centreHoop(); return; }
    this.swingAt += this.rate * STEP;
    const x = this.reach * Math.sin(this.swingAt), v = (x - RIM.x) / STEP;
    this.hoopA = (v - this.hoopV) / STEP;
    this.hoopV = v;
    RIM.x = x;
  }

  /** Look at the ball from the hoop, which may be moving, so its parts can be treated as standing still. */
  private fromHoop(look: () => boolean): boolean {
    const { x } = RIM, v = this.hoopV;
    this.pos.x -= x; this.vel.x -= v;
    const hit = look();
    this.pos.x += x; this.vel.x += v;
    return hit;
  }

  /** Let the sea in, or out, with the glass whole and the ball back in the toy. */
  setSea(on: boolean): void {
    const move = on || this.springy || this.open;
    this.springy = on;
    this.popped = null;
    this.quiet = this.open = this.drowned = false;
    this.water = waterAt(0);
    this.sunk = 0;
    this.heavy = false;
    this.aside = this.drift = this.wave = 0;
    const { pos } = this;
    if (move) {
      pos.set(0, ROOM.floor + BALL_R + 0.6, on ? SEA_Z : ROOM.homeZ);
      this.prevPos.copy(pos);
      this.vel.set(0, 0, 0);
      this.scoop = this.thrust = null;
    }
  }

  /** The case falls apart, and the ball with it. Not towards the player at full speed, though. */
  shatter(): void {
    this.open = true;
    this.shot = false;
    this.scoop = this.thrust = null;
    this.vel.multiplyScalar(0.35);
    const heading = this.pos.x + this.vel.x * 0.3;
    this.way = Math.abs(heading) > 0.02 ? Math.sign(heading) : this.way;
    this.landed = false;
  }
  private landed = false;
  /** With the glass gone it falls, comes forward past what lies at the back, and rolls away to the side it was going to, however the phone is held. */
  private leave(): void {
    const { pos, vel } = this;
    vel.y -= GRAVITY * STEP;
    vel.x += (this.way * (this.landed ? OUT.roll : OUT.fall) - vel.x) * STEP / 0.25;
    vel.z += ((OUT.z - pos.z) * 16 - vel.z * 8) * STEP;
  }

  /** Seconds that the ball hangs where it is, struck by lightning. The hoop and the net wait with it. */
  frozen = 0;
  freeze(seconds: number): void {
    this.frozen = seconds;
    this.scoop = this.thrust = null;
  }

  /**
   * After a basket the ball comes off the floor a little to one side. Straight up again it would lie where it was shot
   * from, and whoever holds the phone still and always flicks alike would never miss.
   */
  bounceAside(far = 1, random: () => number = Math.random): void {
    if (random() < 0.6) this.way = -this.way; // rarely one way for long
    this.aside = this.way * far * (ASIDE[0] + (ASIDE[1] - ASIDE[0]) * random());
  }
  /** On the sea it leaves the net to one side. A wave rolls in as it comes down, and it floats out there until that has passed. */
  onWave?: (way: number) => void;
  private drift = 0;
  private wave = 0;
  private aside = 0;
  private way = 1;

  /** Lay the ball down in the middle of the court. */
  home(): void {
    this.aside = this.drift = this.wave = 0;
    if (this.springy) return;
    this.prevPos.copy(this.pos.set(0, ROOM.floor + BALL_R + 0.6, ROOM.homeZ));
    this.vel.set(0, 0, 0);
    this.spin.set(0, 0, 0);
    this.scoop = this.thrust = null;
  }
  /** Before a round begins the ball stays in the middle, however the phone is held. */
  hold(dt: number): void { if (!this.springy && !this.open) this.vel.x -= (this.pos.x * 60 + this.vel.x * 14) * dt; }

  /** Add momentum directly. */
  kick(dv: Vector3): void { this.vel.add(dv).clampLength(0, MAX_SPEED); }

  /** One jerk of a shaken phone: the ball is flung along `direction`, with some scatter. */
  rattle(direction: Vector3, energy: number, random: () => number = Math.random): void {
    const any = () => (random() - 0.5) * 2;
    this.scoop = this.thrust = null;
    this.shot = false;
    this.tmp.copy(direction).multiplyScalar(4 + energy * 6);
    this.tmp.x += any() * (1 + energy * 3);
    this.tmp.y += (1 + energy * 3) * (0.6 + any());
    this.tmp.z += any() * (1 + energy * 2);
    this.kick(this.tmp);
    this.spin.x += any() * 14 * energy;
    this.spin.y += any() * 14 * energy;
    this.spin.z += any() * 14 * energy;
  }

  /** Advance by wall-clock time; returns the interpolation factor for rendering. */
  advance(seconds: number): number {
    this.accumulator += Math.min(seconds, 0.1);
    while (this.accumulator >= STEP) {
      this.step();
      this.accumulator -= STEP;
    }
    return this.accumulator / STEP;
  }

  /** What a ball in a turning box feels: thrown outwards, and left behind as the turning changes. */
  private swing(): void {
    const { turn, tmp, arm } = this;
    arm.crossVectors(turn, this.pos);
    tmp.crossVectors(turn, arm).add(arm.crossVectors(this.twist, this.pos));
    this.vel.addScaledVector(tmp.multiplyScalar(-this.turning * TURN_SCALE * TURN_GAIN).clampLength(0, MAX_SWING), STEP);
  }

  step(): void {
    const { pos, vel, spin } = this;
    this.prevPos.copy(pos);
    this.prevRot.copy(this.rot);
    if (this.frozen > 0) {
      // It drops when it is let go, whatever happened to it meanwhile.
      this.frozen = Math.max(0, this.frozen - STEP);
      vel.set(0, 0, 0); spin.set(0, 0, 0);
      this.time += STEP;
      return;
    }
    if (pos.y < ROOM.floor - 6 || (this.open && Math.abs(pos.x) > OUT.far)) { vel.set(0, 0, 0); this.time += STEP; return; } // long gone

    if (this.popped !== null) this.lose();
    if (this.open) this.leave();
    else vel.addScaledVector(this.field, STEP);
    if (this.turning > 0) this.swing();
    const gust = this.wind > 0 ? this.gust : 0;
    // It pushes a ball in the air to the right, most of all in front of the hole. On the floor the ball stays put.
    if (gust > 0 && !this.grounded) vel.x += gust * (WIND.all + WIND.near * Math.exp(-((pos.y - HOLE.y) ** 2 + (pos.z - HOLE.z) ** 2) / 0.35) * Math.max(0, 1 - (pos.x + 1) / 1.6)) * STEP;
    // Only below the hoop, so that a ball on the rim is left to real forces, and never on a
    // sea, where the ball is in the air all the time and would be thrown about.
    if (this.shot || this.springy || this.open || pos.y > RIM.y - BALL_R) this.steer = 0;
    else {
      this.steer = Math.min(1, this.steer + STEP / 0.1);
      // Each way by itself, or a phone leaning back would make a slight sideways tilt race too.
      const { x, z } = this.field, extra = (ROLL_PULL - 1) * this.steer * STEP;
      vel.x += x * extra * Math.min(1, Math.abs(x) / FULL_TILT);
      vel.z += z * extra * Math.min(1, Math.abs(z) / FULL_TILT);
    }
    if (this.scoop) {
      vel.z += (SCOOP - vel.z) * Math.min(1, STEP / 0.03);
      vel.x *= 1 - STEP / 0.05;
      if (this.springy) vel.y *= 1 - STEP / 0.03; // there is no floor to come out along
      if (pos.z >= CLEAR_Z) this.launch(this.scoop(pos, vel));
    }
    if (this.thrust) {
      const th = this.thrust;
      const share = Math.min(1, STEP / Math.max(th.left, STEP));
      this.tmp.copy(th.target).sub(vel).multiplyScalar(share);
      vel.add(this.tmp);
      th.left -= STEP;
      if (th.left <= 0) {
        this.thrust = null;
        // Backspin rolls off the fingers: the top of the ball turns back towards the shooter.
        spin.set((vel.z < 0 ? BACKSPIN : -BACKSPIN) * this.twirl.back, this.twirl.side, 0);
      }
    }
    if (pos.y > RIM.y) this.dropped = true;
    this.drift *= 1 - STEP / PASSES;
    if (this.springy && this.aside && !this.launching && pos.y < RIM.y - 0.45) {
      this.drift = this.aside * WAVE;
      vel.x += this.aside * SHOVE;
      this.wave = Math.sign(this.aside);
      this.aside = 0;
    }
    if (this.springy && !this.drowned && !this.shot && !this.launching && this.sunk === 0) {
      const { pull, slow } = CATCH;
      if (this.heavy) vel.y -= GRAVITY * (SEA_HEAVY - 1) * STEP;
      vel.x -= ((pos.x - this.drift) * pull + vel.x * slow) * STEP;
      const deep = SEA_Z - pos.z;
      // Out from under the hoop it has further to come, and only once it is below the net.
      vel.z += (deep < 0 ? deep * pull : this.dropped && pos.y < RIM.y ? Math.min(0.75, deep) * UNDER : 0) * STEP - vel.z * slow * STEP;
    }
    vel.multiplyScalar(1 - AIR_DRAG * vel.length() * STEP).clampLength(0, MAX_SPEED);
    spin.multiplyScalar(1 - SPIN_DRAG * STEP);
    pos.addScaledVector(vel, STEP);

    const { rim } = this;
    rim.pitchV += (-rim.pitch * RIM_SPRING - rim.pitchV * RIM_DAMPING) * STEP;
    rim.rollV += (-rim.roll * RIM_SPRING - rim.rollV * RIM_DAMPING) * STEP;
    rim.pitch += rim.pitchV * STEP;
    rim.roll += rim.rollV * STEP;

    this.moveHoop();
    this.grounded = false;
    let against = 0;
    // A few passes so a ball wedged between two surfaces resolves cleanly.
    for (let i = 0; i < 3; i++) {
      const a = this.fromHoop(this.hitHoop);
      const d = this.hitRoom();
      const f = this.hitFloor();
      if (d) against = 1;
      if (!(a || d || f)) break;
    }

    this.leaning += (against - this.leaning) * (STEP / 0.05);

    this.lately.lerp(this.field, STEP / 0.25);
    this.still = this.lately.distanceTo(this.field) > STILL_FIELD ? 0 : Math.min(1, this.still + STEP / 0.5);

    if (this.open) this.landed ||= this.grounded;
    else if (this.grounded) {
      const pull = ((ROLL_PULL * Math.max(0, -this.field.y)) / ROOM.home) * STEP;
      // Sideways it only holds back a ball rolling down a tilt, so a tilt sets how far it goes.
      // It never moves one by itself: with the phone level the ball stays where it is.
      const down = this.field.x * (1 + (ROLL_PULL - 1) * this.steer * Math.min(1, Math.abs(this.field.x) / FULL_TILT)) * STEP;
      if (pos.x * down > 0) vel.x -= Math.sign(down) * Math.min(Math.abs(down), Math.abs(pos.x) * pull);
      vel.z -= (pos.z - ROOM.homeZ) * pull;
      const speed = vel.length();
      const resist = (ROLL_RESIST * Math.max(0, -this.field.y)) / Math.max(speed, 0.05);
      const drag = 1 - Math.min(0.5, (resist + SETTLE * Math.exp(-((speed / SETTLE_SPEED) ** 2)) + STILL_DRAG * this.still ** 2) * STEP);
      vel.multiplyScalar(drag);
      spin.multiplyScalar(drag);
    }
    this.rollSpeed = this.grounded ? vel.length() : 0;

    if (!this.open) this.stepNet(gust);

    const w = spin.length();
    if (w > 1e-5) {
      this.dq.setFromAxisAngle(this.tmp.copy(spin).divideScalar(w), w * STEP);
      this.rot.premultiply(this.dq).normalize();
    }
    this.time += STEP;
    this.onStep?.(this, STEP);
  }

  private stepNet(gust: number): void {
    const { pos, vel } = this;
    const nb = this.netBall;
    nb.px = pos.x - RIM.x; nb.py = pos.y; nb.pz = pos.z;
    nb.vx = vel.x - this.hoopV; nb.vy = vel.y; nb.vz = vel.z;
    this.net.step(this.field.x - this.hoopA + gust * WIND.net * (0.75 + 0.25 * Math.sin(this.time * 5.1)), this.field.y, this.field.z, nb);
    this.spin.multiplyScalar(1 - this.net.grasp);
    vel.set(nb.vx + this.hoopV, nb.vy, nb.vz);
  }

  /** Side walls, ceiling and back, joined by soft corners, plus the flat glass in front. */
  private hitRoom(): boolean {
    if (this.open) return false;
    let hit = false;
    const front = FRONT_Z - BALL_R;
    if (this.pos.z > front) {
      this.resolve('shell', this.n.set(0, 0, -1), this.pos.z - front);
      hit = true;
    }
    const c = ROOM.corner;
    const { x, y, z } = this.pos;
    const side = sideAt(z) - PANE - c;
    const qx = Math.max(-side, Math.min(side, x));
    const qy = Math.min(ROOM.top - c, y);
    const qz = Math.max(-ROOM.depth + c, z);
    this.n.set(qx - x, qy - y, qz - z);
    const d = this.n.length();
    if (d <= c - BALL_R) return hit;
    this.n.divideScalar(d);
    this.n.z -= ROOM.flare * Math.abs(this.n.x); // the side walls splay outwards
    this.resolve('shell', this.n.normalize(), d - (c - BALL_R));
    return true;
  }

  private hitFloor(): boolean {
    const pen = ROOM.floor + BALL_R - this.pos.y;
    if (this.springy) return this.drowned ? this.float(pen + this.water) : this.dip(pen + this.water);
    if (this.open && (Math.abs(this.pos.x) > sideAt(this.pos.z) || this.pos.z > FRONT_Z || this.pos.z < -ROOM.depth)) return this.hitTable();
    if (pen <= 0) return false;
    this.resolve('shell', this.n.set(0, 1, 0), pen);
    if (this.aside) {
      this.vel.x += this.aside;
      this.spin.z -= this.aside / BALL_R; // rolling that way, so the floor does not hold it back
      this.aside = 0;
    }
    this.grounded = true;
    return true;
  }

  /** Past the edge of the court there is only the table. */
  private hitTable(): boolean {
    const deep = ROOM.floor - CASE.foot + BALL_R - this.pos.y;
    if (deep <= 0 || deep > 1) return false;
    this.resolve('shell', this.n.set(0, 1, 0), deep);
    return true;
  }

  /** It bobs on the water, and never comes to rest against the bottom. */
  private float(pen: number): boolean {
    const { vel } = this;
    this.sunk = 0;
    if (pen <= 0 || this.pushed === this.time) return false;
    this.pushed = this.time;
    this.shot = false;
    const k = FLOAT.drag * STEP;
    vel.x -= vel.x * k;
    vel.z -= vel.z * k;
    vel.y += GRAVITY * STEP * Math.min(2 * BALL_R, pen) / FLOAT.deep - vel.y * k;
    this.spin.multiplyScalar(1 - k * 0.5);
    return false;
  }

  /** Into the water and out again. */
  private dip(depth: number): boolean {
    const { vel, pos } = this;
    if (this.quiet) return this.float(depth);
    if (this.launching) { this.sunk = 0; return false; } // the hand is stronger than the water
    if (depth <= 0) {
      if (this.sunk > 0 && !this.shot) this.heavy = true;
      this.sunk = 0;
      return false;
    }
    if (this.heavy) return this.lie(depth);
    const top = ROOM.floor + this.water;
    if (this.sunk === 0) {
      if (vel.y > 0) return false; // the water has come up under a ball that is already leaving
      const closing = Math.max(0.5, -vel.y);
      this.push = (seaSpeed(top) * (1 - SEA_KEEPS) + closing * SEA_KEEPS) / closing;
      this.shot = false;
      if (this.wave) { this.onWave?.(this.wave); this.wave = 0; }
      this.onImpact?.({ surface: 'shell', speed: closing, normal: new Vector3(0, 1, 0), point: new Vector3(pos.x, top, pos.z) });
    }
    this.sunk = depth;
    this.dropped = false;
    // Called up to three times a step, but the water only pushes once.
    if (this.pushed === this.time) return false;
    this.pushed = this.time;
    vel.y += (SEA_RATE ** 2 * depth * (vel.y > 0 ? this.push ** 2 : 1) + GRAVITY) * STEP;
    vel.x += ((this.drift - pos.x) * SEA_HOME * 0.5 - vel.x * SEA_GRIP) * STEP;
    vel.z += ((SEA_Z - pos.z) / SEA_AIR - vel.z) * SEA_AIM * STEP;
    return false;
  }
  /** Back in the water after its bounce: it goes under, comes up and bobs there, ready for the next shot. */
  private lie(depth: number): boolean {
    const { vel, pos } = this;
    if (this.launching || this.shot || this.pushed === this.time) return false;
    if (vel.y < -2) {
      if (!this.wet) this.onImpact?.({ surface: 'shell', speed: -vel.y, normal: new Vector3(0, 1, 0), point: new Vector3(pos.x, ROOM.floor + this.water, pos.z) });
      this.wet = true;
    } else if (vel.y > 0) this.wet = false;
    this.float(depth);
    if (vel.y < 0) vel.y -= vel.y * SEA_THICK * STEP;
    this.dropped = false;
    vel.x += ((this.drift - pos.x) * SEA_HOME - vel.x * SEA_GRIP) * STEP;
    vel.z += ((SEA_Z + 0.1 - pos.z) / SEA_LIE - vel.z) * SEA_AIM * STEP;
    return false;
  }
  /** It has had its bounce, and stays in the water. */
  get lies(): boolean { return this.heavy; }
  /** This time under, the splash has been heard. */
  private wet = false;
  private pushed = -1;
  /** It has been up at the hoop since it last touched the water. */
  private dropped = false;

  private readonly hitHoop = (): boolean => {
    if (this.open) return false;
    const board = this.hitBoard(), neck = this.hitNeck(), rim = this.hitRim(), lid = this.lid && this.hitLid();
    const any = board || neck || rim || lid, { pos, vel } = this;
    // Off to the front, whichever way the phone leans, or a ball could lie between the ice and the board for good.
    if (any && this.lid && pos.y > RIM.y && Math.hypot(pos.x, pos.z - RIM.z) < RIM_R + BALL_R) vel.z += ((vel.length() < 1.5 ? 22 : 4) + Math.max(0, -this.field.z)) * STEP;
    return any;
  };

  private hitRim(): boolean {
    // Closest point on the rim's centre circle, then a sphere–tube test.
    const dx = this.pos.x;
    const dz = this.pos.z - RIM.z;
    const radial = Math.hypot(dx, dz);
    if (radial < 1e-6) return false;
    const cx = (dx / radial) * RIM_R;
    const cz = RIM.z + (dz / radial) * RIM_R;
    const arm = cz - HINGE_Z;
    this.n.set(this.pos.x - cx, this.pos.y - RIM.y + this.rim.pitch * arm + this.rim.roll * cx, this.pos.z - cz);
    const d = this.n.length();
    const pen = BALL_R + RIM_TUBE - d;
    if (pen <= 0 || d < 1e-6) return false;
    this.hitGivingRim(this.n.divideScalar(d), pen, arm, cx);
    return true;
  }

  /** The lid is the cap of a large ball, so nothing comes to rest on it. */
  private hitLid(): boolean {
    const curve = lidCurve(), dx = this.pos.x, dz = this.pos.z - RIM.z, arm = RIM.z - HINGE_Z;
    this.n.set(dx, this.pos.y - (RIM.y + LID - curve - this.rim.pitch * arm), dz);
    const d = this.n.length(), out = d - curve;
    if (Math.abs(out) >= BALL_R || Math.hypot(dx, dz) / d > RIM_R / curve) return false;
    this.n.multiplyScalar(Math.sign(out) / d);
    this.hitGivingRim(this.n, BALL_R - Math.abs(out), arm, dx, 'ice');
    return true;
  }

  private hitNeck(): boolean {
    const { center: c, half: h } = NECK;
    const near = (v: number, m: number, w: number) => Math.max(m - w, Math.min(m + w, v));
    return this.hitSolid(near(this.pos.x, c.x, h.x), near(this.pos.y, c.y, h.y), near(this.pos.z, c.z, h.z), 'rim');
  }

  /** The board is a flat convex shape, so its nearest point is found in the outline first. */
  private hitBoard(): boolean {
    const { x, y, z } = this.pos;
    if (z > BOARD.z + BOARD.halfDepth + BALL_R) return false;
    let qx = x, qy = y, best = Infinity, inside = true;
    for (let i = 0; i < BOARD_OUTLINE.length; i++) {
      const [ax, ay] = BOARD_OUTLINE[i];
      const [bx, by] = BOARD_OUTLINE[(i + 1) % BOARD_OUTLINE.length];
      const ex = bx - ax, ey = by - ay;
      if (ex * (y - ay) - ey * (x - ax) >= 0) continue; // on the inner side of this edge
      inside = false;
      const t = Math.max(0, Math.min(1, ((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey)));
      const px = ax + ex * t, py = ay + ey * t;
      const d = (x - px) ** 2 + (y - py) ** 2;
      if (d < best) { best = d; qx = px; qy = py; }
    }
    if (inside) { qx = x; qy = y; }
    const qz = Math.max(BOARD.z - BOARD.halfDepth, Math.min(BOARD.z + BOARD.halfDepth, z));
    return this.hitSolid(qx, qy, qz, 'board');
  }

  /** Contact with the nearest point of a solid. */
  private hitSolid(qx: number, qy: number, qz: number, surface: Surface): boolean {
    this.n.set(this.pos.x - qx, this.pos.y - qy, this.pos.z - qz);
    const d = this.n.length();
    if (d >= BALL_R || d < 1e-6) return false;
    this.resolve(surface, this.n.divideScalar(d), BALL_R - d);
    return true;
  }

  /**
   * A blow on the ring. The hoop swings on its hinge, so it takes a share of the blow and
   * may already be moving. `arm` is the distance from the hinge, `side` from the middle.
   */
  private hitGivingRim(n: Vector3, penetration: number, arm: number, side: number, surface: Surface = 'rim'): void {
    const { rim, vel } = this;
    const sinking = rim.pitchV * arm + rim.rollV * side;
    const give = n.y * n.y * (arm * arm / pitchInertia() + side * side / rollInertia());
    // Seen from the ring, so that one contact rule serves both still and moving things.
    vel.y += sinking;
    const blow = this.resolve(surface, n, penetration, 1 / (1 + give));
    vel.y -= sinking;
    rim.pitchV += (blow * n.y * arm) / pitchInertia();
    rim.rollV += (blow * n.y * side) / rollInertia();
  }

  /** Returns the strength of the blow. `share` is below 1 when the thing struck gives way. */
  private resolve(surface: Surface, n: Vector3, penetration: number, share = 1): number {
    const { vel, spin } = this;
    const mat = MATERIALS[surface];
    this.pos.addScaledVector(n, penetration);

    const vn = vel.dot(n);
    if (vn >= 0) return 0;
    const closing = -vn;
    if (!this.launching) this.shot = false;
    const e = closing < REST_SPEED ? 0 : mat.restitution;
    const jn = (1 + e) * closing * share;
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
    return jn;
  }
}
