import {
  CylinderGeometry, DoubleSide, Euler, Group, InstancedMesh, Matrix4, Mesh, MeshLambertMaterial, MeshStandardMaterial, Quaternion, Shape, ShapeGeometry, Vector3, Color,
} from 'three';
import { CASE, HOLE, ROOM, sideAt } from '../physics/dimensions.ts';
import { Paw } from './paw.ts';

export type CatCue = 'meow' | 'scratch' | 'clink';
/** When things happen, in seconds: it reaches in, scratches once round, hooks the piece out, lets it drop, and is gone. */
const REACH = 0.75, CUT = 1.45, ROUND = 1.75, HOOK = CUT + ROUND + 0.1, LET = HOOK + 0.55, GONE = LET + 0.75, END = GONE + 0.35;
const SIZE = 1.12, LEAVES = 9;
const smooth = (a: number, b: number, t: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
const A = new Vector3(), B = new Vector3(), Q = new Quaternion(), E = new Euler(), M = new Matrix4(), ONE = new Vector3();

/** A cat reaches in from the left, scratches a circle into that wall of the case and hooks the piece out. Then the wind has a way in. */
export class CatView {
  readonly group = new Group();
  readonly leaves: InstancedMesh<ShapeGeometry, MeshLambertMaterial>;
  private readonly paw = new Paw();
  private readonly piece: Mesh<CylinderGeometry, MeshStandardMaterial>;
  private time = -1;
  private fallen = 0;
  private cues: CatCue[] = [];
  /** How much of the circle is scratched, 0 to 1, and whether the piece is out. */
  cut = 0;
  open = false;
  /** 0 to 1: how far the view has gone to where the wall can be seen. */
  peek = 0;
  /** How hard it blows, 0 to 1. */
  wind = 0;
  private blown = 0;
  private readonly fly: { t: number; long: number; y: number; z: number; turn: number; size: number }[] = [];

  constructor() {
    this.piece = new Mesh(new CylinderGeometry(HOLE.r * 0.97, HOLE.r * 0.97, 0.022, 48), new MeshStandardMaterial({ color: '#d8fff6', roughness: 0.08, transparent: true, opacity: 0.45, envMapIntensity: 4, side: DoubleSide }));
    this.piece.castShadow = true;
    this.piece.renderOrder = 5;
    this.group.add(this.paw.group, this.piece);
    this.paw.group.scale.setScalar(SIZE);
    this.group.visible = false;

    const s = new Shape();
    s.moveTo(-0.5, 0); s.quadraticCurveTo(-0.1, 0.36, 0.42, 0.02); s.lineTo(0.62, 0.03); s.lineTo(0.62, -0.02); s.lineTo(0.42, -0.02); s.quadraticCurveTo(-0.1, -0.32, -0.5, 0);
    const g = new ShapeGeometry(s, 8), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, 0.5 * p.getY(i) ** 2 + 0.12 * p.getX(i) ** 2); // curled
    g.computeVertexNormals();
    this.leaves = new InstancedMesh(g, new MeshLambertMaterial({ side: DoubleSide }), LEAVES);
    const colours = ['#e0852b', '#c9a227', '#7fa83a', '#d2592a', '#a8b23c'];
    for (let i = 0; i < LEAVES; i++) {
      this.leaves.setColorAt(i, new Color(colours[i % colours.length]));
      this.fly.push({ t: 1, long: 1, y: 0, z: 0, turn: 0, size: 0 });
    }
    this.leaves.castShadow = true;
    this.leaves.frustumCulled = false;
    this.leaves.visible = false;
  }

  get playing(): boolean { return this.time >= 0; }
  start(): void { this.time = 0; this.cut = 0; this.open = false; this.fallen = 0; this.cues = ['meow']; this.group.visible = this.paw.group.visible = true; }
  /** The glass is whole again and the cat is gone. */
  stop(): void { this.time = -1; this.cut = 0; this.open = false; this.group.visible = false; this.cues = []; }
  /** What has just begun to sound. */
  heard(): CatCue | undefined { return this.cues.shift(); }

  update(dt: number): void {
    const was = this.time;
    if (was >= 0) this.play((this.time = was + dt), was, dt);
    const away = this.playing && this.time < GONE - 0.1 ? 1 : 0;
    this.peek += (away - this.peek) * (1 - Math.exp(-dt * 4.2));
    if (this.peek < 0.002 && !away) { this.peek = 0; if (!this.playing) this.group.visible = false; }
    this.blow(dt);
  }

  private play(t: number, was: number, dt: number): void {
    const cue = (at: number, c: CatCue) => { if (was < at && t >= at) this.cues.push(c); };
    cue(CUT, 'scratch');
    this.cut = Math.min(1, Math.max(0, (t - CUT) / ROUND));
    const wall = -sideAt(HOLE.z) * 0.99, { paw, piece } = this;
    // Round the circle once, and then to its middle to hook the piece out.
    const a = Math.PI / 2 - this.cut * 2 * Math.PI, hook = smooth(HOOK - 0.1, HOOK + 0.12, t), out = smooth(HOOK + 0.12, LET, t);
    const r = HOLE.r * (1 - 0.35 * hook), far = 1 - smooth(REACH - 0.35, CUT - 0.05, t) + smooth(LET + 0.1, GONE, t);
    const tip = A.set(wall - 0.012 - 0.34 * out - 1.9 * far, HOLE.y + Math.sin(a) * r + 0.12 * far, HOLE.z + Math.cos(a) * r);
    // Pads down, the toes against the glass, and a little to and fro as it works.
    const busy = smooth(CUT, CUT + 0.2, t) * (1 - smooth(CUT + ROUND - 0.1, CUT + ROUND, t));
    E.set(-Math.PI / 2 + 0.25 + 0.05 * Math.sin(t * 21) * busy, 0.42 - 0.1 * Math.cos(a) * busy, -0.24 + 0.16 * Math.sin(a) * busy - 0.35 * out, 'YZX');
    paw.group.quaternion.setFromEuler(E);
    paw.unsheathe(smooth(REACH + 0.25, CUT, t) * (1 - smooth(LET + 0.05, LET + 0.3, t)));
    paw.bend(0.1 + 0.22 * out + 0.06 * Math.sin(a) * busy);
    paw.group.position.copy(tip).sub(B.copy(paw.point).multiplyScalar(SIZE).applyQuaternion(paw.group.quaternion));

    if (t >= HOOK && !this.open) this.open = true;
    piece.visible = this.open;
    if (t < LET) {
      piece.position.set(wall - 0.34 * out, HOLE.y - 0.04 * out, HOLE.z);
      piece.rotation.set(0, 0, Math.PI / 2 - 0.5 * out);
    } else { // it drops onto the table
      const table = ROOM.floor - CASE.deep + 0.014;
      this.fallen += 11 * dt;
      piece.position.y -= this.fallen * dt;
      piece.position.x -= 0.14 * dt;
      piece.rotation.z = Math.max(0, piece.rotation.z - dt * 2.6);
      if (piece.position.y < table) {
        if (this.fallen > 1) this.cues.push('clink');
        piece.position.y = table;
        this.fallen = this.fallen > 1 ? -this.fallen * 0.16 : 0;
        if (!this.fallen) piece.rotation.z = 0;
      }
    }
    if (t > END) { this.time = -1; paw.group.visible = false; }
  }

  /** Leaves come in through the hole and drift across. */
  private blow(dt: number): void {
    this.leaves.visible = this.wind > 0 || this.fly.some((f) => f.t < 1);
    if (!this.leaves.visible) return;
    this.blown -= dt;
    this.fly.forEach((f, i) => {
      if (f.t >= 1 && this.wind > 0.3 && this.blown <= 0) {
        this.blown = 0.5 + Math.random() * 0.9;
        Object.assign(f, { t: 0, long: 2.6 + Math.random() * 1.6, y: 0.5 * (Math.random() - 0.35), z: 0.9 * (Math.random() - 0.45), turn: Math.random() * 6, size: 0.095 + Math.random() * 0.05 });
      }
      if (f.t < 1) f.t = Math.min(1, f.t + dt / f.long);
      const k = f.t, w = f.turn, x = -1 + 1.95 * k;
      A.set(x, HOLE.y + f.y * k * 2 + 0.09 * Math.sin(k * 11 + w) - 0.75 * k * k, HOLE.z + f.z * k + 0.08 * Math.cos(k * 8 + w));
      Q.setFromEuler(E.set(w + k * 9, w * 2 + k * 6, k * 13 + w, 'XYZ'));
      const s = f.t < 1 ? f.size * smooth(0, 0.08, k) * (1 - smooth(0.86, 1, k)) : 0;
      this.leaves.setMatrixAt(i, M.compose(A, Q, ONE.setScalar(s)));
    });
    this.leaves.instanceMatrix.needsUpdate = true;
  }
}
