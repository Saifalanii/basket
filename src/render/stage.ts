import {
  AmbientLight, BoxGeometry, Color, DirectionalLight, Euler, Group, Mesh, MeshStandardMaterial, NeutralToneMapping, OrthographicCamera, PCFShadowMap, PerspectiveCamera, Quaternion, Scene, Vector2, Vector3,
  WebGLRenderer,
} from 'three';
import { TOYS } from '../toys/list.ts';
import { ToyRoom } from '../toys/toyroom.ts';
import { BALLS, HOOPS, type BallDesign, type Outfit } from '../game/progress.ts';
import { flameOf, type Flame } from '../game/ranks.ts';
import { BALL_R, CASE, GRAVITY, PLANK, RIM, RIM_R, ROOM, setAspect } from '../physics/dimensions.ts';
import type { World } from '../physics/world.ts';
import { BallView } from './ball.ts';
import type { Prize } from '../game/prizes.ts';
import { PrizesView } from './prizes.ts';
import { RescueView } from './rescue.ts';
import { Confetti } from './confetti.ts';
import { FireView } from './fire.ts';
import { HoopView } from './hoop.ts';
import { WeatherView } from './weather.ts';
import { SeaView } from './sea.ts';
import { RoomView } from './room.ts';
import { AWAY as TANK_AWAY, TABLE, TankView } from './tank.ts';
import { BOARDS, FLOORS, GLASSES, PLACES, THEMES, paintPage } from './themes.ts';
import type { Surface } from '../physics/world.ts';
import { IceView } from './ice.ts';
import { CracksView } from './cracks.ts';
import { BeachView } from './beach.ts';
import { ForestView } from './forest.ts';
import { RoofView } from './roof.ts';
import { CatView } from './cat.ts';
import { PlankView } from './plank.ts';
import { createStudioEnvironment } from './studio.ts';

const PLAIN: Outfit = { ball: 'classic', hoop: 'orange', theme: 'purple', floor: 'match', glass: 'clear', board: 'white', flame: 'orange', place: 'none' };
/** Brighter than the trophy ball, so that it shows at a glance. */
const GOLD: BallDesign = { ...BALLS.find((b) => b.id === 'gold')!, a: '#ffc21f', b: '#ffc21f', seam: '#8a4b00', metal: 0.25 };
const ORIGIN = new Vector3();
const TAN = Math.tan(Math.PI / 10);
const AWAY = new Vector3(0, 0, 40);
const STEP_BACK = 0.33;

