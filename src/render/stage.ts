import {
  AmbientLight, Color, DirectionalLight, NeutralToneMapping, PCFShadowMap, PerspectiveCamera, Quaternion, Scene, Vector2, Vector3,
  WebGLRenderer,
} from 'three';
import { BALLS, HOOPS } from '../game/progress.ts';
import { BALL_R, GRAVITY, RIM, RIM_R, ROOM, setAspect } from '../physics/dimensions.ts';
import type { World } from '../physics/world.ts';
import { BallView } from './ball.ts';
import { Confetti } from './confetti.ts';
import { HoopView } from './hoop.ts';
import { RoomView } from './room.ts';
import { createStudioEnvironment } from './studio.ts';

const TAN = Math.tan(Math.PI / 10);

/**
 * The screen is the open front of the room, so the camera is built around it: the
 * plane z = 0 always fills the screen exactly, whichever way the eye moves.
 */
export class Stage {
  readonly renderer: WebGLRenderer;
  readonly ball: BallView;
  readonly hoop: HoopView;
  readonly room = new RoomView();
  readonly confetti = new Confetti();
  private readonly world: World;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera();

  private width = 1;
  private height = 1;
  /** Lowest floor for this screen, how far a panel lifts it, and the view's shift. */
  private base = ROOM.floor;
  private lift = 0;
  private liftGoal = 0;
  private slide = 0;
  private slideGoal = 0;
  private maxRatio: number;
  private ratio: number;
  private slowFrames = 0;
  private fastFrames = 0;

  private lined = 0;
  private readonly shake = new Vector3();
  private readonly shakeVel = new Vector3();
  private readonly tilt = new Vector2();
  private readonly ballPos = new Vector3();
  private readonly ballRot = new Quaternion();

  constructor(canvas: HTMLCanvasElement, world: World, fixedRatio?: number) {
    this.world = world;
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false });
    this.renderer.toneMapping = NeutralToneMapping;
    this.renderer.toneMappingExposure = 1;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;
    this.maxRatio = fixedRatio ?? Math.min(2, window.devicePixelRatio || 1);
    this.ratio = this.maxRatio;

    this.scene.background = new Color('#6418de');
    this.scene.environment = createStudioEnvironment(this.renderer);
    this.scene.environmentIntensity = 0.22;
    const sun = new DirectionalLight('#ffffff', 1.9);
    sun.position.set(-0.7, 5.2, 2.9);
    sun.target.position.set(0, 0, -1.1);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.radius = 5;
    sun.shadow.normalBias = 0.03;
    Object.assign(sun.shadow.camera, { left: -1.9, right: 1.9, top: 2.8, bottom: -2.8, near: 0.5, far: 11 });
    this.scene.add(sun, sun.target, new AmbientLight('#f4eaff', 1.45));

    this.ball = new BallView(this.renderer);
    this.hoop = new HoopView(world.net);
    this.scene.add(this.room.group, this.ball.group, this.hoop.group, this.confetti.mesh);
    this.setBall('classic');
    this.setHoop('orange');
  }

  setBall(id: string): void { this.ball.setDesign(BALLS.find((b) => b.id === id) ?? BALLS[0]); }
  setHoop(id: string): void { this.hoop.setDesign(HOOPS.find((h) => h.id === id) ?? HOOPS[0]); }

  /** Raise the floor onto a panel covering this many pixels; `slide` also moves the view up if that is not enough. */
  cover(pixels: number, instant = false, slide = false): void {
    const units = (pixels / this.height) * (ROOM.top - this.base);
    this.liftGoal = Math.max(0, Math.min(units, -0.85 - this.base));
    this.slideGoal = slide ? units - this.liftGoal : 0;
    if (instant) { this.lift = this.liftGoal; this.slide = this.slideGoal; }
  }

  resize(width: number, height: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    setAspect(this.height / this.width);
    this.base = ROOM.floor;
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.setSize(this.width, this.height, false);
  }

  impact(surface: 'shell' | 'rim' | 'board', point: Vector3, normal: Vector3, speed: number): void {
    this.ball.hit(normal, speed);
    const k = Math.min(1, speed / 11);
    this.shakeVel.addScaledVector(normal, -k * (surface === 'shell' ? 1.6 : 0.8));
    if (surface === 'rim') this.hoop.hit(point, speed);
  }

  scored(perfect: boolean, big: boolean): void {
    this.hoop.scored(perfect);
    this.confetti.burst(perfect || big ? 46 : 20);
  }

  render(dt: number, alpha: number): void {
    const { world } = this;
    const ease = 1 - Math.exp(-dt * 7);
    this.lift += (this.liftGoal - this.lift) * ease;
    this.slide += (this.slideGoal - this.slide) * ease;
    ROOM.floor = this.base + this.lift;

    this.ballPos.lerpVectors(world.prevPos, world.pos, alpha);
    this.ballRot.slerpQuaternions(world.prevRot, world.rot, alpha);
    this.ball.update(this.ballPos, this.ballRot, dt);

    // Light the rim and the floor ring while the ball is straight above the hoop.
    const b = this.ballPos;
    const over = b.y > RIM.y + 0.05 && Math.hypot(b.x - RIM.x, b.z - RIM.z) < RIM_R - BALL_R * 0.35;
    this.lined += ((over ? 1 : 0) - this.lined) * (1 - Math.exp(-dt * 22));
    this.hoop.update(dt, this.lined);
    this.room.update(b, this.lined);
    this.confetti.update(dt, world.field);

    this.tilt.x += (world.field.x / GRAVITY - this.tilt.x) * ease;
    this.tilt.y += (world.field.z / GRAVITY - this.tilt.y) * ease;
    this.shakeVel.addScaledVector(this.shake, -420 * dt).multiplyScalar(Math.exp(-dt * 17));
    this.shake.addScaledVector(this.shakeVel, dt);
    this.placeCamera();
    this.renderer.render(this.scene, this.camera);
  }

  private placeCamera(): void {
    const mid = (ROOM.top + this.base) / 2;
    const half = (ROOM.top - this.base) / 2;
    const wide = (half * this.width) / this.height;
    const dist = half / TAN;
    const eyeX = this.tilt.x * 1.1 + this.shake.x;
    const eyeY = 1.8 + this.tilt.y * 0.8 + this.shake.y;
    const near = 0.5;
    const k = near / dist;
    const cam = this.camera;
    cam.position.set(eyeX, eyeY, dist);
    cam.updateMatrixWorld();
    const y = mid - this.slide;
    cam.projectionMatrix.makePerspective((-wide - eyeX) * k, (wide - eyeX) * k, (y + half - eyeY) * k, (y - half - eyeY) * k, near, 20);
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  }

  /** Trade resolution for frame rate on phones that run hot. */
  adapt(frameSeconds: number): void {
    if (frameSeconds > 0.2) return;
    this.slowFrames = frameSeconds > 1 / 48 ? this.slowFrames + 1 : Math.max(0, this.slowFrames - 0.5);
    this.fastFrames = frameSeconds < 1 / 57 ? this.fastFrames + 1 : 0;
    if (this.slowFrames > 45 && this.ratio > 1.25) {
      this.ratio = Math.max(1.25, this.ratio - 0.25);
      this.slowFrames = 0;
      this.maxRatio = this.ratio + 0.25; // never climb back past the level that failed
      this.resize(this.width, this.height);
    } else if (this.fastFrames > 900 && this.ratio + 0.25 < this.maxRatio) {
      this.ratio += 0.25;
      this.fastFrames = 0;
      this.resize(this.width, this.height);
    }
  }
}
