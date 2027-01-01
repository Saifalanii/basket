import { BufferAttribute, BufferGeometry, Color, DoubleSide, Group, Mesh, MeshLambertMaterial, SphereGeometry, Vector3 } from 'three';
import { basketball, hoop, type Inside } from './globe.ts';

const ground = (x: number, z: number) => -0.512 + 0.12 * (1 - (x * x + z * z) / 0.74) + 0.02 * Math.sin(4.3 * x + 0.4) * Math.cos(5.1 * z + 1.1) + 0.007 * Math.sin(13 * x + 5 * z);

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

const BIRD = { x: -0.2, z: 0.24 };
const birdY = ground(BIRD.x, BIRD.z);
/** Leaves come to rest on the bird and on the ball beside it. */
const BUMPS: Inside['bumps'] = [[BIRD.x, birdY + 0.31, BIRD.z, 0.165], [BIRD.x + 0.01, birdY + 0.56, BIRD.z + 0.04, 0.115], [BIRD.x + 0.27, birdY + 0.1, BIRD.z + 0.1, 0.112]];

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
  const still = new Group(), net = hoop(), ball = basketball(0.105);
  net.scale.setScalar(0.86);
  net.position.set(0.375, ground(0.36, -0.36) + 0.25, -0.38);
  net.rotation.y = -0.32;
  ball.position.set(BIRD.x + 0.27, birdY + 0.1, BIRD.z + 0.12);
  still.add(net, ball);

  const leaf = sheet([[0, 0], [0.012, 0.009], [0.026, 0.012], [0.04, 0.007], [0.052, 0]].map(([x, w]) => [new Vector3(x - 0.026, w * 0.35, -w), new Vector3(x - 0.026, 0, 0), new Vector3(x - 0.026, w * 0.35, w)] as [Vector3, Vector3, Vector3]));
  const flies = new Butterflies();
  const tints = ['#58c23c', '#2f9e3f', '#9bd437', '#ffd22e', '#ff5fae', '#ff8a1f'].map((c) => new Color(c));
  return {
    still, scene: 'rainforest', ground, bumps: BUMPS,
    flakes: { geometry: leaf, material: new MeshLambertMaterial({ side: DoubleSide, emissive: '#ffffff', emissiveIntensity: 0.06 }), count: 420, sink: 0.62, calms: 1.5, aloft: 0.12, tint: (i) => tints[i % 11 < 7 ? i % 3 : 3 + (i % 3)] },
    alive: flies,
    foot: { base: '#121116', plate: '#1f7a45', ink: '#ffe9a8', earth: '#6a4a2c' },
  };
}
