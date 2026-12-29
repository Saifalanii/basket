import {
  CapsuleGeometry, Color, CylinderGeometry, DynamicDrawUsage, ExtrudeGeometry, Group, InstancedMesh, Matrix4, Mesh,
  MeshPhysicalMaterial, MeshStandardMaterial, Path, Quaternion, Shape, SphereGeometry, TorusGeometry, Vector3,
} from 'three';
import type { HoopDesign } from '../game/progress.ts';
import { BOARD, CHAMBER_R, NECK, NET_COLS, RIM, RIM_R, RIM_TUBE } from '../physics/dimensions.ts';
import type { Net } from '../physics/net.ts';

const CORD_R = 0.0052;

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
  private readonly paint = new MeshPhysicalMaterial({ roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.25 });
  /** Board markings: the rim's colour, unless that would vanish on white. */
  private readonly print = new MeshStandardMaterial({ roughness: 0.4 });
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
    const { half, center } = BOARD;

    // Board: moulded white plate with a rounded, bevelled edge.
    const bevel = 0.008;
    const plate = new ExtrudeGeometry(roundedRect(new Shape(), half.x - bevel, half.y - bevel, 0.045), {
      depth: half.z * 2 - bevel * 2, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 12,
    });
    plate.translate(center.x, center.y, center.z - half.z + bevel);
    const white = new MeshPhysicalMaterial({ color: '#efece4', roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3 });
    const board = new Mesh(plate, white);

    const frame = (w: number, h: number, t: number, r: number, y: number) => {
      const shape = roundedRect(new Shape(), w, h, r);
      shape.holes.push(roundedRect(new Path(), w - t, h - t, Math.max(0.002, r - t)));
      const g = new ExtrudeGeometry(shape, { depth: 0.0022, bevelEnabled: false, curveSegments: 10 });
      g.translate(center.x, y, center.z + half.z);
      return new Mesh(g, this.print);
    };
    const border = frame(half.x - 0.016, half.y - 0.016, 0.015, 0.032, center.y);
    const target = frame(0.105, 0.078, 0.0135, 0.008, RIM.y + 0.13);

    // Mount: a stem from the board to a pad bonded to the inside of the shell.
    const steel = new MeshStandardMaterial({ color: '#c3c8c6', metalness: 1, roughness: 0.32 });
    const stemY = center.y - 0.02;
    const wallZ = -Math.sqrt(CHAMBER_R ** 2 - stemY ** 2);
    const stemLen = center.z - half.z - wallZ;
    const stem = new Mesh(new CylinderGeometry(0.034, 0.042, stemLen, 28), steel);
    stem.rotation.x = Math.PI / 2;
    stem.position.set(0, stemY, wallZ + stemLen / 2);
    const pad = new Mesh(new CylinderGeometry(0.1, 0.115, 0.022, 40), white);
    pad.position.set(0, stemY, wallZ + 0.014);
    pad.rotation.x = Math.PI / 2 - Math.asin(stemY);

    // Rim, neck and net loops flex together.
    const rim = new Mesh(new TorusGeometry(RIM_R, RIM_TUBE, 18, 96), this.paint);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(RIM.x, RIM.y, RIM.z);
    const neckLen = NECK.half.z * 2 + 0.018;
    const neckShape = roundedRect(new Shape(), NECK.half.x, NECK.half.y, 0.01);
    const neck = new Mesh(new ExtrudeGeometry(neckShape, { depth: neckLen, bevelEnabled: false }), this.paint);
    neck.position.set(NECK.center.x, NECK.center.y, NECK.center.z - NECK.half.z);
    const plateBack = new Mesh(
      new ExtrudeGeometry(roundedRect(new Shape(), 0.062, 0.04, 0.012), { depth: 0.01, bevelEnabled: false }), this.paint,
    );
    plateBack.position.set(0, RIM.y - 0.012, center.z + half.z);
    const hinge = new Vector3(0, RIM.y, center.z + half.z);
    this.pivot.position.copy(hinge);
    for (const part of [rim, neck, plateBack]) { part.position.sub(hinge); this.pivot.add(part); }

    const hook = new TorusGeometry(0.0125, 0.0036, 8, 14);
    for (let i = 0; i < NET_COLS; i++) {
      const a = (i / NET_COLS) * Math.PI * 2;
      const m = new Mesh(hook, this.paint);
      m.position.set(RIM.x + Math.cos(a) * (RIM_R - 0.005), RIM.y - RIM_TUBE - 0.004, RIM.z + Math.sin(a) * (RIM_R - 0.005)).sub(hinge);
      m.rotation.y = -a;
      this.pivot.add(m);
    }

    const cotton = new MeshStandardMaterial({ color: '#f6f1e4', roughness: 0.85 });
    const linkCount = net.links.length / 2;
    this.cords = new InstancedMesh(new CapsuleGeometry(CORD_R, 1, 2, 6), cotton, linkCount);
    this.knots = new InstancedMesh(new SphereGeometry(CORD_R * 1.75, 8, 6), cotton, net.pos.length / 3);
    for (const m of [this.cords, this.knots]) {
      m.instanceMatrix.setUsage(DynamicDrawUsage);
      m.frustumCulled = false;
      m.position.copy(hinge).negate();
      this.pivot.add(m);
    }

    this.group.add(board, border, target, stem, pad, this.pivot);
    this.group.traverse((o) => { if (o instanceof Mesh) o.castShadow = o.receiveShadow = true; });
    border.castShadow = target.castShadow = false;
  }

  setDesign(d: HoopDesign): void {
    this.base.set(d.colour);
    this.paint.color.copy(this.base);
    this.print.color.set(d.id === 'white' ? '#8fa39e' : d.colour);
    this.paint.metalness = d.metal;
    this.paint.roughness = d.metal ? 0.24 : 0.34;
  }

  hit(point: Vector3, speed: number): void {
    const k = Math.min(1, speed / 4);
    this.flex.pitchV += ((point.z - NECK.center.z) / 0.4) * k * 2.6;
    this.flex.rollV += ((point.x - RIM.x) / 0.21) * k * 2.2;
    this.glow = Math.max(this.glow, k * 0.35);
  }

  scored(perfect: boolean): void { this.glow = perfect ? 1 : 0.6; }

  update(dt: number): void {
    const f = this.flex;
    const steps = Math.max(1, Math.ceil(dt / 0.004));
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      f.pitchV += (-f.pitch * 1900 - f.pitchV * 13) * h; f.pitch += f.pitchV * h;
      f.rollV += (-f.roll * 1900 - f.rollV * 13) * h; f.roll += f.rollV * h;
    }
    this.pivot.rotation.set(f.pitch, 0, -f.roll);
    this.glow *= Math.exp(-dt * 3.4);
    this.paint.emissive.copy(this.base).multiplyScalar(this.glow * 0.9);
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

const A = new Vector3();
const B = new Vector3();
const D = new Vector3();
const S = new Vector3();
const Y = new Vector3(0, 1, 0);
const Q = new Quaternion();
const M = new Matrix4();
