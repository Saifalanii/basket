import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Vector3 } from 'three';
import { BALL_R, PANE, BOARD, GRAVITY, METRES, RIM, RIM_R, RIM_TUBE, ROOM, sideAt, GUST, NET_COLS, NET_LENGTH, NET_ROWS } from '../src/physics/dimensions.ts';
import { ROLL_PULL, World } from '../src/physics/world.ts';

/** Small seeded generator, so failures repeat. */
function rng(seed: number) {
  return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
}
const run = (w: World, s: number) => { for (let i = 0; i < s * 240; i++) w.step(); };

test('the ball stays inside, outside the rim, finite and continuous under violent motion', () => {
  const r = rng(7);
  const w = new World();
  const last = new Vector3().copy(w.pos);
  let worstShell = 0, worstRim = 0, worstJump = 0;
  for (let i = 0; i < 240 * 60; i++) {
    if (i % 20 === 0) w.field.set(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(90);
    if (i % 400 === 0) w.kick(new Vector3(r() - 0.5, r(), r() - 0.5).multiplyScalar(14));
    w.step();
    assert.ok(Number.isFinite(w.pos.x + w.pos.y + w.pos.z + w.spin.length()));
    worstShell = Math.max(worstShell, Math.abs(w.pos.x) - (sideAt(w.pos.z) - BALL_R) - 0.004, w.pos.y - (ROOM.top - BALL_R), ROOM.floor + BALL_R - w.pos.y, w.pos.z + BALL_R, BALL_R - ROOM.depth - w.pos.z);
    const away = Math.hypot(w.pos.x - RIM.x, w.pos.z - RIM.z), radial = away - RIM_R;
    const dip = w.rim.pitch * (RIM.z + ((w.pos.z - RIM.z) / away) * RIM_R - (BOARD.z + BOARD.halfDepth)) + w.rim.roll * (w.pos.x / away) * RIM_R;
    worstRim = Math.max(worstRim, BALL_R + RIM_TUBE - Math.hypot(radial, w.pos.y - RIM.y + dip));
    worstJump = Math.max(worstJump, w.pos.distanceTo(last));
    last.copy(w.pos);
  }
  assert.ok(worstShell < 1e-6, `escaped the room by ${worstShell}`);
  assert.ok(worstRim < 0.02, `sank ${worstRim} into the rim`);
  assert.ok(worstJump < 0.075, `jumped ${worstJump} in one step`);
});

test('contacts and rolling never create energy', () => {
  // The pull towards the middle does work by design, so contacts are checked without it.
  const room = ROOM as { home: number };
  const home = room.home;
  room.home = Infinity;
  const w = new World();
  w.pos.set(0.5, 0.3, -0.5);
  const energy = () => 0.5 * w.vel.lengthSq() + (0.5 * 2 / 3) * BALL_R ** 2 * w.spin.lengthSq() + GRAVITY * w.pos.y;
  let e = energy();
  for (let i = 0; i < 240 * 8; i++) {
    w.step();
    const now = energy();
    assert.ok(now < e + 0.03, `energy rose by ${now - e} at step ${i}`);
    e = Math.min(e, now);
  }
  room.home = home;
});

test('a tilted toy makes the ball roll, without slipping, to the low side', () => {
  const w = new World();
  w.field.set(GRAVITY * Math.sin(0.4), -GRAVITY * Math.cos(0.4), 0);
  run(w, 0.15);
  assert.ok(w.vel.x > 0.1);
  assert.ok(Math.abs(w.spin.z) > 0.5, 'rolling turns the ball');
  const n = new Vector3(0, 1, 0);
  const slip = new Vector3().crossVectors(w.spin, n.clone().multiplyScalar(-BALL_R)).add(w.vel);
  slip.addScaledVector(n, -slip.dot(n));
  assert.ok(slip.length() < 0.05, `slip ${slip.length()}`);
  run(w, 6);
  assert.ok(Math.abs(w.pos.x - (sideAt(w.pos.z) - PANE - BALL_R)) < 0.02, `against the inside of the glass, not in it: ${w.pos.x}`);
  const at = w.pos.clone();
  run(w, 1);
  assert.ok(w.pos.distanceTo(at) < 0.002, 'and stays there');
});

test('the net bulges as the ball passes and then recovers', () => {
  const w = new World();
  run(w, 1);
  const rest = w.net.energy;
  w.pos.set(RIM.x, RIM.y + 0.6, RIM.z);
  w.vel.set(0, -2, 0);
  let peak = 0, through = false;
  for (let i = 0; i < 240; i++) { w.step(); peak = Math.max(peak, w.net.energy); through ||= w.pos.y < RIM.y - 0.7; }
  assert.ok(peak > rest * 3 + 0.003, `peak ${peak}, rest ${rest}`);
  assert.ok(through, 'the ball leaves through the net');
  run(w, 3);
  assert.ok(Math.abs(w.net.energy - rest) < 0.004);
});

test('the board bounces the ball inside its curved outline and lets it past outside', () => {
  const throwAt = (x: number, y: number) => {
    const w = new World();
    let hit = false;
    w.onImpact = (h) => { hit ||= h.surface === 'board'; };
    w.field.set(0, 0, 0);
    w.pos.set(x, y, -1.2);
    w.vel.set(0, 0, -3);
    run(w, 0.3);
    return hit;
  };
  assert.ok(throwAt(0, 0.8), 'middle');
  assert.ok(throwAt(0, 1.2), 'the ball overlaps the top of the dome');
  assert.ok(!throwAt(0, 1.4), 'above the dome');
  assert.ok(throwAt(0.5, 0.85), 'shoulder');
  assert.ok(!throwAt(0.76, 1.16), 'past the shoulder, where a square corner would have been');
});

test('a rolling ball speeds up like a hollow one, on a slope made steeper for the game', () => {
  for (const [slope, boost, lean] of [[7, ROLL_PULL, 0], [3, 1 + (ROLL_PULL - 1) / 2, 0], [3, 1 + (ROLL_PULL - 1) / 2, -5]]) {
    const w = new World();
    w.pos.set(0, ROOM.floor + BALL_R, ROOM.homeZ);
    for (let i = 0; i < 60; i++) w.step();
    w.field.set(slope, -GRAVITY, lean);
    w.vel.set(0, 0, 0);
    w.spin.set(0, 0, 0);
    for (let i = 0; i < 4; i++) w.step(); // a moment, before drag matters
    const pull = w.vel.x / (4 / 240);
    const expected = 0.6 * slope * boost - (lean ? 0.007 : 0.015) * GRAVITY; // less the rolling resistance
    assert.ok(Math.abs(pull - expected) < 0.4, `slope ${slope}, lean ${lean}: ${pull}, not ${expected}`);
  }
});

test('a hard shake sends the ball flying but never out of the case', () => {
  const r = rng(3);
  const w = new World();
  let fastest = 0, hits = 0;
  w.onImpact = (h) => { if (h.speed > 1) hits++; };
  w.onStep = (x) => {
    fastest = Math.max(fastest, x.vel.length());
    const { x: px, y, z } = x.pos;
    assert.ok(Number.isFinite(px + y + z));
    assert.ok(Math.abs(px) < sideAt(z) - BALL_R + 0.03 && z < -BALL_R + 0.03 && z > -ROOM.depth + BALL_R - 0.03, `out at ${px} ${y} ${z}`);
    assert.ok(y > ROOM.floor + BALL_R - 0.03 && y < ROOM.top - BALL_R + 0.03, `out at height ${y}`);
  };
  for (let i = 0; i < 200; i++) {
    w.rattle(new Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), 1, r);
    run(w, 0.1);
  }
  assert.ok(fastest > 11 && hits > 80, `${fastest} ${hits}`);
  w.onStep = null;
  run(w, 6);
  assert.ok(w.vel.length() < 0.3, `still moving at ${w.vel.length()}`);
});

