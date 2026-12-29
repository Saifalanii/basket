import {
  Color, DirectionalLight, Euler, Group, HalfFloatType, LatheGeometry, LinearFilter, Matrix3,
  Matrix4, Mesh, MeshStandardMaterial, NoToneMapping, OrthographicCamera, PCFShadowMap, PerspectiveCamera,
  Quaternion, Scene, Vector2, Vector3, WebGLRenderTarget, WebGLRenderer,
} from 'three';
import { BALLS, HOOPS } from '../game/progress.ts';
import { GRAVITY, RIM, SHELL_R } from '../physics/dimensions.ts';
import type { World } from '../physics/world.ts';
import { BallView } from './ball.ts';
import { Dust } from './dust.ts';
import { FLOOR_Y, GlassView } from './glass.ts';
import { HoopView } from './hoop.ts';
import { createStudioEnvironment } from './studio.ts';

/**
 * Where the toy sits on screen for a given state of the interface. `size` is its
 * diameter as a share of the width, `tall` the most it may take of the height.
 */
export interface Framing { size: number; tall: number; y: number; elevation: number }

export const FRAMING: Record<'play' | 'menu' | 'results' | 'locker', Framing> = {
  play: { size: 0.95, tall: 0.47, y: -0.01, elevation: 0.27 },
  menu: { size: 0.86, tall: 0.405, y: 0.085, elevation: 0.24 },
  results: { size: 0.6, tall: 0.28, y: 0.27, elevation: 0.22 },
  locker: { size: 0.74, tall: 0.345, y: 0.27, elevation: 0.24 },
};

export class Stage {
  readonly renderer: WebGLRenderer;
  readonly ball: BallView;
  readonly hoop: HoopView;
  readonly dust = new Dust();
  readonly glass = new GlassView();
  private readonly world: World;

  private readonly scene = new Scene();
  private readonly screen = new Scene();
  private readonly flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly camera = new PerspectiveCamera(26, 1, 1, 60);
  private readonly target: WebGLRenderTarget;
  private readonly key: DirectionalLight;

  private framing: Framing = { ...FRAMING.menu };
  private goal: Framing = FRAMING.menu;
  private width = 1;
  private height = 1;
  private maxRatio: number;
  private ratio: number;
  private slowFrames = 0;
  private fastFrames = 0;

  private time = 0;
  private pulse = 0;
  private sweep = -1;
  private punch = 0;
  private punchVel = 0;
  private readonly shake = new Vector3();
  private readonly shakeVel = new Vector3();
  private readonly follow = new Vector3();
  private readonly tilt = new Vector2();
  private readonly look = new Vector3();
  private readonly ballPos = new Vector3();
  private readonly ballRot = new Quaternion();
  private readonly studioRot = new Matrix4();
  private readonly euler = new Euler();

