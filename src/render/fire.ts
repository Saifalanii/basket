import { Color, InstancedMesh, Matrix4, Mesh, PlaneGeometry, Quaternion, ShaderMaterial, Vector3, type Camera, CustomBlending, OneFactor, OneMinusSrcAlphaFactor } from 'three';
import type { Flame } from '../game/ranks.ts';
import { BALL_R } from '../physics/dimensions.ts';

const N = 12;
const LIFE = 0.46;
const EMBERS = 26;

/** Colours leave the shaders already multiplied by their cover, so light can add to what is behind. */
const LIT = { transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor } as const;

/**
 * Flames for a hot streak. The flame is the path the ball has just taken, lifted by its own
 * heat, so it stands up from a resting ball and streams behind a shot. It curls and breaks into
 * tongues towards the tip, glows on what is around it and throws off embers.
 */
export class FireView {
  readonly mesh: Mesh<PlaneGeometry, ShaderMaterial>;
  readonly embers: InstancedMesh<PlaneGeometry, ShaderMaterial>;
  private readonly bits = Array.from({ length: EMBERS }, () => ({ p: new Vector3(), v: new Vector3(), life: 0, span: 1, size: 0, sway: 0 }));
  private readonly trail = Array.from({ length: N }, () => new Vector3());
  private readonly points = Array.from({ length: N }, () => new Vector3());
  private since = 0;
  private level = 0;
  private due = 0;
  private next = 0;
  /** 0 is out, 1 is the biggest flame. */
  goal = 0;

  constructor() {
    const colours = { uEdge: { value: new Color() }, uBody: { value: new Color() }, uHeart: { value: new Color() } };
    const material = new ShaderMaterial({
      ...LIT,
      uniforms: { ...colours, uPoints: { value: this.points }, uTime: { value: 0 }, uLevel: { value: 0 } },
      vertexShader: 'varying vec2 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: /* glsl */ `
        varying vec2 vP;
        uniform vec3 uPoints[${N}]; // xy on this plane, z = radius
        uniform vec3 uEdge, uBody, uHeart;
        uniform float uTime, uLevel;
        float hash(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
        float noise(vec2 p) {
          vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
        }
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
          vec2 q = (vP - uPoints[0].xy) / ${BALL_R.toFixed(3)};
          float up = climb / ${BALL_R.toFixed(3)};
          // Two layers of curl that travel up the flame; the slower one bends the faster.
          float bend = noise(vec2(q.x * 1.3 + 3.0, q.y * 0.9 - uTime * 3.2)) - 0.5;
          float big = noise(vec2(q.x * 2.1 + bend * 1.9, q.y * 0.95 - uTime * 4.6));
          float small = noise(vec2(q.x * 4.6 - bend * 2.6 + 9.0, q.y * 2.0 - uTime * 7.4));
          float lick = big * 0.66 + small * 0.34 - 0.5;
          float h = best + lick * mix(0.42, 1.25, smoothstep(0.0, 0.65, along)) - 0.10 * smoothstep(0.3, 1.0, along);
          float tip = smoothstep(0.72, 0.98, along);
          h -= tip * 0.75;

          float cover = smoothstep(0.0, 0.10, h);
          // Heat falls off towards the edge and the tip.
          float heat = clamp(h * 1.25 + small * 0.12 - along * 0.34 + uLevel * 0.06, 0.0, 1.0);
          vec3 c = mix(uEdge, uBody, smoothstep(0.03, 0.24, heat));
          c = mix(c, uHeart, smoothstep(0.38, 0.68, heat));
          c = mix(c, mix(uHeart, vec3(1.0), 0.5), smoothstep(0.72, 1.0, heat));
          float halo = 0.34 * uLevel * pow(clamp(1.0 + (best + lick * 0.25) / 0.62, 0.0, 1.0), 2.2) * (1.0 - cover) * (1.0 - smoothstep(0.35, 0.8, along));
          if (cover + halo < 0.004) discard;
          gl_FragColor = vec4(mix(uBody, c, step(0.001, cover)), 1.0);
          #include <colorspace_fragment>
          float a = cover * mix(0.86, 1.0, smoothstep(0.0, 0.3, h));
          gl_FragColor = vec4(gl_FragColor.rgb * (a + halo), a + halo * 0.55);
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
        uniform vec3 uBody, uHeart;
        void main() {
          float d = length(vQ);
          float dot_ = 1.0 - smoothstep(0.30, 0.42, d), glow = pow(max(0.0, 1.0 - d), 2.0) * 0.5;
          float fade = smoothstep(0.0, 0.35, vLife);
          gl_FragColor = vec4(mix(uBody, uHeart, smoothstep(0.3, 0.9, vLife)), 1.0);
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
  }

  update(ball: Vector3, field: Vector3, camera: Camera, dt: number): void {
    this.level += (this.goal - this.level) * (1 - Math.exp(-dt * (this.goal > this.level ? 9 : 6)));
    const lit = this.level > 0.02;
    if (lit && !this.mesh.visible) this.trail.forEach((p) => p.copy(ball));
    this.mesh.visible = lit;
    UP.copy(field).normalize().negate();
    this.throwEmbers(ball, lit, dt);
    if (!lit) return;

    const step = LIFE / (N - 1);
    this.since += dt;
    while (this.since >= step) { this.since -= step; const last = this.trail.pop()!; this.trail.unshift(last.copy(this.trail[0])); }
    this.trail[0].copy(ball);
    for (let i = 1; i < N; i++) this.trail[i].addScaledVector(UP, 1.75 * dt);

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
      const age = i === 0 ? 0 : Math.min(1, Math.max((i - 1 + this.since / step) / (N - 2), path / (0.78 + 0.4 * this.level)));
      const r = BALL_R * (1 + 0.40 * size) * Math.pow(Math.max(0, 1 - age), 0.72) * k * Math.min(1, this.level * 4);
      this.points[i].set(eye.x + (p.x - eye.x) * k, eye.y + (p.y - eye.y) * k, r);
      const wide = r + BALL_R * 1.05;
      x0 = Math.min(x0, this.points[i].x - wide); x1 = Math.max(x1, this.points[i].x + wide);
      y0 = Math.min(y0, this.points[i].y - wide); y1 = Math.max(y1, this.points[i].y + wide);
    }
    this.mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, ball.z);
    this.mesh.scale.set(x1 - x0, y1 - y0, 1);
    const u = this.mesh.material.uniforms;
    u.uTime.value = (u.uTime.value + dt) % 60;
    u.uLevel.value = this.level;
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
