import assert from 'node:assert/strict';
import test from 'node:test';
import { Quaternion, Vector3 } from 'three';

// The toys draw their labels on a canvas, which there is none of here.
const nothing: unknown = new Proxy(() => {}, { get: (_t, k) => (k === Symbol.toPrimitive ? () => 1 : k === 'width' ? 1 : nothing), apply: () => nothing, set: () => true });
Object.assign(globalThis, { document: { createElement: () => ({ getContext: () => nothing }) } });
const { Hourglass, MINUTE } = await import('../src/toys/hourglass.ts');
const { Marbles, COUNT, inside } = await import('../src/toys/marbles.ts');
const { EightBall, ANSWERS } = await import('../src/toys/eightball.ts');
const { Earth } = await import('../src/toys/earth.ts');
const { Balloon } = await import('../src/toys/balloon.ts');
const { Cradle } = await import('../src/toys/cradle.ts');
const { Lava } = await import('../src/toys/lava.ts');

const DOWN = new Vector3(0, -1, 0), STILL = new Vector3(), OVER = new Quaternion(0, 0, 1, 0);
const run = (toy: { update(dt: number, down: Vector3, spin: Vector3, shake: number): void }, seconds: number, down = DOWN, shake = 0) => { for (let i = 0; i < seconds * 60; i++) toy.update(1 / 60, down, STILL, shake); };

test('the hourglass runs for one minute, and again when it is turned over', () => {
  const t = new Hourglass(), all = t.heaps[0].share + t.heaps[1].share;
  run(t, MINUTE);
  assert.equal(t.past.toFixed(3), '1.000');
  assert.equal(t.runs, false);
  t.group.quaternion.copy(OVER);
  assert.ok(t.past < 0.001);
  run(t, MINUTE - 3);
  assert.ok(t.runs && t.past > 0.9 && t.past < 1, `${t.past}`);
  run(t, 5);
  assert.ok(!t.runs && t.past > 0.999, `${t.past}`);
  assert.ok(Math.abs(t.heaps[0].share + t.heaps[1].share - all) < 1e-6);
});

test('sand stops when the hourglass lies down, and keeps a slope that is not too steep', () => {
  const t = new Hourglass();
  run(t, 3, new Vector3(1, -0.1, 0).normalize());
  assert.equal(t.runs, false);
  const flat = new Hourglass(), tilted = new Vector3(Math.sin(0.25), -Math.cos(0.25), 0);
  const before = flat.heaps[1].n.clone();
  run(flat, 1, tilted);
  assert.ok(before.angleTo(flat.heaps[1].n) < 0.02, 'a small tilt does not move the heap');
  run(flat, 1, new Vector3(Math.sin(1), -Math.cos(1), 0));
  assert.ok(before.angleTo(flat.heaps[1].n) > 0.3, 'a big one does');
});

test('marbles stay in the bottle whatever is done to it, do not sink into each other, and come to rest', () => {
  const t = new Marbles();
  const fine = (gap: number) => {
    for (let i = 0; i < COUNT; i++) {
      const p = t.pos[i];
      assert.ok(Number.isFinite(p.x) && Math.hypot(p.x, p.z) + t.size[i] < inside(p.y) + 0.03, `marble ${i} at ${p.toArray()}`);
      for (let j = 0; j < i; j++) assert.ok(p.distanceTo(t.pos[j]) > (t.size[i] + t.size[j]) * gap, `${i} and ${j} overlap`);
    }
  };
  for (let i = 0; i < 900; i++) t.update(1 / 60, new Vector3(Math.sin(i * 0.9) * 2, -1 + Math.cos(i * 1.3) * 2, Math.sin(i * 0.05)), new Vector3(Math.sin(i / 40) * 9, 3, 0), 1);
  assert.ok(t.knock() > 1);
  fine(0.7);
  run(t, 1.5, new Vector3(0, 1, 0));
  assert.ok(t.pos.every((p) => p.y > 0.1), 'upside down they all fall into the neck');
  run(t, 6);
  fine(0.9);
  t.knock();
  const lay = t.pos.map((p) => p.clone());
  run(t, 1);
  assert.equal(t.knock(), 0);
  assert.ok(Math.max(...t.pos.map((p, i) => p.distanceTo(lay[i]))) < 0.02, 'nothing creeps');
});

