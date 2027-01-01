import assert from 'node:assert/strict';
import test from 'node:test';
import { FATE_SECONDS, ICE, MISS_SECONDS, POWERS, PowerSession, ROUND_SECONDS, secondsOf, slideOf, STORM, targetOf, twistOf, type PowerId } from '../src/game/power.ts';
import { PrizeBox, type Prize, type PrizeKind } from '../src/game/prizes.ts';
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
  assert.deepEqual([s.round, s.target, s.roundScore, s.timeLeft, s.result], [2, 18, 0, ROUND_SECONDS, 1]);
  // The same kind of round asks for more each time it comes round. Kinds that cost shots ask for less than a plain one.
  assert.ok(targetOf(1) < targetOf(2));
  for (let r = 3; r < 40; r++) assert.ok(targetOf(r + 7) > targetOf(r) && secondsOf(r + 7) === secondsOf(r), `round ${r}`);
  // Nobody scores much more than two points a second without help, and the first special rounds stay well below that.
  for (let r = 1; r < 17; r++) assert.ok(targetOf(r) / secondsOf(r) < 1.5, `round ${r}`);
  // But it cannot go on for ever.
  assert.ok(targetOf(60) / secondsOf(60) > 3);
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

test('the shop shows four different power-ups and sells two that can be paid for', () => {
  const s = new PowerSession();
  win(s);
  assert.equal(new Set(s.offers.map((p) => p.id)).size, 4);
  s.coins = 0;
  assert.equal(s.buy(s.offers[0].id), false);
  s.coins = 3000;
  const [first, second, third] = s.offers;
  assert.equal(s.buy(first.id), true);
  assert.equal(s.coins, 3000 - first.price);
  assert.equal(s.buy(first.id), false);
  assert.equal(s.buy(second.id), true);
  assert.equal(s.buy(third.id), false);
  s.next();
  assert.deepEqual([...s.active], [first.id, second.id]);
  assert.equal(s.buy(third.id), false); // never during a round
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
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(twistOf), [null, null, 'storm', 'fog', 'slide', 'ice', 'wind', 'small', 'short', 'storm']);
  assert.ok(secondsOf(9) < ROUND_SECONDS && secondsOf(3) > ROUND_SECONDS);
  assert.equal(slideOf(6), null);
  const [a, b] = [slideOf(5)!, slideOf(12)!];
  assert.ok(b[0] > a[0] && b[1] < a[1]);
  for (let r = 10; r < 60; r++) { const [reach, time] = slideOf(r)!; assert.ok(reach <= 0.3 && time >= 4); }
});

test('lightning strikes in a storm, and the charged hoop pays double for a while', () => {
  const s = new PowerSession(() => 0.5);
  s.tick(STORM.first + 1);
  assert.ok(!s.struck && !s.charge, 'fair weather in round 1');
  s.round = 3;
  const plain = score(s)!.points;
  for (let i = 0; i < 60 * STORM.first + 2; i++) s.tick(1 / 60);
  assert.ok(s.struck && s.charge > 0);
  assert.deepEqual([score(s)!.points, score(s)!.doubled], [2 * plain, true]);
  s.struck = false;
  for (let i = 0; i < 60 * STORM.charge + 2; i++) s.tick(1 / 60);
  assert.equal(s.charge, 0);
  assert.equal(score(s)!.doubled, false);
  for (let i = 0; i < 60 * STORM.calm[1]; i++) s.tick(1 / 60);
  assert.ok(s.struck, 'and again');
});

test('a ball that touches the charged rim takes the charge, and the double points with it', () => {
  const s = new PowerSession(() => 0.5);
  assert.equal(s.shock(), false, 'an ordinary rim does nothing');
  s.round = 3;
  while (!s.charge) s.tick(1 / 60);
  const clock = s.timeLeft;
  assert.equal(s.shock(), true);
  assert.equal(s.charge, 0);
  assert.equal(s.shock(), false, 'once');
  assert.equal(s.timeLeft, clock);
  assert.equal(score(s)!.doubled, false);
});

