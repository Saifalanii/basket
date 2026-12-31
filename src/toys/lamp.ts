import { Color, Group, MeshStandardMaterial, SphereGeometry, Vector3 } from 'three';
import { dice, fuse, part, photo, room, shapes, type Toy } from './parts.ts';
import { Smoke } from './smoke.ts';
import { Sparks } from './sparks.ts';

/** Where the smoke comes out. */
const TIP = new Vector3(1.08, 0.30, 0);

/** An old brass lamp. Rubbed with a finger it begins to shine, and blue smoke comes out of its spout. */
export class MagicLamp implements Toy {
  readonly group = new Group();
  readonly beside = new Group();
  readonly loaded: Promise<void>;
  /** How much magic has been woken, 0 to 1. */
  energy = 0;
  /** How hard it is being rubbed now, 0 to 1. */
  rubbing = 0;
  private readonly smoke = new Smoke(110, '#7fc4ff', '#1230e0', 0.86);
  private readonly stars = new Sparks(70, true);
  private readonly brass: MeshStandardMaterial;
  private readonly random = dice(7);
  private finger: { x: number; y: number; on: boolean } | null = null;
  private moved = 0;
  private turn = 0;
  private turning = 0;
  private lean = 0;
  private leaning = 0;
  private owed = 0;
  private owedStars = 0;
  private called = false;
  private rises = false;
  private clock = 0;

  constructor() {
    const r = this.random;
    // Its shape and its worn, engraved gold come from Blender (tools/lamp.py).
    this.brass = new MeshStandardMaterial({ metalness: 1, roughness: 1, envMapIntensity: 3 });
    const still = new Group();
    const hole = part(new SphereGeometry(0.075, 20, 14), new MeshStandardMaterial({ color: '#160c08', roughness: 1 }), 1.082, 0.284); hole.scale.set(0.3, 1, 0.92); hole.rotation.z = 0.62; still.add(hole);
    const gems = ['#e0123c', '#1257e0', '#0f9a55'].map((c) => new MeshStandardMaterial({ color: c, roughness: 0.08, envMapIntensity: 5, emissive: c, emissiveIntensity: 0.22 }));
    for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * Math.PI + 0.13, gem = part(new SphereGeometry(0.031, 18, 12), gems[i % 3], 0.664 * Math.cos(a), 0.018, -0.546 * Math.sin(a)); if (Math.cos(a) < 0.93 && Math.cos(a) > -0.93) still.add(gem); }
    this.group.add(fuse(still));
    this.group.position.set(-0.05, -0.22, 0);
    this.beside.add(this.smoke.mesh, this.stars.points);
    for (let i = 0; i < 9; i++) r();
    this.loaded = typeof document === 'undefined' ? Promise.resolve() : this.load().catch(() => { /* only its smoke, without a connection */ });
  }

  private async load(): Promise<void> {
    const [gold, rough, cut, around, [shape]] = await Promise.all([photo('lamp'), photo('lamp-rough', false), photo('lamp-cut', false), room(), shapes('lamp', 1)]);
    Object.assign(this.brass, { map: gold, roughnessMap: rough, normalMap: cut, envMap: around });
    this.group.add(part(shape.geometry, this.brass));
  }

  take(what: 'down' | 'move' | 'up', x: number, y: number): void {
    if (what === 'up') { this.finger = null; return; }
    const on = (x / 1.05) ** 2 + ((y + 0.22) / 0.72) ** 2 < 1;
    if (this.finger && what === 'move') {
      const dx = x - this.finger.x, dy = y - this.finger.y;
      // On the lamp the finger rubs it, beside it the finger turns it.
      if (this.finger.on) { this.moved += Math.hypot(dx, dy); this.leaning += dx * 0.9; } else this.turning += dx * 5;
    }
    this.finger = { x, y, on };
  }
  reset(): void { this.energy = this.turn = this.turning = 0; }

  update(dt: number, down: Vector3, _spin: Vector3, shake: number): void {
    this.clock += dt;
    const rubbed = this.moved; this.moved = 0;
    this.rubbing += (Math.min(1, rubbed / dt / 3.2) - this.rubbing) * (1 - Math.exp(-dt * 11));
    this.energy = Math.min(1, this.energy * Math.exp(-dt / 5) + rubbed * 0.085 + (shake > 0.3 ? shake * dt * 0.12 : 0));
    if (this.energy > 0.55 && !this.called) { this.called = this.rises = true; for (let i = 0; i < 12; i++) this.breathe(1.4); for (let i = 0; i < 24; i++) this.star(); }
    if (this.energy < 0.12) this.called = false;
    // It rocks a little under the finger, and turns back to show its side.
    this.leaning += (-this.lean * 90 - this.leaning * 9) * dt; this.lean = Math.max(-0.12, Math.min(0.12, this.lean + this.leaning * dt));
    this.turning *= Math.exp(-dt * 3); this.turn += this.turning * dt * 6; if (!this.finger) this.turn *= Math.exp(-dt * 0.9);
    this.group.rotation.set(0, this.turn - 0.12, -this.lean);
    const gold = this.energy;
    this.brass.roughness = 1 - 0.45 * gold; this.brass.color.setScalar(0.92).lerp(C.setRGB(1.25, 1.18, 1.05), gold); this.brass.emissive.setRGB(0.09 * gold, 0.035 * gold, 0);
    this.owed += dt * (2.6 + 21 * this.energy ** 1.2); while (this.owed > 1) { this.owed--; this.breathe(this.energy); }
    this.owedStars += dt * 15 * Math.max(0, this.energy - 0.15); while (this.owedStars > 1) { this.owedStars--; this.star(); }
    UP.copy(down).negate().normalize();
    this.smoke.glow = C.setRGB(0.02, 0.16, 0.55).multiplyScalar(0.25 + 0.75 * this.energy);
    this.smoke.update(dt, UP, 0.16, 0.75);
    this.stars.update(dt, UP);
  }
  /** Whether the smoke has just burst out. */
  genie(): boolean { const g = this.rises; this.rises = false; return g; }

  private tip(): Vector3 { return A.copy(TIP).applyQuaternion(this.group.quaternion).add(this.group.position); }
  private breathe(k: number): void {
    const r = this.random, p = this.tip(), sway = Math.sin(this.clock * 1.7) * 0.16;
    // It winds upwards and back over the lamp.
    V.set(-0.02 - (0.48 + 0.42 * r()) * k + sway, 0.20 + (0.40 + 0.46 * r()) * k, (r() - 0.5) * 0.22 * k + 0.05 * Math.cos(this.clock * 1.7));
    this.smoke.puff(p, V, 0.028 + 0.035 * k, 0.09 + (0.22 + 0.22 * r()) * k, 2.2 + 1.5 * r() + 0.7 * k);
  }
  private star(): void {
    const r = this.random, p = this.tip();
    V.set((r() - 0.85) * 0.9, 0.25 + 0.9 * r(), (r() - 0.5) * 0.7);
    p.x += (r() - 0.6) * 0.3; p.y += r() * 0.3;
    this.stars.add(p, V, 0.05 + 0.10 * r() ** 2, 1.1 + 1.3 * r(), r() < 0.6 ? C.setRGB(1.0, 0.78, 0.30) : C.setRGB(0.5, 0.85, 1.0), 0.05, 1.2);
  }
}
const A = new Vector3(), V = new Vector3(), UP = new Vector3(), C = new Color();
