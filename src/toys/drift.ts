import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Group, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, PlaneGeometry, ShaderMaterial, Vector3 } from 'three';
import { part, photo, room, shapes, type Toy } from './parts.ts';
import { Smoke } from './smoke.ts';

/** Its parts in the file, in this order. */
const PARTS = ['board', 'car', 'wheel'] as const;
/** The middle of the road, and how fast the car goes at most. */
const ROAD = 0.715, FAST = 1.95;
/** Tilted less than this it stands still, and so far it goes all out. */
const CALM = 0.07, FULL = 0.5;
/** How far the tail hangs out at full speed (radians). */
const WIDE = 1.0;
/** Where the wheels are, and how big. */
const AXLES = [-0.155, 0.16], TRACK = 0.091, HIGH = 0.0525, R = 0.05125;
/** Pieces of black rubber on the road, and how long they stay (s). */
const MARKS = 360, STAY = 7;

/** A toy car on a roundabout. It goes the way the phone is tilted, and the more it is, the more its tail slides out. Modelled in Blender. */
export class Drift implements Toy {
  readonly group = new Group();
  readonly up = new Vector3(0, 1, 0);
  readonly loaded: Promise<void>;
  private readonly smoke = new Smoke(70, '#ffffff', '#b9b6cc', 0.5);
  readonly beside = this.smoke.mesh;
  /** Where it is on the ring (radians), how fast it goes along it, and which way it points: 0 is straight on, -PI the other way round. */
  round = 1.75;
  speed = 0;
  nose = 0;
  private turning = 0;
  private wide = ROAD;
  private way = 1;
  private spins = 0;
  private rest = 0;
  private steer = 0;
  private puffs = 0;
  /** How much it slides, 0 to 1, and how hard the motor works. */
  slide = 0;
  motor = 0;
  private readonly car = new Group();
  private readonly shell = new Group();
  private readonly wheels: { turn: Group; roll: Group; front: boolean; side: number }[] = [];
  private readonly marks: Mesh<BufferGeometry, ShaderMaterial>;
  private next = 0;
  private clock = 0;
  private readonly last: (Vector3 | null)[] = [null, null];

