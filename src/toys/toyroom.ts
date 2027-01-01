import { AmbientLight, CircleGeometry, Color, CustomBlending, DirectionalLight, Euler, Mesh, OneFactor, PerspectiveCamera, PlaneGeometry, Quaternion, Scene, ShaderMaterial, Vector3, type Texture, type WebGLRenderer } from 'three';
import { GRAVITY } from '../physics/dimensions.ts';
import { NEUTRAL_DOWN } from '../input/interpreter.ts';
import { Bottle } from './bottle.ts';
import { Juice } from './juice.ts';
import { Globe, winter } from './globe.ts';
import { jungle } from './jungle.ts';
import { Hourglass } from './hourglass.ts';
import { EightBall } from './eightball.ts';
import { Marbles } from './marbles.ts';
import { Earth } from './earth.ts';
import { Balloon } from './balloon.ts';
import { Cradle } from './cradle.ts';
import { Lava } from './lava.ts';
import { Toxic } from './toxic.ts';
import { Fuji } from './fuji.ts';
import { LondonEye } from './eye.ts';
import { MagicLamp } from './lamp.ts';
import { FrozenPenguin } from './penguin.ts';
import { Tower } from './tower.ts';
import { Pumpkin } from './pumpkin.ts';
import { Pufferfish } from './puffer.ts';
import { TinFrog } from './frog.ts';
import { Crown } from './crown.ts';
import { Drift } from './drift.ts';
import { Chain } from './chain.ts';
import { Trophy } from './trophy.ts';
import type { Toy } from './parts.ts';

import { flavourAt, type ToyId } from './list.ts';

const FOV = 26;
/** How each toy stands at first. */
const HOME: Partial<Record<ToyId, Euler>> = { bottle: new Euler(0.1, 0.42, 0.05), juice: new Euler(0, 0, Math.PI / 2), earth: new Euler(0.35, -0.25, 0), cradle: new Euler(0, 0.38, 0), penguin: new Euler(0, -0.28, 0), tower: new Euler(0, 0.32, 0), pumpkin: new Euler(0, 0.16, 0), frog: new Euler(0, -0.5, 0), crown: new Euler(0, 0.3, 0) };
const UPRIGHT = new Euler();
const MAKE: Record<ToyId, () => Toy> = {
  globe: () => new Globe(winter()), jungle: () => new Globe(jungle()), juice: () => new Juice(), bottle: () => new Bottle(),
  hourglass: () => new Hourglass(), eight: () => new EightBall(), marbles: () => new Marbles(), lava: () => new Lava(),
  earth: () => new Earth(), balloon: () => new Balloon(), cradle: () => new Cradle(), toxic: () => new Toxic(),
  fuji: () => new Fuji(), eye: () => new LondonEye(), lamp: () => new MagicLamp(), penguin: () => new FrozenPenguin(),
  tower: () => new Tower(), pumpkin: () => new Pumpkin(), puffer: () => new Pufferfish(), frog: () => new TinFrog(), crown: () => new Crown(), drift: () => new Drift(), chain: () => new Chain(), trophy: () => new Trophy(),
};
/** Half of what has to fit across and up the screen, how high the eye is (against its distance), and the height it looks at. */
const VIEW: Record<ToyId, [wide: number, tall: number, eye: number, look: number]> = {
  globe: [1.14, 1.3, 0.13, -0.13], jungle: [1.14, 1.3, 0.13, -0.13], bottle: [1.3, 1.3, 0.24, 0], juice: [0.84, 1.74, 0.13, 0.03],
  hourglass: [0.7, 1.4, 0.12, -0.08], eight: [1.14, 1.3, 0.06, -0.08], marbles: [0.8, 1.55, 0.13, -0.05], lava: [0.78, 1.84, 0.08, 0.02],
  earth: [1.12, 1.3, 0, -0.04], balloon: [1.14, 1.3, 0, 0], cradle: [1.22, 1.3, 0.2, 0], toxic: [0.86, 1.62, 0.2, 0.02],
  fuji: [1.14, 1.35, 0.27, -0.2], eye: [1.08, 1.4, 0.08, -0.02], lamp: [1.30, 1.35, 0.13, 0.12], penguin: [1.04, 1.36, 0.16, -0.12],
  tower: [0.88, 1.42, 0.10, 0.02], pumpkin: [1.10, 1.4, 0.15, -0.12], puffer: [1.06, 1.42, 0.10, -0.12], frog: [1.22, 1.42, 0.30, -0.18], crown: [1.18, 1.3, 0.22, -0.17],
  drift: [1.0, 1.3, 0.95, -0.12], chain: [0.86, 1.5, 0.02, 0.12], trophy: [1.1, 1.45, 0.25, -0.02],
};
/**
 * The light in the room for each toy: how bright the wall is, the sun and all around, and the foot it stands on, if it
 * does: how low that is and how wide. What glows by itself needs a dark room.
 */
