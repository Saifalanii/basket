import { Color, DynamicDrawUsage, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, PlaneGeometry, ShaderMaterial, Vector3 } from 'three';

interface Puff { p: Vector3; v: Vector3; size: number; grow: number; age: number; life: number; seed: number }

/** Smoke made of soft puffs that swell, drift and come apart. It hangs in the room, not on the toy. */
export class Smoke {
  readonly mesh: Mesh<InstancedBufferGeometry, ShaderMaterial>;
  private readonly puffs: Puff[] = [];
  private readonly at: InstancedBufferAttribute;
  private readonly look: InstancedBufferAttribute;
  private readonly many: number;
  private seeds = 1;

  /** `light` is its colour where the light falls on it, `deep` in the shade, and `dense` how much hides behind it. */
  constructor(many: number, light: string, deep: string, dense: number) {
    this.many = many;
    const g = new InstancedBufferGeometry(), quad = new PlaneGeometry(2, 2);
    g.setIndex(quad.index); g.setAttribute('position', quad.attributes.position);
    this.at = new InstancedBufferAttribute(new Float32Array(many * 4), 4).setUsage(DynamicDrawUsage) as InstancedBufferAttribute;
    this.look = new InstancedBufferAttribute(new Float32Array(many * 2), 2).setUsage(DynamicDrawUsage) as InstancedBufferAttribute;
    g.setAttribute('aAt', this.at); g.setAttribute('aLook', this.look);
    g.instanceCount = 0;
    this.mesh = new Mesh(g, new ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uLight: { value: new Color(light) }, uDeep: { value: new Color(deep) }, uDense: { value: dense }, uGlow: { value: new Color(0, 0, 0) } },
      vertexShader: `attribute vec4 aAt; attribute vec2 aLook; varying vec2 vQ; varying vec2 vLook;
        void main() { float turn = aLook.y * 6.28 + aLook.x * (aLook.y - 0.5) * 3.0; vQ = position.xy; vLook = aLook;
          vec4 p = modelViewMatrix * vec4(aAt.xyz, 1.0); p.xy += mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * position.xy * aAt.w; gl_Position = projectionMatrix * p; }`,
      fragmentShader: /* glsl */ `
        varying vec2 vQ; varying vec2 vLook; uniform vec3 uLight, uDeep, uGlow; uniform float uDense;
        float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        float cloud(vec2 p) { return 0.55 * n(p) + 0.3 * n(p * 2.3 + 4.0) + 0.15 * n(p * 4.9 + 9.0); }
        void main() {
          float d = length(vQ), age = vLook.x;
          if (d > 1.0) discard;
          vec2 q = vQ * 1.9 + vLook.y * 37.0;
          float c = cloud(q), turn = vLook.y * 6.28 + age * (vLook.y - 0.5) * 3.0;
          // Billows: round in the middle, eaten away from the edge as it gets old.
          float body = smoothstep(0.0, 0.55, (1.0 - d) * 1.25 + (c - 0.5) * 1.5 - 0.10 - 0.55 * age * age);
          float a = body * uDense * smoothstep(0.0, 0.10, age) * (1.0 - smoothstep(0.45, 1.0, age));
          vec2 up = vec2(vQ.x * cos(turn) - vQ.y * sin(turn), vQ.x * sin(turn) + vQ.y * cos(turn));
          float lit = clamp(0.5 + 0.38 * up.y - 0.20 * up.x + 1.5 * (c - cloud(q + 0.18)) + 0.6 * (c - 0.5), 0.0, 1.0);
          gl_FragColor = vec4(mix(uDeep, uLight, lit) + uGlow * (1.0 - age) * (1.0 - age) * (1.0 - lit * 0.6), a);
          #include <colorspace_fragment>
        }`,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 7;
  }

  puff(p: Vector3, v: Vector3, size: number, grow: number, life: number): void {
    if (this.puffs.length >= this.many) this.puffs.shift();
    this.seeds = (this.seeds * 16807) % 2147483647;
    this.puffs.push({ p: p.clone(), v: v.clone(), size, grow, age: 0, life, seed: this.seeds / 2147483647 });
  }

  /** `up` is where it rises, and `slow` how fast it loses its speed. */
  update(dt: number, up: Vector3, rise: number, slow: number): void {
    const { puffs, at, look } = this, keep = Math.exp(-slow * dt);
    let n = 0;
    for (const s of puffs) {
      s.age += dt / s.life;
      if (s.age >= 1) continue;
      s.v.multiplyScalar(keep).addScaledVector(up, rise * dt);
      const t = s.age * s.life;
      s.p.addScaledVector(s.v, dt); s.p.x += 0.10 * dt * Math.sin(t * 1.9 + s.seed * 20); s.p.z += 0.08 * dt * Math.cos(t * 1.6 + s.seed * 33);
      at.setXYZW(n, s.p.x, s.p.y, s.p.z, s.size + s.grow * Math.sqrt(s.age)); look.setXY(n, s.age, s.seed);
      puffs[n++] = s;
    }
    puffs.length = n;
    this.mesh.geometry.instanceCount = n;
    at.needsUpdate = look.needsUpdate = true;
  }
  get count(): number { return this.puffs.length; }
  set glow(c: Color) { (this.mesh.material.uniforms.uGlow.value as Color).copy(c); }
}
