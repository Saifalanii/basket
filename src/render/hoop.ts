import {
  BoxGeometry, Color, CylinderGeometry, DynamicDrawUsage, ExtrudeGeometry, Group, InstancedMesh, Matrix4, Mesh,
  MeshStandardMaterial, Path, Quaternion, Shape, SphereGeometry, TorusGeometry, Vector2, Vector3,
} from 'three';
import type { HoopDesign } from '../game/progress.ts';
import { BOARD, BOARD_OUTLINE, NECK, RIM, RIM_R, RIM_TUBE } from '../physics/dimensions.ts';
import type { Net } from '../physics/net.ts';

const CORD_R = 0.017;

function roundedRect<T extends Path>(path: T, w: number, h: number, r: number): T {
  path.moveTo(-w + r, -h);
  path.lineTo(w - r, -h).quadraticCurveTo(w, -h, w, -h + r);
  path.lineTo(w, h - r).quadraticCurveTo(w, h, w - r, h);
  path.lineTo(-w + r, h).quadraticCurveTo(-w, h, -w, h - r);
  path.lineTo(-w, -h + r).quadraticCurveTo(-w, -h, -w + r, -h);
  return path;
}

export class HoopView {
  readonly group = new Group();
  private readonly paint = new MeshStandardMaterial({ roughness: 0.9 });
  private readonly cords: InstancedMesh;
  private readonly knots: InstancedMesh;
  private readonly net: Net;
  private readonly pivot = new Group();

  // Rim flex: damped springs in pitch and roll about the neck.
  private flex = { pitch: 0, pitchV: 0, roll: 0, rollV: 0 };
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
    const board = new Mesh(slab(outline, BOARD.halfDepth * 2, bevel), new MeshStandardMaterial({ color: '#fffaf5', roughness: 0.95 }));
    board.position.set(BOARD.x, 0, BOARD.z - BOARD.halfDepth);

    // A thin square-cornered frame, half the board's width, standing just behind the rim.
    const frame = roundedRect(new Shape(), 0.37, 0.3, 0.02);
    frame.holes.push(roundedRect(new Path(), 0.333, 0.263, 0.006));
    const target = new Mesh(slab(frame, 0.01, 0.003), new MeshStandardMaterial({ color: '#ff2f92', roughness: 0.95 }));
    target.position.set(BOARD.x, RIM.y + 0.3, face);

    const plate = new Mesh(slab(roundedRect(new Shape(), 0.13, 0.12, 0.03), 0.03, 0.008), this.paint);
    plate.position.set(BOARD.x, RIM.y - 0.07, face);

    const block = new Mesh(new BoxGeometry(0.3, 0.3, 0.2), new MeshStandardMaterial({ color: '#5a17c4', roughness: 1 }));
    block.position.set(BOARD.x, middle, BOARD.z - BOARD.halfDepth - 0.09);

    // Rim, neck and net flex together.
    const rim = new Mesh(new TorusGeometry(RIM_R, RIM_TUBE, 22, 72), this.paint);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(RIM.x, RIM.y, RIM.z);
    const neck = new Mesh(slab(roundedRect(new Shape(), NECK.half.x - 0.01, NECK.half.y - 0.01, 0.028), NECK.half.z * 2 + 0.04, 0.01), this.paint);
    neck.position.set(NECK.center.x, NECK.center.y, NECK.center.z - NECK.half.z);
    const hinge = new Vector3(0, RIM.y, face);
    this.pivot.position.copy(hinge);
    for (const part of [rim, neck]) { part.position.sub(hinge); this.pivot.add(part); }

    const cotton = new MeshStandardMaterial({ color: '#ffffff', roughness: 1 });
    const linkCount = net.links.length / 2;
    this.cords = new InstancedMesh(new CylinderGeometry(CORD_R, CORD_R, 1, 8, 1, true), cotton, linkCount);
    this.knots = new InstancedMesh(new SphereGeometry(CORD_R * 1.12, 10, 8), cotton, net.pos.length / 3);
    for (const m of [this.cords, this.knots]) {
      m.instanceMatrix.setUsage(DynamicDrawUsage);
      m.frustumCulled = false;
      m.position.copy(hinge).negate();
      this.pivot.add(m);
    }

    this.group.add(block, board, target, plate, this.pivot);
    this.group.traverse((o) => { if (o instanceof Mesh) o.castShadow = o.receiveShadow = true; });
    target.castShadow = false;
  }

  setDesign(d: HoopDesign): void {
    this.base.set(d.colour);
    this.paint.color.copy(this.base);
    this.paint.metalness = d.metal;
    this.paint.roughness = d.metal ? 0.42 : 0.9;
  }

  hit(point: Vector3, speed: number): void {
    const k = Math.min(1, speed / 8);
    this.flex.pitchV += ((point.z - NECK.center.z) / 0.8) * k * 2.6;
    this.flex.rollV += ((point.x - RIM.x) / RIM_R) * k * 2.2;
    this.glow = Math.max(this.glow, k * 0.35);
  }

  scored(perfect: boolean): void { this.glow = perfect ? 1 : 0.6; }

  /** `lined` is 0-1: the ball is straight above the hoop. */
  update(dt: number, lined: number): void {
    const f = this.flex;
    const steps = Math.max(1, Math.ceil(dt / 0.004));
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      f.pitchV += (-f.pitch * 1900 - f.pitchV * 13) * h; f.pitch += f.pitchV * h;
      f.rollV += (-f.roll * 1900 - f.rollV * 13) * h; f.roll += f.rollV * h;
    }
    this.pivot.rotation.set(f.pitch, 0, -f.roll);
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
