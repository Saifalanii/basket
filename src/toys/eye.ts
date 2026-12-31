import { BufferAttribute, CapsuleGeometry, CatmullRomCurve3, CircleGeometry, Color, CylinderGeometry, DoubleSide, DynamicDrawUsage, Group, InstancedMesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, RepeatWrapping, SphereGeometry, TorusGeometry, TubeGeometry, Vector3 } from 'three';
import { dice, fuse, matte, painted, part, photo, type Toy } from './parts.ts';
import { Sparks } from './sparks.ts';

const HUB = new Vector3(0, 0.16, 0), R = 0.92, PODS = 32, LAMPS = 128, FOOT = -1.04;

/** The big wheel by the Thames. A finger or a tilt turns it, and a shake sets off fireworks over it. */
export class LondonEye implements Toy {
  readonly group = new Group();
  readonly beside = new Group();
  /** How far it has turned, and how fast (rad, rad/s). */
  angle = 0;
  speed = 0.16;
  readonly loaded: Promise<void>;
  private readonly river: MeshStandardMaterial;
  private readonly wheel = new Group();
  private readonly pods: InstancedMesh;
  private readonly cabins: InstancedMesh;
  private readonly lamps: InstancedMesh;
  private readonly sparks = new Sparks(620);
  private readonly rockets: { p: Vector3; v: Vector3; left: number; c: Color }[] = [];
  private readonly random = dice(83);
  private hand: number | null = null;
  private pulled = 0;
  private energy = 0;
  private wait = 0;
  private bursts = 0;
  private clock = 0;

  constructor() {
    const white = matte('#eef2fb', 0.42, 0.25), steel = matte('#c4cede', 0.35, 0.6);
    const frame = new Group(), still = new Group();
    // Two rims in front, one behind, and struts between: a triangle all the way round.
    for (const [r, z, w] of [[R, 0.055, 0.013], [R, -0.055, 0.013], [R - 0.085, 0, 0.011]]) frame.add(part(new TorusGeometry(r, w, 8, 128), white, 0, 0, z));
    const rod = (a: Vector3, b: Vector3, k: number, m: MeshStandardMaterial, n = 5) => {
      const o = part(new CylinderGeometry(k, k, a.distanceTo(b), n), m); o.position.copy(a).add(b).multiplyScalar(0.5);
      o.quaternion.setFromUnitVectors(UP, V.subVectors(b, a).normalize()); return o;
    };
    const at = (a: number, r: number, z: number) => new Vector3(r * Math.cos(a), r * Math.sin(a), z);
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * 2 * Math.PI, b = a + Math.PI / 64;
      for (const z of [0.055, -0.055]) frame.add(rod(at(a, R, z), at(b, R - 0.085, 0), 0.0048, white));
      if (i % 2) frame.add(rod(at(a, R, 0.055), at(a, R, -0.055), 0.0048, white));
      // The cables, crossing on their way to the hub.
      frame.add(rod(at(a, R - 0.085, 0), at(a + (i % 2 ? 0.5 : -0.5), 0.045, i % 4 < 2 ? 0.11 : -0.11), 0.0019, steel, 3));
    }
    const hub = part(new CylinderGeometry(0.05, 0.05, 0.26, 28), white); hub.rotation.x = Math.PI / 2; frame.add(hub);
    for (const z of [-0.12, 0.12]) { const plate = part(new CylinderGeometry(0.075, 0.075, 0.02, 32), steel, 0, 0, z); plate.rotation.x = Math.PI / 2; frame.add(plate); }
    this.wheel.add(fuse(frame));
    this.wheel.position.copy(HUB);