interface Mood { wall: number; sun: number; sky: number; foot?: [y: number, wide: number, dark?: number]; stars?: boolean }
const DAY: Mood = { wall: 1, sun: 2.2, sky: 0.8 };
const MOOD: Record<ToyId, Mood> = {
  globe: { ...DAY, foot: [-1.27, 0.93] }, jungle: { ...DAY, foot: [-1.27, 0.93] }, juice: { ...DAY, foot: [-1.13, 0.47] },
  hourglass: { ...DAY, foot: [-1.05, 0.5] }, marbles: { ...DAY, foot: [-1, 0.53] }, eight: { ...DAY, foot: [-1, 0.6] },
  bottle: { ...DAY, foot: [-0.8, 0.75, 0.4] },
  lava: { wall: 0.3, sun: 0.7, sky: 0.42, foot: [-1.36, 0.515] },
  earth: { wall: 0.07, sun: 2, sky: 0.85, stars: true },
  toxic: { wall: 0.2, sun: 1.0, sky: 0.45, foot: [-1.125, 0.62] },
  fuji: { wall: 0.62, sun: 2.1, sky: 0.8, foot: [-0.99, 1.1] },
  eye: { wall: 0.24, sun: 1.5, sky: 0.75, foot: [-1.2, 1.03] },
  lamp: { wall: 0.5, sun: 2.0, sky: 0.75, foot: [-0.92, 0.42] },
  penguin: { ...DAY, foot: [-1.17, 0.9] },
  tower: { wall: 0.22, sun: 0.9, sky: 0.45, foot: [-1.28, 0.8], stars: true },
  pumpkin: { wall: 0.24, sun: 1.15, sky: 0.42, foot: [-1.17, 0.9] },
  puffer: { ...DAY, foot: [-1.25, 0.62] },
  frog: { ...DAY, foot: [-0.795, 0.86] },
  crown: { wall: 0.5, sun: 2.0, sky: 0.8, foot: [-1.14, 1.0] },
  drift: { ...DAY, foot: [-0.26, 1.24, 0.6] },
  trophy: { ...DAY, sky: 1.15, foot: [-0.86, 0.9, 0.45] },
  chain: { wall: 0.42, sun: 2.6, sky: 0.9 },
  balloon: DAY,
  cradle: { ...DAY, foot: [-0.86, 1.1, 0.6] },
};
/** Radians for a finger that crosses half the screen's width. */
const TURN = 2.6;
/** This long after the finger lets go, a globe left askew goes back on its foot. */
const ALONE = 0.25;

/** A place to hold one toy in the hand: turn it with a finger, tilt and shake it with the phone. */
export class ToyRoom {
  readonly scene = new Scene();
  readonly camera = new PerspectiveCamera(FOV, 1, 0.5, 30);
  toy: Toy | null = null;
  id: ToyId | null = null;
  private readonly renderer: WebGLRenderer;
  private readonly made: Partial<Record<ToyId, Toy>> = {};
  /** How it turns (rad/s). A finger sets it, and it runs on for a while. */
  readonly spin = new Vector3();
  private held = false;
  private alone = 0;
  /** How the toy stood when it was taken off the shelf, and whether it is on its way back to that. */
  private readonly home = new Quaternion();
  private homing = false;
  private dragged = new Vector3();
  private readonly down = new Vector3(0, -1, 0);
  private readonly slow = new Vector3(0, -1, 0);
  private readonly wall: Mesh<PlaneGeometry, ShaderMaterial>;
  private readonly shadow: Mesh<CircleGeometry, ShaderMaterial>;
  private readonly sun: DirectionalLight;
  private readonly sky = new AmbientLight('#d8d6ff', 0.85);

