import { Group, Quaternion, Vector3, type Mesh, type BufferGeometry, type ShaderMaterial } from 'three';
import { balloon, Burst, HUES, ready, Thread, TIE } from '../render/balloon.ts';
import type { Toy } from './parts.ts';

const R = 0.62;
/** The thread: how many points it has, how far apart they are, and where its end is held, below the screen. */
const N = 36, GAP = 0.075;
const END = new Vector3(0, -3.1, 0);
const STEP = 1 / 120;
/** The pull upwards on the balloon and downwards on the thread (1/s2), and how the air slows both (1/s). */
const LIFT = 8, WEIGHT = { tied: 1.6, free: 7 }, AIR = 2.0, THREAD_AIR = 1.6;
/** How far its middle can go to the sides and to the back, and how high. */
const SIDE = 0.55, DEEP = 0.35, HIGH = 1.55;
/** Seconds from the bang to the next balloon, and to blow that one up. */
const REST = 2.2, BLOW = 2.1;
/** Where the next one is blown up. */
const LOW = new Vector3(0, -1.25, 0);
export type BalloonCue = 'pop' | 'inflate';

/** A balloon on a thread. Pull the thread or push the balloon about, or tap it. */
export class Balloon implements Toy {
  readonly group = new Group();
  readonly beside = new Group();
  readonly loaded: Promise<void>;
  readonly pos = new Vector3(0, END.y + (N - 1) * GAP + R * TIE, 0);
  readonly thread = Array.from({ length: N }, () => new Vector3());
  /** Seconds since it burst, or null while there is one. */
  gone: number | null = null;
  /** How far it is blown up, 0 to 1. */
  full = 1;
  private readonly was = this.pos.clone();
  private readonly old = this.thread.map((p) => p.clone());
  private readonly axis = new Vector3(0, 1, 0);
  private readonly swing = new Vector3();
  private readonly ball: Mesh<BufferGeometry, ShaderMaterial>;
  private readonly string = new Thread(N, 0.0085);
  private readonly burst = new Burst();
  private hue = 0;
  private late = 0;
  private clock = 0;
  private cues: BalloonCue[] = [];
  /** What the finger has: the balloon, or this point of the thread. */
  private held: 'ball' | number | null = null;
  private readonly finger = new Vector3();
  private readonly grip = new Vector3();
  private touched = 0;
  private moved = 0;

  constructor() {
    this.ball = balloon(HUES[0]);
    this.loaded = ready().then(() => {}, () => {});
    this.group.add(this.ball);
    this.beside.add(this.string.mesh, this.burst.mesh);
    this.thread.forEach((p, i) => p.set(0, this.pos.y - R * TIE - i * GAP, 0));
    this.old.forEach((p, i) => p.copy(this.thread[i]));
    this.show();
  }

  heard(): BalloonCue | undefined { return this.cues.shift(); }

  /** A finger, at a point of the plane through the balloon's middle. */
  take(what: 'down' | 'move' | 'up', x: number, y: number): void {
    if (what === 'down') {
      this.held = null;
      this.finger.set(x, y, 0);
      this.touched = this.clock;
      this.moved = 0;
      const off = Math.hypot(x - this.pos.x, y - this.pos.y);
      if (this.gone === null && this.full === 1 && off < R * 1.08) { this.held = 'ball'; this.grip.set(this.pos.x - x, this.pos.y - y, 0); return; }
      let near = 0.34;
      this.thread.forEach((p, i) => { const d = Math.hypot(p.x - x, p.y - y); if (i < N - 2 && d < near) { near = d; this.held = i; } });
      return;
    }
    this.moved += Math.hypot(x - this.finger.x, y - this.finger.y);
    this.finger.set(x, y, 0);
    if (what === 'up') {
      if (this.held === 'ball' && this.moved < 0.1 && this.clock - this.touched < 0.4) this.pop();
      this.held = null;
    }
  }

  pop(): void {
    if (this.gone !== null || this.full < 1) return;
    this.gone = 0;
    this.held = null;
    this.cues.push('pop');
    this.burst.start(this.pos, R, HUES[this.hue]);
    // The thread jumps, and is thrown into loops.
    const turn = Math.random() * 6;
    this.old.forEach((o, i) => { const k = Math.exp(-i / 12); o.x -= Math.sin(i * 0.8 + turn) * 0.022 * k; o.z -= Math.cos(i * 0.8 + turn) * 0.022 * k; o.y += 0.02 * k; });
  }

  /** As it was at first. */
  reset(): void { if (this.gone === null && this.full === 1) { this.was.copy(this.pos.set(0, END.y + (N - 1) * GAP + R * TIE, 0)); this.thread.forEach((p, i) => this.old[i].copy(p.set(0, this.pos.y - R * TIE - i * GAP, 0))); } }

