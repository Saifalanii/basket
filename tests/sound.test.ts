import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { test } from 'node:test';
import { Vector3 } from 'three';
import { AMBIENCE, FILES, struck } from '../src/audio/sound.ts';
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
