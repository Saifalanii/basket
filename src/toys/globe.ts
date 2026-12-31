import {
  BoxGeometry, BufferAttribute, BufferGeometry, CapsuleGeometry, type Color, ConeGeometry, CylinderGeometry, DynamicDrawUsage, Euler, Group, IcosahedronGeometry, InstancedMesh, LatheGeometry, type Material, Matrix4,
  Mesh, MeshLambertMaterial, MeshStandardMaterial, PlaneGeometry, Quaternion, SphereGeometry, TorusGeometry, Vector2, Vector3,
} from 'three';
import { dice, fuse, glass, matte, part, picture, wood, type Toy } from './parts.ts';

/** Inside of the glass ball, which has a radius of 1. */
const INSIDE = 0.965;
/** How strongly the water holds a flake back, and how fast it sinks. */
const DRAG = 4;
const CALM = 0.12;

const bump = (x: number, z: number) => 0.018 * Math.sin(5.1 * x + 1.3) * Math.cos(4.3 * z - 0.6) + 0.008 * Math.sin(11 * x - 7 * z);
/** The snow on the ground, everywhere inside the ball. */
const ground = (x: number, z: number) => -0.52 + 0.13 * (1 - (x * x + z * z) / 0.74) + bump(x, z);

const MAN = { x: -0.17, z: 0.16 };
const manY = ground(MAN.x, MAN.z);
/** The snowman's three balls. Snow lies down on them too. */
const BALLS: [x: number, y: number, z: number, r: number][] = [
  [MAN.x, manY + 0.19, MAN.z, 0.24], [MAN.x, manY + 0.5, MAN.z, 0.178], [MAN.x, manY + 0.745, MAN.z, 0.132],
];

/** What stands in a globe, and what flies about in it. */
export interface Inside {
  still: Group;
  ground: (x: number, z: number) => number;
  /** Round things that flakes land on. */
  bumps: [x: number, y: number, z: number, r: number][];
  flakes: { geometry: BufferGeometry; material: Material; count: number; sink: number; /** Seconds until the water has calmed down. */ calms: number; /** The share that has yet to come down. */ aloft: number; /** Leaves have colours, and tumble. */ tint?: (i: number) => Color };
  alive?: { group: Group; update(dt: number, stir: number): void };
  /** Turned wood, or painted in one colour if it has no `dark` grain. */
  foot: { base: string; dark?: string; plate: string; ink: string };
}

/** The ground as a mesh, a little wider than can be seen. */
export function land(ground: Inside['ground']): BufferGeometry {
  const rings = 26, spokes = 72, points: number[] = [], uv: number[] = [], faces: number[] = [];
  for (let i = 0; i <= rings; i++) for (let j = 0; j < spokes; j++) {
    const r = (i / rings) * 0.86, a = (j / spokes) * 2 * Math.PI, x = r * Math.cos(a), z = r * Math.sin(a);
    points.push(x, i > rings - 3 ? Math.max(ground(x, z), -0.512) : ground(x, z), z); // no gap over the foot
    uv.push(x * 0.55 + 0.5, z * 0.55 + 0.5);
    if (i < rings) { const n = (j + 1) % spokes, p = i * spokes; faces.push(p + j, p + n, p + spokes + j, p + n, p + spokes + n, p + spokes + j); }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(points), 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  g.setIndex(faces);
  g.computeVertexNormals();
  return g;
}

/** A ball of packed snow, not quite round. */
function snowball(r: number): SphereGeometry {
  const g = new SphereGeometry(r, 40, 28);
  const p = g.attributes.position as BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) / r, y = p.getY(i) / r, z = p.getZ(i) / r;
    const k = 1 + 0.018 * Math.sin(6 * x + 2 * y) * Math.cos(5 * z - 3 * y) + 0.007 * Math.sin(17 * x + 13 * z) * Math.sin(15 * y);
    p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.96, p.getZ(i) * k);
  }
  g.computeVertexNormals();
  return g;
}

