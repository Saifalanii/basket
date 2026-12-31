import {
  BackSide, CylinderGeometry, DynamicDrawUsage, FrontSide, Group, InstancedMesh, LatheGeometry, Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry,
  Quaternion, SphereGeometry, Vector2, Vector3,
} from 'three';
import { dice, glass, part, picture, type Toy } from './parts.ts';
import { ship, SHIP_LONG } from './ship.ts';
import { bodyOf, liquid, Slosh, surfaceOf } from './water.ts';

/** The bottle lies along x: its bottom at -1, a shoulder, and a neck up to the cork. */
const BODY = 0.56, NECK = 0.165, FLOOR = -1.02, SHOULDER = 0.52, THROAT = 0.96, CORK = 1.13, CURVE = 0.13;
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Inside radius at x; 0 beyond its ends. The shaders have the same (see RADIUS). */
export function radius(x: number): number {
  if (x < FLOOR || x > CORK) return 0;
  const body = BODY + (NECK - BODY) * smooth(SHOULDER, THROAT, x), e = FLOOR + CURVE - x;
  return e > 0 ? body - CURVE + Math.sqrt(Math.max(0, CURVE * CURVE - e * e)) : body;
}
const RADIUS = /* glsl */ `
float radius(float x) {
  if (x < ${FLOOR.toFixed(3)} || x > ${CORK.toFixed(3)}) return 0.0;
  float body = mix(${BODY.toFixed(3)}, ${NECK.toFixed(3)}, smoothstep(${SHOULDER.toFixed(3)}, ${THROAT.toFixed(3)}, x)), e = ${(FLOOR + CURVE).toFixed(3)} - x;
  return e > 0.0 ? body - ${CURVE.toFixed(3)} + sqrt(max(0.0, ${(CURVE * CURVE).toFixed(6)} - e * e)) : body;
}`;
const MIDDLE = 0.17;
/** How much of the bottle is water. */
export const FULL = 0.36;
const POINTS = 1800;
/** Where the ship rides, as long as there is water below it. */
const HOME = new Vector3(-0.21, 0, 0);
const DRAFT = 0.024;

const DROPS = 110;

/** A corked bottle, half a sea inside it, and a ship that rides on whatever the sea does. */
export class Bottle implements Toy {
  readonly group = new Group();
  readonly ship = new Group();
  readonly loaded = typeof document === 'undefined' ? Promise.resolve() : ship(this.ship).catch(() => { /* not there without a connection */ });
  private readonly water = new Slosh();
  /** Height of the surface above the bottle's middle, along `level`. */
  height = 0;
  /** How fast the surface swings (rad/s), for the sound of it. */
  get upset(): number { return this.water.upset; }
  get level(): Vector3 { return this.water.level; }
  get rough(): number { return this.water.rough; }
  private readonly points: Vector3[] = [];
  private readonly heights = new Float32Array(POINTS);
  private readonly heading = new Vector3(1, 0, 0);
  private readonly lean = new Vector3(0, 1, 0);
  private readonly uniforms = liquid();
  private readonly surface: Mesh;
  private readonly drops: InstancedMesh;
  private readonly flying = Array.from({ length: DROPS }, () => ({ p: new Vector3(), v: new Vector3(), life: 0, size: 1 }));
  private next = 0;
  private readonly random = dice(9);

