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