test('the ball bounces as the official rule asks, from 1.8 m and at the end too', () => {
  const w = new World();
  const floor = ROOM.floor + BALL_R;
  const drop = Math.min(1.8 / METRES, ROOM.top - BALL_R - 0.05 - floor);
  w.pos.set(0, floor + drop, ROOM.homeZ);
  w.vel.set(0, 0, 0);
  const tops: number[] = [];
  let up = false;
  for (let i = 0; i < 240 * 5; i++) {
    w.step();
    if (w.vel.y > 0) up = true;
    else if (up) { tops.push(w.pos.y - floor); up = false; }
  }
  const share = [drop, ...tops].slice(0, 6).map((h, i) => tops[i] / h);
  for (const x of share.slice(0, 4)) assert.ok(x > 0.53 && x < 0.605, `${share}`); // rule: 0.575-0.603, less air
  assert.ok(w.vel.length() < 0.05, 'and then it rests');
});

test('a rolling ball rolls on: little is lost in half a second', () => {
  const room = ROOM as { home: number };
  const home = room.home;
  room.home = Infinity;
  const w = new World();
  w.pos.set(-0.7, ROOM.floor + BALL_R, -1);
  w.vel.set(2, 0, 0);
  w.spin.set(0, 0, -2 / BALL_R);
  for (let i = 0; i < 120; i++) w.step();
  assert.ok(w.vel.x > 1.7, `${w.vel.x}`);
  room.home = home;
});