/** A pine in layers, each with snow on it. */
function pine(tall: number, snow: MeshStandardMaterial, needles: MeshStandardMaterial, bark: MeshStandardMaterial): Group {
  const g = new Group();
  g.add(part(new CylinderGeometry(tall * 0.035, tall * 0.05, tall * 0.24, 10), bark, 0, tall * 0.08));
  for (let i = 0; i < 4; i++) {
    const r = tall * (0.29 - i * 0.058), high = tall * (0.36 - i * 0.025), y = tall * (0.3 + i * 0.185);
    const skirt = new ConeGeometry(r, high, 18, 3);
    const p = skirt.attributes.position as BufferAttribute;
    for (let k = 0; k < p.count; k++) { // branches stick out in points
      const a = Math.atan2(p.getZ(k), p.getX(k)), low = 0.5 - p.getY(k) / high, out = 1 + 0.13 * low * Math.cos(a * 9 + i);
      p.setXYZ(k, p.getX(k) * out, p.getY(k) - 0.05 * tall * low * Math.cos(a * 9 + i) * 0.5, p.getZ(k) * out);
    }
    skirt.computeVertexNormals();
    g.add(part(skirt, needles, 0, y));
    const cap = part(new ConeGeometry(r * 0.7, high * 0.68, 16), snow, 0, y + high * 0.185);
    g.add(cap);
  }
  return g;
}

/** A little hoop, like the one in the game. */
export function hoop(): Group {
  const g = new Group();
  const pole = matte('#4b4f63', 0.5, 0.3), orange = matte('#ff5a1f', 0.5), white = matte('#fffaf5');
  const face = picture(256, 192, (c) => {
    c.fillStyle = '#fffaf5'; c.fillRect(0, 0, 256, 192);
    c.strokeStyle = '#ff2f8b'; c.lineWidth = 13; c.strokeRect(72, 66, 112, 88);
  });
  g.add(part(new CylinderGeometry(0.018, 0.022, 0.8, 14), pole, 0, 0.36), part(new BoxGeometry(0.03, 0.03, 0.12), pole, 0, 0.72, 0.05));
  const board = part(new BoxGeometry(0.42, 0.3, 0.025), white, 0, 0.8, 0.1);
  const front = part(new PlaneGeometry(0.4, 0.28), new MeshStandardMaterial({ map: face, roughness: 0.9 }), 0, 0.8, 0.1135);
  const ring = part(new TorusGeometry(0.095, 0.012, 12, 36), orange, 0, 0.71, 0.225);
  ring.rotation.x = Math.PI / 2;
  g.add(board, front, ring);
  const cord = matte('#ffffff', 1);
  for (let i = 0; i < 10; i++) for (const lean of [-1, 1]) {
    const a = (i / 10) * 2 * Math.PI, b = a + lean * 0.62;
    const from = new Vector3(Math.cos(a) * 0.092, 0.705, 0.225 + Math.sin(a) * 0.092), to = new Vector3(Math.cos(b) * 0.055, 0.58, 0.225 + Math.sin(b) * 0.055);
    const string = part(new CylinderGeometry(0.0032, 0.0032, from.distanceTo(to), 5), cord);
    string.position.copy(from).lerp(to, 0.5);
    string.quaternion.setFromUnitVectors(UP, to.sub(from).normalize());
    g.add(string);
  }
  return g;
}

export function basketball(r: number): Group {
  const g = new Group(), line = matte('#4a1a3a', 0.9);
  g.add(part(new SphereGeometry(r, 32, 22), matte('#ff7a1c', 0.8)));
  for (const turn of [[0, 0], [Math.PI / 2, 0], [0, Math.PI / 2]]) {
    const seam = part(new TorusGeometry(r * 1.001, r * 0.028, 6, 40), line);
    seam.rotation.set(turn[0], turn[1], 0);
    g.add(seam);
  }
  g.rotation.set(0.4, 0.5, 0.2);
  return g;
}

