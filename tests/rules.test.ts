import { PowerSession } from '../src/game/power.ts';
import { picturesOf, timesOf } from '../src/ui/shots.ts';
import { pouring } from '../src/toys/juice.ts';
import assert from 'node:assert/strict';
import { FLAVOURS, flavourAt, TOYS } from '../src/toys/list.ts';
import { test } from 'node:test';
import { PracticeSession } from '../src/game/practice.ts';
import { BOARDS, FLOORS, GLASSES, NETS, PLACES, THEMES } from '../src/render/themes.ts';
import { flameAt, FLAMES, rankAt, startOf } from '../src/game/ranks.ts';
import { ACHIEVEMENTS, BALLS, HOOPS, Progress, starsOf, type Terms } from '../src/game/progress.ts';
import { JOURNEY, STARS_TO_THE_TOP } from '../src/game/journey.ts';
import { wayTo } from '../src/game/ways.ts';
import { CHALLENGES, Session } from '../src/game/rules.ts';
import type { ShotKind } from '../src/game/shot.ts';

const make = (s: Session, kind: ShotKind = 'swish') => {
  s.attempt();
  return s.basket({ kind, rimHits: 0, boardHits: kind === 'bank' ? 1 : 0, ceiling: false, flicked: true });
};
const miss = (s: Session) => { s.attempt(); s.miss({ near: false, hint: null }); };
const memory = (seed?: string) => {
  const m = new Map<string, string>(seed ? [['pocket-hoops:v1', seed]] : []);
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
};

test('Classic: swishes pay more and add time, streaks build and break', () => {
  const s = new Session('classic');
  s.tick(10);
  assert.equal(make(s, 'rim')!.points, 2);
  assert.equal(s.timeLeft, 50);
  assert.equal(make(s)!.points, 3);
  assert.equal(s.timeLeft, 51);
  make(s, 'rim');
  assert.equal(make(s, 'rim')!.points, 3, 'fourth in a row earns a bonus');
  miss(s);
  assert.equal(s.streak, 0);
  assert.equal(s.bestStreak, 4);
});

test('Classic: a ball in the air at zero may still drop, and nothing after it', () => {
  const s = new Session('classic');
  s.attempt();
  s.tick(61);
  assert.ok(s.overtime && !s.over);
  assert.ok(s.basket({ kind: 'rim', rimHits: 1, boardHits: 0, ceiling: false, flicked: true })!.buzzer);
  assert.ok(s.over);
  assert.equal(s.attempt(), false);
  const t = new Session('classic');
  t.tick(61);
  assert.ok(t.over);
});

test('Precision ends after ten shots', () => {
  const s = new Session('precision');
  for (let i = 0; i < 9; i++) make(s);
  assert.ok(!s.over);
  miss(s);
  assert.ok(s.over);
  assert.equal(s.score, 27);
  assert.equal(s.accuracy, 0.9);
});

test('every challenge can be won and lost', () => {
  const kinds: Record<string, ShotKind[]> = { 'off-the-glass': ['bank'], carpenter: ['bank'], rattle: ['rim'], 'one-of-each': ['swish', 'rim', 'bank'], 'two-each': ['swish', 'rim', 'bank'], 'rim-run': ['rim'], 'lucky-day': ['lucky'], window: ['bank'], 'three-each': ['swish', 'rim', 'bank'] };
  for (const c of CHALLENGES) {
    const w = new Session('challenge', c);
    if (c.id === 'last-second') {
      make(w);
      assert.ok(!w.over, 'a basket before the end is not enough');
      w.attempt();
      w.tick(c.seconds!);
      w.basket({ kind: 'rim', rimHits: 1, boardHits: 0, ceiling: false, flicked: true });
    } else for (let i = 0; i < 20 && !w.over; i++) make(w, (kinds[c.id] ?? ['swish'])[i % (kinds[c.id]?.length ?? 1)]);
    assert.ok(w.won, `${c.id} winnable`);
    const l = new Session('challenge', c);
    for (let i = 0; i < 240 && !l.over; i++) { miss(l); l.tick(1); }
    assert.ok(l.over && !l.won, `${c.id} losable`);
  }
});