test('the rim gives under a hard ball, softens the bounce, and springs back to rest', () => {
  const drop = (x: number, z: number, speed: number) => {
    const w = new World();
    w.field.set(0, 0, 0);
    w.pos.set(x, RIM.y + RIM_TUBE + BALL_R + 0.03, z);
    w.vel.set(0, -speed, 0);
    let pitch = 0, roll = 0;
    const energy = () => w.vel.lengthSq() / 2 + (BALL_R ** 2 / 3) * w.spin.lengthSq();
    const before = energy();
    for (let i = 0; i < 40; i++) { w.step(); if (Math.abs(w.rim.pitch) > Math.abs(pitch)) pitch = w.rim.pitch; if (Math.abs(w.rim.roll) > Math.abs(roll)) roll = w.rim.roll; }
    assert.ok(energy() < before, 'the ball gains nothing');
    const back = w.vel.y / speed;
    w.pos.set(0, ROOM.floor + BALL_R, -0.4); // out of the way
    w.vel.set(0, 0, 0);
    run(w, 1.5);
    assert.ok(Math.abs(w.rim.pitch) + Math.abs(w.rim.roll) < 1e-4, 'at rest again');
    return { pitch, roll, back };
  };
  const front = drop(0, RIM.z + RIM_R, 6);
  assert.ok(front.pitch > 0.01 && front.pitch < 0.08, `bent ${front.pitch}`);
  assert.ok(front.back > 0.4 && front.back < 0.62, `bounced at ${front.back}`);
  assert.ok(drop(0, RIM.z + RIM_R, 2).pitch < front.pitch / 2, 'a soft touch bends it less');
  const right = drop(RIM_R, RIM.z, 6), left = drop(-RIM_R, RIM.z, 6);
  assert.ok(right.roll > 0.005 && Math.abs(left.roll + right.roll) < 1e-9, 'it leans to the side that was hit');
});

test('the net does not throw the ball sideways', () => {
  for (const [dx, dz] of [[0.05, 0], [-0.05, 0], [0, 0.05], [0.03, -0.03]]) for (const vx of [0, 0.4, -0.4]) {
    const w = new World();
    w.pos.set(dx, 0.5, RIM.z + dz);
    w.vel.set(0, -3, 0);
    while (w.pos.y > RIM.y - 0.05) w.step();
    w.vel.x = vx;
    const before = Math.hypot(w.vel.x, w.vel.z);
    while (w.pos.y > RIM.y - 0.9) w.step();
    assert.ok(Math.hypot(w.vel.x, w.vel.z) < before + 0.02, `${dx} ${dz} ${vx}: left at ${w.vel.x}`);
  }
});

