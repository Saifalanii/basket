import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Euler, Quaternion, Vector3 } from 'three';
import { gravityFromOrientation, MotionInterpreter, NEUTRAL_DOWN } from '../src/input/interpreter.ts';
import { learnFlick } from '../src/input/learner.ts';
import { flickVelocity } from '../src/game/launch.ts';
import { ShotTracker } from '../src/game/shot.ts';
import { GRAVITY } from '../src/physics/dimensions.ts';
import { World } from '../src/physics/world.ts';

const HZ = 60;
const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * x * (10 - 15 * x + 6 * x * x));

class Phone {
  flicks: { strength: number; side: number; t: number }[] = [];
  shakes: { t: number; dir: Vector3 }[] = [];
  t = 0;
  m = new MotionInterpreter({
    flick: (strength, side) => this.flicks.push({ strength, side, t: this.t }),
    shake: (dir) => this.shakes.push({ t: this.t, dir }),
  });
  field = new Vector3();
  g = new Vector3();
  ios: boolean;
  beta = 50;
  constructor(ios: boolean) { this.ios = ios; this.rest(0.5); this.m.calibrate(); }

  /** One sample. `a` is the phone's true acceleration in the device frame. */
  sample(a: Vector3, beta = this.beta, gamma = 0): void {
    gravityFromOrientation(beta, gamma, this.g);
    const s = this.ios ? -1 : 1;
    // Specification: a - g. iOS reports the negative of both readings.
    const acc = { x: a.x * s, y: a.y * s, z: a.z * s };
    const inc = { x: (a.x - this.g.x * 9.81) * s, y: (a.y - this.g.y * 9.81) * s, z: (a.z - this.g.z * 9.81) * s };
    this.t += 1 / HZ;
    this.m.orientation(beta, gamma);
    // The user-agent guess is deliberately wrong: the data must settle the sign.
    this.m.motion(this.t, 1 / HZ, acc, inc, !this.ios);
    this.m.sample(this.t, 1 / HZ, this.field);
  }
  rest(s: number): void { for (let i = 0; i < s * HZ; i++) this.sample(new Vector3()); }
  /** The top of the phone snaps away, its middle reaching `speed` m/s, and stays there. */
  snap(speed: number, slant = 0, gamma = 0): void {
    const n = Math.round(0.16 * HZ), turn = ((speed / 0.13) * (180 / Math.PI) * 0.16) / 1.875, from = this.beta;
    const jolt = ((speed / 0.13) * 0.14 * Math.PI) / 0.16;
    for (let i = 1; i <= n; i++) {
      const u = i / n, across = speed * slant * (Math.PI / 0.32) * Math.sin(2 * Math.PI * u) * 2;
      this.sample(new Vector3(across, 0, jolt * Math.sin(2 * Math.PI * u)), (this.beta = from - turn * ease(u)), gamma);
    }
  }
  /** A flick: a snap, and the hand coming back at ease. */
  stroke(speed: number, slant = 0, gamma = 0): void {
    const from = this.beta;
    this.snap(speed, slant, gamma);
    const low = this.beta;
    for (let i = 1; i <= 24; i++) this.sample(new Vector3(), (this.beta = low + (from - low) * ease(i / 24)), gamma);
  }
  /** Raising the phone, or lowering it when negative, without turning it. */
  lift(speed: number): void {
    gravityFromOrientation(this.beta, 0, this.g);
    const up = this.g.clone().negate();
    for (const s of [1, -1]) for (let i = 0; i < 7; i++) this.sample(up.clone().multiplyScalar(s * speed * 13 * Math.sin((Math.PI * (i + 0.5)) / 7)));
  }
}

