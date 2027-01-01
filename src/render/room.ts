import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  BackSide, type BufferGeometry, CanvasTexture, CircleGeometry, Color, DoubleSide, FrontSide, Group, Mesh, MeshBasicMaterial, MeshLambertMaterial, Path, PlaneGeometry,
  RepeatWrapping, RingGeometry, ShaderMaterial, Shape, ShapeGeometry, SRGBColorSpace, type Texture, TextureLoader, LinearFilter, Vector2, Vector3, Vector4,
} from 'three';
import { lit } from './bounce.ts';
import { lay } from './patterns.ts';
import { picture } from './pictures.ts';
import { photoOf, type Board, type Floor, type Glass, type Theme } from './themes.ts';
import { BALL_R, PANE, HOLE, RIM, ROOM, sideAt } from '../physics/dimensions.ts';

function paint(w: number, h: number, draw: (x: CanvasRenderingContext2D) => void): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d')!);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const put = (m: MeshBasicMaterial | MeshLambertMaterial, map: CanvasTexture) => { m.map?.dispose(); m.map = map; m.needsUpdate = true; };

/** Floorboards over a ground colour, running from baseline to baseline. The same every time. */
function boards(x: CanvasRenderingContext2D): void {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const wide = 2048 / 46;
  for (let i = 0; i < 46; i++) for (let y = -rnd() * 700; y < 2048;) {
    const long = 420 + rnd() * 520, left = i * wide, tone = rnd();
    x.fillStyle = tone > 0.5 ? `rgba(255,226,178,${(tone - 0.5) * 0.44})` : `rgba(110,56,18,${(0.5 - tone) * 0.4})`;
    x.fillRect(left, y, wide, long);
    for (let k = 0; k < 7; k++) { // grain
      x.fillStyle = `rgba(105,55,20,${0.05 + rnd() * 0.08})`;
      x.fillRect(left + rnd() * wide, y + rnd() * long * 0.5, 1.5 + rnd() * 2.5, long * (0.3 + rnd() * 0.5));
    }
    x.fillStyle = 'rgba(84,42,14,.42)';
    x.fillRect(left, y, 2.5, long); x.fillRect(left, y, wide, 3.5);
    y += long;
  }
}

/** The case runs on below the lowest floor, out of sight. */
const LOW = -2.6;

const GLASS_VERTEX = /* glsl */ `
varying vec3 vN, vP;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }`;

/**
 * Glass as it behaves: seen straight on it reflects about 4% and is all but invisible; seen along
 * its surface it is a mirror (Schlick's approximation). So the front stays clear, and the sides
 * mirror the back panel, the court and the ball. Each pixel follows one reflected ray.
 */
