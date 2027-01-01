import { Color, CustomBlending, InstancedMesh, LinearFilter, Matrix4, Mesh, OneFactor, OneMinusSrcAlphaFactor, PlaneGeometry, PointLight, Quaternion, ShaderMaterial, TextureLoader, Vector2, Vector3, type Camera, type Texture } from 'three';
import type { Flame } from '../game/ranks.ts';
import { BALL_R } from '../physics/dimensions.ts';

const N = 12;
const LIFE = 0.46;
const EMBERS = 26;
/** The film: this many frames, in rows of eight, a loop at this many a second. See public/fire/CREDITS.md. */
const FRAMES = 48;
const FPS = 30;
const GLOW = 1.6;

/** Colours leave the shaders already multiplied by their cover, so light can add to what is behind. */
const LIT = { transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor } as const;

/**
 * Flames for a hot streak. The flame is the path the ball has just taken, lifted by its own
 * heat, so it stands up from a resting ball and streams behind a shot. What burns inside that
 * shape is a film of real fire, in grey, coloured by how bright it is.
 */
export class FireView {
  readonly mesh: Mesh<PlaneGeometry, ShaderMaterial>;
  readonly embers: InstancedMesh<PlaneGeometry, ShaderMaterial>;
  /** Fire casts no shadow: it lights the floor, the wall and the hoop. The dark one takes their light. */
  readonly light = new PointLight('#fff', 0, 2.2, 1.4);
  private glow = 1;
  private readonly bits = Array.from({ length: EMBERS }, () => ({ p: new Vector3(), v: new Vector3(), life: 0, span: 1, size: 0, sway: 0 }));
  private readonly trail = Array.from({ length: N }, () => new Vector3());
  private readonly points = Array.from({ length: N }, () => new Vector3());
  private readonly dir = new Vector2(0, 1);
  private since = 0;
  private level = 0;
  private due = 0;
  private next = 0;
  /** 0 is out, 1 is the biggest flame. */
  goal = 0;
  /** The flame's moving picture, once it is here. It is large, so the phone is given it before the first flame. */
  readonly film: Promise<Texture>;

