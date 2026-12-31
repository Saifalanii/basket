import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { EMBLEMS, MEDALS, rimmed, RIMS, unrim } from '../src/game/emblems.ts';
import { ACHIEVEMENTS, BALLS, Progress } from '../src/game/progress.ts';
import { Session } from '../src/game/rules.ts';

const at = (id: string) => EMBLEMS.find((e) => e.id === id)!;
const memory = (save: object) => { let kept = JSON.stringify(save); return { getItem: () => kept, setItem: (_: string, v: string) => { kept = v; } }; };

test('every emblem has a picture, a name the store takes and a way to it', () => {
  const all = [...EMBLEMS, ...MEDALS];
  assert.equal(new Set(all.map((e) => e.id)).size, all.length);
  for (const e of all) {
    assert.match(e.id, /^[a-z]{1,16}$/);
    assert.ok(existsSync(new URL(`../public/emblems/${e.id}.webp`, import.meta.url)), e.id);
  }
  for (const e of EMBLEMS) assert.ok(e.price ? !e.needs : e.needs === 'stars' || ACHIEVEMENTS.some((a) => a.id === e.needs), e.id);
});

test('an emblem comes with its award, or for coins, and opening everything does not open it', () => {
  const kept = memory({ bank: 2500, totals: { bestStreak: 20 }, settings: { openAll: true } }), p = new Progress(kept);
  assert.ok(p.hasEmblem(at('fire'))); assert.ok(!p.hasEmblem(at('crown'))); assert.ok(!p.hasEmblem(at('star')));
  assert.ok(!p.buyEmblem(at('pizza')));
  assert.ok(p.buyEmblem(at('cherries'))); assert.ok(!p.buyEmblem(at('cherries')), 'only once');
  assert.equal(p.data.bank, 500);
  p.data.emblem = 'cherries'; p.save();
  assert.equal(new Progress(kept).data.emblem, 'cherries');
  p.data.emblem = 'crown'; p.save();
  assert.equal(new Progress(kept).data.emblem, '', 'nothing that is not owned');
});

test('baskets with a ball earn it better rims, and the one that is worn gets better by itself', () => {
  for (const b of BALLS) for (const r of RIMS) {
    assert.match(rimmed(b.id, r), /^[a-z]{1,16}$/, 'the store takes the name');
    assert.deepEqual(unrim(rimmed(b.id, r)), { ball: b.id, rim: r });
    assert.ok(existsSync(new URL(`../public/emblems/rims/${r.id}.webp`, import.meta.url)));
  }
  for (const e of [...EMBLEMS, ...MEDALS]) assert.equal(BALLS.some((b) => b.id === unrim(e.id)?.ball), false, e.id);
  const kept = memory({ settings: { openAll: true }, mastery: { classic: 49 } }), p = new Progress(kept);
  const round = (baskets: number, mode: 'classic' | 'practice' = 'classic') => { const s = new Session(mode); s.tally.baskets = baskets; return p.record(s).rim?.id ?? null; };
  assert.equal(round(5, 'practice'), null);
  assert.equal(p.scoredWith('classic'), 49, 'practice does not count');
  assert.equal(round(1), 'bronze');
  assert.equal(round(1), null, 'only told once');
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