const GLASS_FRAGMENT = /* glsl */ `
varying vec3 vN, vP;
uniform vec3 uLine, uSkin, uDye, uBoard; uniform vec4 uBall; uniform float uFloor, uDyed, uHoop, uScratch, uOpen, uFoot; uniform sampler2D uWall, uCourt, uRoom; uniform vec3 uAir;
const vec3 HOLE = vec3(${HOLE.z.toFixed(3)}, ${HOLE.y.toFixed(3)}, ${HOLE.r.toFixed(3)});
const float D = ${ROOM.depth.toFixed(3)}, LOW = ${LOW.toFixed(3)}, HIGH = 2.13;
const vec3 TINT = vec3(0.50, 0.86, 0.80); // the green of iron in ordinary glass
float lamp(vec2 p, vec2 c, vec2 h, float f) { vec2 d = abs(p - c) - h; return (1.0 - smoothstep(-f, f, d.x)) * (1.0 - smoothstep(-f, f, d.y)); }
/** The room around the case: a photographed one, laid out in a circle, in the colours of the place. Its window is far brighter than the rest. */
vec3 outside(vec3 r) {
  float c = texture2D(uRoom, r.xy * inversesqrt(8.0 * max(1e-3, 1.0 + r.z)) + 0.5).r; c *= 2.6 * c;
  return uAir * (0.10 + 0.55 * c + 5.0 * smoothstep(0.75, 1.5, c));
}
vec3 inside(vec3 p, vec3 r) {
  vec3 c; float far = 1e3;
  if (r.z < -1e-3) {
    far = (-D - p.z) / r.z; vec3 h = p + r * far;
    c = texture2D(uWall, vec2(h.x / 2.11 + 0.5, (h.y - LOW) / (HIGH - LOW))).rgb;
    vec2 b = vec2(abs(h.x - uHoop), h.y); // the backboard
    float edge = b.y > 0.5 ? length(vec2(b.x / 0.72, (b.y - 0.5) / 0.55)) - 1.0 : max(b.x - 0.72 + max(0.0, 0.1 - b.y) * 1.9, -0.15 - b.y);
    c = mix(uBoard, c, smoothstep(-0.01, 0.01, edge));
  } else c = outside(r) * 0.5; // looked up only where it is seen
  if (r.y < -1e-3) {
    float t = (uFloor - p.y) / r.y;
    if (t > 0.0 && t < far) { far = t; vec3 h = p + r * t; c = texture2D(uCourt, vec2(h.x / 2.7 + 0.5, h.z / D + 1.0), 2.5).rgb; }
  }
  vec3 o = p - uBall.xyz; float b = dot(o, r), k = b * b - dot(o, o) + uBall.w * uBall.w;
  if (k > 0.0) {
    float t = -b - sqrt(k);
    if (t > 0.0 && t < far) { vec3 n = (o + r * t) / uBall.w; c = mix(c, uSkin * (0.35 + 0.75 * max(0.0, dot(n, vec3(-0.12, 0.86, 0.5)))), smoothstep(0.0, 0.004, k)); }
  }
  return c;
}
void main() {
  if (vP.z < -D || vP.y < uFoot) discard;
  // A circle scratched into the left wall, and then the hole it leaves.
  vec2 h = vec2(vP.z, vP.y) - HOLE.xy; float ring = length(h) - HOLE.z, left = step(vP.x, -0.5) * step(0.6, abs(vN.x));
  if (left * uOpen > 0.5 && ring < 0.0) discard;
  float part = fract(0.25 - atan(h.y, h.x) / 6.28318531), rough = 0.0015 * sin(part * 150.0) + 0.0025 * sin(part * 43.0);
  float mark = left * smoothstep(uScratch + 0.0001, uScratch - 0.02, part) * step(0.001, uScratch) * smoothstep(0.017, 0.008, abs(ring + rough));
  mark = max(mark * (1.0 - uOpen), left * uOpen * smoothstep(0.036, 0.026, ring));
  vec3 n = normalize(vN), d = normalize(vP - cameraPosition);
#ifndef OUTSIDE
  n = -n;
#endif
  float cosine = clamp(-dot(d, n), 0.0, 1.0);
  float one = 0.04 + 0.96 * pow(1.0 - cosine, 5.0);
  vec3 r = reflect(d, n);
#ifdef OUTSIDE
  float f = one, fade = smoothstep(0.0, 0.05, 1.0 - n.z); // no visible start to the bend
  vec3 light = f * fade < 0.012 ? vec3(0.0) : outside(r) * fade * (1.0 - 0.9 * smoothstep(0.9, 1.4, vP.y)); // clear of the buttons
#else
  float f = min(0.34, 1.3 * one / (1.0 + one)); // less than real: the sides are to look like panes, not mirrors
  vec3 light = inside(vP, r) * mix(vec3(1.0), TINT, 0.12);
#endif
  light = mix(light, light * uDye * 1.5, 0.75 * uDyed);
  // Looking into the thickness of the bend: a bright line, then the dark rim.
  float rim = 1.0 - cosine;
  float bright = smoothstep(0.76, 0.84, rim) * (1.0 - smoothstep(0.90, 0.95, rim));
  float dark = smoothstep(0.92, 0.99, rim);
  float up = smoothstep(0.15, 0.6, n.y), roof = smoothstep(0.97, 0.999, n.y); // seen from above it is a pane like the sides, not the thickness of a bend
  bright *= 1.0 - roof; dark *= 1.0 - up;
  float body = (1.0 - roof) * smoothstep(0.30, 0.80, rim) * (1.0 - smoothstep(0.93, 0.97, rim)), inner = smoothstep(0.52, 0.56, rim) * (1.0 - smoothstep(0.58, 0.64, rim));
#ifndef OUTSIDE
  // The polished edge where the sides meet the back panel.
  float seam = vP.z + D;
  dark = 0.0;
  bright = 1.0 - smoothstep(0.03, 0.05, seam); body = inner = 0.0;
#endif
#ifdef OUTSIDE
  bright = max(bright, roof * (1.0 - smoothstep(0.02, 0.04, vP.z + D)));
  f = mix(f, min(0.12, one), up);
  float a = f * fade;
#else
  float a = f;
#endif
  vec3 add = light * f, edge = mix(mix(TINT, vec3(1.0), 0.45), uDye * 1.1, uDyed);
#ifdef OUTSIDE
  add += uDye * 0.2 * uDyed * max(roof, up * smoothstep(0.93, 0.97, rim));
#else
  add += uDye * 0.2 * uDyed; // coloured glass, seen at a slant
#endif
  add += edge * (0.07 * body + 0.13 * inner);
  // Polished: the line in the bend is white where it meets the light from above on the left, and thin and clear elsewhere.
  float glint = 0.0;
#ifdef OUTSIDE
  glint = smoothstep(0.35, 1.0, dot(normalize(vec2(n.x, n.y) + 1e-4), normalize(vec2(-0.62, 0.78)))) + 0.45 * smoothstep(0.55, 1.0, n.x) * smoothstep(1.3, 0.2, abs(vP.y - 0.9));
  edge = mix(edge, vec3(1.0, 0.99, 0.96), 0.6 * min(1.0, glint) * (1.0 - uDyed));
#endif
#ifdef OUTSIDE
  // And a soft streak of light down the middle of the bend: strongest in the corner on the left, broken along the sides.
  float streak = smoothstep(0.36, 0.50, rim) * (1.0 - smoothstep(0.52, 0.74, rim)) * (1.0 - roof);
  float along = 0.16 + 0.84 * min(1.0, glint) + 0.5 * step(n.y, 0.5) * smoothstep(0.55, 0.0, abs(vP.y + 0.35 * sign(n.x) - 0.1)) * step(0.3, abs(n.x));
  add += mix(edge, vec3(1.0), 0.6) * streak * along * 0.32 * (1.0 - 0.6 * uDyed);
#endif
  float shine = bright * min(1.0, 0.62 + 0.36 * glint);
  add = mix(add, edge, shine); a = mix(a, 1.0, shine);
  add = mix(add, uLine, dark * 0.6); a = mix(a, 1.0, dark * 0.6);
  add = mix(add, vec3(0.93, 1.0, 0.98), mark * 0.9); a = mix(a, 1.0, mark * 0.9);
  a = clamp(max(a, max(add.r, max(add.g, add.b))), 0.0, 1.0); // a lamp hides what is behind it
  vec3 c = add / max(a, 1e-3);
  gl_FragColor = vec4(sRGBTransferOETF(vec4(min(c, vec3(1.0)), 1.0)).rgb * a, a);
}`;

