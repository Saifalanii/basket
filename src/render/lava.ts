import {
  BufferGeometry, CustomBlending, Float32BufferAttribute, DoubleSide, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, OneFactor, OneMinusSrcAlphaFactor, PlaneGeometry, ShaderMaterial, Vector3,
} from 'three';
import { MAT, ROOM, sideAt } from '../physics/dimensions.ts';

const NOISE = /* glsl */ `
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }`;
const LIT = { transparent: true, depthWrite: false, side: DoubleSide, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor } as const;
const DROPS = 26;

/** What the glass shows of its depth: a strip along the front and round both corners, going straight down. */
function face(): BufferGeometry {
  const r = 0.27, x = 0.985, line: [number, number][] = [[-sideAt(-1), -1], [-x, -r]];
  for (let i = 1; i <= 8; i++) { const t = i / 8; line.push([-x + r * t * t, -r * (1 - t) ** 2]); }
  line.push(...line.map(([a, b]): [number, number] => [-a, b]).reverse());
  const at: number[] = [], uv: number[] = [], index: number[] = [];
  let run = 0;
  line.forEach(([a, b], i) => {
    if (i) run += Math.hypot(a - line[i - 1][0], b - line[i - 1][1]);
    at.push(a, 0, b, a, -DEEP, b); uv.push(run, 0, run, DEEP);
    if (i) { const k = 2 * i; index.push(k - 2, k - 1, k, k, k - 1, k + 1); }
  });
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(at, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  return g;
}
const DEEP = 1.6;

/** Lava in place of the court: plates of crust drifting on a glowing melt, with flames standing on it. */
export class LavaView {
  readonly group = new Group();
  private readonly u = { uTime: { value: 0 }, uHit: { value: new Vector3(0, 0, 9) } };
  private readonly drops: InstancedMesh<PlaneGeometry, ShaderMaterial>;

  constructor(ground: BufferGeometry) {
    const melt = new Mesh(ground, new ShaderMaterial({
      uniforms: this.u,
      vertexShader: 'varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        uniform float uTime; uniform vec3 uHit; varying vec2 vP;
        ${NOISE}
        void main() {
          vec2 q = vP * 3.1 + vec2(uTime * 0.05, uTime * 0.09);
          q += 0.55 * vec2(noise(vP * 2.3 + uTime * 0.16), noise(vP * 2.3 - uTime * 0.13 + 7.0));
          // Distance to the seam between the two nearest plates.
          vec2 cell = floor(q), f = fract(q); float a = 9.0, b = 9.0, id = 0.0;
          for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
            vec2 g = vec2(float(x), float(y)); float h = hash(cell + g);
            vec2 o = 0.5 + 0.38 * sin(uTime * (0.25 + 0.3 * h) + 6.283 * vec2(h, fract(h * 17.3)));
            float d = length(g + o - f);
            if (d < a) { b = a; a = d; id = h; } else if (d < b) b = d;
          }
          float rough = noise(vP * 17.0) * 0.6 + noise(vP * 41.0) * 0.4;
          float breath = 0.5 + 0.5 * sin(uTime * 0.9 + id * 40.0);
          float seam = b - a + (rough - 0.5) * 0.13;
          float heat = 1.0 - smoothstep(0.03, 0.34 + 0.16 * breath, seam);
          float d = distance(vP, uHit.xy), ring = uHit.z * 1.1;
          float wave = exp(-pow((d - ring) * 9.0, 2.0)) * exp(-uHit.z * 1.6) + 0.9 * exp(-d * d * 14.0) * exp(-uHit.z * 1.1);
          heat = clamp(heat + wave, 0.0, 1.25);
          vec3 crust = mix(vec3(0.20, 0.035, 0.05), vec3(0.42, 0.07, 0.05), rough * 0.75 + 0.25 * breath);
          vec3 c = mix(crust, vec3(0.86, 0.13, 0.03), smoothstep(0.02, 0.35, heat));
          c = mix(c, vec3(1.0, 0.44, 0.04), smoothstep(0.35, 0.72, heat));
          c = mix(c, vec3(1.0, 0.85, 0.28), smoothstep(0.78, 1.08, heat));
          gl_FragColor = vec4(c, 1.0);
        }`,
    }));

    const front = new Mesh(face(), new ShaderMaterial({
      side: DoubleSide, uniforms: this.u,
      vertexShader: 'varying vec2 vQ; void main() { vQ = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        uniform float uTime; varying vec2 vQ;
        ${NOISE}
        void main() {
          float deep = vQ.y;
          vec2 q = vec2(vQ.x * 2.6, deep * 3.4 + uTime * 0.12);
          q += 0.6 * vec2(noise(q * 0.9 + uTime * 0.10), noise(q * 1.1 - uTime * 0.08 + 5.0));
          float n = noise(q) * 0.6 + noise(q * 2.3 + 3.0) * 0.4;
          // Hottest just under the crust, cooling downwards.
          float heat = 0.92 - deep * 0.62 + (n - 0.5) * 0.9;
          vec3 c = mix(vec3(0.42, 0.05, 0.04), vec3(0.90, 0.16, 0.03), smoothstep(0.1, 0.45, heat));
          c = mix(c, vec3(1.0, 0.46, 0.05), smoothstep(0.45, 0.8, heat));
          c = mix(c, vec3(1.0, 0.82, 0.28), smoothstep(0.85, 1.15, heat));
          float lip = 0.022 + 0.018 * noise(vec2(vQ.x * 9.0, 1.0));
          c = mix(vec3(0.24, 0.04, 0.05), c, smoothstep(lip, lip + 0.02, deep));
          gl_FragColor = vec4(c, 1.0);
        }`,
    }));

    // Where flames stand: along the sides, the back and beside the trampoline, never on it.
    const spots: [number, number, number][] = [];
    const rnd = (i: number) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
    for (let i = 0; i < 11; i++) for (const s of [-1, 1]) {
      const k = spots.length, z = -0.1 - (i / 10) * (ROOM.depth - 0.2);
      const x = MAT.x + 0.1 + rnd(k) * (sideAt(z) - MAT.x - 0.2);
      spots.push([s * x, z, (0.3 + 0.26 * rnd(k + 50)) * (z > -0.4 ? 0.62 : 1)]);
    }
    for (let i = 0; i < 6; i++) spots.push([(i / 5 - 0.5) * 1.7, -ROOM.depth + 0.1, 0.36 + 0.2 * rnd(i + 90)]);
    spots.sort((a, b) => a[1] - b[1]); // far ones first
    const flames = new InstancedMesh(new PlaneGeometry(1, 1).translate(0, 0.5, 0), new ShaderMaterial({
      ...LIT, uniforms: this.u,
      vertexShader: 'attribute float aSeed; varying vec2 vQ; varying float vS; void main() { vQ = vec2(position.x * 2.0, position.y); vS = aSeed; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        uniform float uTime; varying vec2 vQ; varying float vS;
        ${NOISE}
        void main() {
          float t = uTime * 1.5 + vS * 50.0, y = vQ.y;
          float x = vQ.x + (noise(vec2(vS * 9.0, y * 1.8 - t * 1.1)) - 0.5) * 1.1 * y;
          float n = noise(vec2(x * 2.4 + vS * 20.0, y * 2.6 - t * 1.7)) * 0.65 + noise(vec2(x * 5.0, y * 5.5 - t * 2.6)) * 0.35;
          float tall = 0.62 + 0.38 * noise(vec2(t * 0.55, vS * 30.0));
          float body = (1.0 - y / tall) * 0.95 - abs(x) * (0.85 + y * 0.9) + (n - 0.5) * 0.85 * (0.25 + y);
          float cover = smoothstep(0.0, 0.10, body) * smoothstep(0.0, 0.10, 1.0 - abs(vQ.x));
          if (cover < 0.01) discard;
          vec3 c = mix(vec3(0.90, 0.13, 0.03), vec3(1.0, 0.46, 0.05), smoothstep(0.04, 0.26, body));
          c = mix(c, vec3(1.0, 0.86, 0.32), smoothstep(0.30, 0.62, body));
          float a = cover * 0.92 * smoothstep(-0.02, 0.10, y);
          gl_FragColor = vec4(c * a, a);
        }`,
    }), spots.length);
    flames.geometry.setAttribute('aSeed', new InstancedBufferAttribute(new Float32Array(spots.map((_, i) => rnd(i + 200))), 1));
    spots.forEach(([x, z, h], i) => flames.setMatrixAt(i, new Matrix4().makeScale(h * 0.62, h, 1).setPosition(x, 0, z)));
    flames.renderOrder = 4;

    // Its light on the panel behind.
    const glow = new Mesh(new PlaneGeometry(2 * sideAt(-ROOM.depth) - 0.08, 1.1).translate(0, 0.55, 0), new ShaderMaterial({
      ...LIT, uniforms: this.u,
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform float uTime; varying vec2 vUv; void main() { float a = pow(1.0 - vUv.y, 2.2) * (0.62 + 0.07 * sin(uTime * 7.0) * sin(uTime * 4.3)); gl_FragColor = vec4(vec3(1.0, 0.36, 0.06) * a, a * 0.75); }',
    }));
    glow.position.z = -ROOM.depth + 0.012;
    glow.renderOrder = 1;

    // Thrown up where the ball goes in.
    this.drops = new InstancedMesh(new PlaneGeometry(1, 1), new ShaderMaterial({
      ...LIT, uniforms: this.u,
      vertexShader: /* glsl */ `
        attribute vec4 aGo; uniform vec3 uHit; varying vec2 vQ; varying float vHot;
        void main() {
          float t = uHit.z; vQ = position.xy * 2.0; vHot = 1.0 - t / 1.1;
          vec3 at = vec3(uHit.x + aGo.x * t, 0.04 + aGo.y * t - 6.5 * t * t, uHit.y + aGo.z * t);
          float s = at.y > 0.0 && t < 1.1 ? aGo.w * (0.5 + 0.5 * vHot) : 0.0;
          vec4 p = viewMatrix * modelMatrix * vec4(at, 1.0); p.xy += position.xy * s;
          gl_Position = projectionMatrix * p;
        }`,
      fragmentShader: 'varying vec2 vQ; varying float vHot; void main() { float d = length(vQ); float a = 1.0 - smoothstep(0.7, 0.95, d); gl_FragColor = vec4(mix(vec3(0.9, 0.16, 0.03), vec3(1.0, 0.82, 0.3), smoothstep(0.9, 0.1, d) * (0.4 + 0.6 * vHot)) * a, a); }',
    }), DROPS);
    this.drops.geometry.setAttribute('aGo', new InstancedBufferAttribute(new Float32Array(Array.from({ length: DROPS }, (_, i) => {
      const a = rnd(i + 300) * 6.283, out = 0.3 + rnd(i + 330) * 0.9;
      return [Math.cos(a) * out, 2 + rnd(i + 360) * 2.6, Math.sin(a) * out, 0.035 + rnd(i + 390) * 0.07];
    }).flat()), 4));
    this.drops.renderOrder = 5;

    for (const m of [flames, this.drops]) m.frustumCulled = false;
    this.group.add(melt, front, glow, flames, this.drops);
    this.group.visible = false;
  }

  /** Something falls in. */
  splash(x: number, z: number): void { this.u.uHit.value.set(x, z, 0); }

  /** `level` is how high it stands over the court. */
  update(dt: number, level: number): void {
    if (!this.group.visible) return;
    this.group.position.y = ROOM.floor + level;
    this.u.uTime.value = (this.u.uTime.value + dt) % 600;
    this.u.uHit.value.z = Math.min(9, this.u.uHit.value.z + dt);
    this.drops.visible = this.u.uHit.value.z < 1.2;
  }
}