  constructor() {
    while (this.points.length < POINTS) {
      const p = new Vector3(FLOOR + this.random() * (CORK - FLOOR), (this.random() * 2 - 1) * BODY, (this.random() * 2 - 1) * BODY);
      if (Math.hypot(p.y, p.z) < radius(p.x)) this.points.push(p);
    }
    const xs = Array.from({ length: 90 }, (_, i) => FLOOR + ((CORK - FLOOR) * i) / 89);
    const lathe = (r: number[][]) => new LatheGeometry(r.map(([a, b]) => new Vector2(a, b)), 72).rotateZ(-Math.PI / 2);
    const inner = lathe([[0, FLOOR + 0.004], ...xs.map((x) => [Math.max(0, radius(x) - 0.004), x]), [0, CORK]]);
    const wall = 0.034;
    const outer = lathe([[0, FLOOR - 0.03], [BODY - CURVE, FLOOR - wall], ...xs.filter((x) => x > FLOOR + 0.02).map((x) => [radius(x) + wall, x - (x < FLOOR + CURVE ? wall * (1 - (x - FLOOR) / CURVE) : 0)]),
      [NECK + wall, 1.15], [NECK + 0.062, 1.17], [NECK + 0.072, 1.2], [NECK + 0.072, 1.25], [NECK + 0.06, 1.275], [NECK + 0.01, 1.28], [NECK, 1.26]]);

    const far = new Mesh(inner, bodyOf(this.uniforms, BackSide)), near = new Mesh(inner, bodyOf(this.uniforms, FrontSide));
    this.surface = new Mesh(new PlaneGeometry(2.7, 2.7, 72, 72).rotateX(-Math.PI / 2), surfaceOf(this.uniforms, RADIUS, this.group.matrixWorld));
    this.surface.frustumCulled = false;

    this.drops = new InstancedMesh(new SphereGeometry(0.012, 10, 8), new MeshStandardMaterial({ color: '#8fdcec', roughness: 0.15, transparent: true, opacity: 0.85 }), DROPS);
    this.drops.instanceMatrix.setUsage(DynamicDrawUsage);
    this.drops.frustumCulled = false;

    const bark = picture(256, 256, (c) => {
      c.fillStyle = '#c99a62'; c.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 900; i++) { c.fillStyle = this.random() > 0.5 ? 'rgba(92,54,22,.35)' : 'rgba(255,226,180,.3)'; c.beginPath(); c.ellipse(this.random() * 256, this.random() * 256, 1 + this.random() * 5, 1 + this.random() * 2, this.random() * 3, 0, 7); c.fill(); }
    });
    const cork = part(new CylinderGeometry(NECK + 0.012, NECK - 0.004, 0.27, 40).rotateZ(-Math.PI / 2), new MeshStandardMaterial({ map: bark, roughness: 1 }), 1.27);
    const back = new Mesh(outer, glass('#bfeee0', BackSide, 0.5)), front = new Mesh(outer, glass('#d8fff2'));
    back.renderOrder = 1; far.renderOrder = 2; this.surface.renderOrder = 3; this.drops.renderOrder = 4; near.renderOrder = 5; front.renderOrder = 6;
    this.group.add(this.ship, cork, back, far, this.drops, near, front);
    this.group.rotation.set(0.1, 0.42, 0.05);
    this.settle();
  }

  /** The surface is not turned with the bottle, so it stands beside it. */
  get beside(): Mesh { return this.surface; }

  /** How high the water stands for this `up`: always the same amount of it. */
  private fill(up: Vector3): number {
    const { heights } = this;
    this.points.forEach((p, i) => { heights[i] = p.dot(up); });
    heights.sort();
    return heights[Math.floor(FULL * POINTS)];
  }

  /** Turned in the hand, it goes about the middle of its whole length, cork and all. */
  private centre(): void {
    this.group.position.set(-MIDDLE, 0, 0).applyQuaternion(this.group.quaternion);
    this.group.updateMatrixWorld();
  }

  private settle(): void {
    this.centre();
    TURN.copy(this.group.quaternion).invert();
    this.height = this.fill(UP.copy(this.level).applyQuaternion(TURN));
  }

  update(dt: number, down: Vector3, spin: Vector3, shake: number): void {
    this.water.step(dt, down, spin, shake);
    const { upset } = this;

    this.centre();
    TURN.copy(this.group.quaternion).invert();
    const up = UP.copy(this.level).applyQuaternion(TURN); // seen from the bottle
    this.height = this.fill(up);
    const u = this.uniforms;
    u.uUp.value.copy(up); u.uHigh.value = this.height; u.uTime.value = this.water.clock; u.uRough.value = this.rough;
    this.surface.position.copy(this.level).multiplyScalar(this.height).add(this.group.position);
    this.surface.quaternion.setFromUnitVectors(Y, this.level);

    this.sail(dt, up);
    this.splash(dt, up, upset, shake);
  }

  private sail(dt: number, up: Vector3): void {
    // The bow keeps to the length of the bottle, unless the bottle stands on end.
    const flat = A.set(1, 0, 0).addScaledVector(up, -up.x), room = flat.length();
    this.heading.addScaledVector(up, -this.heading.dot(up));
    if (this.heading.lengthSq() < 1e-4) this.heading.copy(room > 0.05 ? flat : B.set(0, 0, 1).addScaledVector(up, -up.z));
    this.heading.normalize();
    if (this.heading.dot(flat) < 0) flat.negate();
    if (room > 0.02) this.heading.lerp(flat.normalize(), (1 - Math.exp(-dt * 5)) * Math.min(1, room * 2)).addScaledVector(up, -this.heading.dot(up)).normalize();

    // Straight above or below the middle of the bottle, and never through the glass at either end.
    const at = P.copy(HOME).addScaledVector(up, this.height - HOME.dot(up));
    const reach = SHIP_LONG * 0.62 * Math.abs(this.heading.x) + 0.05;
    at.x = Math.max(FLOOR + reach, Math.min(SHOULDER + 0.12 - reach * 0.55, at.x));
    at.addScaledVector(up, this.height - at.dot(up));
    // It lies on the slope of the water under its bow, its stern and its sides.
    const beam = C.crossVectors(up, this.heading), L = SHIP_LONG * 0.34, W = 0.09;
    const fore = this.water.wave(A.copy(at).addScaledVector(this.heading, L)), aft = this.water.wave(A.copy(at).addScaledVector(this.heading, -L));
    const left = this.water.wave(A.copy(at).addScaledVector(beam, W)), right = this.water.wave(A.copy(at).addScaledVector(beam, -W));
    const ups = B.copy(up).addScaledVector(this.heading, -(fore - aft) / (2 * L)).addScaledVector(beam, -(left - right) / (2 * W) * 0.55).normalize();
    this.lean.lerp(ups, 1 - Math.exp(-dt * 9)).normalize();
    const x = A.copy(this.heading).addScaledVector(this.lean, -this.heading.dot(this.lean)).normalize();
    this.ship.position.copy(at).addScaledVector(up, (fore + aft + left + right) / 4 - DRAFT);
    this.ship.quaternion.setFromRotationMatrix(M.makeBasis(x, this.lean, C.crossVectors(x, this.lean)));
  }

  /** Water thrown up when the bottle is shaken. It hits the glass, runs down and falls back in. */
  private splash(dt: number, up: Vector3, upset: number, shake: number): void {
    const wild = Math.max(0, upset - 2.6) * 0.35 + Math.max(0, shake - 0.25) * 2.2;
    let make = wild * 70 * dt;
    if (this.random() < make % 1) make++;
    for (let i = 1; i <= Math.min(12, make); i++) {
      const from = this.points[Math.floor(this.random() * POINTS)];
      const d = this.flying[this.next++ % DROPS];
      d.p.copy(from).addScaledVector(up, this.height - from.dot(up) + 0.005);
      if (Math.hypot(d.p.y, d.p.z) > radius(d.p.x) - 0.02) continue;
      d.v.set(this.random() - 0.5, this.random() - 0.5, this.random() - 0.5).multiplyScalar(0.9).addScaledVector(up, 0.8 + this.random() * 1.5 * Math.min(1.3, 0.5 + wild));
      d.life = 2; d.size = 0.4 + this.random() * 0.9;
    }
    this.flying.forEach((d, i) => {
      if (d.life > 0) {
        d.life -= dt;
        d.v.addScaledVector(up, -5.5 * dt);
        d.p.addScaledVector(d.v, dt);
        const r = radius(d.p.x) - 0.014, out = Math.hypot(d.p.y, d.p.z);
        if (out > r) {
          const k = Math.max(0, r) / out, ny = d.p.y / out, nz = d.p.z / out, hit = d.v.y * ny + d.v.z * nz;
          d.p.y *= k; d.p.z *= k;
          if (hit > 0) { d.v.y -= hit * 1.25 * ny; d.v.z -= hit * 1.25 * nz; }
          d.v.multiplyScalar(Math.exp(-dt * 5));
        }
        d.p.x = Math.max(FLOOR + 0.02, Math.min(CORK - 0.02, d.p.x));
        if (d.p.dot(up) < this.height - 0.01) d.life = 0;
      }
      const s = d.life > 0 ? d.size * Math.min(1, d.life * 4) : 0;
      this.drops.setMatrixAt(i, M.makeScale(s, s, s).setPosition(d.p));
    });
    this.drops.instanceMatrix.needsUpdate = true;
  }
}
const Y = new Vector3(0, 1, 0), A = new Vector3(), B = new Vector3(), C = new Vector3(), P = new Vector3(), UP = new Vector3();
const TURN = new Quaternion(), M = new Matrix4();