  constructor() {
    this.group.position.y = -0.1;
    const shadow = new Mesh(new PlaneGeometry(0.72, 0.42).rotateX(-Math.PI / 2), new ShaderMaterial({
      transparent: true, depthWrite: false,
      vertexShader: 'varying vec2 vQ; void main(){ vQ = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec2 vQ; void main(){ vec2 d = max(abs(vQ) - vec2(0.62, 0.40), 0.0) / vec2(0.38, 0.60); gl_FragColor = vec4(0.0, 0.0, 0.02, 0.62 * pow(max(0.0, 1.0 - length(d)), 1.6)); }',
    }));
    shadow.position.y = 0.003; shadow.renderOrder = 2;
    this.car.add(this.shell, shadow);
    for (const x of AXLES) for (const side of [-1, 1]) {
      const turn = new Group(), roll = new Group();
      turn.position.set(x, HIGH, side * TRACK); turn.add(roll);
      this.wheels.push({ turn, roll, front: x > 0, side }); this.car.add(turn);
    }
    const g = new BufferGeometry(), index = new Uint16Array(MARKS * 6);
    for (let i = 0; i < MARKS; i++) index.set([0, 1, 2, 2, 1, 3].map((k) => i * 4 + k), i * 6);
    g.setIndex(new BufferAttribute(index, 1));
    g.setAttribute('position', new BufferAttribute(new Float32Array(MARKS * 12), 3).setUsage(DynamicDrawUsage));
    // When it was made, and how black it is.
    g.setAttribute('aMade', new BufferAttribute(new Float32Array(MARKS * 8).fill(-99), 2).setUsage(DynamicDrawUsage));
    this.marks = new Mesh(g, new ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uTime: { value: 0 } },
      vertexShader: `attribute vec2 aMade; uniform float uTime; varying float vBlack; void main(){ float age = (uTime - aMade.x) / ${STAY.toFixed(1)}; vBlack = aMade.y * clamp(1.0 - age * age, 0.0, 1.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: 'varying float vBlack; void main(){ if (vBlack <= 0.0) discard; gl_FragColor = vec4(0.008, 0.008, 0.012, vBlack); }',
    }));
    this.marks.frustumCulled = false; this.marks.renderOrder = 1;
    this.group.add(this.marks, this.car);
    this.show(0);
    this.loaded = this.load().catch(() => { /* not there without a connection */ });
  }

  private async load(): Promise<void> {
    const [paint, skin, env, all] = await Promise.all([photo('drift'), photo('drift-skin', false), room(), shapes('drift', PARTS.length)]);
    const look = { map: paint, roughnessMap: skin, metalnessMap: skin, roughness: 1, metalness: 1 };
    this.group.add(part(all[0].geometry, new MeshStandardMaterial(look)));
    const lacquer = new MeshPhysicalMaterial({ ...look, envMap: env, envMapIntensity: 1.1, clearcoat: 0.8, clearcoatRoughness: 0.06 }), rubber = new MeshStandardMaterial({ ...look, envMap: env, envMapIntensity: 0.9 });
    this.shell.add(part(all[1].geometry, lacquer));
    for (const w of this.wheels) { const m = part(all[2].geometry, rubber); if (w.side < 0) m.rotation.y = Math.PI; w.roll.add(m); }
  }

  /** Back to where it started, on a clean road. */
  reset(): void {
    this.round = 1.75; this.speed = this.nose = this.turning = this.spins = this.slide = this.motor = this.steer = 0; this.way = 1; this.wide = ROAD;
    const made = this.marks.geometry.attributes.aMade as BufferAttribute;
    (made.array as Float32Array).fill(-99); made.needsUpdate = true;
    this.last.fill(null);
    this.show(0);
  }

  update(dt: number, down: Vector3, _spin: Vector3, shake: number): void {
    dt = Math.min(dt, 0.05);
    this.clock += dt;
    // On the near side of the ring the car goes where the phone is tilted to.
    const tilt = Math.max(-1, Math.min(1, (Math.abs(down.x) - CALM) / (FULL - CALM) * (Math.abs(down.x) > CALM ? 1 : 0))) * -Math.sign(down.x);
    const goal = Math.sign(tilt) * Math.abs(tilt) ** 0.8 * FAST, turned = goal * this.speed < 0;
    this.speed += (goal - this.speed) * (1 - Math.exp(-dt * (turned ? 3.2 : goal ? 2.1 : 1.3)));
    if (!goal && Math.abs(this.speed) < 0.02) this.speed = 0;
    if (goal) this.way = Math.sign(goal);
    // A hard shake is a tug at the handbrake: once all the way round.
    this.rest = Math.max(0, this.rest - dt);
    if (shake > 0.55 && this.rest === 0) { this.spins -= this.way; this.rest = 1.1; }
    this.round = (this.round + (this.speed / this.wide) * dt) % (2 * Math.PI);

    const pace = Math.abs(this.speed) / FAST, out = WIDE * Math.min(1, pace) ** 1.7;
    const aim = (this.way > 0 ? -out : -Math.PI + out) + this.spins * 2 * Math.PI;
    for (let i = 0; i < 4; i++) { this.turning += ((aim - this.nose) * 62 - this.turning * 9.5) * (dt / 4); this.nose += this.turning * (dt / 4); }
    // Between the way it points and the way it goes.
    const off = this.nose - (this.speed >= 0 ? 0 : -Math.PI), slip = Math.abs(Math.sin(off)) * pace + Math.min(0.9, Math.max(0, Math.abs(this.turning) - 3) * 0.10);
    const now = Math.min(1, Math.max(0, slip - 0.10) * 1.5);
    this.slide += (now - this.slide) * (1 - Math.exp(-dt * (now > this.slide ? 16 : 7)));
    this.motor += (Math.min(1, Math.abs(tilt) * 0.55 + pace * 0.6) - this.motor) * (1 - Math.exp(-dt * 6));
    this.wide += (ROAD + 0.035 * Math.min(1, this.slide) - this.wide) * (1 - Math.exp(-dt * 5));
    const aside = Math.atan2(Math.sin(off), Math.cos(off));
    this.steer += ((pace > 0.03 ? Math.max(-0.62, Math.min(0.62, -aside * 0.75)) : 0) - this.steer) * (1 - Math.exp(-dt * 12));
    this.show(dt);
    this.burn(dt);
    this.smoke.update(dt, UP, 0.10, 2.4);
  }

  /** Smoke and black lines from the rear wheels. */
  private burn(dt: number): void {
    const { car, slide, last } = this;
    car.updateWorldMatrix(true, false);
    for (let k = 0; k < 2; k++) {
      const here = A.set(AXLES[0], 0, (k ? 1 : -1) * TRACK).applyEuler(car.rotation).add(car.position), was = last[k];
      if (slide < 0.16) { last[k] = null; continue; }
      if (!was) { last[k] = here.clone(); continue; }
      const far = here.distanceTo(was);
      if (far < 0.014) continue;
      if (far < 0.25) {
        const g = this.marks.geometry, at = g.attributes.position as BufferAttribute, made = g.attributes.aMade as BufferAttribute, i = this.next * 4;
        B.subVectors(here, was).normalize().cross(UP).multiplyScalar(0.0145);
        at.setXYZ(i, was.x - B.x, 0.0018, was.z - B.z); at.setXYZ(i + 1, was.x + B.x, 0.0018, was.z + B.z);
        at.setXYZ(i + 2, here.x - B.x, 0.0018, here.z - B.z); at.setXYZ(i + 3, here.x + B.x, 0.0018, here.z + B.z);
        for (let n = 0; n < 4; n++) made.setXY(i + n, this.clock, Math.min(0.62, slide * 0.75));
        at.needsUpdate = made.needsUpdate = true;
        this.next = (this.next + 1) % MARKS;
      }
      was.copy(here);
    }
    this.marks.material.uniforms.uTime.value = this.clock;
    this.puffs += dt * 26 * Math.max(0, slide - 0.2);
    while (this.puffs > 1) {
      this.puffs--;
      A.set(AXLES[0] - 0.03, 0.03, (Math.random() < 0.5 ? 1 : -1) * TRACK);
      car.localToWorld(A);
      B.set((Math.random() - 0.5) * 0.12, 0.05 + Math.random() * 0.08, (Math.random() - 0.5) * 0.12);
      this.smoke.puff(A, B, 0.035 + 0.02 * Math.random(), 0.17 + 0.10 * slide, 0.7 + 0.6 * Math.random());
    }
  }

  private show(dt: number): void {
    const { car, shell } = this, c = Math.cos(this.round), s = Math.sin(this.round);
    car.position.set(this.wide * c, 0, this.wide * s);
    car.rotation.y = -this.round - Math.PI / 2 + this.nose;
    // It leans out of the bend, squats as it pulls away, and trembles a little.
    const off = this.nose - (this.speed >= 0 ? 0 : -Math.PI), lean = Math.cos(off) * Math.sign(this.speed) * (Math.abs(this.speed) / FAST) * 0.05;
    shell.rotation.set(-lean, 0, this.motor * 0.012);
    shell.position.y = Math.sin(this.clock * 70) * 0.0012 * this.motor;
    const along = Math.cos(off) * Math.abs(this.speed);
    for (const w of this.wheels) {
      w.roll.rotation.z -= ((w.front ? along : Math.max(Math.abs(along), Math.abs(this.speed)) * (Math.cos(off) < 0 ? -1 : 1)) / R) * dt;
      if (w.front) w.turn.rotation.y = this.steer;
    }
  }
}
const A = new Vector3(), B = new Vector3(), UP = new Vector3(0, 1, 0);
