import { Color, DoubleSide, DynamicDrawUsage, Euler, InstancedMesh, Matrix4, MeshLambertMaterial, PlaneGeometry, Quaternion, Vector3 } from 'three';
import { RIM, ROOM } from '../physics/dimensions.ts';

const COUNT = 80;
const COLOURS = ['#ffd23e', '#ff3f9a', '#ffffff', '#35d6c8', '#ff7a1c'];

/** Paper confetti thrown up from the hoop on a basket. It falls the way the phone leans. */
export class Confetti {
  readonly mesh = new InstancedMesh(new PlaneGeometry(0.055, 0.085), new MeshLambertMaterial({ side: DoubleSide }), COUNT);
  private readonly bits = Array.from({ length: COUNT }, () => ({
    p: new Vector3(), v: new Vector3(), turn: new Vector3(), angle: new Euler(), life: 0,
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
      b.turn.set(r() * 22, r() * 22, r() * 22);
      b.life = 1.5 + Math.random() * 0.8;
    }
  }

  update(dt: number, field: Vector3): void {
    let alive = false;
    this.bits.forEach((b, i) => {
      b.life -= dt;
      if (b.life > 0) {
        alive = true;
        b.v.addScaledVector(field, dt * 0.42).multiplyScalar(Math.exp(-dt * 1.9));
        b.p.addScaledVector(b.v, dt);
        b.p.x = Math.max(-0.97, Math.min(0.97, b.p.x));
        b.p.y = Math.max(ROOM.floor + 0.05, b.p.y);
        b.p.z = Math.max(-ROOM.depth + 0.05, Math.min(-0.02, b.p.z));
        b.angle.set(b.angle.x + b.turn.x * dt, b.angle.y + b.turn.y * dt, b.angle.z + b.turn.z * dt);
      }
      S.setScalar(Math.max(0, Math.min(1, b.life * 3)));
      this.mesh.setMatrixAt(i, M.compose(b.p, Q.setFromEuler(b.angle), S));
    });
    this.mesh.visible = alive;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
const M = new Matrix4();
const Q = new Quaternion();
const S = new Vector3();
