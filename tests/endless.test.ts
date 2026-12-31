import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Vector3 } from 'three';
import { EndlessSession, FIRST_STEP, LIVES } from '../src/game/endless.ts';
import { flickVelocity } from '../src/game/launch.ts';
import { Progress } from '../src/game/progress.ts';
import { ShotTracker, type ShotKind } from '../src/game/shot.ts';
import { BALL_R, BOARD, RIM, ROOM, sideAt } from '../src/physics/dimensions.ts';
import { MAX_REACH, World } from '../src/physics/world.ts';

const make = (s: EndlessSession, kind: ShotKind) => { s.attempt(); return s.basket({ kind, rimHits: 0, boardHits: 0, ceiling: false, flicked: true })!; };
const miss = (s: EndlessSession) => { s.attempt(); s.miss({ near: false, hint: null }); };

test('Endless: each miss costs a life, a swish wins one back, and never more than the first few', () => {
  const s = new EndlessSession();
  assert.ok(!make(s, 'swish').life);
  assert.equal(s.lives, LIVES);
  miss(s); miss(s);
  assert.ok(!make(s, 'rim').life);
  assert.ok(make(s, 'swish').life);
  assert.equal(s.lives, LIVES - 1);
  for (let i = 0; i < LIVES - 1; i++) { assert.ok(!s.over); miss(s); }
  assert.ok(s.over);
  assert.equal(s.result, 3);
});

test('Endless: the hoop starts to slide, then goes further or faster each time', () => {
  const s = new EndlessSession();
  let last = s.slide, told = 0;
  assert.equal(last[0], 0);
  for (let i = 1; i <= 60; i++) {
    const { faster } = make(s, 'rim');
    if (i === FIRST_STEP) assert.equal(faster, 1);
    if (!faster) { assert.deepEqual(s.slide, last); continue; }
    told++;
    assert.ok(s.slide[0] > last[0] || s.slide[1] < last[1]);
    last = s.slide;
  }
  assert.equal(told, 6);
  assert.ok(last[0] <= MAX_REACH);
});

test('the board has room to slide', () => {
  assert.ok(0.72 + MAX_REACH < sideAt(BOARD.z));
});

test('a sliding hoop scores, stays in bounds, and comes back to the middle', () => {
  const w = new World();
  let baskets = 0, widest = 0;
  const t = new ShotTracker({ attempt() {}, basket() { baskets++; }, miss() {} });
  w.onImpact = (h) => t.impact(h);
  w.onStep = (x, d) => t.step(x, d);
  w.slideHoop(MAX_REACH, 2.7);
  for (let i = 0; i < 240 * 90; i++) {
    w.step();
    widest = Math.max(widest, Math.abs(RIM.x));
    assert.ok(Number.isFinite(w.pos.x) && Math.abs(w.pos.x) < sideAt(w.pos.z) - BALL_R * 0.8 && w.pos.y > ROOM.floor, `step ${i}`);
    if (i % 480 === 0) { t.launched(); w.launch((p, v) => flickVelocity(p, new Vector3(0, -18, 0), 1, 0, 'medium', v)); }
  }
  assert.ok(baskets > 5, `${baskets} baskets`);
  assert.ok(widest > MAX_REACH * 0.98);
  w.slideHoop(0, 0);
  for (let i = 0; i < 240 * 10; i++) w.step();
  assert.equal(RIM.x, 0);
});

test('a best streak from the old Endless is not kept as a score; a new best is', () => {
  const m = new Map([['pocket-hoops:v1', '{"best":{"endless":12,"classic":30},"totals":{"bestStreak":12}}']]);
  const store = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
  const p = new Progress(store);
  assert.deepEqual([p.data.best.endless, p.data.best.classic, p.data.totals.bestStreak], [0, 30, 12]);
  const s = new EndlessSession();
  for (let i = 0; i < 7; i++) make(s, 'rim');
  p.record(s);
  assert.equal(new Progress(store).data.best.endless, 7);
});
