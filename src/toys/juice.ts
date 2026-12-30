import {
  BackSide, CatmullRomCurve3, Color, CylinderGeometry, DynamicDrawUsage, FrontSide, Group, InstancedMesh, LatheGeometry, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry,
  Quaternion, SphereGeometry, TorusGeometry, TubeGeometry, Vector2, Vector3,
} from 'three';
import type { Flavour } from './list.ts';
import { dice, fuse, glass, matte, part, picture, type Toy } from './parts.ts';
import { bodyOf, liquid, Slosh, surfaceOf } from './water.ts';

/** It stands along x: a round body, a shoulder, and a short neck with a lid and a straw. */
const BODY = 0.47, NECK = 0.23, FLOOR = -0.98, SHOULDER = 0.42, THROAT = 0.74, TOP = 0.92, CURVE = 0.14;
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function radius(x: number): number {
  if (x < FLOOR || x > TOP) return 0;
  const body = BODY + (NECK - BODY) * smooth(SHOULDER, THROAT, x), e = FLOOR + CURVE - x;
  return e > 0 ? body - CURVE + Math.sqrt(Math.max(0, CURVE * CURVE - e * e)) : body;
}
const RADIUS = /* glsl */ `
float radius(float x) {
  if (x < ${FLOOR.toFixed(3)} || x > ${TOP.toFixed(3)}) return 0.0;
  float body = mix(${BODY.toFixed(3)}, ${NECK.toFixed(3)}, smoothstep(${SHOULDER.toFixed(3)}, ${THROAT.toFixed(3)}, x)), e = ${(FLOOR + CURVE).toFixed(3)} - x;
  return e > 0.0 ? body - ${CURVE.toFixed(3)} + sqrt(max(0.0, ${(CURVE * CURVE).toFixed(6)} - e * e)) : body;
}`;
const WALL = 0.034;
const POINTS = 1800;
/** The share of the bottle that is taken at the 100 mark. */
const BRIM = 0.86;
const MIDDLE = 0.12;
const DROPS = 70, BUBBLES = 70;
/** Seconds to pour a bottle that is nearly empty, and what a full one takes on top. */
const POUR = [0.8, 5];
export const pouring = (part: number): number => POUR[0] + POUR[1] * part;

/** A bottle of juice that is as full as the player is far on the way to the next rank. */
export class Juice implements Toy {
  readonly group = new Group();
  readonly up = new Vector3(1, 0, 0);
  private readonly water = new Slosh();
  private readonly uniforms = liquid();
  private readonly points: Vector3[] = [];
  private readonly heights = new Float32Array(POINTS);
  private readonly surface: Mesh;
  /** The share that is in it now, and how much there will be. */
  amount = 0;
  private goal = 0;
  private wait = 0;
  private height = 0;
  private readonly stream: Mesh<CylinderGeometry, MeshBasicMaterial>;
  private readonly slice = new Group();
  private readonly flesh = new MeshStandardMaterial({ roughness: 0.6 });
  private readonly rind = new MeshStandardMaterial({ roughness: 0.7 });
  private readonly lid = new MeshStandardMaterial({ roughness: 0.55 });
  private readonly drops: InstancedMesh;
  private readonly flying = Array.from({ length: DROPS }, () => ({ p: new Vector3(), v: new Vector3(), life: 0, size: 1 }));
  private next = 0;
  private readonly bubbles: InstancedMesh;
  private readonly rising = Array.from({ length: BUBBLES }, () => ({ p: new Vector3(), size: 0, speed: 0 }));
  private stir = 0;
  private readonly random = dice(21);