for (const ios of [true, false]) {
  const name = ios ? 'iOS sign convention' : 'W3C sign convention';

  test(`${name}: neutral pose, then tilting right rolls right`, () => {
    const p = new Phone(ios);
    p.rest(0.5);
    assert.ok(p.field.clone().normalize().angleTo(NEUTRAL_DOWN) < 0.01);
    for (let i = 0; i < 40; i++) p.sample(new Vector3(), 50, 25);
    assert.ok(p.field.x > 1.5, `field.x ${p.field.x}`);
    assert.ok(Math.abs(p.field.length() - GRAVITY) < 0.2);
  });

  test(`${name}: one snap is one flick, scaled by speed`, () => {
    const p = new Phone(ios);
    p.stroke(0.9); p.rest(1);
    assert.equal(p.flicks.length, 1);
    p.stroke(1.7); p.rest(1);
    assert.equal(p.flicks.length, 2);
    assert.ok(p.flicks[0].strength > 0.7 && p.flicks[0].strength < 1.3, String(p.flicks[0].strength));
    assert.ok(p.flicks[1].strength > p.flicks[0].strength * 1.5);
    assert.equal(p.shakes.length, 0);
  });

  test(`${name}: raising or lowering the phone and jitter are no flick, nor is the hand coming back`, () => {
    const p = new Phone(ios);
    for (const speed of [0.3, 0.6, 1, -0.3, -0.6, -1]) { p.lift(speed); p.rest(1); }
    assert.equal(p.flicks.length, 0, 'moving is not a flick');
    p.stroke(0.9); p.rest(1);
    assert.equal(p.flicks.length, 1, 'the return stroke must not fire again');
    for (let i = 0; i < 300; i++) p.sample(new Vector3(Math.sin(i), Math.cos(i * 1.7), Math.sin(i * 2.3)).multiplyScalar(1.4));
    assert.equal(p.flicks.length, 1, 'hand tremor is ignored');
    assert.equal(p.shakes.length, 0);
  });

  test(`${name}: every jerk of a shake throws the ball, and none is a flick`, () => {
    const p = new Phone(ios);
    for (let i = 0; i < 0.6 * HZ; i++) p.sample(new Vector3(24 * Math.sin(i * 2 * Math.PI * 4 / HZ), 0, 0));
    p.rest(1);
    assert.equal(p.flicks.length, 0);
    assert.ok(p.shakes.length >= 2, `${p.shakes.length}`);
    for (let i = 1; i < p.shakes.length; i++) assert.ok(p.shakes[i].dir.x * p.shakes[i - 1].dir.x < 0, 'each jerk throws the other way');
    p.stroke(0.9); p.rest(1);
    assert.equal(p.flicks.length, 1, 'a flick after the shake is a shot again');
  });

  test(`${name}: the ball feels the opposite of the phone's acceleration`, () => {
    const p = new Phone(ios);
    for (let i = 0; i < 4; i++) p.sample(new Vector3(5, 0, 0));
    assert.ok(p.field.x < -2, `field.x ${p.field.x}`);
  });
}

test('normal drift in how the phone is pitched does not ruin a shot', () => {
  for (const drift of [-14, -8, 8, 14]) {
    const p = new Phone(true);
    for (let i = 0; i < 60; i++) p.sample(new Vector3(), 50 + drift);
    const w = new World();
    let kind = '';
    const t = new ShotTracker({ attempt() {}, basket: (b) => { kind ||= b.kind; }, miss: () => { kind ||= 'miss'; } });
    w.onImpact = (h) => t.impact(h);
    w.onStep = (x, d) => t.step(x, d);
    w.field.copy(p.field);
    for (let i = 0; i < 600; i++) w.step();
    w.field.copy(p.m.aim); // what the game applies while a shot is in the air
    t.launched();
    w.launch((from, moving) => flickVelocity(from, p.m.aim, 1, 0, 'medium', moving));
    for (let i = 0; i < 1500 && !kind; i++) w.step();
    assert.notEqual(kind, 'miss', `drift ${drift}`);
  }
});

test('works however the phone is held, including lying back', () => {
  for (const beta of [5, 30, 85, 120, 160]) {
    const p = new Phone(true);
    const from = p.beta;
    for (let i = 1; i <= 60; i++) p.sample(new Vector3(), (p.beta = from + ((beta - from) * i) / 60));
    p.rest(0.5);
    p.m.calibrate();
    p.rest(0.3);
    assert.ok(p.field.clone().normalize().angleTo(NEUTRAL_DOWN) < 0.01, `beta ${beta}`);
    p.stroke(0.9); p.rest(0.8);
    assert.equal(p.flicks.length, 1, `beta ${beta}`);
  }
});

