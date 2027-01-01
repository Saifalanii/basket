import {
  BufferAttribute, BufferGeometry, CatmullRomCurve3, Group, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, MeshBasicMaterial, ShaderMaterial, TubeGeometry, Vector3,
} from 'three';

/**
 * A cartoon cat's front paw with short, soft fur, modelled in Blender (tools/paw.py). In its own
 * space it points along +x, its toes lie side by side along y, and the pads look to -z.
 */
/** The claws: where each comes out of its toe, which way it points, and its size. The first is the one that scratches. */
const CLAWS = [[0.512, 0.122, -0.062, 0.2, 1], [0.506, -0.122, -0.062, -0.2, 0.9], [0.358, 0.342, -0.062, 0.72, 0.86], [0.345, -0.342, -0.062, -0.72, 0.86], [-0.045, -0.196, -0.125, -0.5, 0.6]] as const;
/** The fur: this many layers over the skin, and how long it is. */
const LAYERS = 11, FUR = 0.042;

const VERTEX = /* glsl */ `
uniform float uBend, uLong; varying vec3 vP, vN, vW, vO; varying float vSky, vUp;
attribute float sky;
#ifdef FURRY
attribute float layer;
#endif
void main() {
  vec3 at = position, n = normal; vUp = 0.0; vSky = sky; vO = normal;
#ifdef COAT
  at.x -= uLong * max(0.0, -0.6 - at.x) / 1.1; // the leg, as long as it has to be
#endif
  vP = at;
#ifdef FURRY
  // Every layer is a little further out, and combed towards the toes. Between them and round the pads it is short.
  vUp = layer;
  float long_ = ${FUR} * (0.45 + 0.55 * smoothstep(0.15, 0.7, sky)) * (1.0 + 0.5 * smoothstep(-0.1, -0.5, at.x));
  vec3 comb = vec3(1.0, 0.0, -0.25); comb -= n * dot(comb, n);
  at += (n * layer + comb * layer * layer * 0.75) * long_;
#endif
  vec4 w = modelMatrix * vec4(at, 1.0);
  float big = length(modelMatrix[0].xyz);
#ifdef COAT
  float arm = max(0.0, -0.1 - position.x);
  w.xyz += mat3(modelMatrix) * vec3(0.0, 0.0, uBend * arm * arm / (0.25 + arm)); // the wrist
#endif
  vN = mat3(modelMatrix) * n / big; vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const PAINT = /* glsl */ `
