import { CanvasTexture, Color, DoubleSide, DynamicDrawUsage, Euler, InstancedMesh, Matrix4, MeshPhongMaterial, PlaneGeometry, Quaternion, SRGBColorSpace, Vector3 } from 'three';
import { RIM, ROOM } from '../physics/dimensions.ts';

const COUNT = 72;
const COLOURS = ['#ffc21f', '#ff2f86', '#fff6e8', '#16c7b5', '#8b46ff', '#ffc21f', '#ff6a1c'];

/** A strip of foil: soft creases across it, and a bright line where it is folded. */
function foil(): CanvasTexture {
  const c = document.createElement('canvas'), w = (c.width = 32), h = (c.height = 128), x = c.getContext('2d')!;
  const g = x.createLinearGradient(0, 0, 0, h);
  for (const [at, v] of [[0, 150], [0.14, 235], [0.3, 175], [0.42, 255], [0.5, 190], [0.68, 240], [0.8, 165], [1, 215]]) g.addColorStop(at, `rgb(${v},${v},${v})`);
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  x.lineWidth = 1.5;
  for (let i = 0; i < 9; i++) {
    const y = ((i * 47) % 128) + 4;
    x.strokeStyle = i % 2 ? '#ffffffb0' : '#00000030';
    x.beginPath(); x.moveTo(0, y); x.lineTo(w, y + ((i * 13) % 17) - 8); x.stroke();
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

/** Cut from a roll, so it keeps a curl. */
function curl(): PlaneGeometry {
  const g = new PlaneGeometry(1, 1, 1, 8), p = g.attributes.position, bend = 1.9;
  for (let i = 0; i < p.count; i++) { const a = p.getY(i) * bend; p.setY(i, Math.sin(a) / bend); p.setZ(i, (1 - Math.cos(a)) / bend); }
  g.computeVertexNormals();
  return g;
}

/** Strips of foil thrown up from the hoop on a swish. They flutter down the way the phone leans. */
export class Confetti {
  readonly mesh = new InstancedMesh(curl(), new MeshPhongMaterial({ side: DoubleSide, map: foil(), specular: '#ffffff', shininess: 38 }), COUNT);
  private readonly bits = Array.from({ length: COUNT }, (_, i) => ({
    p: new Vector3(), v: new Vector3(), turn: new Vector3(), angle: new Euler(), life: 0, sway: i * 1.7,
    // Long strips, short ones and little squares.
    size: [new Vector3(0.026, 0.13, 0.13), new Vector3(0.036, 0.085, 0.085), new Vector3(0.05, 0.055, 0.055)][i % 3],
  }));
  private next = 0;

  constructor() {
    this.mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    for (let i = 0; i < COUNT; i++) this.mesh.setColorAt(i, new Color(COLOURS[i % COLOURS.length]));
  }

  /** From the hoop, or from anywhere else. */
  burst(count: number, from: { x: number; y: number; z: number } = RIM): void {
    const r = () => Math.random() - 0.5;
    for (let i = 0; i < count; i++) {
      const b = this.bits[this.next++ % COUNT];
      b.p.set(from.x + r() * 0.5, from.y + 0.1, from.z + r() * 0.5);
      b.v.set(r() * 4.4, (from === RIM ? 3 : 1) + Math.random() * 3.4, 0.6 + Math.random() * 2.2);
      b.angle.set(r() * 6, r() * 6, r() * 6);
      b.turn.set(r() * 14, r() * 9, r() * 6);
      b.life = 1.5 + Math.random() * 0.8;
    }
  }

  update(dt: number, field: Vector3): void {
    let alive = false;
    this.bits.forEach((b, i) => {
      b.life -= dt;
      if (b.life > 0) {
        alive = true;
        // Flat on it falls slowly and slips to one side, edge on it drops.
        const flat = Math.abs(Math.cos(b.angle.x));
        b.v.addScaledVector(field, dt * 0.36).multiplyScalar(Math.exp(-dt * (1.4 + 1.6 * flat)));
        b.v.x += Math.sin(b.life * 7 + b.sway) * dt * 2.6;
        b.p.addScaledVector(b.v, dt);
        b.p.x = Math.max(-0.97, Math.min(0.97, b.p.x));
        b.p.y = Math.max(ROOM.floor + 0.05, b.p.y);
        b.p.z = Math.max(-ROOM.depth + 0.05, Math.min(-0.02, b.p.z));
        b.angle.set(b.angle.x + b.turn.x * dt, b.angle.y + b.turn.y * dt, b.angle.z + b.turn.z * dt);
      }
      S.copy(b.size).multiplyScalar(Math.max(0, Math.min(1, b.life * 3)));
      this.mesh.setMatrixAt(i, M.compose(b.p, Q.setFromEuler(b.angle), S));
    });
    this.mesh.visible = alive;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
const M = new Matrix4();
const Q = new Quaternion();
const S = new Vector3();