test('twisting the phone right over during a flick does not spoil the shot', () => {
  for (const twist of [-70, 70]) {
    const p = new Phone(true);
    p.rest(1);
    p.snap(0.9);
    assert.equal(p.flicks.length, 1);
    p.sample(new Vector3(), 50, twist);
    for (let i = 0; i < 40; i++) p.sample(new Vector3(), 50, twist);
    const sideways = Math.abs(p.field.x) / p.field.length();
    assert.ok(sideways < 0.25, `twist ${twist} leans the ball ${sideways}`);
  }
});

test('the game learns a player\'s own flick within a few shots', () => {
  for (const speed of [0.95, 1.8]) {
    const p = new Phone(true);
    const habit = { flickSpeed: null, flickSlant: 0, flickShots: 0 };
    let raw = 0, slant = 0;
    const m = p.m as unknown as { events: { flick: (...a: number[]) => void } };
    m.events.flick = (strength, side, r, s) => { p.flicks.push({ strength, side, t: p.t }); raw = r; slant = s; };
    for (let i = 0; i < 12; i++) {
      p.stroke(speed, 0.3); p.rest(1);
      learnFlick(habit, raw, slant, 0.85);
      p.m.nominalFlick = habit.flickSpeed!;
      p.m.usualSlant = habit.flickSlant;
    }
    const last = p.flicks.at(-1)!;
    assert.equal(p.flicks.length, 12);
    assert.ok(Math.abs(last.strength - 1) < 0.15, `strength ${last.strength}`);
    assert.equal(last.side, 0);
  }
});

/** A phone turning about the wrist, with every reading worked out from the movement. */
function wrist(ios: boolean, pitch: (t: number) => number, move: (t: number) => [number, number], hz = 60, rest = 50, seconds = 3, bias = 0, crook: number | null = null) {
  const shots: { t: number; strength: number; side: number; curl: number }[] = [];
  let t = 0, shove = 0;
  const m = new MotionInterpreter({ flick: (strength, side, _raw, _slant, curl) => shots.push({ t: t - 1, strength, side, curl }), shake: () => assert.fail('shake') });
  m.direct = crook !== null;
  const at = (s: number) => {
    const b = ((rest + pitch(s - 1)) * Math.PI) / 180, [x, y] = move(s - 1);
    return new Vector3(x, y + Math.sin(b) * 0.14, -Math.cos(b) * 0.14);
  };
  const field = new Vector3(), e = 0.002, k = ios ? -1 : 1;
  // `crook`: how far the wrist swings to the right for each bit that it tips away; the ball gets as much twist.
  const turning = (s: number) => {
    const x = (((pitch(s - 1 + e) - pitch(s - 1 - e)) / (2 * e)) * Math.PI) / 180;
    return { x, y: -x * (crook ?? 0), z: x * (crook ?? 0) };
  };
  for (let i = 0; i < seconds * hz; i++) {
    t = i / hz;
    const beta = rest + pitch(t - 1), b = (beta * Math.PI) / 180;
    const a = at(t + e).add(at(t - e)).addScaledVector(at(t), -2).divideScalar(e * e);
    if (bias) a.add(new Vector3(Math.sin(i * 1.3), Math.sin(i * 2.1), Math.cos(i * 1.7)).multiplyScalar(0.3)).addScalar(bias);
    const read = (v: Vector3) => ({ x: v.x * k, y: (v.y * Math.sin(b) - v.z * Math.cos(b)) * k, z: (v.y * Math.cos(b) + v.z * Math.sin(b)) * k });
    m.orientation(beta, 0);
    if (i === Math.round(hz / 3)) m.calibrate();
    m.motion(t, 1 / hz, read(a), read(a.clone().add(new Vector3(0, 9.81, 0))), ios, turning(t));
    m.sample(t, 1 / hz, field);
    if (t > 0.95) shove += Math.max(0, field.y) / hz;
  }
  return { shots, shove };
}
const there = (size: number, out: number, hold: number, back: number) => (t: number) => size * (ease(t / out) - ease((t - out - hold) / back));

