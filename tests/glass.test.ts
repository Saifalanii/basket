import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { GIVES, WORN, NARROWER, PANES, PAPER, ShatterSession, STRONG } from '../src/game/glass.ts';
import { LEAP, TideSession, PUSH } from '../src/game/tide.ts';
import { World } from '../src/physics/world.ts';
import { BALL_R, CASE, RIM, ROOM, waterAt, waterOver } from '../src/physics/dimensions.ts';

const run = () => { const s = new TideSession(); s.tick(2); return s; };
/** One more shot, so that it can crack the glass. */
const shoot = (s: ShatterSession) => { s.miss({ near: false, hint: null }); s.tick(1); s.attempt(); };
const thin = () => { const s = new ShatterSession(); s.attempt(); return s; };
const swish = (s: TideSession | ShatterSession) => { s.attempt(); return s.basket({ kind: 'swish', flicked: true } as never); };

test('soft hits leave the glass whole and hard ones crack it', () => {
  const s = thin();
  assert.equal(s.hit(STRONG - 0.1), null);
  assert.equal(s.hit(STRONG + 0.1), 'crack');
  assert.equal(s.cracks, 1);
});

test('however often a shot strikes, that is one crack, and a ball that only rolls about cracks nothing', () => {
  const s = thin();
  assert.equal(s.hit(8), 'crack');
  s.tick(1);
  assert.equal(s.hit(8), null);
  s.miss({ near: false, hint: null });
  assert.equal(s.hit(20), null);
  s.attempt();
  assert.equal(s.hit(8), 'crack');
});

test('the last crack brings it all down and ends the game', () => {
  const s = thin();
  for (let i = 1; i < PANES; i++) { assert.equal(s.hit(8), 'crack'); assert.equal(s.over, false); shoot(s); }
  assert.equal(s.hit(8), 'smash');
  assert.equal(s.over, true);
  assert.equal(s.hit(8), null);
});

test('a miss makes the water leap up, once', () => {
  const s = run(), before = s.water, miss = { near: false, hint: null };
  s.attempt();
  s.miss(miss);
  s.miss(miss);
  assert.ok(Math.abs(s.water - before - LEAP) < 1e-9);
});

test('the glass gets thinner with every shot, in or not, until a touch cracks it', () => {
  const s = thin();
  assert.equal(s.stands, STRONG);
  shoot(s);
  const missed = s.stands;
  assert.ok(missed < STRONG);
  s.basket({ kind: 'swish', flicked: true } as never);
  s.attempt();
  assert.ok(s.stands < missed);
  for (let i = 0; i < 40; i++) shoot(s);
  assert.ok(s.stands < 0.5 && s.stands > 0.2, `${s.stands}`);
  assert.equal(s.hit(0.5, true), null, 'brushed on the way up');
  assert.equal(s.hit(0.5), 'crack');
});

test('after twenty shots the glass is paper thin', () => {
  const s = thin();
  for (let i = 1; i < PAPER; i++) { assert.equal(s.paper, false); shoot(s); }
  assert.equal(s.paper, true);
});

test('when the case falls apart the ball falls too, wherever it is, and the next game starts whole', () => {
  CASE.foot = CASE.shallow;
  for (const [x, y, z, vx, vz] of [[0.7, 1.2, -0.3, 6, 3], [0, 0.3, -1.4, 0, 0], [0, 1, -1.8, 0, -6], [0, -1, -0.2, 0, 8]]) {
    const w = new World();
    w.pos.set(x, y, z);
    w.vel.set(vx, 1, vz);
    w.shatter();
    for (let i = 0; i < 240 * 3; i++) w.step();
    assert.ok(w.pos.y < ROOM.floor + BALL_R + 0.5 && w.pos.y > ROOM.floor - CASE.shallow, `${w.pos.toArray()}`);
    w.setSea(false);
    assert.ok(!w.open && w.pos.x === 0);
  }
  CASE.foot = CASE.deep;
});

