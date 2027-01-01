import { BufferAttribute, BufferGeometry, Color, Mesh, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace, TextureLoader, type Texture } from 'three';
import { BOARD } from '../physics/dimensions.ts';
import type { Board } from './themes.ts';

/** What is in the file, in this order. `face` lies inside the border `lip`; plywood is `flat` up to its `cut` edge instead. */
const PARTS = ['face', 'lip', 'flat', 'cut', 'plate', 'bolts'] as const;
type Part = (typeof PARTS)[number];

async function shapes(): Promise<Record<Part, BufferGeometry>> {
  const bytes = await fetch('./hoop/board.bin').then((r) => r.arrayBuffer()), head = new Uint32Array(bytes, 0, PARTS.length * 2);
  let at = head.byteLength;
  return Object.fromEntries(PARTS.map((name, i) => {
    const points = head[i * 2], corners = head[i * 2 + 1], g = new BufferGeometry();
    const all = new Int16Array(bytes, at, points * 8), place = new Float32Array(points * 3), facing = new Float32Array(points * 3), open = new Float32Array(points);
    for (let p = 0; p < points; p++) {
      for (let k = 0; k < 3; k++) { place[p * 3 + k] = (all[p * 8 + k] / 32767) * 1.5; facing[p * 3 + k] = all[p * 8 + 4 + k] / 32767; }
      open[p] = all[p * 8 + 3] / 32767;
    }
    at += all.byteLength;
    g.setIndex(new BufferAttribute(new Uint16Array(bytes, at, corners), 1));
    at += corners * 2 + (corners % 2) * 2;
    // Paintings use the board's own measures, as they always have.
    const flat = new Float32Array(points * 2);
    for (let p = 0; p < points; p++) { flat[p * 2] = place[p * 3]; flat[p * 2 + 1] = place[p * 3 + 1]; }
    return [name, g.setAttribute('position', new BufferAttribute(place, 3)).setAttribute('normal', new BufferAttribute(facing, 3))
      .setAttribute('uv', new BufferAttribute(flat, 2)).setAttribute('open', new BufferAttribute(open, 1))] as const;
  })) as Record<Part, BufferGeometry>;
}

