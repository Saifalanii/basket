import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { test } from 'node:test';
import { Vector3 } from 'three';
import { AMBIENCE, FILES, hits, MENU, songAt, struck } from '../src/audio/sound.ts';
import { ROOM } from '../src/physics/dimensions.ts';
import { World } from '../src/physics/world.ts';

test('each side of the case is heard as what it is made of', () => {
  const thrown = (dir: [number, number, number]) => {
    const w = new World();
    w.field.set(0, 0, 0);
    w.pos.set(0, -1, -1);
    w.vel.set(...dir).multiplyScalar(6);
    let first = '';
    w.onImpact = (h) => { first ||= struck(h.surface, h.normal); };
    for (let i = 0; i < 480 && !first; i++) w.step();
    return first;
  };
  assert.ok(ROOM.floor < -1);
  assert.equal(thrown([0, -1, 0]), 'floor');
  assert.equal(thrown([0, 0, 1]), 'glass');
  assert.equal(thrown([1, 0, 0]), 'glass');
  assert.equal(thrown([-1, 0, 0]), 'glass');
  assert.equal(thrown([0, 0, -1]), 'back');
  assert.equal(struck('rim', new Vector3(0, 1, 0)), 'rim');
  assert.equal(struck('board', new Vector3(0, 0, 1)), 'board');
});

test('every sound the game asks for is there and not empty', () => {
  for (const f of [...Object.values(FILES).flat(), ...Object.values(AMBIENCE).map((a) => a.file)]) {
    const path = `public/sounds/${f}.mp3`;
    assert.ok(existsSync(path) && statSync(path).size > 2000, path);
  }
});

test('one sound gives way to another without a cut, also when it turns round halfway', async () => {
  const { Fade, CROSS } = await import('../src/audio/fade.ts');
  const make = () => {
    let points: [number, number][] = [];
    const param = { value: 0, cancelScheduledValues: () => { points = []; }, setValueAtTime: (v: number, t: number) => { points.push([t, v]); }, linearRampToValueAtTime: (v: number, t: number) => { points.push([t, v]); } };
    const heard = (t: number) => {
      const i = points.findIndex(([at]) => at > t);
      if (i < 0) return points[points.length - 1][1];
      const [a, b] = [points[i - 1], points[i]];
      return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]);
    };
    return { fade: new Fade(param as unknown as AudioParam), heard };
  };
  const a = make(), b = make();
  a.fade.go(1, 0, 0);
  assert.equal(a.heard(0), 1, 'at once, if it takes no time');
  a.fade.go(0, 5); b.fade.go(1, 5);
  for (let t = 5; t < 5 + CROSS; t += 0.05) assert.ok(Math.abs(a.heard(t) ** 2 + b.heard(t) ** 2 - 1) < 0.02, `as loud all the way, at ${t}`);
  assert.ok(a.heard(9) < 1e-6 && b.heard(9) > 0.999);
  b.fade.go(0, 10);
  const before = b.heard(10.7), seconds = b.fade.go(1, 10.7);
  assert.ok(Math.abs(b.heard(10.7) - before) < 0.01 && before > 0.3 && before < 0.99);
  assert.ok(Math.abs(seconds - 0.7) < 1e-6);
});

test('the song of the menu goes on where it was left, and its whistle is heard only once', () => {
  assert.equal(songAt(0, 5), 5); // still in its start
  assert.ok(Math.abs(songAt(5, 20) - 25) < 1e-9);
  const end = MENU.from + MENU.loop;
  assert.ok(Math.abs(songAt(0, end + 3) - (MENU.from + 3)) < 1e-9);
  for (let at = 0, i = 0; i < 40; i++) { at = songAt(at, 37.3); assert.ok(at < end && (i === 0 || at >= MENU.from), String(at)); }
});

test('a combo climbs a step with each basket, has a run of hits every fifth, and never sounds the same twice in a row', () => {
  const single = [2, 3, 4, 6, 7, 8, 9].map((n) => hits(n));
  single.forEach((h, i) => { assert.equal(h.length, 1); assert.equal(h[0][1], i); });
  assert.deepEqual([5, 10, 15, 20].map((n) => hits(n).length), [3, 5, 3, 5]);
  for (let n = 2; n < 60; n++) {
    const h = hits(n);
    assert.notDeepEqual(h, hits(n + 1), `${n}`);
    h.forEach(([at, up], i) => { assert.ok(up >= 0 && up <= 7); assert.ok(!i || at > h[i - 1][0]); });
  }
});
