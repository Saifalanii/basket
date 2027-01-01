import {
  CylinderGeometry, DoubleSide, Euler, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, Quaternion, Shape, ShapeGeometry, Vector3, Color,
} from 'three';
import { BALL_R, CASE, HOLE, ROOM, sideAt } from '../physics/dimensions.ts';
import { Paw } from './paw.ts';

export type CatCue = 'meow' | 'scratch' | 'clink' | 'hit' | 'miss';
/** When it is after the ball: it comes in through its hole, follows the ball about, strikes, and is gone. */
const AIM = 0.7, STRIKE = 2.0, HIT = STRIKE + 0.2, BACK = HIT + 0.35, AWAY = BACK + 0.5;
/** Its arm is only so long: it reaches to the middle, and a ball further to the right is safe. */
const ARM = 0.05;
/** The ball is hit if it is this near to the claw. */
export const CLAW = BALL_R + 0.05;
/** When things happen, in seconds: it reaches in, scratches once round, hooks the piece out and lets it drop, waves through the hole, and is gone. */
const REACH = 0.75, CUT = 1.35, ROUND = 1.7, HOOK = CUT + ROUND + 0.1, LET = HOOK + 0.4, WAVE = LET + 0.25, WAVED = WAVE + 1.25, GONE = WAVED + 0.5;
const SIZE = 0.72, LEAVES = 9;
const smooth = (a: number, b: number, t: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
const A = new Vector3(), B = new Vector3(), C = new Vector3(), D = new Vector3(), F = new Vector3(), Q = new Quaternion(), E = new Euler(), M = new Matrix4(), ONE = new Vector3();

/** During play a cat reaches in from the left, scratches a circle into that wall of the case and hooks the piece out. Then the wind has a way in. */
export class CatView {
  readonly group = new Group();
  readonly leaves: InstancedMesh<ShapeGeometry, MeshLambertMaterial>;
  private readonly paw = new Paw();
  private readonly piece: Mesh<CylinderGeometry, MeshBasicMaterial[]>;
  private time = -1;
  private fallen = 0;
  private cues: CatCue[] = [];
  /** How much of the circle is scratched, 0 to 1, and whether the piece is out. */
  cut = 0;
  open = false;
  /** 0 to 1: how far the eye has moved to the right, to see more of that wall. The view itself stays where it is. */
  look = 0;
  /** How hard it blows, 0 to 1. */
  wind = 0;
  private blown = 0;
  private readonly fly: { t: number; long: number; y: number; z: number; turn: number; size: number }[] = [];

  constructor() {
    // As clear as the wall it comes from, with the same bright cut edge.
    const face = new MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.13, depthWrite: false }), rim = new MeshBasicMaterial({ color: '#f1fffb', side: DoubleSide });
    this.piece = new Mesh(new CylinderGeometry(HOLE.r * 0.97, HOLE.r * 0.97, 0.022, 48), [rim, face, face]);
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

  get playing(): boolean { return this.time >= 0 || this.hunt >= 0; }

  /** Seconds since it came for the ball, or -1. */
  private hunt = -1;
  private readonly prey = new Vector3();
  /** Where its claw is. */
  readonly claw = new Vector3();
  /** It is after the ball, through the hole it has cut. */
  pounce(): void { if (!this.open || this.playing) return; this.hunt = 0; this.cues = ['meow']; this.group.visible = this.paw.group.visible = true; this.piece.visible = false; }

  /** It follows the ball until it strikes. Then only a ball that has rolled on is safe. */
  private stalk(dt: number, ball: Vector3): void {
    const was = this.hunt, t = (this.hunt = was + dt), { paw, prey } = this;
    if (t < STRIKE) prey.lerp(A.copy(ball).setY(Math.min(ball.y, HOLE.y)).setX(Math.min(ball.x, ARM)), was === 0 ? 1 : 1 - Math.exp(-dt * 7));
    const hole = B.set(-sideAt(HOLE.z), HOLE.y, HOLE.z), out = smooth(0.25, AIM, t) * (1 - smooth(BACK + 0.12, AWAY, t)), down = smooth(STRIKE, HIT, t) * (1 - smooth(BACK, AWAY, t));
    // It sways as it takes aim, and draws back a little before it strikes.
    const wait = smooth(AIM - 0.2, AIM, t) * (1 - smooth(STRIKE - 0.05, STRIKE + 0.05, t)), up = smooth(STRIKE - 0.32, STRIKE - 0.04, t) * (1 - smooth(STRIKE, STRIKE + 0.08, t));
    const way = C.subVectors(prey, hole), far = way.length(), long = -0.5 + (Math.min(0.8, far - 0.45) + 0.5 - 0.2 * up + 0.05 * Math.sin(t * 5) * wait) * out;
    way.divideScalar(far);
    way.y += (0.12 + 0.08 * Math.sin(t * 8.5)) * wait; way.z += 0.10 * Math.sin(t * 6.3) * wait;
    way.normalize();
    this.claw.copy(hole).addScaledVector(way, long + (far - long) * down);
    // Along that way, with the back of the paw up.
    const side = D.set(0, 1, 0).cross(way).normalize(), back = F.crossVectors(way, side);
    paw.group.quaternion.setFromRotationMatrix(M.makeBasis(way, side, back));
    paw.unsheathe(smooth(AIM, AIM + 0.4, t));
    paw.bend(0);
    paw.reach(3.4);
    paw.group.position.copy(this.claw).sub(B.copy(paw.point).multiplyScalar(SIZE).applyQuaternion(paw.group.quaternion));
    if (was < HIT && t >= HIT) this.cues.push(this.claw.distanceTo(ball) < CLAW ? 'hit' : 'miss');
    if (t > AWAY) { this.hunt = -1; this.group.visible = false; }
  }

  start(): void { this.paw.reach(0); this.time = 0; this.cut = 0; this.open = false; this.fallen = 0; this.cues = ['meow']; this.group.visible = this.paw.group.visible = true; }
  /** The glass is whole again and the cat is gone. */
  stop(): void { this.time = this.hunt = -1; this.cut = 0; this.open = false; this.group.visible = false; this.cues = []; }
  /** What has just begun to sound. */
  heard(): CatCue | undefined { return this.cues.shift(); }

  update(dt: number, ball: Vector3): void {
    const was = this.time;
    if (this.hunt >= 0 && dt > 0) this.stalk(dt, ball);
    if (was >= 0) this.play((this.time = was + dt), was, dt);
    this.look += ((was >= 0 && this.time < GONE - 0.3 ? 1 : 0) - this.look) * (1 - Math.exp(-dt * 3));
    if (!this.playing && this.look < 0.002) this.look = 0;
    this.blow(dt);
  }

  private play(t: number, was: number, dt: number): void {
    const cue = (at: number, c: CatCue) => { if (was < at && t >= at) this.cues.push(c); };
    cue(CUT, 'scratch');
    this.cut = Math.min(1, Math.max(0, (t - CUT) / ROUND));
    const wall = -sideAt(HOLE.z) * 0.99, { paw, piece } = this;
    // Round the circle once, and then to its middle to hook the piece out.
    const a = Math.PI / 2 - this.cut * 2 * Math.PI, hook = smooth(HOOK - 0.1, HOOK + 0.1, t), out = smooth(HOOK + 0.1, LET, t) * (1 - smooth(LET + 0.05, WAVE + 0.1, t));
    const wave = smooth(WAVE, WAVE + 0.3, t) * (1 - smooth(WAVED - 0.05, WAVED + 0.2, t)), r = HOLE.r * (1 - 0.35 * hook) * (1 - smooth(LET, WAVE, t));
    const far = 1 - smooth(REACH - 0.35, CUT - 0.05, t) + smooth(WAVED + 0.1, GONE, t);
    const tip = A.set(wall - 0.012 - 0.26 * out + 0.5 * wave - 1.5 * far, HOLE.y + Math.sin(a) * r + 0.12 * far, HOLE.z + Math.cos(a) * r);
    // Back of the paw up as it works, with a little to and fro. Then it turns its pads to the player and waves.
    const busy = smooth(CUT, CUT + 0.2, t) * (1 - smooth(CUT + ROUND - 0.1, CUT + ROUND, t)), hi = Math.sin((t - WAVE) * 13) * wave;
    E.set(-2.35 + 0.05 * Math.sin(t * 21) * busy - 0.5 * wave, (0.1 - 0.1 * Math.cos(a) * busy) * (1 - wave), -0.2 + 0.16 * Math.sin(a) * busy - 0.3 * out + (0.3 + 0.22 * hi) * wave, 'YZX');
    paw.group.quaternion.setFromEuler(E);
    paw.unsheathe(smooth(REACH + 0.25, CUT, t) * (1 - smooth(LET + 0.05, WAVE, t)));
    paw.bend(0.1 + 0.2 * out + 0.06 * Math.sin(a) * busy);
    paw.group.position.copy(tip).sub(B.copy(paw.point).multiplyScalar(SIZE).applyQuaternion(paw.group.quaternion));

    if (t >= HOOK && !this.open) this.open = true;
    piece.visible = this.open;
    if (t < LET) {
      piece.position.set(wall - 0.26 * out, HOLE.y - 0.04 * out, HOLE.z);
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
      }
    }
    if (t > GONE && !this.fallen) { this.time = -1; this.group.visible = false; }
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
      A.set(x, HOLE.y + f.y * k * 2 + 0.09 * Math.sin(k * 11 + w) + 1.1 * k - 0.6 * k * k, HOLE.z + f.z * k + 0.08 * Math.cos(k * 8 + w));
      Q.setFromEuler(E.set(w + k * 9, w * 2 + k * 6, k * 13 + w, 'XYZ'));
      const s = f.t < 1 ? f.size * smooth(0, 0.08, k) * (1 - smooth(0.86, 1, k)) : 0;
      this.leaves.setMatrixAt(i, M.compose(A, Q, ONE.setScalar(s)));
    });
    this.leaves.instanceMatrix.needsUpdate = true;
  }
}
