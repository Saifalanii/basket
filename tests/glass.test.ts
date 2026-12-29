import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GlassSession, PANES } from '../src/game/glass.ts';
import { World } from '../src/physics/world.ts';
import { RIM, ROOM } from '../src/physics/dimensions.ts';

const run = () => { const s = new GlassSession(); s.tick(2); return s; };
const swish = (s: GlassSession) => { s.attempt(); return s.basket({ kind: 'swish', flicked: true } as never); };

test('soft hits leave the glass whole and hard ones crack it', () => {
  const s = run();
  assert.equal(s.hit(s.limit - 0.1), null);
  assert.equal(s.hit(s.limit + 0.1), 'crack');
  assert.equal(s.cracks, 1);
});

test('one blow that strikes twice is one crack', () => {
  const s = run();
  s.hit(8);
  assert.equal(s.hit(8), null);
  s.tick(1);
  assert.equal(s.hit(8), 'crack');
});

test('the last crack breaks the glass and ends the game', () => {
  const s = run();
  for (let i = 1; i < PANES; i++) { assert.equal(s.hit(8), 'crack'); assert.equal(s.over, false); s.tick(1); }
  assert.equal(s.hit(8), 'smash');
  assert.equal(s.over, true);
  s.tick(1);
  assert.equal(s.hit(8), null);
});

test('a swish mends one crack, and there is nothing to mend on whole glass', () => {
  const s = run();
  assert.ok(!swish(s)?.mended);
  s.hit(8);
  assert.equal(swish(s)?.mended, true);
  assert.equal(s.cracks, 0);
});

test('there is no clock, and the glass weakens as points come in, to a limit', () => {
  const s = run();
  assert.equal(s.timeLeft, null);
  const before = s.limit;
  s.score = 20;
  assert.ok(s.limit < before);
  s.score = 9999;
  assert.ok(s.limit >= 2);
});

test('on the trampoline the ball settles just under the net and never stops, on any phone', () => {
  const was = ROOM.floor;
  for (const floor of [-1.87, -1.3]) for (const drop of [0.4, 1.4]) {
    ROOM.floor = floor;
    const w = new World();
    w.springy = true;
    w.pos.set(0.3, ROOM.floor + 0.35 + drop, -0.9);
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
