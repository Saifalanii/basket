import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { placePicture, rimmed, RIMS, unrim } from '../src/game/emblems.ts';
import { BALLS, Progress, ballNow } from '../src/game/progress.ts';
import { Session } from '../src/game/rules.ts';

const memory = (save: object) => { let kept = JSON.stringify(save); return { getItem: () => kept, setItem: (_: string, v: string) => { kept = v; } }; };

test('emblems that were bought before are paid back, and none stays on', () => {
  const kept = memory({ bank: 100, bought: ['emblem-pizza', 'emblem-crown', 'tiger'], emblem: 'pizza', themesPaid: true }), p = new Progress(kept);
  assert.equal(p.data.bank, 33_100);
  assert.deepEqual(p.data.bought, ['tiger']);
  assert.equal(p.data.emblem, '');
  p.save();
  assert.equal(new Progress(kept).data.bank, 33_100, 'once');
});

test('baskets with a ball earn it better rims, and the one that is worn gets better by itself', () => {
  for (const b of BALLS) for (const r of RIMS) {
    assert.match(rimmed(b.id, r), /^[a-z]{1,16}$/, 'the store takes the name');
    assert.deepEqual(unrim(rimmed(b.id, r)), { ball: b.id, rim: r });
    assert.ok(existsSync(new URL(`../public/emblems/rims/${r.id}.webp`, import.meta.url)));
  }
  for (const place of [1, 2, 3]) assert.ok(existsSync(new URL(`../public/${placePicture(place)}`, import.meta.url)));
  for (const old of ['', 'pizza', 'balloon', 'first']) assert.ok(!BALLS.some((b) => b.id === unrim(old)?.ball), old);
  const kept = memory({ settings: { openAll: true }, mastery: { classic: 49 } }), p = new Progress(kept);
  const round = (baskets: number, mode: 'classic' | 'practice' = 'classic') => { const s = new Session(mode); s.tally.baskets = baskets; return p.record(s).rim?.id ?? null; };
  assert.equal(round(5, 'practice'), null);
  assert.equal(p.scoredWith('classic'), 49, 'practice does not count');
  assert.equal(round(1), 'bronze');
  assert.equal(round(1), null, 'only told once');
  assert.equal(p.shown, 'ballbclassic', 'the ball played with is shown without asking');
  p.wearBall('classic');
  assert.equal(round(200), 'silver');
  assert.equal(p.data.emblem, 'ballsclassic');
  p.save();
  assert.equal(new Progress(kept).data.emblem, 'ballsclassic');
  p.data.emblem = 'balloclassic'; p.save();
  assert.equal(new Progress(kept).data.emblem, 'ballsclassic', 'nothing better than was earned');
  p.data.ball = 'tiger';
  assert.equal(round(80), null, 'a ball that is not owned earns nothing');
});

test('a ball that was taken out hands everything on to the one in its place', () => {
  const save = { ball: 'sky', bought: ['sky', 'tiger'], mastery: { sky: 180, swirl: 30, classic: 5 }, emblem: 'ballbsky', bank: 70 };
  const p = new Progress({ getItem: () => JSON.stringify(save), setItem: () => {} });
  assert.equal(p.data.ball, 'swirl');
  assert.deepEqual(p.data.bought, ['swirl', 'tiger']);
  assert.deepEqual([p.data.mastery.swirl, p.data.mastery.sky, p.data.bank], [210, undefined, 70]);
  assert.equal(p.data.emblem, 'ballsswirl');
  for (const b of BALLS) assert.equal(ballNow(b.id), b.id);
  for (const id of ['stained', 'pinkcamo', 'wool', 'denim', 'showtime', 'mintcandy', 'grass', 'sky', 'sorbet']) assert.ok(BALLS.some((b) => b.id === ballNow(id)), id);
});