test('each challenge wins one backboard, hoop or net, once', () => {
  const wins = [...BOARDS, ...HOOPS, ...NETS].filter((b) => b.win);
  assert.equal(wins.length, CHALLENGES.length);
  assert.equal(new Set(wins.map((b) => b.win)).size, wins.length);
  for (const b of wins) assert.ok(CHALLENGES.some((c) => c.id === b.win), b.id);
  const p = new Progress(memory('{"challenges":["warm-up"]}'));
  assert.equal(p.data.board, 'white');
  const red = BOARDS.find((b) => b.id === 'red')!;
  assert.equal(p.unlocked(red), false);
  const go = () => { const s = new Session('challenge', CHALLENGES.find((c) => c.id === red.win)!); for (let i = 0; i < 3; i++) make(s, 'rim'); return p.record(s); };
  assert.equal(go().firstWin, true);
  assert.equal(p.unlocked(red), true);
  assert.equal(go().firstWin, false);
});

test('eight challenges are enough for Set Pieces; Grand Slam takes them all', () => {
  const p = new Progress(memory(JSON.stringify({ challenges: CHALLENGES.slice(0, 8).map((c) => c.id) })));
  p.record(new Session('classic'));
  assert.ok('setpieces' in p.data.achievements && !('slam' in p.data.achievements));
  p.data.challenges = CHALLENGES.map((c) => c.id);
  p.record(new Session('classic'));
  assert.ok(p.unlocked(BOARDS.find((b) => b.id === 'glass')!));
});

test('progress is stored, survives reload, and achievements unlock once', () => {
  const store = memory();
  const p = new Progress(store);
  assert.ok(!p.unlocked(BALLS[1]));
  const s = new Session('classic');
  for (let i = 0; i < 5; i++) make(s, 'rim');
  const r = p.record(s);
  assert.deepEqual(r.unlocked.map((a) => a.id), ['first', 'hat']);
  assert.ok(r.isBest);
  const again = new Progress(store);
  assert.equal(again.data.best.classic, s.score);
  assert.equal(again.data.totals.baskets, 5);
  assert.ok(again.unlocked(BALLS[1]));
  assert.deepEqual(again.record(new Session('classic')).unlocked, []);
});

test('corrupt or partial saves fall back safely', () => {
  assert.equal(new Progress(memory('{nope')).data.ball, 'classic');
  const p = new Progress(memory('{"best":{"classic":31},"settings":{"tilt":"x"},"totals":null}'));
  assert.equal(p.data.best.classic, 31);
  assert.equal(p.data.settings.tilt, 1);
  assert.equal(p.data.totals.rounds, 0);
  assert.equal(new Progress(null).data.hoop, 'orange');
});

test('every unlock is tied to a real achievement', () => {
  const ids = new Set(ACHIEVEMENTS.map((a) => a.id));
  for (const it of [...BALLS, ...HOOPS, ...NETS, ...THEMES, ...FLOORS, ...GLASSES, ...BOARDS, ...PLACES, ...TOYS]) assert.ok(it.needs === null || ids.has(it.needs), it.id);
});

test('ranks open floors, glass and balls, one thing each', () => {
  const gifts = [...FLOORS, ...GLASSES, ...BALLS].filter((x) => x.rank);
  assert.equal(new Set(gifts.map((g) => g.rank)).size, gifts.length);
  for (const g of gifts) {
    const p = new Progress(null);
    p.data.xp = startOf(g.rank!) - 1;
    assert.equal(p.unlocked(g), false, g.name);
    p.data.xp++;
    assert.equal(p.unlocked(g), true, g.name);
  }
});

test('a save from before floors and glass keeps its theme and gets the plain ones', () => {
  const p = new Progress(memory('{"theme":"blue","best":{"power":5}}'));
  assert.deepEqual([p.data.theme, p.data.floor, p.data.glass], ['blue', 'match', 'clear']);
  assert.ok(p.unlocked(FLOORS.find((f) => f.id === 'painted')!) && p.unlocked(GLASSES.find((f) => f.id === 'green')!));
  assert.equal(new Progress(memory('{"theme":"sunset"}')).data.theme, 'purple', 'a theme that was taken out');
});

