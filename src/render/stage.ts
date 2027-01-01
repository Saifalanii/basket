import { BOUNCE, lit } from './bounce.ts';
import { keepWall } from '../ui/opening';
import {
  AmbientLight, BoxGeometry, Color, DirectionalLight, Euler, Group, Mesh, MeshStandardMaterial, NeutralToneMapping, OrthographicCamera, PCFShadowMap, PointLight, type Object3D, PerspectiveCamera, Quaternion, Scene, Vector2, Vector3,
  WebGLRenderer,
} from 'three';
import { TOYS } from '../toys/list.ts';
import { ToyRoom } from '../toys/toyroom.ts';
import { BALLS, HOOPS, type BallDesign, type Kind, type Outfit } from '../game/progress.ts';
import { flameOf, type Flame } from '../game/ranks.ts';
import { BALL_R, BOARD, CASE, GRAVITY, RIM, RIM_R, ROOM, setAspect, sideAt } from '../physics/dimensions.ts';
import type { World } from '../physics/world.ts';
import { BallView, loadPhoto, photoOf } from './ball.ts';
import { PartyLights } from './mirrorball.ts';
import { press, unpress } from './press.ts';
import type { Prize } from '../game/prizes.ts';
import { PrizesView } from './prizes.ts';
import { RescueView } from './rescue.ts';
import { Confetti } from './confetti.ts';
import { FireView } from './fire.ts';
import { HoopView } from './hoop.ts';
import { WeatherView } from './weather.ts';
import { SeaView } from './sea.ts';
import { GLASS_TOP, RoomView } from './room.ts';
import { AWAY_DEEP, AWAY_FLAT, TABLE, TankView } from './tank.ts';
import { BOARDS, FLOORS, GLASSES, NETS, PLACES, THEMES, WALLS, paintPage, photoOf as floorPhoto } from './themes.ts';
import { boardReady } from './skins.ts';
import type { Surface } from '../physics/world.ts';
import { loadFlat } from './flat.ts';
import { IceView } from './ice.ts';
import { CracksView } from './cracks.ts';
import { BeachView } from './beach.ts';
import { ForestView } from './forest.ts';
import { WindowView } from './window.ts';
import { IndoorsView } from './indoors.ts';
import { MoonView } from './moon.ts';
import { RoofView } from './roof.ts';
import { RuinsView } from './ruins.ts';
import { TravelView } from './travels.ts';
import { CatView } from './cat.ts';
import { createStudioEnvironment } from './studio.ts';

/** Brighter than the trophy ball, so that it shows at a glance. */
const GOLD: BallDesign = { ...BALLS.find((b) => b.id === 'gold')!, a: '#ffc21f', b: '#ffc21f', seam: '#8a4b00', metal: 0.25 };
const ORIGIN = new Vector3();
const TAN = Math.tan(Math.PI / 10);
const AWAY = new Vector3(0, 0, 40);
const STEP_BACK = 0.33;
const DOWN = new Vector3(0, -GRAVITY, 0), LEVEL = { pitch: 0, roll: 0 };
/** So far off that not even its shade falls on the glass. */
const GONE = new Vector3(0, -60, -20);
/** How a ball lies in its picture. */
const POSE = new Quaternion().setFromEuler(new Euler(0.35, 0.5, 0.25));
/** Where the camera stands for a picture of each kind of thing, what it looks at, and how wide it sees. `low`: heights are above the court. */
interface Shot { from: [number, number, number]; at: [number, number, number]; wide: number; low?: boolean }
const SHOTS: Partial<Record<Kind, Shot>> & { theme: Shot } = {
  net: { from: [0.5, 0.75, 1.9], at: [0, -0.14, RIM.z], wide: 18 },
  hoop: { from: [0.45, 1.75, 1.3], at: [0, 0.05, RIM.z], wide: 19 },
  board: { from: [0.45, 0.9, 3.2], at: [0, 0.42, BOARD.z], wide: 21 },
  ball: { from: [0.2, 0.75, 1.9], at: [0, BALL_R, -0.9], wide: 13.5, low: true },
  flame: { from: [0, 0.35, 2.6], at: [0, 0.1, -0.7], wide: 17 },
  floor: { from: [0.4, 2.3, 1.5], at: [0, 0, -1.02], wide: 31, low: true },
  theme: { from: [0.4, 1.0, 5.2], at: [0, -0.1, -1.4], wide: 27 },
};

/** How far to the right the eye goes to see the left wall: for the cat, and in the wind. */
const ALL = new Color();
const ASIDE = { cat: 1.3, wind: 0.4 };

