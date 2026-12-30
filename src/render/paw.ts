import {
  BufferAttribute, BufferGeometry, Color, Group, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, ShaderMaterial, SphereGeometry, TubeGeometry,
  CatmullRomCurve3, Vector3,
} from 'three';

/**
 * A cat's front paw. In its own space it points along +x, its toes lie side by side along y, and the pads look to -z.
 */
const TOES: [x: number, y: number, r: number][] = [[0.262, -0.178, 0.08], [0.345, -0.064, 0.088], [0.345, 0.066, 0.088], [0.262, 0.18, 0.08]];
/** Which toe has its claw out. */
const SCRATCHER = 2;

const blend = (a: number, b: number, k: number) => { const h = Math.max(0, k - Math.abs(a - b)) / k; return Math.min(a, b) - h * h * k * 0.25; };
/** Distance to the skin. */
function skin(x: number, y: number, z: number): number {
  // The leg, thicker towards the elbow, and slimmest at the wrist.
  const k = Math.min(1, Math.max(0, -x / 1.7)), ry = 0.135 + 0.1 * k, d = Math.max(0, -1.7 - x);
  let s = Math.hypot(d, y * (0.14 / ry) + 0.0, z - 0.02 - 0.03 * k) - 0.128;
  if (x > 0) s = Math.hypot(x, y, z - 0.02) - 0.128;
  const palm = (Math.hypot((x - 0.07) / 0.2, y / 0.2, (z - 0.002) / 0.128) - 1) * 0.128;
  s = blend(s, palm, 0.12);
  for (const [tx, ty, r] of TOES) {
    // Each toe is a short sausage that comes out of the palm.
    const ax = 0.12, ay = ty * 0.62, u = Math.min(1, Math.max(0, ((x - ax) * (tx - ax) + (y - ay) * (ty - ay)) / ((tx - ax) ** 2 + (ty - ay) ** 2)));
    const toe = Math.hypot(x - ax - (tx - ax) * u, y - ay - (ty - ay) * u, (z - 0.02 + 0.03 * u) * 0.98) - r * (0.86 + 0.14 * u);
    s = blend(s, toe, 0.022);
  }
  return s;
}

/** The skin as a mesh, by surface nets. */
function mesh(cell: number): { at: number[]; pos: number[]; nor: number[] } {
  const lo = [-1.78, -0.32, -0.28], n = [Math.ceil(2.28 / cell), Math.ceil(0.64 / cell), Math.ceil(0.56 / cell)];
  const [nx, ny, nz] = n, id = (i: number, j: number, k: number) => i + nx * (j + ny * k);
  const v = new Float32Array(nx * ny * nz), vert = new Int32Array(nx * ny * nz).fill(-1);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) v[id(i, j, k)] = skin(lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell);
  const pos: number[] = [], nor: number[] = [], at: number[] = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let sx = 0, sy = 0, sz = 0, c = 0;
    const edge = (a: number[], b: number[]) => {
      const p = v[id(i + a[0], j + a[1], k + a[2])], q = v[id(i + b[0], j + b[1], k + b[2])];
      if (p < 0 === q < 0) return;
      const t = p / (p - q);
      sx += a[0] + (b[0] - a[0]) * t; sy += a[1] + (b[1] - a[1]) * t; sz += a[2] + (b[2] - a[2]) * t; c++;
    };
    for (const p of [0, 1]) for (const q of [0, 1]) { edge([0, p, q], [1, p, q]); edge([p, 0, q], [p, 1, q]); edge([p, q, 0], [p, q, 1]); }
    if (!c) continue;
    const x = lo[0] + (i + sx / c) * cell, y = lo[1] + (j + sy / c) * cell, z = lo[2] + (k + sz / c) * cell, e = 0.004;
    const g = new Vector3(skin(x + e, y, z) - skin(x - e, y, z), skin(x, y + e, z) - skin(x, y - e, z), skin(x, y, z + e) - skin(x, y, z - e)).normalize();
    vert[id(i, j, k)] = pos.length / 3;
    pos.push(x, y, z); nor.push(g.x, g.y, g.z);
  }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => { if (Math.min(a, b, c, d) < 0) return; if (flip) at.push(a, c, b, a, d, c); else at.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = v[id(i, j, k)] < 0, w = (a: number, b: number, c: number) => vert[id(i - a, j - b, k - c)];
    if (s !== v[id(i + 1, j, k)] < 0) quad(w(0, 0, 0), w(0, 1, 0), w(0, 1, 1), w(0, 0, 1), !s);
    if (s !== v[id(i, j + 1, k)] < 0) quad(w(0, 0, 0), w(0, 0, 1), w(1, 0, 1), w(1, 0, 0), !s);
    if (s !== v[id(i, j, k + 1)] < 0) quad(w(0, 0, 0), w(1, 0, 0), w(1, 1, 0), w(0, 1, 0), !s);
  }
  return { at, pos, nor };
}