test('themes cost coins, but whoever had one keeps it', () => {
  const p = new Progress(memory());
  assert.deepEqual(THEMES.filter((t) => p.unlocked(t)).map((t) => t.id), ['purple'], 'only the first is free');
  assert.ok(THEMES.every((t) => t.id === 'purple' || t.price! >= 1500));
  p.data.achievements = { first: 1, warm: 1, hat: 1 }; p.data.totals.rounds = 9;
  assert.equal(THEMES.filter((t) => p.unlocked(t)).length, 1, 'an award brings none any more');
  p.data.bank = 1500;
  assert.ok(p.buy('theme', THEMES.find((t) => t.id === 'teal')!) && p.data.bank === 0);
  const store = memory('{"totals":{"rounds":12},"achievements":{"first":1,"warm":1,"double":1},"theme":"black","bought":["navy"]}');
  const old = new Progress(store), open = () => THEMES.filter((t) => old.unlocked(t)).map((t) => t.id).sort();
  assert.deepEqual([open(), old.data.theme], [['black', 'blue', 'navy', 'purple', 'teal'], 'black']);
  old.save();
  assert.equal(new Progress(store).data.bought.length, 4, 'only once');
});

test('awards added later count what an older save already did', () => {
  const p = new Progress(memory('{"totals":{"rounds":12,"baskets":160,"bestStreak":2},"achievements":{"first":1}}'));
  assert.equal(p.data.theme, 'purple');
  const open = THEMES.filter((t) => p.unlocked(t)).map((t) => t.id);
  assert.deepEqual(open, ['purple', 'teal', 'blue', 'red']);
});

test('what was earned under easier goals, and the rank, are kept', () => {
  const store = memory('{"xp":1000,"totals":{"rounds":4,"baskets":30,"bestStreak":3},"achievements":{"first":1,"warm":1,"handful":1,"hat":1}}');
  const p = new Progress(store);
  assert.equal(p.standing.rank, rankAt(1000));
  assert.deepEqual(THEMES.filter((t) => p.unlocked(t)).map((t) => t.id), ['purple', 'teal', 'blue', 'red', 'green']);
});

test('a flick learned under the old reading is forgotten once, then kept', () => {
  const store = memory('{"settings":{"flickSpeed":1.9,"flickSlant":0.4,"flickShots":30,"sensitivity":1.2}}');
  const p = new Progress(store);
  assert.equal(p.data.settings.flickSpeed, null);
  assert.equal(p.data.settings.flickSlant, 0);
  assert.equal(p.data.settings.sensitivity, 1.2);
  p.data.settings.flickSpeed = 1.1;
  p.save();
  assert.equal(new Progress(store).data.settings.flickSpeed, 1.1);
});

test('what the turning sensor taught the game in 1.73 is kept, and otherwise only the speed', () => {
  const of = (more: string) => new Progress(memory(`{"settings":{"flickReading":2,"flickSpeed":1.2,"flickSlant":0.3,"flickShots":40${more}}}`)).data.settings;
  const tried = of(',"direct":false,"turned":{"flickSpeed":1.4,"flickSlant":-0.1,"flickShots":12}');
  assert.deepEqual([tried.flickSpeed, tried.flickSlant, tried.flickShots], [1.4, -0.1, 12]);
  assert.ok(!('turned' in tried) && !('direct' in tried));
  const never = of('');
  assert.deepEqual([never.flickSpeed, never.flickSlant, never.flickShots], [1.2, 0, 3]);
});

test('the start of a shake is taken back, and baskets shaken in are only a bonus', () => {
  const s = new Session('precision');
  make(s, 'rim');
  s.attempt();
  s.takeBack();
  assert.equal(s.tally.attempts, 1);
  assert.equal(s.shotsLeft, 9);
  assert.equal(s.streak, 1, 'the streak survives');
  assert.equal(s.shakenIn(), 0);
  assert.equal(s.score, 1);
  const c = new Session('classic');
  assert.equal(c.shakenIn(), 1);
  assert.deepEqual([c.score, c.streak, c.tally.baskets, c.tally.attempts], [1, 0, 0, 0]);
});