test('when the glass is gone the ball rolls away to the side, however the phone is held', () => {
  CASE.foot = CASE.shallow;
  for (const [x, z, fx, fz] of [[0.5, -1.8, -4, -6], [-0.4, -0.3, 4, 5], [0, -1, 0, -8], [0.3, -1.9, 0, 0]]) {
    const w = new World();
    w.pos.set(x, 0.8, z);
    w.vel.set(0, 1, -5);
    w.field.x = fx; w.field.z = fz;
    w.shatter();
    let back = 0;
    for (let i = 0; i < 240 * 2.5; i++) { w.step(); if (i > 240) back = Math.min(back, w.pos.z); }
    assert.ok(Math.abs(w.pos.x) > 1.6, `${w.pos.toArray()}`);
    if (x) assert.equal(Math.sign(w.pos.x), Math.sign(x));
    assert.ok(back > -0.9, `${back}`);
  }
  CASE.foot = CASE.deep;
});

test('the water rises, faster after every basket, and a basket pushes it down', () => {
  const s = run();
  s.tick(8);
  const high = s.water, left = s.left;
  swish(s);
  assert.ok(Math.abs(high - s.water - PUSH.swish) < 1e-9 || s.water === 0);
  s.water = high;
  assert.ok(s.left < left);
});

test('the round ends when the water is there, but a ball in the air can still save it', () => {
  const s = run();
  s.attempt();
  for (let i = 0; i < 40; i++) s.tick(1);
  assert.equal(s.over, false);
  assert.equal(s.left, 0);
  assert.equal(s.basket({ kind: 'rim', flicked: true } as never)?.saved, true);
  assert.equal(s.over, false);
  for (let i = 0; i < 40; i++) s.tick(1);
  assert.ok(s.over && s.drowned);
  const t = run();
  t.attempt();
  for (let i = 0; i < 40; i++) t.tick(1);
  t.miss({ near: false, hint: null });
  assert.ok(t.over && t.drowned);
});

test('there is no clock', () => assert.equal(run().timeLeft, null));

/** The sea with the water this far up. */
const sea = (part: number) => { const w = new World(); w.setSea(true); w.water = waterAt(part); return w; };

test('on the sea the ball bounces once and then lies in the water, on any phone and however high the water', () => {
  const was = ROOM.floor;
  for (const floor of [-2.17, -1.6, -1.39]) for (const part of [0, 0.5, 1]) {
    ROOM.floor = floor;
    const w = sea(part), tops: number[] = [], over = () => w.pos.y - ROOM.floor - w.water;
    w.pos.set(0.1, RIM.y + 0.3, RIM.z);
    let up = false;
    w.onStep = () => { if (up && w.vel.y <= 0) tops.push(over()); up = w.vel.y > 0; };
    for (let i = 0; i < 240 * 6; i++) { w.field.set(0, -20, -6); w.step(); }
    assert.ok(tops[0] > 0.3 && tops[0] < 1.4, `one bounce: ${tops[0]} at ${part} on ${floor}`);
    assert.ok(Math.max(...tops.slice(1)) < BALL_R, `then it floats: ${tops}`);
    assert.ok(Math.abs(over()) < BALL_R && w.pos.z > -0.75, `lies at ${over()}, ${w.pos.z}`);
  }
  ROOM.floor = was;
});

test('every dive into the sea splashes: the first, and the one after which the ball stays', () => {
  const w = sea(0), dives: boolean[] = [];
  w.onImpact = (hit) => { if (hit.surface === 'shell' && hit.normal.y > 0.7) dives.push(w.lies); };
  for (let shot = 0; shot < 3; shot++) {
    w.pos.set(0, RIM.y + 0.3, RIM.z); w.vel.set(0, 0, 0);
    if (shot) w.launch(new Vector3(0, 1, 0), 0.02);
    for (let i = 0; i < 240 * 4; i++) w.step();
  }
  assert.deepEqual(dives, [false, true, false, true, false, true]);
});

