import test from 'node:test';
import assert from 'node:assert/strict';
import { MeshLambertMaterial } from 'three';
import { yields } from '../src/render/press.ts';

/** As the grounds are made: the same lines, which write another shader for each place. */
const ground = (id: string) => {
  const m = new MeshLambertMaterial();
  m.customProgramCacheKey = () => id;
  m.onBeforeCompile = (s) => { s.fragmentShader += id; };
  return yields(m);
};

test('every place keeps its own shader for the ground', () => {
  assert.notEqual(ground('tokyo').customProgramCacheKey(), ground('sahara').customProgramCacheKey());
  assert.equal(ground('sahara').customProgramCacheKey(), ground('sahara').customProgramCacheKey());
});

test('without a name of its own, a material goes by its changes', () => {
  const a = new MeshLambertMaterial(), b = new MeshLambertMaterial();
  a.onBeforeCompile = (s) => { s.fragmentShader += '// a'; };
  b.onBeforeCompile = (s) => { s.fragmentShader += '// b'; };
  assert.notEqual(yields(a).customProgramCacheKey(), yields(b).customProgramCacheKey());
});
