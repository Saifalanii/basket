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
  w.launch((from, moving) => flickVelocity(from, w.field, strength, side, help, moving));
  for (let i = 0; i < 240 * 7 && !result; i++) w.step();
  return result;
}
const made = (r: string) => !r.startsWith('miss') && r !== '';

test('a nominal flick is a swish; weak ones fall short and wild ones hit the ceiling', () => {
  assert.equal(shot(1), 'swish');
  assert.equal(shot(0.35), 'miss:soft');
  // Off the ceiling anything can happen, so look at many: most miss, and are called too hard.
  const wild = Array.from({ length: 21 }, (_, i) => shot(1.6 + i * 0.05));
  const hot = wild.filter((r) => r === 'miss:hot').length;
  assert.ok(hot > 10, `${hot} of ${wild.length}: ${wild}`);
});

test('lining the ball up matters, and aim help changes how much', () => {
  const rate = (h: AimHelp) => {
    let seed = 7, n = 0;
    const r = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32 - 0.5; };
    for (let i = 0; i < 120; i++) if (made(shot(1 + r() * 0.5, r() * 0.3, r() * 0.15, h, r() * 0.2))) n++;
    return n / 120;
  };
  const [low, medium, high] = [rate('low'), rate('medium'), rate('high')];
  assert.ok(low + 0.05 < medium && medium + 0.05 < high, `${low} ${medium} ${high}`);
  assert.ok(low > 0.05 && low < 0.5 && high < 0.95, `${low} ${medium} ${high}`);
});

test('a good flick scores from any depth, also from under the hoop', () => {
  for (let z = -0.22; z > -1.88; z -= 0.1) for (const lean of [0, -1.5]) {
    const w = new World();
    let result = '', highest = -9;
    const t = new ShotTracker({ attempt() {}, basket: (b) => { result ||= b.kind; }, miss: () => { result ||= 'miss'; } });
    w.onImpact = (h) => t.impact(h);
    w.onStep = (x, d) => { t.step(x, d); highest = Math.max(highest, x.pos.y); };
    w.field.set(0, -GRAVITY, lean);
    w.pos.z = z;
    t.launched();
    w.launch((from, moving) => flickVelocity(from, w.field, 1, 0, 'medium', moving));
    for (let i = 0; i < 240 * 5 && !result; i++) w.step();
    assert.ok(made(result), `from ${z.toFixed(2)} leaning ${lean}: ${result}`);
    assert.ok(highest > RIM.y + 0.8, `from ${z.toFixed(2)} it only rose to ${highest}`);
  }
});

test('scattered shots produce every kind of outcome', () => {
  let s = 11;
  const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32 - 0.5; };
  const seen: Record<string, number> = {};
  for (let i = 0; i < 240; i++) {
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
  w.pos.set(RIM.x, RIM.y - 0.9, RIM.z);
  w.vel.set(0, 9.5, 0);
  let above = false;
  for (let i = 0; i < 480; i++) { w.step(); above ||= w.pos.y > RIM.y + 0.02; }
  assert.ok(above, 'the test ball did rise through the hoop');
  assert.equal(baskets, 0);
});

test('a ball shaken over the rim is no attempt and no miss, and a shake undoes a false shot', () => {
  const w = new World();
  let shots = 0, misses = 0;
  const t = new ShotTracker({ attempt(f) { if (f) shots++; }, basket() {}, miss() { misses++; } });
  w.onStep = (x, d) => t.step(x, d);
  t.launched();
  assert.ok(t.shaken());
  assert.ok(!t.shaken());
  w.pos.set(0, RIM.y - 0.4, -0.4);
  w.vel.set(0, 6, 0);
  for (let i = 0; i < 240 * 3; i++) w.step();
  assert.deepEqual([shots, misses], [1, 0]);
  t.launched();
  assert.equal(shots, 2, 'a flick straight afterwards counts');
});
