import assert from 'node:assert/strict';
import test from 'node:test';
import { MISS_SECONDS, POWERS, PowerSession, ROUND_SECONDS, secondsOf, slideOf, targetOf, twistOf, type PowerId } from '../src/game/power.ts';
import { Progress } from '../src/game/progress.ts';
import type { Basket, ShotKind } from '../src/game/shot.ts';
import { BIG_RIM_R, SMALL_RIM_R, BALL_R, BOARD, RIM, RIM_R, RIM_TUBE, setRim, USUAL_RIM_R } from '../src/physics/dimensions.ts';
import { Net } from '../src/physics/net.ts';

const shot = (kind: ShotKind): Basket => ({ kind, rimHits: 0, boardHits: 0, ceiling: false, flicked: true });
const score = (s: PowerSession, kind: ShotKind = 'rim') => { s.attempt(); return s.basket(shot(kind)); };
const win = (s: PowerSession) => { while (!s.resting && !s.over) score(s); };
const miss = (s: PowerSession) => { s.attempt(); s.miss({ near: false, hint: null }); };

test('a round is won at its target, and the next one asks for more', () => {
  const s = new PowerSession();
  assert.equal(s.target, 8);
  win(s);
  assert.ok(s.resting && !s.over);
  assert.equal(s.result, 1);
  assert.equal(s.attempt(), false);
  const left = s.timeLeft;
  s.tick(5);
  assert.equal(s.timeLeft, left);
  s.next();
  assert.deepEqual([s.round, s.target, s.roundScore, s.timeLeft, s.result], [2, 15, 0, ROUND_SECONDS, 1]);
  // Points asked for each second always climb, though a short round asks for fewer in all.
  for (let r = 1; r < 20; r++) assert.ok(targetOf(r + 1) / secondsOf(r + 1) > targetOf(r) / secondsOf(r));
});

test('missing the target ends the run, but the last ball may still save it', () => {
  const lost = new PowerSession();
  lost.tick(31);
  assert.ok(lost.over);
  assert.equal(lost.result, 0);

  const saved = new PowerSession();
  while (saved.target - saved.roundScore > 3) score(saved);
  saved.attempt();
  saved.tick(31);
  assert.ok(saved.overtime && !saved.over);
  assert.equal(saved.basket(shot('swish'))!.buzzer, true);
  assert.ok(saved.resting && !saved.over);
  saved.next();
  assert.equal(saved.attempt(), true);

  const short = new PowerSession();
  short.attempt();
  short.tick(31);
  short.basket(shot('rim'));
  assert.ok(short.over && !short.resting);
});

test('swishes and streaks pay more coins, and a run starts with none', () => {
  const s = new PowerSession();
  assert.equal(s.coins, 0);
  const rim = score(s)!.coins;
  miss(s);
  const swish = score(s, 'swish')!.coins;
  assert.ok(swish > rim);
  score(s);
  score(s);
  assert.ok(s.coins > 0);
  assert.equal(new PowerSession().coins, 0);
});

test('the shop shows three different power-ups and sells one that can be paid for', () => {
  const s = new PowerSession();
  win(s);
  assert.equal(new Set(s.offers.map((p) => p.id)).size, 3);
  s.coins = 0;
  assert.equal(s.buy(s.offers[0].id), false);
  s.coins = 1000;
  const [first, second] = s.offers;
  assert.equal(s.buy(first.id), true);
  assert.equal(s.coins, 1000 - first.price);
  assert.equal(s.buy(second.id), false);
  s.next();
  assert.ok(s.active.has(first.id));
  assert.equal(s.buy(second.id), false); // never during a round
  win(s);
  s.next();
  assert.equal(s.active.size, 0); // it lasted one round
});

const withPower = (id: PowerId): PowerSession => {
  const s = new PowerSession();
  win(s);
  miss(s);
  s.offers = POWERS;
  s.coins = 1000;
  s.buy(id);
  s.streak = s.heat = 0;
  s.next();
  return s;
};

test('each power-up does what it says', () => {
  assert.equal(withPower('time').timeLeft, ROUND_SECONDS + 10);
  assert.equal(score(withPower('double'))!.coins, 2 * score(withPower('rim'))!.coins);
  const hot = withPower('hot');
  const plain = score(withPower('rim'))!.points;
  assert.ok(hot.heat >= 3);
  assert.equal(score(hot)!.points, plain + 2);
  miss(hot);
  assert.equal(score(hot)!.points, plain);
});

