import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GlassSession, PANES, STRONG } from '../src/game/glass.ts';
import { World } from '../src/physics/world.ts';
import { MAT, RIM, ROOM } from '../src/physics/dimensions.ts';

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

test('the last crack breaks the glass and the game goes on until the ball falls off', () => {
  const s = run();
  for (let i = 1; i < PANES; i++) { assert.equal(s.hit(8), 'crack'); s.tick(1); }
  assert.equal(s.hit(8), 'smash');
  assert.equal(s.over, false);
  s.tick(1);
  assert.equal(s.hit(8), null);
  const before = s.score;
  assert.ok(!swish(s)?.mended, 'there is no glass left to mend');
  assert.ok(s.score > before);
  assert.equal(s.broken, true);
  s.fell();
  assert.equal(s.over, true);
});

test('a swish mends one crack, and there is nothing to mend on whole glass', () => {
  const s = run();
  assert.ok(!swish(s)?.mended);
  s.hit(8);
  assert.equal(swish(s)?.mended, true);
  assert.equal(s.cracks, 0);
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

test('a ball that misses the trampoline is lost once and sinks into the lava, glass or no glass', () => {
  for (const open of [false, true]) {
    const { w, lost } = beside(open);
    assert.equal(lost, 1);
    assert.equal(w.burning, true);
    assert.ok(w.pos.y < ROOM.floor - 0.2, `sank to ${w.pos.y - ROOM.floor}`);
    assert.ok(Math.abs(w.pos.x) > MAT.x + 0.1, 'not through the trampoline');
    w.setMat(true);
    assert.ok(!w.lost && !w.burning && !w.open && w.pos.y > ROOM.floor);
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
