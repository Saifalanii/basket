import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Vector3 } from 'three';
import { Recorder } from '../src/input/recorder.ts';

test('a recording waits for play, keeps raw readings, and stops after half a minute', async () => {
  const r = new Recorder();
  const at = new Vector3(0.1, -1, -0.4), pull = new Vector3(0, -18, 0);
  r.reading(1, 1, [9, 9, 9]);
  r.arm();
  r.reading(2, 1, [9, 9, 9]);
  assert.equal(r.frame(2, 1 / 60, at, pull), false, 'nothing is kept before it begins');
  r.begin(10, { tilt: 1 });
  let full = 0;
  for (let i = 0; i < 2000; i++) {
    const t = 10 + i / 60;
    r.reading(t, 0, [45.12345, -3, null]);
    if (i === 60) r.event(t, 'flick', 0.98765);
    if (r.frame(t, 1 / 60, at, pull)) full++;
  }
  assert.equal(full, 1);
  assert.equal(r.state, 'full');
  const data = JSON.parse(await r.toFile().text());
  assert.deepEqual(data.readings[0], [0, 0, 45.123, -3, null]);
  assert.deepEqual(data.events, [[1, 'flick', 0.988]]);
  assert.ok(Math.abs(data.ball.length - 1800) <= 1);
  assert.deepEqual(Object.keys(data).sort(), ['about', 'ball', 'columns', 'events', 'readings', 'setup']);
});