function snowman(snow: MeshStandardMaterial): Group {
  const g = new Group();
  const coal = matte('#1c1a24', 0.7), stick = matte('#6a4326', 0.95), felt = matte('#23202e', 0.95), scarf = matte('#ff2f8b', 0.95);
  for (const [x, y, z, r] of BALLS) g.add(part(snowball(r), snow, x, y, z));
  const [hx, hy, hz, hr] = BALLS[2], [bx, by, bz, br] = BALLS[1];
  const on = (o: Mesh | Group, cx: number, cy: number, cz: number, r: number, side: number, up: number) => {
    const n = new Vector3(Math.sin(side) * Math.cos(up), Math.sin(up), Math.cos(side) * Math.cos(up));
    o.position.set(cx + n.x * r, cy + n.y * r * 0.96, cz + n.z * r);
    g.add(o);
    return n;
  };
  for (const s of [-0.36, 0.36]) on(part(new SphereGeometry(0.0175, 14, 10), coal), hx, hy, hz, hr * 0.98, s, 0.27);
  for (let i = -2; i <= 2; i++) on(part(new SphereGeometry(0.009, 10, 8), coal), hx, hy, hz, hr * 0.985, i * 0.19, -0.42 + Math.abs(i) * 0.085);
  const nose = part(new ConeGeometry(0.021, 0.15, 14), matte('#ff8a1f', 0.8), hx + 0.01, hy + 0.003, hz + hr + 0.055);
  nose.rotation.x = Math.PI / 2;
  g.add(nose);
  for (const up of [0.32, -0.02, -0.36]) on(part(new SphereGeometry(0.0165, 14, 10), coal), bx, by, bz, br * 0.985, 0, up);
  // A top hat, worn a little to one side.
  const hat = new Group();
  hat.add(part(new CylinderGeometry(0.155, 0.16, 0.017, 36), felt), part(new CylinderGeometry(0.1, 0.092, 0.17, 32), felt, 0, 0.09), part(new CylinderGeometry(0.0955, 0.0945, 0.036, 32), scarf, 0, 0.03));
  hat.position.set(hx - 0.012, hy + hr * 0.76, hz - 0.01);
  hat.rotation.set(-0.12, 0, 0.13);
  g.add(hat);
  const wrap = part(new TorusGeometry(0.118, 0.034, 14, 40), scarf, hx, hy - hr * 0.83, hz);
  wrap.rotation.set(Math.PI / 2 + 0.06, 0, 0);
  wrap.scale.set(1, 1, 0.85);
  const tail = part(new CapsuleGeometry(0.031, 0.16, 6, 14), scarf, hx - 0.07, hy - hr * 0.83 - 0.1, hz + 0.158);
  tail.scale.z = 0.5;
  tail.rotation.set(-0.36, 0, -0.1);
  g.add(wrap, tail);
  // One arm waves, and the other holds the ball against his side.
  const twig = (from: Vector3, to: Vector3, thick: number) => {
    const t = part(new CylinderGeometry(thick * 0.7, thick, from.distanceTo(to), 8), stick);
    t.position.copy(from).lerp(to, 0.5);
    t.quaternion.setFromUnitVectors(UP, to.clone().sub(from).normalize());
    g.add(t);
  };
  const shoulder = new Vector3(bx - br * 0.85, by + 0.03, bz), hand = new Vector3(bx - 0.36, by + 0.21, bz + 0.05);
  twig(shoulder, hand, 0.013);
  twig(hand, hand.clone().add(new Vector3(-0.05, 0.075, 0)), 0.008);
  twig(hand, hand.clone().add(new Vector3(0.012, 0.085, 0.01)), 0.008);
  twig(hand, hand.clone().add(new Vector3(-0.085, 0.02, 0.01)), 0.008);
  const grip = new Vector3(bx + br + 0.135, by - 0.045, bz + 0.13);
  twig(new Vector3(bx + br * 0.85, by + 0.03, bz + 0.03), new Vector3(bx + br + 0.13, by + 0.07, bz + 0.1), 0.013);
  const ball = basketball(0.105);
  ball.position.copy(grip);
  g.add(ball);
  return g;
}
const UP = new Vector3(0, 1, 0);

/** A snowman, pines and a hoop in deep snow. */
export function winter(): Inside {
  const snow = new MeshStandardMaterial({ color: '#dfe6fb', roughness: 1, emissive: '#5f74c8', emissiveIntensity: 0.1 });
  const still = new Group();
  still.add(part(land(ground), snow));
  const needles = matte('#0f7a55', 0.95), bark = matte('#5a3a24', 1);
  for (const [x, z, tall] of [[-0.6, -0.2, 0.86], [-0.33, -0.55, 1.0], [0.13, -0.62, 0.74], [0.66, -0.2, 0.52]]) {
    const tree = pine(tall, snow, needles, bark);
    tree.position.set(x, ground(x, z) - 0.02, z);
    tree.rotation.y = x * 9;
    still.add(tree);
  }
  const net = hoop();
  net.position.set(0.42, ground(0.42, -0.12) - 0.04, -0.12);
  net.rotation.y = -0.34;
  still.add(snowman(snow), net);
  return {
    still, ground, bumps: BALLS,
    flakes: { geometry: new IcosahedronGeometry(0.0105, 0), material: new MeshLambertMaterial({ color: '#ffffff', emissive: '#aab6e8', emissiveIntensity: 0.35 }), count: 2400, sink: 0.46, calms: 1.9, aloft: 0.2 },
    foot: { base: '#121116', plate: '#e3b04b', ink: '#5b3a0c' },
  };
}

