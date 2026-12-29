import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Vector3 } from 'three';
import { flickVelocity, type AimHelp } from '../src/game/launch.ts';
import { ShotTracker } from '../src/game/shot.ts';
import { NEUTRAL_DOWN } from '../src/input/interpreter.ts';
import { GRAVITY, RIM } from '../src/physics/dimensions.ts';
import { World } from '../src/physics/world.ts';

function shot(strength: number, roll = 0, pitch = 0, help: AimHelp = 'medium', side = 0): string {
  const w = new World();
  let result = '';
  const t = new ShotTracker({ attempt() {}, basket: (b) => { result ||= b.kind; }, miss: (m) => { result ||= `miss:${m.hint}`; } });
  w.onImpact = (h) => t.impact(h);
  w.onStep = (x, d) => t.step(x, d);
  w.field.copy(NEUTRAL_DOWN).multiplyScalar(GRAVITY)
    .applyAxisAngle(new Vector3(0, 0, 1), roll).applyAxisAngle(new Vector3(1, 0, 0), pitch);
  for (let i = 0; i < 240 * 2.5; i++) w.step();
  t.launched();
  w.launch(flickVelocity(w.pos, w.field, strength, side, help));
  for (let i = 0; i < 240 * 7 && !result; i++) w.step();
  return result;
}
const made = (r: string) => !r.startsWith('miss') && r !== '';

test('a nominal flick is a swish; weak ones fall short and wild ones hit the ceiling', () => {
  assert.equal(shot(1), 'swish');
  assert.equal(shot(0.35), 'miss:soft');
  assert.equal(shot(2.2), 'miss:hot');
});

test('lining the ball up matters, and aim help changes how much', () => {
  const rolls = [-0.2, -0.12, -0.07, 0, 0.07, 0.12, 0.2];
  const count = (h: AimHelp) => rolls.filter((r) => made(shot(1, r, 0, h))).length;
  const [low, medium, high] = [count('low'), count('medium'), count('high')];
  assert.ok(low < medium && medium <= high, `${low} ${medium} ${high}`);
  assert.ok(low >= 1 && low <= 4);
});

test('scattered shots produce every kind of outcome', () => {
  let s = 11;
  const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32 - 0.5; };
  const seen: Record<string, number> = {};
  for (let i = 0; i < 90; i++) {
    const k = shot(1 + r() * 1.1, r() * 0.35, r() * 0.35, 'medium', r() * 0.3).split(':')[0];
    seen[k] = (seen[k] ?? 0) + 1;
  }
  console.log('outcomes', seen);
  for (const k of ['swish', 'rim', 'bank', 'lucky', 'miss']) assert.ok(seen[k] > 0, `${k} never happened`);
});

test('a ball pushed up through the net does not score', () => {
  const w = new World();
  let baskets = 0;
  const t = new ShotTracker({ attempt() {}, basket: () => { baskets++; }, miss() {} });
  w.onStep = (x, d) => t.step(x, d);
  w.pos.set(RIM.x, RIM.y - 0.35, RIM.z);
  w.vel.set(0, 3.2, 0);
  let above = false;
  for (let i = 0; i < 480; i++) { w.step(); above ||= w.pos.y > RIM.y + 0.02; }
  assert.ok(above, 'the test ball did rise through the hoop');
  assert.equal(baskets, 0);
});
