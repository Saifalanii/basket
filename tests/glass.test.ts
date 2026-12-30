import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PANES, ShatterSession, STRONG } from '../src/game/glass.ts';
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

test('the glass gets thinner with every basket, but not without end', () => {
  const s = thin();
  swish(s);
  assert.ok(s.stands < STRONG);
  for (let i = 0; i < 80; i++) swish(s);
  assert.ok(s.stands > 1);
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

test('on the sea the ball settles just under the net and never stops, on any phone and however high the water', () => {
  const was = ROOM.floor;
  for (const floor of [-2.17, -1.6, -1.39]) for (const part of [0, 0.5, 1]) {
    ROOM.floor = floor;
    const w = sea(part), tops: number[] = [];
    w.pos.set(0.3, ROOM.floor + w.water + BALL_R + 0.5, -0.9);
    let up = false;
    w.onStep = () => { if (up && w.vel.y <= 0) tops.push(w.pos.y); up = w.vel.y > 0; };
    for (let i = 0; i < 240 * 20; i++) w.step();
    const late = tops.slice(-5);
    assert.ok(tops.length > 15);
    assert.ok(Math.max(...late) - Math.min(...late) < 0.1, `steady: ${late}`);
    assert.ok(late[0] > RIM.y - 0.9 && late[0] < RIM.y - 0.2, `height ${late[0]} at ${part} on ${floor}`);
  }
  ROOM.floor = was;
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