    // It is held from behind only: two long legs on the bank, that lean out over the water.
    const back = new Vector3(0, HUB.y, -0.24);
    const axle = part(new CylinderGeometry(0.036, 0.036, 0.3, 24), steel, 0, HUB.y, -0.12); axle.rotation.x = Math.PI / 2; still.add(axle);
    for (const s of [-1, 1]) {
      const foot = new Vector3(s * 0.46, FOOT, -0.52), way = new CatmullRomCurve3([back, back.clone().lerp(foot, 0.5), foot]);
      const leg = part(new TubeGeometry(way, 20, 0.032, 16), white); still.add(leg);
      still.add(part(new CylinderGeometry(0.07, 0.085, 0.05, 24), steel, foot.x, FOOT + 0.02, foot.z), rod(back, new Vector3(s * 0.2, FOOT, -0.86), 0.005, steel));
    }
    still.add(part(new SphereGeometry(0.05, 24, 16), white, 0, HUB.y, -0.25));
    // The Thames, its wall and the pavement, on a black foot.
    const foot = new Group(), water = this.river = new MeshStandardMaterial({ color: '#24587c', roughness: 0.14, metalness: 0.25, envMapIntensity: 3.4 });
    foot.add(part(new CylinderGeometry(1.0, 1.03, 0.13, 96), new MeshStandardMaterial({ color: '#121116', roughness: 0.36, envMapIntensity: 1.8 }), 0, FOOT - 0.095));
    const gold = matte('#d8a43a', 0.35, 0.7); foot.add(part(new TorusGeometry(1.002, 0.009, 8, 120).rotateX(Math.PI / 2), gold, 0, FOOT - 0.03));
    foot.add(part(new CircleGeometry(0.985, 80).rotateX(-Math.PI / 2), water, 0, FOOT - 0.026));
    this.group.add(this.wheel, fuse(still), fuse(foot));