test('a second chance forgives one miss, and only one', () => {
  const s = withPower('chance');
  score(s);
  const { streak, heat } = s;
  miss(s);
  assert.deepEqual([s.streak, s.heat], [streak, heat]);
  miss(s);
  assert.equal(s.streak, 0);

  const late = withPower('chance');
  late.attempt();
  late.tick(99);
  late.miss({ near: false, hint: null });
  assert.ok(late.over, 'it does not stop the clock');
});

test('a run keeps its best, earns XP, and never counts as one round of swishes', () => {
  const p = new Progress(null);
  const s = new PowerSession();
  for (let r = 0; r < 4; r++) { while (!s.resting) score(s, 'swish'); s.next(); }
  s.tick(99);
  const out = p.record(s);
  assert.ok(out.isBest && out.xp > 0);
  assert.equal(p.bestFor('power'), 4);
  assert.equal(p.data.totals.swishRound, 0);
  assert.equal(p.bestFor('classic'), 0);
});

test('the bigger rim is wider, stays clear of the board, takes its net along and goes back', () => {
  const net = new Net();
  const usual = [...net.rest];
  try {
    setRim(BIG_RIM_R);
    net.hang();
    assert.equal(RIM_R, BIG_RIM_R);
    assert.ok(RIM.z - RIM_R - RIM_TUBE > BOARD.z + BOARD.halfDepth);
    assert.ok(RIM.z + RIM_R + RIM_TUBE < -BALL_R * 2, 'a ball fits between the ring and the glass');
    assert.ok(Math.abs(Math.hypot(net.pos[0] - RIM.x, net.pos[2] - RIM.z) - (RIM_R - RIM_TUBE)) < 1e-6);
  } finally { setRim(USUAL_RIM_R); net.hang(); }
  assert.deepEqual([...net.rest], usual);
});

test('a miss costs time, and one at the very end costs the run', () => {
  const s = new PowerSession();
  s.tick(5);
  miss(s);
  assert.equal(s.timeLeft, ROUND_SECONDS - 5 - MISS_SECONDS);
  s.miss({ near: false, hint: null }); // no shot was under way
  assert.equal(s.timeLeft, ROUND_SECONDS - 5 - MISS_SECONDS);
  s.tick(s.timeLeft! - 1);
  miss(s);
  assert.deepEqual([s.timeLeft, s.over], [0, true]);

  const spared = withPower('chance');
  miss(spared);
  assert.equal(spared.timeLeft, ROUND_SECONDS);
});

test('from round 3 every round has a twist, and the slide gets harder up to a limit', () => {
  assert.deepEqual([1, 2, 3, 4, 5, 6].map(twistOf), [null, null, 'slide', 'small', 'short', 'slide']);
  assert.ok(secondsOf(5) < ROUND_SECONDS);
  assert.equal(slideOf(4), null);
  const [a, b] = [slideOf(3)!, slideOf(6)!];
  assert.ok(b[0] > a[0] && b[1] < a[1]);
  for (let r = 9; r < 60; r++) { const [reach, time] = slideOf(r)!; assert.ok(reach <= 0.3 && time >= 4); }
});

test('power-ups get dearer each round, and the list itself stays as it is', () => {
  const s = new PowerSession(() => 0);
  win(s);
  const first = s.offers.find((p) => p.id === 'time')!.price;
  s.next();
  win(s);
  assert.ok(s.offers.find((p) => p.id === 'time')!.price > first);
  assert.equal(POWERS.find((p) => p.id === 'time')!.price, first);
});

test('the small rim still lets the ball through', () => {
  assert.ok(SMALL_RIM_R - RIM_TUBE > BALL_R * 1.15 && SMALL_RIM_R < USUAL_RIM_R);
});

test('an older best in Power Play starts again, but what it earned stays', () => {
  const store = { v: '{"best":{"power":12}}', getItem() { return this.v; }, setItem(_: string, v: string) { this.v = v; } };
  const p = new Progress(store);
  assert.equal(p.bestFor('power'), 0);
  assert.ok(p.data.achievements.power8);
  p.data.best.power = 4;
  p.save();
  assert.equal(new Progress(store).bestFor('power'), 4);
});