/** The pads: one large with three lobes, and a bean under each toe. */
const PADS: [x: number, y: number, z: number, a: number, b: number, c: number][] = [
  [0.095, 0, -0.116, 0.085, 0.09, 0.044], [0.05, -0.066, -0.108, 0.066, 0.06, 0.046], [0.05, 0.066, -0.108, 0.066, 0.06, 0.046], [0.045, 0, -0.114, 0.058, 0.07, 0.044],
  ...TOES.map(([x, y, r]): [number, number, number, number, number, number] => [x + 0.012, y, -r * 0.98, 0.058, 0.042, 0.03]),
];
const SHELLS = 16;

/** Smooth noise from 0 to 1. */
function soft(x: number, y: number, z: number): number {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), s = (t: number) => t * t * (3 - 2 * t), u = s(x - i), v = s(y - j), w = s(z - k);
  const h = (a: number, b: number, c: number) => { const n = Math.sin((i + a) * 127.1 + (j + b) * 311.7 + (k + c) * 74.7) * 43758.5453; return n - Math.floor(n); };
  const at = (c: number) => (h(0, 0, c) * (1 - u) + h(1, 0, c) * u) * (1 - v) + (h(0, 1, c) * (1 - u) + h(1, 1, c) * u) * v;
  return at(0) * (1 - w) + at(1) * w;
}