  constructor(renderer: WebGLRenderer, environment: Texture | null) {
    this.renderer = renderer;
    this.scene.environment = environment;
    this.scene.environmentIntensity = 0.3;
    const sun = this.sun = new DirectionalLight('#fff6ea', 2.0);
    sun.position.set(-2.4, 4.2, 3.6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.radius = 4;
    sun.shadow.normalBias = 0.015;
    Object.assign(sun.shadow.camera, { left: -1.5, right: 1.5, top: 1.5, bottom: -1.5, near: 2, far: 9 });
    const back = new DirectionalLight('#a9b8ff', 0.8);
    back.position.set(2.5, 1.5, -2.5);
    this.scene.add(sun, back, this.sky);
    this.wall = new Mesh(new PlaneGeometry(14, 22), new ShaderMaterial({
      depthWrite: false, uniforms: { uIn: { value: new Color('#8a3dff') }, uOut: { value: new Color('#3b0f97') }, uDim: { value: 1 }, uStars: { value: 0 } },
      vertexShader: 'varying vec2 vQ; void main(){ vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec2 vQ; uniform vec3 uIn, uOut; uniform float uDim, uStars; float dice(vec2 p) { return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.55); } void main(){ float d = length(vQ * vec2(1.0, 0.72) - vec2(0.0, 0.35)); gl_FragColor = vec4(mix(uIn, uOut, smoothstep(0.2, 3.4, d)) * uDim, 1.0); if (uStars > 0.0) { vec2 g = vQ * 5.5, c = floor(g); float n = dice(c); vec2 at = 0.2 + 0.6 * vec2(dice(c + 3.1), dice(c + 7.7)); gl_FragColor.rgb += step(0.72, n) * (n - 0.6) * 2.2 * smoothstep(0.035 + 0.05 * dice(c + 1.7), 0.0, length(fract(g) - at)); }\n#include <colorspace_fragment>\n}',
    }));
    this.wall.position.z = -3;
    this.wall.renderOrder = -1;
    this.scene.add(this.wall);
    // It is dark where the toy stands, and less so further out. It is drawn right after the wall, before any toy: a tilted
    // toy reaches below it, and must not be darkened by it. (What is marked transparent would come after the toy.)
    this.shadow = new Mesh(new CircleGeometry(1, 48).rotateX(-Math.PI / 2), new ShaderMaterial({
      blending: CustomBlending, blendSrcAlpha: OneFactor, depthTest: false, depthWrite: false, uniforms: { uDark: { value: 0 } },
      vertexShader: 'varying vec2 vQ; void main(){ vQ = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec2 vQ; uniform float uDark; void main(){ float away = clamp((length(vQ) - 0.5) / 0.5, 0.0, 1.0); gl_FragColor = vec4(0.03, 0.0, 0.1, uDark * pow(1.0 - away, 2.2)); }',
    }));
    this.shadow.renderOrder = -0.5;
    this.scene.add(this.shadow);
  }

  open(id: ToyId): void {
    this.close();
    const toy = (this.made[id] ??= MAKE[id]());
    this.toy = toy;
    toy.group.quaternion.copy(this.home.setFromEuler(HOME[id] ?? UPRIGHT));
    this.homing = false;
    this.id = id;
    this.scene.add(toy.group);
    if (toy.beside) this.scene.add(toy.beside);
    this.spin.set(0, 0, 0);
    this.alone = 0;
    const mood = MOOD[id], { uDim, uStars } = this.wall.material.uniforms;
    uDim.value = mood.wall; uStars.value = mood.stars ? 1 : 0;
    this.sun.intensity = mood.sun; this.sky.intensity = mood.sky;
    this.shadow.visible = !!mood.foot;
    if (mood.foot) {
      const [y, wide, dark = 0.75] = mood.foot, k = toy.group.scale.y;
      this.shadow.position.set(0.03, y * k, 0);
      this.shadow.scale.set(wide * k * 1.6, 1, wide * k * 1.6);
      this.shadow.material.uniforms.uDark.value = dark;
    }
  }

  /** Resolves when a toy can be seen as it is. */
  ready(id: ToyId): Promise<void> { return (this.made[id] ??= MAKE[id]()).loaded ?? Promise.resolve(); }

  close(): void {
    if (!this.toy) return;
    this.scene.remove(this.toy.group);
    if (this.toy.beside) this.scene.remove(this.toy.beside);
    this.toy = this.id = null;
  }

  /** Fill the juice bottle as far as `part`, with the flavour of a rank. `now` skips the pouring. */
  serve(part: number, rank: number, now = false): void { if (this.toy instanceof Juice) this.toy.serve(part, flavourAt(rank), now); }

  /** Turn it back to how it stood at first. An hourglass is turned over instead. */
  reset(): void {
    if (!this.toy || !this.id) return;
    if (this.toy.take) { this.toy.reset?.(); return; }
    this.home.setFromEuler(HOME[this.id] ?? UPRIGHT);
    if (this.toy instanceof Hourglass && this.toy.up.y > 0) this.home.copy(OVER);
    this.homing = true;
  }
  hold(on: boolean): void { this.held = on; this.homing = false; if (on) this.spin.set(0, 0, 0); this.alone = 0; }
  /** The finger moved this far, in half screen widths. */
  drag(dx: number, dy: number): void { this.dragged.x += dy * TURN; this.dragged.y += dx * TURN; }

  /** A finger on the screen, from -1 to 1 across and up it. */
  touch(what: 'down' | 'move' | 'up', x: number, y: number): void {
    if (!this.toy?.take) return;
    A.set(x, y, 0.5).unproject(this.camera).sub(this.camera.position);
    A.multiplyScalar(-this.camera.position.z / A.z).add(this.camera.position);
    this.toy.take(what, A.x, A.y);
  }

  /** `field` is the game's own gravity-and-shake, from the phone. */
  update(dt: number, field: Vector3): void {
    const { toy } = this;
    if (!toy || dt <= 0) return;
    this.down.copy(field).multiplyScalar(1 / GRAVITY).applyQuaternion(LEVEL);
    // A shake is whatever is too quick to be a tilt.
    this.slow.lerp(this.down, 1 - Math.exp(-dt * 6));
    const shake = this.shaking = Math.min(1.6, Math.max(0, A.subVectors(this.down, this.slow).length() - 0.12));

    if (toy.take) { this.dragged.set(0, 0, 0); toy.update(dt, this.down, this.spin, shake); return; }
    if (toy.turnTo && !this.held) { this.home.copy(toy.turnTo); toy.turnTo = null; this.homing = true; }
    const { quaternion } = toy.group, up = UP.copy(toy.up ?? Y).applyQuaternion(quaternion);
    if (this.held) {
      // What has a foot turns on it, as on a turntable, and tips towards you or away. The bottle turns freely.
      A.set(this.dragged.x, 0, 0).addScaledVector(toy.up ? B.copy(up).multiplyScalar(up.y < 0 ? -1 : 1) : Y, this.dragged.y);
      this.spin.lerp(A.multiplyScalar(1 / dt), 1 - Math.exp(-dt * 30));
      this.dragged.set(0, 0, 0);
    } else if (this.homing) {
      Q.copy(quaternion).invert().premultiply(this.home);
      if (Q.w < 0) Q.set(-Q.x, -Q.y, -Q.z, -Q.w);
      const left = 2 * Math.acos(Math.min(1, Q.w));
      if (left < 0.004) { this.homing = false; quaternion.copy(this.home); this.spin.set(0, 0, 0); } else this.spin.lerp(A.set(Q.x, Q.y, Q.z).normalize().multiplyScalar(Math.min(7, left * 5)), 1 - Math.exp(-dt * 14));
    } else {
      this.dragged.set(0, 0, 0);
      this.alone += dt;
      this.spin.multiplyScalar(Math.exp(-dt / 0.9));
      if (toy.up && this.alone > ALONE) {
        // Back on its foot, while it goes on turning round.
        const round = this.spin.dot(up), goal = toy.leans ? C.set(0, Math.max(0.25, Math.hypot(up.x, up.y)), up.z).normalize() : Y, way = B.crossVectors(up, goal);
        const off = Math.acos(Math.max(-1, Math.min(1, up.dot(goal))));
        if (way.lengthSq() < 1e-6) way.set(up.y < 0 ? 1 : 0, 0, 0);
        this.spin.addScaledVector(up, -round).lerp(way.normalize().multiplyScalar(Math.min(4.5, off * 4)), 1 - Math.exp(-dt * 7)).addScaledVector(up, round);
      }
    }
    const speed = this.spin.length();
    if (speed > 14) this.spin.multiplyScalar(14 / speed);
    if (speed > 1e-4) toy.group.quaternion.premultiply(Q.setFromAxisAngle(A.copy(this.spin).normalize(), Math.min(speed, 14) * dt)).normalize();
    toy.update(dt, this.down, this.spin, shake);
  }

  /** The room takes the colours of the player's theme. Snow and white letters need it dark enough, so a pale wall gives way to the panel's colour. */
  paint(light: string, dark: string, panel: string): void {
    const { uIn, uOut } = this.wall.material.uniforms, near = uIn.value as Color, far = uOut.value as Color;
    near.set(light);
    if (0.2126 * near.r + 0.7152 * near.g + 0.0722 * near.b < 0.32) far.set(dark).multiplyScalar(0.42);
    else { near.set(panel).multiplyScalar(2.6); far.set(panel).multiplyScalar(0.8); }
  }

  /** How hard the toy is being shaken, 0 to 1: for the bells, or for the size of the waves. */
  get stirred(): number { return this.toy instanceof Bottle ? Math.max(0, Math.min(1, (this.toy.upset - 1.2) / 4)) : Math.min(1, this.shaking / 1.2); }
  private shaking = 0;

  /** Lets the toy come to rest, to have its picture taken. */
  settle(): void { for (let i = 0; i < 90; i++) this.update(1 / 60, REST); }

  resize(aspect: number): void {
    // The toy fills the width of the screen, with some air beside it.
    const [wide, tall, eye, look] = VIEW[this.id ?? 'globe'];
    const z = Math.max(wide / aspect, tall) / Math.tan((FOV * Math.PI) / 360) + 0.4;
    this.camera.aspect = aspect;
    this.camera.position.set(0, z * eye, z);
    this.camera.lookAt(0, look, 0);
    this.camera.updateProjectionMatrix();
  }

  render(): void {
    const { toy, id } = this, foot = id && MOOD[id].foot;
    if (toy && foot) {
      // Tilted, it stands on the edge of its foot, which is lower than the middle.
      const tip = toy.up ? UP.copy(toy.up).applyQuaternion(toy.group.quaternion).y : 1, k = toy.group.scale.y;
      this.shadow.position.y = k * Math.min(foot[0], foot[0] * tip - foot[1] * Math.sqrt(Math.max(0, 1 - tip * tip)));
    }
    // What ice bends may be less sharp.
    this.renderer.transmissionResolutionScale = 0.8;
    this.renderer.render(this.scene, this.camera);
  }
}
const OVER = new Quaternion(0, 0, 1, 0);
const REST = NEUTRAL_DOWN.clone().multiplyScalar(GRAVITY);
const Y = new Vector3(0, 1, 0), A = new Vector3(), B = new Vector3(), C = new Vector3(), UP = new Vector3(), Q = new Quaternion();
/** How the phone is usually held counts as straight down. */
const LEVEL = new Quaternion().setFromUnitVectors(NEUTRAL_DOWN.clone().normalize(), new Vector3(0, -1, 0));