/**
 * The varnish on the court. Each pixel follows one mirrored ray, to the ball, the board or the back wall. As on real
 * varnish the image is weak seen from above and stronger seen flat, and the further off a thing is, the more it blurs.
 * The grain of the wood breaks it up a little. Close to the floor the ball also throws its colour on it.
 */
const VARNISH = /* glsl */ `
  if (uGloss > 0.0) {
    vec3 d = normalize(vP - cameraPosition), r = vec3(d.x, -d.y, d.z), lit = 2.0 * reflectedLight.indirectDiffuse / max(diffuseColor.rgb, vec3(0.02));
    float grain = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
    #ifdef USE_NORMALMAP
      // What stands up bends the mirror image, and catches the light of the lamp behind the hoop.
      vec3 up = inverseTransformDirection(normal, viewMatrix), m = reflect(d, normalize(up + vec3(0.0, 1.4, 0.0)));
      r = normalize(vec3(m.x, max(m.y, 0.05), min(m.z, -0.05)));
      outgoingLight += lit * uGloss * 0.16 * pow(max(0.0, dot(reflect(d, up), normalize(vec3(-0.25, 0.72, -0.65)))), 18.0);
    #endif
    float rough = 0.03 + 0.05 * grain;
    float far = (-D - vP.z) / min(r.z, -1e-3);
    vec3 h = vP + r * far, c = texture2D(uWall, vec2(h.x / 2.11 + 0.5, (h.y - LOW) / (HIGH - LOW)), 4.0).rgb;
    vec2 b = vec2(abs(h.x - uHoop), h.y);
    float edge = b.y > 0.5 ? length(vec2(b.x / 0.72, (b.y - 0.5) / 0.55)) - 1.0 : max(b.x - 0.72 + max(0.0, 0.1 - b.y) * 1.9, -0.15 - b.y), soft = rough * far;
    c = mix(uBoard * lit, c, smoothstep(-soft, soft, edge));
    vec3 o = uBall.xyz - vP; float t = dot(o, r), q = sqrt(max(0.0, dot(o, o) - t * t));
    soft = max(0.004, rough * t);
    float on = step(0.0, t) * (1.0 - smoothstep(uBall.w - soft, uBall.w + soft, q));
    vec3 s = normalize(vP + r * t - uBall.xyz - r * sqrt(max(0.0, uBall.w * uBall.w - q * q)));
    // The wall only shows where the court meets it; what is further off is lost in the grain.
    float f = uGloss * (0.04 + 0.96 * pow(1.0 - r.y, 5.0)) * (0.8 + 0.5 * grain);
    outgoingLight = mix(outgoingLight, c, min(0.5, f * 1.9 * exp(-2.2 * far)) * (1.0 - on));
    outgoingLight = mix(outgoingLight, uSkin * lit * (0.5 + 0.5 * s.y + 0.2 * s.z), min(0.32, f * 3.6 * exp(-0.8 * max(t, 0.0))) * on);
    float a = length(o), near = max(0.0, o.y / a) * uBall.w * uBall.w / (a * a);
    outgoingLight += uSkin * diffuseColor.rgb * lit * near * 0.22 * min(1.0, uGloss);
  }
`;

/** How many places the ball's track on the front glass is made of, and how long it lasts (s). */
const TRACK = 10;
const TRACK_LIFE = 1.1;

/**
 * The flat front. Straight on it reflects next to nothing, so two things show that it is there:
 * a faint, wide band of window light that slides as the phone tilts and passes over the ball,
 * and what a ball does to glass: its shade closes in as it comes near, and rolling along the
 * pane it leaves a misty track that clears again.
 */
const FRONT_FRAGMENT = /* glsl */ `
varying vec3 vN, vP;
uniform vec4 uBall; uniform vec3 uDye; uniform float uDyed; uniform vec3 uTrack[${TRACK}]; uniform float uTracked;
float band(float x, float c, float w) { return smoothstep(c - w, c - w + 0.03, x) * (1.0 - smoothstep(c + w - 0.03, c + w, x)); }
void main() {
  vec2 p = vP.xy;
  vec2 e = abs(p - vec2(0.0, -8.0)) - vec2(0.97, 10.11) + 0.27; // the rounded outline
  float inside = 1.0 - smoothstep(-0.05, 0.0, length(max(e, 0.0)) + min(max(e.x, e.y), 0.0) - 0.27);
  float u = p.x + p.y * 0.42 - cameraPosition.x * 0.7 - (cameraPosition.y - 1.8) * 0.9;
  float light = (0.105 * band(u, -0.28, 0.26) + 0.07 * band(u, 0.12, 0.06)) * (0.45 + 0.55 * smoothstep(-2.2, 1.6, p.y));
  // The shade of the ball on the pane, seen only beside the ball itself.
  float gap = max(0.0, -uBall.z - uBall.w) / uBall.w;
  vec3 d = normalize(vP - cameraPosition), o = cameraPosition - uBall.xyz;
  float b = dot(o, d), clear = smoothstep(0.98, 1.02, sqrt(max(0.0, dot(o, o) - b * b)) / uBall.w);
  float shade = 0.42 * exp(-gap * 1.6) * clear * (1.0 - smoothstep(0.75, 1.25 + gap, length(p - uBall.xy - vec2(0.02, -0.04)) / uBall.w));
  float mist = 0.0;
  if (uTracked > 0.0) for (int i = 1; i < ${TRACK}; i++) {
    vec3 s = uTrack[i - 1], t = uTrack[i];
    if (min(s.z, t.z) <= 0.0) continue;
    vec2 a = p - s.xy, l = t.xy - s.xy;
    float k = clamp(dot(a, l) / max(dot(l, l), 1e-5), 0.0, 1.0);
    mist = max(mist, mix(s.z, t.z, k) * (1.0 - smoothstep(0.03, 0.10, length(a - l * k))));
  }
  float white = (light + 0.20 * mist) * inside;
  gl_FragColor = vec4(white * mix(vec3(1.0), uDye * 1.3, 0.7 * uDyed), clamp(white + shade * inside, 0.0, 1.0));
}`;

