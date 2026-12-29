import { Color, Mesh, PlaneGeometry, ShaderMaterial, Vector3, type Camera } from 'three';
import { BALL_R } from '../physics/dimensions.ts';

const N = 12;
const LIFE = 0.44;

/**
 * Flat paper-cut flames for a hot streak. The flame is the path the ball has just taken,
 * lifted by its own heat, so it stands up from a resting ball and streams behind a shot.
 */
export class FireView {
  readonly mesh: Mesh<PlaneGeometry, ShaderMaterial>;
  private readonly trail = Array.from({ length: N }, () => new Vector3());
  private readonly points = Array.from({ length: N }, () => new Vector3());
  private since = 0;
  private level = 0;
  /** 0 is out, 1 is the biggest flame. */
  goal = 0;

  constructor() {
    const material = new ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: {
        uPoints: { value: this.points }, uTime: { value: 0 }, uLevel: { value: 0 },
        uOuter: { value: new Color('#ff2470') }, uMid: { value: new Color('#ff8a12') }, uCore: { value: new Color('#ffe14a') },
      },
      vertexShader: 'varying vec2 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: /* glsl */ `
        varying vec2 vP;
        uniform vec3 uPoints[${N}]; // xy on this plane, z = radius
        uniform vec3 uOuter, uMid, uCore;
        uniform float uTime, uLevel;
        float hash(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
        float noise(vec2 p) {
          vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
        }
        void main() {
          float best = -9.0, along = 0.0;
          vec2 dir = vec2(0.0, 1.0);
          for (int i = 0; i < ${N - 1}; i++) {
            vec2 a = uPoints[i].xy, b = uPoints[i + 1].xy - a, q = vP - a;
            float t = clamp(dot(q, b) / max(dot(b, b), 1e-6), 0.0, 1.0);
            float r = mix(uPoints[i].z, uPoints[i + 1].z, t);
            float h = (r - length(q - b * t)) / uPoints[0].z;
            if (r > 0.002 && h > best) { best = h; along = 1.0 - r / uPoints[0].z; dir = b; }
          }
          // Tongues run along the flame and climb it.
          float len = length(dir);
          vec2 d = len > 1e-4 ? dir / len : vec2(0.0, 1.0);
          vec2 q = vP - uPoints[0].xy;
          vec2 s = vec2(dot(q, vec2(-d.y, d.x)), dot(q, d));
          float lick = noise(vec2(s.x * 11.0, s.y * 3.6 - uTime * 5.0)) * 0.68 + noise(vec2(s.x * 22.0 + 7.0, s.y * 7.0 - uTime * 8.0)) * 0.32;
          float h = best + (lick - 0.56) * mix(0.34, 0.95, smoothstep(0.0, 0.6, along));
          float e = fwidth(h) + 1e-4;
          float outer = smoothstep(-e, e, h);
          if (outer < 0.01) discard;
          vec3 c = mix(uOuter, uMid, smoothstep(-e, e, h - 0.15));
          c = mix(c, uCore, smoothstep(-e, e, h - mix(0.46, 0.38, uLevel)));
          gl_FragColor = vec4(c, outer);
          #include <colorspace_fragment>
        }`,
    });
    this.mesh = new Mesh(new PlaneGeometry(1, 1), material);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    this.mesh.renderOrder = 5;
  }

  get heat(): number { return this.level; }

  update(ball: Vector3, field: Vector3, camera: Camera, dt: number): void {
    this.level += (this.goal - this.level) * (1 - Math.exp(-dt * (this.goal > this.level ? 9 : 6)));
    const lit = this.level > 0.02;
    if (lit && !this.mesh.visible) this.trail.forEach((p) => p.copy(ball));
    this.mesh.visible = lit;
    if (!lit) return;

    const step = LIFE / (N - 1);
    this.since += dt;
    while (this.since >= step) { this.since -= step; this.trail.pop(); this.trail.unshift(new Vector3().copy(this.trail[0] ?? ball)); }
    this.trail[0].copy(ball);
    UP.copy(field).normalize().multiplyScalar(-1.55 * dt);
    for (let i = 1; i < N; i++) this.trail[i].add(UP);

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
      const age = i === 0 ? 0 : Math.min(1, Math.max((i - 1 + this.since / step) / (N - 2), path / (0.7 + 0.35 * this.level)));
      const r = BALL_R * (1 + 0.42 * size) * Math.pow(Math.max(0, 1 - age), 0.8) * k * Math.min(1, this.level * 4);
      this.points[i].set(eye.x + (p.x - eye.x) * k, eye.y + (p.y - eye.y) * k, r);
      x0 = Math.min(x0, this.points[i].x - r * 1.6); x1 = Math.max(x1, this.points[i].x + r * 1.6);
      y0 = Math.min(y0, this.points[i].y - r * 1.6); y1 = Math.max(y1, this.points[i].y + r * 1.6);
    }
    this.mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, ball.z);
    this.mesh.scale.set(x1 - x0, y1 - y0, 1);
    const u = this.mesh.material.uniforms;
    u.uTime.value = (u.uTime.value + dt) % 60;
    u.uLevel.value = this.level;
  }
}
const UP = new Vector3();