  constructor() {
    while (this.points.length < POINTS) {
      const p = new Vector3(FLOOR + this.random() * (TOP - FLOOR), (this.random() * 2 - 1) * BODY, (this.random() * 2 - 1) * BODY);
      if (Math.hypot(p.y, p.z) < radius(p.x)) this.points.push(p);
    }
    const xs = Array.from({ length: 90 }, (_, i) => FLOOR + ((TOP - FLOOR) * i) / 89);
    const lathe = (r: number[][]) => new LatheGeometry(r.map(([a, b]) => new Vector2(a, b)), 72).rotateZ(-Math.PI / 2);
    const inner = lathe([[0, FLOOR + 0.004], ...xs.map((x) => [Math.max(0, radius(x) - 0.004), x]), [0, TOP]]);
    const outer = lathe([[0, FLOOR - 0.03], [BODY - CURVE, FLOOR - WALL], ...xs.filter((x) => x > FLOOR + 0.02).map((x) => [radius(x) + WALL, x - (x < FLOOR + CURVE ? WALL * (1 - (x - FLOOR) / CURVE) : 0)])]);
    const far = new Mesh(inner, bodyOf(this.uniforms, BackSide)), near = new Mesh(inner, bodyOf(this.uniforms, FrontSide));
    this.surface = new Mesh(new PlaneGeometry(2.4, 2.4, 64, 64).rotateX(-Math.PI / 2), surfaceOf(this.uniforms, RADIUS, this.group.matrixWorld));
    this.surface.frustumCulled = false;

    // A ridged screw lid, and a striped straw through it.
    const still = new Group(), white = matte('#fffaf5', 0.6);
    const cap = part(new CylinderGeometry(NECK + 0.075, NECK + 0.075, 0.17, 60).rotateZ(-Math.PI / 2), this.lid, TOP + 0.02);
    still.add(cap, part(new CylinderGeometry(NECK + 0.06, NECK + 0.072, 0.02, 60).rotateZ(-Math.PI / 2), this.lid, TOP + 0.114));
    for (let i = 0; i < 30; i++) { const a = (i / 30) * 2 * Math.PI; still.add(part(new CylinderGeometry(0.009, 0.009, 0.15, 6).rotateZ(-Math.PI / 2), this.lid, TOP + 0.02, Math.cos(a) * (NECK + 0.077), Math.sin(a) * (NECK + 0.077))); }
    const stripes = picture(64, 1024, (c) => {
      c.fillStyle = '#fffaf5'; c.fillRect(0, 0, 64, 1024);
      c.fillStyle = '#ff2f8b';
      for (let y = -64; y < 1024; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(64, y + 64); c.lineTo(64, y + 96); c.lineTo(0, y + 32); c.fill(); }
    });
    stripes.rotation = Math.PI / 2; stripes.center.set(0.5, 0.5);
    const bend = new CatmullRomCurve3([new Vector3(FLOOR + 0.05, 0.13, 0), new Vector3(0.2, 0.05, 0), new Vector3(1.1, -0.01, 0), new Vector3(1.3, -0.03, 0), new Vector3(1.42, -0.12, 0.03), new Vector3(1.47, -0.3, 0.09)]);
    still.add(part(new TubeGeometry(bend, 90, 0.036, 18), new MeshStandardMaterial({ map: stripes, roughness: 0.55 })), part(new TorusGeometry(0.038, 0.012, 10, 24).rotateY(Math.PI / 2), white, TOP + 0.126, -0.005));

    // The scale printed on the glass, by volume: the marks are further apart where it is narrow.
    const mark = (part: number) => { // how high a share stands in the upright bottle
      const n = Math.floor(part * BRIM * POINTS);
      return n <= 0 ? FLOOR : sorted[Math.min(POINTS - 1, n)];
    };
    const sorted = this.points.map((p) => p.x).sort((a, b) => a - b);
    const low = -0.86, high = SHOULDER + 0.03;
    const print = picture(512, 1024, (c) => {
      c.strokeStyle = c.fillStyle = '#ffffff'; c.lineCap = 'round'; c.textBaseline = 'middle';
      c.font = '900 74px "Sofia Sans Extra Condensed Variable", sans-serif';
      for (let i = 1; i <= 20; i++) {
        const y = 1024 * (1 - (mark(i / 20) - low) / (high - low)), big = i % 5 === 0;
        c.lineWidth = big ? 11 : 6;
        c.beginPath(); c.moveTo(330, y); c.lineTo(big ? 430 : i % 2 ? 372 : 398, y); c.stroke();
        if (big) { c.textAlign = 'right'; c.fillText(String(i * 5), 308, y + 3); }
      }
    });
    const scale = new Mesh(new CylinderGeometry(BODY + WALL + 0.005, BODY + WALL + 0.005, high - low, 40, 1, true, -0.2, 1.1).rotateZ(-Math.PI / 2), new MeshBasicMaterial({ map: print, transparent: true, depthWrite: false, opacity: 0.94 }));
    scale.position.x = (low + high) / 2;

    const disc = (r: number, d: number, m: MeshStandardMaterial) => part(new CylinderGeometry(r, r, d, 48), m);
    this.slice.add(disc(0.2, 0.05, this.rind), disc(0.186, 0.054, white), disc(0.172, 0.058, this.flesh));

    this.stream = new Mesh(new CylinderGeometry(0.03, 0.022, 1, 14).rotateZ(-Math.PI / 2), new MeshBasicMaterial({ transparent: true, opacity: 0.9 }));
    this.drops = new InstancedMesh(new SphereGeometry(0.013, 10, 8), new MeshStandardMaterial({ roughness: 0.2, transparent: true, opacity: 0.9 }), DROPS);
    this.bubbles = new InstancedMesh(new SphereGeometry(0.011, 10, 8), new MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.5, depthWrite: false }), BUBBLES);
    for (const m of [this.drops, this.bubbles]) { m.instanceMatrix.setUsage(DynamicDrawUsage); m.frustumCulled = false; }

    const back = new Mesh(outer, glass('#e8f4ff', BackSide, 0.5)), front = new Mesh(outer, glass('#f2f8ff'));
    back.renderOrder = 1; far.renderOrder = 2; this.surface.renderOrder = 3; this.drops.renderOrder = this.stream.renderOrder = 4; near.renderOrder = 5; this.bubbles.renderOrder = 6; front.renderOrder = 7; scale.renderOrder = 8;
    this.group.add(fuse(still), this.slice, back, far, this.stream, this.drops, near, this.bubbles, front, scale);
    for (const b of this.rising) this.bubble(b, true);
  }

  /** The surface is not turned with the bottle, so it stands beside it. */
  get beside(): Mesh { return this.surface; }

  /** Pours a flavour until `part` of the scale is full, or has it standing there already. */
  serve(part: number, flavour: Flavour, now = false): void {
    this.goal = Math.max(0.015, part) * BRIM;
    this.amount = now ? this.goal : 0;
    this.wait = now ? 0 : 0.35;
    const u = this.uniforms, light = new Color(flavour.light), deep = new Color(flavour.deep);
    u.uShallow.value.copy(light).multiplyScalar(0.85); u.uDeep.value.copy(deep);
    u.uLine.value.copy(light).lerp(new Color('#ffffff'), 0.5).multiplyScalar(0.35);
    u.uDark.value.copy(light).lerp(deep, 0.5); u.uLight.value.copy(light);
    u.uClear.value = 0.52; // thicker than water
    this.stream.material.color.copy(light).lerp(deep, 0.3);
    (this.drops.material as MeshStandardMaterial).color.copy(light);
    this.rind.color.set(flavour.deep);
    this.lid.color.set(flavour.light);
    this.flesh.map?.dispose();
    this.flesh.map = picture(256, 256, (c) => {
      c.fillStyle = '#fff6e2'; c.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 9; i++) {
        c.save(); c.translate(128, 128); c.rotate((i / 9) * 2 * Math.PI);
        const g = c.createLinearGradient(0, -20, 0, -124); g.addColorStop(0, flavour.light); g.addColorStop(1, flavour.deep);
        c.fillStyle = g; c.beginPath(); c.moveTo(0, -12); c.lineTo(36, -100); c.quadraticCurveTo(38, -120, 0, -122); c.quadraticCurveTo(-38, -120, -36, -100); c.closePath(); c.fill();
        c.restore();
      }
    });
    this.flesh.needsUpdate = true;
  }

  get pouring(): boolean { return this.amount < this.goal; }

  private fill(up: Vector3): number {
    const { heights } = this;
    this.points.forEach((p, i) => { heights[i] = p.dot(up); });
    heights.sort();
    return heights[Math.min(POINTS - 1, Math.floor(this.amount * POINTS))];
  }

  update(dt: number, down: Vector3, spin: Vector3, shake: number): void {
    const flows = this.pouring && (this.wait -= dt) <= 0;
    if (flows) this.amount = Math.min(this.goal, this.amount + (dt * this.goal) / pouring(this.goal / BRIM));
    this.stir = Math.min(1, this.stir * Math.exp(-dt / 1.6) + shake * dt * 5);
    this.water.step(dt, down, spin, shake, flows ? 0.02 : 0);

    this.group.position.set(-MIDDLE, 0, 0).applyQuaternion(this.group.quaternion);
    this.group.updateMatrixWorld();
    TURN.copy(this.group.quaternion).invert();
    const up = UP.copy(this.water.level).applyQuaternion(TURN); // seen from the bottle
    this.height = this.fill(up);
    const u = this.uniforms;
    u.uUp.value.copy(up); u.uHigh.value = this.height; u.uTime.value = this.water.clock; u.uRough.value = this.water.rough;
    this.surface.position.copy(this.water.level).multiplyScalar(this.height).add(this.group.position);
    this.surface.quaternion.setFromUnitVectors(Y, this.water.level);

    // The stream comes from the neck and ends in the juice.
    this.stream.visible = flows;
    if (flows) {
      const end = up.x > 0.3 ? Math.max(FLOOR, this.height / up.x) : FLOOR, long = TOP - end;
      this.stream.position.set((TOP + end) / 2, -0.09, 0.05);
      this.stream.scale.set(long, 1, 1);
    }
    this.float(dt, up);
    this.splash(dt, up, shake, flows);
    this.fizz(dt, up);
  }

  /** The slice of fruit lies on the juice, and never goes through the glass. */
  private float(dt: number, up: Vector3): void {
    const { slice } = this;
    slice.visible = this.amount > 0.03;
    // As near the middle of the bottle as the surface goes, and where there is room for it.
    const x = Math.max(FLOOR + 0.1 + 0.2 * Math.hypot(up.y, up.z), Math.min(SHOULDER + 0.02, this.height * up.x));
    const at = A.set(x, 0, 0);
    B.set(0, up.y, up.z);
    const flat = B.length();
    if (flat > 0.05) at.addScaledVector(B.divideScalar(flat), Math.max(-1, Math.min(1, (this.height - x * up.x) / flat)) * (flat > 0.3 ? 1 : flat / 0.3) * 1);
    const out = Math.hypot(at.y, at.z), room = Math.max(0, radius(at.x) - 0.06 - 0.2 * Math.abs(up.x));
    if (out > room) { at.y *= room / out; at.z *= room / out; }
    const rock = this.water.wave(C.copy(at).addScaledVector(X, 0.1)) - this.water.wave(at);
    slice.position.lerp(at.addScaledVector(up, 0.012), 1 - Math.exp(-dt * 16));
    slice.quaternion.slerp(Q.setFromUnitVectors(Y, C.copy(up).addScaledVector(Z, rock * 5 + 0.16).addScaledVector(X, 0.05).normalize()).multiply(T.setFromAxisAngle(Y, this.water.clock * 0.12)), 1 - Math.exp(-dt * 10));
  }

  private splash(dt: number, up: Vector3, shake: number, flows: boolean): void {
    const wild = Math.max(0, this.water.upset - 2.6) * 0.35 + Math.max(0, shake - 0.25) * 2.2 + (flows ? 0.5 : 0);
    let make = wild * 60 * dt * Math.min(1, this.amount * 6);
    if (this.random() < make % 1) make++;
    for (let i = 1; i <= Math.min(10, make); i++) {
      const d = this.flying[this.next++ % DROPS];
      if (flows && up.x > 0.3) d.p.set(this.height / up.x, -0.09, 0.05);
      else { const from = this.points[Math.floor(this.random() * POINTS)]; d.p.copy(from).addScaledVector(up, this.height - from.dot(up) + 0.005); }
      if (Math.hypot(d.p.y, d.p.z) > radius(d.p.x) - 0.02) continue;
      d.v.set(this.random() - 0.5, this.random() - 0.5, this.random() - 0.5).multiplyScalar(0.9).addScaledVector(up, 0.6 + this.random() * 1.2 * Math.min(1.3, 0.5 + wild));
      d.life = 2; d.size = 0.4 + this.random() * 0.9;
    }
    this.flying.forEach((d, i) => {
      if (d.life > 0) {
        d.life -= dt;
        d.v.addScaledVector(up, -5.5 * dt);
        d.p.addScaledVector(d.v, dt);
        const r = Math.max(0, radius(d.p.x) - 0.014), out = Math.hypot(d.p.y, d.p.z);
        if (out > r) { d.p.y *= r / out; d.p.z *= r / out; d.v.multiplyScalar(Math.exp(-dt * 9)); }
        d.p.x = Math.max(FLOOR + 0.02, Math.min(TOP - 0.02, d.p.x));
        if (d.p.dot(up) < this.height - 0.01) d.life = 0;
      }
      const s = d.life > 0 ? d.size * Math.min(1, d.life * 4) : 0;
      this.drops.setMatrixAt(i, M.makeScale(s, s, s).setPosition(d.p));
    });
    this.drops.instanceMatrix.needsUpdate = true;
  }

  private bubble(b: { p: Vector3; size: number; speed: number }, anywhere = false): void {
    const from = this.points[Math.floor(this.random() * POINTS)];
    b.p.copy(from);
    if (!anywhere) b.p.multiplyScalar(0.96);
    b.size = 0.35 + this.random() ** 2; b.speed = 0.16 + 0.3 * b.size;
  }

  /** Bubbles rise to the top, many more of them after a shake. */
  private fizz(dt: number, up: Vector3): void {
    const awake = 14 + (BUBBLES - 14) * this.stir;
    this.rising.forEach((b, i) => {
      b.p.addScaledVector(up, b.speed * dt * (1 + this.stir));
      const r = radius(b.p.x) - 0.02, out = Math.hypot(b.p.y, b.p.z);
      if (r > 0 && out > r) { b.p.y *= r / out; b.p.z *= r / out; }
      if (b.p.dot(up) > this.height || r <= 0) this.bubble(b);
      const s = i < awake && b.p.dot(up) < this.height - 0.02 ? b.size : 0;
      this.bubbles.setMatrixAt(i, M.makeScale(s, s, s).setPosition(b.p));
    });
    this.bubbles.instanceMatrix.needsUpdate = true;
  }
}
const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1), A = new Vector3(), B = new Vector3(), C = new Vector3(), UP = new Vector3();
const TURN = new Quaternion(), Q = new Quaternion(), T = new Quaternion(), M = new Matrix4();
