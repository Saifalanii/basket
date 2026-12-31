/**
 * The glass case coming down, worked out beforehand with a real physics engine: every piece hits the others, the court,
 * the falling hoop and the ground, breaks again where it lands hard, and comes to rest on the pile.
 * In an empty folder: npm i @dimforge/rapier3d-compat, copy this there, OUT=<repo>/public/glass node shatter.mjs
 */
import R from '@dimforge/rapier3d-compat';
import { writeFileSync } from 'node:fs';
await R.init();
const OUT = process.env.OUT ?? '.', D = 2.12, H = 4.308, THICK = 0.019, G = 17, FPS = 36, LONG = 3.0, FOOT = 0.16, STEP = 1 / 360;
const outline = [[-0.24, -0.15], [0.24, -0.15], [0.68, 0.03], [0.72, 0.1], ...Array.from({ length: 13 }, (_, i) => [0.72 * Math.cos(i / 12 * Math.PI), 0.5 + 0.55 * Math.sin(i / 12 * Math.PI)]), [-0.72, 0.1], [-0.68, 0.03]];
const FLOOR = -2.178; // of the usual phone; all heights here are from the court up

function cells(seeds, edge) {
  return seeds.map(([x, y], i) => {
    let shape = edge;
    for (const [u, v] of seeds.filter((_, j) => j !== i).sort((a, b) => Math.hypot(a[0] - x, a[1] - y) - Math.hypot(b[0] - x, b[1] - y)).slice(0, 26)) {
      const nx = u - x, ny = v - y, c = (u * u + v * v - x * x - y * y) / 2, far = (p) => p[0] * nx + p[1] * ny - c, cut = [];
      shape.forEach((p, k) => { const q = shape[(k + 1) % shape.length], a = far(p), b = far(q); if (a <= 0) cut.push(p); if (a * b < 0) { const t = a / (a - b); cut.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } });
      shape = cut;
    }
    return shape;
  });
}
const area = (s) => Math.abs(s.reduce((a, p, i) => { const q = s[(i + 1) % s.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const middle = (s) => { let a = 0, x = 0, y = 0; s.forEach((p, i) => { const q = s[(i + 1) % s.length], c = p[0] * q[1] - q[0] * p[1]; a += c; x += (p[0] + q[0]) * c; y += (p[1] + q[1]) * c; }); return [x / (3 * a), y / (3 * a)]; };
/** A sheet with its upper corners rounded, as the case has them. */
const sheet = (w, low, high, r) => { const s = [[-w, low], [w, low]]; for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI / 2; s.push([w - r + r * Math.cos(a), high - r + r * Math.sin(a)]); } for (let i = 0; i <= 6; i++) { const a = Math.PI / 2 + i / 6 * Math.PI / 2; s.push([-w + r + r * Math.cos(a), high - r + r * Math.sin(a)]); } return s; };
const mulQ = (a, b) => ({ w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z, x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y, y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x, z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w });
const turn = (q, [x, y, z]) => { const p = mulQ(mulQ(q, { x, y, z, w: 0 }), { x: -q.x, y: -q.y, z: -q.z, w: q.w }); return [p.x, p.y, p.z]; };
const about = (x, y, z, a) => ({ x: x * Math.sin(a / 2), y: y * Math.sin(a / 2), z: z * Math.sin(a / 2), w: Math.cos(a / 2) });

function run(name, hit, seed) {
  let s0 = seed; const r = () => (s0 = (s0 * 16807) % 2147483647) / 2147483647, some = (k) => (r() * 2 - 1) * k;
  const lean = Math.atan(0.04), W = 1 + 0.04 * D;
  // Each pane: its own flat measure, how it stands, and the way out of the case.
  const panes = [
    { big: 46, small: 150, edge: sheet(0.99, 0, H, 0.27), at: [0, 0, 0], q: about(0, 1, 0, 0), out: [0, 0, 1], back: 0 },
    { big: 22, small: 62, edge: [[-D / 2, 0], [D / 2 - 0.12, 0], [D / 2 - 0.12, H - 0.2], [-D / 2, H - 0.2]].map(([x, y]) => [-x, y]).reverse(), at: [(1 + W) / 2, 0, -D / 2], q: about(0, 1, 0, Math.PI / 2 + lean), out: [1, 0, 0], back: 0 },
    { big: 22, small: 62, edge: [[-D / 2, 0], [D / 2 - 0.12, 0], [D / 2 - 0.12, H - 0.2], [-D / 2, H - 0.2]], at: [-(1 + W) / 2, 0, -D / 2], q: about(0, 1, 0, -Math.PI / 2 - lean), out: [-1, 0, 0], back: 0 },
    { big: 11, small: 34, edge: [[-0.8, -D / 2 + 0.2], [0.8, -D / 2 + 0.2], [0.8, D / 2], [-0.8, D / 2]], at: [0, H, -D / 2], q: about(1, 0, 0, -Math.PI / 2), out: [0, 1, 0], back: 0 },
    { big: 34, small: 104, edge: sheet(W - 0.03, 0, H, 0.27), at: [0, 0, -D], q: about(0, 1, 0, 0), out: [0, 0, -1], back: 1 },
  ];
  const world = new R.World({ x: 0, y: -G, z: 0 }); world.timestep = STEP; world.lengthUnit = 0.25; world.numSolverIterations = 6;
  const BACK = 2, REST = 1, STILL = 4, groups = (back) => ((back ? BACK : REST) << 16) | (STILL | (back ? BACK : REST)), still = (STILL << 16) | 7;
  const box = (hx, hy, hz, x, y, z) => world.createCollider(R.ColliderDesc.cuboid(hx, hy, hz).setTranslation(x, y, z).setFriction(0.45).setRestitution(0.25).setCollisionGroups(still));
  box(1.03, 0.5, D / 2 + 0.01, 0, -0.5, -D / 2); box(1.09, 0.5, D / 2 + 0.07, 0, -0.52, -D / 2 + 0.01); world.createCollider(R.ColliderDesc.cuboid(9, 0.5, 9).setTranslation(0, -0.5 - FOOT, 0).setFriction(1.1).setRestitution(0.12).setCollisionGroups(still));
  // The hoop, moving as the game moves it (hoop.ts, fall).
  const hoop = world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased());
  const hull = (pts) => R.ColliderDesc.convexHull(new Float32Array(pts.flat())).setFriction(0.4).setRestitution(0.15).setCollisionGroups(still);
  world.createCollider(hull(outline.flatMap(([x, y]) => [[x, y, -2.005], [x, y, -1.9]])), hoop);
  for (let i = 0; i < 20; i++) { const a = i / 20 * 2 * Math.PI; world.createCollider(R.ColliderDesc.ball(0.055).setTranslation(0.35 * Math.cos(a), 0.12, -1.48 + 0.35 * Math.sin(a)).setCollisionGroups(still), hoop); }
  const g0 = 9.81 / (0.12 / 0.22), low = -0.15, high = low - FLOOR, land = 0.16 + Math.sqrt(2 * high / g0);
  const fall = (t) => {
    const since = t - land, up = since < 0 ? high - g0 / 2 * Math.max(0, t - 0.16) ** 2 : since < 0.24 ? 0.64 * (since / 0.24) * (1 - since / 0.24) : 0;
    const tip = Math.max(0, Math.min(1, (since + 0.1) / 0.75)), a = -1.5 * tip ** 2.2, tilt = 0.16 * Math.min(1, Math.max(0, t - 0.16) / (land - 0.16));
    const q = mulQ(about(1, 0, 0, a), about(0, 0, 1, tilt)), A = turn(q, [0, low, -1.96]);
    return { q, p: { x: -A[0], y: up + 0.05 - A[1], z: -1.96 - A[2] } };
  };
  { const f = fall(0); hoop.setTranslation(f.p, true); hoop.setRotation(f.q, true); }

  const bits = [], lumps = [];
  for (const P of panes) {
    const xs = P.edge.map((p) => p[0]), ys = P.edge.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), inv = { ...P.q, x: -P.q.x, y: -P.q.y, z: -P.q.z };
    const blow = turn(inv, [hit[0] - P.at[0], hit[1] - P.at[1], hit[2] - P.at[2]]), near = Math.abs(blow[2]) < 0.1;
    const seedy = (n, dense) => Array.from({ length: n }, () => { if (dense && r() < 0.42) { const a = r() * 6.283, k = 0.05 + 0.75 * r() ** 1.4; return [Math.max(x0, Math.min(x1, blow[0] + k * Math.cos(a))), Math.max(y0, Math.min(y1, blow[1] + k * Math.sin(a)))]; } return [x0 + (x1 - x0) * r(), y0 + (y1 - y0) * r()]; });
    const big = seedy(P.big, near), of = big.map(() => []);
    for (const shape of cells(seedy(P.small, near), P.edge)) {
      if (shape.length < 3 || area(shape) < 3e-4) continue;
      const m = middle(shape); let best = 0; big.forEach((b, i) => { if (Math.hypot(b[0] - m[0], b[1] - m[1]) < Math.hypot(big[best][0] - m[0], big[best][1] - m[1])) best = i; });
      of[best].push({ m, shape: shape.map((p) => [p[0] - m[0], p[1] - m[1]]), area: area(shape), back: P.back });
    }
    for (const kids of of) if (kids.length) {
      const all = kids.reduce((s, k) => s + k.area, 0), c = [0, 1].map((i) => kids.reduce((s, k) => s + k.m[i] * k.area, 0) / all), at = turn(P.q, [c[0], c[1], 0]).map((v, i) => v + P.at[i]);
      const far = Math.hypot(at[0] - hit[0], at[1] - hit[1], at[2] - hit[2]);
      const body = world.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(...at).setRotation(P.q).setCcdEnabled(true).setAngularDamping(0.25));
      const lump = { body, kids: [], when: 0.012 + far * 0.045, far, P, at, was: null, whole: true, back: P.back };
      for (const k of kids) { k.off = [k.m[0] - c[0], k.m[1] - c[1], 0]; k.lump = lump; k.id = bits.length; bits.push(k); lump.kids.push(k); }
      lumps.push(lump);
    }
  }
  const solid = (k, body, off) => { const col = world.createCollider(R.ColliderDesc.convexHull(new Float32Array(k.shape.flatMap(([x, y]) => [-1, 1].flatMap((s) => [x * 0.96 + off[0], y * 0.96 + off[1], s * THICK / 2])))).setDensity(2.5).setFriction(0.42).setRestitution(0.12).setCollisionGroups(groups(k.back)), body); return col; };
  const loose = [...lumps];
  const frames = Math.round(LONG * FPS) + 1, film = new Float32Array(frames * bits.length * 7); let broke = 0;
  const shoot = (f) => bits.forEach((k, i) => { const p = k.lump.body.translation(), q = k.lump.body.rotation(), o = k.off ? turn(q, k.off) : [0, 0, 0]; film.set([p.x + o[0], p.y + o[1], p.z + o[2], q.x, q.y, q.z, q.w], (f * bits.length + i) * 7); });
  for (let i = 0, f = 0; f < frames; i++) {
    const t = i * STEP; if (t >= f / FPS - 1e-9) shoot(f++);
    for (const l of lumps) if (l.when !== null && t >= l.when) {
      l.when = null; for (const k of l.kids) solid(k, l.body, k.off);
      l.body.setBodyType(R.RigidBodyType.Dynamic, true);
      const o = l.P.out, push = 1.5 / (0.45 + l.far), d = l.at.map((v, j) => (v - hit[j]) / (l.far + 0.2)), sway = -0.16 + some(0.34) + push * (l.back ? 0.05 : 0.32) - (l.back ? 0.12 : 0);
      l.body.setLinvel({ x: o[0] * sway + d[0] * push * 0.6 + some(0.14), y: o[1] * 0.2 + d[1] * push * 0.5 + some(0.15), z: o[2] * sway + d[2] * push * 0.6 + some(0.14) }, true);
      l.body.setAngvel({ x: some(1.1 + push), y: some(0.8 + push), z: some(0.5 + push * 0.6) }, true);
      l.was = null;
    }
    const m = fall(t + STEP); hoop.setNextKinematicTranslation(m.p); hoop.setNextKinematicRotation(m.q);
    world.step();
    for (const l of loose) if (l.when === null) { const p = l.body.translation(), v = l.body.linvel(); if (p.z < -2.5 && v.z < 0) l.body.setLinvel({ x: v.x, y: v.y, z: v.z * 0.97 }, false); } // nothing slides off into the picture behind
    const calm = t > 1.7 ? Math.min(1, (t - 1.7) / 0.9) : 0;
    for (const l of [...loose]) {
      if (l.when !== null) continue;
      const v = l.body.linvel(), w = l.was, jolt = w ? Math.hypot(v.x - w.x, v.y - w.y + G * STEP, v.z - w.z) : 0; l.was = { ...v };
      if (calm) { l.body.setLinearDamping(5 * calm); l.body.setAngularDamping(0.25 + 9 * calm); }
      if (l.whole && l.kids.length > 1 && jolt > 2.6 && t < 2) { // too hard a blow: it comes apart
        broke++; l.whole = false; loose.splice(loose.indexOf(l), 1);
        const p = l.body.translation(), q = l.body.rotation(), a = l.body.angvel();
        for (const k of l.kids) {
          const o = turn(q, k.off), body = world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(p.x + o[0], p.y + o[1], p.z + o[2]).setRotation(q).setCcdEnabled(true).setAngularDamping(0.25));
          body.setLinvel({ x: v.x + a.y * o[2] - a.z * o[1] + some(0.7), y: v.y + a.z * o[0] - a.x * o[2] + r() * 1.3, z: v.z + a.x * o[1] - a.y * o[0] + some(0.7) }, true);
          body.setAngvel({ x: a.x + some(5), y: a.y + some(3), z: a.z + some(5) }, true);
          const one = { body, kids: [k], when: null, whole: false, was: null, back: k.back }; k.off = null; k.lump = one; solid(k, body, [0, 0, 0]); loose.push(one);
        }
        world.removeRigidBody(l.body); // the new ones are in its place
      }
    }
  }
  const n = bits.length, last = (frames - 1) * n * 7; let on = 0, high_ = 0, moving = 0, sunk = 0;
  for (let i = 0; i < n; i++) { const y = film[last + i * 7 + 1], b = last - 4 * n * 7 + i * 7; if (y > -0.02) on++; high_ = Math.max(high_, y); if (Math.hypot(film[last + i * 7] - film[b], y - film[b + 1], film[last + i * 7 + 2] - film[b + 2]) > 0.02) moving++; if (y < -FOOT - 0.02) sunk++; }
  console.log(name, { pieces: n, broke, onCourt: on, highest: +high_.toFixed(2), moving, sunk, back: +Math.min(...bits.map((_, i) => film[last + i * 7 + 2])).toFixed(2), front: +Math.max(...bits.map((_, i) => film[last + i * 7 + 2])).toFixed(2) });
  // The outlines, and then frame by frame where every piece is (thousandths... a 4096th of a unit) and how it is turned.
  const head = [n, frames, FPS], pts = bits.flatMap((k) => [k.shape.length, k.back, ...k.shape.flatMap(([x, y]) => [Math.round(x * 16384), Math.round(y * 16384)])]);
  const place = new Int16Array(frames * n * 3), way = new Int8Array(frames * n * 4);
  for (let i = 0; i < frames * n; i++) {
    for (let j = 0; j < 3; j++) place[i * 3 + j] = Math.max(-32767, Math.min(32767, Math.round(film[i * 7 + j] * 4096)));
    let sign = 1; if (i >= n) { let dot = 0; for (let j = 0; j < 4; j++) dot += film[i * 7 + 3 + j] * way[(i - n) * 4 + j]; sign = dot < 0 ? -1 : 1; } // the short way round, always
    for (let j = 0; j < 4; j++) way[i * 4 + j] = Math.round(film[i * 7 + 3 + j] * sign * 127);
  }
  const outl = Int16Array.from(pts), H0 = Int32Array.from([...head, outl.length]);
  writeFileSync(`${OUT}/fall-${name}.bin`, Buffer.concat([Buffer.from(H0.buffer), Buffer.from(outl.buffer), Buffer.from(place.buffer), Buffer.from(way.buffer)]));
}
const which = process.argv[2];
if (!which || which === 'side') run('side', [1.06, 3.2, -1.5], 11);
if (!which || which === 'back') run('back', [0.15, 3.3, -D], 23);