test('ice takes hard hits, costs no miss, and comes back when it may', () => {
  const s = new PowerSession(() => 0.5);
  assert.equal(s.chip(9), null, 'none in other rounds');
  for (let r = 1; r < 6; r++) { win(s); assert.equal(s.ice, 0); s.next(); }
  assert.deepEqual([s.twist, s.ice, s.rain, s.fog], ['ice', ICE.hits[0], 0, 0]);
  const clock = s.timeLeft;
  const shots = s.tally.attempts;
  s.attempt();
  assert.equal(s.chip(ICE.hard / 2), null, 'too soft');
  s.miss({ near: true, hint: null });
  assert.equal(s.timeLeft, clock, 'but still no miss');
  assert.equal(s.tally.attempts, shots, 'nor a mark against the accuracy');
  s.attempt();
  s.miss({ near: true, hint: null });
  assert.equal(s.timeLeft, clock! - MISS_SECONDS, 'a shot that never touched it is one');
  assert.equal(s.chip(9), 'crack');
  assert.equal(s.chip(9), null, 'a bounce is not another hit');
  s.tick(ICE.between + 0.01);
  assert.equal(s.chip(9), 'smash');
  assert.equal(s.refreeze(), false, 'not yet');
  s.tick(ICE.open + 0.1);
  assert.equal(s.refreeze(), true);
  assert.equal(s.ice, ICE.hits[0]);
});

test('the rain begins as drizzle in the round before a storm, and grows', () => {
  const s = new PowerSession(() => 0.5);
  s.tick(20);
  assert.equal(s.rain, 0, 'dry in round 1');
  win(s); s.next();
  assert.equal(s.rain, 0, 'round 2 starts dry');
  s.tick(15);
  const some = s.rain;
  assert.ok(some > 0 && some < 0.5);
  s.tick(10);
  assert.ok(s.rain > some && s.rain <= 0.5);
  win(s);
  assert.equal(s.rain, 0.5, 'it goes on in the shop');
  s.next();
  assert.ok(Math.abs(s.rain - 0.5) < 0.01, 'the storm takes over where the drizzle was');
  s.tick(20);
  assert.equal(s.rain, 1);
});

