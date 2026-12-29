import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Vector3 } from 'three';
import { gravityFromOrientation, MotionInterpreter, NEUTRAL_DOWN } from '../src/input/interpreter.ts';
import { learnFlick } from '../src/input/learner.ts';
import { flickVelocity } from '../src/game/launch.ts';
import { ShotTracker } from '../src/game/shot.ts';
import { GRAVITY } from '../src/physics/dimensions.ts';
import { World } from '../src/physics/world.ts';

const HZ = 60;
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
  sample(a: Vector3, turn = 0, beta = this.beta, gamma = 0): void {
    gravityFromOrientation(beta, gamma, this.g);
    const s = this.ios ? -1 : 1;
    // Specification: a - g. iOS reports the negative of both readings.
    const acc = { x: a.x * s, y: a.y * s, z: a.z * s };
    const inc = { x: (a.x - this.g.x * 9.81) * s, y: (a.y - this.g.y * 9.81) * s, z: (a.z - this.g.z * 9.81) * s };
    this.t += 1 / HZ;
    this.m.orientation(beta, gamma);
    // The user-agent guess is deliberately wrong: the data must settle the sign.
    this.m.motion(this.t, 1 / HZ, acc, inc, turn, !this.ios);
    this.m.sample(this.t, 1 / HZ, this.field);
  }
  rest(s: number): void { for (let i = 0; i < s * HZ; i++) this.sample(new Vector3()); }
  /** A stroke along world up reaching `speed` m/s and braking again. */
  stroke(speed: number, duration = 0.12, lean = 0): void {
    gravityFromOrientation(this.beta, 0, this.g);
    const dir = this.g.clone().negate();
    dir.x += lean;
    const n = Math.round(duration * HZ);
    const peak = (speed * Math.PI) / (2 * duration);
    for (const s of [1, -1]) for (let i = 0; i < n; i++) this.sample(dir.clone().multiplyScalar(s * peak * Math.sin((Math.PI * (i + 0.5)) / n)), 200);
  }
}

for (const ios of [true, false]) {
  const name = ios ? 'iOS sign convention' : 'W3C sign convention';

  test(`${name}: neutral pose, then tilting right rolls right`, () => {
    const p = new Phone(ios);
    p.rest(0.5);
    assert.ok(p.field.clone().normalize().angleTo(NEUTRAL_DOWN) < 0.01);
    for (let i = 0; i < 40; i++) p.sample(new Vector3(), 0, 50, 25);
    assert.ok(p.field.x > 1.5, `field.x ${p.field.x}`);
    assert.ok(Math.abs(p.field.length() - GRAVITY) < 0.2);
  });

  test(`${name}: one upward stroke is one flick, scaled by speed`, () => {
    const p = new Phone(ios);
    p.stroke(0.9); p.rest(1);
    assert.equal(p.flicks.length, 1);
    p.stroke(1.7); p.rest(1);
    assert.equal(p.flicks.length, 2);
    assert.ok(p.flicks[0].strength > 0.7 && p.flicks[0].strength < 1.3, String(p.flicks[0].strength));
    assert.ok(p.flicks[1].strength > p.flicks[0].strength * 1.5);
    assert.equal(p.shakes.length, 0);
  });

  test(`${name}: lowering the phone, a flick and its return stroke, and jitter`, () => {
    const p = new Phone(ios);
    p.stroke(-0.9); p.rest(1);
    assert.equal(p.flicks.length, 0, 'a downward move is not a flick');
    p.stroke(0.9); p.stroke(-0.8, 0.16); p.rest(1);
    assert.equal(p.flicks.length, 1, 'the return stroke must not fire again');
    for (let i = 0; i < 300; i++) p.sample(new Vector3(Math.sin(i), Math.cos(i * 1.7), Math.sin(i * 2.3)).multiplyScalar(1.4), 40);
    assert.equal(p.flicks.length, 1, 'hand tremor is ignored');
    assert.equal(p.shakes.length, 0);
  });

  test(`${name}: a side-to-side shake is one shake per burst and never a flick`, () => {
    const p = new Phone(ios);
    for (let i = 0; i < 0.6 * HZ; i++) p.sample(new Vector3(24 * Math.sin(i * 2 * Math.PI * 4 / HZ), 0, 0), 150);
    p.rest(1);
    assert.equal(p.flicks.length, 0);
    assert.equal(p.shakes.length, 1);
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
    for (let i = 0; i < 60; i++) p.sample(new Vector3(), 0, 50 + drift);
    const w = new World();
    let kind = '';
    const t = new ShotTracker({ attempt() {}, basket: (b) => { kind ||= b.kind; }, miss: () => { kind ||= 'miss'; } });
    w.onImpact = (h) => t.impact(h);
    w.onStep = (x, d) => t.step(x, d);
    w.field.copy(p.field);
    for (let i = 0; i < 600; i++) w.step();
    t.launched();
    w.launch(flickVelocity(w.pos, p.m.aim, 1, 0, 'medium'));
    for (let i = 0; i < 1500 && !kind; i++) w.step();
    assert.notEqual(kind, 'miss', `drift ${drift}`);
  }
});

test('works however the phone is held, including lying back', () => {
  for (const beta of [5, 30, 85, 120, 160]) {
    const p = new Phone(true);
    p.beta = beta;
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
    p.stroke(0.9);
    assert.equal(p.flicks.length, 1);
    p.sample(new Vector3(), 0, 50, twist);
    for (let i = 0; i < 40; i++) p.sample(new Vector3(), 0, 50, twist);
    const sideways = Math.abs(p.field.x) / p.field.length();
    assert.ok(sideways < 0.25, `twist ${twist} leans the ball ${sideways}`);
  }
});

test('the game learns a player\'s own flick within a few shots', () => {
  for (const speed of [0.55, 1.5]) {
    const p = new Phone(true);
    const habit = { flickSpeed: null, flickSlant: 0, flickShots: 0 };
    let raw = 0, slant = 0;
    const m = p.m as unknown as { events: { flick: (...a: number[]) => void } };
    m.events.flick = (strength, side, r, s) => { p.flicks.push({ strength, side, t: p.t }); raw = r; slant = s; };
    for (let i = 0; i < 12; i++) {
      p.stroke(speed, 0.12, 0.3); p.rest(1);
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