test('fire: every colour earned can be chosen, and a new rank does not change the choice', () => {
  const p = new Progress(memory('{"xp":900}'));
  assert.equal(p.data.flame, 'green'); // from before there was a choice
  assert.deepEqual(FLAMES.filter((f) => p.unlocked(f)).map((f) => f.id), ['orange', 'blue', 'green']);
  assert.equal(new Progress(memory('{"xp":900,"flame":"blue"}')).data.flame, 'blue');
  assert.equal(new Progress(memory('{"xp":900,"flame":"blackhole"}')).data.flame, 'green');
  assert.equal(new Progress(memory('{"xp":20000,"flame":"blackhole"}')).data.flame, 'blackhole');
  p.reset();
  assert.equal(p.data.flame, 'orange');
});

test('XP: rounds move the rank, old baskets count, and a reset starts over', () => {
  assert.deepEqual([0, 199, 200, 799, 800, 16200].map(rankAt), [1, 1, 2, 2, 3, 10]);
  for (let r = 1; r < 30; r++) assert.equal(rankAt(startOf(r)), r);
  assert.equal(flameAt(1).name, 'Orange');
  assert.equal(flameAt(40).name, 'Black hole');

  const store = memory('{"totals":{"swish":20,"rim":10}}');
  const p = new Progress(store);
  assert.equal(p.data.xp, 20 * 5 + 10 * 3);
  const s = new Session('endless');
  for (let i = 0; i < 3; i++) { s.attempt(); s.basket({ kind: 'swish', flicked: true, boardHits: 0 } as never); }
  s.finish();
  const r = p.record(s);
  assert.equal(r.xp, 3 * 5 + 2);
  assert.equal(r.before.xp + r.xp, r.after.xp);
  assert.equal(new Progress(store).data.xp, 147, 'old baskets are only counted once');
  p.reset();
  assert.equal(new Progress(store).standing.rank, 1);

  const idle = new Session('endless');
  idle.finish();
  assert.equal(p.record(idle).xp, 0, 'nothing for a round without a basket');
});

test('the menu opens on the mode last chosen', () => {
  const store = memory('{"mode":"precision"}');
  assert.equal(new Progress(store).data.mode, 'precision');
  assert.equal(new Progress(memory('{}')).data.mode, 'classic');
});

test('the snow globe is won by having awards, and its own does not count', () => {
  const p = new Progress(null), globe = TOYS.find((t) => t.id === 'globe')!;
  const usual = ACHIEVEMENTS.filter((a) => a.id !== globe.needs);
  const finish = () => p.record(new Session('classic')).unlocked.map((a) => a.id);
  for (const a of usual.slice(-7)) p.data.achievements[a.id] = 1;
  assert.ok(!finish().includes(globe.needs));
  assert.equal(p.unlocked(globe), false);
  p.data.achievements[usual[0].id] = 1;
  assert.ok(finish().includes(globe.needs));
  assert.equal(p.unlocked(globe), true);
});

test('the juice bottle has another flavour for every rank, and is never quite empty', () => {
  assert.notEqual(flavourAt(1), flavourAt(2));
  assert.equal(flavourAt(FLAVOURS.length + 1), flavourAt(1));
  assert.ok(pouring(1) < 9.9 && pouring(0) > 0.5, 'the recording is long enough');
});

test('everything can be opened to try it, and what was not earned comes off again', () => {
  const p = new Progress(null);
  const things = [...BALLS, ...HOOPS, ...NETS, ...THEMES, ...FLOORS, ...GLASSES, ...BOARDS, ...PLACES, ...TOYS];
  const usual = things.filter((x) => p.unlocked(x));
  p.data.settings.openAll = true;
  assert.ok(things.every((x) => p.unlocked(x)));
  Object.assign(p.data, { ball: 'gold', theme: 'black', board: 'painted' });
  p.takeOff();
  assert.equal(p.data.ball, 'gold');
  p.data.settings.openAll = false;
  p.takeOff();
  assert.deepEqual([p.data.ball, p.data.theme, p.data.board], ['classic', 'purple', 'white']);
  assert.deepEqual(things.filter((x) => p.unlocked(x)), usual);
  assert.deepEqual(p.data.achievements, {});
});