/** Colour and strength of what falls on the toy: from above, from all around, and from a lamp or a bright thing close by. */
interface Light { sun: [string, number]; sky: [string, number]; lamp?: [colour: string, power: number, x: number, y: number, z: number]; shine: number }
const LIGHTS: Record<string, Light> = {
  none: { sun: ['#ffffff', 3.0], sky: ['#f4eaff', 0.85], shine: 0.12 },
  // Sun, blue sky in the shade, and what the sand throws back from below.
  beach: { sun: ['#fff0cf', 2.3], sky: ['#cbe4ff', 1.2], lamp: ['#ffc878', 0.7, 0, -1.2, -0.8], shine: 0.22 },
  // Sun through leaves, and green from all around.
  forest: { sun: ['#fff5cf', 2.35], sky: ['#dbe6c2', 1.2], lamp: ['#a5d04a', 0.8, 0, -1.1, -0.7], shine: 0.2 },
  // Gold from the nearest bulb, which fades into the blue of the night.
  roof: { sun: ['#ffe2b8', 0.8], sky: ['#93a6f0', 1.02], lamp: ['#ffc050', 3, 0.9, 0.9, -1.2], shine: 0.22 },
  // Hard sun and black shade: there is no air to soften it. The Earth adds a little blue.
  moon: { sun: ['#fffaf0', 3.1], sky: ['#8f9ecf', 0.3], lamp: ['#5f9dff', 2.2, 0.95, 1.3, -1.0], shine: 0.16 },
  // A low sun through dust and smoke: orange from behind, brown from all around.
  ruins: { sun: ['#ffd9ae', 1.7], sky: ['#dcb79a', 0.98], lamp: ['#ff8a3a', 1.1, 0.9, 0.5, -1.3], shine: 0.16 },
  // Neon from both sides of the street: blue all around, pink close by.
  tokyo: { sun: ['#ffe2e2', 1.3], sky: ['#ab9cf2', 1.0], lamp: ['#ff4630', 2.2, -0.9, 0.7, -1.2], shine: 0.24 },
  // The last of the day, and the lamps along the river.
  london: { sun: ['#dccdf4', 1.4], sky: ['#b0a8ea', 1.05], lamp: ['#ffb258', 2.0, -0.9, 0.7, -1.2], shine: 0.22 },
  // The sun goes down behind the dunes, and the sand glows.
  sahara: { sun: ['#ffe0b0', 2.1], sky: ['#ffcfae', 1.12], lamp: ['#ff9a4a', 1.2, 0.6, -0.9, -1.0], shine: 0.2 },
  // The last sun of the day, straight down the lane.
  paris: { sun: ['#ffcf98', 2.05], sky: ['#e9bfd6', 1.12], lamp: ['#ff9c48', 1.7, 0.9, 0.5, -1.3], shine: 0.2 },
  // The moon, and the candle in the nearest pumpkin.
  graveyard: { sun: ['#dfe8ff', 1.45], sky: ['#8fa4e6', 1.0], lamp: ['#ff8a2a', 1.1, 0.5, -0.35, -1.7], shine: 0.18 },
  // Light that has come through water: blue from all around, and thrown back from the sand.
  reef: { sun: ['#eafcff', 2.0], sky: ['#8fdcf2', 1.2], lamp: ['#50e0ff', 1.0, -0.5, 1.4, -1.0], shine: 0.24 },
  // Daylight from tall windows, thrown about by white stone.
  palace: { sun: ['#fff6e6', 1.95], sky: ['#f3f1ee', 1.3], lamp: ['#ffd98a', 0.5, -0.9, 0.9, -1.2], shine: 0.22 },
  // Grey daylight through the wet glass, and a lamp in the room.
  window: { sun: ['#fff4e6', 1.7], sky: ['#dfe6ee', 1.3], lamp: ['#ffd2a0', 0.6, 0.9, 0.6, -1.4], shine: 0.2 },
  // Morning sun through the window of the playroom, thrown back by the oak floor.
  playroom: { sun: ['#ffe0ae', 2.35], sky: ['#d3e0ea', 1.08], lamp: ['#ffae60', 1.3, -0.9, 0.5, -1.1], shine: 0.2 },
  // The moon through the bars, and the lamp in the corridor.
  cell: { sun: ['#ffe2bd', 1.55], sky: ['#98a6dc', 0.86], lamp: ['#ffa040', 3.0, -0.5, 1.0, -1.3], shine: 0.2 },
  // The sun has just come up, behind the clouds on the left. White stone throws it back.
  summit: { sun: ['#ffe3c0', 2.1], sky: ['#cfdaf0', 1.18], lamp: ['#ffb26a', 1.4, -0.9, 0.9, -1.2], shine: 0.2 },
  // Moonlight on snow, and green from the sky.
  antarctica: { sun: ['#dfecff', 1.65], sky: ['#98c2f2', 1.0], lamp: ['#3dffa0', 1.5, -0.7, 1.3, -1.2], shine: 0.24 },
};