test('the 8 ball only answers after a shake, and not the same every time', () => {
  const t = new EightBall();
  run(t, 3);
  assert.equal(t.says, '');
  const heard = new Set<string>();
  for (let i = 0; i < 25; i++) {
    run(t, 0.5, DOWN, 0.8);
    assert.equal(t.says, '');
    run(t, 2.5);
    assert.ok(t.says && t.turnTo);
    heard.add(t.says);
  }
  assert.equal(ANSWERS.length, 20);
  assert.ok(heard.size > 6);
});

test('wax in the lamp goes all the way up and all the way down again, and stays inside', () => {
  const t = new Lava();
  let high = 0, low = 0, n = 0;
  const was = t.blobs.map(() => 0), trips = t.blobs.map(() => 0);
  for (let i = 0; i < 240 * 30; i++) {
    t.update(1 / 30, DOWN, STILL, 0);
    t.blobs.forEach((b, k) => {
      n++;
      if (b.p.y > 0.45) { high++; if (was[k] < 0) trips[k]++; was[k] = 1; }
      if (b.p.y < -0.35) { low++; was[k] = -1; }
      assert.ok(Math.hypot(b.p.x, b.p.z) < 0.37 && Math.abs(b.p.y) < 1);
    });
  }
  assert.ok(high / n > 0.12 && low / n > 0.12, `high ${(high / n).toFixed(2)} low ${(low / n).toFixed(2)}`);
  assert.ok(trips.filter((x) => x > 0).length > 7, `trips ${trips}`);
});

test('a shake blows the clouds off the Earth, and they come back', () => {
  const t = new Earth();
  run(t, 5);
  assert.equal(t.gone, 0);
  run(t, 0.6, DOWN, 1);
  assert.ok(t.gone > 0.3 && t.gone < 0.5, `${t.gone}`);
  run(t, 1, DOWN, 1);
  assert.equal(t.gone, 1);
  run(t, 2);
  assert.equal(t.gone, 1, 'clean for a while');
  run(t, 8);
  assert.ok(t.gone > 0.3 && t.gone < 0.7, `${t.gone}`);
  run(t, 10);
  assert.equal(t.gone, 0);
});

test('as many balls swing out on one side as fall in on the other, for a good while', () => {
  for (const n of [1, 2]) {
    const t = new Cradle();
    for (let i = 0; i < n; i++) t.angle[i] = -0.6;
    let most = 0, hits = 0;
    for (let i = 0; i < 80; i++) { run(t, 1 / 60); if (t.angle[4] > most) most = t.angle[4]; if (t.angle[4] > 0.5) for (let k = 0; k < 5; k++) assert.ok(k >= 5 - n ? t.angle[k] > 0.4 : Math.abs(t.angle[k]) < 0.08, `${n}: ${t.angle.map((a) => a.toFixed(2))}`); if (t.knock()) hits++; }
    assert.ok(most > 0.54 && hits > 0, `${n}: ${most}`);
    run(t, 12);
    assert.ok(Math.max(...t.angle.map(Math.abs)) > 0.03 || Math.max(...t.speed.map(Math.abs)) > 0.1, 'still going');
  }
});

test('the steel balls stay in their row whatever is done to them, and follow a finger', () => {
  const t = new Cradle();
  for (let i = 0; i < 900; i++) {
    t.update(1 / 60, new Vector3(Math.sin(i * 0.9) * 3, -1 + Math.cos(i * 1.3) * 3, Math.sin(i)));
    for (let k = 0; k < 5; k++) assert.ok(Math.abs(t.angle[k]) < 1.05 && (k === 0 || t.angle[k] > t.angle[k - 1] - 0.02), `${t.angle}`);
  }
  run(t, 90);
  t.knock();
  run(t, 1);
  assert.equal(t.knock(), 0, 'quiet at last');
  t.take('down', -0.33, -0.34); t.take('move', -0.75, -0.2);
  run(t, 1);
  assert.ok(t.angle[1] < -0.3 && t.angle[0] <= t.angle[1] + 0.01 && t.angle[2] > -0.05, `${t.angle}`);
  t.take('up', -0.75, -0.2);
  run(t, 0.7);
  assert.ok(t.angle[4] > 0.2 && t.angle[3] > 0.2, `${t.angle}`);
});