#ifdef HORN
#define SHINE 0.6
#else
#define SHINE 0.07
#endif
uniform vec3 uTone; varying vec3 vP, vN, vW, vO; varying float vSky, vUp;
float h1(vec3 p) { p = fract(p * vec3(0.1031, 0.1130, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
float soft(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h1(i), h1(i + vec3(1, 0, 0)), f.x), mix(h1(i + vec3(0, 1, 0)), h1(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h1(i + vec3(0, 0, 1)), h1(i + vec3(1, 0, 1)), f.x), mix(h1(i + vec3(0, 1, 1)), h1(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
void main() {
  vec3 n = normalize(vN), eye = normalize(cameraPosition - vW), sun = normalize(vec3(-0.30, 0.80, 0.55)), c = uTone;
  float lit = dot(n, sun), rim = pow(1.0 - max(0.0, dot(n, eye)), 3.0), sky = pow(vSky, 1.25);
#ifdef COAT
  float tuft = soft(vP * vec3(26.0, 48.0, 48.0)), hair = 0.0;
#ifdef FURRY
  // Hairs: each sits in its own little square, on the side that it is on, and thins out towards its tip.
  vec3 o = abs(vO); vec2 q = o.x > max(o.y, o.z) ? vP.yz : o.y > o.z ? vP.xz : vP.xy;
  q = q * 135.0 + 1.3 * vec2(soft(vP * 30.0), soft(vP * 30.0 + 9.0));
  vec3 id = vec3(floor(q), o.x > max(o.y, o.z) ? 1.0 : o.y > o.z ? 2.0 : 3.0);
  float own = h1(id + 7.0);
  hair = own;
  if (length(fract(q) - 0.5 - 0.3 * (vec2(h1(id), h1(id + 3.1)) - 0.5)) > (0.62 + 0.2 * own) * (1.0 - vUp * (0.72 + 0.45 * tuft))) discard;
#endif
  // Dark bands round an orange leg, frayed where they end, and a white sock.
  float a = atan(vP.y, vP.z), fray = (tuft - 0.5) * 0.035 + (hair - 0.5) * 0.035, band = abs(fract((vP.x + 0.03 * cos(a * 2.0) + fray) / 0.3) - 0.5);
  c = mix(vec3(1.0, 0.44, 0.07), vec3(0.66, 0.15, 0.02), smoothstep(0.22, 0.14, band));
  c = mix(c, vec3(1.0, 0.72, 0.42), 0.55 * smoothstep(-0.2, -0.9, n.y)); // paler below
  c = mix(c, vec3(1.0, 0.96, 0.91) * 1.12, smoothstep(-0.20, -0.15, vP.x + fray + 0.03 * sin(a * 5.0)));
  c *= 0.93 + 0.14 * tuft;
  c *= mix(0.62, 1.12, vUp) * (0.92 + 0.16 * hair); // darker down between the hairs
  vec3 light = mix(vec3(0.44, 0.35, 0.58), vec3(1.14, 1.08, 1.0), smoothstep(-0.65, 0.85, lit)) * mix(vec3(0.30, 0.16, 0.24), vec3(1.0), sky);
  c = c * light + c * vec3(1.0, 0.86, 0.95) * rim * 0.55 * sky; // light caught in the tips of the fur
#else
#ifdef HORN
  c = mix(vec3(0.80, 0.38, 0.34), c, smoothstep(0.25, 0.75, vSky)); // pink where it is alive inside
  float sky_ = 1.0;
#else
  // Soft skin with a fine grain, and light goes through it.
  float grain = soft(vP * 210.0) * 0.6 + soft(vP * 95.0) * 0.4, sky_ = sky;
  c *= 0.90 + 0.20 * grain; n = normalize(n + 0.16 * (grain - 0.5));
#endif
  c *= mix(vec3(0.62, 0.36, 0.46), vec3(1.08, 1.04, 1.02), smoothstep(-0.75, 0.75, lit)) * mix(vec3(0.62, 0.30, 0.36), vec3(1.0), sky_);
  vec3 h = normalize(sun + eye);
  c += vec3(1.0, 0.92, 0.94) * (0.13 * pow(max(0.0, dot(n, h)), 9.0) + SHINE * pow(max(0.0, dot(n, h)), 60.0)) + vec3(0.9, 0.35, 0.45) * rim * 0.25;
#endif
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;
const bend = { value: 0 }, long = { value: 0 };
const paint = (tone: Vector3, ...defines: string[]) => new ShaderMaterial({ uniforms: { uBend: bend, uLong: long, uTone: { value: tone } }, defines: Object.fromEntries(defines.map((d) => [d, 1])), vertexShader: VERTEX, fragmentShader: PAINT });

/** The skin and the pads, as Blender wrote them. */
async function model(): Promise<BufferGeometry[]> {
  const data = await (await fetch('./power/paw.bin')).arrayBuffer(), parts: BufferGeometry[] = [];
  let from = 0;
  while (from + 8 <= data.byteLength && parts.length < 2) {
    const [n, corners] = new Uint32Array(data, from, 2), g = new BufferGeometry();
    from += 8;
    g.setAttribute('position', new BufferAttribute(Float32Array.from(new Int16Array(data, from, n * 3), (v) => v / 16000), 3)); from += n * 6;
    const way = new Int8Array(data.slice(from, from + n * 4)); from += n * 4;
    const normal = new Float32Array(n * 3), sky = new Float32Array(n);
    for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) normal[i * 3 + k] = way[i * 4 + k] / 127; sky[i] = way[i * 4 + 3] / 127; }
    g.setAttribute('normal', new BufferAttribute(normal, 3)); g.setAttribute('sky', new BufferAttribute(sky, 1));
    g.setIndex(new BufferAttribute(new Uint16Array(data.slice(from, from + corners * 2)), 1)); from += corners * 2;
    from += (4 - (from % 4)) % 4;
    parts.push(g);
  }
  return parts;
}

/** A hooked claw: from the toe it runs forward and down to a point. */
function claw(long: number): TubeGeometry {
  const way = new CatmullRomCurve3([new Vector3(-0.05, 0, 0.02), new Vector3(0.05 * long, 0, 0.015), new Vector3(0.12 * long, 0, -0.03), new Vector3(0.15 * long, 0, -0.1 * long)]);
  const g = new TubeGeometry(way, 16, 0.04, 12), p = g.attributes.position as BufferAttribute, o = new Vector3(), sky = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) {
    const u = Math.floor(i / 13) / 16, k = (1 - u) ** 0.7;
    way.getPointAt(u, o);
    p.setXYZ(i, o.x + (p.getX(i) - o.x) * k, o.y + (p.getY(i) - o.y) * k, o.z + (p.getZ(i) - o.z) * k);
    sky[i] = Math.min(1, 0.25 + u * 1.6);
  }
  g.setAttribute('sky', new BufferAttribute(sky, 1));
  g.computeVertexNormals();
  return g;
}

export class Paw {
  readonly group = new Group();
  /** Where the claw ends, in the paw's own space. */
  readonly point = new Vector3();
  private readonly claws: Mesh[];

  constructor() {
    const long = 1.35, hook = claw(long), horn = paint(new Vector3(0.90, 0.80, 0.68), 'HORN');
    this.claws = CLAWS.map(([, , , turn]) => { const c = new Mesh(hook, horn); c.rotation.z = turn; c.frustumCulled = false; this.group.add(c); return c; });
    this.unsheathe(1);
    const [x, y, z, turn] = CLAWS[0];
    this.point.set(x + 0.15 * long * Math.cos(turn), y + 0.15 * long * Math.sin(turn), z - 0.1 * long);
    void model().then(([skin, pads]) => {
      const fur = new InstancedBufferGeometry();
      fur.setIndex(skin.index);
      for (const k of ['position', 'normal', 'sky']) fur.setAttribute(k, skin.getAttribute(k));
      fur.setAttribute('layer', new InstancedBufferAttribute(Float32Array.from({ length: LAYERS }, (_, i) => (i + 1) / LAYERS), 1));
      fur.instanceCount = LAYERS;
      const none = new Vector3(), shade = new Mesh(skin, new MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
      shade.castShadow = true;
      for (const m of [new Mesh(skin, paint(none, 'COAT')), new Mesh(fur, paint(none, 'COAT', 'FURRY')), new Mesh(pads, paint(new Vector3(0.74, 0.30, 0.285))), shade]) { m.frustumCulled = false; this.group.add(m); }
    }).catch(() => { /* It is only a decoration: the claw is there without it. */ });
  }

  /** How far the claws are out, 0 to 1. They slide out of the toes. */
  unsheathe(k: number): void {
    CLAWS.forEach(([x, y, z, turn, size], i) => {
      const c = this.claws[i], back = (1 - k) * 0.16 * size;
      c.position.set(x - back * Math.cos(turn), y - back * Math.sin(turn), z + back * 0.25);
      c.visible = k > 0.02; c.scale.setScalar(size * (0.5 + 0.5 * k));
    });
  }
  bend(k: number): void { bend.value = k; }
  /** How much longer the leg is than usual. */
  reach(k: number): void { long.value = k; }
}