/**
 * A case with the hoop and a half court inside. One rounded piece of glass wraps the
 * front and sides; the back panel is solid. Same size as the walls the physics uses.
 */
export const GLASS_TOP = 2.13;
/** The colour of a picture, taken all together. */
function average(c: HTMLCanvasElement): Color {
  const s = document.createElement('canvas'), n = s.width = s.height = 16, x = s.getContext('2d', { willReadFrequently: true })!, sum = new Color(0, 0, 0), one = new Color();
  x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, n, n);
  const d = x.getImageData(0, 0, n, n).data;
  for (let i = 0; i < d.length; i += 4) sum.add(one.setRGB(d[i] / 255, d[i + 1] / 255, d[i + 2] / 255, 'srgb'));
  return sum.multiplyScalar(4 / d.length);
}

export class RoomView {
  readonly group = new Group();
  private readonly floor = new Group();
  /** What lies there instead of the court when there is a sea. Null only gets its picture ready. */
  setSea(on: boolean | null): void {
    this.sea ??= paint(64, 64, (x) => {
      x.fillStyle = '#12a9cf'; x.fillRect(0, 0, 64, 64);
      for (let i = 0; i < 26; i++) { x.fillStyle = i % 3 ? '#0f8fc4' : '#7ff0ee'; x.beginPath(); x.arc((i * 37) % 64, (i * 23) % 64, 3 + (i % 4), 0, 7); x.fill(); }
    });
    if (on === null) return;
    this.floorMesh.visible = !on;
    this.glass.uCourt.value = on ? this.sea : this.floorMesh.material.map;
  }
  private sea: CanvasTexture | null = null;
  /** How high over the court the ball would land now, and whether there is anything under it at all. */
  raised = 0;
  under = true;
  /** Sits on the court straight under the ball. */
  private readonly marker = new Group();
  private readonly ring: Mesh<RingGeometry, MeshBasicMaterial>;
  private readonly spot: Mesh<CircleGeometry, MeshBasicMaterial>;

  private out!: Mesh<PlaneGeometry, MeshBasicMaterial>;
  private back!: Mesh<ShapeGeometry, MeshLambertMaterial>;
  private floorMesh!: Mesh<ShapeGeometry, MeshLambertMaterial>;
  /** What the glass has to know to mirror the inside of the case. */
  private readonly glass = {
    uRoom: { value: null as Texture | null }, uAir: { value: new Color('#ffffff') },
    uLine: { value: new Color() }, uDye: { value: new Color() }, uDyed: { value: 0 }, uScratch: { value: 0 }, uFoot: { value: -99 }, uOpen: { value: 0 }, uHoop: { value: 0 }, uBall: { value: new Vector4(0, 0, 0, BALL_R) }, uSkin: { value: new Color('#e8742c') }, uBoard: { value: new Color('#dcd4d6') },
    uTrack: { value: Array.from({ length: TRACK }, () => new Vector3()) }, uTracked: { value: 0 }, uFloor: { value: ROOM.floor }, uWall: { value: null as Texture | null }, uCourt: { value: null as Texture | null },
  };