const OLD = { value: 0 };
/** What the paint on it is: how much of the shade that lies on it shows, and whether the square is painted on it. */
function shaded(m: MeshStandardMaterial, square: Color | null): void {
  const own = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    own.call(m, s, r);
    if (square) s.uniforms.uSquare = { value: square };
    s.uniforms.uOld = OLD;
    s.vertexShader = `attribute float open; varying float vOpen; varying vec3 vFlat;\n${s.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vOpen = open; vFlat = position;');
    s.fragmentShader = `varying float vOpen; varying vec3 vFlat; uniform vec3 uSquare; uniform float uOld;
      float hash(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
      float grain(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y); }
      ${s.fragmentShader}`.replace('#include <map_fragment>', `#include <map_fragment>
      ${square ? `{ // The square, brushed on: half the board's width, just over the ring.
        vec2 q = abs(vFlat.xy - vec2(0.0, 0.42)) - vec2(0.352, 0.282) + 0.012;
        float d = abs(length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.012) - mix(0.02, 0.011, uOld), soft = fwidth(d) * 0.75;
        float on = (1.0 - smoothstep(-soft, soft, d)) * step(-0.004, vFlat.z);
        // On a board that has been out for years, a thin line with bits gone.
        if (uOld > 0.0) on *= 1.0 - 0.85 * smoothstep(0.60, 0.68, 0.55 * grain(vFlat.xy * 34.0) + 0.28 * grain(vFlat.xy * 95.0 + 7.0) + 0.17 * grain(vFlat.xy * 240.0));
        diffuseColor = mix(diffuseColor, vec4(uSquare, 1.0), on);
      }` : ''}
      #ifdef PLY // the layers of it, across and along in turn
        float deep = -vFlat.z / 0.0165, w = fwidth(deep), k = abs(fract(deep * 0.5) * 2.0 - 1.0) - 0.5;
        float dark = mix(smoothstep(-w, w, -k), 0.5, smoothstep(0.7, 1.4, w));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.40, 0.21) * mix(1.0, 0.42, dark), step(0.0004, -vFlat.z));
      #else
        diffuseColor.rgb *= 0.98 + 0.04 * hash(floor(vFlat.xy * 220.0));
      #endif
      diffuseColor.rgb *= mix(0.42, 1.0, smoothstep(0.1, 0.95, vOpen));`);
  };
  const key = m.customProgramCacheKey();
  m.customProgramCacheKey = () => `board ${square ? 1 : 0} ${key}`;
}

/** The modelled backboard. It takes the place of the plain one when it has been loaded. */
export class Backboard {
  private readonly wood: MeshStandardMaterial;
  private readonly trim = new MeshStandardMaterial({ roughness: 0.85 });
  private readonly steel = new MeshStandardMaterial({ color: '#c3c7d0', roughness: 0.55, metalness: 0.35 });
  private readonly parts: Partial<Record<Part, Mesh<BufferGeometry, MeshStandardMaterial>>> = {};
  private readonly square = new Color();
  private rust: Texture | null = null;
  readonly paint: MeshStandardMaterial;
  readonly plate: MeshStandardMaterial;

  constructor(paint: MeshStandardMaterial, plate: MeshStandardMaterial) {
    this.paint = paint;
    this.plate = plate.clone();
    let grain: Texture | null = null;
    if (typeof document !== 'undefined') {
      grain = new TextureLoader().load('./hoop/plywood.jpg');
      grain.wrapS = grain.wrapT = RepeatWrapping; grain.repeat.set(1 / 1.5, 1 / 1.5); grain.offset.set(0.5, 0.15); grain.colorSpace = SRGBColorSpace; grain.anisotropy = 8;
    }
    this.wood = new MeshStandardMaterial({ map: grain, roughness: 0.85 });
    this.wood.defines = { STANDARD: '', PLY: '' };
    shaded(this.paint, this.square); shaded(this.wood, this.square);
    for (const m of [this.trim, this.steel, this.plate]) shaded(m, null);
  }

  /** The parts, which throw no shadow, ready to be hung up, once they are here. */
  async load(): Promise<Mesh[]> {
    const { paint, trim, wood, plate, steel } = this, g = await shapes(), skin = { face: paint, lip: trim, flat: wood, cut: wood, plate, bolts: steel };
    return PARTS.map((name) => {
      const m = this.parts[name] = new Mesh(g[name], skin[name]);
      m.position.set(BOARD.x, 0, BOARD.z + BOARD.halfDepth);
      m.receiveShadow = true;
      return m;
    });
  }

  wear(b: Board): void {
    const wood = b.finish === 'wood', glass = b.finish === 'glass', { face, lip, flat, cut } = this.parts;
    this.square.set(b.square ?? b.frame);
    OLD.value = b.square ? 1 : 0;
    // A worn frame has a picture of its own.
    if (b.worn && !this.rust) { this.rust = new TextureLoader().load(`./${b.worn}`); this.rust.wrapS = this.rust.wrapT = RepeatWrapping; this.rust.repeat.set(1 / 1.6, 1 / 1.6); this.rust.offset.set(0.5, 0.2); this.rust.colorSpace = SRGBColorSpace; this.rust.anisotropy = 8; }
    if (!!b.worn !== !!this.trim.map) { this.trim.map = b.worn ? this.rust : null; this.trim.needsUpdate = true; }
    this.trim.color.set(glass ? '#e9ebf0' : b.worn ? '#ffffff' : b.frame);
    if (!face || !lip || !flat || !cut) return;
    face.visible = lip.visible = !wood; flat.visible = cut.visible = wood;
  }
}
