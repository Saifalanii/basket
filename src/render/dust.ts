import {
  BufferAttribute, BufferGeometry, Color, CustomBlending, DynamicDrawUsage, OneFactor, Points, ShaderMaterial, Vector3, ZeroFactor,
} from 'three';
import { BALL_R, CHAMBER_R, RIM } from '../physics/dimensions.ts';

const COUNT = 90;

/**
 * Glitter suspended in the chamber, a nod to the water inside the original toy.
 * It drifts, follows gravity lazily, and is dragged along in the ball's wake.
 * On a basket the same flecks catch the light; nothing is spawned.
 */
export class Dust {
  readonly points: Points<BufferGeometry, ShaderMaterial>;
  private readonly p = new Float32Array(COUNT * 3);
  private readonly v = new Float32Array(COUNT * 3);
  private readonly lit = new Float32Array(COUNT);

  constructor() {
    const seed = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      seed[i] = Math.random();
      const r = 0.93 * Math.cbrt(Math.random());
      const a = Math.random() * Math.PI * 2;
      const c = Math.random() * 2 - 1;
      const s = Math.sqrt(1 - c * c);
      this.p.set([r * s * Math.cos(a), r * c, r * s * Math.sin(a)], i * 3);
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(this.p, 3).setUsage(DynamicDrawUsage));
    g.setAttribute('lit', new BufferAttribute(this.lit, 1).setUsage(DynamicDrawUsage));
    g.setAttribute('seed', new BufferAttribute(seed, 1));
    this.points = new Points(g, new ShaderMaterial({
      transparent: true, depthWrite: false,
      blending: CustomBlending, blendSrc: OneFactor, blendDst: OneFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor,
      uniforms: { uTime: { value: 0 }, uScale: { value: 1 }, uTint: { value: new Color(1, 0.8, 0.5) } },
      vertexShader: /* glsl */ `
        attribute float lit; attribute float seed;
        uniform float uTime, uScale;
        varying float vGlow; varying float vLit;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          // Each fleck tumbles, so it only flashes now and then.
          float turn = sin(uTime * (0.7 + seed * 1.9) + seed * 40.0 + position.y * 9.0);
          float flash = pow(max(turn, 0.0), 14.0);
          vLit = lit;
          vGlow = 0.10 + 0.9 * flash + lit * (0.6 + 1.6 * abs(turn));
          gl_PointSize = uScale * (0.010 + 0.008 * seed + lit * 0.012) / -mv.z;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uTint; varying float vGlow; varying float vLit;
        void main() {
          float r = length(gl_PointCoord - 0.5) * 2.0;
          float a = smoothstep(1.0, 0.25, r);
          gl_FragColor = vec4(mix(vec3(1.0, 0.97, 0.9), uTint * 2.2, min(vLit, 1.0) * 0.7) * vGlow * a, 0.0);
        }`,
    }));
    this.points.frustumCulled = false;
  }

  /** Light up flecks near the hoop and send them outwards and down. */
  burst(strength: number): void {
    for (let i = 0; i < COUNT; i++) {
      const k = i * 3;
      const dx = this.p[k] - RIM.x, dy = this.p[k + 1] - RIM.y, dz = this.p[k + 2] - RIM.z;
      const d = Math.hypot(dx, dy, dz) + 0.05;
      const near = Math.exp(-d * 1.1) * strength;
      this.lit[i] = Math.min(1.4, this.lit[i] + near * 1.9);
      const push = (near * 1.5) / d;
      this.v[k] += dx * push; this.v[k + 1] += dy * push + near * 0.5; this.v[k + 2] += dz * push;
    }
  }

  update(dt: number, time: number, ball: Vector3, vel: Vector3, field: Vector3, pixelScale: number): void {
    const { p, v, lit } = this;
    const drag = Math.exp(-dt * 1.7);
    for (let i = 0; i < COUNT; i++) {
      const k = i * 3;
      const dx = p[k] - ball.x, dy = p[k + 1] - ball.y, dz = p[k + 2] - ball.z;
      const d = Math.hypot(dx, dy, dz);
      const wake = Math.exp(-((d / 0.24) ** 2)) * Math.min(1, dt * 9);
      const wob = 0.05 * dt;
      v[k] = (v[k] + (vel.x * 0.75 - v[k]) * wake + field.x * 0.006 * dt + Math.sin(time * 0.5 + i) * wob) * drag;
      v[k + 1] = (v[k + 1] + (vel.y * 0.75 - v[k + 1]) * wake + (field.y * 0.004 + 0.03) * dt + Math.cos(time * 0.4 + i * 2.1) * wob) * drag;
      v[k + 2] = (v[k + 2] + (vel.z * 0.75 - v[k + 2]) * wake + field.z * 0.006 * dt + Math.sin(time * 0.3 + i * 1.3) * wob) * drag;
      p[k] += v[k] * dt; p[k + 1] += v[k + 1] * dt; p[k + 2] += v[k + 2] * dt;
      if (d < BALL_R + 0.01) {
        const s = (BALL_R + 0.01) / (d || 1);
        p[k] = ball.x + dx * s; p[k + 1] = ball.y + dy * s; p[k + 2] = ball.z + dz * s;
      }
      const r = Math.hypot(p[k], p[k + 1], p[k + 2]);
      const limit = CHAMBER_R * 0.96;
      if (r > limit) for (let c = 0; c < 3; c++) { p[k + c] *= limit / r; v[k + c] *= 0.5; }
      lit[i] *= Math.exp(-dt * 1.15);
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.lit.needsUpdate = true;
    this.points.material.uniforms.uTime.value = time;
    this.points.material.uniforms.uScale.value = pixelScale;
  }
}