test('the beach has to be earned, and without it the case stands in its plain room', () => {
  const beach = PLACES.find((x) => x.id === 'beach')!;
  const p = new Progress(memory('{"totals":{"baskets":249},"place":"beach"}'));
  assert.equal(p.unlocked(beach), false);
  p.takeOff();
  assert.equal(p.data.place, 'none');
  assert.ok(new Progress(memory('{"totals":{"baskets":250}}')).unlocked(beach));
  assert.deepEqual([new Progress(null).data.place, new Progress(null).data.settings.placeSound], ['none', true]);
});

test('the ship is won with baskets at the beach only, and stays with who already had it', () => {
  const ship = TOYS.find((t) => t.id === 'bottle')!;
  const p = new Progress(memory('{"totals":{"baskets":800,"beach":148}}'));
  const round = () => {
    const s = new Session('endless');
    for (let i = 0; i < 2; i++) { s.attempt(); s.basket({ kind: 'rim', flicked: true, boardHits: 0 } as never); }
    s.finish();
    return p.record(s).unlocked.map((a) => a.id);
  };
  round();
  assert.deepEqual([p.data.totals.beach, p.unlocked(ship)], [148, false]);
  p.data.place = 'beach';
  assert.ok(round().includes(ship.needs));
  assert.ok(p.unlocked(ship));
  assert.ok(new Progress(memory('{"achievements":{"voyage":1}}')).unlocked(ship));
});

test('the jungle globe is won with swishes in the forest', () => {
  const globe = TOYS.find((t) => t.id === 'jungle')!, forest = PLACES.find((x) => x.id === 'forest')!;
  const p = new Progress(memory('{"journey":{"beach-1":25,"beach-2":5},"totals":{"forest":39}}'));
  assert.ok(p.unlocked(forest));
  const round = (kind: string) => {
    const s = new Session('endless');
    s.attempt(); s.basket({ kind, flicked: true, boardHits: 0 } as never);
    s.finish();
    return p.record(s).unlocked.map((a) => a.id);
  };
  round('swish');
  p.data.place = 'forest';
  round('rim');
  assert.equal(p.unlocked(globe), false);
  assert.ok(round('swish').includes(globe.needs));
  assert.ok(p.unlocked(globe));
});

test('the lava lamp is won with a streak on the city roof', () => {
  const lamp = TOYS.find((t) => t.id === 'lava')!, roof = PLACES.find((x) => x.id === 'roof')!;
  const p = new Progress(memory('{"journey":{"forest-1":30,"forest-2":15}}'));
  assert.ok(p.unlocked(roof));
  const round = (streak: number) => {
    const s = new Session('endless');
    for (let i = 0; i < streak; i++) { s.attempt(); s.basket({ kind: 'swish', flicked: true, boardHits: 0 } as never); }
    s.finish();
    return p.record(s).unlocked.map((a) => a.id);
  };
  round(12);
  p.data.place = 'roof';
  round(11);
  assert.equal(p.unlocked(lamp), false);
  assert.ok(round(12).includes(lamp.needs));
  assert.ok(p.unlocked(lamp));
});

test('the toxic canister is won with a game of Shatter in the Apocalypse', () => {
  const toy = TOYS.find((t) => t.id === 'toxic')!, ruins = PLACES.find((x) => x.id === 'ruins')!;
  assert.equal(new Progress(memory('{"journey":{"moon-1":7,"moon-2":80}}')).unlocked(ruins), false);
  const p = new Progress(memory('{"journey":{"moon-1":8,"moon-2":80}}'));
  assert.ok(p.unlocked(ruins));
  const game = (mode: 'smash' | 'endless', points: number) => {
    const s = new Session(mode);
    while (s.result < points) { s.attempt(); s.basket({ kind: 'rim', flicked: true, boardHits: 0 } as never); }
    s.finish();
    return p.record(s).unlocked.map((a) => a.id);
  };
  game('smash', 60);
  p.data.place = 'ruins';
  game('endless', 60);
  assert.equal(p.unlocked(toy), false);
  assert.ok(game('smash', 40).includes(toy.needs));
  assert.ok(p.unlocked(toy));
});

