import {
  BoxGeometry, BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, CylinderGeometry, DoubleSide, Group, IcosahedronGeometry, Mesh, MeshLambertMaterial, MeshStandardMaterial,
  SphereGeometry, TubeGeometry, Vector3,
} from 'three';
import { basketball, hoop, land, type Inside } from './globe.ts';
import { dice, fuse, matte, part, picture } from './parts.ts';

const ground = (x: number, z: number) => -0.512 + 0.12 * (1 - (x * x + z * z) / 0.74) + 0.02 * Math.sin(4.3 * x + 0.4) * Math.cos(5.1 * z + 1.1) + 0.007 * Math.sin(13 * x + 5 * z);

const leafy = (color: string) => new MeshStandardMaterial({ color, roughness: 0.62, side: DoubleSide });

/** A sheet from two rows of points and a spine between them. */
function sheet(rows: [Vector3, Vector3, Vector3][]): BufferGeometry {
  const at: number[] = [], index: number[] = [];
  rows.forEach((r, i) => {
    for (const p of r) at.push(p.x, p.y, p.z);
    if (!i) return;
    const k = i * 3;
    index.push(k - 3, k, k - 2, k - 2, k, k + 1, k - 2, k + 1, k - 1, k - 1, k + 1, k + 2);
  });
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(at), 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** A broad leaf along +x that rises, bends over and hangs. */
function broad(long: number, wide: number, rise: number, hang: number): BufferGeometry {
  return sheet(Array.from({ length: 15 }, (_, i) => {
    const t = i / 14, w = wide * Math.sin(Math.PI * Math.min(1, 0.06 + t * 0.94) ** 0.72) * (1 + 0.06 * Math.sin(i * 2.4));
    const x = long * (t - 0.16 * t * t), y = long * (rise * t - hang * t * t), fold = w * 0.32;
    return [new Vector3(x, y + fold, -w), new Vector3(x, y, 0), new Vector3(x, y + fold, w)] as [Vector3, Vector3, Vector3];
  }));
}

/** A palm frond along +x: a rib with leaflets hanging on both sides. */
function frond(long: number, rise: number, hang: number): BufferGeometry[] {
  const rib = (t: number) => new Vector3(long * (t - 0.2 * t * t), long * (rise * t - hang * t * t), 0);
  const out: BufferGeometry[] = [];
  const n = 17;
  for (let i = 1; i <= n; i++) for (const s of [-1, 1]) {
    const t = i / n, from = rib(t * 0.97), l = long * 0.36 * Math.sin(Math.PI * (0.13 + 0.8 * t)) + 0.012, w = long * 0.021;
    const tip = from.clone().add(new Vector3(l * (0.35 + 0.65 * t), -l * 0.42, s * l * (0.95 - 0.55 * t))), mid = from.clone().lerp(tip, 0.45).add(new Vector3(0, l * 0.07, 0));
    out.push(sheet([
      [from.clone().add(new Vector3(-w * 0.5, 0, 0)), from.clone(), from.clone().add(new Vector3(w * 0.5, 0, 0))],
      [mid.clone().add(new Vector3(-w, -0.004, 0)), mid, mid.clone().add(new Vector3(w, -0.004, 0))],
      [tip, tip.clone(), tip.clone()],
    ]));
  }
  out.push(sheet(Array.from({ length: 9 }, (_, i) => { const p = rib(i / 8), w = long * 0.013 * (1.15 - i / 8); return [p.clone().add(new Vector3(0, 0, -w)), p.clone().add(new Vector3(0, w, 0)), p.clone().add(new Vector3(0, 0, w))]; })));
  return out;
}

function palm(tall: number, lean: number, greens: MeshStandardMaterial[], bark: MeshStandardMaterial, seed: number): Group {
  const g = new Group(), r = dice(seed);
  const way = new CatmullRomCurve3([new Vector3(0, 0, 0), new Vector3(lean * 0.18, tall * 0.4, 0), new Vector3(lean * 0.55, tall * 0.75, 0), new Vector3(lean, tall, 0)]);
  const trunk = new TubeGeometry(way, 60, 1, 14);
  const p = trunk.attributes.position as BufferAttribute, c = new Vector3();
  for (let i = 0; i < p.count; i++) { // thicker below, with the rings where old leaves came off
    const t = Math.floor(i / 15) / 60;
    way.getPointAt(t, c);
    const k = (0.036 - 0.014 * t + 0.02 * Math.exp(-t * 16)) * (1 + 0.13 * ((t * 15) % 1));
    p.setXYZ(i, c.x + (p.getX(i) - c.x) * k, c.y + (p.getY(i) - c.y) * k, c.z + (p.getZ(i) - c.z) * k);
  }
  trunk.computeVertexNormals();
  g.add(part(trunk, bark));
  for (let i = 0; i < 11; i++) {
    const high = i % 2;
    const long = tall * (0.46 + 0.1 * r()), leaf = frond(long, high ? 0.72 : 0.34, high ? 0.85 : 0.95);
    for (const f of leaf) {
      const m = part(f, greens[i % greens.length], lean, tall);
      m.rotation.y = (i / 11) * 2 * Math.PI + r() * 0.3;
      g.add(m);
    }
  }
  const nut = matte('#6b4423', 0.9);
  for (const a of [0.4, 2.3, 4.4]) g.add(part(new SphereGeometry(0.034, 16, 12), nut, lean + Math.cos(a) * 0.042, tall - 0.035, Math.sin(a) * 0.042));
  return g;
}

/** Steps of old stone with moss on them, and the hoop at the top of the stairs. */
function temple(moss: MeshStandardMaterial): Group {
  const g = new Group();
  const stone = new MeshStandardMaterial({ roughness: 1, map: picture(256, 256, (c) => {
    const r = dice(31);
    c.fillStyle = '#b9ad94'; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 700; i++) { c.fillStyle = r() > 0.5 ? 'rgba(92,84,66,.16)' : 'rgba(255,250,232,.16)'; c.beginPath(); c.arc(r() * 256, r() * 256, 1 + r() * 9, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(74,66,50,.75)'; c.lineWidth = 4;
    for (let y = 0; y <= 4; y++) { c.beginPath(); c.moveTo(0, y * 64); c.lineTo(256, y * 64); c.stroke(); for (let x = 0; x < 4; x++) { c.beginPath(); c.moveTo(x * 64 + (y % 2) * 32, y * 64); c.lineTo(x * 64 + (y % 2) * 32, y * 64 + 64); c.stroke(); } }
  }) });
  const step = (w: number, h: number, d: number, y: number) => {
    g.add(part(new BoxGeometry(w, h, d), stone, 0, y + h / 2));
    const m = part(new BoxGeometry(w * 1.01, 0.014, d * 1.01), moss, 0, y + h - 0.002);
    g.add(m);
  };
  step(0.62, 0.13, 0.46, 0); step(0.5, 0.12, 0.36, 0.13); step(0.38, 0.11, 0.26, 0.25);
  for (let i = 0; i < 7; i++) g.add(part(new BoxGeometry(0.15, 0.052, 0.05), stone, 0, 0.026 + i * 0.05, 0.27 - i * 0.026));
  return g;
}

const BIRD = { x: -0.2, z: 0.24 };
const birdY = ground(BIRD.x, BIRD.z);
/** Leaves come to rest on the bird and on the ball beside it. */
const BUMPS: Inside['bumps'] = [[BIRD.x, birdY + 0.31, BIRD.z, 0.165], [BIRD.x + 0.01, birdY + 0.56, BIRD.z + 0.04, 0.115], [BIRD.x + 0.27, birdY + 0.1, BIRD.z + 0.1, 0.112]];

/** The bill: a horn that bends down, yellow above, orange at the sides, black at the tip. */
function bill(): Mesh {
  const n = 22, m = 20, at: number[] = [], paint: number[] = [], index: number[] = [];
  const top = new Color('#ffd21f'), side = new Color('#ff7a14'), tip = new Color('#1a1420'), c = new Color();
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
    const t = i / n, a = (j / m) * 2 * Math.PI, thick = Math.sqrt(Math.max(0, 1 - t ** 2.6)) * (0.9 + 0.22 * Math.sin(t * 2.4));
    at.push(Math.sin(a) * 0.036 * thick, Math.cos(a) * 0.064 * thick + 0.02 * Math.sin(t * 2.2) - 0.105 * t * t, 0.29 * (t - 0.12 * t * t));
    c.copy(side).lerp(top, Math.max(0, Math.min(1, Math.cos(a) * 1.8 - 0.25)));
    if (t < 0.045 || t > 0.8) c.copy(tip);
    paint.push(c.r, c.g, c.b);
    if (i && j) { const k = i * (m + 1) + j, l = k - m - 1; index.push(l - 1, l, k - 1, l, k, k - 1); }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(at), 3));
  g.setAttribute('color', new BufferAttribute(new Float32Array(paint), 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return part(g, new MeshStandardMaterial({ vertexColors: true, roughness: 0.38, side: DoubleSide }));
}

function toucan(): Group {
  const g = new Group();
  const black = matte('#1d1b26', 0.7), cream = matte('#fff1b8', 0.85), red = matte('#e0263c', 0.8), sky = matte('#23a8e6', 0.6), foot = matte('#5f86a6', 0.8), dark = matte('#0d0b12', 0.25), white = matte('#ffffff', 0.4);
  const ball = (r: number, m: MeshStandardMaterial, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) => { const o = part(new SphereGeometry(r, 36, 26), m, x, y, z); o.scale.set(sx, sy, sz); g.add(o); return o; };
  ball(0.165, black, 0, 0.3, 0, 0.94, 1.22, 0.96).rotation.x = -0.24;
  ball(0.118, black, 0, 0.56, 0.035);
  ball(0.103, cream, 0, 0.485, 0.082, 0.92, 1.18, 0.72);
  ball(0.05, red, 0, 0.375, 0.15, 1.2, 0.42, 0.5);
  for (const s of [-1, 1]) {
    const wing = ball(0.15, black, s * 0.135, 0.31, -0.035, 0.32, 1.12, 0.72);
    wing.rotation.set(0.28, 0, s * 0.13);
    // Blue skin round the eye, then the eye and a glint in it.
    const n = new Vector3(s * 0.83, 0.2, 0.52).normalize(), eye = new Vector3(0, 0.56, 0.035);
    for (const [r, m, out, flat] of [[0.038, sky, 0.105, 0.42], [0.019, dark, 0.114, 0.7], [0.006, white, 0.127, 1]] as const) {
      const o = part(new SphereGeometry(r, 20, 14), m);
      o.position.copy(eye).addScaledVector(n, out);
      if (r === 0.006) o.position.y += 0.009;
      o.scale.set(1, 1, flat);
      o.lookAt(o.position.clone().add(n));
      g.add(o);
    }
    for (let i = -1; i <= 1; i++) { const toe = part(new CylinderGeometry(0.008, 0.01, 0.075, 8), foot, s * 0.062 + i * 0.018, 0.098, 0.075); toe.rotation.set(Math.PI / 2 + 0.25, 0, -i * 0.3); g.add(toe); }
    g.add(part(new CylinderGeometry(0.012, 0.012, 0.06, 8), foot, s * 0.062, 0.13, 0.035));
  }
  const tail = ball(0.17, black, 0, 0.12, -0.17, 0.4, 1.1, 0.2);
  tail.rotation.x = 0.62;
  ball(0.05, red, 0, 0.165, -0.098, 1, 0.8, 0.7);
  const beak = bill();
  beak.position.set(0, 0.553, 0.125);
  g.add(beak);
  return g;
}

/** Five petals round a yellow heart. */
function flower(r: number, petals: MeshStandardMaterial, heart: MeshStandardMaterial): Group {
  const g = new Group();
  for (let i = 0; i < 5; i++) { const p = part(new SphereGeometry(r * 0.56, 14, 10), petals); const a = (i / 5) * 2 * Math.PI; p.position.set(Math.cos(a) * r * 0.55, 0, Math.sin(a) * r * 0.55); p.scale.set(1, 0.26, 1); p.rotation.set(-Math.sin(a) * 0.45, 0, Math.cos(a) * 0.45); g.add(p); }
  g.add(part(new SphereGeometry(r * 0.24, 12, 10), heart, 0, r * 0.16));
  return g;
}

/** Butterflies, which are never still. */
class Butterflies {
  readonly group = new Group();
  private readonly all: { body: Group; left: Mesh; right: Mesh; seed: number; at: number }[] = [];
  private readonly last = new Vector3();

  constructor() {
    const wing = sheet([
      [new Vector3(0, 0, 0.02), new Vector3(0, 0, 0), new Vector3(0, 0, -0.02)],
      [new Vector3(0.028, 0, 0.044), new Vector3(0.025, 0, 0.004), new Vector3(0.026, 0, -0.034)],
      [new Vector3(0.054, 0, 0.05), new Vector3(0.046, 0, 0.012), new Vector3(0.04, 0, -0.036)],
      [new Vector3(0.062, 0, 0.034), new Vector3(0.056, 0, 0.022), new Vector3(0.03, 0, -0.026)],
    ]);
    const other = wing.clone().scale(-1, 1, 1), trunk = new SphereGeometry(0.007, 8, 8).scale(1, 1, 3.4), dark = new MeshLambertMaterial({ color: '#1c1526' });
    ['#27b8ff', '#ff8a1f', '#27b8ff', '#ffe03d', '#ff5fae', '#ff8a1f', '#7dff7a'].forEach((colour, i) => {
      const m = new MeshLambertMaterial({ color: colour, side: DoubleSide, emissive: colour, emissiveIntensity: 0.28 });
      const body = new Group(), left = new Mesh(other, m), right = new Mesh(wing, m);
      body.add(left, right, new Mesh(trunk, dark));
      this.group.add(body);
      this.all.push({ body, left, right, seed: 3.1 + i * 7.7, at: i * 5 });
    });
  }

  update(dt: number, stir: number): void {
    for (const b of this.all) {
      b.at += dt * (0.36 + Math.min(1.6, stir * 1.8));
      const t = b.at, s = b.seed, wide = 0.42 + 0.2 * Math.sin(s * 3);
      this.last.copy(b.body.position);
      b.body.position.set(
        wide * Math.sin(t * 0.9 + s) + 0.13 * Math.sin(t * 2.7 + s * 2), 0.2 + 0.24 * Math.sin(t * 0.7 + s * 1.7) + 0.05 * Math.sin(t * 5.1 + s),
        wide * Math.cos(t * 0.75 + s * 1.3) + 0.12 * Math.cos(t * 2.3 + s));
      if (b.body.position.length() > 0.84) b.body.position.setLength(0.84);
      const way = this.last.subVectors(b.body.position, this.last);
      if (way.lengthSq() > 1e-10) b.body.rotation.set(-0.35, Math.atan2(way.x, way.z), 0, 'YXZ');
      const flap = 0.35 + 0.95 * Math.sin(t * 34 + s);
      b.right.rotation.z = flap; b.left.rotation.z = -flap;
    }
  }
}

/** A corner of the rainforest: a toucan with a ball, palms, a stone temple, and leaves that fly up. */
export function jungle(): Inside {
  const still = new Group(), r = dice(17);
  const greens = [leafy('#2f9e3f'), leafy('#47b84a'), leafy('#1f8a4c')], deep = [leafy('#12794a'), leafy('#1d9150'), leafy('#57bf3c')];
  const moss = matte('#4f9a34', 1), bark = matte('#9a7448', 0.95), pink = matte('#ff3f8e', 0.7), yellow = matte('#ffd22e', 0.7), white = matte('#fff4e6', 0.7);
  const floor = new MeshStandardMaterial({ roughness: 1, map: picture(512, 512, (c) => {
    c.fillStyle = '#4c8f30'; c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2600; i++) { c.fillStyle = ['rgba(38,98,34,.32)', 'rgba(120,176,58,.30)', 'rgba(98,72,38,.22)', 'rgba(62,132,40,.35)'][i % 4]; c.beginPath(); c.ellipse(r() * 512, r() * 512, 2 + r() * 11, 1 + r() * 6, r() * 3, 0, 7); c.fill(); }
  }) });

  const put = (o: Group | Mesh, x: number, z: number, turn = 0, sink = 0.015) => { o.position.set(x, ground(x, z) - sink, z); o.rotation.y = turn; still.add(o); };
  put(temple(moss), 0.36, -0.36, -0.32, 0.04);
  const net = hoop();
  net.scale.setScalar(0.86);
  net.position.set(0.375, ground(0.36, -0.36) + 0.25, -0.38);
  net.rotation.y = -0.32;
  still.add(net);
  put(palm(1.02, 0.13, greens, bark, 3), -0.5, -0.28, 2.6);
  put(palm(0.8, 0.16, greens, bark, 8), -0.18, -0.6, 0.2);
  put(palm(0.62, 0.1, greens, bark, 12), 0.74, 0.02, 0.6);

  // Broad leaves in clumps, low at the front and higher at the back.
  for (const [x, z, size, n] of [[-0.68, 0.16, 0.36, 7], [-0.36, -0.46, 0.44, 7], [0.1, -0.72, 0.46, 6], [0.62, 0.32, 0.25, 7], [0.02, -0.2, 0.24, 6], [-0.42, 0.56, 0.17, 6]] as const) {
    for (let i = 0; i < n; i++) {
      const leaf = part(broad(size * (0.8 + r() * 0.4), size * (0.15 + r() * 0.05), 0.95 + r() * 0.5, 0.95 + r() * 0.25), deep[Math.floor(r() * 3)]);
      put(leaf, x, z, (i / n) * 2 * Math.PI + r() * 0.5, 0.01);
    }
  }
  for (const [x, z, size, m] of [[0.3, 0.52, 0.062, pink], [0.42, 0.44, 0.05, yellow], [-0.52, 0.42, 0.055, pink], [0.17, 0.62, 0.045, white], [-0.12, 0.66, 0.04, yellow], [0.56, 0.12, 0.05, white]] as const) {
    const f = flower(size, m, m === yellow ? pink : yellow);
    put(f, x, z, r() * 6, -0.075);
    f.rotation.set(0.5, f.rotation.y, 0);
    still.add(part(new CylinderGeometry(0.006, 0.007, 0.1, 6), deep[1], x, ground(x, z) + 0.03, z));
  }
  // Stones with moss, and a log for the bird.
  const rock = matte('#8d8676', 1);
  for (const [x, z, s] of [[0.68, 0.2, 0.07], [0.5, 0.56, 0.045], [-0.72, -0.1, 0.08], [0.05, -0.02, 0.05]]) { const o = part(new IcosahedronGeometry(s, 1), rock); o.scale.y = 0.7; put(o, x, z, x * 9, -0.01); }
  const log = part(new CylinderGeometry(0.062, 0.07, 0.42, 20), matte('#7a5230', 1), BIRD.x, birdY + 0.045, BIRD.z + 0.03);
  log.rotation.set(0, 0.25, Math.PI / 2);
  still.add(log);
  for (const s of [-1, 1]) { const end = part(new CylinderGeometry(0.058, 0.058, 0.006, 20), matte('#d9ae74', 0.9), BIRD.x + s * 0.205, birdY + 0.045, BIRD.z + 0.03 - s * 0.052); end.rotation.set(0, 0.25, Math.PI / 2); still.add(end); }
  const bird = toucan();
  bird.position.set(BIRD.x, birdY + 0.005, BIRD.z);
  bird.rotation.y = 0.5;
  still.add(bird);
  const ball = basketball(0.105);
  ball.position.set(BIRD.x + 0.27, birdY + 0.1, BIRD.z + 0.12);
  still.add(ball);

  const leaf = sheet([[0, 0], [0.012, 0.009], [0.026, 0.012], [0.04, 0.007], [0.052, 0]].map(([x, w]) => [new Vector3(x - 0.026, w * 0.35, -w), new Vector3(x - 0.026, 0, 0), new Vector3(x - 0.026, w * 0.35, w)] as [Vector3, Vector3, Vector3]));
  const flies = new Butterflies();
  const tints = ['#58c23c', '#2f9e3f', '#9bd437', '#ffd22e', '#ff5fae', '#ff8a1f'].map((c) => new Color(c));
  // What grows too far bends along the glass.
  const whole = fuse(still), v = new Vector3();
  whole.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    const p = o.geometry.attributes.position as BufferAttribute;
    for (let i = 0; i < p.count; i++) if (v.fromBufferAttribute(p, i).length() > 0.95) { v.setLength(0.95 + (v.length() - 0.95) * 0.02); p.setXYZ(i, v.x, v.y, v.z); }
  });
  whole.add(part(land(ground), floor));
  return {
    still: whole, ground, bumps: BUMPS,
    flakes: { geometry: leaf, material: new MeshLambertMaterial({ side: DoubleSide, emissive: '#ffffff', emissiveIntensity: 0.06 }), count: 420, sink: 0.62, calms: 1.5, aloft: 0.12, tint: (i) => tints[i % 11 < 7 ? i % 3 : 3 + (i % 3)] },
    alive: flies,
    foot: { base: '#b98546', dark: '#5f3a16', plate: '#1f7a45', ink: '#ffe9a8' },
  };
}