/** Coats that lie one over the other, each with the hairs that are long enough to reach it. */
function fur(): Mesh<InstancedBufferGeometry, ShaderMaterial> {
  const { at, pos, nor } = mesh(0.017);
  const g = new InstancedBufferGeometry();
  g.setIndex(at);
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3));
  // Bald where the pads are.
  g.setAttribute('bald', new BufferAttribute(new Float32Array(pos.length / 3).map((_, i) => {
    let b = 1;
    for (const [x, y, z, a, c, d] of PADS) b = Math.min(b, Math.hypot((pos[3 * i] - x) / (a * 1.12), (pos[3 * i + 1] - y) / (c * 1.12), (pos[3 * i + 2] - z) / (d * 1.7)));
    return b < 1 ? Math.max(0, (b - 0.8) / 0.2) : 1;
  }), 1));
  // How open it is there: little light gets between the toes.
  g.setAttribute('open', new BufferAttribute(new Float32Array(pos.length / 3).map((_, i) => {
    let o = 0;
    for (const d of [0.03, 0.06]) o += Math.min(1, Math.max(0, skin(pos[3 * i] + nor[3 * i] * d, pos[3 * i + 1] + nor[3 * i + 1] * d, pos[3 * i + 2] + nor[3 * i + 2] * d) / d)) / 2;
    return o;
  }), 1));
  // Worked out here once, not for each hair in each frame: how the rows of hair are bent, the tufts, and where the coat changes colour.
  const bend = new Float32Array(pos.length), vary = new Float32Array((pos.length / 3) * 2);
  for (let i = 0; i < pos.length / 3; i++) {
    const [x, y, z] = [pos[3 * i], pos[3 * i + 1], pos[3 * i + 2]];
    [0, 17, 43].forEach((o, c) => { bend[3 * i + c] = soft(x * 41 + o, y * 41 + o, z * 41 + o) - 0.5; });
    vary[2 * i] = soft(x * 22, y * 34, z * 34);
    vary[2 * i + 1] = soft(x * 3, y * 5, z * 5);
  }
  g.setAttribute('bent', new BufferAttribute(bend, 3));
  g.setAttribute('vary', new BufferAttribute(vary, 2));
  g.setAttribute('shell', new InstancedBufferAttribute(new Float32Array(SHELLS).map((_, i) => i / (SHELLS - 1)), 1));
  g.instanceCount = SHELLS;
  const m = new ShaderMaterial({
    alphaToCoverage: true,
    uniforms: { uBend: { value: 0 } },
    vertexShader: /* glsl */ `
uniform float uBend; attribute float shell, bald, open; attribute vec3 bent; attribute vec2 vary; varying vec3 vP, vN, vW, vBent; varying vec2 vVary; varying float vH, vBald, vOpen;
void main() {
  vP = position; vH = shell; vBald = bald; vOpen = open; vBent = bent; vVary = vary;
  // Longer up the leg, short on the toes, and combed back from the toes.
  float size = mix(0.02, 0.085, smoothstep(0.24, -0.7, position.x)) * bald * (0.45 + 0.55 * open);
  vec3 comb = vec3(-1.0, 0.12 * sin(position.x * 9.0), 0.0); comb -= normal * dot(comb, normal);
  vec3 way = normalize(normal + comb * (0.35 + 0.9 * shell));
  vec3 at = position + way * size * shell; float arm = max(0.0, -0.1 - position.x);
  at.z += uBend * arm * arm / (0.25 + arm); // the wrist
  vec4 w = modelMatrix * vec4(at, 1.0);
  vN = normalize(mat3(modelMatrix) * normalize(normal + comb * 0.25)); vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,
    fragmentShader: /* glsl */ `
varying vec3 vP, vN, vW, vBent; varying vec2 vVary; varying float vH, vBald, vOpen;
vec3 hash(vec3 p) { p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6))); return fract(sin(p) * 43758.5453); }
void main() {
  // One hair in each cell. They stand in tufts of unequal length, and get thin at the end.
  // The cells stand askew and are bent, or the hairs would line up like knitting.
  vec3 q = mat3(0.80, 0.36, -0.48, -0.60, 0.48, -0.64, 0.0, 0.80, 0.60) * (vP + vBent * 0.03) * 128.0, c = floor(q), rnd = hash(c);
  float tuft = vVary.x, high = (0.45 + 0.55 * rnd.x) * (0.62 + 0.55 * tuft);
  if (vH > high) discard;
  float far = length(fract(q) - 0.5 - (rnd - 0.5) * 0.6), thin = 0.72 * (1.0 - vH / max(high, 0.01));
  float a = vH < 0.02 ? 1.0 : smoothstep(thin + 0.07, thin - 0.05, far) * step(vH, high);
  if (a < 0.08) discard;
  // Ginger, with darker bands round the leg, and a white sock.
  float wave = vVary.y;
  float band = smoothstep(0.38, 0.78, sin(vP.x * 17.0 + 2.6 * wave + 1.2 * abs(vP.y) * 4.0) * 0.5 + 0.5) * smoothstep(0.0, -0.2, vP.x);
  vec3 ginger = mix(vec3(0.90, 0.40, 0.09), vec3(0.50, 0.14, 0.018), band * 0.85);
  ginger = mix(ginger, vec3(0.98, 0.66, 0.32), 0.45 * smoothstep(0.0, -0.16, vP.z));
  float sock = smoothstep(-0.13, -0.04, vP.x + 0.09 * (wave - 0.5) + 0.05 * (tuft - 0.5));
  vec3 coat = mix(ginger, vec3(0.88, 0.82, 0.75), sock);
  coat = mix(coat, vec3(0.86, 0.42, 0.38), (1.0 - vBald) * 0.8);
  coat *= mix(0.86 + 0.28 * rnd.y, 0.96 + 0.08 * rnd.y, sock);
  vec3 n = normalize(vN), v = normalize(cameraPosition - vW), sun = normalize(vec3(-0.35, 0.75, 0.62));
  float lit = clamp(dot(n, sun) * 0.62 + 0.42, 0.0, 1.0), rim = pow(1.0 - max(0.0, dot(n, v)), 3.0);
  // Deep between the hairs it is dark, and light shines through their ends.
  float deep = mix(mix(0.42, 0.7, sock), 1.0, smoothstep(0.0, 0.7, vH)) * mix(0.34, 1.0, smoothstep(0.0, 0.85, vOpen));
  vec3 col = coat * (lit * vec3(1.08, 1.02, 0.96) + vec3(0.27, 0.23, 0.28)) * deep + coat * rim * vH * 0.45;
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
  });
  const shells = new Mesh(g, m);
  shells.frustumCulled = false;
  return shells;
}