test('a balloon floats on its thread, follows a pull, bursts at a tap, and a new one comes', () => {
  const t = new Balloon(), whole = () => { for (const p of [t.pos, ...t.thread]) assert.ok(Number.isFinite(p.x + p.y + p.z)); };
  run(t, 5);
  const rest = t.pos.clone();
  assert.ok(rest.y > 0.2 && Math.abs(rest.x) < 0.15, `${rest.toArray()}`);
  t.take('down', t.thread[8].x, t.thread[8].y);
  for (let i = 0; i < 40; i++) { t.take('move', Math.min(0.6, i * 0.04), t.thread[8].y - 0.02); run(t, 1 / 60); }
  assert.ok(t.pos.x > rest.x + 0.1 && t.pos.y < rest.y, 'it comes along, and down');
  t.take('up', 0.6, 0);
  run(t, 3, new Vector3(0.5, -0.8, 0));
  assert.ok(t.pos.x < -0.2, 'it drifts uphill');
  run(t, 3);
  for (let i = 0; i < 300; i++) t.update(1 / 60, new Vector3(Math.sin(i * 0.9) * 3, -1 + Math.cos(i * 1.3) * 3, Math.sin(i) * 2));
  whole();
  run(t, 4);
  t.heard();
  t.take('down', t.pos.x, t.pos.y); t.take('up', t.pos.x, t.pos.y);
  assert.equal(t.heard(), 'pop');
  run(t, 1.5);
  assert.ok(t.thread.every((p) => p.y < -1.6), 'the thread has fallen');
  run(t, 9);
  assert.equal(t.heard(), 'inflate');
  assert.ok(t.gone === null && t.full === 1 && Math.abs(t.pos.y - rest.y) < 0.1);
  whole();
});

test('the toxic canister wakes when it is shaken, clicks faster, and goes dark again', async () => {
  const { Toxic } = await import('../src/toys/toxic.ts');
  const t = new Toxic(), down = new Vector3(0, -1, 0), still = new Vector3();
  const run = (seconds: number, shake: number) => { let n = 0; for (let i = 0; i < seconds * 60; i++) { t.update(1 / 60, down, still, shake); if (t.clicks()) n++; } return n; };
  const asleep = run(20, 0);
  assert.ok(t.energy < 0.01);
  run(1.5, 1);
  assert.ok(t.energy > 0.8, `awake ${t.energy}`);
  const awake = run(2, 0.6);
  assert.ok(awake / 2 > 5 * (asleep / 20 + 0.2), `${asleep} asleep, ${awake} awake`);
  run(30, 0);
  assert.ok(t.energy < 0.01, 'dark again');
  assert.ok(t.level.y > 0.999, 'and level');
  // Upside down the sludge runs to the other end.
  t.group.quaternion.set(0, 0, 1, 0);
  run(4, 0);
  assert.ok(t.level.y < -0.98);
});

test('the snow hangs in the water for a while, and then lies down', async () => {
  const { Globe, winter } = await import('../src/toys/globe.ts');
  const g = new Globe(winter()), down = new Vector3(0, -1, 0), still = new Vector3();
  const run = (seconds: number, shake: number) => { for (let i = 0; i < seconds * 60; i++) g.update(1 / 60, down, still, shake); };
  run(1.5, 1);
  run(6, 0);
  assert.ok(g.flying > 0.7, `after 6 s ${g.flying}`);
  run(30, 0);
  assert.ok(g.flying < 0.05, `after 36 s ${g.flying}`);
});

test('Mount Fuji wakes when it is shaken, throws out rock and lava, and goes back to sleep', async () => {
  const { Fuji } = await import('../src/toys/fuji.ts');
  const f = new Fuji(), down = new Vector3(0, -1, 0), still = new Vector3();
  const run = (seconds: number, shake: number) => { let n = 0; for (let i = 0; i < seconds * 60; i++) { f.update(1 / 60, down, still, shake); if (f.boom()) n++; } return n; };
  assert.equal(run(5, 0), 0);
  assert.ok(f.heat < 0.01);
  assert.equal(run(3, 0.9), 1, 'it blows once');
  assert.ok(f.heat > 0.7 && f.flow > 0.3, `${f.heat} ${f.flow}`);
  run(30, 0);
  assert.ok(f.heat < 0.03 && f.flow === 0, `asleep again ${f.heat} ${f.flow}`);
});

