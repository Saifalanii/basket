import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LEAP, GlassSession, PANES, PUSH, STRONG } from '../src/game/glass.ts';
import { World } from '../src/physics/world.ts';
import { BALL_R, WATER, MAT, RIM, ROOM } from '../src/physics/dimensions.ts';

const run = () => { const s = new GlassSession(); s.tick(2); return s; };
const swish = (s: GlassSession) => { s.attempt(); return s.basket({ kind: 'swish', flicked: true } as never); };

test('soft hits leave the glass whole and hard ones crack it', () => {
  const s = run();
  assert.equal(s.hit(STRONG - 0.1), null);
  assert.equal(s.hit(STRONG + 0.1), 'crack');
  assert.equal(s.cracks, 1);
});

test('one blow that strikes twice is one crack', () => {
  const s = run();
  s.hit(8);
  assert.equal(s.hit(8), null);
  s.tick(1);
  assert.equal(s.hit(8), 'crack');
});

const smash = (s: GlassSession) => { for (let i = 0; i < PANES; i++) { s.hit(8); s.tick(1); } };

test('the last crack breaks the glass, and from then on points count double', () => {
  const s = run(), whole = run();
  for (let i = 1; i < PANES; i++) { assert.equal(s.hit(8), 'crack'); s.tick(1); }
  assert.equal(s.hit(8), 'smash');
  assert.equal(s.over, false);
  s.tick(1);
  assert.equal(s.hit(8), null);
  const award = swish(s)!;
  assert.equal(award.doubled, true);
  assert.equal(award.points, 2 * swish(whole)!.points);
});

test('whole glass gives the ball back from the water, which leaps up; without glass that is the end', () => {
  const s = run(), before = s.water;
  assert.equal(s.overboard(), true);
  assert.ok(Math.abs(s.water - before - LEAP) < 1e-9);
  smash(s);
  assert.equal(s.overboard(), false);
  assert.equal(s.over, true);
  assert.equal(s.drowned, false);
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

const beside = (open: boolean) => {
  const w = new World();
  w.setMat(true);
  w.open = open;
  w.pos.set(MAT.x + 0.24, ROOM.floor + 0.5, -0.8);
  w.vel.x = 0.3;
  let lost = 0;
  w.onLost = () => { lost++; };
  for (let i = 0; i < 240 * 3; i++) w.step();
  return { w, lost };
};

test('a ball that misses the trampoline is lost once and then floats, glass or no glass', () => {
  for (const open of [false, true]) {
    const { w, lost } = beside(open);
    assert.equal(lost, 1);
    assert.equal(w.afloat, true);
    const above = w.pos.y - ROOM.floor - w.water;
    if (Math.abs(w.pos.x) < 1) assert.ok(above > 0 && above < BALL_R, `floats at ${above}`);
    assert.ok(Math.abs(w.pos.x) > MAT.x + 0.1, 'not through the trampoline');
    w.setMat(true);
    assert.ok(!w.lost && !w.afloat && !w.open && w.pos.y > ROOM.floor);
  }
});

test('the blow that breaks the glass does not carry the ball off', () => {
  for (const [x, y, z, vx, vz] of [[-0.75, 0.3, -0.5, 6, 0], [0.7, 1.2, -0.3, -3, 5], [0, -0.8, -0.23, 1, -6]]) {
    const w = new World();
    w.setMat(true);
    w.pos.set(x, y, z);
    w.vel.set(vx, 1, vz);
    w.shatter();
    for (let i = 0; i < 240 * 5; i++) w.step();
    assert.equal(w.lost, false);
  }
});

test('on the trampoline the ball settles just under the net and never stops, on any phone', () => {
  const was = ROOM.floor;
  for (const floor of [-2.17, -1.6, -1.39]) for (const drop of [0.4, 1.4]) {
    ROOM.floor = floor;
    const w = new World();
    w.setMat(true);
    w.pos.set(0.3, ROOM.floor + MAT.stand + 0.35 + drop, -0.9);
    const tops: number[] = [];
    let up = false;
    w.onStep = () => { if (up && w.vel.y <= 0) tops.push(w.pos.y); up = w.vel.y > 0; };
    for (let i = 0; i < 240 * 20; i++) w.step();
    const late = tops.slice(-5);
    assert.ok(tops.length > 15);
    assert.ok(Math.max(...late) - Math.min(...late) < 0.1, `steady: ${late}`);
    assert.ok(late[0] > RIM.y - 0.9 && late[0] < RIM.y - 0.45, `height ${late[0]}`);
  }
  ROOM.floor = was;
});

test('the water throws the ball back onto the trampoline from either side', () => {
  for (const [x, z] of [[MAT.x + 0.24, -0.8], [-MAT.x - 0.24, -0.5]]) {
    const w = new World();
    w.setMat(true);
    w.pos.set(x, ROOM.floor + 0.5, z);
    let burns = 0, back = false;
    w.onWater = () => { burns++; back = true; };
    w.onStep = () => { if (back) { back = false; w.throwBack(); } };
    for (let i = 0; i < 240 * 5; i++) w.step();
    assert.equal(burns, 1);
    assert.ok(!w.lost && Math.abs(w.pos.x) < MAT.x && w.pos.y > ROOM.floor + MAT.stand - 0.2);
  }
});

test('when the trampoline goes under, the ball floats over it', () => {
  const w = new World();
  w.setMat(true);
  w.water = WATER.over;
  w.drowned = true;
  for (let i = 0; i < 240 * 3; i++) w.step();
  assert.ok(w.afloat && w.pos.y > ROOM.floor + WATER.over);
});

test('no ball is fast enough to go through the trampoline', () => {
  for (const speed of [6, 12, 20]) {
    const w = new World();
    w.setMat(true);
    w.vel.set(0, -speed, 0);
    for (let i = 0; i < 240 * 4; i++) w.step();
    assert.equal(w.lost, false);
  }
});
