import {
  BackSide, BufferAttribute, BufferGeometry, CatmullRomCurve3, Group, Mesh, MeshBasicMaterial, ShaderMaterial, SphereGeometry, TubeGeometry, Vector3,
} from 'three';

/**
 * A cartoon cat's front paw: round and simple, in flat colours with an ink line round it. In its own
 * space it points along +x, its toes lie side by side along y, and the pads look to -z.
 */
const TOES: [x: number, y: number, r: number][] = [[0.29, -0.205, 0.125], [0.39, 0, 0.135], [0.29, 0.205, 0.125]];
/** Which toe has the claw out. */
const SCRATCHER = 1;
const INK = '#3a1436';

const blend = (a: number, b: number, k: number) => { const h = Math.max(0, k - Math.abs(a - b)) / k; return Math.min(a, b) - h * h * k * 0.25; };
/** Distance to the skin. */
function skin(x: number, y: number, z: number): number {
  const k = Math.min(1, Math.max(0, -x / 1.7)), r = 0.15 + 0.05 * k;
  const leg = x > 0 ? Math.hypot(x, y, z) - 0.15 : Math.hypot(Math.max(0, -1.7 - x), y, z) - r;
  let s = blend(leg, (Math.hypot((x - 0.1) / 0.27, y / 0.29, z / 0.2) - 1) * 0.2, 0.13);
  for (const [tx, ty, tr] of TOES) s = blend(s, Math.hypot((x - tx) * 0.92, y - ty, (z + 0.005) * 1.02) - tr, 0.035);
  return s;
}

/** The skin as a mesh, by surface nets. */
function mesh(cell: number): { at: number[]; pos: number[]; nor: number[] } {
  const lo = [-1.78, -0.42, -0.36], n = [Math.ceil(2.36 / cell), Math.ceil(0.84 / cell), Math.ceil(0.72 / cell)];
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

/** The pads: a wide one with three lobes, and a bean under each toe. */
const PADS: [x: number, y: number, z: number, a: number, b: number, c: number][] = [
  [0.1, 0, -0.175, 0.1, 0.115, 0.045], [0.045, -0.085, -0.163, 0.075, 0.075, 0.045], [0.045, 0.085, -0.163, 0.075, 0.075, 0.045],
  ...TOES.map(([x, y, r]): [number, number, number, number, number, number] => [x + 0.02, y * 1.02, -r * 0.93, 0.066, 0.056, 0.032]),
];

const VERTEX = /* glsl */ `
uniform float uBend, uInk, uLong; varying vec3 vP, vN, vW; varying float vOpen;
#ifdef COAT
attribute float open;
#endif
void main() {
  vec3 at = position;
#ifdef COAT
  at.x -= uLong * max(0.0, -0.6 - at.x) / 1.1; // the leg, as long as it has to be
#endif
  vP = at; vOpen = 1.0;
#ifdef COAT
  vOpen = open;
#endif
  vec4 w = modelMatrix * vec4(at, 1.0); vec3 n = normalize(mat3(modelMatrix) * (normal / vec3(dot(modelMatrix[0].xyz, modelMatrix[0].xyz), dot(modelMatrix[1].xyz, modelMatrix[1].xyz), dot(modelMatrix[2].xyz, modelMatrix[2].xyz))));
#ifdef COAT
  float arm = max(0.0, -0.1 - position.x);
  w.xyz += mat3(modelMatrix) * vec3(0.0, 0.0, uBend * arm * arm / (0.25 + arm)); // the wrist
#endif
  w.xyz += n * uInk; vN = n; vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
/** Light falls in two flat tones with a clean edge, as in a drawing. */
const PAINT = /* glsl */ `
uniform vec3 uTone; varying vec3 vP, vN, vW; varying float vOpen;
float edge(float at, float v) { float w = fwidth(v) + 1e-4; return smoothstep(at - w, at + w, v); }
void main() {
  vec3 c = uTone;
#ifdef COAT
  // Three dark bands round an orange leg, pointed at their ends, and a white sock with a wavy top.
  float a = atan(vP.y, vP.z), band = abs(fract((vP.x + 0.02 * cos(a * 2.0)) / 0.3) - 0.5);
  c = mix(vec3(1.0, 0.52, 0.11), vec3(0.80, 0.25, 0.04), 1.0 - edge(0.17, band));
  c = mix(c, vec3(1.0, 0.96, 0.90), edge(-0.16, vP.x + 0.03 * sin(a * 6.0)));
#endif
  vec3 n = normalize(vN), sun = normalize(vec3(-0.25, 0.8, 0.55));
  c *= mix(vec3(0.76, 0.66, 0.84), vec3(1.0), edge(-0.05, dot(n, sun)));
#ifdef COAT
  c = mix(vec3(0.042, 0.007, 0.037), c, edge(0.42, vOpen)); // ink in the folds between the toes
#endif
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;
const bend = { value: 0 }, long = { value: 0 };
const flat = (tone: Vector3, coat = false) => new ShaderMaterial({ uniforms: { uBend: bend, uLong: long, uInk: { value: 0 }, uTone: { value: tone } }, defines: coat ? { COAT: 1 } : {}, vertexShader: VERTEX, fragmentShader: PAINT });
const line = (wide: number, coat = false) => new ShaderMaterial({ side: BackSide, uniforms: { uBend: bend, uLong: long, uInk: { value: wide } }, defines: coat ? { COAT: 1 } : {}, vertexShader: VERTEX,
  fragmentShader: 'void main() { gl_FragColor = vec4(0.227, 0.078, 0.212, 1.0); }' });

function body(): BufferGeometry {
  const { at, pos, nor } = mesh(0.024), g = new BufferGeometry();
  g.setIndex(at);
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3));
  // How open it is there: the folds between the toes are not.
  g.setAttribute('open', new BufferAttribute(new Float32Array(pos.length / 3).map((_, i) => {
    const [x, y, z] = [pos[3 * i], pos[3 * i + 1], pos[3 * i + 2]], d = 0.05;
    return x < 0.18 ? 1 : Math.min(1, Math.max(0, skin(x + nor[3 * i] * d, y + nor[3 * i + 1] * d, z + nor[3 * i + 2] * d) / d));
  }), 1));
  return g;
}