test('the London Eye turns by itself, with a finger and with a tilt, and a shake sets off fireworks', async () => {
  const { LondonEye } = await import('../src/toys/eye.ts');
  const e = new LondonEye(), still = new Vector3();
  const run = (seconds: number, x: number, shake: number) => { let n = 0; for (let i = 0; i < seconds * 60; i++) { e.update(1 / 60, new Vector3(x, -1, 0), still, shake); n += e.bangs(); } return n; };
  assert.equal(run(4, 0, 0), 0);
  assert.ok(e.angle > 0.4 && e.angle < 1);
  run(3, 0.4, 0);
  assert.ok(e.speed < -0.5, 'it follows the tilt');
  for (let i = 0; i < 20; i++) { const a = i * 0.08; e.take(i ? 'move' : 'down', Math.cos(a) * 0.9, 0.16 + Math.sin(a) * 0.9); e.update(1 / 60, new Vector3(0, -1, 0), still, 0); }
  e.take('up', 0, 0);
  assert.ok(e.speed > 3, `it follows the finger ${e.speed}`);
  assert.ok(run(3, 0, 0.9) > 3, 'fireworks');
  run(12, 0, 0);
  assert.ok(e.speed > 0.1 && e.speed < 0.3 && run(3, 0, 0) === 0, 'and all is calm again');
});

test('the magic lamp smokes when it is rubbed, not when the finger is beside it', async () => {
  const { MagicLamp } = await import('../src/toys/lamp.ts');
  const l = new MagicLamp(), down = new Vector3(0, -1, 0), still = new Vector3();
  const rub = (seconds: number, y: number) => { let n = 0; l.take('down', 0, y); for (let i = 0; i < seconds * 60; i++) { l.take('move', 0.45 * Math.sin(i / 7), y); l.update(1 / 60, down, still, 0); if (l.genie()) n++; } l.take('up', 0, y); return n; };
  assert.equal(rub(4, 1.2), 0);
  assert.ok(l.energy < 0.05);
  assert.equal(rub(5, -0.2), 1, 'the smoke bursts out once');
  assert.ok(l.energy > 0.55 && l.rubbing > 0.3);
  for (let i = 0; i < 1500; i++) l.update(1 / 60, down, still, 0);
  assert.ok(l.energy < 0.05 && l.rubbing < 0.01);
});

test('the Eiffel Tower lights up when it is shaken, and goes dark again', async () => {
  const { Tower } = await import('../src/toys/tower.ts');
  const t = new Tower(), down = new Vector3(0, -1, 0), still = new Vector3();
  const run = (seconds: number, shake: number) => { let n = 0; for (let i = 0; i < seconds * 60; i++) { t.update(1 / 60, down, still, shake); if (t.shimmer()) n++; } return n; };
  assert.equal(run(6, 0.05), 0);
  assert.ok(t.sparkle < 0.01);
  assert.equal(run(4, 0.9), 1);
  assert.ok(t.sparkle > 0.9);
  assert.equal(run(20, 0), 0);
  assert.ok(t.sparkle < 0.01);
});

test('the pumpkin is haunted once it has been shaken enough', async () => {
  const { Pumpkin } = await import('../src/toys/pumpkin.ts');
  const p = new Pumpkin(), down = new Vector3(0, -1, 0), still = new Vector3();
  const run = (seconds: number, shake: number) => { let n = 0; for (let i = 0; i < seconds * 60; i++) { p.update(1 / 60, down, still, shake); if (p.laugh()) n++; } return n; };
  assert.equal(run(1, 0.9), 0);
  assert.equal(run(1.5, 0.9), 1);
  assert.ok(p.haunted > 5);
  assert.equal(run(12, 0), 0);
  assert.ok(p.haunted === 0 && p.energy < 0.05);
});