for (const ios of [true, false]) for (const hz of [60, 100]) {
  const name = `${ios ? 'iOS' : 'W3C'} at ${hz} Hz`;
  const still = (): [number, number] => [0, 0];
  test(`${name}: a throw at the hoop shoots on the way out, never on the way back`, () => {
    for (const rest of [30, 50, 75]) for (const size of [-38, -50, -70]) for (const back of [0.14, 0.22, 0.4]) for (const hold of [0, 0.05, 0.3]) {
      const label = `rest ${rest} size ${size} back ${back} hold ${hold}`;
      const { shots, shove } = wrist(ios, there(size, 0.18, hold, back), still, hz, rest);
      assert.equal(shots.length, 1, label);
      assert.ok(shots[0].t < 0.18, `${label} at ${shots[0].t}`);
      // 0.5 lifts the ball by 0.007 units, a quarter of a millimetre on the screen.
      assert.ok(shove < 0.5, `${label}: the ball jumped before the shot (${shove})`);
    }
    const both = wrist(ios, there(-45, 0.2, 0.05, 0.3), (t) => [0, there(0.1, 0.2, 0.05, 0.3)(t)], hz);
    assert.equal(both.shots.length, 1, 'arm lifting as well');
    assert.ok(both.shots[0].t < 0.2);
  });
  test(`${name}: harder throws are stronger, and go the way they are thrown`, () => {
    const s = (size: number, x = 0) => wrist(ios, there(size, 0.18, 0.05, 0.25), (t) => [there(x, 0.18, 0.05, 0.25)(t), 0], hz).shots[0];
    assert.ok(s(-70).strength > s(-35).strength * 1.5, `${s(-70).strength} ${s(-35).strength}`);
    assert.ok(s(-45, 0.08).side > 0.05, `right ${s(-45, 0.08).side}`);
    assert.ok(s(-45, -0.08).side < -0.05, `left ${s(-45, -0.08).side}`);
    assert.equal(s(-45).side, 0);
  });
  test(`${name}: dips, slow tilts and curling the phone back do not throw`, () => {
    assert.equal(wrist(ios, () => 0, (t) => [0, there(-0.12, 0.22, 0.05, 0.25)(t)], hz).shots.length, 0, 'down and back up');
    for (const [down, back] of [[0.18, 0.18], [0.3, 0.3], [0.2, 0.4]]) for (const hold of [0, 0.15]) {
      assert.equal(wrist(ios, () => 0, (t) => [0, there(-0.12, down, hold, back)(t)], hz).shots.length, 0, `dip ${down} ${hold} ${back}`);
    }
    assert.equal(wrist(ios, there(-35, 0.8, 0.1, 0.8), still, hz).shots.length, 0, 'slow tilt');
    for (const [high, time] of [[0.05, 0.2], [0.1, 0.3], [0.2, 0.5]]) {
      assert.equal(wrist(ios, () => 0, (t) => [0, there(high, time, 0.1, time)(t)], hz).shots.length, 0, `raised ${high} in ${time}`);
    }
    assert.equal(wrist(ios, there(-30, 0.3, 0.3, 0.3), still, hz).shots.length, 0, 'a brisk tilt away');
    assert.equal(wrist(ios, (t) => 80 * ease((t + 0.9) / 0.5) - 80 * ease(t / 0.55), still, hz).shots.length, 0, 'sitting up from lying back');
  });
}

test('two throws in a row are two shots, with nothing between', () => {
  const one = there(-45, 0.16, 0.05, 0.3);
  assert.equal(wrist(true, (t) => one(t) + one(t - 0.9), () => [0, 0]).shots.length, 2);
});

test('a whole run of shots counts every one, with imperfect sensors', () => {
  const still = (): [number, number] => [0, 0];
  for (const bias of [-0.08, 0.08]) for (const every of [0.9, 1.3, 2]) {
    const run = (f: (t: number) => number) => (t: number) => { let s = 0; for (let i = 0; i < 10; i++) s += f(t - i * every); return s; };
    const span = 3 + 10 * every;
    assert.equal(wrist(true, run(there(-45, 0.17, 0.05, 0.3)), still, 60, 50, span, bias).shots.length, 10, `throws ${every} ${bias}`);
  }
});