/** A glass ball full of water, a scene, and flakes that swirl when it is shaken or turned. */
export class Globe implements Toy {
  readonly group = new Group();
  readonly up = new Vector3(0, 1, 0);
  private readonly flakes: InstancedMesh;
  private readonly inside: Inside;
  private readonly pos: Float32Array;
  private readonly vel: Float32Array;
  private readonly size: Float32Array;
  /** How the water turns against the glass, and how stirred up it is. */
  private readonly swirl = new Vector3();
  private readonly water = new Vector3();
  private stir = 0;
  private clock = 0;

  constructor(inside: Inside) {
    this.inside = inside;
    const { flakes: { geometry, material, count, aloft, tint }, foot: { base, dark, plate: metal, ink }, ground } = inside;
    this.pos = new Float32Array(count * 3);
    this.vel = new Float32Array(count * 3);
    this.size = new Float32Array(count);
    const still = new Group();
    still.add(inside.still);

    // The foot, with a brass plate.
    const foot = [[0, -1.27], [1.0, -1.27], [1.03, -1.24], [1.03, -1.13], [0.99, -1.09], [0.94, -1.06], [0.91, -0.9], [0.93, -0.74], [0.96, -0.7], [0.965, -0.6], [0.95, -0.545], [0.91, -0.53], [0.87, -0.56]].map(([r, y]) => new Vector2(r * 0.9, y));
    still.add(part(new LatheGeometry(foot, 96), dark ? new MeshStandardMaterial({ map: wood(base, dark, 11), roughness: 0.5 }) : new MeshStandardMaterial({ color: base, roughness: 0.42, envMapIntensity: 1.6 })));
    const brass = picture(512, 128, (c) => {
      c.fillStyle = metal; c.fillRect(0, 0, 512, 128);
      c.strokeStyle = ink; c.lineWidth = 5; c.strokeRect(12, 12, 488, 104);
      c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '900 84px "Sofia Sans Extra Condensed Variable", sans-serif'; c.fillText('POCKET HOOPS', 256, 68, 440);
    });
    const plate = new CylinderGeometry(0.858, 0.858, 0.15, 24, 1, true, -0.36, 0.72);
    still.add(part(plate, new MeshStandardMaterial({ map: brass, roughness: 0.42, metalness: 0.35 }), 0, -0.9));
    this.group.add(fuse(still));

    this.flakes = new InstancedMesh(geometry, material, count);
    if (tint) for (let i = 0; i < count; i++) this.flakes.setColorAt(i, tint(i));
    this.flakes.instanceMatrix.setUsage(DynamicDrawUsage);
    this.flakes.frustumCulled = false;
    const r = dice(5);
    for (let i = 0; i < count; i++) {
      // Most have come down already.
      const a = r() * 2 * Math.PI, d = Math.sqrt(r()) * 0.84, x = Math.cos(a) * d, z = Math.sin(a) * d;
      this.pos.set([x, ground(x, z) + (i % Math.round(1 / aloft) ? 0 : r() * 0.9), z], i * 3);
      this.size[i] = 0.6 + r() * 0.8;
    }
    const back = new Mesh(new SphereGeometry(1, 64, 48), glass('#dfe9ff', 1, 0.45));
    const front = new Mesh(back.geometry, glass('#eef4ff'));
    back.renderOrder = 1; this.flakes.renderOrder = 2; front.renderOrder = 5;
    this.group.add(this.flakes, back, front);
    if (inside.alive) this.group.add(inside.alive.group);
  }

