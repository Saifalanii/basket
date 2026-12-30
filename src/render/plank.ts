import { BoxGeometry, type BufferAttribute, CanvasTexture, CylinderGeometry, Group, Mesh, MeshStandardMaterial, SRGBColorSpace } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { bend, CASE, PLANK, ROOM, sideAt } from '../physics/dimensions.ts';

const THICK = 0.05, SEGMENTS = 56;
/** It starts inside the wall it is fixed to. */
const START = -sideAt(PLANK.mid) + 0.005, LONG = PLANK.tip - START;
const ROUND = 0.14;
/** Let go, the board swings (rad/s) and comes to rest (1/s). */
const SWING = 31, CALM = 6.5;

/** The gritty top, with a stripe down each side and bands at the tip. */
function grit(): CanvasTexture {
  const c = document.createElement('canvas'), w = (c.width = 1024), h = (c.height = 580), x = c.getContext('2d')!;
  x.fillStyle = '#e9f3f6'; x.fillRect(0, 0, w, h);
  x.fillStyle = '#8fd0e2'; x.fillRect(0, 46, w, h - 92);
  x.fillStyle = '#ffffff';
  for (const at of [0.8, 0.86, 0.92]) x.fillRect(w * at, 46, w * 0.022, h - 92);
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 26000; i++) {
    x.fillStyle = rnd() < 0.5 ? `rgba(20,70,95,${rnd() * 0.2})` : `rgba(255,255,255,${rnd() * 0.3})`;
    const s = 1 + rnd() * 1.6;
    x.fillRect(rnd() * w, 46 + rnd() * (h - 92), s, s);
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** A diving board: fixed to the left wall, resting on a roller, and bending under the ball. */
export class PlankView {
  readonly group = new Group();
  private readonly edge = new MeshStandardMaterial({ roughness: 0.5 });
  private readonly board: Mesh<BoxGeometry, MeshStandardMaterial[]>;
  private readonly rest: Float32Array;
  /** How far it is bent under the ball, how fast that changes, and where the ball is. */
  private dent = 0;
  private speed = 0;
  private at = 0;
  private flat = true;
  /** How far it has gone down into the water. */
  private under = 0;

  constructor() {
    const g = new BoxGeometry(LONG, THICK, 2 * PLANK.z, SEGMENTS, 1, 2).translate(START + LONG / 2, -THICK / 2, 0);
    const p = g.attributes.position as BufferAttribute;
    for (let i = 0; i < p.count; i++) { // round corners at the tip
      const in_ = p.getX(i) - (PLANK.tip - ROUND);
      if (in_ > 0) p.setZ(i, p.getZ(i) * (PLANK.z - ROUND + Math.sqrt(Math.max(0, ROUND ** 2 - in_ ** 2))) / PLANK.z);
    }
    // Three parts to draw rather than six: all but the top look the same.
    g.clearGroups();
    const [ends, top_] = [24, SEGMENTS * 2 * 6];
    g.addGroup(0, ends, 0); g.addGroup(ends, top_, 1); g.addGroup(ends + top_, g.index!.count - ends - top_, 0);
    this.rest = new Float32Array(p.array);
    const top = new MeshStandardMaterial({ map: grit(), roughness: 0.9 });
    this.board = new Mesh(g, [this.edge, top]);

    const steel = new MeshStandardMaterial({ color: '#d5dae3', roughness: 0.3, metalness: 0.75, envMapIntensity: 2.4 });
    const down = PLANK.stand + CASE.deep, under = -THICK - 0.045;
    const stand = new Mesh(mergeGeometries([
      new CylinderGeometry(0.045, 0.045, 2 * PLANK.z + 0.1, 20).rotateX(Math.PI / 2).translate(PLANK.root, under, 0), // the roller
      ...[-1, 1].map((s) => new CylinderGeometry(0.03, 0.03, down, 14).translate(PLANK.root, under - down / 2, s * (PLANK.z - 0.02))), // on two legs
      ...[0.018, -THICK - 0.018].map((y) => new BoxGeometry(0.13, 0.036, 2 * PLANK.z + 0.06).translate(START + 0.065, y, 0)), // clamped to the wall between two plates
    ]), steel);
    this.group.add(this.board, stand);
    for (const m of this.group.children) m.castShadow = m.receiveShadow = true;
    this.group.position.z = PLANK.mid;
    this.group.visible = false;
  }

  setColour(c: string): void { this.edge.color.set(c); }

  /** How far down it is bent here. */
  dip(x: number): number { return this.dent * bend(x, this.at); }

  /** `sunk` is how far the ball bends the board now. Drowned, the whole thing goes under. */
  update(x: number, sunk: number, dt: number, drowned: boolean): void {
    if (!this.group.visible) return;
    this.under = drowned ? Math.min(1, this.under + dt * 0.45) : 0;
    this.group.position.y = ROOM.floor + PLANK.stand - this.under;
    if (sunk > 0) {
      this.speed = dt > 0 ? Math.max(-4, Math.min(4, (sunk - this.dent) / dt)) : 0;
      this.dent = sunk;
      this.at = x;
    } else {
      const steps = Math.max(1, Math.ceil(dt / 0.004)), h = dt / steps;
      for (let i = 0; i < steps; i++) { this.speed -= (this.dent * SWING ** 2 + this.speed * 2 * CALM) * h; this.dent += this.speed * h; }
    }
    const still = Math.abs(this.dent) < 0.0008 && Math.abs(this.speed) < 0.02;
    if (still && this.flat) return;
    this.flat = still;
    const { geometry } = this.board, p = geometry.attributes.position, { rest } = this;
    for (let i = 0; i < p.count; i++) p.setY(i, rest[3 * i + 1] - (still ? 0 : this.dent * bend(rest[3 * i], this.at)));
    p.needsUpdate = true;
    geometry.computeVertexNormals();
  }
}