  constructor(canvas: HTMLCanvasElement, world: World, fixedRatio?: number) {
    this.world = world;
    this.renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false, depth: false });
    this.renderer.toneMapping = NoToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;
    this.renderer.autoClear = false;
    this.maxRatio = fixedRatio ?? Math.min(2, window.devicePixelRatio || 1);
    this.ratio = this.maxRatio;

    this.target = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4, minFilter: LinearFilter, magFilter: LinearFilter });

    this.scene.environment = createStudioEnvironment(this.renderer);
    this.scene.environmentIntensity = 0.8;
    this.key = new DirectionalLight('#fff1dd', 2.5);
    this.key.position.set(-1.5, 2.6, 2.1);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(1024, 1024);
    this.key.shadow.radius = 5;
    this.key.shadow.bias = -0.0004;
    this.key.shadow.normalBias = 0.012;
    const sc = this.key.shadow.camera;
    sc.left = sc.bottom = -1.15; sc.right = sc.top = 1.15; sc.near = 1; sc.far = 6;
    this.scene.add(this.key);

    this.ball = new BallView(this.renderer);
    this.hoop = new HoopView(world.net);
    this.scene.add(this.glass.backdrop, this.glass.farWall, this.ball.group, this.hoop.group, this.dust.points, this.stand());
    this.screen.add(this.glass.composite);
    this.setBall('classic');
    this.setHoop('orange');
  }

  /** A turned collar that the sphere rests in. */
  private stand(): Group {
    const g = new Group();
    const top = -Math.sqrt(SHELL_R ** 2 - 0.4 ** 2);
    const pts: [number, number][] = [
      [0.36, FLOOR_Y + 0.01], [0.50, FLOOR_Y], [0.525, FLOOR_Y + 0.01], [0.53, FLOOR_Y + 0.04], [0.515, FLOOR_Y + 0.07],
      [0.46, top + 0.008], [0.435, top + 0.018], [0.412, top + 0.014], [0.385, top - 0.02], [0.36, FLOOR_Y + 0.04],
    ];
    const profile: Vector2[] = [];
    for (let i = 0; i < pts.length; i++) {
      const [x, y] = pts[i];
      const [nx, ny] = pts[(i + 1) % pts.length];
      for (let k = 0; k < 6; k++) profile.push(new Vector2(x + (nx - x) * (k / 6), y + (ny - y) * (k / 6)));
    }
    // Relax the corners into turned edges.
    for (let pass = 0; pass < 2; pass++) {
      const src = profile.map((p) => p.clone());
      profile.forEach((p, i) => p.copy(src[i]).multiplyScalar(2).add(src[(i + 1) % src.length]).add(src[(i + src.length - 1) % src.length]).divideScalar(4));
    }
    profile.push(profile[0].clone());
    const m = new MeshStandardMaterial({ color: '#16201f', roughness: 0.42, metalness: 0.15 });
    // Parts of the collar in front of the glass must not be seen "through" it:
    // alpha 0 tells the composite pass to leave those pixels alone.
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vStandPos;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvStandPos = position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vStandPos;')
        .replace('#include <opaque_fragment>', `#include <opaque_fragment>
          vec3 toFrag = vStandPos - cameraPosition; float reach = length(toFrag); toFrag /= reach;
          float al = -dot(cameraPosition, toFrag); float imp2 = dot(cameraPosition, cameraPosition) - al * al;
          float r2 = ${(SHELL_R * SHELL_R).toFixed(5)};
          if (imp2 > r2 || reach < al - sqrt(max(r2 - imp2, 0.0)) + 0.002) gl_FragColor.a = 0.0;`);
    };
    const mesh = new Mesh(new LatheGeometry(profile, 120), m);
    mesh.receiveShadow = false;
    g.add(mesh);
    return g;
  }

  setBall(id: string): void { this.ball.setDesign(BALLS.find((b) => b.id === id) ?? BALLS[0]); }
  setHoop(id: string): void { this.hoop.setDesign(HOOPS.find((h) => h.id === id) ?? HOOPS[0]); }
  frame(name: keyof typeof FRAMING, instant = false): void {
    this.goal = FRAMING[name];
    if (instant) this.framing = { ...this.goal };
  }

  resize(width: number, height: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.setSize(this.width, this.height, false);
    this.target.setSize(Math.round(this.width * this.ratio), Math.round(this.height * this.ratio));
  }

  // ---- reactions -------------------------------------------------------

  impact(surface: 'shell' | 'rim' | 'board', point: Vector3, normal: Vector3, speed: number): void {
    this.ball.hit(normal, speed);
    const k = Math.min(1, speed / 6);
    this.shakeVel.addScaledVector(normal, -k * (surface === 'shell' ? 0.42 : 0.2));
    if (surface === 'rim') this.hoop.hit(point, speed);
    if (surface === 'shell' && speed > 1.3) this.glass.ripple(point, 0.02 + 0.075 * k * k);
  }

  scored(perfect: boolean, big: boolean): void {
    this.hoop.scored(perfect);
    this.dust.burst(perfect || big ? 1.25 : 0.7);
    this.pulse = perfect ? 1 : 0.6;
    this.punchVel += perfect || big ? 0.5 : 0.26;
    if (perfect || big) {
      this.sweep = -1;
      this.sweeping = true;
      this.glass.ripple(new Vector3(RIM.x, RIM.y, RIM.z + 0.9), 0.05);
    }
  }
  private sweeping = false;

  // ---- frame -----------------------------------------------------------

  render(dt: number, alpha: number): void {
    const { world } = this;
    this.time += dt;
    this.ballPos.lerpVectors(world.prevPos, world.pos, alpha);
    this.ballRot.slerpQuaternions(world.prevRot, world.rot, alpha);
    this.ball.update(this.ballPos, this.ballRot, dt);
    this.hoop.update(dt);
    this.updateCamera(dt);
    this.dust.update(Math.min(dt, 0.05), this.time, this.ballPos, world.vel, world.field, this.height * this.ratio * 1.55);

    // The studio lights slide over the glass as the phone tilts.
    const lean = this.tilt;
    lean.x += (world.field.x / GRAVITY - lean.x) * (1 - Math.exp(-dt * 7));
    lean.y += (world.field.z / GRAVITY - lean.y) * (1 - Math.exp(-dt * 7));
    this.euler.set(-lean.y * 0.55, lean.x * 0.35, lean.x * 0.55);
    this.studioRot.makeRotationFromEuler(this.euler);
    (this.glass.shared.uStudioRot.value as Matrix3).setFromMatrix4(this.studioRot);

    this.pulse *= Math.exp(-dt * 2.6);
    if (this.sweeping) {
      this.sweep += dt * 2.1;
      if (this.sweep > 1.3) { this.sweeping = false; this.sweep = -1; }
    }
    this.glass.sweep = this.sweeping ? this.sweep : -1;
    this.glass.shared.uPulse.value = this.pulse;
    (this.glass.shared.uBall.value as Vector3).copy(this.ballPos);
    (this.glass.shared.uBallTint.value as Color).copy(this.ball.tint);
    this.glass.update(dt);

    const r = this.renderer;
    r.setRenderTarget(this.target);
    r.clear();
    r.render(this.scene, this.camera);
    this.glass.scene = this.target.texture;
    r.setRenderTarget(null);
    r.render(this.screen, this.flat);
  }

  private updateCamera(dt: number): void {
    const ease = 1 - Math.exp(-dt * 4.2);
    const f = this.framing;
    f.size += (this.goal.size - f.size) * ease;
    f.tall += (this.goal.tall - f.tall) * ease;
    f.y += (this.goal.y - f.y) * ease;
    f.elevation += (this.goal.elevation - f.elevation) * ease;

    this.punchVel += (-this.punch * 90 - this.punchVel * 11) * dt;
    this.punch += this.punchVel * dt;
    this.shakeVel.addScaledVector(this.shake, -420 * dt).multiplyScalar(Math.exp(-dt * 17));
    this.shake.addScaledVector(this.shakeVel, dt);
    this.follow.lerp(this.ballPos, 1 - Math.exp(-dt * 3));

    const aspect = this.width / this.height;
    const tanV = Math.tan((this.camera.fov * Math.PI) / 360);
    // Fit by width on phones, by height on wide screens.
    const half = Math.min(tanV * aspect * f.size, tanV * f.tall) * (1 + this.punch * 0.5);
    const distance = SHELL_R / Math.sin(Math.atan(half));
    const el = f.elevation + this.follow.y * 0.03 + this.tilt.y * 0.1;
    const az = this.follow.x * 0.09 + this.tilt.x * 0.12;
    const cam = this.camera;
    cam.position.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(distance);
    this.look.set(0, 0, 0).add(this.shake);
    cam.position.add(this.shake);
    cam.aspect = aspect;
    cam.lookAt(this.look);
    cam.updateProjectionMatrix();
    cam.projectionMatrix.elements[9] = -2 * f.y; // shift the toy up the screen without tilting the view
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    cam.updateMatrixWorld();

    const s = this.glass.shared;
    this.glass.centre(0.5 , 0.5 + f.y);
    (s.uViewProj.value as Matrix4).multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    (s.uInvViewProj.value as Matrix4).copy(s.uViewProj.value as Matrix4).invert();
    (s.uCam.value as Vector3).copy(cam.position);
    cam.getWorldDirection(s.uFwd.value as Vector3);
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