test('tilting away and tilting back pull the ball equally hard, by the real slope', () => {
  for (const tilt of [3, 8, 15, 30]) {
    const z = [-tilt, tilt].map((d) => {
      const p = new Phone(true);
      for (let i = 0; i < 120; i++) p.sample(new Vector3(), 50 + d * Math.min(1, i / 40));
      return p.field.z;
    });
    const slope = GRAVITY * Math.sin((tilt * Math.PI) / 180);
    assert.ok(Math.abs(z[0] + slope) < 0.05 && Math.abs(z[1] - slope) < 0.05, `${tilt}: ${z}`);
  }
});

test('a light throw counts, and the shot flies on even if the hand stays tipped', () => {
  for (const [size, out] of [[-30, 0.15], [-38, 0.18], [-50, 0.24]]) {
    assert.equal(wrist(true, there(size, out, 0.1, 0.35), () => [0, 0]).shots.length, 1, `${size} in ${out}`);
  }
  const p = new Phone(true);
  p.rest(1);
  p.snap(0.9);
  for (let i = 0; i < 40; i++) p.sample(new Vector3(0, 4, 0), 15);
  assert.ok(Math.abs(p.field.z) < 0.5, `pulled by ${p.field.z}`);
});

test('soon after any shake, a throw is one shot again, and a lift is none', () => {
  for (const axis of [0, 1]) for (const f of [3, 4, 5]) for (const cycles of [6, 6.5, 7.25]) for (const gap of [0.5, 1, 2.5]) for (const lift of [false, true]) {
    const length = cycles / f, start = length + gap;
    let t = 0, shots = 0;
    const m = new MotionInterpreter({ flick: () => { if (t > start - 0.05) shots++; }, shake() {} });
    const stroke = there(1, 0.18, 0.05, 0.3);
    const at = (s: number) => {
      const env = s <= 0 || s >= length ? 0 : Math.min(1, s * 8, (length - s) * 8);
      const shake = 0.05 * env * Math.sin(s * 2 * Math.PI * f);
      const b = ((50 - (lift ? 0 : 45 * stroke(s - start))) * Math.PI) / 180;
      return { b, p: new Vector3(axis ? 0 : shake, (axis ? shake : 0) + (lift ? 0.12 * stroke(s - start) : 0) + 0.14 * Math.sin(b), -0.14 * Math.cos(b)) };
    };
    for (let i = -60; i < (start + 1.5) * 60; i++) {
      t = i / 60;
      const { b, p } = at(t), e = 0.002;
      const a = at(t + e).p.add(at(t - e).p).addScaledVector(p, -2).divideScalar(e * e);
      const read = (v: Vector3) => ({ x: -v.x, y: -(v.y * Math.sin(b) - v.z * Math.cos(b)), z: -(v.y * Math.cos(b) + v.z * Math.sin(b)) });
      m.orientation((b * 180) / Math.PI, 0);
      if (i === -30) m.calibrate();
      m.motion(t + 5, 1 / 60, read(a), read(a.clone().add(new Vector3(0, 9.81, 0))), true);
    }
    assert.equal(shots, lift ? 0 : 1, `${lift ? 'lift' : 'throw'} ${gap}s after axis ${axis} at ${f}/s, ${cycles} cycles`);
  }
});

test('after a shot the phone has the ball back at the first hit, smoothly', () => {
  for (const hit of [0.2, 0.5, 0.9, 9]) {
    const p = new Phone(true);
    p.rest(1);
    p.snap(0.9);
    const from = p.t;
    let last = p.field.clone(), jump = 0, back = -1;
    for (let i = 0; i < 90; i++) {
      if (p.t - from >= hit) p.m.touched();
      p.sample(new Vector3(), 50, 25 * Math.min(1, i / 8)); // leaning right all along
      jump = Math.max(jump, p.field.distanceTo(last));
      last = p.field.clone();
      if (back < 0 && p.field.x > 4) back = p.t - from;
      if (p.t - from < hit && p.t - from < 1) assert.ok(Math.abs(p.field.x) < 1, 'a ball in flight is left alone');
    }
    assert.ok(jump < 2.2, `hit ${hit}: jumped by ${jump}`);
    if (hit < 1) assert.ok(back > 0 && back < Math.max(hit, 0.4) + 0.15, `hit ${hit}: back after ${back}`);
  }
});

