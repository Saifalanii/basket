import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Progress } from '../src/game/progress.ts';

test('the first of each kind is shown once, the biggest first', () => {
  const p = new Progress(null), next = () => p.debut;
  assert.equal(next(), null, 'nothing is won yet');
  p.data.achievements.first = 1; // a ball
  p.data.achievements.seaside = 1; // a place
  assert.deepEqual(next(), { kind: 'place', id: 'beach' });
  p.guide('place');
  assert.equal(next()?.kind, 'ball');
  p.see([`ball-${next()!.id}`]); // found without being shown
  assert.equal(next(), null);
  p.data.achievements.woodland = 1;
  assert.equal(next(), null, 'a second place is not a first');
});

test('a save from before knows the kinds that were looked at', () => {
  const p = new Progress({ getItem: () => JSON.stringify({ achievements: { first: 1, seaside: 1 }, seen: ['ball-classic', 'ball-street', 'place-none'] }), setItem: () => {} });
  assert.ok(p.data.guided!.includes('ball'));
  assert.equal(p.debut?.kind, 'place');
});

const memory = (seed: string) => {
  let kept = seed;
  return { getItem: () => kept, setItem: (_: string, v: string) => { kept = v; } };
};
test('aim help High goes back to Mid once, and stays when it is chosen again', () => {
  const store = memory(JSON.stringify({ settings: { aimHelp: 'high' } })), p = new Progress(store);
  assert.equal(p.data.settings.aimHelp, 'medium');
  p.data.settings.aimHelp = 'high';
  p.save();
  assert.equal(new Progress(store).data.settings.aimHelp, 'high');
  assert.equal(new Progress(memory(JSON.stringify({ settings: { aimHelp: 'low' } }))).data.settings.aimHelp, 'low');
});

test('every net has its picture', async () => {
  const { existsSync } = await import('node:fs');
  const { NETS } = await import('../src/render/themes.ts');
  for (const n of NETS) assert.ok(existsSync(new URL(`../public/nets/${n.id}.jpg`, import.meta.url)), n.id);
});

test('whoever wore the stained glass ball wears the one in its place', () => {
  assert.equal(new Progress(memory(JSON.stringify({ ball: 'stained' }))).data.ball, 'rainbow');
});
