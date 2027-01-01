import { Group, MeshStandardMaterial, Quaternion, Vector3 } from 'three';
import { part, photo, room, shapes, type Toy } from './parts.ts';

/** Its parts in the file, in this order. */
const PARTS = ['ball', 'link', 'cuff', 'bar'] as const;
/** So many links hang one in the other, each this long on the inside. */
export const LINKS = 6;
export const LONG = 0.178;
/** The bar that the cuff is locked round, where the first link hangs below it, and from the last link to the middle of the ball. */
const BAR = 1.22, CUFF = 0.33, NECK = 0.485;
/** The ball, and how far it swings before it meets the sides of the phone. */
const R = 0.4, SIDE = 0.83, DEEP = 0.75;
const GRAVITY = 13, STEP = 1 / 240, ROUNDS = 24;
/** A ball is as heavy as so many links. */
const HEAVY = 30;

/** An iron ball on a chain, locked to a bar. It swings as the phone tilts, rattles when it is shaken, and a finger can pull it. */
export class Chain implements Toy {
  readonly group = new Group();
  readonly loaded: Promise<void>;
  /** Where the links touch, from the cuff down, and last the middle of the ball. */
  readonly at = Array.from({ length: LINKS + 2 }, () => new Vector3());
  private readonly was = this.at.map(() => new Vector3());
  /** Whether each link is pulled tight. */
  private readonly tight = new Array<boolean>(LINKS).fill(true);
  private readonly links: Group[] = [];
  private readonly cuff = new Group();
  private readonly ball = new Group();
  private held = false;
  private readonly goal = new Vector3();
  private late = 0;
  private loose = 0;
  private hit = 0;

  constructor() {
    const top = new Group();
    top.position.y = this.cuff.position.y = BAR;
    for (let i = 0; i < LINKS; i++) { const l = new Group(); this.links.push(l); this.group.add(l); }
    this.group.add(top, this.cuff, this.ball);
    this.reset();
    this.loaded = this.load(top).catch(() => { /* not there without a connection */ });
  }

  private async load(bar: Group): Promise<void> {
    const [paint, skin, env, all] = await Promise.all([photo('chain'), photo('chain-skin', false), room(), shapes('chain', PARTS.length)]);
    const iron = new MeshStandardMaterial({ map: paint, aoMap: skin, roughnessMap: skin, metalnessMap: skin, roughness: 0.9, metalness: 0.8, envMap: env, envMapIntensity: 2.6 });
    iron.color.setScalar(3);
    this.ball.add(part(all[0].geometry, iron)); this.cuff.add(part(all[2].geometry, iron)); bar.add(part(all[3].geometry, iron));
    for (const l of this.links) l.add(part(all[1].geometry, iron));
  }

  /** It hangs still. */
  reset(): void {
    this.held = false;
    this.at.forEach((p, i) => p.set(0, BAR - CUFF - Math.min(i, LINKS) * LONG - (i > LINKS ? NECK : 0), 0));
    this.was.forEach((p, i) => p.copy(this.at[i]));
    this.loose = this.hit = 0;
    this.show();
  }

  /** How hard the links have clinked since this was last asked, 0 for not at all. */
  rattle(): number { const h = this.loose; this.loose = 0; return h; }
  /** The same for the ball against the side. */
  knock(): number { const h = this.hit; this.hit = 0; return h; }

  take(what: 'down' | 'move' | 'up', x: number, y: number): void {
    const ball = this.at[LINKS + 1];
    if (what === 'down') this.held = Math.hypot(ball.x - x, ball.y - y) < R + 0.35;
    if (what === 'up') this.held = false;
    this.goal.set(Math.max(-SIDE + R, Math.min(SIDE - R, x)), Math.min(BAR - 0.75, Math.max(-1.35, y)), 0.05);
  }

  update(dt: number, down: Vector3, _spin: Vector3, shake: number): void {
    this.late = Math.min(0.06, this.late + dt);
    while (this.late >= STEP) { this.late -= STEP; this.step(down, shake); }
    this.show();
  }