test('a ball that glances off the ring still drops out of the net almost straight', () => {
  for (const vx of [-1.4, -0.7, 0.7, 1.4]) {
    const w = new World();
    w.pos.set(0, RIM.y - 0.05, RIM.z);
    w.vel.set(vx, -3.5, 0);
    w.spin.set(0, 0, -vx * 5);
    while (w.pos.y > RIM.y - 0.9) w.step();
    assert.ok(w.spin.length() < 2.5, `spin ${w.spin.length()}`);
    assert.ok(Math.abs(w.vel.x) < 0.35 * Math.abs(vx), `${vx}: left at ${w.vel.x}`);
  }
});

test('a tilt moves a bouncing ball as it moves a rolling one, but leaves a ball on the rim alone', () => {
  const pushed = (y: number) => {
    const w = new World();
    w.field.set(6, -GRAVITY, 0);
    w.pos.set(0, y, -0.4);
    w.vel.set(0, 0, 0);
    run(w, 0.25);
    return w.vel.x / (6 * 0.25);
  };
  assert.ok(pushed(-0.8) > 1.8, `below the hoop ${pushed(-0.8)}`);
  assert.ok(Math.abs(pushed(1.2) - 1) < 0.05, `above it ${pushed(1.2)}`);
});

test('a slight tilt rolls the ball gently, and a big one makes it race', () => {
  const fastest = (degrees: number) => {
    const w = new World(), a = (degrees * Math.PI) / 180;
    run(w, 1);
    let v = 0;
    for (let i = 0; i < 240 * 2; i++) {
      w.field.set(GRAVITY * Math.sin(a), -GRAVITY * Math.cos(a), 0);
      w.step();
      v = Math.max(v, w.vel.x);
    }
    return v;
  };
  assert.ok(fastest(5) > 0.05 && fastest(5) < 0.35, `5 degrees ${fastest(5)}`);
  assert.ok(fastest(12) < 1.4, `12 degrees ${fastest(12)}`);
  assert.ok(fastest(30) > 3, `30 degrees ${fastest(30)}`);
});

test('on a level phone the ball stays where it lies sideways, and comes forward to be shot', () => {
  const w = new World();
  run(w, 0.8);
  w.pos.set(0.6, w.pos.y, -1.6);
  w.vel.set(0, 0, 0);
  run(w, 2);
  assert.ok(Math.abs(w.pos.x - 0.6) < 0.02, `moved sideways to ${w.pos.x}`);
  assert.ok(Math.abs(w.pos.z + 0.4) < 0.15 && w.vel.length() < 0.3, `after 2 s at ${w.pos.toArray()}`);

  // A steady tilt rolls it some way and holds it there; easing the tilt never rolls it back up.
  const tilt = (deg: number) => w.field.set(GRAVITY * Math.sin(deg / 57.3), -GRAVITY * Math.cos(deg / 57.3), 0);
  w.pos.x = 0; w.vel.set(0, 0, 0);
  tilt(9); run(w, 2.5);
  const there = w.pos.x;
  assert.ok(there > 0.15 && there < 0.7 && w.vel.length() < 0.1, `9 degrees: ${there}`);
  tilt(3); run(w, 2);
  assert.ok(Math.abs(w.pos.x - there) < 0.03, `rolled back from ${there} to ${w.pos.x}`);
});

test('a ball struck by lightning hangs still for its time, whatever the phone does, and then drops', () => {
  const w = new World();
  w.field.set(0, -GRAVITY, 0);
  w.pos.set(0, 0.5, -0.8);
  w.vel.set(1, 3, -1);
  w.freeze(1.5);
  const at = w.pos.clone();
  for (let i = 0; i < 1.4 * 240; i++) { if (i % 50 === 0) w.kick(new Vector3(5, 5, 0)); w.step(); }
  assert.equal(w.pos.distanceTo(at), 0);
  run(w, 0.3);
  assert.ok(w.pos.y < at.y - 0.05 && Math.abs(w.pos.x - at.x) < 0.01);
});