/** A hooked claw: from the toe it runs forward and down. */
function claw(long: number): Mesh {
  const line = new CatmullRomCurve3([new Vector3(-0.03, 0, 0.02), new Vector3(0.03 * long, 0, 0.018), new Vector3(0.075 * long, 0, -0.012), new Vector3(0.095 * long, 0, -0.07 * long)]);
  const g = new TubeGeometry(line, 20, 0.026, 12), p = g.attributes.position as BufferAttribute, colour: number[] = [], base = new Color('#e9a79a'), tip = new Color('#fff6e4'), c = new Color(), o = new Vector3();
  for (let i = 0; i < p.count; i++) {
    const u = Math.floor(i / 13) / 20, k = (1 - u) ** 0.75;
    line.getPointAt(u, o);
    p.setXYZ(i, o.x + (p.getX(i) - o.x) * k, o.y + (p.getY(i) - o.y) * k * 0.8, o.z + (p.getZ(i) - o.z) * k);
    c.copy(base).lerp(tip, Math.min(1, u * 2.2));
    colour.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new BufferAttribute(new Float32Array(colour), 3));
  g.computeVertexNormals();
  return new Mesh(g, new MeshStandardMaterial({ vertexColors: true, roughness: 0.3, envMapIntensity: 1.6 }));
}

export class Paw {
  readonly group = new Group();
  /** Where the scratching claw ends, in the paw's own space. */
  readonly point = new Vector3();

  private readonly coat = fur();
  private readonly claws: Mesh[] = [];

  constructor() {
    this.group.add(this.coat);
    // The shadow is that of a plain leg: the light need not draw every coat.
    const plain = new BufferGeometry(), { index, attributes } = this.coat.geometry;
    plain.setIndex(index).setAttribute('position', attributes.position);
    const shade = new Mesh(plain, new MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
    shade.castShadow = true;
    this.group.add(shade);
    const pink = new MeshStandardMaterial({ color: '#f08a8f', roughness: 0.55, envMapIntensity: 1.3 }), ball = new SphereGeometry(1, 28, 20);
    for (const [x, y, z, a, b, c] of PADS) {
      const pad = new Mesh(ball, pink);
      pad.position.set(x, y, z);
      pad.scale.set(a, b, c);
      this.group.add(pad);
    }
    TOES.forEach(([x, y, r], i) => {
      const long = i === SCRATCHER ? 1.3 : 0.5, c = claw(long);
      c.position.set(x + r * 0.82, y, 0.004);
      this.group.add(c);
      this.claws.push(c);
      if (i === SCRATCHER) this.point.set(c.position.x + 0.095 * long, y, c.position.z - 0.07 * long);
    });
  }

  /** How far the claws are out, 0 to 1. They slide out of the toes. */
  unsheathe(k: number): void { this.claws.forEach((c, i) => { const [x, , r] = TOES[i]; c.position.x = x + r * 0.82 - (1 - k) * (i === SCRATCHER ? 0.16 : 0.08); }); }
  bend(k: number): void { this.coat.material.uniforms.uBend.value = k; }
}