  update(dt: number, down: Vector3, spin: Vector3, shake: number): void {
    const { pos, vel, size, swirl, water } = this, { ground, bumps, flakes: { count, sink: SINK, calms, tint } } = this.inside;
    this.clock += dt;
    // Everything happens inside the glass, so look at it from there.
    TURN.copy(this.group.quaternion).invert();
    const g = G.copy(down).applyQuaternion(TURN);
    const w = W.copy(spin).applyQuaternion(TURN);
    // The water is slow to follow the glass, and slow to stop.
    water.lerp(w, 1 - Math.exp(-dt / 0.9));
    swirl.subVectors(water, w);
    this.stir = Math.min(1.5, (this.stir + (shake * 2.6 + swirl.length() * 0.35) * dt) * Math.exp(-dt / calms));
    const { stir } = this, t = this.clock;
    // Leaves have to be carried up; fine snow would only gather under the top.
    const lift = tint ? 0.55 : 0.2;
    const hold = 1 - Math.exp(-DRAG * dt), wakes = stir > CALM || swirl.lengthSq() > 0.15;
    for (let i = 0, k = 0; i < count; i++, k += 3) {
      let x = pos[k], y = pos[k + 1], z = pos[k + 2];
      const s = size[i], land = ground(x, z) + 0.006;
      const lies = y <= land + 0.002;
      if (lies && !wakes && g.y < -0.45) continue; // asleep on the ground
      const q = i * 0.7;
      // Water turning, rolling and eddying, and the flake sinking through it.
      const ux = swirl.y * z - swirl.z * y + stir * (Math.sin(3.7 * y + 1.9 * t + q * 0.02) + 0.6 * Math.sin(6.1 * z - 2.7 * t) + 0.25 * Math.sin(q + t * 3));
      const uy = swirl.z * x - swirl.x * z + stir * (lift + Math.sin(4.1 * x - 1.5 * t) * 0.9 + 0.6 * Math.sin(5.3 * z + 2.2 * t) + 0.25 * Math.sin(q * 1.7 + t * 2.6));
      const uz = swirl.x * y - swirl.y * x + stir * (Math.sin(3.3 * x + 2.1 * t) + 0.6 * Math.sin(5.7 * y + 1.6 * t) + 0.25 * Math.cos(q + t * 2.9));
      const sink = (SINK / DRAG) * (tint ? 0.55 + s * 0.6 : 0.3 + 0.8 * s * s), sway = 0.035 * Math.sin(q + t * (1 + s));
      vel[k] += (ux + g.x * sink + sway - vel[k]) * hold;
      vel[k + 1] += (uy + g.y * sink - vel[k + 1]) * hold;
      vel[k + 2] += (uz + g.z * sink + 0.035 * Math.cos(q * 1.3 + t) - vel[k + 2]) * hold;
      x += vel[k] * dt; y += vel[k + 1] * dt; z += vel[k + 2] * dt;
      for (const [bx, by, bz, br] of bumps) {
        const dx = x - bx, dy = y - by, dz = z - bz, d = dx * dx + dy * dy + dz * dz, r = br + 0.006;
        if (d >= r * r || d === 0) continue;
        const n = r / Math.sqrt(d);
        x = bx + dx * n; y = by + dy * n; z = bz + dz * n;
        // What comes down on top of him stays there.
        const still = dy > r * 0.72 && !wakes ? 0 : 0.5;
        vel[k] *= still; vel[k + 1] *= still; vel[k + 2] *= still;
      }
      const d = Math.sqrt(x * x + y * y + z * z);
      if (d > INSIDE) {
        const n = 1 / d, out = (vel[k] * x + vel[k + 1] * y + vel[k + 2] * z) * n;
        if (out > 0) { vel[k] -= out * x * n; vel[k + 1] -= out * y * n; vel[k + 2] -= out * z * n; }
        x *= INSIDE * n; y *= INSIDE * n; z *= INSIDE * n;
      }
      const floor = ground(x, z) + 0.006;
      if (y < floor) { y = floor; vel[k] *= 0.4; vel[k + 2] *= 0.4; vel[k + 1] = Math.max(0, vel[k + 1]); }
      pos[k] = x; pos[k + 1] = y; pos[k + 2] = z;
    }
    for (let i = 0, k = 0; i < count; i++, k += 3) {
      const s = size[i];
      if (tint) { // a leaf tumbles as it travels, and lies flat once it is down
        const x = pos[k], y = pos[k + 1], z = pos[k + 2], up = Math.min(1, Math.max(0, y - ground(x, z) - 0.006) * 9);
        LEAF.setFromEuler(LEAN.set((Math.sin(i * 3.7) * 0.3 + (x + y) * 9) * up, i * 2.4 + y * 5, (Math.cos(i * 1.9) * 0.3 + (z - y) * 8) * up));
        M.compose(P.set(x, y + 0.004, z), LEAF, SIZE.setScalar(s));
      } else M.makeScale(s, s, s).setPosition(pos[k], pos[k + 1], pos[k + 2]);
      this.flakes.setMatrixAt(i, M);
    }
    this.flakes.instanceMatrix.needsUpdate = true;
    this.inside.alive?.update(dt, stir);
  }

  /** How many flakes are off the ground, 0 to 1. */
  get flying(): number {
    let n = 0;
    const { ground } = this.inside;
    for (let k = 0; k < this.pos.length; k += 3) if (this.pos[k + 1] > ground(this.pos[k], this.pos[k + 2]) + 0.03) n++;
    return n / this.inside.flakes.count;
  }
}
const TURN = new Quaternion(), G = new Vector3(), W = new Vector3(), M = new Matrix4(), P = new Vector3(), SIZE = new Vector3(), LEAF = new Quaternion(), LEAN = new Euler();