test('ice on the hoop keeps every ball out, lets none lie on it, and lets the one that breaks it through', () => {
  const r = rng(3);
  for (const lean of [0, 6, 12]) for (let k = 0; k < 40; k++) {
    const w = new World();
    w.lid = true;
    w.field.set((r() - 0.5) * 4, -Math.sqrt(GRAVITY ** 2 - lean ** 2), -lean);
    w.pos.set((r() - 0.5) * 0.5, RIM.y + 0.6 + r(), RIM.z + (r() - 0.5) * 0.5);
    w.vel.set(0, -8 * r(), 0);
    let inside = false;
    for (let i = 0; i < 240 * 5; i++) { w.step(); inside ||= Math.hypot(w.pos.x, w.pos.z - RIM.z) < 0.1 && Math.abs(w.pos.y - RIM.y) < 0.1; }
    assert.ok(!inside, 'came through');
    assert.ok(w.pos.y < RIM.y, `stuck at ${w.pos.toArray()} leaning ${lean}`);
  }
  const w = new World();
  w.lid = true;
  w.field.set(0, -GRAVITY, 0);
  w.pos.set(0, RIM.y + 1, RIM.z);
  w.vel.set(0, -3, 0);
  let hit = 0;
  w.onImpact = (i) => { if (i.surface === 'ice') hit = i.speed; };
  w.onStep = () => { if (hit) { w.breakLid(hit); hit = 0; } };
  run(w, 0.6);
  assert.ok(w.pos.y < RIM.y - 0.2 && Math.hypot(w.pos.x, w.pos.z - RIM.z) < 0.4, `${w.pos.toArray()}`);
});

test('the wind carries a ball in the air a little to the right, most in front of the hole, and leaves one on the floor alone', () => {
  const drift = (wind: number, y: number, z: number, vy: number, steps: number) => {
    const w = new World();
    w.wind = wind;
    w.pos.set(-0.4, y, z);
    w.vel.set(0, vy, 0);
    for (let i = 0; i < steps; i++) w.step();
    return w.pos.x + 0.4;
  };
  assert.equal(drift(0, 0.8, -0.85, 0, 120), 0);
  const far = drift(1, 1.6, -0.3, 0, 100), near = drift(1, GUST.y, GUST.z, 3, 100);
  assert.ok(far > 0.01 && near > far * 1.3 && near < 0.3, `${far} ${near}`);
  assert.ok(Math.abs(drift(1, ROOM.floor + BALL_R, -0.4, 0, 960)) < 0.03);
});

test('a popped ball stays in the case and below the hoop, lies down, and a new one drops in', () => {
  for (let k = 0; k < 20; k++) {
    const w = new World();
    w.pos.set((k / 19 - 0.5) * 1.4, ROOM.floor + BALL_R, -0.3 - (k % 5) * 0.35);
    w.pop();
    let far = 0;
    for (let i = 0; i < 1.1 * 240; i++) { const x = w.pos.clone(); w.step(); far += x.distanceTo(w.pos); assert.ok(Math.abs(w.pos.x) < 1.1 && w.pos.y < RIM.y && w.pos.y > ROOM.floor && w.pos.z < 0.05 && w.pos.z > -ROOM.depth); }
    assert.ok(far > 2.5, `it flies about: ${far}`);
    for (let i = 0; i < 0.9 * 240; i++) w.step();
    assert.ok(w.limp === 1 && w.pos.y < ROOM.floor + BALL_R + 0.1, `${w.pos.y}`);
    for (let i = 0; i < 0.3 * 240; i++) w.step();
    assert.ok(w.popped === null && w.pos.y > RIM.y);
  }
});

/** Where the hem of the net is, from where it hangs when the phone is upright. */
const hem = (w: World) => {
  const at = [0, 0, 0], first = (NET_ROWS - 1) * NET_COLS;
  for (let i = first; i < first + NET_COLS; i++) for (let c = 0; c < 3; c++) at[c] += (w.net.pos[i * 3 + c] - w.net.rest[i * 3 + c]) / NET_COLS;
  return at;
};
/** The net alone, with the ball held out of the way. */
const aside = (w: World, seconds: number, each?: (i: number) => void) => {
  for (let i = 0; i < seconds * 240; i++) { w.pos.set(0, ROOM.floor + 0.3, -0.4); w.vel.set(0, 0, 0); each?.(i); w.step(); }
};