test('the Earth is won with five rounds of Power Play on the Moon', () => {
  const earth = TOYS.find((t) => t.id === 'earth')!, moon = PLACES.find((x) => x.id === 'moon')!;
  const p = new Progress(memory('{"journey":{"roof-1":40,"roof-2":300}}'));
  assert.ok(p.unlocked(moon));
  const run = (round: number) => {
    const s = new PowerSession();
    s.round = round;
    s.finish();
    return p.record(s).unlocked.map((a) => a.id);
  };
  run(9);
  p.data.place = 'moon';
  run(5);
  assert.equal(p.data.totals.moon, 4, 'the lost round does not count');
  assert.equal(p.unlocked(earth), false);
  assert.ok(run(6).includes(earth.needs));
  assert.ok(p.unlocked(earth));
});

test('the newest prizes count the cat, cookies, caught prizes and first shots', () => {
  const p = new Progress(memory());
  for (let i = 0; i < 3; i++) {
    const s = new PowerSession();
    Object.assign(s, { escapes: 3, clawed: 2, cookies: 2, caught: 14 });
    p.record(s);
  }
  const { totals, achievements } = p.data;
  assert.deepEqual([totals.saved, totals.clawed, totals.cookies, totals.prizes], [9, 6, 6, 42]);
  for (const id of ['nine', 'scratched', 'sweet', 'eyes']) assert.ok(id in achievements, id);
  assert.ok(p.unlocked(BALLS.find((b) => b.id === 'violet')!) && p.unlocked(BOARDS.find((b) => b.id === 'paws')!));
  const first = new Session('classic');
  make(first, 'swish'); make(first, 'swish');
  p.record(first);
  const second = new Session('classic');
  miss(second); make(second, 'swish');
  p.record(second);
  assert.equal(p.data.totals.firsts, 1);
});