/** A phone turned about its own axes, `turned(t)` in degrees, pivoting at the wrist. */
function twisted(turned: (t: number) => [number, number, number], x = 0, seconds = 0.6) {
  const w = new World(), rad = Math.PI / 180;
  let flicks = 0;
  const m = new MotionInterpreter({ flick: () => { flicks++; }, shake: () => assert.fail('shake') });
  const held = new Quaternion().setFromEuler(new Euler(50 * rad, 0, 0.7, 'ZXY'));
  const pose = (t: number) => {
    const [a, b, c] = turned(t - 2);
    return held.clone().multiply(new Quaternion().setFromEuler(new Euler(a * rad, b * rad, c * rad)));
  };
  const at = (t: number) => new Vector3(0, 0.1, 0).applyQuaternion(pose(t));
  let edge = Math.abs(x);
  for (let i = 0; i < (2 + seconds) * 60; i++) {
    const t = i / 60, e = 0.002, back = pose(t).invert(), k = new Euler().setFromQuaternion(pose(t), 'ZXY');
    const a = at(t + e).add(at(t - e)).addScaledVector(at(t), -2).divideScalar(e * e);
    const read = (v: Vector3) => { v.applyQuaternion(back); return { x: -v.x, y: -v.y, z: -v.z }; };
    m.orientation(k.x / rad, k.y / rad, k.z / rad);
    if (i === 20) m.calibrate();
    m.motion(t, 1 / 60, read(a.clone()), read(a.clone().add(new Vector3(0, 0, 9.81))), true);
    m.sample(t, 1 / 60, w.field);
    w.turn.copy(m.turn); w.twist.copy(m.twist); w.turning = m.turning;
    if (i === 118) { w.pos.x = x; w.vel.set(0, 0, 0); w.spin.set(0, 0, 0); }
    for (let j = 0; j < 4; j++) w.step();
    if (i > 118) edge = Math.max(edge, Math.abs(w.pos.x));
  }
  return { flicks, edge };
}

test('a twist throws the ball outwards and is no shot, while a crooked throw still is', () => {
  const quick = (size: number) => there(size, 0.12, 0, 0.12);
  for (const side of [1, -1]) {
    for (const size of [30, 50, 80]) assert.equal(twisted((t) => [0, 0, side * quick(size)(t)]).flicks, 0, `twist ${size}`);
    for (const size of [0, 20, 40, 60]) for (const axis of [1, 2]) {
      const f = there(1, 0.18, 0.05, 0.3);
      assert.equal(twisted((t) => [-45 * f(t), axis === 1 ? side * size * f(t) : 0, axis === 2 ? side * size * f(t) : 0], 0, 1).flicks, 1, `throw with twist ${size}`);
    }
    // The same either way round: the ball beside the wall it swings towards goes out to it.
    const flung = twisted((t) => [0, side * quick(60)(t), 0], side * 0.5).edge;
    assert.ok(flung > 0.65, `flung only to ${flung}`);
  }
  assert.ok(twisted((t) => [0, 0, 15 * ease(t / 0.6)], 0, 0.6).edge < 0.4, 'lining up is not disturbed');
});

test('a hand that thinks it is level moves nothing sideways, and a real lean still counts', () => {
  const lean = (gamma: number, setup?: (m: MotionInterpreter) => void) => {
    const m = new MotionInterpreter({ flick() {}, shake() {} });
    const f = new Vector3();
    for (let i = 0; i < 60; i++) { m.orientation(65, 0); m.sample(i / 60, 1 / 60, f); }
    m.calibrate();
    setup?.(m);
    for (let i = 60; i < 120; i++) { m.orientation(65, gamma); m.sample(i / 60, 1 / 60, f); }
    return Math.asin(f.x / f.length()) * 57.3;
  };
  const real = (gamma: number) => Math.asin(Math.cos(65 / 57.3) * Math.sin(gamma / 57.3)) * 57.3;
  for (const side of [1, -1]) {
    assert.equal(Math.abs(lean(side * 6)), 0, `${real(6)} degrees`);
    let last = 0;
    for (let g = 8; g <= 60; g += 2) { const now = lean(side * g) * side; assert.ok(now > last, `grows at ${g}`); last = now; }
    assert.ok(Math.abs(lean(side * 40) - real(side * 40)) < 0.3, 'a big one counts in full');
  }
  // Levelling by itself, the game is not fooled by a hand slightly askew; the button takes any pose.
  const askew = (byItself: boolean, gamma: number) => lean(0, (m) => {
    for (let i = 0; i < 60; i++) { m.orientation(65, gamma); m.motion(1 + i / 60, 1 / 60, { x: 0, y: 0, z: 0 }, null, false); }
    m.calibrate(byItself);
  });
  assert.equal(askew(true, 14), 0);
  assert.ok(Math.abs(askew(true, 40)) > 10 && Math.abs(askew(false, 14)) > 1);
});