test('in Shatter the ring gets narrower every few baskets, down to a ring that a ball still fits through well', () => {
  const s = new ShatterSession();
  const rings = [s.ring];
  for (let i = 1; i <= NARROWER * 6; i++) {
    const award = swish(s)!;
    if (award.narrower) { assert.equal(i % NARROWER, 0); rings.push(s.ring); }
  }
  assert.equal(rings.length, 3);
  rings.forEach((r, i) => assert.ok(!i || r < rings[i - 1]));
  assert.ok(rings[2] > BALL_R * 1.35);
  assert.equal(new ShatterSession().ring, rings[0], 'the next game starts wide');
});

test('High Tide ends, even for a player who never misses', () => {
  const s = new TideSession();
  let time = 0;
  for (; !s.over && time < 300; time += 0.9) { swish(s); s.tick(0.9); }
  assert.ok(time > 25 && time < 60, `${time}`);
});

test('once the hoop has gone under, the ball floats over it', () => {
  const w = sea(1);
  w.water = waterOver();
  w.drowned = true;
  for (let i = 0; i < 240 * 4; i++) w.step();
  const above = w.pos.y - ROOM.floor - w.water;
  assert.ok(above > 0 && above < BALL_R, `floats at ${above}`);
});

test('no ball is fast enough to go down to the bottom', () => {
  for (const speed of [6, 12, 20]) {
    const w = sea(0);
    w.vel.set(0, -speed, 0);
    let low = 9;
    for (let i = 0; i < 240 * 4; i++) { w.step(); low = Math.min(low, w.pos.y - ROOM.floor - w.water); }
    assert.ok(low > -1.2, `${speed} goes to ${low}`);
  }
});

test('a ball that drops through the net comes back to where it can be shot', () => {
  for (const part of [0, 1]) for (const [x, vz] of [[0, 0], [0.12, 0], [-0.12, 0.3], [0, -0.3]]) {
    const w = sea(part);
    w.pos.set(x, RIM.y + 0.3, RIM.z);
    w.vel.set(0, -1.5, vz);
    for (let i = 0; i < 240 * 5; i++) w.step();
    assert.ok(Math.abs(w.pos.x) < 0.3 && w.pos.z > RIM.z + 0.4, `${w.pos.toArray()}`);
  }
});

test('Shatter ends, even for a player who never misses, and a shot makes one crack at most', () => {
  const s = new ShatterSession();
  let shots = 0;
  for (; !s.over && shots < 200; shots++) { swish(s); const before = s.cracks; s.wear(); s.wear(); assert.ok(s.cracks <= before + 1); }
  assert.equal(shots, WORN + (PANES - 1) * GIVES);
  assert.equal(s.cracks, PANES);
});

test('after a basket in High Tide a wave takes the ball to one side, a tilt brings it back sooner, and the wave passes', () => {
  const far = (tilt: number, seconds: number) => {
    const w = sea(0.3), ways: number[] = [];
    w.onWave = (way) => ways.push(way);
    w.pos.set(0, RIM.y - 0.3, RIM.z);
    w.vel.y = -3;
    w.bounceAside(1, () => 0.5);
    for (let i = 0; i < 240 * seconds; i++) { w.field.x = tilt * Math.max(-5, Math.min(5, -9 * w.pos.x - 4 * w.vel.x)); w.step(); }
    assert.equal(ways.length, 1);
    return ways[0] * w.pos.x;
  };
  assert.ok(far(0, 0.8) > 0.2 && far(0, 0.8) < 0.6, `to one side: ${far(0, 0.8)}`);
  assert.ok(far(1, 0.8) < far(0, 0.8) * 0.6, `with a tilt: ${far(1, 0.8)}`);
  assert.ok(Math.abs(far(0, 5)) < 0.05, `passed: ${far(0, 5)}`);
});