test('fog comes back faster through its round, and in no other', () => {
  const s = new PowerSession(() => 0.5);
  assert.equal(s.fog, 0);
  s.round = 4;
  const slow = s.fog;
  s.tick(20);
  assert.ok(slow > 0 && s.fog > slow);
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

test('the newer power-ups do what they say', () => {
  const plain = score(withPower('rim'))!.points;
  const gold = withPower('gold');
  assert.equal(score(gold)!.points, 2 * plain);
  score(gold);
  assert.equal(score(gold)!.doubled, true);
  assert.equal(score(gold)!.doubled, false);

  const clock = withPower('swish');
  assert.equal(score(clock, 'swish')!.bonusSeconds, 2);
  assert.equal(clock.timeLeft, ROUND_SECONDS + 2);
  assert.equal(score(clock, 'rim')!.bonusSeconds, 0);

  const board = withPower('board');
  board.attempt();
  assert.equal(board.basket({ ...shot('bank'), boardHits: 1 })!.points, plain + 3);

  const still = withPower('freeze');
  still.round = 4;
  assert.equal(still.slide, null);
  const early = new PowerSession(() => 0.99);
  win(early); // round 2 has nothing to freeze
  assert.ok(!early.offers.some((p) => p.id === 'freeze'));
});

test('the last chance saves a run once, from the clock or from a costly miss', () => {
  for (const end of [(s: PowerSession) => s.tick(99), (s: PowerSession) => { s.tick(ROUND_SECONDS - 1); miss(s); }]) {
    const s = withPower('late');
    end(s);
    assert.ok(!s.over && s.saved);
    assert.ok(Math.abs(s.timeLeft! - 5) < 1e-9);
    s.tick(6);
    assert.ok(s.over);
  }
});

const prizeIn = (s: PowerSession, kind: PrizeKind): Prize => {
  const p: Prize = { id: 99, kind, x: 0.6, y: 0.75, left: 5 };
  s.prizes.all.push(p);
  return p;
};

test('prizes pay coins, time, a double basket or a power-up, and only once', () => {
  const s = new PowerSession(() => 0);
  s.tick(1);
  const coin = prizeIn(s, 'coin');
  assert.equal(s.grab(coin)!.coins, 100);
  assert.equal(s.coins, 100);
  assert.equal(s.grab(coin), null);
  s.grab(prizeIn(s, 'clock'));
  assert.equal(s.timeLeft, ROUND_SECONDS - 1 + 5);
  s.grab(prizeIn(s, 'star'));
  assert.equal(score(s)!.points, 4);
  assert.equal(score(s)!.points, 2);
  assert.equal(s.grab(prizeIn(s, 'gift'))!.power!.id, 'gold');
  assert.equal(s.golden, 3);
});

test('a shot that hits a prize costs no time when it misses, but the next one does', () => {
  const s = new PowerSession();
  s.attempt();
  s.grab(prizeIn(s, 'coin'));
  s.miss({ near: false, hint: null });
  assert.equal(s.timeLeft, ROUND_SECONDS);
  miss(s);
  assert.equal(s.timeLeft, ROUND_SECONDS - MISS_SECONDS);
});

test('prizes come one at a time, or two at different heights in the rain, and go away', () => {
  for (const rain of [false, true]) {
    let n = 0;
    const box = new PrizeBox(() => (n = (n * 7 + 3) % 11) / 11);
    let most = 0;
    for (let i = 0; i < 60 * 60; i++) {
      box.tick(1 / 60, rain);
      most = Math.max(most, box.all.length);
      if (box.all.length === 2) assert.ok(Math.abs(box.all[0].y - box.all[1].y) > 0.35);
      assert.ok(box.all.every((p) => p.left > 0));
    }
    assert.equal(most, rain ? 2 : 1);
  }
});

test('a prize drifts across the way to the hoop, and a gift stays out at the side', () => {
  for (const [dice, gift] of [[0.5, false], [0.95, true]] as const) {
    const box = new PrizeBox(() => dice);
    while (!box.all.length) box.tick(0.05, false);
    const [p] = box.all;
    let met = 0, n = 0;
    for (; box.all.length && p.left > 0.1; n++) { box.tick(1 / 60, false); if (box.touched({ x: 0, y: p.y, z: -0.8 })) met++; }
    assert.equal(p.kind === 'gift', gift);
    if (gift) assert.equal(met, 0); else assert.ok(met / n > 0.2 && met / n < 0.6, `${met / n}`);
  }
});

test('a shot that hits a prize and scores gets it twice', () => {
  const pay = (kind: PrizeKind, scored = true) => {
    const s = new PowerSession(() => 0);
    s.attempt();
    s.grab(prizeIn(s, kind));
    if (scored) s.basket(shot('rim')); else s.miss({ near: false, hint: null });
    return s;
  };
  assert.equal(pay('coin', false).coins, 100);
  assert.equal(pay('coin').coins, 200 + 2 * 15);
  assert.equal(pay('clock').timeLeft, ROUND_SECONDS + 10);
  const star = pay('star');
  assert.equal(star.roundScore, 4, 'the shot itself counts double');
  assert.ok(star.star, 'and so does the next');
  star.attempt(); star.basket(shot('rim'));
  assert.ok(!star.star);
});

test('a gift for a player who has everything holds coins', () => {
  const s = new PowerSession(() => 0);
  for (let i = 0; i < 5; i++) assert.ok(s.grab(prizeIn(s, 'gift'))!.power);
  assert.equal(s.grab(prizeIn(s, 'gift'))!.coins, 100);
});

test('every gift opens, whatever the dice say', () => {
  const seen = new Set<PowerId>();
  for (let i = 0; i < 300; i++) {
    const s = new PowerSession();
    const { power } = s.grab(prizeIn(s, 'gift'))!;
    seen.add(power!.id);
  }
  assert.equal(seen.size, 5);
});

test('a lost run can be rescued, and goes on where it was', () => {
  const s = new PowerSession(() => 0.1);
  score(s);
  const at = s.roundScore;
  assert.equal(s.revive('heads'), false, 'not before it is lost');
  s.tick(31);
  assert.ok(s.over);
  assert.equal(s.rescue('coin'), 'heads');
  assert.deepEqual(s.rescues, ['balloon', 'cookie']);
  assert.ok(s.revive('heads'));
  assert.deepEqual([s.over, s.timeLeft, s.roundScore, s.round], [false, 10, at, 1]);
  s.tick(11);
  assert.ok(s.over);
  for (const lost of ['tails', 'luck', 'refund'] as const) assert.equal(s.revive(lost), false);
  assert.ok(s.revive('triple'));
  assert.equal(s.attempt(), true);
  const award = s.basket(shot('rim'))!;
  assert.ok(award.tripled);
  assert.equal(award.points, 6);
  s.over = true;
  assert.ok(s.revive('big') && s.active.has('rim'));
});

test('a coin is fair, and two cookies out of three bring time, as do four balloons out of six', () => {
  const N = 200, s = new PowerSession();
  let at = 0;
  Object.assign(s, { random: () => (at++ % N) / N });
  s.round = 3;
  const good = (kind: 'coin' | 'cookie' | 'balloon') => Array.from({ length: N }, () => s.rescue(kind)).filter((f) => FATE_SECONDS[f]).length / N;
  assert.equal(good('coin'), 0.5);
  assert.equal(good('cookie'), 0.66);
  assert.ok(Math.abs(good('balloon') - 4 / 6) < 0.01);
  assert.equal(s.popped, N);
  assert.ok(s.rescuePrice('coin') < s.rescuePrice('balloon') && s.rescuePrice('balloon') < s.rescuePrice('cookie'));
});

test('a rescue is paid with what the run has earned, never from the bank', () => {
  const p = new Progress(null), run = new PowerSession();
  p.data.bank = 9000;
  p.data.settings.openAll = true;
  run.coins = 190;
  assert.equal(run.payRescue('coin'), false);
  run.coins = 240;
  assert.equal(run.payRescue('cookie'), false);
  assert.ok(run.payRescue('coin'));
  assert.equal(run.coins, 40);
  run.coins = 5000;
  run.used.add('coin');
  assert.equal(run.payRescue('coin'), false, 'once a run');
  assert.ok(run.payRescue('cookie'), 'but the others are left');
  run.coins = 40;
  // What is left is lost. The bank gets something for each round beaten, and more for the later ones, once.
  assert.equal(new Progress(null).deposit(run), 0, 'nothing for saving and quitting');
  run.round = 4;
  assert.equal(p.deposit(run), 10 + 20 + 30);
  assert.equal(p.record(run).banked, 0);
  assert.equal(p.data.bank, 9060);
  const far = new PowerSession();
  far.round = 7;
  assert.equal(far.reward, 210);
  far.resting = true;
  assert.equal(far.reward, 280, 'the round just beaten counts');
  // Deeper in, a rescue costs more.
  assert.deepEqual([1, 2, 5].map((r) => run.rescuePrice('coin', r)), [200, 250, 400]);
});

test('the cookie that gives the coins back gives back what was paid', () => {
  const run = new PowerSession(() => 0.95);
  run.coins = 800;
  assert.ok(run.payRescue('cookie'));
  assert.equal(run.coins, 500);
  assert.equal(run.rescue('cookie'), 'refund');
  assert.equal(run.coins, 800);
  assert.equal(run.rescuePrice('coin'), 200, 'and nothing gets dearer');
});

test('once a rescue fails the others cost half more, for the rest of the run', () => {
  const run = new PowerSession(() => 0.9);
  run.round = 8;
  const prices = () => (['coin', 'balloon', 'cookie'] as const).map((k) => run.rescuePrice(k));
  assert.deepEqual(prices(), [550, 690, 830]);
  assert.equal(run.rescue('coin'), 'tails');
  assert.deepEqual(prices(), [825, 1035, 1245]);
  assert.equal(run.cheapest(), 1035);
  assert.equal(run.rescue('balloon'), 'empty');
  assert.equal(run.rescuePrice('cookie'), 1245, 'only once');
  run.rescue('cookie');
  assert.equal(run.cheapest(), null);
});

test('a cookie can take the run back to half the way, and the best round still counts', () => {
  const run = new PowerSession(() => 0.7);
  run.round = 3;
  assert.equal(run.rescue('cookie'), 'luck', 'too early to be of use');
  run.round = 9;
  run.coins = 70;
  run.active.add('rim');
  run.roundScore = 5;
  run.tick(31);
  assert.ok(run.over);
  assert.equal(run.rescue('cookie'), 'back');
  const earned = run.reward;
  assert.ok(run.revive('back'));
  assert.equal(run.reward, earned, 'rounds beaten again count once');
  assert.deepEqual([run.round, run.roundScore, run.timeLeft, run.coins, run.over, run.active.size], [4, 0, secondsOf(4), 70, false, 0]);
  assert.equal(run.result, 8);
  for (let r = 4; r < 9; r++) { while (!run.resting) score(run); run.next(); }
  assert.deepEqual([run.round, run.result], [9, 8]);
  while (!run.resting) score(run);
  assert.equal(run.result, 9);
});

test('what is unlocked is new until it has been looked at, but nothing is new at first', () => {
  const p = new Progress(null), fresh = (): string[] => p.fresh;
  assert.equal(fresh().length, 0);
  p.data.settings.openAll = true;
  assert.equal(fresh().length, 0, 'opening everything to try it out earns nothing');
  p.data.achievements.voyage = 1;
  p.data.xp = 1e6;
  assert.ok(fresh().includes('toy-bottle') && fresh().some((w) => w.startsWith('flame-')));
  p.see(['toy-bottle']);
  assert.ok(!fresh().includes('toy-bottle') && fresh().length > 0);
  p.see(fresh());
  assert.equal(fresh().length, 0);
});

test('the swish balloon: one swish in ten seconds wins the round, and misses cost no time', () => {
  const run = (round = 6) => {
    const s = new PowerSession(() => 0.2);
    s.round = round;
    s.over = true;
    assert.equal(s.rescue('balloon'), 'swish');
    assert.equal(s.failed, false);
    assert.ok(s.revive('swish'));
    assert.deepEqual([s.dare, s.timeLeft, s.over, s.ice], [true, 10, false, 0]);
    return s;
  };
  const won = run();
  won.attempt();
  won.miss({ near: true, hint: null } as never);
  assert.equal(won.timeLeft, 10, 'a miss costs nothing');
  won.attempt();
  won.basket(shot('rim'));
  assert.ok(!won.resting && won.dare, 'only a swish will do');
  won.attempt();
  assert.ok(won.basket(shot('swish'))!.dared);
  assert.ok(won.resting && !won.dare && !won.over);
  won.next();
  assert.deepEqual([won.round, won.dare, won.roundScore], [7, false, 0]);

  const late = run();
  late.attempt();
  late.tick(11);
  assert.ok(late.overtime && late.dare, 'the last ball may still do it');
  assert.ok(late.basket(shot('swish'))!.buzzer);
  assert.ok(late.resting && !late.over && !late.failed);

  for (const shotAtTheEnd of ['none', 'miss', 'rim'] as const) {
    const lost = run(10);
    if (shotAtTheEnd !== 'none') lost.attempt();
    lost.tick(11);
    if (shotAtTheEnd === 'miss') lost.miss({ near: false, hint: null } as never);
    if (shotAtTheEnd === 'rim') lost.basket(shot('rim'));
    assert.deepEqual([lost.over, lost.dare, lost.failed, lost.rescues], [true, false, true, ['coin', 'cookie']], shotAtTheEnd);
  }
});