test('the ball stays behind when the phone slides away under it', () => {
  const p = new Phone(true), w = new World();
  p.rest(1);
  for (let i = 0; i < 240; i++) w.step();
  let far = 0;
  for (let i = 0; i < 40; i++) { // 10 cm to the right in 0.3 s
    const x = i / 18;
    p.sample(new Vector3(x < 1 ? (0.1 / 0.09) * (60 * x - 180 * x * x + 120 * x ** 3) : 0, 0, 0));
    w.field.copy(p.field);
    for (let k = 0; k < 4; k++) w.step();
    far = Math.min(far, w.pos.x);
  }
  assert.ok(far < -0.4, `only ${far}`);
  assert.equal(p.flicks.length, 0);
});

test('a flick from a phone lying flat flies under upright gravity', () => {
  const p = new Phone(true);
  for (let i = 0; i < 90; i++) p.sample(new Vector3(), 50, 0);
  p.m.calibrate();
  for (let i = 0; i < 90; i++) p.sample(new Vector3(), 150, 5);
  assert.ok(p.field.z > 15, `lying back, the ball is on the glass: ${p.field.z}`);
  (p.m as unknown as { fire(t: number, v: number, s: number): void }).fire(p.t, 1, 0);
  p.sample(new Vector3(), 60, 0);
  assert.ok(p.field.y < -16 && p.field.z < 5.5, `${p.field.toArray()}`);
});

test('a hard snap counts even when it stops short of where the wind-up began', () => {
  const back = (t: number) => 50 * ease((t - 0.3) / 0.6) - 45 * ease((t - 0.95) / 0.16);
  assert.equal(wrist(true, back, () => [0, 0]).shots.length, 1);
});

test('a coin is tossed by a snap in any direction or a jerk upwards, once each, and not by moving the phone or a tap', () => {
  const tosses = (move: (p: Phone) => void) => {
    const p = new Phone(true);
    let n = 0;
    (p.m as unknown as { events: { toss: () => void } }).events.toss = () => { n++; };
    p.rest(1); move(p); p.rest(1);
    return n;
  };
  const turn = (p: Phone, size: number, roll: boolean) => {
    const from = p.beta, w = (Math.PI / 0.36) ** 2 * Math.abs(size) * (Math.PI / 180) * 0.13;
    for (let i = 1; i <= 22; i++) {
      const by = size * Math.sin((Math.PI * i) / 22);
      p.sample(new Vector3(0, 0, -Math.sign(size) * w * Math.sin((Math.PI * i) / 22)), roll ? from : from + by, roll ? by : 0);
    }
    p.beta = from;
  };
  assert.equal(tosses((p) => p.stroke(0.9)), 1, 'top away, as a shot');
  assert.equal(tosses((p) => turn(p, 50, false)), 1, 'top towards the player');
  assert.equal(tosses((p) => turn(p, 50, true)), 1, 'a turn of the wrist');
  assert.equal(tosses((p) => p.lift(1)), 1, 'jerked upwards');
  assert.equal(tosses((p) => p.lift(0.4)), 0, 'moved about');
  assert.equal(tosses((p) => turn(p, 14, false)), 0, 'tilted a little');
  assert.equal(tosses((p) => p.sample(new Vector3(0, 0, -5))), 0, 'tapped');
});