  constructor() {
    let come: (t: Texture) => void;
    this.film = new Promise((r) => (come = r));
    const film = new TextureLoader().load('./fire/fire.webp', (t) => come(t));
    film.generateMipmaps = false; film.minFilter = LinearFilter;
    const colours = { uEdge: { value: new Color() }, uBody: { value: new Color() }, uHeart: { value: new Color() }, uDark: { value: 0 } };
    const material = new ShaderMaterial({
      ...LIT,
      uniforms: { ...colours, uPoints: { value: this.points }, uFilm: { value: film }, uFrame: { value: 0 }, uDir: { value: this.dir }, uLevel: { value: 0 } },
      vertexShader: 'varying vec2 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: /* glsl */ `
        varying vec2 vP;
        uniform vec3 uPoints[${N}]; // xy on this plane, z = radius
        uniform vec3 uEdge, uBody, uHeart;
        uniform float uLevel, uDark;
        uniform sampler2D uFilm; uniform float uFrame; uniform vec2 uDir;
        float still_(float f, vec2 uv) { uv = clamp(uv, 0.01, 0.99); return texture2D(uFilm, (vec2(mod(f, 8.0), ${FRAMES / 8 - 1}.0 - floor(f / 8.0)) + uv) / vec2(8.0, ${FRAMES / 8}.0)).r; }
        float film(vec2 uv, float later) { float f = mod(floor(uFrame) + later, ${FRAMES}.0); return mix(still_(f, uv), still_(mod(f + 1.0, ${FRAMES}.0), uv), fract(uFrame)); }
        void main() {
          // h: 1 on the flame's spine, 0 at its edge. along: 0 at the ball, 1 at the tip.
          float best = -9.0, along = 0.0, climb = 0.0, run = 0.0;
          for (int i = 0; i < ${N - 1}; i++) {
            vec2 a = uPoints[i].xy, b = uPoints[i + 1].xy - a, q = vP - a;
            float l2 = max(dot(b, b), 1e-6), l = sqrt(l2), t = clamp(dot(q, b) / l2, 0.0, 1.0);
            float r = mix(uPoints[i].z, uPoints[i + 1].z, t);
            float h = (r - length(q - b * t)) / uPoints[0].z;
            if (r > 0.002 && h > best) { best = h; along = 1.0 - r / uPoints[0].z; climb = run + l * t; }
            run += l;
          }
          // Most of the box is empty air. There is no flame and no glow this far out, and under -0.25 no flame: the film is not looked at.
          if (best <= -0.8) discard;
          float light = 0.0;
          if (best > -0.25) {
          vec2 q = (vP - uPoints[0].xy) / ${BALL_R.toFixed(3)};
          // The film stands the way the flame does.
          vec2 at = vec2(q.x * uDir.y - q.y * uDir.x, dot(q, uDir));
          vec2 uv = vec2(at.x / 3.4 + 0.5, (at.y + 1.5) / 4.6);
          // Two layers of the same film, half a loop apart and one of them mirrored, close the biggest gaps.
          light = max(film(uv, 0.0), 0.85 * film(vec2(1.0 - uv.x, uv.y * 0.9), ${FRAMES / 2}.0));
          vec2 rim = smoothstep(vec2(0.0), vec2(0.06), uv) * smoothstep(vec2(0.0), vec2(0.06), 1.0 - uv);
          light = pow(light, 1.5) * rim.x * rim.y;
          }
          // Towards the edge and the tip only the brightest sheets are left, so it frays by itself.
          float need = 1.05 * (1.0 - smoothstep(-0.25, 0.45, best)) + 0.34 * smoothstep(0.15, 0.95, along);
          float cover = smoothstep(0.0, 0.42, light - need);
          float heat = clamp(light - 0.22 * along, 0.0, 1.0) * (0.35 + 0.65 * cover);
          vec3 c = mix(uEdge, uBody, smoothstep(0.04, 0.44, heat));
          c = mix(c, uHeart, smoothstep(0.46, 0.95, heat));
          c = mix(c, mix(uHeart, vec3(1.0), 0.6), smoothstep(0.92, 1.1, heat) * (1.0 - uDark));
          float halo = 0.22 * uLevel * pow(clamp(1.0 + best / 0.8, 0.0, 1.0), 2.4) * (1.0 - smoothstep(0.05, 0.45, along));
          float a = cover;
          if (a + halo < 0.004) discard;
          gl_FragColor = vec4(mix(uBody, c, step(0.004, cover)), 1.0);
          #include <colorspace_fragment>
          gl_FragColor = vec4(gl_FragColor.rgb * (a + halo * (1.0 - a) * (1.0 - uDark)), a * mix(0.88, 1.0, uDark) + halo * mix(0.35, 0.9, uDark) * (1.0 - a));
        }`,
    });
    this.mesh = new Mesh(new PlaneGeometry(1, 1), material);
    this.mesh.renderOrder = 5;

    this.embers = new InstancedMesh(new PlaneGeometry(1, 1), new ShaderMaterial({
      ...LIT, uniforms: colours,
      // The matrix holds only place and size; its spare corner carries how much life is left.
      vertexShader: 'varying vec2 vQ; varying float vLife; void main(){ vQ = position.xy * 2.0; vLife = instanceMatrix[0][1]; vec3 c = instanceMatrix[3].xyz; gl_Position = projectionMatrix * viewMatrix * vec4(c + position * instanceMatrix[0][0], 1.0); }',
      fragmentShader: /* glsl */ `
        varying vec2 vQ; varying float vLife;
        uniform vec3 uEdge, uBody, uHeart; uniform float uDark;
        void main() {
          float d = length(vQ);
          float dot_ = 1.0 - smoothstep(0.30, 0.42, d), glow = pow(max(0.0, 1.0 - d), 2.0) * 0.5;
          float fade = smoothstep(0.0, 0.35, vLife);
          gl_FragColor = vec4(mix(mix(uBody, uHeart, smoothstep(0.3, 0.9, vLife)), uEdge, uDark), 1.0);
          #include <colorspace_fragment>
          gl_FragColor = vec4(gl_FragColor.rgb * (dot_ + glow * (1.0 - dot_)), dot_) * fade;
        }`,
    }), EMBERS);
    this.embers.renderOrder = 5;
    for (const m of [this.mesh, this.embers]) { m.frustumCulled = false; m.visible = false; }
  }

  get heat(): number { return this.level; }

  setFlame(f: Flame): void {
    const u = this.mesh.material.uniforms;
    u.uEdge.value.set(f.edge); u.uBody.value.set(f.body); u.uHeart.value.set(f.heart);
    u.uDark.value = f.dark ? 1 : 0;
    this.light.color.set(f.dark ? '#ffffff' : f.body);
    this.glow = f.dark ? -GLOW * 0.6 : GLOW;
  }

  /** Under water it goes out, and it is back when the ball leaves the water. */
  update(ball: Vector3, field: Vector3, camera: Camera, dt: number, wet = false): void {
    const goal = wet ? 0 : this.goal;
    this.level += (goal - this.level) * (1 - Math.exp(-dt * (wet ? 16 : goal > this.level ? 9 : 6)));
    const lit = this.level > 0.02;
    if (lit && !this.mesh.visible) this.trail.forEach((p) => p.copy(ball));
    this.mesh.visible = lit;
    UP.copy(field).normalize().negate();
    this.throwEmbers(ball, lit, dt);
    if (!lit) { this.light.intensity = 0; return; }

    const step = LIFE / (N - 1);
    this.since += dt;
    while (this.since >= step) { this.since -= step; const last = this.trail.pop()!; this.trail.unshift(last.copy(this.trail[0])); }
    this.trail[0].copy(ball);
    for (let i = 1; i < N; i++) this.trail[i].addScaledVector(UP, 1.5 * dt);

    // Flatten the path onto the ball's own depth, as the eye sees it.
    const eye = camera.position;
    const size = 0.55 + 0.45 * this.level;
    let path = 0;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (let i = 0; i < N; i++) {
      const p = this.trail[i];
      const k = (ball.z - eye.z) / (p.z - eye.z);
      if (i > 0) path += p.distanceTo(this.trail[i - 1]);
      // A fast shot would draw a very long flame, so distance burns it out as well as time.
      const age = i === 0 ? 0 : Math.min(1, Math.max((i - 1 + this.since / step) / (N - 2), path / (0.62 + 0.28 * this.level)));
      const r = BALL_R * (1 + 0.3 * size) * Math.pow(Math.max(0, 1 - age), 0.72) * k * Math.min(1, this.level * 4);
      this.points[i].set(eye.x + (p.x - eye.x) * k, eye.y + (p.y - eye.y) * k, r);
      const wide = r + BALL_R * 1.05;
      x0 = Math.min(x0, this.points[i].x - wide); x1 = Math.max(x1, this.points[i].x + wide);
      y0 = Math.min(y0, this.points[i].y - wide); y1 = Math.max(y1, this.points[i].y + wide);
    }
    this.mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, ball.z);
    this.mesh.scale.set(x1 - x0, y1 - y0, 1);
    const u = this.mesh.material.uniforms;
    u.uLevel.value = this.level;
    const t0 = u.uFrame.value * (2 * Math.PI) / FRAMES;
    this.light.intensity = this.glow * this.level * (1 + 0.1 * Math.sin(t0 * 5) + 0.07 * Math.sin(t0 * 13));
    this.light.position.copy(ball).addScaledVector(UP, BALL_R * 0.8);
    u.uFrame.value = (u.uFrame.value + dt * FPS) % FRAMES;
    const t = this.points[4], o = this.points[0], lx = t.x - o.x, ly = t.y - o.y, l = Math.hypot(lx, ly);
    if (l > 0.02) { const k = 1 - Math.exp(-dt * 18); this.dir.x += (lx / l - this.dir.x) * k; this.dir.y += (ly / l - this.dir.y) * k; this.dir.normalize(); }
  }

  private throwEmbers(ball: Vector3, lit: boolean, dt: number): void {
    const r = () => Math.random() - 0.5;
    this.due = lit ? this.due + dt * (9 + 17 * this.level) : 0;
    while (this.due >= 1) {
      this.due--;
      const b = this.bits[this.next++ % EMBERS];
      b.p.copy(ball).addScaledVector(UP, BALL_R * 0.6);
      b.p.x += r() * BALL_R * 1.7; b.p.y += r() * BALL_R; b.p.z += BALL_R * 0.3;
      b.v.copy(UP).multiplyScalar(0.9 + Math.random() * 1.3); b.v.x += r() * 0.8;
      b.life = b.span = 0.55 + Math.random() * 0.6; b.size = 0.035 + Math.random() * 0.045; b.sway = Math.random() * 6.3;
    }
    let alive = false;
    this.bits.forEach((b, i) => {
      b.life -= dt;
      const left = Math.max(0, b.life / b.span);
      if (left > 0) {
        alive = true;
        b.p.addScaledVector(b.v, dt);
        b.p.x += Math.sin(b.life * 11 + b.sway) * 0.35 * dt;
      }
      SIZE.setScalar(left > 0 ? b.size * (0.45 + 0.55 * left) : 0);
      M.compose(b.p, STILL, SIZE).elements[1] = left;
      this.embers.setMatrixAt(i, M);
    });
    this.embers.visible = alive;
    this.embers.instanceMatrix.needsUpdate = true;
  }
}
const UP = new Vector3();
const SIZE = new Vector3();
const STILL = new Quaternion();
const M = new Matrix4();
