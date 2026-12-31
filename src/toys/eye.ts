import { BoxGeometry, BufferAttribute, CapsuleGeometry, CatmullRomCurve3, CircleGeometry, Color, CylinderGeometry, DynamicDrawUsage, Group, InstancedMesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, SphereGeometry, TorusGeometry, TubeGeometry, Vector3 } from 'three';
import { dice, fuse, matte, part, type Toy } from './parts.ts';
import { Sparks } from './sparks.ts';

const HUB = new Vector3(0, 0.16, 0), R = 0.92, PODS = 32, LAMPS = 128, FOOT = -1.04;

/** The big wheel by the Thames. A finger or a tilt turns it, and a shake sets off fireworks over it. */
export class LondonEye implements Toy {
  readonly group = new Group();
  readonly beside = new Group();
  /** How far it has turned, and how fast (rad, rad/s). */
  angle = 0;
  speed = 0.16;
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
    const white = matte('#eef2fb', 0.42, 0.25), steel = matte('#c4cede', 0.35, 0.6), dark = matte('#16161c', 0.4);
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
    const foot = new Group(), water = new MeshStandardMaterial({ color: '#2b5f86', roughness: 0.14, metalness: 0.2, envMapIntensity: 2.6 }), stone = matte('#9a9690', 0.95), grass = matte('#4f8a43', 1);
    foot.add(part(new CylinderGeometry(1.0, 1.03, 0.13, 96), new MeshStandardMaterial({ color: '#121116', roughness: 0.36, envMapIntensity: 1.8 }), 0, FOOT - 0.095));
    const gold = matte('#d8a43a', 0.35, 0.7); foot.add(part(new TorusGeometry(1.002, 0.009, 8, 120).rotateX(Math.PI / 2), gold, 0, FOOT - 0.03));
    foot.add(part(new CircleGeometry(0.985, 80).rotateX(-Math.PI / 2), water, 0, FOOT - 0.026));
    foot.add(part(new CylinderGeometry(0.98, 0.98, 0.035, 60, 1, false, Math.PI / 2 + 0.18, Math.PI - 0.36), stone, 0, FOOT - 0.012));
    foot.add(part(new BoxGeometry(1.92, 0.06, 0.03), stone, 0, FOOT + 0.002, -0.17));
    for (let i = 0; i < 13; i++) { // lamps along the bank
      const x = -0.9 + 0.15 * i; foot.add(part(new CylinderGeometry(0.004, 0.006, 0.085, 6), dark, x, FOOT + 0.07, -0.17), part(new SphereGeometry(0.014, 10, 8), WARM, x, FOOT + 0.12, -0.17));
    }
    const r = this.random, tree = [matte('#3f7a3a', 1), matte('#5a9a45', 1), matte('#2f6638', 1)], trunk = matte('#5a4030', 1);
    for (let i = 0; i < 15; i++) {
      const x = -0.84 + 0.12 * i, z = -0.33 - 0.12 * r(); if (Math.abs(Math.abs(x) - 0.46) < 0.09 && z < -0.4 || Math.hypot(x, z) > 0.9) continue;
      foot.add(part(new CylinderGeometry(0.006, 0.009, 0.07, 6), trunk, x, FOOT + 0.04, z));
      for (let k = 0; k < 4; k++) foot.add(part(new SphereGeometry(0.032 + 0.016 * r(), 10, 8), tree[k % 3], x + 0.03 * (r() - 0.5), FOOT + 0.09 + 0.035 * r(), z + 0.03 * (r() - 0.5)));
    }
    const lawn = part(new BoxGeometry(0.7, 0.008, 0.2), grass, 0, FOOT + 0.007, -0.62); foot.add(lawn);
    foot.add(this.bus(), this.boat(), this.platform(white, steel));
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
  }

  private platform(white: MeshStandardMaterial, steel: MeshStandardMaterial): Group {
    const g = new Group();
    g.add(part(new BoxGeometry(0.52, 0.018, 0.13), steel, 0, FOOT + 0.03, -0.02), part(new BoxGeometry(0.06, 0.05, 0.12), white, -0.2, FOOT, -0.02), part(new BoxGeometry(0.06, 0.05, 0.12), white, 0.2, FOOT, -0.02));
    return g;
  }
  /** A red bus with two decks. */
  private bus(): Group {
    const g = new Group(), red = matte('#d31322', 0.35), pane = matte('#1d2a3c', 0.15), black = matte('#111114', 0.8), pale = matte('#ffe9b8', 0.5);
    g.add(part(new BoxGeometry(0.17, 0.092, 0.05), red, 0, 0.062));
    for (const y of [0.044, 0.086]) g.add(part(new BoxGeometry(0.155, 0.021, 0.0515), pane, 0, y), part(new BoxGeometry(0.1715, 0.021, 0.04), pane, 0, y));
    for (let i = 0; i < 6; i++) g.add(part(new BoxGeometry(0.004, 0.09, 0.0525), red, -0.078 + 0.031 * i, 0.062));
    g.add(part(new BoxGeometry(0.06, 0.009, 0.0525), pale, 0, 0.065));
    for (const x of [-0.053, 0.055]) { const w = part(new CylinderGeometry(0.0165, 0.0165, 0.054, 16), black, x, 0.017); w.rotation.x = Math.PI / 2; g.add(w); }
    g.position.set(-0.52, FOOT + 0.006, -0.245); g.scale.setScalar(1.15);
    return g;
  }
  private boat(): Group {
    const g = new Group(), hull = matte('#f4f1ea', 0.4), line = matte('#1b3f8f', 0.5), pane = matte('#22324a', 0.15);
    const body = part(new CapsuleGeometry(0.045, 0.24, 6, 16).rotateZ(Math.PI / 2), hull, 0, 0.012); body.scale.set(1, 0.7, 0.9);
    const stripe = part(new CapsuleGeometry(0.0455, 0.24, 6, 16).rotateZ(Math.PI / 2), line, 0, 0.002); stripe.scale.set(1.005, 0.5, 0.93);
    g.add(body, stripe, part(new BoxGeometry(0.2, 0.034, 0.055), pane, -0.01, 0.055), part(new BoxGeometry(0.22, 0.008, 0.065), hull, -0.01, 0.075));
    g.position.set(0.40, FOOT - 0.02, 0.50); g.rotation.y = 0.16;
    return g;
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
const WARM = new MeshStandardMaterial({ color: '#ffe0a0', emissive: '#ffc060', emissiveIntensity: 1.6 });
const NIGHT = [[1, 0.25, 0.3], [0.3, 0.55, 1], [1, 0.75, 0.25], [0.35, 1, 0.5], [0.85, 0.35, 1], [1, 0.95, 0.85]].map(([r, g, b]) => new Color(r, g, b));
