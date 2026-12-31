import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { EMBLEMS, MEDALS } from '../src/game/emblems.ts';
import { ACHIEVEMENTS, Progress } from '../src/game/progress.ts';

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