test('the pufferfish puffs up, holds it, and lets it out', async () => {
  const { Pufferfish } = await import('../src/toys/puffer.ts');
  const f = new Pufferfish(), down = new Vector3(0, -1, 0), still = new Vector3();
  const run = (seconds: number, shake: number) => { const all: string[] = []; for (let i = 0; i < seconds * 60; i++) { f.update(1 / 60, down, still, shake); assert.ok(f.puff >= 0 && f.puff < 1.1); for (let c = f.heard(); c; c = f.heard()) all.push(c); } return all; };
  assert.deepEqual(run(5, 0.05), []);
  assert.deepEqual(run(2, 0.9), ['gulp']);
  assert.ok(f.puff > 0.9);
  assert.deepEqual(run(2, 0), []);
  assert.ok(f.puff > 0.9, 'it holds its breath');
  assert.deepEqual(run(7, 0), ['bubbles']);
  assert.ok(f.puff < 0.05);
});

test('the crown lights up when it is shaken, once, and calms down again', async () => {
  const { Crown } = await import('../src/toys/crown.ts');
  const c = new Crown(), down = new Vector3(0, -1, 0), still = new Vector3();
  const run = (seconds: number, shake: number) => { let n = 0; for (let i = 0; i < seconds * 60; i++) { c.update(1 / 60, down, still, shake); if (c.shimmer()) n++; } return n; };
  assert.equal(run(4, 0.05), 0);
  assert.equal(c.sparkle, 0);
  assert.equal(run(2, 0.9), 1);
  assert.ok(c.sparkle > 0.8);
  assert.equal(run(16, 0), 0);
  assert.equal(c.sparkle, 0);
});

test('the tin frog hops for as long as it was wound up, and then stands still', async () => {
  const { TinFrog, HOPS } = await import('../src/toys/frog.ts');
  const f = new TinFrog(), down = new Vector3(0, -1, 0), still = new Vector3();
  const run = (seconds: number, shake: number) => { const all: string[] = []; let high = 0; for (let i = 0; i < seconds * 60; i++) { f.update(1 / 60, down, still, shake); high = Math.max(high, f.height); assert.ok(f.height >= 0); for (let c = f.heard(); c; c = f.heard()) all.push(c); } return { all, high }; };
  assert.deepEqual(run(3, 0.05), { all: [], high: 0 });
  const winding = run(3, 0.9);
  assert.ok(f.wound === 1 && winding.all.length >= 3 && winding.all.every((c) => c === 'wind') && winding.high === 0);
  const hops = run(9, 0);
  assert.ok(hops.all.every((c) => c === 'hop') && Math.abs(hops.all.length - HOPS) <= 1, `${hops.all.length} hops`);
  assert.ok(hops.high > 0.2 && f.height === 0 && !f.hopping && Number(f.wound) === 0);
});

test('the penguin gets out when the ice is shaken to pieces, and it freezes over again', async () => {
  const { FrozenPenguin } = await import('../src/toys/penguin.ts');
  const p = new FrozenPenguin(), down = new Vector3(0, -1, 0), still = new Vector3();
  const run = (seconds: number, shake: number) => { const all: string[] = []; for (let i = 0; i < seconds * 60; i++) { p.update(1 / 60, down, still, shake); for (let c = p.heard(); c; c = p.heard()) all.push(c); } return all; };
  assert.deepEqual(run(10, 0.05), []);
  const said = run(2, 0.9);
  assert.equal(said.filter((c) => c === 'crack').length, 4);
  assert.ok(said.includes('burst') && p.free > 5);
  const after = run(14, 0);
  assert.ok(after.includes('freeze') && after.includes('squawk'));
  assert.ok(p.free === 0 && p.ice === 1 && p.cracked === 0);
});

test('the stream of the hourglass reaches the sand below, and stays inside the glass, however the phone is held', async () => {
  const { bulb } = await import('../src/toys/hourglass.ts');
  for (const lean of [[0, -1, 0], [0, -0.8, -0.6], [-0.35, -0.7, -0.62], [0.5, -0.7, -0.2], [0, -0.5, -0.86]]) {
    const t = new Hourglass(), down = new Vector3(...lean).normalize();
    for (let i = 0; i < 240; i++) t.update(1 / 60, down, new Vector3(), 0);
    assert.ok(t.runs, String(lean));
    const { path } = t, foot = path[path.length - 1];
    assert.ok(path[0].length() < 1e-6 && foot.y < -0.25, `${lean}: ends at ${foot.y}`);
    for (const p of path) assert.ok(Math.hypot(p.x, p.z) <= bulb(p.y), `${lean}: through the glass at ${p.y}`);
    for (let i = 1; i < path.length; i++) assert.ok(path[i].distanceTo(path[i - 1]) > 0.002, 'even steps');
  }
});

