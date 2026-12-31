import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, DynamicDrawUsage, Points, ShaderMaterial, Vector3 } from 'three';

/** Small bright things that fly, fall and go out. */
export class Sparks {
  readonly points: Points<BufferGeometry, ShaderMaterial>;
  private readonly at: Float32Array;
  private readonly look: Float32Array;
  private readonly live: { v: Vector3; age: number; life: number; size: number; c: Color; fall: number; slow: number }[] = [];
  private next = 0;
  private readonly many: number;

  constructor(many: number, star = false) {
    this.many = many;
    this.at = new Float32Array(many * 3); this.look = new Float32Array(many * 4);
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(this.at, 3).setUsage(DynamicDrawUsage)); g.setAttribute('aLook', new BufferAttribute(this.look, 4).setUsage(DynamicDrawUsage));
    this.points = new Points(g, new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uHigh: { value: 1 } },
      vertexShader: 'attribute vec4 aLook; uniform float uHigh; varying vec3 vC; void main() { vC = aLook.rgb; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_PointSize = aLook.a * uHigh * projectionMatrix[1][1] / -p.z; }',
      fragmentShader: `varying vec3 vC; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float d = length(q);
        float k = ${star ? 'max(0.0, 1.0 - d) * 0.4 + smoothstep(0.16, 0.0, abs(q.x) * abs(q.y) * 9.0) * pow(max(0.0, 1.0 - d), 1.5) * 1.6' : 'pow(max(0.0, 1.0 - d), 2.2) * 1.6 + smoothstep(0.42, 0.18, d)'};
        gl_FragColor = vec4(vC * k, 1.0); }`,
    }));
    this.points.frustumCulled = false;
    this.points.renderOrder = 8;
    const size = new Vector3();
    this.points.onBeforeRender = (r) => { r.getDrawingBufferSize(size as never); this.points.material.uniforms.uHigh.value = size.y; };
    for (let i = 0; i < many; i++) this.live.push({ v: new Vector3(), age: 1, life: 1, size: 0, c: new Color(), fall: 0, slow: 0 });
  }

  add(p: Vector3, v: Vector3, size: number, life: number, c: Color, fall: number, slow: number): void {
    const i = this.next, s = this.live[i];
    this.next = (i + 1) % this.many;
    s.v.copy(v); s.age = 0; s.life = life; s.size = size; s.c.copy(c); s.fall = fall; s.slow = slow;
    p.toArray(this.at, i * 3);
  }

  /** `stops` says whether one has landed there. */
  update(dt: number, down: Vector3, stops?: (x: number, y: number, z: number) => boolean): void {
    const { at, look, live } = this;
    live.forEach((s, i) => {
      if (s.age >= 1) { look[i * 4 + 3] = 0; return; }
      s.age += dt / s.life;
      s.v.multiplyScalar(Math.exp(-s.slow * dt)).addScaledVector(down, s.fall * dt);
      if (stops?.(at[i * 3], at[i * 3 + 1], at[i * 3 + 2])) { s.v.set(0, 0, 0); s.fall = 0; s.age += dt * 1.5; }
      at[i * 3] += s.v.x * dt; at[i * 3 + 1] += s.v.y * dt; at[i * 3 + 2] += s.v.z * dt;
      const k = Math.max(0, 1 - s.age) ** 0.8;
      look[i * 4] = s.c.r * k; look[i * 4 + 1] = s.c.g * k ** 1.5; look[i * 4 + 2] = s.c.b * k ** 1.5; look[i * 4 + 3] = s.size * (0.5 + 0.5 * k);
    });
    this.points.geometry.attributes.position.needsUpdate = this.points.geometry.attributes.aLook.needsUpdate = true;
  }
  get count(): number { return this.live.filter((s) => s.age < 1).length; }
}
