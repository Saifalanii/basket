import {
  BoxGeometry, CanvasTexture, Color, CylinderGeometry, DynamicDrawUsage, ExtrudeGeometry, Group, InstancedMesh, Matrix4, Mesh,
  MeshStandardMaterial, Path, Quaternion, RepeatWrapping, Shape, SphereGeometry, SRGBColorSpace, TorusGeometry, Vector2, Vector3,
} from 'three';
import type { HoopDesign } from '../game/progress.ts';
import { BOARD, BOARD_OUTLINE, GRAVITY, NECK, RIM, RIM_R, RIM_TUBE, ROOM } from '../physics/dimensions.ts';
import type { Board } from './themes.ts';
import type { Net } from '../physics/net.ts';

const CORD_R = 0.0155;

/** Three strands of cotton twisted together: rounded, with dark creases between them and fine fibres along them. */
function rope(): { map: CanvasTexture; bumpMap: CanvasTexture } {
  const n = 128;
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const paint = (colour: (height: number, grain: number) => [number, number, number], srgb: boolean) => {
    const c = document.createElement('canvas');
    c.width = c.height = n;
    const x = c.getContext('2d')!;
    const im = x.createImageData(n, n);
    const fibre = Array.from({ length: n }, rnd);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const across = ((i + j) % (n / STRANDS)) / (n / STRANDS); // 0 to 1 over one strand
      const [r, g, b] = colour(Math.sqrt(Math.max(0, 1 - (2 * across - 1) ** 2)), fibre[(i + j + Math.floor(rnd() * 2)) % n]);
      im.data.set([r, g, b, 255], (j * n + i) * 4);
    }
    x.putImageData(im, 0, 0);
    const t = new CanvasTexture(c);
    t.wrapS = t.wrapT = RepeatWrapping;
    t.repeat.set(1, TWISTS);
    t.anisotropy = 8;
    if (srgb) t.colorSpace = SRGBColorSpace;
    return t;
  };
  return {
    map: paint((h, f) => { const v = 0.7 + 0.3 * h ** 0.6 - 0.05 * f; return [255 * v, 253 * v, 249 * v]; }, true),
    bumpMap: paint((h, f) => { const v = 225 * h + 30 * f; return [v, v, v]; }, false),
  };
}