test('a save from before nets were chosen has the white one, and each has colours', () => {
  assert.equal(new Progress(memory('{"ball":"disco"}')).data.net, 'cotton');
  for (const n of NETS) assert.ok(n.colours.length > 0 && n.colours.every((c) => /^#[0-9a-f]{6}$/.test(c)), n.id);
});

test('what is for sale is only ever bought, costs coins once, and is not new afterwards', () => {
  const things = [...BALLS, ...HOOPS, ...NETS, ...THEMES, ...FLOORS, ...GLASSES, ...BOARDS] as { id: string; needs: string | null; price?: number; rank?: number; win?: string }[];
  const sale = things.filter((it) => it.price);
  assert.ok(sale.length > 12);
  assert.equal(new Set(sale.map((it) => it.id)).size, sale.length, 'no two share an id');
  for (const it of sale) assert.ok(!it.needs && !it.rank && !it.win, `${it.id} is not also a prize`);
  const p = new Progress(null), tiger = BALLS.find((b) => b.id === 'tiger')!;
  p.data.bank = tiger.price! - 1;
  assert.ok(!p.unlocked(tiger) && !p.buy('ball', tiger));
  p.data.bank = tiger.price! + 7;
  assert.ok(p.buy('ball', tiger) && p.unlocked(tiger));
  assert.equal(p.data.bank, 7);
  assert.equal(p.buy('ball', tiger), false);
  assert.ok(!p.fresh.includes('ball-tiger'));
  p.reset();
  assert.ok(!p.unlocked(tiger));
  assert.equal(p.buy('ball', tiger), false, 'the coins are gone too');
});

test('what was taken out comes off, and what was paid for it comes back once', () => {
  const store = memory('{"ball":"snow","board":"sprinkles","bank":100,"bought":["snow","sprinkles","tiger"],"achievements":{"half":1}}');
  const p = new Progress(store);
  assert.deepEqual([p.data.ball, p.data.board, p.data.bank, p.data.bought], ['classic', 'white', 8600, ['tiger']]);
  assert.ok(p.unlocked(BALLS.find((b) => b.id === 'crimson')!), 'an award brings what took the place');
  p.save();
  assert.equal(new Progress(store).data.bank, 8600);
});

test('the practice goes from tilting to two baskets, and pays nothing', () => {
  const s = new PracticeSession(), score = () => { s.attempt(); s.basket({ kind: 'swish', flicked: true } as never); };
  s.tick(500);
  assert.equal(s.over, false);
  s.watch(-0.5);
  assert.equal(s.step, 'tilt');
  s.watch(0.5);
  assert.equal(s.step, 'flick');
  s.attempt();
  s.miss({ near: false, hint: null });
  assert.equal(s.step, 'flick');
  score();
  assert.equal(s.step, 'again');
  score();
  assert.ok(s.over && s.step === 'done');
  assert.equal(new Progress(null).deposit(s), 0);
});

test('two stars of a place open the next, the third brings its toy, and nothing is locked again', () => {
  JOURNEY.forEach((stop, i) => {
    const place = PLACES.find((x) => x.id === stop.place)!, toy = TOYS.find((t) => t.needs === stop.last)!, next = JOURNEY[i + 1] && PLACES.find((x) => x.id === JOURNEY[i + 1].place)!;
    assert.equal(toy.place, stop.place);
    const p = new Progress(memory()), full = Object.fromEntries(stop.goals.map((g, k) => [`${stop.place}-${k + 1}`, g.goal]));
    p.data.place = stop.place;
    // One star short of it, and then a game that brings the second.
    p.data.journey = { ...full, [`${stop.place}-2`]: stop.goals[1].goal - 1 };
    const play = () => {
      const s = new Session(stop.goals[1].mode);
      if (stop.goals[1].goal === 5) for (let k = 0; k < 5; k++) make(s, 'swish'); else while (s.result < stop.goals[1].goal) make(s, 'swish');
      s.finish();
      return p.record(s);
    };
    if (next) assert.equal(p.unlocked(next), false, `${next.id} is shut`);
    const out = play();
    assert.deepEqual(out.stars.map((x) => x.how), [stop.goals[1].how]);
    if (next?.id === 'summit') assert.equal(p.unlocked(next), false, 'the last place takes more than two stars');
    else if (next) assert.ok(p.unlocked(next) && out.unlocked.some((a) => a.id === next.needs), `${next.id} is open`);
    assert.deepEqual(play().stars, [], 'a star is won once');
    assert.ok(starsOf(p.data, stop.place).slice(0, 2).every((x) => x.won));
    // Who had a place under the old rules keeps it.
    assert.ok(new Progress(memory(`{"achievements":{"${place.needs}":1}}`)).unlocked(place));
  });
  assert.equal(JOURNEY.length, PLACES.length - 1);
});

test('the Summit opens with every star before it, and not one less', () => {
  const all = JOURNEY.slice(0, -1), p = new Progress(memory()), top = PLACES.find((x) => x.id === 'summit')!;
  assert.ok(STARS_TO_THE_TOP === 48 && JOURNEY[all.length].place === 'summit');
  p.data.journey = Object.fromEntries(all.flatMap((s) => s.goals.map((g, k) => [`${s.place}-${k + 1}`, g.goal])));
  for (const s of all) p.data.achievements[s.last] = 1;
  p.data.journey['beach-1'] = 24;
  p.data.place = 'beach';
  const play = (n: number) => { const s = new Session('classic'); while (s.result < n) make(s, 'rim'); s.finish(); return p.record(s); };
  play(3);
  assert.equal(p.unlocked(top), false, '47 are not enough');
  const out = play(25);
  assert.ok(p.unlocked(top) && out.unlocked.some((a) => a.id === 'topworld'));
  // Places that are added later do not take it away.
  p.data.journey['beach-1'] = 0;
  assert.ok(p.unlocked(top));
});

test('the stars of a place are only won in that place, and not by practising', () => {
  const p = new Progress(memory());
  const game = (mode: 'classic' | 'practice') => { const s = new Session(mode); while (s.result < 30) make(s, 'rim'); s.finish(); return p.record(s).stars; };
  assert.deepEqual(game('classic'), []);
  p.data.place = 'forest';
  assert.deepEqual(game('classic'), []);
  p.data.place = 'beach';
  assert.deepEqual(game('practice'), []);
  assert.equal(starsOf(p.data, 'beach')[0].now, 0);
  assert.equal(game('classic').length, 2, 'the score and the streak');
});

test('the third star of the far places takes its own feat', () => {
  for (const [id, points] of [['tokyo', 15], ['sahara', 60], ['london', 40], ['antarctica', 70], ['paris', 20], ['graveyard', 55], ['reef', 7], ['window', 45], ['palace', 12], ['playroom', 70], ['cell', 8], ['summit', 10]] as const) {
    const stop = JOURNEY.find((x) => x.place === id)!, toy = TOYS.find((t) => t.needs === stop.last)!, p = new Progress(memory());
    const feat = (n: number) => {
      const s = new Session(stop.mode);
      if (id === 'reef' || id === 'cell' || id === 'summit') Object.defineProperty(s, 'result', { get: () => n });
      else if (id === 'tokyo' || id === 'paris') for (let i = 0; i < n; i++) make(s, 'rim');
      else if (id === 'sahara') s.tally.lucky = n;
      else if (id === 'palace') s.tally.swish = n;
      else while (s.result < n) make(s, 'rim');
      s.finish();
      p.record(s);
    };
    feat(points);
    assert.equal(p.unlocked(toy), false, `${toy.id} is not won anywhere else`);
    p.data.place = id;
    feat(5);
    assert.equal(p.unlocked(toy), false);
    feat(points);
    assert.ok(p.unlocked(toy) && starsOf(p.data, id)[2].won);
  }
});

test('every locked thing leads to where it is won', () => {
  const words: [RegExp, string][] = [[/Power Play|balloon|the cat/, 'power'], [/High Tide/, 'glass'], [/Shatter/, 'smash'], [/Moving Target/, 'endless'], [/Precision/, 'precision'], [/Classic/, 'classic']];
  const locked = [...BALLS, ...HOOPS, ...NETS, ...FLOORS, ...GLASSES, ...BOARDS, ...PLACES].filter((x) => !(x as Terms).price && (x.needs || (x as Terms).win || (x as Terms).rank));
  assert.ok(locked.length > 60);
  for (const it of locked as Terms[]) {
    const way = wayTo(it), how = ACHIEVEMENTS.find((a) => a.id === it.needs)?.how ?? '';
    if (it.win) { assert.ok('challenge' in way && CHALLENGES.some((c) => c.id === way.challenge), it.id); continue; }
    if (it.needs === 'topworld') { assert.deepEqual(way, { place: 'summit' }); continue; }
    const at = JOURNEY.find((s) => how.toLowerCase().endsWith(s.where.toLowerCase()));
    if (at) { assert.deepEqual(way, { place: at.place }, how); continue; }
    if (/challenge/.test(how)) { assert.deepEqual(way, { challenges: true }); continue; }
    const mode = words.find(([w]) => w.test(how))?.[1];
    if (mode) assert.deepEqual(way, { mode }, how); else assert.ok('mode' in way, how);
  }
});

test('every goal has its pictures, and the number that stands in its words', () => {
  const goals = [...CHALLENGES.map((c) => [c.goal, c.target] as const), ...ACHIEVEMENTS.map((a) => [a.how, a.goal] as const), ...JOURNEY.flatMap((s) => s.goals.map((g) => [g.how, g.goal] as const))];
  for (const [words, n] of goals) {
    const all = picturesOf(words);
    assert.ok(all.length, words);
    if (/\d/.test(words) && all.length === 1) assert.ok(words.replace(/,/g, '').includes(String(n)) || n === 1, words);
  }
  assert.deepEqual(picturesOf('3 swishes in a row'), ['swish']);
  assert.deepEqual(picturesOf('100 points in 2 minutes'), ['points']);
  assert.deepEqual(picturesOf('5 baskets in a row'), ['row']);
  assert.ok(!timesOf('30 points in 45 seconds') && timesOf('3 swishes in a row'));
});