/** A hooked claw: from the toe it runs forward and down to a point. */
function claw(long: number): TubeGeometry {
  const way = new CatmullRomCurve3([new Vector3(-0.05, 0, 0.02), new Vector3(0.05 * long, 0, 0.015), new Vector3(0.12 * long, 0, -0.03), new Vector3(0.15 * long, 0, -0.1 * long)]);
  const g = new TubeGeometry(way, 16, 0.042, 12), p = g.attributes.position as BufferAttribute, o = new Vector3();
  for (let i = 0; i < p.count; i++) {
    const u = Math.floor(i / 13) / 16, k = (1 - u) ** 0.7;
    way.getPointAt(u, o);
    p.setXYZ(i, o.x + (p.getX(i) - o.x) * k, o.y + (p.getY(i) - o.y) * k, o.z + (p.getZ(i) - o.z) * k);
  }
  g.computeVertexNormals();
  return g;
}

export class Paw {
  readonly group = new Group();
  /** Where the claw ends, in the paw's own space. */
  readonly point = new Vector3();
  private readonly claw: Group;

  constructor() {
    const coat = body(), outline = line(0.017, true), thin = line(0.011);
    const inked = (g: BufferGeometry, paint: ShaderMaterial, ink: ShaderMaterial) => { const both = new Group(); both.add(new Mesh(g, paint), new Mesh(g, ink)); return both; };
    const leg = inked(coat, flat(new Vector3(), true), outline);
    this.group.add(leg);
    const shade = new Mesh(coat, new MeshBasicMaterial({ color: INK, colorWrite: false, depthWrite: false }));
    shade.castShadow = true;
    this.group.add(shade);
    const pink = flat(new Vector3(1, 0.3, 0.42)), ball = new SphereGeometry(1, 28, 20), white = flat(new Vector3(1, 0.98, 0.9));
    for (const [x, y, z, a, b, c] of PADS) {
      const pad = new Mesh(ball, pink);
      pad.position.set(x, y, z);
      pad.scale.set(a, b, c);
      this.group.add(pad);
    }
    const [x, y, r] = TOES[SCRATCHER], long = 1.35;
    this.claw = inked(claw(long), white, thin);
    this.claw.position.set(x + r, y, 0);
    this.group.add(this.claw);
    this.point.set(x + r + 0.15 * long, y, -0.1 * long);
    this.group.traverse((o) => { o.frustumCulled = false; });
  }

  /** How far the claw is out, 0 to 1. It slides out of the toe. */
  unsheathe(k: number): void { const [x, , r] = TOES[SCRATCHER]; this.claw.position.x = x + r - (1 - k) * 0.24; this.claw.visible = k > 0.02; this.claw.scale.setScalar(0.4 + 0.6 * k); }
  bend(k: number): void { bend.value = k; }
  /** How much longer the leg is than usual. */
  reach(k: number): void { long.value = k; }
}
