import { BufferAttribute, BufferGeometry, Color, DoubleSide, InstancedMesh, LatheGeometry, Matrix4, Mesh, MeshStandardMaterial, Quaternion, ShaderMaterial, SphereGeometry, Vector2, Vector3 } from 'three';
import { LAMPS } from '../toys/parts.ts';

/** Colours of rubber balloons. */
export const HUES = ['#f0203c', '#ffb400', '#12a8f0', '#22b455', '#ff4fa0', '#ff6a13'];
/** How far below its middle a balloon of radius 1 is tied. */
export const TIE = 1.33;

let shape: LatheGeometry | null = null;
/** A blown up balloon of radius 1, round above and drawn out to its knot. */
function skin(): LatheGeometry {
  if (shape) return shape;
  const line: Vector2[] = [];
  for (let i = 0; i <= 56; i++) {
    const a = Math.PI * (1 - i / 56), low = Math.max(0, -Math.cos(a));
    line.push(new Vector2(Math.sin(a) * (1 - 0.2 * low * low), Math.cos(a) * (1 + 0.22 * low * low)));
  }
  line[0].set(0.055, -1.25);
  line[1].set(0.10, -1.205);
  // The neck, the knot in it, and the lip that hangs below.
  const tail = [[0, -1.47], [0.115, -1.47], [0.135, -1.44], [0.08, -1.39], [0.05, TIE * -1], [0.085, -1.3], [0.075, -1.27]].map(([x, y]) => new Vector2(x, y));
  line[line.length - 1].x = 0;
  shape = new LatheGeometry([...tail, ...line], 56);
  return shape;
}

/** Thin rubber: light comes through it, it is deeper in colour where one looks along it, and a window is mirrored in it. */
export function rubber(colour: string): ShaderMaterial {
  return new ShaderMaterial({
    transparent: true, uniforms: { uC: { value: new Color(colour) } },
    vertexShader: 'varying vec3 vN, vP; varying float vY; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vY = position.y; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */ `
varying vec3 vN, vP; varying float vY; uniform vec3 uC; ${LAMPS}
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN), sun = normalize(vec3(-0.45, 0.75, 0.55));
  if (dot(n, v) < 0.0) n = -n;
  float c = max(0.0, dot(n, v)), lit = 0.5 + 0.5 * dot(n, sun), through = pow(max(0.0, dot(n, -sun)), 1.6);
  vec3 deep = uC * uC * 0.55 + uC * 0.12;
  vec3 col = mix(deep, uC, smoothstep(0.05, 0.85, lit)) + uC * through * 0.45 + (uC * 0.5 + 0.12) * pow(max(0.0, lit - 0.55) * 2.2, 3.0) * 0.55;
  col = mix(col, deep, 0.55 * pow(1.0 - c, 2.2));
  col = mix(col, deep, smoothstep(-1.10, -1.28, vY) * 0.45); // little stretched at the knot
  vec3 r = reflect(-v, n);
  col += vec3(1.0, 0.98, 0.95) * lamps(r) * 0.8 + 0.07 * pow(1.0 - c, 4.0);
  gl_FragColor = vec4(col, 0.93 + 0.07 * pow(1.0 - c, 1.5));
  #include <colorspace_fragment>
}`,
  });
}

export function balloon(colour: string): Mesh<LatheGeometry, ShaderMaterial> {
  const m = new Mesh(skin(), rubber(colour));
  m.castShadow = true;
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
