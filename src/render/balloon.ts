import { BufferAttribute, BufferGeometry, Color, DoubleSide, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, Quaternion, ShaderMaterial, SphereGeometry, Vector3 } from 'three';
import { shapes, type Shape } from '../toys/parts.ts';

/** Colours of rubber balloons. */
export const HUES = ['#f0203c', '#ffb400', '#12a8f0', '#22b455', '#ff4fa0', '#ff6a13'];
/** How far below its middle a balloon of radius 1 is tied. */
export const TIE = 1.32;

/** The balloon that was modelled in Blender, with the thread round its neck (tools/balloon.py). In their corners: how much light gets there, and how far the rubber is stretched. */
let made: Promise<Shape[]> | null = null;
/** Something round, until that has arrived. */
let plain: BufferGeometry | null = null;

/** Thin rubber: light comes through it, it is deeper in colour where one looks along it or where it is not stretched, and the lamps of a studio are mirrored in it. */
export function rubber(colour: string): ShaderMaterial {
  return new ShaderMaterial({
    transparent: true, uniforms: { uC: { value: new Color(colour) } },
    vertexShader: 'varying vec3 vN, vP; varying vec2 vL; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vL = uv; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */ `
varying vec3 vN, vP; varying vec2 vL; uniform vec3 uC;
float lamp(vec2 p, vec2 c, vec2 h, float turn, float f) { p -= c; p = vec2(p.x * cos(turn) - p.y * sin(turn), p.x * sin(turn) + p.y * cos(turn)); vec2 d = abs(p) - h; return smoothstep(f, -f, length(max(d + 0.03, 0.0)) - 0.03 + min(0.0, max(d.x, d.y))); }
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN);
  float c = max(0.0, dot(n, v)), edge = 1.0 - c, light = vL.x, thin = vL.y;
  // What passes through the rubber more than once takes on more and more of its colour.
  vec3 pure = mix(uC, uC / max(uC.r, max(uC.g, uC.b)), 0.35), deep = pow(pure, vec3(1.7)) * 0.34, full = pow(pure, vec3(1.08)) * 0.88;
  vec3 col = mix(deep, full, smoothstep(0.18, 0.80, light)) + (pure * 0.60 + 0.05) * smoothstep(0.66, 1.0, light) * 0.40;
  col *= mix(0.72, 1.0, thin);
  col = mix(col, deep * (0.7 + 0.9 * light), 0.60 * smoothstep(0.35, 1.0, edge) * mix(0.5, 1.0, thin));
  // The studio: a big lamp and a small one in front, a long one at the side, and light from behind that runs along the edge.
  vec3 r = reflect(-v, n); vec2 a = vec2(atan(r.x, r.z), r.y);
  float big = lamp(a, vec2(-0.86, 0.50), vec2(0.27, 0.19), 0.12, 0.016) * (0.72 + 0.28 * smoothstep(0.35, 0.65, a.y)), small_ = lamp(a, vec2(-1.36, 0.40), vec2(0.11, 0.15), 0.1, 0.05) * 0.30;
  float side = lamp(a, vec2(1.62, 0.06), vec2(0.10, 0.44), -0.10, 0.03) * 0.72, floor_ = smoothstep(-0.45, -1.0, r.y) * 0.008;
  float shine = (big + small_ + side) * mix(0.55, 1.0, thin) + floor_;
  float back = smoothstep(0.80, 0.98, edge) * smoothstep(0.15, 0.85, n.y) * 0.55 * thin;
  // The same lamp again, small and upside down, on the far side of the balloon, seen through the near one.
  float inside = smoothstep(0.20, 0.0, length((n - dot(n, v) * v).xy - vec2(0.44, -0.46)) ) * 0.16 * thin;
  col += pure * inside + vec3(1.0, 0.985, 0.96) * (shine * (0.80 + 0.20 * edge) + back) + vec3(0.80, 0.84, 1.0) * 0.16 * pow(edge, 3.5);
  gl_FragColor = vec4(min(col, 1.0), mix(1.0, 0.94 + 0.06 * edge, thin));
  #include <colorspace_fragment>
}`,
  });
}

export const ready = (): Promise<Shape[]> => (made ??= shapes('balloon', 2));

export function balloon(colour: string): Mesh<BufferGeometry, ShaderMaterial> {
  const m = new Mesh<BufferGeometry, ShaderMaterial>(plain ??= new SphereGeometry(1, 32, 20), rubber(colour));
  m.castShadow = true;
  ready().then(([skin, knot]) => {
    m.geometry = skin.geometry;
    const thread = new Mesh(knot.geometry, new MeshStandardMaterial({ color: '#fff4e2', roughness: 0.9, transparent: true }));
    thread.renderOrder = m.renderOrder;
    m.add(thread);
  }).catch(() => { made = null; });
  return m;
}

const RAGS = 18;
/** What is left of a balloon: curled scraps of rubber that snap apart and flutter down. */
export class Burst {
  readonly mesh: InstancedMesh<BufferGeometry, MeshStandardMaterial>;
  private readonly bits = Array.from({ length: RAGS }, () => ({ p: new Vector3(), v: new Vector3(), q: new Quaternion(), w: new Vector3(), s: 0 }));
  private left = 0;

  constructor() {
    // A torn piece of a ball, longer than wide, with an uneven edge.
    const g = new SphereGeometry(1, 14, 10, 0, 1.1, 1.1, 0.75), p = g.attributes.position as BufferAttribute;
    for (let i = 0; i < p.count; i++) { const u = (i % 15) / 14 - 0.5, v = Math.floor(i / 15) / 10 - 0.5, wide = 1 - 1.5 * v * v + 0.10 * Math.sin(v * 13), tall = 1 - 1.3 * u * u + 0.12 * Math.sin(u * 11 + 1); p.setXYZ(i, Math.sin(u * 1.5 * wide) * 0.7, v * 0.8 * tall, (Math.cos(u * 1.5 * wide) - 1) * 0.9 - 0.25 * v * v); }
    g.computeVertexNormals();
    this.mesh = new InstancedMesh(g, new MeshStandardMaterial({ roughness: 0.45, side: DoubleSide, transparent: true }), RAGS);
    this.mesh.frustumCulled = this.mesh.visible = false;
    this.mesh.castShadow = true;
  }

  start(at: Vector3, radius: number, colour: string): void {
    this.left = 2.4;
    this.mesh.visible = true;
    this.mesh.material.color.set(colour);
    this.bits.forEach((b, i) => {
      const y = 1 - (2 * (i + 0.5)) / RAGS, a = i * 2.4, r = Math.sqrt(1 - y * y);
      b.v.set(Math.cos(a) * r, y, Math.sin(a) * r);
      b.p.copy(at).addScaledVector(b.v, radius * 0.75);
      b.v.multiplyScalar(4 + Math.random() * 7).multiplyScalar(0.5 + radius);
      b.q.random();
      b.w.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(26);
      b.s = radius * (0.22 + Math.random() * 0.36);
    });
    this.update(0);
  }
  stop(): void { this.left = 0; this.mesh.visible = false; }

  update(dt: number): void {
    if (this.left <= 0) return;
    if ((this.left -= dt) <= 0) { this.mesh.visible = false; return; }
    this.bits.forEach((b, i) => {
      // Light rags: the air soon stops them, and then they fall slowly.
      const drag = Math.exp(-dt * 4.2);
      b.v.multiplyScalar(drag).y -= 8 * dt;
      b.w.multiplyScalar(Math.exp(-dt * 1.2));
      b.p.addScaledVector(b.v, dt);
      const w = b.w.length();
      if (w > 0.01) b.q.premultiply(Q.setFromAxisAngle(A.copy(b.w).divideScalar(w), w * dt));
      this.mesh.setMatrixAt(i, M.compose(b.p, b.q, A.setScalar(b.s)));
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/** A round thread through any points, made anew whenever they move. */
export class Thread {
  readonly mesh: Mesh<BufferGeometry, MeshStandardMaterial>;
  private readonly count: number;
  private readonly radius: number;
  constructor(count: number, radius: number, colour = '#fff4e2') {
    this.count = count; this.radius = radius;
    const g = new BufferGeometry(), at: number[] = [];
    for (let i = 0; i < count - 1; i++) for (let k = 0; k < 6; k++) { const a = i * 6 + k, b = i * 6 + ((k + 1) % 6); at.push(a, b, a + 6, b, b + 6, a + 6); }
    g.setIndex(at);
    for (const name of ['position', 'normal']) g.setAttribute(name, new BufferAttribute(new Float32Array(count * 18), 3));
    this.mesh = new Mesh(g, new MeshStandardMaterial({ color: colour, roughness: 0.9, side: DoubleSide }));
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
  }
  lay(way: readonly Vector3[]): void {
    const { position, normal } = this.mesh.geometry.attributes as Record<string, BufferAttribute>;
    for (let i = 0; i < this.count; i++) {
      A.subVectors(way[Math.min(this.count - 1, i + 1)], way[Math.max(0, i - 1)]).normalize();
      B.set(A.y, -A.x, 0);
      if (B.lengthSq() < 1e-6) B.set(1, 0, 0);
      B.normalize(); C.crossVectors(A, B);
      for (let k = 0; k < 6; k++) {
        const c = Math.cos((k / 3) * Math.PI), s = Math.sin((k / 3) * Math.PI), x = B.x * c + C.x * s, y = B.y * c + C.y * s, z = B.z * c + C.z * s, p = way[i], j = i * 6 + k;
        normal.setXYZ(j, x, y, z);
        position.setXYZ(j, p.x + x * this.radius, p.y + y * this.radius, p.z + z * this.radius);
      }
    }
    position.needsUpdate = normal.needsUpdate = true;
  }
}
const A = new Vector3(), B = new Vector3(), C = new Vector3(), Q = new Quaternion(), M = new Matrix4();