  /**
   * Stand the case in a place with these colours, from the top down. Its back wall is of clear glass, which the
   * side walls mirror as well, unless it is to be solid.
   */
  setPlace(colours: string[] | null, solid: boolean): void {
    this.out.visible = !colours;
    this.back.visible = !colours || solid;
    this.pane.visible = !this.back.visible;
    this.dirt.back.visible = this.pane.visible;
    this.far = colours && !solid ? paint(4, 256, (x) => {
      const f = x.createLinearGradient(0, 0, 0, 256);
      colours.forEach((c, i) => f.addColorStop(i / (colours.length - 1), c));
      x.fillStyle = f; x.fillRect(0, 0, 4, 256);
    }) : null;
    this.glass.uWall.value = this.far ?? this.back.material.map;
    // Something of the sky's colour is on everything the glass mirrors.
    if (colours) this.glass.uAir.value.set(colours[0]).lerp(new Color('#ffffff'), 0.55); else this.glass.uAir.value.set('#ffffff');
  }
  /** Old glass, with years of dust and rain on it: thick along the edges and in the corners, and next to nothing where one plays. */
  async setDirty(on: boolean): Promise<void> {
    const { dirt } = this;
    dirt.on = on;
    if (on) dirt.uDirt.value ??= await picture('grime.jpg', false).catch(() => null);
    for (const m of dirt.all) m.visible = dirt.on && !!dirt.uDirt.value && !this.broken;
  }
  private broken = false;
  private readonly dirt = { on: false, uDirt: { value: null as Texture | null }, all: [] as Mesh[], back: new Group() };
  private grimy(width: number, high: number, mid: number, side: number): Mesh {
    // The front one has a hole where it would be clean, so that a phone need not work on what does not show.
    let sheet: BufferGeometry = new PlaneGeometry(width, high);
    if (!side) {
      const s = new Shape(), hole = new Path(), w = width / 2, h = high / 2, x = 0.55, top = 1.3 - mid, low = -1.05 - mid;
      s.moveTo(-w, -h); s.lineTo(w, -h); s.lineTo(w, h); s.lineTo(-w, h); s.closePath();
      hole.moveTo(-x, low); hole.lineTo(-x, top); hole.lineTo(x, top); hole.lineTo(x, low); hole.closePath();
      s.holes.push(hole);
      sheet = new ShapeGeometry(s);
    }
    const m = new Mesh(sheet, new ShaderMaterial({
      transparent: true, depthWrite: false, side: side ? DoubleSide : FrontSide, uniforms: { uDirt: this.dirt.uDirt, uFloor: this.glass.uFloor, uSize: { value: new Vector2(width / 2, side) } },
      vertexShader: 'varying vec3 vP; varying vec2 vQ; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vQ = position.xy; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `varying vec3 vP; varying vec2 vQ; uniform sampler2D uDirt; uniform float uFloor; uniform vec2 uSize;
        void main() {
          float up = vP.y - uFloor, top = ${GLASS_TOP.toFixed(3)} - vP.y, wide = uSize.x - abs(vQ.x), side = uSize.y;
          if (up < 0.0 || top < 0.0) discard;
          // The corners of the case are round, but where a side meets the back.
          bool beside = side > 0.5 && side < 1.5; if (beside) { top -= 0.26; if (top < 0.0) discard; }
          float r = beside ? 0.02 : 0.26; vec2 q = max(vec2(r - wide, r - top), 0.0); if (length(q) > r) discard;
          vec4 d = texture2D(uDirt, vec2(vQ.x * 0.55 + side * 0.37, vP.y * 0.275 + 0.1));
          vec3 e = texture2D(uDirt, vec2(vQ.x * 0.19 + 0.6, vP.y * 0.11 + side * 0.2)).rgb;
          float low = exp(-up / 0.38), high = exp(-top / 0.30), edge = exp(-max(0.0, wide) / (side < 0.5 ? 0.10 : 0.34));
          float corner = exp(-length(vec2(max(0.0, wide), min(up, top))) / 0.42);
          // In front almost all of it is along the edge, so that the ball is always clear to see.
          float a = side < 0.5 ? 0.62 * low * (0.25 + e.r) + 0.50 * high * e.r + 0.42 * edge * (0.35 + e.r) + 0.90 * corner - 0.07
            : 0.50 * low + 0.20 * high + 0.26 * edge + 0.40 * corner + (side < 1.5 ? 0.30 : 0.17) * e.r;
          a = max(0.0, a);
          if (beside) a *= smoothstep(0.0, 0.5, top);
          float film = a * (0.12 + 1.15 * d.r), spots = smoothstep(0.12, 0.6, d.g) * min(1.0, a * 1.8) * 0.85;
          vec3 c = mix(vec3(0.50, 0.38, 0.27), vec3(0.15, 0.10, 0.07), spots / max(0.001, film + spots));
          gl_FragColor = vec4(c, min(0.86, film + spots));
        }`,
    }));
    m.position.y = mid; m.visible = false;
    this.dirt.all.push(m);
    return m;
  }
  /** The wall behind the hoop is a solid one. */
  get walled(): boolean { return this.back.visible; }
  /** Below this there is no glass, but the foot of the case. */
  setFoot(y: number): void { this.glass.uFoot.value = y; }
  private far: Texture | null = null;
  private pane!: Mesh;

  /** The left wall: how much of a circle is scratched into it, and whether the piece is out. */
  setHole(cut: number, open: boolean): void { this.glass.uScratch.value = cut * 1.03; this.glass.uOpen.value = open ? 1 : 0; }

  /** Shatter: the glass is gone at once, and the back wall tips over behind it. `k` runs from 0, standing, to 1, lying down. */
  collapse(broken: boolean, k = 0): void {
    for (const m of this.panes) m.visible = !broken;
    if (broken) this.pane.visible = false;
    if (broken !== this.broken) { this.broken = broken; void this.setDirty(this.dirt.on); }
    // It turns about where it meets the court.
    const a = (-Math.PI / 2) * k, y = ROOM.floor - 0.03 * k;
    this.back.rotation.x = a;
    this.back.position.set(0, broken ? y - ROOM.floor * Math.cos(a) : 0, -ROOM.depth - (broken ? ROOM.floor * Math.sin(a) : 0));
  }
  private readonly panes: Mesh[] = [];

  setGlass(g: Glass): void {
    this.glass.uDyed.value = g.tint ? 1 : 0;
    if (g.tint) this.glass.uDye.value.set(g.tint);
  }

  /** What the court and the wall look like from afar, for the light that they throw back. */
  readonly courtColour = new Color(); readonly wallColour = new Color();

  /** Repaint everything for a theme and a floor. */
  setTheme(t: Theme, floor: Floor): void {
    const shades = (c: readonly string[], from: number, to: number) => paint(64, 1024, (x) => {
      const f = x.createLinearGradient(0, from, 0, to);
      c.forEach((v, i) => f.addColorStop(i / (c.length - 1), v));
      x.fillStyle = f; x.fillRect(0, 0, 64, 1024);
    });
    put(this.out.material, shades(t.out, 300, 760));
    put(this.back.material, shades(t.wall, 0, 900));
    this.wallColour.set(t.wall[1]).lerp(new Color(t.wall[2]), 0.5);
    this.glass.uLine.value.set(t.line);
    this.glass.uWall.value = this.far ?? this.back.material.map;
    this.lay(floor, t);
  }

  /** Lay a floor. One with a photograph has its plain colour until that is loaded. */
  private lay(floor: Floor, t: Theme): void {
    this.laid = floor;
    this.gloss.value = 1.4 * (floor.gloss ?? 1);
    const photo = photoOf(floor, () => { if (this.laid === floor) this.lay(floor, t); });
    const look = floor.ground ? floor : { ...t, photo: undefined, pattern: undefined };
    put(this.floorMesh.material, this.markings(look.ground!, look.zone ?? (floor.pattern ? look.ground! : t.zone), look.wood, photo, floor.photo ?? floor.pattern, floor.pattern));
    this.relieve(floor);
    this.courtColour.copy(average(this.floorMesh.material.map!.image as HTMLCanvasElement));
    if (this.floorMesh.visible) this.glass.uCourt.value = this.floorMesh.material.map;
  }
  /** Which way the surface of a floor faces, if it has slices of wood or treads that stand up. */
  private relieve(floor: Floor): void {
    const m = this.floorMesh.material, show = (t: Texture | null) => { if (!m.normalMap !== !t) m.needsUpdate = true; m.normalMap = t; };
    if (!floor.photo?.relief) { show(null); return; }
    const known = this.reliefs.get(floor.id);
    if (known) { show(known); return; }
    show(null);
    new TextureLoader().load(`./floors/${floor.id}-n.webp`, (t) => {
      // Laid like the photograph: square on the court, from its far edge.
      const across = floor.photo!.tiles, along = (across * ROOM.depth) / 2.7;
      t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(across, along); t.offset.y = -along % 1; t.anisotropy = 4;
      this.reliefs.set(floor.id, t);
      if (this.laid === floor) show(t);
    });
  }
  private readonly reliefs = new Map<string, Texture>();
  private laid: Floor | null = null;

  constructor() {
    this.group.add(this.walls(), this.floor);
    this.floor.add(this.court());
    this.ring = new Mesh(new RingGeometry(BALL_R * 0.98, BALL_R * 1.2, 48), new MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false }));
    this.spot = new Mesh(new CircleGeometry(BALL_R * 0.98, 40), new MeshBasicMaterial({ color: '#0c0d14', transparent: true, depthWrite: false }));
    // It lies inside the case and does not run through its glass.
    for (const m of [this.ring.material, this.spot.material]) m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vFloor;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFloor = (modelMatrix * vec4(position, 1.0)).xz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vFloor;').replace('#include <map_fragment>', `if (vFloor.y > -0.02 || abs(vFloor.x) > ${(1 - PANE).toFixed(3)} - ${ROOM.flare.toFixed(3)} * vFloor.y) discard;\n#include <map_fragment>`);
    };
    this.marker.rotation.x = -Math.PI / 2;
    this.marker.add(this.ring, this.spot);
    this.floor.add(this.marker);
  }

  private walls(): Group {
    const g = new Group();
    const D = ROOM.depth, W = sideAt(-D), top = GLASS_TOP, low = LOW, H = top - low, mid = (top + low) / 2, R = 0.27;
    // A soft, light studio, as in the first version.
    const out = new Mesh(new PlaneGeometry(14, 14), new MeshBasicMaterial({ toneMapped: false, }));
    this.out = out;
    out.position.z = -6; g.add(out);
    // The back panel carries the hoop. Light, with rounded corners of its own.
    const sh = new Shape();
    const hw = W - 0.03, r = R;
    sh.moveTo(-hw, low); sh.lineTo(hw, low); sh.lineTo(hw, top - r); sh.quadraticCurveTo(hw, top, hw - r, top);
    sh.lineTo(-hw + r, top); sh.quadraticCurveTo(-hw, top, -hw, top - r); sh.closePath();
    const bg = new ShapeGeometry(sh, 16);
    const pos = bg.attributes.position, uv = bg.attributes.uv;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / (2 * hw) + 0.5, (pos.getY(i) - low) / H);
    const back = new Mesh(bg, lit(new MeshLambertMaterial(), 'wall'));
    this.back = back;
    back.position.z = -D; back.receiveShadow = true; g.add(back);
    // The back wall when it is clear: a breath of white, brighter where the light falls across it.
    this.pane = new Mesh(bg, new MeshBasicMaterial({ transparent: true, depthWrite: false, map: paint(256, 512, (x) => {
      x.fillStyle = 'rgba(255,255,255,.03)'; x.fillRect(0, 0, 256, 512);
      for (const [at, wide] of [[70, 60], [150, 16]]) { x.fillStyle = 'rgba(255,255,255,.08)'; x.beginPath(); x.moveTo(at, 0); x.lineTo(at + wide, 0); x.lineTo(at + wide + 130, 512); x.lineTo(at + 130, 512); x.fill(); }
    }) }));
    this.pane.position.z = -D; this.pane.visible = false; g.add(this.pane);

    // One rounded pane wraps the front and both sides, with no frame. It is cut off at the back
    // panel (see the shader), so the sides run straight into it.
    const L = D + 2 * R;
    const box = new RoundedBoxGeometry(2, H + 0.5, L, 16, R);
    const q = box.attributes.position;
    for (let i = 0; i < q.count; i++) q.setX(i, q.getX(i) * (1 + (W - 1) * ((L / 2 - q.getZ(i)) / D)) * 0.99);
    // The flat front fills the screen but is clear, and what lies past the back panel is cut
    // off, so neither is worth drawing.
    const nm = box.attributes.normal, corners = box.index ? Array.from(box.index.array) : Array.from({ length: q.count }, (_, i) => i);
    const kept: number[] = [];
    for (let i = 0; i < corners.length; i += 3) {
      const three = corners.slice(i, i + 3);
      if (!three.every((k) => nm.getZ(k) > 0.9999 || q.getZ(k) < L / 2 - D)) kept.push(...three);
    }
    if (typeof document !== 'undefined') { const t = new TextureLoader().load('./glass/around.jpg'); t.generateMipmaps = false; t.minFilter = LinearFilter; this.glass.uRoom.value = t; }
    box.setIndex(kept);
    box.clearGroups();
    for (const side of [BackSide, FrontSide]) {
      const m = new Mesh(box, new ShaderMaterial({
        side, transparent: true, depthWrite: false, premultipliedAlpha: true,
        defines: side === FrontSide ? { OUTSIDE: '' } : {},
        uniforms: this.glass, vertexShader: GLASS_VERTEX, fragmentShader: GLASS_FRAGMENT,
      }));
      m.position.set(0, mid - 0.25, -L / 2); m.renderOrder = side === FrontSide ? 6 : 1; g.add(m); this.panes.push(m);
    }
    const front = new Mesh(new PlaneGeometry(2 * 0.985, H + 0.5), new ShaderMaterial({
      transparent: true, depthWrite: false, premultipliedAlpha: true, uniforms: this.glass, vertexShader: GLASS_VERTEX, fragmentShader: FRONT_FRAGMENT,
    }));
    front.position.set(0, mid - 0.25, 0); front.renderOrder = 7; g.add(front); this.panes.push(front);

    const near = this.grimy(1.98, H, mid, 0), behind = this.grimy(2 * W - 0.04, H, mid, 2), deep = D - 0.24, long = Math.hypot(deep, W - 1);
    near.position.z = 0.002; near.renderOrder = 7.5;
    behind.position.z = -D + 0.012; behind.renderOrder = 0.5;
    const holder = new Group(); holder.add(behind);
    this.dirt.back = holder;
    g.add(near, holder);
    for (const s of [-1, 1]) {
      const m = this.grimy(long, H, mid, 1);
      m.rotation.y = -s * (Math.PI / 2 - Math.atan((W - 1) / D)); m.position.x = s * ((1 + W) / 2 * 0.985); m.position.z = -D + deep / 2; m.renderOrder = 1.5;
      g.add(m);
    }
    return g;
  }

  /** A half court to scale, marked like the real thing. */
  private markings(ground: string, paintwork: string, wood = false, photo: HTMLImageElement | null = null, over?: { tiles?: number; lines: string }, pattern?: Floor['pattern']): CanvasTexture {
    const w = 2.7, d = ROOM.depth;
    return paint(2048, 2048, (x) => {
      const u = 0.0415; // one real foot
      const X = (wx: number) => (wx / w + 0.5) * 2048;
      const Z = (wz: number) => (wz / d + 1) * 2048;
      const base = -d + 0.1; // baseline
      const at = (ft: number) => base + ft * u;
      const oval = (cz: number, rad: number, a: number, b: number) => { x.beginPath(); x.ellipse(X(0), Z(cz), (rad / w) * 2048, (rad / d) * 2048, 0, a, b); };
      const box = (hw: number, z0: number, z1: number) => { x.beginPath(); x.rect(X(-hw), Z(z0), X(hw) - X(-hw), Z(z1) - Z(z0)); };
      x.fillStyle = ground; x.fillRect(0, 0, 2048, 2048);
      if (wood) boards(x);
      if (pattern) { x.save(); x.scale(2048 / w, 2048 / d); x.translate(w / 2, 0); lay(x, pattern.kind, pattern.colours); x.restore(); }
      if (photo && over?.tiles) {
        const wide = 2048 / over.tiles, high = (wide * w) / d; // square on the court
        for (let j = 0; j * high < 2048; j++) for (let i = 0; i < over.tiles; i++) x.drawImage(photo, i * wide, j * high, wide, high);
      }
      // Paint on a real surface lets it show through, and nothing is filled with the ground again.
      const fill = (colour: string) => {
        if (over && colour === ground) return;
        x.save();
        if (over) { x.globalAlpha = 0.86; x.globalCompositeOperation = 'hard-light'; }
        x.fillStyle = colour; x.fill();
        x.restore();
      };
      x.strokeStyle = over ? over.lines : '#ffffff'; x.lineWidth = 15;
      if (over) x.globalAlpha = 0.93;
      // Three-point zone: straight at the corners, then the arc.
      const arc = 23.75, half = 22, rim = 5.25, turn = Math.acos(half / arc);
      const zone = () => {
        x.beginPath(); x.moveTo(X(half * u), Z(base));
        for (let i = 0; i <= 60; i++) { const a = turn + ((Math.PI - 2 * turn) * i) / 60; x.lineTo(X(Math.cos(a) * arc * u), Z(at(rim + Math.sin(a) * arc))); }
        x.lineTo(X(-half * u), Z(base)); x.closePath();
      };
      zone(); if (!wood && !over) fill(paintwork); x.stroke();
      const lane = 8 * u, ft = at(19), ring = 6 * u;
      box(lane, base, ft); fill(wood || over ? paintwork : ground);
      if (!wood && !over) {
        oval(ft, ring, Math.PI, 2 * Math.PI); fill(paintwork);
        oval(ft, ring, 0, Math.PI); fill(ground);
      }
      box(lane, base, ft); x.stroke();
      oval(ft, ring, 0, 7); x.stroke();
      oval(at(rim), 4 * u, 0, Math.PI); x.stroke();
      // Halfway line and centre circle, under the ball's resting place.
      oval(at(46), ring, 0, 7); fill(paintwork); x.stroke();
      x.beginPath(); x.moveTo(X(-25 * u), Z(at(46))); x.lineTo(X(25 * u), Z(at(46))); x.stroke();
      box(24.6 * u, base, 1); x.stroke();
    });
  }

  /** How much of the varnish on the court shows: 0 is dull. */
  readonly gloss = { value: 1 };

  private court(): Group {
    const group = new Group();
    const w = 2.7, d = ROOM.depth;
    // The ground follows the glass round its corners.
    const f = sideAt(-d) - 0.02, r = 0.27, sh = new Shape();
    sh.moveTo(-0.985, r); sh.quadraticCurveTo(-0.985, 0, -0.985 + r, 0); sh.lineTo(0.985 - r, 0); sh.quadraticCurveTo(0.985, 0, 0.985, r);
    sh.lineTo(f, d); sh.lineTo(-f, d); sh.closePath();
    const g = new ShapeGeometry(sh, 16).rotateX(-Math.PI / 2);
    const p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, -p.getZ(i) / d);
    const look = new MeshLambertMaterial(), { uWall, uBall, uSkin, uBoard, uHoop } = this.glass;
    look.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uWall, uBall, uSkin, uBoard, uHoop, uGloss: this.gloss });
      s.vertexShader = s.vertexShader.replace('void main() {', 'varying vec3 vP;\nvoid main() {\n  vP = (modelMatrix * vec4(position, 1.0)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('void main() {', `varying vec3 vP; uniform vec3 uSkin, uBoard; uniform vec4 uBall; uniform float uHoop, uGloss; uniform sampler2D uWall;
const float D = ${ROOM.depth.toFixed(3)}, LOW = ${LOW.toFixed(3)}, HIGH = 2.13;\nvoid main() {`).replace('#include <opaque_fragment>', `${VARNISH}\n#include <opaque_fragment>`);
    };
    const m = new Mesh(g, lit(look, 'floor'));
    this.floorMesh = m;
    m.receiveShadow = true;
    group.add(m);
    return group;
  }

  /** Lay the ball's track on the front glass while it touches, and let it clear. Newest first; z is how fresh. */
  private track(ball: Vector3, dt: number): void {
    const track = this.glass.uTrack.value;
    for (const t of track) t.z = Math.max(0, t.z - dt / TRACK_LIFE);
    const touching = ball.z > -BALL_R - 0.015, [head, next] = track;
    if (touching && (head.z <= 0 || !this.touching || Math.hypot(head.x - next.x, head.y - next.y) > 0.11)) {
      const last = track.pop()!;
      // A gap in the track, so that two touches are not joined up.
      if (!this.touching) track.unshift(last.set(ball.x, ball.y, 0)); else track.unshift(last);
    }
    if (touching) track[0].set(ball.x, ball.y, this.touching ? 1 : 0);
    this.touching = touching;
    this.glass.uTracked.value = track.some((t) => t.z > 0) ? 1 : 0;
  }
  private touching = false;

  /** The ball's main colour, for its mirror image. */
  setBoard(b: Board): void {
    // Lit like the board itself. A glass one hardly shows.
    this.glass.uBoard.value.set(b.colour).multiplyScalar(b.finish !== 'glass' ? 0.86 : b.id === 'glass' ? 0.35 : 0.6);
  }
  /** What the court and the glass show of the ball. A pale one would lie on the wood like spilt milk, so it is toned down. */
  setBall(colour: Color): void {
    const bright = 0.3 * colour.r + 0.6 * colour.g + 0.1 * colour.b;
    this.glass.uSkin.value.copy(colour).multiplyScalar(Math.min(1, 0.3 / Math.max(0.01, bright)));
  }

  update(ball: Vector3, lined: number, dt: number): void {
    this.track(ball, dt);
    this.floor.position.y = this.glass.uFloor.value = ROOM.floor;
    this.glass.uHoop.value = RIM.x;
    this.marker.visible = this.under;
    this.glass.uBall.value.set(ball.x, ball.y, ball.z, BALL_R);
    this.marker.position.set(ball.x, this.raised + 0.012, ball.z);
    const high = Math.max(0, Math.min(1, (ball.y - ROOM.floor - this.raised - BALL_R) / 1.2));
    this.ring.material.opacity = 0.25 + 0.7 * high;
    this.ring.material.color.set('#ffffff').lerp(LIT, lined);
    this.spot.material.opacity = 0.5 - 0.32 * high;
  }
}
const LIT = new Color('#ffe600');