/** Hold still at this pitch for a while; the times at which the game levelled itself, and the biggest jump in the field. */
function hold(p: Phone, beta: number, seconds: number, gamma = 0, busy = false, wobble = 0): { at: number[]; jump: number } {
  const at: number[] = [], from = p.beta, start = p.t, was = new Vector3();
  let jump = 0;
  for (let i = 1; i <= seconds * HZ; i++) {
    p.beta = from + (beta - from) * ease(i / 20) + wobble * Math.sin(i * 0.11);
    was.copy(p.field);
    p.sample(new Vector3(), p.beta, gamma * ease(i / 20));
    if (i > 40) jump = Math.max(jump, was.distanceTo(p.field));
    if (p.m.relevel(p.t, busy)) at.push(p.t - start);
  }
  p.beta = beta;
  return { at, jump };
}

test('held very differently and kept still, the phone becomes level by itself, smoothly', () => {
  for (const to of [15, 85]) {
    const p = new Phone(true);
    hold(p, 50, 2);
    const { at, jump } = hold(p, to, 4, 0, false, 1);
    assert.equal(at.length, 1, `${to}: ${at}`);
    assert.ok(at[0] > 1.5 && at[0] < 2.4, `${at}`);
    assert.ok(p.field.angleTo(NEUTRAL_DOWN) < 0.06, `${p.field.toArray()}`);
    assert.ok(jump < GRAVITY * 0.06, `jumped by ${jump}`);
  }
});

test('small tilts, short ones, a restless hand and a shot in the air never level the phone', () => {
  const small = new Phone(true);
  assert.deepEqual(hold(small, 50 - 20, 6).at, []);
  const short = new Phone(true);
  for (let i = 0; i < 5; i++) assert.deepEqual([...hold(short, 15, 1.2).at, ...hold(short, 50, 1.2).at], []);
  assert.deepEqual(hold(new Phone(true), 15, 6, 0, false, 9).at, []);
  const busy = new Phone(true);
  assert.deepEqual(hold(busy, 15, 6, 0, true).at, []);
  assert.equal(hold(busy, 15, 0.5).at.length, 1);
});

test('read from the turning sensor, the same throws count, sooner, and nothing else does', () => {
  const still = (): [number, number] => [0, 0];
  for (const hz of [60, 100]) for (const size of [-35, -45, -70]) {
    const pitch = there(size, 0.17, 0.05, 0.3);
    const [old, now] = [null, 0].map((crook) => wrist(true, pitch, still, hz, 50, 3, 0, crook).shots);
    assert.equal(old.length, 1);
    assert.equal(now.length, 1);
    assert.ok(now[0].t < old[0].t - 0.01, `${now[0].t} ${old[0].t}`);
    assert.ok(Math.abs(now[0].strength / old[0].strength - 1) < 0.2, `${now[0].strength} ${old[0].strength}`);
    assert.equal(now[0].side, 0);
    assert.equal(now[0].curl, 0);
  }
  const run = (t: number) => { let s = 0; for (let i = 0; i < 10; i++) s += there(-45, 0.17, 0.05, 0.3)(t - i * 0.9); return s; };
  assert.equal(wrist(true, run, still, 60, 50, 12, 0.08, 0).shots.length, 10);
  for (const calm of [there(-35, 0.8, 0.1, 0.8), there(-30, 0.3, 0.3, 0.3), there(40, 0.17, 0.4, 0.8)]) assert.equal(wrist(true, calm, still, 60, 50, 3, 0, 0).shots.length, 0);
  for (const high of [0.1, -0.12]) assert.equal(wrist(true, () => 0, (t) => [0, there(high, 0.22, 0.05, 0.3)(t)], 60, 50, 3, 0, 0).shots.length, 0);
});

test('read from the turning sensor, a clear twist steers and spins the ball a little, and a small one does nothing', () => {
  const shot = (crook: number) => wrist(true, there(-45, 0.17, 0.05, 0.3), () => [0, 0], 60, 50, 3, 0, crook).shots[0];
  for (const c of [0.1, -0.1, 0.18]) { assert.equal(shot(c).side, 0); assert.equal(shot(c).curl, 0); }
  assert.ok(shot(0.5).side > 0.08 && shot(0.5).curl !== 0, `right ${shot(0.5).side}`);
  assert.ok(shot(-0.5).side < -0.08, `left ${shot(-0.5).side}`);
  assert.ok(shot(2).side <= 0.2 && Math.abs(shot(2).curl) <= 6);
});