test('the ball and chain hangs together, rattles when shaken, swings when tilted and comes to rest', async () => {
  const { Chain, LINKS, LONG } = await import('../src/toys/chain.ts');
  const c = new Chain(), longest = () => Math.max(...c.at.slice(0, LINKS).map((p, i) => p.distanceTo(c.at[i + 1])));
  run(c, 1);
  assert.equal(c.rattle(), 0, 'left alone it is quiet');
  assert.ok(Math.abs(c.at[LINKS + 1].x) < 0.01);
  run(c, 1.5, new Vector3(0.5, -0.86, 0));
  assert.ok(c.at[LINKS + 1].x > 0.25, 'it swings to the lower side');
  let loud = 0;
  for (let i = 0; i < 180; i++) {
    const k = Math.sin(i * 0.5);
    c.update(1 / 60, new Vector3(k * 2, -1 + Math.cos(i * 0.6) * 2.4, k), STILL, 1);
    loud = Math.max(loud, c.rattle());
    assert.ok(longest() < LONG * 1.12 && c.at.every((p) => Number.isFinite(p.x + p.y + p.z)), 'no link is pulled out of the next');
    assert.ok(Math.abs(c.at[LINKS + 1].x) < 0.47, 'the ball stays between the sides');
  }
  assert.ok(loud > 0.3, `it rattles: ${loud}`);
  c.take('down', c.at[LINKS + 1].x, c.at[LINKS + 1].y); c.take('move', 0.4, 0.2); run(c, 1);
  assert.ok(c.at[LINKS + 1].x > 0.2, 'a finger pulls it');
  c.take('up', 0, 0); run(c, 25); c.rattle(); run(c, 2);
  assert.ok(Math.abs(c.at[LINKS + 1].x) < 0.05 && c.rattle() === 0, 'at rest again');
});

test('the toy car goes where the phone is tilted, drifts when it is tilted more, and stops when it is level', async () => {
  const { Drift } = await import('../src/toys/drift.ts');
  const d = new Drift(), tilt = (x: number) => new Vector3(x, -Math.sqrt(1 - x * x), 0);
  run(d, 1);
  assert.equal(d.speed, 0);
  run(d, 3, tilt(0.14));
  assert.ok(d.speed < -0.1 && d.slide < 0.1, 'a little: it just drives');
  run(d, 3, tilt(0.5));
  assert.ok(d.speed < -1.5 && d.slide > 0.6, `a lot: it slides ${d.slide}`);
  const before = d.nose;
  run(d, 3, tilt(-0.5));
  assert.ok(d.speed > 1.5 && d.slide > 0.6 && Math.abs(d.nose - before) > 1, 'the other way, and turned round');
  run(d, 5);
  assert.ok(d.speed === 0 && d.slide < 0.02 && Math.abs(Math.sin(d.nose)) < 0.05, 'level: it stands, straight on the road');
  run(d, 0.3, DOWN, 1); const spun = d.nose; run(d, 3);
  assert.ok(Math.abs(d.nose) > 6 && Math.abs(spun) > 0.5, 'a shake spins it round once');
});

test('confetti flies out of the champion cup when it is shaken, lands, and goes back in', async () => {
  const { Trophy } = await import('../src/toys/trophy.ts');
  const t = new Trophy();
  run(t, 1);
  assert.ok(t.flying === 0 && !t.cheer(), 'left alone, nothing flies');
  run(t, 0.8, DOWN, 0.9);
  assert.ok(t.flying > 30 && t.cheer() && !t.cheer(), `${t.flying} in the air, and one cheer`);
  run(t, 6);
  assert.equal(t.flying, 0, 'all of it has landed');
  run(t, 12); run(t, 0.8, DOWN, 0.9);
  assert.ok(t.flying > 30, 'and again');
});
