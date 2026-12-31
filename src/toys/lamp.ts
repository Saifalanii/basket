import { CatmullRomCurve3, Color, BufferAttribute, BufferGeometry, Group, LatheGeometry, MeshStandardMaterial, RepeatWrapping, SphereGeometry, TorusGeometry, Vector2, Vector3 } from 'three';
import { dice, fuse, part, picture, type Toy } from './parts.ts';
import { Smoke } from './smoke.ts';
import { Sparks } from './sparks.ts';

/** Where the smoke comes out. */
const TIP = new Vector3(1.08, 0.30, 0);

/** A pipe along a line, as thick as `thick` says at each point of it. */
function pipe(points: number[][], thick: (t: number) => number, flat = 1): BufferGeometry {
  const line = new CatmullRomCurve3(points.map(([x, y]) => new Vector3(x, y, 0))), long = 60, round = 28, at: number[] = [], uv: number[] = [], index: number[] = [];
  for (let i = 0; i <= long; i++) {
    const t = i / long, p = line.getPoint(t), way = line.getTangent(t), side = new Vector3(-way.y, way.x, 0), k = thick(t);
    for (let j = 0; j <= round; j++) { const a = (j / round) * 2 * Math.PI; at.push(p.x + side.x * Math.cos(a) * k, p.y + side.y * Math.cos(a) * k, Math.sin(a) * k * flat); uv.push(j / round, t); }
    if (i < long) for (let j = 0; j < round; j++) { const q = i * (round + 1) + j; index.push(q, q + 1, q + round + 1, q + 1, q + round + 2, q + round + 1); }
  }
  const g = new BufferGeometry();
  g.setIndex(index); g.setAttribute('position', new BufferAttribute(new Float32Array(at), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  g.computeVertexNormals();
  return g;
}

/** An old brass lamp. Rubbed with a finger it begins to shine, and blue smoke comes out of its spout. */
export class MagicLamp implements Toy {
  readonly group = new Group();
  readonly beside = new Group();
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
    // Engraved bands: leaves, arches and dots.
    const cut = picture(1024, 512, (c) => {
      c.fillStyle = '#808080'; c.fillRect(0, 0, 1024, 512); c.lineWidth = 5; c.lineCap = 'round';
      for (const y of [150, 172, 330, 352]) { c.strokeStyle = '#1c1c1c'; c.beginPath(); c.moveTo(0, y); c.lineTo(1024, y); c.stroke(); }
      for (let i = 0; i < 16; i++) {
        const x = i * 64 + 32; c.strokeStyle = '#161616';
        c.beginPath(); c.moveTo(x - 28, 322); c.quadraticCurveTo(x - 30, 215, x, 184); c.quadraticCurveTo(x + 30, 215, x + 28, 322); c.stroke();
        c.beginPath(); c.moveTo(x, 312); c.lineTo(x, 236); c.stroke();
        for (const s of [-1, 1]) for (const y of [300, 276, 254]) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + s * 13, y - 4, x + s * 15, y - 17); c.stroke(); }
        c.fillStyle = '#f0f0f0'; for (const dx of [-16, 16]) { c.beginPath(); c.arc(x + dx, 161, 5, 0, 7); c.arc(x + dx, 341, 5, 0, 7); c.fill(); }
        c.beginPath(); c.moveTo(x - 24, 144); c.quadraticCurveTo(x, 92, x + 24, 144); c.stroke();
        c.beginPath(); c.moveTo(x - 24, 360); c.quadraticCurveTo(x, 430, x + 24, 360); c.stroke();
      }
    });
    cut.wrapS = RepeatWrapping; cut.colorSpace = '';
    this.brass = new MeshStandardMaterial({ color: '#c88a2c', metalness: 0.82, roughness: 0.36, envMapIntensity: 3.6, bumpMap: cut, bumpScale: 2.2 });
    const plain = new MeshStandardMaterial({ color: '#d79a36', metalness: 0.82, roughness: 0.30, envMapIntensity: 3.6 });
    const still = new Group(), turned = (at: number[][]) => new LatheGeometry(at.map(([x, y]) => new Vector2(x, y)), 96);
    const curve = (at: number[][], n: number) => new CatmullRomCurve3(at.map(([x, y]) => new Vector3(x, y, 0))).getPoints(n).map((p) => [Math.max(0, p.x), p.y]);
    const belly = part(turned(curve([[0.13, -0.42], [0.36, -0.36], [0.56, -0.20], [0.60, -0.04], [0.50, 0.11], [0.32, 0.20], [0.255, 0.235]], 40)), this.brass);
    belly.scale.set(1.12, 1, 0.92);
    still.add(belly);
    still.add(part(turned(curve([[0, -0.70], [0.40, -0.70], [0.42, -0.675], [0.37, -0.64], [0.20, -0.58], [0.115, -0.50], [0.14, -0.43], [0.2, -0.40]], 36)), plain));
    // The lid, with a knob.
    still.add(part(turned(curve([[0.27, 0.225], [0.285, 0.245], [0.25, 0.275], [0.20, 0.36], [0.10, 0.43], [0.045, 0.46], [0.035, 0.49]], 30)), plain));
    still.add(part(new SphereGeometry(0.062, 24, 18), plain, 0, 0.54), part(turned(curve([[0.04, 0.585], [0.022, 0.62], [0, 0.69]], 10)), plain));
    for (const [y, k, w] of [[0.235, 0.285, 0.018], [-0.40, 0.17, 0.02], [0.485, 0.042, 0.014]]) { const ring = part(new TorusGeometry(k, w, 12, 60), plain, 0, y); ring.rotation.x = Math.PI / 2; still.add(ring); }
    still.add(part(pipe([[0.42, -0.16], [0.68, -0.13], [0.86, 0.01], [0.95, 0.19], [1.09, 0.29]], (t) => 0.19 - 0.215 * t + 0.095 * t * t + 0.028 * Math.max(0, (t - 0.86) / 0.14) ** 2, 0.9), plain));
    const lip = part(new TorusGeometry(0.088, 0.018, 12, 32), plain, 1.09, 0.29); lip.rotation.set(0, Math.PI / 2, 0); lip.rotation.order = 'ZYX'; lip.rotation.z = 0.62; still.add(lip);
    const hole = part(new SphereGeometry(0.075, 20, 14), new MeshStandardMaterial({ color: '#160c08', roughness: 1 }), 1.082, 0.284); hole.scale.set(0.3, 1, 0.92); hole.rotation.z = 0.62; still.add(hole);
    // The handle, which curls up at its end.
    still.add(part(pipe([[-0.50, 0.06], [-0.72, 0.27], [-0.98, 0.25], [-1.07, 0.02], [-0.93, -0.19], [-0.70, -0.24], [-0.52, -0.17]], (t) => 0.034 + 0.022 * Math.sin(t * Math.PI)), plain));
    still.add(part(pipe([[-0.86, 0.30], [-0.98, 0.40], [-1.10, 0.38], [-1.10, 0.29], [-1.03, 0.29]], (t) => 0.034 - 0.018 * t), plain));
    const gems = ['#e0123c', '#1257e0', '#0f9a55'].map((c) => new MeshStandardMaterial({ color: c, roughness: 0.08, envMapIntensity: 5, emissive: c, emissiveIntensity: 0.22 }));
    for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * Math.PI + 0.13, gem = part(new SphereGeometry(0.030, 16, 12), gems[i % 3], 0.655 * Math.cos(a), 0.018, 0.538 * Math.sin(a)); if (Math.cos(a) < 0.93 && Math.cos(a) > -0.93) still.add(gem); }
    this.group.add(fuse(still));
    this.group.position.set(-0.05, -0.22, 0);
    this.beside.add(this.smoke.mesh, this.stars.points);
    for (let i = 0; i < 9; i++) r();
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
    this.brass.roughness = 0.40 - 0.18 * gold; this.brass.color.set('#b87c28').lerp(C.set('#f0b43c'), gold); this.brass.emissive.setRGB(0.09 * gold, 0.035 * gold, 0);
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