/** As sharp as a place is drawn at most. */
const PLACE_RATIO = 1.5;

/**
 * The screen is the open front of the room, so the camera is built around it: the
 * plane z = 0 always fills the screen exactly, whichever way the eye moves.
 */
/** Places that are one picture. */
const PAINTED = new Set(['playroom', 'cell', 'summit', 'paris', 'london', 'tokyo', 'antarctica']);

export class Stage {
  readonly renderer: WebGLRenderer;
  readonly ball: BallView;
  readonly hoop: HoopView;
  readonly room = new RoomView();
  readonly confetti = new Confetti();
  readonly fire = new FireView();
  readonly ice = new IceView();
  readonly weather = new WeatherView();
  readonly prizes = new PrizesView();
  private readonly rail = new Group();
  // What only some modes need is built when it is first asked for, so that the game starts sooner. See `warmUp`.
  private cat_: CatView | null = null;
  private rescue_: RescueView | null = null;
  private cracks_: CracksView | null = null;
  private water_: SeaView | null = null;
  /** Only built for who wants them. */
  private readonly places: Record<string, BeachView | ForestView | RoofView | MoonView | RuinsView | WindowView | IndoorsView | TravelView> = {};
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
  /** Pixels at the top that belong to the phone. The case stays clear of them. */
  clear = 0;
  /** How much larger the view is than the room, so that its top is in sight. */
  private get roomy(): number { return Math.max(1, (GLASS_TOP - this.base) / (1 - (this.clear + 6) / this.height) / (ROOM.top - this.base)); }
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
    this.renderer.debug.checkShaderErrors = import.meta.env.DEV; // asking makes the game wait for each in turn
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
    this.sun = sun;
    this.scene.add(sun, sun.target, this.sky, this.bulb);
    this.shine('none');