    // The cabins hang outside the rim and stay upright.
    const shell = new MeshStandardMaterial({ color: '#cfe6ff', roughness: 0.08, metalness: 0.1, envMapIntensity: 4, emissive: '#ffdf9e', emissiveIntensity: 0.5 });
    const egg = new CapsuleGeometry(0.031, 0.05, 8, 18).rotateX(Math.PI / 2);
    this.cabins = new InstancedMesh(egg, shell, PODS);
    const hoop = new TorusGeometry(0.034, 0.0045, 6, 24);
    this.pods = new InstancedMesh(hoop, white, PODS * 2);
    this.lamps = new InstancedMesh(new SphereGeometry(0.0125, 8, 6), new MeshBasicMaterial({ toneMapped: false }), LAMPS);
    this.lamps.setColorAt(0, new Color());
    this.lamps.instanceColor!.setUsage(DynamicDrawUsage);
    for (const m of [this.cabins, this.pods, this.lamps]) { m.frustumCulled = false; m.instanceMatrix.setUsage(DynamicDrawUsage); this.group.add(m); }
    this.beside.add(this.sparks.points);
    this.place();
    this.loaded = typeof document === 'undefined' ? Promise.resolve() : this.load().catch(() => { /* the wheel alone, without a connection */ });
  }

  /** The bank with its trees, the bus and the boats. Made in Blender (tools/bank.py). */
  private async load(): Promise<void> {
    const [bank, ripples] = await Promise.all([painted('bank'), photo('ripples', false)]);
    ripples.wrapS = ripples.wrapT = RepeatWrapping; ripples.repeat.set(3.2, 3.2);
    this.river.normalMap = ripples; this.river.normalScale.set(0.55, 0.55); this.river.needsUpdate = true;
    this.group.add(part(bank, new MeshStandardMaterial({ vertexColors: true, roughness: 0.62, envMapIntensity: 1.3, side: DoubleSide })));
  }

  take(what: 'down' | 'move' | 'up', x: number, y: number): void {
    if (what === 'up') { this.hand = null; return; }
    const a = Math.atan2(y - this.group.position.y - HUB.y, x);
    if (what === 'move' && this.hand !== null) { let d = a - this.hand; d = Math.atan2(Math.sin(d), Math.cos(d)); this.pulled += d; }
    this.hand = a;
  }
  reset(): void { this.angle = 0; this.speed = 0.16; this.energy = 0; }

  update(dt: number, down: Vector3, _spin: Vector3, shake: number): void {
    const r = this.random;
    this.clock += dt;
    this.river.normalMap?.offset.set(this.clock * 0.012, this.clock * 0.03);
    if (this.hand !== null) { this.speed += (this.pulled / dt - this.speed) * (1 - Math.exp(-dt * 22)); this.pulled = 0; }
    else {
      // Left alone it goes round slowly, as the real one does. Tilting drives it.
      const lean = Math.abs(down.x) > 0.06 ? -down.x * 2.6 : 0;
      this.speed += (0.16 + lean - this.speed) * (1 - Math.exp(-dt * (lean ? 1.1 : 0.55)));
    }
    this.speed = Math.max(-9, Math.min(9, this.speed));
    this.angle += this.speed * dt;
    this.group.rotation.set(0.0, -0.34, 0);
    this.energy = Math.min(1, this.energy * Math.exp(-dt / 2.2) + (shake > 0.05 ? shake * dt * 1.6 : 0));
    this.place();

    this.wait -= dt;
    if (this.energy > 0.22 && this.wait <= 0) {
      this.wait = 0.16 + 0.55 * (1 - this.energy) * (0.5 + r());
      const c = NIGHT[Math.floor(r() * NIGHT.length)], x = -0.72 + 1.44 * r();
      this.rockets.push({ p: new Vector3(x * 0.6, -0.75, -0.75), v: new Vector3(x * 0.42, 2.0 + 0.75 * r(), 0), left: 0.62 + 0.28 * r(), c });
    }
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const s = this.rockets[i]; s.left -= dt; s.p.addScaledVector(s.v, dt); s.v.y -= 0.9 * dt;
      this.sparks.add(s.p, V.set((r() - 0.5) * 0.1, -0.2, 0), 0.028, 0.4, C.setRGB(1.6, 0.9, 0.35), 0.2, 1);
      if (s.left <= 0) { this.burst(s.p, s.c); this.rockets.splice(i, 1); }
    }
    this.sparks.update(dt, FALL);
  }
  /** How many fireworks have just gone off. */
  bangs(): number { const n = this.bursts; this.bursts = 0; return n; }

  private burst(p: Vector3, c: Color): void {
    const r = this.random, big = 0.75 + 0.6 * r(), ring = r() < 0.25; this.bursts++;
    for (let i = 0; i < 66; i++) {
      const y = 1 - (2 * (i + 0.5)) / 66, a = i * 2.39996, k = Math.sqrt(1 - y * y);
      V.set(k * Math.cos(a), y, k * Math.sin(a)); if (ring) V.set(Math.cos(i * 0.0952), Math.sin(i * 0.0952) * 0.45, 0.3 * Math.sin(i * 0.0952));
      this.sparks.add(A.copy(p).addScaledVector(V, 0.10), V.multiplyScalar(big * (0.80 + 0.28 * r()) * 1.35), 0.020 + 0.018 * r(), 1.1 + 0.8 * r(), C.copy(c).multiplyScalar(r() < 0.18 ? 2.4 : 1.35), 0.42, 1.6);
    }
  }

  private place(): void {
    this.wheel.rotation.z = this.angle;
    const { pods, cabins, lamps } = this, k = this.energy;
    for (let i = 0; i < PODS; i++) {
      const a = this.angle + (i / PODS) * 2 * Math.PI, x = HUB.x + (R + 0.052) * Math.cos(a), y = HUB.y + (R + 0.052) * Math.sin(a);
      O.position.set(x, y, 0); O.scale.setScalar(1); O.updateMatrix(); cabins.setMatrixAt(i, O.matrix);
      for (const [j, z] of [[0, 0.022], [1, -0.022]]) { O.position.z = z; O.updateMatrix(); pods.setMatrixAt(i * 2 + j, O.matrix); }
    }
    for (let i = 0; i < LAMPS; i++) {
      const u = i / LAMPS, a = this.angle + u * 2 * Math.PI;
      O.position.set(HUB.x + R * Math.cos(a), HUB.y + R * Math.sin(a), 0.072); O.updateMatrix(); lamps.setMatrixAt(i, O.matrix);
      // Blue and violet by night. Shaken, all colours run round it.
      const wave = 0.5 + 0.5 * Math.sin(u * 12.566 - this.clock * 1.2);
      lamps.setColorAt(i, C.setRGB(0.55 + 1.1 * wave, 0.16, 1.9 - 0.5 * wave).lerp(D.setHSL((u * 3 + this.clock * 0.7) % 1, 1, 0.55).multiplyScalar(1.7), Math.min(1, k * 2)));
    }
    cabins.instanceMatrix.needsUpdate = pods.instanceMatrix.needsUpdate = lamps.instanceMatrix.needsUpdate = true;
    (lamps.instanceColor as BufferAttribute).needsUpdate = true;
  }
}
const UP = new Vector3(0, 1, 0), A = new Vector3(), FALL = new Vector3(0, -1, 0), V = new Vector3(), C = new Color(), D = new Color(), O = new Object3D();
const NIGHT = [[1, 0.25, 0.3], [0.3, 0.55, 1], [1, 0.75, 0.25], [0.35, 1, 0.5], [0.85, 0.35, 1], [1, 0.95, 0.85]].map(([r, g, b]) => new Color(r, g, b));