test('the net swings to the side the phone is tilted to, past it and back, and chain for longer than cord', () => {
  const still = [false, true].map((chain) => {
    const w = new World();
    w.net.chain = chain;
    aside(w, 1);
    w.field.set(8, -17, 0);
    let far = 0, last = 0;
    const xs: number[] = [];
    aside(w, 5, () => { const [x] = hem(w); far = Math.max(far, x); xs.push(x); });
    const end = xs[xs.length - 1];
    xs.forEach((x, i) => { if (Math.abs(x - end) > 0.01) last = i / 240; });
    assert.ok(end > 0.07 && end < 0.15, `hangs ${end} over`);
    assert.ok(far > end * 1.2, `swings to ${far}`);
    return last;
  });
  assert.ok(still[1] > still[0] * 1.3, `${still}`);
});

test('a swish throws cords up, chain less, and they are down again soon', () => {
  const [cord, chain] = [false, true].map((heavy) => {
    const w = new World();
    w.net.chain = heavy;
    aside(w, 1);
    w.pos.set(0, RIM.y + 0.3, RIM.z);
    w.vel.set(0, -5, 0);
    let up = 0, high = 0;
    const look = () => { const y = hem(w)[1]; up = Math.max(up, y); if (y > 0.1) high += 1 / 240; };
    while (w.pos.y > RIM.y - 0.7) { w.step(); look(); }
    aside(w, 2, look);
    assert.ok(high < 0.18, `up for ${high} s`);
    return up;
  });
  assert.ok(cord > 0.15 && chain < cord * 0.85 && chain > 0.05, `${cord} ${chain}`);
});

test('however wildly the phone is shaken, the net stays in one piece on the ring', () => {
  for (const chain of [false, true]) {
    const w = new World();
    w.net.chain = chain;
    aside(w, 4, (i) => w.field.set(90 * Math.sin(i * 0.11), -18 + 90 * Math.sin(i * 0.17), 90 * Math.cos(i * 0.13)));
    for (let k = 0; k < w.net.pos.length; k++) assert.ok(Math.abs(w.net.pos[k] - w.net.rest[k]) < NET_LENGTH * 1.6, `${chain} ${k}: ${w.net.pos[k] - w.net.rest[k]}`);
    w.field.set(0, -GRAVITY, 0);
    aside(w, 5);
    assert.ok(Math.hypot(...hem(w)) < 0.02);
  }
});

test('after a basket the ball comes off the floor to one side, as often left as right, and is still on the court', () => {
  let left = 0, seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const w = new World();
  for (let i = 0; i < 60; i++) {
    w.pos.set(0, RIM.y - 0.6, ROOM.homeZ);
    w.vel.set(0, -5, 0); w.spin.set(0, 0, 0);
    w.bounceAside(1, random);
    run(w, 1.6);
    assert.ok(Math.abs(w.pos.x) > 0.1 && Math.abs(w.pos.x) < 0.8, `lies at ${w.pos.x}`);
    if (w.pos.x < 0) left++;
  }
  assert.ok(left > 20 && left < 40, `${left} of 60 to the left`);
  w.pos.set(0, RIM.y - 0.6, ROOM.homeZ); w.vel.set(0, -5, 0); w.spin.set(0, 0, 0);
  run(w, 1.6);
  assert.ok(Math.abs(w.pos.x) < 0.02, 'only after a basket');
});

test('before a round the ball stays in the middle, however the phone is held', () => {
  const w = new World();
  w.pos.set(0.7, 0, -0.4);
  w.home();
  w.field.set(8, -17, 0);
  for (let i = 0; i < 480; i++) { w.hold(1 / 240); w.step(); }
  assert.ok(Math.abs(w.pos.x) < 0.3 && w.grounded, `${w.pos.x}`);
});
