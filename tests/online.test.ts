import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Leaderboard, nth, placesOf, weekOf, type Card, type Row } from '../src/online/board.ts';
import { FIRST, LAST, newName } from '../src/online/names.ts';

const card = (): Card => ({ ball: 'gold', rank: 3, accuracy: 60.4, baskets: 10, streak: 4, power: 2, tide: 0, smash: 0, moving: 0, precision: 0 });
const memory = () => { let kept: string | null = null; return { getItem: () => kept, setItem: (_: string, v: string) => { kept = v; } }; };
/** A net that remembers what was written, or is down. */
const net = () => {
  type Sent = { board: string; score: number };
  const written: Sent[] = [], state = { down: false };
  const go = (async (url: string, o: { body: string }) => {
    if (state.down) throw new TypeError('offline');
    if (url.includes('signUp')) return Response.json({ idToken: 't', refreshToken: 'r', localId: 'me', expiresIn: '3600' });
    if (url.includes('securetoken')) return Response.json({ id_token: 't', refresh_token: 'r', expires_in: '3600' });
    for (const w of JSON.parse(o.body).writes ?? []) if (w.update) written.push({ board: w.update.name.split('/').at(-3), score: Number(w.update.fields.score.integerValue) });
    return Response.json({});
  }) as unknown as typeof fetch;
  return { written, state, go };
};

test('the rules of the store let in exactly the names on offer', () => {
  const rules = readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8'), lists = [...rules.matchAll(/\[(\d)\] in \[([^\]]*)\]/g)].map((m) => m[2].replaceAll("'", '').split(', '));
  assert.deepEqual(lists, [FIRST, LAST]);
  for (let i = 0; i < 200; i++) assert.match(newName(), /^[A-Z][a-z]+ [A-Z][a-z]+$/);
  assert.equal(new Set(FIRST).size * new Set(LAST).size, 4096);
});

test('nothing is sent before joining, and then the best so far', async () => {
  const { written, go } = net(), b = new Leaderboard(memory(), card, go);
  b.played(30); b.played(20);
  await b.send();
  assert.equal(written.length, 0);
  await b.join('Golden Gecko');
  assert.deepEqual(written.map((w) => w.score), [30, 30]);
  b.played(25);
  await b.send();
  assert.equal(written.length, 2, 'a lower score is not news');
});

test('a score made without a connection is sent later, also after a restart', async () => {
  const { written, state, go } = net(), kept = memory(), b = new Leaderboard(kept, card, go);
  await b.join('Golden Gecko');
  state.down = true;
  b.played(44);
  await assert.rejects(b.send());
  state.down = false;
  await new Leaderboard(kept, card, go).send();
  assert.deepEqual(written.map((w) => w.score), [44, 44]);
});

test('a new week starts empty on Monday, and all time goes on', async () => {
  let now = Date.UTC(2026, 11, 27, 20);
  const { written, go } = net(), b = new Leaderboard(memory(), card, go, () => now);
  await b.join('Golden Gecko');
  b.played(50); await b.send();
  now = Date.UTC(2026, 11, 28, 1);
  b.played(20); await b.send();
  assert.notEqual(weekOf(Date.UTC(2026, 11, 27)), weekOf(now));
  assert.deepEqual(written.filter((w) => w.board !== 'all').map((w) => w.score), [50, 20]);
  assert.deepEqual(new Set(written.filter((w) => w.board === 'all').map((w) => w.score)), new Set([50]));
});

test('equal scores share a place', () => {
  assert.deepEqual(placesOf([{ score: 9 }, { score: 9 }, { score: 7 }] as Row[]), [1, 1, 3]);
  assert.deepEqual([1, 2, 3, 4, 11, 12, 13, 21, 112].map(nth), ['1st', '2nd', '3rd', '4th', '11th', '12th', '13th', '21st', '112th']);
});