/** How far to the right the eye goes to see the left wall: for the cat, and in the wind. */
const ASIDE = { cat: 1.3, wind: 0.4 };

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
  readonly fire = new FireView();
  readonly cracks = new CracksView();
  readonly ice = new IceView();
  readonly weather = new WeatherView();
  readonly prizes = new PrizesView();
  readonly rescue = new RescueView();
  private readonly rail = new Group();
  private readonly plank = new PlankView();
  readonly cat = new CatView();
  /** Only built for who wants them. */
  private readonly places: Record<string, BeachView | ForestView | RoofView> = {};
  private readonly water = new SeaView();
  private readonly tank = new TankView();
  /** How far the view has stepped back to show the case, 0 to 1. */
  private outside = 0;
  private outsideGoal = 0;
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
  /** The full resolution, or 0 once lowering it is known not to help. */
  private sharpest: number;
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
    this.ratio = this.sharpest = this.maxRatio;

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
    this.scene.add(this.room.group, this.ball.group, this.hoop.group, this.confetti.mesh, this.fire.mesh, this.fire.embers, this.fire.light, this.plank.group, this.cat.group, this.cat.leaves, this.cracks.group, this.ice.group, this.water.group, this.tank.group, this.prizes.group, this.rescue.group);
    this.hoop.hang(this.ice.lid);
    this.hoop.hang(this.ice.icicles);
    this.weather.frostPhoto = this.ice.frost;
    this.ball.material.emissiveIntensity = 0;
    // Two bars across the back wall, hidden behind the board where it stands.
    const steel = new MeshStandardMaterial({ color: '#d9dbe3', roughness: 0.45, metalness: 0.35 });
    for (const y of [0.3, 0.62]) {
      const bar = new Mesh(new BoxGeometry(2.12, 0.05, 0.05), steel);
      bar.position.set(0, y, -ROOM.depth + 0.045);
      bar.castShadow = bar.receiveShadow = true;
      this.rail.add(bar);
    }
    this.rail.visible = false;
    this.scene.add(this.rail);
    this.dress(PLAIN);
  }

  /** Put on everything the player has chosen. */
  dress(o: Outfit): void {
    this.setBall(o.ball);
    this.setHoop(o.hoop);
    this.setTheme(o.theme, o.floor);
    this.room.setGlass(GLASSES.find((g) => g.id === o.glass) ?? GLASSES[0]);
    this.setFlame(flameOf(o.flame));
    this.setBoard(o.board);
    this.setPlace(o.place);
  }

  /** Put the case somewhere, or back in its plain room. */
  private setPlace(id: string): void {
    if (id === this.place) return;
    this.place = id;
    const place = PLACES.find((p) => p.id === id), clear = !!place?.view.length;
    if (clear && !this.places[id]) this.scene.add((this.places[id] = id === 'forest' ? new ForestView() : id === 'roof' ? new RoofView() : new BeachView()).group);
    for (const [k, v] of Object.entries(this.places)) v.group.visible = k === id;
    this.tank.table.visible = !clear;
    this.room.setClear(clear ? place!.view : null);
  }
  private place = 'none';

  setBoard(id: string): void {
    const board = BOARDS.find((b) => b.id === id) ?? BOARDS[0];
    this.hoop.setBoard(board);
    this.room.setBoard(board);
  }

  private setBall(id: string): void {
    const design = BALLS.find((b) => b.id === id) ?? BALLS[0];
    this.ball.setDesign(design);
    this.room.setBall(design.a);
  }
  private setHoop(id: string): void { this.hoop.setDesign(HOOPS.find((h) => h.id === id) ?? HOOPS[0]); }

  /** The golden ball of Power Play. */
  gild(on: boolean): void {
    if (on !== this.gilded) this.ball.gild(this.gilded = on, GOLD);
  }
  private powerReady = false;
  private gilded: boolean | null = false;

  showPrizes(prizes: readonly Prize[], dt: number): void { this.prizes.update(prizes, dt); }

  /** Have everything ready that can turn up during a round of Power Play. */
  preparePower(): void {
    if (this.powerReady) return;
    this.powerReady = true;
    this.gilded = null;
    this.gild(false);
    this.prizes.prepare();
    this.weather.prepare(this.renderer, this.camera);
    // Shown once out of sight, so that no phone has to stop and think the first time.
    this.ball.gild(true, BALLS[0]);
    this.cat.leaves.visible = true;
    for (const g of [...this.prizes.group.children, this.cat.group, this.rescue.group, ...this.rescue.group.children]) g.visible = true;
    this.renderer.compile(this.scene, this.camera);
    for (const g of this.prizes.group.children) g.visible = false;
    this.rescue.stop();
    this.cat.stop();
    this.cat.leaves.visible = false;
    this.gilded = null;
    this.gild(false);
  }

  /** The ball falls into the water, which puts its fire out. */
  splash(at: Vector3): void { this.water.splash(at.x, at.z); this.fire.goal = 0; }

  /** The rail the hoop slides along. */
  setRail(on: boolean): void { this.rail.visible = on; }

  /** Set up, or take down, the diving board and the water under it, in a case on a table. Either way the glass is whole again. */
  setPlank(on: boolean): void {
    this.plank.group.visible = this.water.group.visible = on;
    this.outsideGoal = on ? 1 : 0;
    if (on) this.tank.group.visible = true;
    this.room.setSea(on);
    this.room.setBroken(false);
    this.cracks.reset();
  }

  smash(point: Vector3): void {
    this.cracks.smash(point);
    this.room.setBroken(true);
    this.shakeVel.y -= 3;
  }

  /** The fire, and the light it throws on the ball. */
  setFlame(flame: Flame): void {
    this.fire.setFlame(flame);
    this.ball.material.emissive.set(flame.body);
  }

  private setTheme(id: string, floorId: string): void {
    const t = THEMES.find((x) => x.id === id) ?? THEMES[0];
    const floor = FLOORS.find((x) => x.id === floorId) ?? FLOORS[0];
    if (`${t.id} ${floor.id}` === this.theme) return;
    this.theme = `${t.id} ${floor.id}`;
    this.room.setTheme(t, floor);
    this.plank.setColour(t.button);
    this.tank.setColours(t.out[1], t.out[2]);
    paintPage(t);
  }
  private theme = '';

  /** Small pictures of every ball, taken with the game's own renderer, for the locker. */
  portraits(ids: string[]): Record<string, string> {
    const { pictures } = this, missing = BALLS.filter((b) => ids.includes(b.id) && !(b.id in pictures));
    if (!missing.length) return pictures;
    const px = 168;
    const { renderer } = this;
    const view = new BallView(renderer, 512);
    const scene = new Scene();
    scene.background = new Color('#3d1090');
    scene.environment = this.scene.environment;
    scene.environmentIntensity = this.scene.environmentIntensity;
    const key = new DirectionalLight('#ffffff', 1.9);
    key.position.set(-1.2, 2.6, 2.4);
    scene.add(view.group, key, new AmbientLight('#f4eaff', 1.45));
    const camera = new OrthographicCamera(-BALL_R, BALL_R, BALL_R, -BALL_R, 0, 4);
    camera.position.z = 2;
    const turn = new Quaternion().setFromEuler(new Euler(0.35, 0.5, 0.25));
    const out = document.createElement('canvas');
    out.width = out.height = px;
    const ctx = out.getContext('2d')!;
    const ratio = renderer.getPixelRatio();
    const autoUpdate = renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate = false;
    renderer.setPixelRatio(1);
    renderer.setSize(px, px, false);
    for (const b of missing) {
      view.setDesign(b);
      view.update(ORIGIN, turn, 0);
      renderer.render(scene, camera);
      ctx.drawImage(renderer.domElement, 0, 0, px, px);
      pictures[b.id] = out.toDataURL('image/jpeg', 0.9);
    }
    renderer.shadowMap.autoUpdate = autoUpdate;
    renderer.setPixelRatio(ratio);
    view.dispose();
    this.resize(this.width, this.height);
    return pictures;
  }
  private pictures: Record<string, string> = {};

  // ---- toys: they share the renderer, and the game waits meanwhile ----

  private toyroom: ToyRoom | null = null;
  get toys(): ToyRoom {
    const t = (this.toyroom ??= new ToyRoom(this.renderer, this.scene.environment));
    const { wall, panel } = THEMES.find((x) => x.id === this.theme.split(' ')[0]) ?? THEMES[0];
    t.paint(wall[1], wall[0], panel);
    t.resize(this.width / this.height);
    return t;
  }

  /** Pictures of toys, for the shelf. */
  toyPictures(ids: string[]): Record<string, string> {
    const { toys, renderer } = this, wide = 320, high = 340;
    const out = document.createElement('canvas');
    out.width = wide; out.height = high;
    const pictures: Record<string, string> = {}, ratio = renderer.getPixelRatio();
    renderer.setPixelRatio(1);
    renderer.setSize(wide, high, false);
    for (const { id } of TOYS) {
      if (!ids.includes(id)) continue;
      toys.open(id);
      toys.serve(0.7, 1, true);
      toys.settle();
      toys.resize(wide / high);
      toys.render();
      out.getContext('2d')!.drawImage(renderer.domElement, 0, 0);
      pictures[id] = out.toDataURL('image/jpeg', 0.88);
    }
    toys.close();
    renderer.setPixelRatio(ratio);
    this.resize(this.width, this.height);
    return pictures;
  }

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
    this.toyroom?.resize(this.width / this.height);
  }

  impact(surface: Surface, normal: Vector3, speed: number): void {
    this.ball.hit(normal, speed);
    const k = Math.min(1, speed / 11);
    this.shakeVel.addScaledVector(normal, -k * (surface === 'shell' ? 1.6 : 0.8));
    if (surface === 'rim') this.hoop.hit(speed);
  }

  private jolt = 0;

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
    // Struck by lightning it trembles where it hangs, and the last sparks go out as it falls.
    const { frozen } = world;
    this.jolt = frozen > 0 ? 1 : Math.max(0, this.jolt - dt * 3.5);
    if (frozen > 0) { this.ballPos.x += (Math.random() - 0.5) * 0.014; this.ballPos.y += (Math.random() - 0.5) * 0.014; }
    this.weather.struck = this.jolt > 0 ? { at: this.ballPos, power: this.jolt } : null;
    this.ball.update(this.ballPos, this.ballRot, dt);

    // Light the rim and the floor ring while the ball is straight above the hoop.
    const b = this.ballPos;
    const over = b.y > RIM.y + 0.05 && Math.hypot(b.x - RIM.x, b.z - RIM.z) < RIM_R - BALL_R * 0.35;
    this.lined += ((over ? 1 : 0) - this.lined) * (1 - Math.exp(-dt * 22));
    this.hoop.update(dt, this.lined, world.rim);
    const { room } = this;
    room.raised = world.springy && b.x < PLANK.tip && Math.abs(b.z - PLANK.mid) < PLANK.z ? PLANK.stand + 0.03 - this.plank.dip(b.x) : world.springy ? world.water : 0;
    room.under = !world.lost;
    this.water.update(dt, world.water);
    room.update(this.rescue.showing ? AWAY : b, this.lined, dt);
    this.plank.update(b.x, world.sunk, dt, world.drowned);
    this.cracks.update(dt, world.field);
    this.ice.update(dt, world.field);
    this.confetti.update(dt, world.field);

    this.tilt.x += (world.field.x / GRAVITY - this.tilt.x) * ease;
    this.tilt.y += (world.field.z / GRAVITY - this.tilt.y) * ease;
    this.shakeVel.addScaledVector(this.shake, -420 * dt).multiplyScalar(Math.exp(-dt * 17));
    this.shake.addScaledVector(this.shakeVel, dt);
    this.outside += (this.outsideGoal - this.outside) * (1 - Math.exp(-dt * 5));
    if (Math.abs(this.outsideGoal - this.outside) < 0.002) this.outside = this.outsideGoal;
    this.cat.update(dt);
    room.setHole(this.cat.cut, this.cat.open);
    this.tank.group.visible = this.outside > 0;
    this.tank.update();
    this.places[this.place]?.update(dt, CASE.deep * this.outside);
    room.setFoot(this.outside > 0 ? ROOM.floor - CASE.deep * this.outside + 0.05 : -99);
    this.placeCamera();
    this.rubFog(b);
    this.fire.update(b, world.field, this.camera, dt);
    // The ball waits out of sight while fate decides.
    this.ball.group.visible = !this.rescue.showing;
    this.rescue.update(dt);
    this.ball.material.emissiveIntensity = this.fire.heat * 0.9;
    this.renderer.render(this.scene, this.camera);
    this.weather.render(this.renderer, this.camera, dt);
  }

  /** A ball that rolls on the front glass wipes it. That plane is the screen itself. */
  private rubFog(b: Vector3): void {
    const { fog } = this.weather;
    if (!fog.any || b.z < -BALL_R - 0.03) return;
    fog.shape = this.height / this.width;
    const high = ROOM.top - this.base, x = b.x / ((high * this.width) / this.height) + 0.5, y = (b.y - this.base) / high;
    fog.wipe(x, y, x, y, 0.05);
  }

  /** A finger on the glass, in parts of the screen from its bottom left. Gives the strength of a cut through the cookie. */
  swipe(x: number, y: number, at: number, fresh: boolean): number | null {
    const high = ROOM.top - this.base;
    return this.rescue.trace((x - 0.5) * ((high * this.width) / this.height), this.base + y * high, at, fresh, this.camera.position);
  }

  private placeCamera(): void {
    const { look, wind } = this.cat, out = this.outside, back = 1 + (TANK_AWAY - 1) * out;
    const half = ((ROOM.top - this.base) / 2) * back;
    const wide = (half * this.width) / this.height;
    const dist = half / TAN;
    const eyeX = this.tilt.x * 1.1 + this.shake.x + ASIDE.cat * look + ASIDE.wind * wind * (1 - look);
    const eyeY = 1.8 + this.tilt.y * 0.8 + this.shake.y;
    const near = 0.5;
    const k = near / dist;
    const cam = this.camera;
    cam.position.set(eyeX, eyeY, dist);
    cam.updateMatrixWorld();
    // While the view is moved up it also steps back, so the hoop stays below the phone's clock.
    const zoom = 1 + this.slide * STEP_BACK;
    const low = this.base - (CASE.deep + TABLE) * out - this.slide - (zoom - 1) * (this.lift + this.slide); // the panel's edge stays where it is
    cam.projectionMatrix.makePerspective((-wide * zoom - eyeX) * k, (wide * zoom - eyeX) * k, (low + 2 * half * zoom - eyeY) * k, (low - eyeY) * k, near, 20);
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  }

  /** Trade resolution for frame rate on phones that run hot. */
  adapt(frameSeconds: number): void {
    if (frameSeconds > 0.2) return;
    this.slowFrames = frameSeconds > 1 / 48 ? this.slowFrames + 1 : Math.max(0, this.slowFrames - 0.5);
    this.fastFrames = frameSeconds < 1 / 57 ? this.fastFrames + 1 : 0;
    if (this.slowFrames > 45 && this.ratio <= 1.25 && this.sharpest > 1.25) {
      // Drawing less did not help, so the phone itself limits the rate (Low Power Mode does).
      // There is nothing to gain, so be sharp again and stay so.
      this.ratio = this.maxRatio = this.sharpest;
      this.sharpest = 0;
      this.resize(this.width, this.height);
    } else if (this.slowFrames > 45 && this.ratio > 1.25 && this.sharpest) {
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