    this.ball = new BallView(this.renderer);
    this.hoop = new HoopView(world.net);
    this.hoop.room = this.scene.environment;
    this.hoop.reflect(this.scene.environmentIntensity);
    this.scene.add(this.room.group, this.ball.group, this.hoop.group, this.confetti.mesh, this.fire.mesh, this.fire.embers, this.fire.light, this.ice.group, this.tank.group, this.prizes.group);
    this.hoop.hang(this.ice.ring);
    this.hoop.group.add(this.ice.board);
    this.weather.frostPhoto = this.ice.frost;
    lit(this.ball.material, 'ball');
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
  }

  private add<T extends { group: Group }>(view: T, ...more: Object3D[]): T { this.scene.add(view.group, ...more); return view; }
  private get water(): SeaView { return (this.water_ ??= this.add(new SeaView())); }
  get cracks(): CracksView { return (this.cracks_ ??= this.add(new CracksView())); }
  get cat(): CatView {
    if (!this.cat_) { this.cat_ = new CatView(); this.add(this.cat_, this.cat_.leaves); }
    return this.cat_;
  }
  /** The cat, if it has ever been needed. */
  get catHere(): CatView | null { return this.cat_; }
  get rescue(): RescueView {
    if (!this.rescue_) { this.rescue_ = this.add(new RescueView()); this.rescue_.onCue = (cue, level) => this.onRescueCue(cue, level); }
    return this.rescue_;
  }
  get rescueHere(): RescueView | null { return this.rescue_; }
  onRescueCue: RescueView['onCue'] = () => {};

  /** Prepare the shaders of these parts without holding up the game. */
  private prepare(...parts: Object3D[]): Promise<unknown> { return Promise.all(parts.map((p) => this.renderer.compileAsync(p, this.camera, this.scene))); }

  /** Resolves when all that shows is there, so that it can appear in one go. A slow connection is not waited for. */
  async ready(): Promise<void> {
    // These are first seen in the middle of a shot, which must not stop for them.
    const sudden = [this.fire.mesh, this.fire.embers, this.confetti.mesh];
    void this.fire.film.then((t) => this.renderer.initTexture(t));
    const all = [this.arriving, this.prepare(...this.scene.children.filter((c) => c.visible), ...sudden)];
    await Promise.race([Promise.all(all), new Promise((r) => setTimeout(r, 1800))]).catch(() => {});
    for (const part of sudden) { this.touch = { part, done: () => {} }; this.drawTouched(); }
  }

  /** Drawn once in a corner of one pixel at the next frame. Only then does a phone have everything in place. */
  private touch: { part: Object3D; done: () => void } | null = null;
  /** While the menu is up, get ready what the modes need, one thing at a time, so that none of them has to start with a pause. */
  async warmUp(calm: () => boolean): Promise<void> {
    const steps: (() => Object3D[])[] = [
      () => [this.water.group], () => [this.tank.group], () => [this.cracks.group],
      () => [this.cat.group], () => [this.cat.leaves], () => this.rescue.group.children, () => { this.room.setSea(null); return []; },
    ];
    const pause = async () => { do await new Promise((r) => setTimeout(r, 220)); while (!calm()); };
    for (const step of steps) {
      await pause();
      const parts = step();
      await this.prepare(...parts);
      for (const part of [...parts]) {
        await pause();
        await new Promise<void>((done) => { this.touch = { part, done }; });
      }
    }
    await pause();
    this.preparePower();
  }
  private drawTouched(): void {
    if (!this.touch) return;
    const { part, done } = this.touch, { renderer } = this, was: [Object3D, boolean, boolean][] = [];
    this.touch = null;
    const show = (o: Object3D, on: boolean) => { was.push([o, o.visible, o.frustumCulled]); o.visible = on; if (on) o.frustumCulled = false; };
    part.traverse((o) => show(o, true));
    // Its parent may be hidden, with other things in it that are not to be drawn now.
    if (part.parent && part.parent !== this.scene && !part.parent.visible) { for (const o of part.parent.children) if (o !== part) show(o, false); show(part.parent, true); }
    renderer.setScissor(0, 0, 1, 1);
    renderer.setScissorTest(true);
    renderer.render(this.scene, this.camera);
    renderer.setScissorTest(false);
    for (const [o, visible, culled] of was) { o.visible = visible; o.frustumCulled = culled; }
    done();
  }

  /** Put on everything the player has chosen. */
  dress(o: Outfit): void {
    this.setTheme(o.theme, o.floor);
    this.setBall(o.ball);
    this.setHoop(o.hoop);
    this.hoop.setNet(NETS.find((n) => n.id === o.net) ?? NETS[0]);
    const glass = GLASSES.find((g) => g.id === o.glass) ?? GLASSES[0];
    this.room.setGlass(glass); this.tint = glass.tint;
    this.setFlame(flameOf(o.flame));
    this.setBoard(o.board);
    this.solid = WALLS.find((w) => w.id === o.wall)?.solid ?? false;
    this.setPlace(o.place);
  }

  /** Put the case somewhere, or back in its plain room. Until the new place is complete, all stays as it is. */
  private setPlace(id: string): void {
    if (id === this.place) { this.showPlace(this.shown); return; }
    this.place = id;
    this.arriving = null;
    if (!PLACES.find((p) => p.id === id)?.view.length) { this.showPlace('none'); return; }
    if (this.arrived.has(id)) { this.showPlace(id); return; }
    let view = this.places[id];
    if (!view) {
      view = this.places[id] = this.add(id === 'forest' ? new ForestView() : id === 'roof' ? new RoofView() : id === 'moon' ? new MoonView() : id === 'ruins' ? new RuinsView() : id === 'beach' ? new BeachView() : id === 'window' ? new WindowView() : PAINTED.has(id) ? new IndoorsView(id) : new TravelView(id));
      view.group.visible = false;
    }
    this.arriving = view.loaded.then(() => this.prepare(view.group, ...(id === 'ruins' ? [this.room.group] : []))).then(() => {
      this.arrived.add(id);
      if (this.place === id) this.showPlace(id);
    }, () => { // no connection: try again when it is next chosen
      this.scene.remove(view.group);
      delete this.places[id];
      if (this.place === id) this.place = '';
    });
  }
  /** A place has much more to draw than a plain colour, so it is drawn a little less sharply. */
  private get dots(): number { return this.shown === 'none' ? this.ratio : Math.min(this.ratio, PLACE_RATIO); }

  private showPlace(id: string): void {
    const colours = PLACES.find((p) => p.id === id)?.view ?? [], clear = colours.length > 0;
    this.shown = id;
    if (this.width && this.renderer.getPixelRatio() !== this.dots) this.resize(this.width, this.height);
    for (const [k, v] of Object.entries(this.places)) v.group.visible = k === id;
    this.tank.table.visible = !clear;
    this.shine(id);
    this.room.setPlace(clear ? colours : null, this.solid);
    const behind = clear && !this.solid ? PLACES.find((p) => p.id === id) : THEMES.find((t) => t.id === this.theme.split(' ')[0]);
    document.documentElement.classList.toggle('bright', !!behind?.bright);
    void this.room.setDirty(id === 'ruins');
  }
  /** The light of the place falls on the toy as well. */
  private shine(id: string): void {
    const l = LIGHTS[id] ?? LIGHTS.none;
    BOUNCE.uBounce.value = l === LIGHTS.none ? 1 : 0;
    this.sun.color.set(l.sun[0]); this.sun.intensity = l.sun[1];
    this.sky.color.set(l.sky[0]); this.sky.intensity = l.sky[1];
    const [colour, power, x, y, z] = l.lamp ?? ['#ffffff', 0, 0, 0, 0];
    this.bulb.color.set(colour); this.bulb.intensity = power; this.bulb.position.set(x, y, z);
    this.scene.environmentIntensity = l.shine;
    this.hoop?.reflect(l.shine); // the first time there is none yet
  }
  private readonly sun: DirectionalLight;
  private readonly sky = new AmbientLight();
  /** A lamp close by. It is always there, though mostly out: lights that come and go make every shader anew. */
  private readonly bulb = new PointLight('#ffffff', 0, 0, 1.6);

  /** What is chosen, what shows, and what is on its way. */
  private place = 'none';
  private shown = 'none';
  private solid = false;
  private arriving: Promise<unknown> | null = null;
  private readonly arrived = new Set<string>();

  setBoard(id: string): void {
    const board = BOARDS.find((b) => b.id === id) ?? BOARDS[0];
    this.hoop.setBoard(board);
    this.room.setBoard(board);
    this.boardColour.set(board.colour);
  }

  /** What the court, the wall and the board throw back, with the light that is there now. */
  private glow(ball: Vector3): void {
    const { sun, sky, room } = this, { uCourtLit, uWallLit, uBoardLit, uBallAt, uGroundAt } = BOUNCE;
    const from = (out: Color, own: Color, share: number) => out.copy(sun.color).multiplyScalar(sun.intensity * share).add(ALL.copy(sky.color).multiplyScalar(sky.intensity * 0.8)).multiply(own);
    from(uCourtLit.value, room.courtColour, 0.79);
    if (room.walled) from(uWallLit.value, room.wallColour, 0.6); else uWallLit.value.set(0);
    from(uBoardLit.value, this.boardColour, 0.6);
    uBallAt.value.set(ball.x, ball.y, ball.z, BALL_R); uGroundAt.value = ROOM.floor;
  }
  private readonly boardColour = new Color('#ffffff');

  private setBall(id: string): void {
    const design = BALLS.find((b) => b.id === id) ?? BALLS[0];
    this.ball.setDesign(design);
    this.party = id === 'disco';
    this.ball.mirror?.setRoom(THEMES.find((x) => x.id === this.theme.split(' ')[0])?.wall[1] ?? '#8f3bff');
    if (this.party && !this.lights) this.scene.add((this.lights = new PartyLights()).mesh);
    this.room.setBall(design.glow ? new Color(design.glow) : new Color(design.a).lerp(new Color(design.b), 0.4));
  }
  /** The mirror ball is out, and throws its light about. */
  private party = false;
  private lights: PartyLights | null = null;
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
    void loadFlat();
    void this.ice.load().then(() => this.renderer.compile(this.scene, this.camera));
    const { cat, rescue } = this;
    this.weather.prepare(this.renderer, this.camera);
    // Shown once out of sight, so that no phone has to stop and think the first time.
    this.ball.gild(true, BALLS[0]);
    cat.leaves.visible = true;
    for (const g of [...this.prizes.group.children, cat.group, rescue.group, ...rescue.group.children]) g.visible = true;
    this.renderer.compile(this.scene, this.camera);
    for (const g of this.prizes.group.children) g.visible = false;
    rescue.stop();
    cat.stop();
    cat.leaves.visible = false;
    this.gilded = null;
    this.gild(false);
  }

  /** The ball falls into the water, which puts its fire out. */
  /** Where something is on the screen: from the left and from the top, 0 to 1. */
  seen(at: Vector3): [x: number, y: number] {
    const { x, y } = this.spot.copy(at).project(this.camera);
    return [(x + 1) / 2, (1 - y) / 2];
  }
  private readonly spot = new Vector3();

  /** One rolls through High Tide, to the right or to the left. */
  wave(way: number): void { this.water_?.wave(way); }
  splash(at: Vector3, speed: number, stays = false): void { this.water_?.splash(at.x, at.z, Math.max(0.15, Math.min(1, (speed - 4) / 9)), stays); }

  /** The rail the hoop slides along. */
  setRail(on: boolean): void { this.rail.visible = on; }

  /** Show the court as a glass case that stands on something, with water in it or as it is; or fill the screen with it. The glass is whole again. */
  setCase(kind: 'water' | 'court' | null): void {
    const wet = kind === 'water';
    if (wet || this.water_) this.water.group.visible = wet;
    if (kind === 'court') this.cracks.reset(); else this.cracks_?.reset();
    this.outsideGoal = kind ? 1 : 0;
    if (kind) { this.tank.group.visible = true; CASE.foot = wet ? CASE.deep : CASE.shallow; }
    this.room.setSea(wet);
    this.fallen = null;
    this.room.collapse(false);
    unpress();
    this.hoop.fall(null);
  }

  smash(point: Vector3): void {
    this.cracks.smash(point, !this.room.walled);
    this.cracks.dye(this.tint);
    this.fallen = 0;
    this.shakeVel.y -= 3;
  }
  private tint: string | null | undefined;
  /** Seconds since the case fell apart. */
  private fallen: number | null = null;
  /** The hoop hits the court. */
  onCrash: () => void = () => {};
  private comeDown(dt: number): void {
    if (this.fallen === null) return;
    const was = this.fallen, t = (this.fallen += dt), land = this.hoop.lands;
    if (was < land && t >= land) { this.shakeVel.y -= 5; this.onCrash(); }
    this.hoop.fall(t);
    const k = Math.min(1, Math.max(0, t - 0.1) / 0.95) ** 2;
    this.room.collapse(true, k);
    // The ground gives way under what falls on it: the wall, or only the board where there is no wall.
    if (this.room.walled) press(sideAt(-ROOM.depth) - 0.03, GLASS_TOP - ROOM.floor, -ROOM.depth, ROOM.floor - 0.03, (Math.PI / 2) * k);
    else if (t >= land) press(0.85, 1.25, BOARD.z, ROOM.floor + 0.05 - BOARD.halfDepth, -this.hoop.group.rotation.x);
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
    this.tank.setColours(t.out[1], t.out[2]);
    paintPage(t); keepWall(t.wall, t.bright);
  }
  private theme = '';

  /** Small pictures of every ball, taken with the game's own renderer, for the locker. */
  portraits(ids: string[]): Record<string, string> {
    const { pictures } = this;
    let missing = BALLS.filter((b) => ids.includes(b.id) && !(b.id in pictures));
    // Those with a photograph on them wait for it.
    for (const b of missing) if (b.photo && !photoOf(b)) { missing = missing.filter((x) => x !== b); void loadPhoto(b).then(() => this.onPortrait(), () => {}); }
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
  /** One more picture can be taken now. */
  onPortrait: () => void = () => {};

  /** Whether a photograph can be taken now: only of a dry case in one piece. */
  get posing(): boolean { return this.outside === 0 && this.outsideGoal === 0 && this.fallen === null; }

  /**
   * Photographs of things where they belong in the game, square and this many pixels wide. `as` is everything else
   * that is worn. The place is left out, so that only the thing itself draws the eye.
   */
  async stills(kind: Kind, ids: string[], as: Outfit, pixels: number): Promise<Record<string, string>> {
    // What is painted with a photograph needs that first.
    await Promise.all(ids.map((id) => new Promise<void>((done) => {
      const ball = BALLS.find((b) => b.id === id), floor = FLOORS.find((f) => f.id === id), board = BOARDS.find((b) => b.id === id);
      const wait = () => { setTimeout(done, 4000); };
      if (kind === 'ball' && ball?.photo && !photoOf(ball)) { wait(); void loadPhoto(ball).then(done, done); }
      else if (kind === 'floor' && floor?.photo && !floorPhoto(floor, done)) wait();
      else if (kind === 'board' && board?.art && !boardReady(board, done)) wait();
      else done();
    })));
    const made: Record<string, string> = {};
    if (!this.posing) return made;
    const { renderer, fire, hoop, room, scene, world } = this, ratio = renderer.getPixelRatio(), shot = SHOTS[kind] ?? SHOTS.theme;
    const out = document.createElement('canvas');
    out.width = out.height = pixels;
    const at = new Vector3(...shot.at), camera = new PerspectiveCamera(shot.wide, 1, 0.3, 30);
    camera.position.set(...shot.from);
    if (shot.low) { at.y += ROOM.floor; camera.position.y += ROOM.floor; }
    at.x += RIM.x; camera.position.x += RIM.x; // it may have slid aside
    camera.lookAt(at);
    camera.updateMatrixWorld();
    // The net hangs still in its picture, and swings on afterwards.
    const { net } = world, swinging = [net.pos.slice(), net.prev.slice()];
    net.hang();
    const aside = [this.confetti.mesh, this.prizes.group, this.ice.ring, this.ice.board, this.cat_?.group, this.rescue_?.group, this.lights?.mesh, this.rail, fire.mesh, fire.embers]
      .filter((o): o is NonNullable<typeof o> => !!o?.visible);
    for (const o of aside) o.visible = false;
    // From here the end of the glass can be seen, which in the game is off the screen. So the case gets its foot.
    const { tank } = this, deep = CASE.foot;
    CASE.foot = CASE.shallow;
    tank.update();
    tank.group.visible = true;
    room.setFoot(ROOM.floor - CASE.foot + 0.05);
    const { goal } = fire;
    renderer.setPixelRatio(1);
    renderer.setSize(pixels, pixels, false);
    for (const id of ids) {
      this.dress({ ...as, place: 'none', wall: 'theme', [kind]: id });
      const shown = kind === 'ball' || kind === 'flame';
      room.setHole(0, false);
      room.update(shown ? at : GONE, 0, 0);
      hoop.update(0, 0, LEVEL);
      hoop.group.visible = !shown && kind !== 'floor';
      this.ball.group.visible = shown;
      this.ball.material.emissiveIntensity = 0;
      this.ball.update(at, POSE, 0);
      if (kind === 'flame') {
        fire.goal = 1;
        for (let i = 0; i < 70; i++) fire.update(at, DOWN, camera, 1 / 60);
        this.ball.material.emissiveIntensity = 0.9;
      }
      renderer.render(scene, camera);
      out.getContext('2d')!.drawImage(renderer.domElement, 0, 0);
      made[id] = out.toDataURL('image/jpeg', 0.9);
    }
    if (kind === 'flame') { fire.goal = 0; for (let i = 0; i < 90; i++) fire.update(at, DOWN, camera, 1 / 30); }
    fire.goal = goal;
    hoop.group.visible = true;
    net.pos.set(swinging[0]); net.prev.set(swinging[1]);
    CASE.foot = deep;
    tank.group.visible = false;
    room.setFoot(-99);
    for (const o of aside) if (o !== fire.mesh && o !== fire.embers) o.visible = true;
    this.dress(as);
    renderer.setPixelRatio(ratio);
    this.resize(this.width, this.height);
    this.render(0, 1);
    return made;
  }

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
  toyPictures(ids: string[], sharp = 1): Record<string, string> {
    const { toys, renderer } = this, wide = 320 * sharp, high = 340 * sharp;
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
    const units = (pixels / this.height) * (ROOM.top - this.base) * this.roomy;
    this.liftGoal = Math.max(0, Math.min(units, -0.85 - this.base));
    this.slideGoal = slide ? units - this.liftGoal : 0;
    if (instant) { this.lift = this.liftGoal; this.slide = this.slideGoal; }
  }

  resize(width: number, height: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    setAspect(this.height / this.width);
    this.base = ROOM.floor;
    this.renderer.setPixelRatio(this.dots);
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

  scored(perfect: boolean): void {
    this.hoop.scored(perfect);
    if (perfect) this.confetti.burst(36);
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
    this.ball.limp = world.limp;
    this.ball.update(this.ballPos, this.ballRot, dt);

    // Light the rim and the floor ring while the ball is straight above the hoop.
    const b = this.ballPos;
    const over = b.y > RIM.y + 0.05 && Math.hypot(b.x - RIM.x, b.z - RIM.z) < RIM_R - BALL_R * 0.35;
    this.lined += ((over ? 1 : 0) - this.lined) * (1 - Math.exp(-dt * 22));
    this.glow(b);
    this.comeDown(dt);
    this.hoop.update(dt, this.lined, world.rim);
    const { room } = this;
    room.raised = world.springy ? world.water : 0;
    room.under = !world.open && !world.drowned;
    this.water_?.update(dt, world.water);
    room.update(this.rescue_?.showing ? AWAY : b, this.lined, dt);
    this.cracks_?.update(dt);
    this.ice.update(dt, world.field);
    this.confetti.update(dt, world.field);

    this.tilt.x += (world.field.x / GRAVITY - this.tilt.x) * ease;
    this.tilt.y += (world.field.z / GRAVITY - this.tilt.y) * ease;
    this.shakeVel.addScaledVector(this.shake, -420 * dt).multiplyScalar(Math.exp(-dt * 17));
    this.shake.addScaledVector(this.shakeVel, dt);
    this.outside += (this.outsideGoal - this.outside) * (1 - Math.exp(-dt * 5));
    if (Math.abs(this.outsideGoal - this.outside) < 0.002) this.outside = this.outsideGoal;
    this.cat_?.update(dt, world.pos);
    room.setHole(this.cat_?.cut ?? 0, this.cat_?.open ?? false);
    this.tank.group.visible = this.outside > 0;
    this.tank.update();
    this.places[this.shown]?.update(dt, CASE.foot * this.outside);
    room.setFoot(this.outside > 0 ? ROOM.floor - CASE.foot * this.outside + 0.05 : -99);
    this.placeCamera();
    this.rubFog(b);
    this.fire.update(b, world.field, this.camera, dt, world.springy && b.y < ROOM.floor + world.water + 0.1);
    this.lights?.update(this.party && !this.gilded && this.fallen === null && !this.rescue_?.showing && world.limp === 0, b, dt, this.room.walled, !world.springy);
    // The ball waits out of sight while fate decides.
    this.ball.group.visible = !this.rescue_?.showing;
    this.rescue_?.update(dt);
    this.ball.material.emissiveIntensity = this.fire.heat * 0.9;
    this.drawTouched();
    this.renderer.render(this.scene, this.camera);
    this.weather.render(this.renderer, this.camera, dt);
  }

  /** A ball that rolls on the front glass wipes it. That plane is the screen itself. */
  private rubFog(b: Vector3): void {
    const { fog } = this.weather;
    if (!fog.any || b.z < -BALL_R - 0.03) return;
    fog.shape = this.height / this.width;
    const { low, high } = this.view, x = b.x / ((high * this.width) / this.height) + 0.5, y = (b.y - low) / high;
    fog.wipe(x, y, x, y, 0.05);
  }

  /** A finger on the glass, in parts of the screen from its bottom left. Gives the strength of a cut through the cookie. */
  swipe(x: number, y: number, at: number, fresh: boolean): number | null {
    const { low, high } = this.view;
    return this.rescue.trace((x - 0.5) * ((high * this.width) / this.height), low + y * high, at, fresh, this.camera.position);
  }

  /** A finger on one of the balloons, in parts of the screen from its bottom left. */
  pick(x: number, y: number): boolean {
    const { low, high } = this.view;
    return this.rescue.pick((x - 0.5) * ((high * this.width) / this.height), low + y * high, this.camera.position);
  }

  /** What the screen shows at the front glass, from its lower edge up. */
  private readonly view = { low: ROOM.floor, high: ROOM.top - ROOM.floor };
  private placeCamera(): void {
    const look = this.cat_?.look ?? 0, wind = this.cat_?.wind ?? 0, out = this.outside, back = 1 + (CASE.foot === CASE.deep ? AWAY_DEEP : AWAY_FLAT) * out;
    const foot = this.base - (CASE.foot + TABLE) * out;
    const half = Math.max((ROOM.top - this.base) * back, (GLASS_TOP - foot) / (1 - (this.clear + 6) / this.height)) / 2;
    this.view.low = foot; this.view.high = 2 * half;
    const wide = (half * this.width) / this.height;
    const dist = half / TAN;
    // Behind an open sheet the case is small, and the room around it would slide too far.
    const calm = 1 - 0.6 * Math.min(1, this.slide * 2);
    const eyeX = this.tilt.x * 1.1 * calm + this.shake.x + ASIDE.cat * look + ASIDE.wind * wind * (1 - look);
    const eyeY = 1.8 + this.tilt.y * 0.8 + this.shake.y;
    const near = 0.5;
    const k = near / dist;
    const cam = this.camera;
    cam.position.set(eyeX, eyeY, dist);
    cam.updateMatrixWorld();
    // While the view is moved up it also steps back, so the hoop stays below the phone's clock.
    const zoom = 1 + this.slide * STEP_BACK;
    const low = foot - this.slide - (zoom - 1) * (this.lift + this.slide); // the panel's edge stays where it is
    cam.projectionMatrix.makePerspective((-wide * zoom - eyeX) * k, (wide * zoom - eyeX) * k, (low + 2 * half * zoom - eyeY) * k, (low - eyeY) * k, near, 20);
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  }

  /** Trade resolution for frame rate on phones that run hot. It only gets sharper again when `calm`, for the change itself takes a moment. */
  adapt(frameSeconds: number, calm = true): void {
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
    } else if (calm && this.fastFrames > 900 && this.ratio + 0.25 < this.maxRatio) {
      this.ratio += 0.25;
      this.fastFrames = 0;
      this.resize(this.width, this.height);
    }
  }
}
