import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Fog } from '../src/render/fog.ts';

test('glass steams up, a finger clears its path only, and it steams up again', () => {
  const fog = new Fog();
  fog.update(1, 0);
  assert.equal(fog.any, false);
  fog.update(1, 0.5);
  fog.update(1, 0.5);
  assert.equal(fog.at(0.5, 0.5), 1);
  assert.ok(fog.wipe(0.2, 0.5, 0.8, 0.5));
  assert.ok(!fog.wipe(0.2, 0.5, 0.8, 0.5), 'already clean');
  for (const x of [0.2, 0.5, 0.8]) assert.equal(fog.at(x, 0.5), 0);
  assert.equal(fog.at(0.5, 0.7), 1);
  fog.update(1, 0.25);
  assert.ok(Math.abs(fog.at(0.5, 0.5) - 0.25) < 1e-6);
  fog.update(1, -1.2);
  assert.equal(fog.any, false);
});

test('a finger may leave the screen, and its drips run down and stop', () => {
  const fog = new Fog();
  fog.fill(1);
  fog.wipe(-0.4, 1.3, 1.2, -0.2);
  fog.drip(0.5, 0.8, () => 0.5);
  for (let i = 0; i < 300; i++) fog.update(1 / 60, 0);
  assert.equal(fog.at(0.5, 0.75), 0);
  assert.equal(fog.at(0.95, 0.9), 1);
});