  update(dt: number, down: Vector3): void {
    this.burst.update(dt);
    this.late = Math.min(0.1, this.late + dt);
    while (this.late >= STEP) { this.late -= STEP; this.step(down); }
    this.show();
  }

  private step(down: Vector3): void {
    const { pos, was, thread, old, axis, held } = this;
    this.clock += STEP;
    if (this.gone !== null && (this.gone += STEP) > REST) {
      this.gone = null;
      this.full = 0;
      this.hue = (this.hue + 1) % HUES.length;
      this.ball.material.uniforms.uC.value.set(HUES[this.hue]);
      this.was.copy(pos.copy(LOW));
      this.axis.set(0, 1, 0);
      this.cues.push('inflate');
    }
    if (this.full < 1) this.full = Math.min(1, this.full + STEP / BLOW);
    const tied = this.gone === null, loose = tied && this.full === 1, size = R * this.size, pull = P.copy(down).clampLength(0, 3);

    if (loose) {
      // A breath of air keeps it from ever standing quite still.
      const t = this.clock;
      A.subVectors(pos, was).multiplyScalar(1 - AIR * STEP).addScaledVector(pull, -LIFT * STEP * STEP);
      A.x += 0.22 * Math.sin(t * 0.7) * Math.sin(t * 0.31 + 1) * STEP * STEP;
      A.z += 0.16 * Math.sin(t * 0.53 + 2) * STEP * STEP;
      if (held === 'ball') { B.copy(this.finger).add(this.grip).sub(pos).clampLength(0, 1.2); A.multiplyScalar(0.93).addScaledVector(B, 260 * STEP * STEP); }
      was.copy(pos);
      pos.add(A.clampLength(0, 9 * STEP));
    }
    const slow = 1 - THREAD_AIR * STEP;
    for (let i = 0; i < N; i++) {
      A.subVectors(thread[i], old[i]).multiplyScalar(slow).addScaledVector(pull, (tied ? WEIGHT.tied : WEIGHT.free) * STEP * STEP);
      old[i].copy(thread[i]);
      thread[i].add(A.clampLength(0, 14 * STEP));
    }
    // It does not like sharp bends.
    for (let i = 1; i < N - 1; i++) thread[i].addScaledVector(A.addVectors(thread[i - 1], thread[i + 1]).multiplyScalar(0.5).sub(thread[i]), 0.12);
    // The finger's point follows it, as far as the thread below lets it.
    if (typeof held === 'number') {
      B.copy(this.finger).sub(END).clampLength(0, (N - 1 - held) * GAP * 0.995).add(END);
      this.grip.copy(B);
    }
    for (let round = 0; round < 40; round++) {
      thread[N - 1].copy(END);
      if (typeof held === 'number') { const h = thread[held]; h.add(A.subVectors(this.grip, h).multiplyScalar(0.5)); }
      if (tied) {
        // The balloon is heavier to move than its thread.
        A.copy(pos).addScaledVector(axis, -size * TIE).sub(thread[0]);
        thread[0].addScaledVector(A, loose ? 0.97 : 1);
        if (loose) pos.addScaledVector(A, -0.03);
      }
      for (let i = 0; i < N - 1; i++) {
        A.subVectors(thread[i + 1], thread[i]);
        const l = A.length() || 1e-6;
        if (l < GAP && tied) continue; // a thread can be slack, but not longer
        A.multiplyScalar((0.5 * (l - GAP)) / l);
        thread[i].add(A); thread[i + 1].sub(A);
      }
    }
    if (loose) {
      pos.x = Math.max(-SIDE, Math.min(SIDE, pos.x));
      pos.z = Math.max(-DEEP, Math.min(DEEP, pos.z));
      pos.y = Math.min(HIGH, pos.y);
    }
    // It hangs on its thread: the knot is drawn along it, with a little wobble.
    B.subVectors(pos, thread[2]).normalize().multiplyScalar(0.75).addScaledVector(pull, -0.25).normalize();
    this.swing.addScaledVector(A.subVectors(B, axis), 70 * STEP).multiplyScalar(1 - 5 * STEP);
    axis.addScaledVector(this.swing, STEP).normalize();
  }

  /** Quick at first, and a last little stretch. */
  private get size(): number { const k = this.full; return 0.1 + 0.9 * Math.min(1, 1 - (1 - k) ** 1.7 + 0.015 * Math.sin(k * 40) * (1 - k)); }

  private show(): void {
    const { size } = this;
    this.ball.visible = this.gone === null;
    this.group.position.copy(this.pos);
    this.group.quaternion.copy(Q.setFromUnitVectors(Y, this.axis));
    // A tired balloon is longer than wide, a full one round.
    this.ball.scale.set(R * size * (0.72 + 0.28 * size), R * size, R * size * (0.72 + 0.28 * size));
    this.string.lay(this.thread);
  }
}
const Y = new Vector3(0, 1, 0), A = new Vector3(), B = new Vector3(), P = new Vector3(), Q = new Quaternion();