  private step(down: Vector3, shake: number): void {
    const { at, was } = this, last = LINKS + 1, pull = A.copy(down).clampLength(0, 3.2).multiplyScalar(GRAVITY * STEP * STEP);
    for (let i = 1; i <= last; i++) {
      const p = at[i], q = was[i], x = p.x, y = p.y, z = p.z, k = i === last ? 0.9994 : 0.9975;
      p.set(x + (x - q.x) * k, y + (y - q.y) * k, z + (z - q.z) * k).add(pull);
      q.set(x, y, z);
      // Shaken, the light links jump about on their own.
      if (shake > 0.25 && i < last) { const s = Math.min(1, shake) * 0.0011; p.x += (Math.random() - 0.5) * s; p.z += (Math.random() - 0.5) * s; p.y += (Math.random() - 0.5) * s; }
    }
    if (this.held) at[last].lerp(this.goal, 0.14);
    for (let n = 0; n < ROUNDS; n++) {
      for (let i = 0; i <= LINKS; i++) {
        const a = at[i], b = at[i + 1], neck = i === LINKS, far = neck ? NECK : LONG;
        B.subVectors(b, a); const d = Math.max(1e-6, B.length());
        // A link can hang loose in the next one, but not be pulled out of it. The neck of the ball is stiff.
        const want = neck ? far : Math.max(far * 0.55, Math.min(far, d));
        if (Math.abs(d - want) < 1e-7) continue;
        if (n === 0 && !neck && d > far) {
          // How fast it snapped tight.
          const speed = (d - far) / STEP;
          if (!this.tight[i]) this.loose = Math.max(this.loose, Math.min(2, speed * 1.6 + 0.12));
          this.tight[i] = true;
        }
        const wa = i === 0 ? 0 : 1, wb = i === LINKS ? 1 / HEAVY : 1;
        B.multiplyScalar((d - want) / d / (wa + wb));
        a.addScaledVector(B, wa); b.addScaledVector(B, -wb);
      }
    }
    for (let i = 0; i < LINKS; i++) if (at[i].distanceTo(at[i + 1]) < LONG * 0.985) this.tight[i] = false;
    // The links lie on the ball, and do not go into it.
    const ball = at[last];
    for (let i = 1; i < LINKS; i++) { B.subVectors(at[i], ball); const d = B.length(); if (d < R + 0.05) at[i].addScaledVector(B, (R + 0.05 - d) / Math.max(1e-3, d)); }
    // Bent quickly, the links scrape over each other.
    for (let i = 1; i < LINKS; i++) {
      const bend = B.subVectors(at[i], was[i]).sub(C.subVectors(at[i + 1], was[i + 1])).length() / STEP;
      if (bend > 1.1) this.loose = Math.max(this.loose, Math.min(1.2, (bend - 1.1) * 0.35));
    }
    for (const [k, far] of [['x', SIDE - R], ['z', DEEP - R]] as const) {
      if (Math.abs(ball[k]) <= far) continue;
      const v = (ball[k] - was[last][k]) / STEP;
      ball[k] = Math.sign(ball[k]) * far;
      if (v * ball[k] > 0) { was[last][k] = ball[k] + v * 0.32 * STEP; if (Math.abs(v) > 0.35) this.hit = Math.max(this.hit, Math.abs(v)); }
    }
  }

  private show(): void {
    const { at } = this, last = LINKS + 1;
    for (let i = 0; i < LINKS; i++) {
      const l = this.links[i];
      l.position.addVectors(at[i], at[i + 1]).multiplyScalar(0.5);
      l.quaternion.setFromUnitVectors(UP, B.subVectors(at[i], at[i + 1]).normalize());
      if (i % 2) l.quaternion.multiply(QUARTER);
    }
    this.ball.position.copy(at[last]);
    this.ball.quaternion.setFromUnitVectors(UP, B.subVectors(at[LINKS], at[last]).normalize());
    // The cuff turns on its bar with the chain, and can only tip a little to the side.
    B.subVectors(at[0], at[2]).normalize();
    this.cuff.rotation.set(Math.atan2(B.z, B.y) * 0.5, 0, Math.max(-0.12, Math.min(0.12, -B.x * 0.3)));
  }
}
const A = new Vector3(), B = new Vector3(), C = new Vector3(), UP = new Vector3(0, 1, 0), QUARTER = new Quaternion().setFromAxisAngle(UP, Math.PI / 2);
