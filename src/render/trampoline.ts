import {
  CylinderGeometry, DoubleSide, ExtrudeGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, Path, PlaneGeometry, Quaternion, Shape, Vector3,
} from 'three';
import { BALL_R, ROOM } from '../physics/dimensions.ts';

/** How high it stands over the court. */
export const STAND = 0.3;
const HALF = { x: 0.95, z: 1.0 };
const MID_Z = -1.07;
const PAD = 0.13;
const GAP = 0.075;
const CELLS = 34;

function rounded<T extends Path>(p: T, w: number, h: number, r: number): T {
  p.moveTo(-w + r, -h); p.lineTo(w - r, -h); p.quadraticCurveTo(w, -h, w, -h + r); p.lineTo(w, h - r); p.quadraticCurveTo(w, h, w - r, h);
  p.lineTo(-w + r, h); p.quadraticCurveTo(-w, h, -w, h - r); p.lineTo(-w, -h + r); p.quadraticCurveTo(-w, -h, -w + r, -h);
  return p;
}

/** A trampoline on the court: a padded frame, springs, and a mat that gives under the ball. */
export class TrampolineView {
  readonly group = new Group();
  private readonly pad = new MeshStandardMaterial({ roughness: 0.75 });
  private readonly mat: Mesh<PlaneGeometry, MeshStandardMaterial>;
  private readonly w = HALF.x - PAD - GAP;
  private readonly d = HALF.z - PAD - GAP;
  /** Depth of the dent, how fast it moves, and where it is. */
  private dent = 0;
  private speed = 0;
  private readonly at = { x: 0, z: 0 };
  private flat = true;

  constructor() {
    const frame = rounded(new Shape(), HALF.x, HALF.z, 0.24);
    frame.holes.push(rounded(new Path(), HALF.x - PAD, HALF.z - PAD, 0.15));
    const ring = new Mesh(new ExtrudeGeometry(frame, { depth: 0.035, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 4, curveSegments: 10 }).rotateX(-Math.PI / 2), this.pad);
    ring.position.y = -0.045;

    const cloth = new PlaneGeometry(this.w * 2, this.d * 2, CELLS, CELLS).rotateX(-Math.PI / 2);
    this.mat = new Mesh(cloth, new MeshStandardMaterial({ color: '#23242c', roughness: 0.95, side: DoubleSide }));

    const steel = new MeshStandardMaterial({ color: '#c9ced8', roughness: 0.4, metalness: 0.7 });
    const along: [number, number, number][] = []; // where each spring sits, and which way it points
    for (let i = 0; i < 15; i++) { const x = (i / 14 - 0.5) * 2 * (this.w - 0.05); along.push([x, this.d + GAP / 2, 0], [x, -this.d - GAP / 2, 0]); }
    for (let i = 0; i < 16; i++) { const z = (i / 15 - 0.5) * 2 * (this.d - 0.05); along.push([this.w + GAP / 2, z, 1], [-this.w - GAP / 2, z, 1]); }
    const springs = new InstancedMesh(new CylinderGeometry(0.012, 0.012, GAP + 0.05, 6), steel, along.length);
    along.forEach(([x, z, side], i) => springs.setMatrixAt(i, new Matrix4().compose(
      new Vector3(x, -0.012, z), new Quaternion().setFromAxisAngle(side ? new Vector3(0, 0, 1) : new Vector3(1, 0, 0), Math.PI / 2), new Vector3(1, 1, 1))));

    const legs = new InstancedMesh(new CylinderGeometry(0.028, 0.028, STAND, 10), steel, 6);
    [[-1, -1], [1, -1], [-1, 1], [1, 1], [-1, 0], [1, 0]].forEach(([x, z], i) => legs.setMatrixAt(i, new Matrix4().makeTranslation(x * (HALF.x - 0.09), -STAND / 2 - 0.02, z * (HALF.z - 0.14))));

    this.group.add(ring, this.mat, springs, legs);
    for (const m of [ring, this.mat, springs, legs]) m.castShadow = m.receiveShadow = true;
    this.mat.castShadow = false;
    this.group.position.z = MID_Z;
    this.group.visible = false;
  }

  setColour(c: string): void { this.pad.color.set(c); }

  /** `sunk` is how deep the ball is in the mat now. */
  update(ball: Vector3, sunk: number, dt: number): void {
    if (!this.group.visible) return;
    this.group.position.y = ROOM.floor;
    if (sunk > 0) {
      this.speed = dt > 0 ? (sunk - this.dent) / dt : 0;
      this.dent = sunk;
      this.at.x = ball.x; this.at.z = ball.z - MID_Z;
      this.speed = Math.max(-3, Math.min(3, this.speed));
    } else { // let go, the mat shivers and comes to rest
      const steps = Math.max(1, Math.ceil(dt / 0.004)), h = dt / steps;
      for (let i = 0; i < steps; i++) { this.speed += (-this.dent * 2400 - this.speed * 16) * h; this.dent += this.speed * h; }
    }
    const still = Math.abs(this.dent) < 0.001 && Math.abs(this.speed) < 0.02;
    if (still && this.flat) return;
    this.flat = still;
    const p = this.mat.geometry.attributes.position;
    const { x: ax, z: az } = this.at;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      // Held along its edges, pulled down where the ball is.
      const edge = Math.min(1, (this.w - Math.abs(x)) / Math.max(0.12, this.w - Math.abs(ax)), (this.d - Math.abs(z)) / Math.max(0.12, this.d - Math.abs(az)));
      const r = Math.hypot(x - ax, z - az);
      let y = still ? 0 : -this.dent * Math.max(0, edge) * Math.exp(-r * 2.1);
      if (sunk > 0 && r < BALL_R) y = Math.min(y, -sunk + BALL_R - Math.sqrt(BALL_R ** 2 - r * r)); // round the ball
      p.setY(i, y);
    }
    p.needsUpdate = true;
    this.mat.geometry.computeVertexNormals();
  }
}