/** The face of a sheet of plywood: long, wavering grain with a few darker streaks and knots. */
function plywood(): CanvasTexture {
  const w = 512, h = 512;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d')!;
  let seed = 23;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  x.fillStyle = '#d9ab70';
  x.fillRect(0, 0, w, h);
  const knots = [[130, 150], [390, 330], [250, 440]];
  for (let i = 0; i < 230; i++) {
    const y0 = rnd() * h, phase = rnd() * 6, dark = rnd();
    x.strokeStyle = dark < 0.2 ? `rgba(120,70,28,${0.18 + rnd() * 0.2})` : dark < 0.6 ? `rgba(168,112,58,${0.2 + rnd() * 0.2})` : `rgba(246,214,160,${0.15 + rnd() * 0.25})`;
    x.lineWidth = 0.6 + rnd() * 2.6;
    x.beginPath();
    for (let px = 0; px <= w; px += 8) {
      let y = y0 + 7 * Math.sin(px / 95 + y0 / 60) + 1.5 * Math.sin(px / 23 + phase);
      for (const [kx, ky] of knots) { const d = y - ky; y += Math.sign(d || 1) * 15 * Math.exp(-(((px - kx) / 38) ** 2) - (d / 26) ** 2); }
      x.lineTo(px, y);
    }
    x.stroke();
  }
  for (const [kx, ky] of knots) {
    for (let r = 11; r > 0; r -= 2.5) { x.fillStyle = r > 8 ? '#a8713d' : r > 4 ? '#8a5529' : '#5f3717'; x.beginPath(); x.ellipse(kx, ky, r * 1.3, r, 0.2, 0, 7); x.fill(); }
  }
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(1 / 1.6, 1 / 1.6); // the board's own coordinates are lengths, not shares
  t.offset.set(0.5, 0.2);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
/** Strands seen round the rope, and full turns of the twist along one link of the net. */
const STRANDS = 3;
const TWISTS = 1.6;

function roundedRect<T extends Path>(path: T, w: number, h: number, r: number): T {
  path.moveTo(-w + r, -h);
  path.lineTo(w - r, -h).quadraticCurveTo(w, -h, w, -h + r);
  path.lineTo(w, h - r).quadraticCurveTo(w, h, w - r, h);
  path.lineTo(-w + r, h).quadraticCurveTo(-w, h, -w, h - r);
  path.lineTo(-w, -h + r).quadraticCurveTo(-w, -h, -w + r, -h);
  return path;
}

/** It hangs on for a moment (s) after the glass has gone, and hops for this long where it lands. */
const HOLD = 0.16, HOP = 0.24;

export class HoopView {
  readonly group = new Group();
  private readonly paint = new MeshStandardMaterial({ roughness: 0.9 });
  private readonly boardPaint = new MeshStandardMaterial({ roughness: 0.95 });
  private readonly framePaint = new MeshStandardMaterial({ roughness: 0.95 });
  private readonly blockPaint = new MeshStandardMaterial({ color: '#5a17c4', roughness: 1 });
  private readonly board: Mesh;
  private readonly block: Mesh;
  /** The metal edge that holds a glass board. */
  private readonly edge: Mesh;
  private readonly grain = plywood();
  private readonly ring = new Mesh<TorusGeometry>(undefined, this.paint);
  private readonly cords: InstancedMesh;
  private readonly knots: InstancedMesh;
  private readonly net: Net;
  private readonly pivot = new Group();

  /** 0–1 warmth of the rim after a score or hit. */
  private glow = 0;
  private readonly base = new Color();

  constructor(net: Net) {
    this.net = net;
    const face = BOARD.z + BOARD.halfDepth;
    const slab = (shape: Shape, depth: number, bevel: number) => new ExtrudeGeometry(shape, {
      depth: depth - bevel * 2, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 6, curveSegments: 16,
    }).translate(0, 0, bevel);

    const bevel = 0.024;
    const middle = 0.45;
    const inset = 1 - bevel / 0.6;
    const outline = new Shape(BOARD_OUTLINE.map(([x, y]) => new Vector2(x * inset, middle + (y - middle) * inset)));
    const board = new Mesh(slab(outline, BOARD.halfDepth * 2, bevel), this.boardPaint);
    this.board = board;
    board.position.set(BOARD.x, 0, BOARD.z - BOARD.halfDepth);

    const band = new Shape(outline.getPoints());
    band.holes.push(new Path(BOARD_OUTLINE.map(([x, y]) => new Vector2(x * 0.925, middle + (y - middle) * 0.925))));
    this.edge = new Mesh(slab(band, BOARD.halfDepth * 2 + 0.012, 0.012), new MeshStandardMaterial({ color: '#f4f4f6', roughness: 0.5 }));
    this.edge.position.copy(board.position);

    // A thin square-cornered frame, half the board's width, standing just behind the rim.
    const frame = roundedRect(new Shape(), 0.37, 0.3, 0.02);
    frame.holes.push(roundedRect(new Path(), 0.333, 0.263, 0.006));
    const target = new Mesh(slab(frame, 0.01, 0.003), this.framePaint);
    target.position.set(BOARD.x, RIM.y + 0.3, face);

    const plate = new Mesh(slab(roundedRect(new Shape(), 0.13, 0.12, 0.03), 0.03, 0.008), this.paint);
    plate.position.set(BOARD.x, RIM.y - 0.07, face);

    // Narrower at the back, so that no side of it is ever seen edge-on: that would draw a hairline through the board.
    const wood = new BoxGeometry(0.3, 0.3, 0.2), corner = wood.attributes.position;
    for (let i = 0; i < corner.count; i++) if (corner.getZ(i) < 0) corner.setXY(i, corner.getX(i) * 0.7, corner.getY(i) * 0.7);
    wood.computeVertexNormals();
    const block = new Mesh(wood, this.blockPaint);
    this.block = block;
    block.position.set(BOARD.x, middle, BOARD.z - BOARD.halfDepth - 0.09);

    // Rim, neck and net flex together.
    const rim = this.ring;
    rim.rotation.x = Math.PI / 2;
    const neck = new Mesh(slab(roundedRect(new Shape(), NECK.half.x - 0.01, NECK.half.y - 0.01, 0.028), NECK.half.z * 2 + 0.04, 0.01), this.paint);
    neck.position.set(NECK.center.x, NECK.center.y, NECK.center.z - NECK.half.z);
    const hinge = new Vector3(0, RIM.y, face);
    this.pivot.position.copy(hinge);
    neck.position.sub(hinge);
    this.pivot.add(rim, neck);
    this.fit();

    const cotton = new MeshStandardMaterial({ ...rope(), bumpScale: 1.2, roughness: 1 });
    const linkCount = net.links.length / 2;
    this.cords = new InstancedMesh(new CylinderGeometry(CORD_R, CORD_R, 1, 12, 1, true), cotton, linkCount);
    this.knots = new InstancedMesh(new SphereGeometry(CORD_R * 1.3, 14, 10), cotton, net.pos.length / 3);
    for (const m of [this.cords, this.knots]) {
      m.instanceMatrix.setUsage(DynamicDrawUsage);
      m.frustumCulled = false;
      m.position.copy(hinge).negate();
      this.pivot.add(m);
    }

    this.group.add(block, board, this.edge, target, plate, this.pivot);
    this.group.traverse((o) => { if (o instanceof Mesh) o.castShadow = o.receiveShadow = true; });
    target.castShadow = false;
  }

  /** Something that hangs on the ring, and moves and bends with it. */
  hang(thing: Mesh): void { thing.position.set(0, RIM.y, RIM.z).sub(this.pivot.position); this.pivot.add(thing); }

  /** Draw the ring at its present size. */
  fit(): void {
    this.ring.geometry.dispose();
    this.ring.geometry = new TorusGeometry(RIM_R, RIM_TUBE, 22, 72);
    this.ring.position.set(0, RIM.y, RIM.z).sub(this.pivot.position);
  }

  setBoard(b: Board): void {
    const { boardPaint: p } = this;
    const glass = b.finish === 'glass', wood = b.finish === 'wood';
    p.color.set(wood ? '#ffffff' : b.colour);
    p.map = wood ? this.grain : null;
    p.roughness = glass ? 0.08 : wood ? 0.7 : 0.95;
    p.transparent = glass;
    p.opacity = glass ? 0.22 : 1;
    p.depthWrite = !glass;
    p.needsUpdate = true;
    this.framePaint.color.set(b.frame);
    this.edge.visible = glass;
    this.board.castShadow = !glass;
    this.block.visible = !glass;
  }

  setDesign(d: HoopDesign): void {
    this.base.set(d.colour);
    this.paint.color.copy(this.base);
    this.paint.metalness = d.metal;
    this.paint.roughness = d.metal ? 0.42 : 0.9;
  }

  hit(speed: number): void { this.glow = Math.max(this.glow, Math.min(1, speed / 8) * 0.35); }

  scored(perfect: boolean): void { this.glow = perfect ? 1 : 0.6; }

  /** `lined` is 0-1: the ball is straight above the hoop. `rim` is how the hoop is bent. */
  /** Torn off the wall for this many seconds: it drops onto its lower edge, hops, and falls on its back. Null puts it up again. */
  fall(t: number | null): void {
    const low = BOARD_OUTLINE[0][1], { position, rotation } = this.group;
    if (t === null) { position.y = position.z = 0; rotation.set(0, 0, 0); return; }
    const land = this.lands, high = low - ROOM.floor, since = t - land;
    const up = since < 0 ? high - (GRAVITY / 2) * Math.max(0, t - HOLD) ** 2 : since < HOP ? 0.16 * 4 * (since / HOP) * (1 - since / HOP) : 0;
    const tip = Math.max(0, Math.min(1, (since + 0.1) / 0.75)), a = -1.5 * tip ** 2.2, lean = 0.16 * Math.min(1, Math.max(0, t - HOLD) / (land - HOLD));
    // About the middle of its lower edge.
    A.set(0, low, BOARD.z).applyEuler(rotation.set(a, 0, lean));
    position.set(RIM.x - A.x, ROOM.floor + up + 0.05 - A.y, BOARD.z - A.z);
  }
  /** When it hits the court. */
  get lands(): number { return HOLD + Math.sqrt((2 * (BOARD_OUTLINE[0][1] - ROOM.floor)) / GRAVITY); }

  update(dt: number, lined: number, rim: { pitch: number; roll: number }): void {
    if (this.group.position.y === 0) this.group.position.x = RIM.x; // the net, too, is measured from there
    this.pivot.rotation.set(rim.pitch, 0, -rim.roll);
    this.glow *= Math.exp(-dt * 3.4);
    this.paint.emissive.copy(this.base).multiplyScalar(this.glow * 0.7);
    this.paint.color.copy(this.base).lerp(LIT, lined);
    this.paint.emissive.lerp(LIT, lined * 0.55);
    this.drawNet();
  }

  private drawNet(): void {
    const { pos, links } = this.net;
    for (let l = 0; l < links.length / 2; l++) {
      A.fromArray(pos, links[l * 2] * 3);
      B.fromArray(pos, links[l * 2 + 1] * 3);
      D.subVectors(B, A);
      const len = D.length();
      Q.setFromUnitVectors(Y, D.divideScalar(len || 1));
      M.compose(A.add(B).multiplyScalar(0.5), Q, S.set(1, len, 1));
      this.cords.setMatrixAt(l, M);
    }
    for (let i = 0; i < pos.length / 3; i++) this.knots.setMatrixAt(i, M.makeTranslation(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]));
    this.cords.instanceMatrix.needsUpdate = true;
    this.knots.instanceMatrix.needsUpdate = true;
  }
}

const LIT = new Color('#ffe600');
const A = new Vector3();
const B = new Vector3();
const D = new Vector3();
const S = new Vector3();
const Y = new Vector3(0, 1, 0);
const Q = new Quaternion();
const M = new Matrix4();
