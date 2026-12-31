import {
  BufferAttribute, BufferGeometry, Color, Group, IcosahedronGeometry, InstancedMesh, Mesh, MeshBasicMaterial, MeshLambertMaterial, Object3D, PlaneGeometry, ShaderMaterial, Vector3, type Texture,
} from 'three';
import { ROOM } from '../physics/dimensions.ts';
import { beside, noise } from './beach.ts';
import { picture } from './pictures.ts';
import { yields } from './press.ts';
import { corals, graves, WAVES, type Scenery } from './scenery.ts';

/** What sets one place apart from the next. */
interface Trip {
  /** The picture of what is far away, and the one of the ground, with the width it covers. */
  far: string; floor: string; wide: number;
  height(x: number, z: number): number;
  /** How bright and what colour the ground is. */
  light(x: number, z: number, c: Color): Color;
  /** Turns `ground`, the picture of the ground, into what is seen. `soft` is how far out of focus it is, `uFar` what lies behind. */
  paint: string;
  /** Where the ground gives way to the picture behind it. */
  ends: [from: number, to: number];
  drift: Drift;
  stones?: { many: number; kinds: string[]; size: [least: number, more: number]; chosen: [x: number, z: number, size: number][]; flat: number };
  aurora?: boolean;
  /** The ground needs a fine mesh, for its ripples. */
  fine?: boolean;
  /** Written before `paint`, outside of it. */
  tools?: string;
  more?(clock: { value: number }): Scenery;
}
/** Small things that the wind carries past, behind the case. */
interface Drift { many: number; colours: [string, string]; size: [least: number, more: number]; pace: number; fall: number; low?: boolean; petals?: boolean; /** Air, on its way up. */ bubbles?: boolean; strength: number }

/** Level ground with a little bank where the case has sunk in, `deep` at most. */
const bank = (x: number, z: number, deep: number, reach: number) => deep * (0.5 + 0.9 * noise(x * 2.3 + 7, z * 2.3)) * Math.exp(-Math.max(0, beside(x, z)) / reach);
/** It is darker in the corner where the ground meets the case. */
const shade = (x: number, z: number, k: number, reach = 0.05) => { const d = beside(x, z); return d < 0 ? 0.6 : 1 - k * Math.exp(-d / reach); };

const ripples = (x: number, z: number) => {
  const bend = 0.9 * noise(x * 1.1 + 4, z * 1.1) + 0.25 * noise(x * 3.1, z * 3.1), w = Math.sin((z * 1.0 + x * 0.35 + bend * 0.55) * 46);
  return 0.0052 * (w + 0.35 * w * w) * (0.35 + 0.9 * noise(x * 1.4 + 9, z * 1.4));
};
const sahara = (x: number, z: number) => {
  const far = 1 - Math.exp(-Math.max(0, beside(x, z)) / 0.2), crest = Math.max(0, 1 - Math.abs(2 * noise(x * 0.75 + 11.3, z * 1.25 + 2.1) - 1));
  return bank(x, z, 0.06, 0.16) + far * (0.15 * crest ** 1.8 + 0.05 * noise(x * 0.9, z * 0.9)) + ripples(x, z) * Math.min(1, 0.25 + far);
};
const snow = (x: number, z: number) => {
  const far = 1 - Math.exp(-Math.max(0, beside(x, z)) / 0.18), crest = Math.max(0, 1 - Math.abs(2 * noise(x * 1.5 + 2.3, z * 3.4 + 5.1) - 1));
  return bank(x, z, 0.075, 0.13) + far * (0.075 * crest ** 2 + 0.05 * noise(x * 0.8 + 3, z * 0.8)) + 0.006 * noise(x * 13, z * 13);
};
/** The light of a low sun on a slope: 0 in the shade, 1 facing it. */
const facing = (height: Trip['height'], x: number, z: number, sun: Vector3) => {
  const e = 0.012; N.set(height(x - e, z) - height(x + e, z), 2 * e, height(x, z - e) - height(x, z + e)).normalize();
  // Cut off against the glass, it takes the light like what lies on top.
  if (beside(x, z) < 0.03) N.set(0, 1, 0);
  return Math.min(1, Math.max(0, 0.5 + 1.5 * (N.dot(sun) - sun.y)));
};
const N = new Vector3(), WEST = new Vector3(0.72, 0.42, -0.55).normalize(), MOON = new Vector3(-0.7, 0.5, -0.5).normalize();

const TRIPS: Record<string, Trip> = {
  // A crossing in Shinjuku after the rain. The signs shine in the wet road.
  tokyo: {
    far: 'tokyo.jpg', floor: 'tar.jpg', wide: 2.1, ends: [2.5, 4.4],
    height: (x, z) => 0.006 * noise(x * 1.3, z * 1.3) - 0.006,
    light: (x, z, c) => c.setRGB(0.70, 0.66, 0.84).multiplyScalar((0.8 + 0.4 * noise(x * 0.9 + 3, z * 0.9)) * shade(x, z, 0.5)),
    paint: `float grey = dot(ground, vec3(0.33));
      vec3 tar = vec3(0.10, 0.10, 0.125) * (0.35 + 2.3 * grey);
      float bar = abs(fract((vAt.x + 0.04 * vAt.z) / 0.66 + 0.25) - 0.5) * 0.66, line = smoothstep(0.172, 0.160, bar) * step(vAt.z, 0.5) * smoothstep(-2.72, -2.70, vAt.z);
      line *= smoothstep(0.10, 0.30, grey + 0.25 * vWear.y);
      tar = mix(tar, vec3(0.66, 0.67, 0.72) * (0.55 + 0.9 * grey), line * 0.92);
      diffuseColor.rgb *= tar;
      // The picture behind, turned over in the water: smeared where the road is only damp, clear in the puddles.
      vec3 at = vWorld, look = normalize(at - cameraPosition); look.y = -look.y;
      float pool = smoothstep(0.50, 0.62, vWear.x), wet = mix(0.20, 0.75, pool) * (0.35 + 0.65 * pow(1.0 - max(0.0, look.y), 3.0));
      vec2 rough = (vec2(grey, vWear.y) - 0.35) * mix(0.22, 0.015, pool);
      vec3 hit = at + look * ((-6.0 - at.z) / min(-0.05, look.z));
      vec2 uv = vec2(hit.x / 9.0 + 0.5 + rough.x, (hit.y - uLow + 5.28) / 14.0 + rough.y);
      shine = textureLod(uFar, clamp(uv, 0.002, 0.998), mix(4.6, 1.6, pool)).rgb * wet * (1.0 - 0.45 * line);`,
    drift: { many: 34, colours: ['#ffc4dc', '#ff8fc0'], size: [0.016, 0.014], pace: 0.055, fall: 1.7, petals: true, strength: 0.95 },
  },
  // Old stone setts by the Thames, still damp.
  london: {
    far: 'london.jpg', floor: 'setts.jpg', wide: 1.5, ends: [2.6, 4.4],
    height: (x, z) => 0.012 * noise(x * 1.7 + 5, z * 1.7) - 0.01,
    light: (x, z, c) => c.setRGB(0.80, 0.82, 0.92).multiplyScalar((0.78 + 0.4 * noise(x * 0.8 + 1, z * 0.8)) * shade(x, z, 0.55)),
    paint: `float grey = dot(ground, vec3(0.33));
      diffuseColor.rgb *= mix(vec3(grey), ground, 0.55) * mix(0.62, 0.95, smoothstep(0.35, 0.7, vWear.x));
      vec3 at = vWorld, look = normalize(at - cameraPosition); look.y = -look.y;
      float damp = smoothstep(0.62, 0.38, vWear.x) * smoothstep(0.15, 0.45, grey) * (0.16 + 0.34 * pow(1.0 - max(0.0, look.y), 3.0));
      vec3 hit = at + look * ((-6.0 - at.z) / min(-0.05, look.z));
      vec2 uv = vec2(hit.x / 9.0 + 0.5, (hit.y - uLow + 5.28) / 14.0) + (vec2(grey, vWear.y) - 0.35) * 0.16;
      shine = textureLod(uFar, clamp(uv, 0.002, 0.998), 4.4).rgb * damp;`,
    drift: { many: 26, colours: ['#d8842c', '#a3441f'], size: [0.018, 0.016], pace: 0.06, fall: 1.9, petals: true, strength: 1 },
  },
  // Red sand in ripples, with the sun going down behind the dunes.
  sahara: {
    far: 'sahara.jpg', floor: 'sand.jpg', wide: 1.0, ends: [2.7, 4.3], height: sahara, fine: true,
    light: (x, z, c) => { const k = facing(sahara, x, z, WEST), s = k * k * (3 - 2 * k); return c.setRGB(0.62 + 0.95 * s, 0.30 + 0.62 * s, 0.17 + 0.36 * s).multiplyScalar(1.12 * shade(x, z, 0.4)); },
    paint: `diffuseColor.rgb *= pow(ground, vec3(0.75)) * vec3(1.16, 0.98, 0.94);`,
    drift: { many: 60, colours: ['#ffd9a0', '#ffb870'], size: [0.004, 0.006], pace: 0.20, fall: 0.25, low: true, strength: 0.55 },
  },
  // Wind-carved snow at night, under the southern lights.
  antarctica: {
    far: 'antarctica.jpg', floor: 'snow.jpg', wide: 1.3, ends: [2.6, 4.4], height: snow,
    light: (x, z, c) => { const k = facing(snow, x, z, MOON), s = k * k * (3 - 2 * k); return c.setRGB(0.20 + 0.42 * s, 0.38 + 0.58 * s, 0.62 + 0.48 * s).multiplyScalar(0.86 * shade(x, z, 0.35)); },
    paint: `float grain = dot(ground, vec3(0.33)); diffuseColor.rgb *= 0.50 + 0.72 * grain;
      // Crystals that catch the light, and the glow of the sky.
      float glint = step(0.9965, fract(sin(dot(floor(vAt.xz * 260.0), vec2(12.99, 78.23))) * 43758.5)) * (1.0 - min(1.0, soft * 6.0));
      shine = vec3(0.5, 0.9, 1.0) * glint * 0.55 + vec3(0.01, 0.10, 0.07) * (0.75 + 0.25 * sin(uTime * 0.35 + vAt.x));`,
    drift: { many: 90, colours: ['#ffffff', '#cfe9ff'], size: [0.006, 0.010], pace: 0.05, fall: 1.6, strength: 0.85 },
    stones: { many: 70, kinds: ['#8fd4ee', '#b7e8f6', '#6cb9de', '#d9f4fb'], size: [0.014, 0.05], flat: 0.8, chosen: [[-1.32, -0.7, 0.11], [1.3, -1.35, 0.15], [-0.72, -2.55, 0.16], [0.85, -2.6, 0.2], [0.45, -2.75, 0.1], [1.24, 0.06, 0.06], [-1.24, 0.1, 0.05]] },
    aurora: true,
  },
  // A lane in the last sun, with the tower at its end.
  paris: {
    far: 'paris.jpg', floor: 'pave.jpg', wide: 1.5, ends: [2.6, 4.4],
    height: (x, z) => 0.012 * noise(x * 1.5 + 2, z * 1.5) - 0.01,
    light: (x, z, c) => c.setRGB(1.5, 1.32, 1.18).multiplyScalar((0.84 + 0.34 * noise(x * 0.8 + 6, z * 0.8)) * shade(x, z, 0.5)),
    // Sun through leaves, in long stripes towards us.
    paint: `float sun = smoothstep(0.42, 0.66, 0.75 * vWear.x + 0.42 * (0.5 + 0.5 * sin((vAt.x * 3.2 - vAt.z * 0.55) * 2.0 + 0.35 * sin(uTime * 0.4 + vAt.z))));
      diffuseColor.rgb *= pow(ground, vec3(0.9)) * mix(vec3(0.74, 0.72, 0.84), vec3(1.95, 1.50, 0.98), sun);`,
    drift: { many: 30, colours: ['#ffd9e6', '#ff9fbe'], size: [0.016, 0.014], pace: 0.05, fall: 1.7, petals: true, strength: 0.95 },
  },
  // Midnight, with a full moon.
  graveyard: {
    far: 'graveyard.jpg', floor: 'graves.jpg', wide: 1.7, ends: [2.6, 4.3], fine: true,
    height: (x, z) => bank(x, z, 0.05, 0.12) + 0.05 * noise(x * 1.6 + 3, z * 1.6) + 0.012 * noise(x * 9, z * 9) - 0.03,
    light: (x, z, c) => c.setRGB(0.72, 0.90, 1.25).multiplyScalar((0.75 + 0.5 * noise(x * 0.9 + 2, z * 0.9)) * shade(x, z, 0.5)),
    paint: `float grey = dot(ground, vec3(0.33)); diffuseColor.rgb *= mix(vec3(grey), ground, 0.45) * (0.55 + 1.1 * grey);
      // What the lanterns throw on the leaves.
      float near = exp(-7.0 * distance(vAt.xz, vec2(1.25, -0.30))) + exp(-9.0 * distance(vAt.xz, vec2(-1.26, -0.20))) + 0.8 * exp(-4.5 * distance(vAt.xz, vec2(0.2, -2.55)));
      shine = vec3(1.0, 0.42, 0.08) * near * (0.25 + 1.5 * grey) * (0.8 + 0.08 * sin(uTime * 9.0));`,
    drift: { many: 26, colours: ['#b8652a', '#7a3a1c'], size: [0.016, 0.014], pace: 0.07, fall: 1.5, petals: true, strength: 0.85 },
    more: graves,
  },
  // Clear, warm water, a few metres down.
  reef: {
    far: 'reef.jpg', floor: 'sand.jpg', wide: 1.0, ends: [2.4, 4.0], fine: true,
    height: (x, z) => bank(x, z, 0.055, 0.14) + 1.5 * ripples(x, z) + 0.05 * noise(x * 0.9 + 1, z * 0.9),
    light: (x, z, c) => c.setRGB(0.62, 0.95, 1.02).multiplyScalar((0.80 + 0.3 * noise(x * 1.1 + 4, z * 1.1)) * shade(x, z, 0.45)),
    tools: WAVES,
    paint: `diffuseColor.rgb *= pow(ground, vec3(0.8)) * (0.80 + 1.15 * waves(vAt.xz, uTime)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.10, 0.45, 0.62), 0.55 * smoothstep(0.8, 3.2, away));`,
    drift: { many: 44, colours: ['#ffffff', '#c9f4ff'], size: [0.012, 0.022], pace: 0.055, fall: 0, bubbles: true, strength: 0.75 },
    more: corals,
  },
};

/** The case stands somewhere else in the world: real ground beside it, and a photograph of the place out of focus behind. */
export class TravelView {
  readonly group = new Group();
  readonly loaded: Promise<void>;
  private readonly ground = new Group();
  private readonly floor = new MeshLambertMaterial({ vertexColors: true, transparent: true });
  private readonly far = new MeshBasicMaterial({ toneMapped: false });
  private readonly sheet: Mesh;
  private readonly clock = { value: 0 };
  /** What the ground mirrors, and how low the ground lies. */
  private readonly mirror: { value: Texture | null } = { value: null };
  private readonly low = { value: 0 };
  private readonly trip: Trip;

  constructor(id: string) {
    const trip = this.trip = TRIPS[id], { height, wide } = trip;
    const vista = new Mesh(new PlaneGeometry(9, 14), this.far);
    vista.position.set(0, 1.72, -6);
    vista.renderOrder = -10; this.far.depthWrite = false;
    this.ground.add(vista);

    const flat = !trip.stones && !trip.fine, g = new PlaneGeometry(5.6, 6.4, ...(flat ? [80, 100] : [190, 230]) as [number, number]).rotateX(-Math.PI / 2).translate(0, 0, -2);
    const p = g.attributes.position as BufferAttribute, uv = g.attributes.uv as BufferAttribute, tint = new Float32Array(p.count * 3), wear = new Float32Array(p.count * 2), c = new Color();
    const surface = (x: number, z: number) => (beside(x, z) < -0.06 ? -0.25 : height(x, z));
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), y = surface(x, z), drop = beside(x, z) < 0 ? y : 0, atSide = Math.abs(x) > 1 && z > -ROOM.depth - 0.02;
      p.setY(i, y);
      uv.setXY(i, (x - (atSide ? Math.sign(x) * drop : 0)) / wide + 0.36, (-z + (atSide ? 0 : drop * (z > -1 ? -1 : 1))) / wide);
      trip.light(x, z, c).toArray(tint, i * 3);
      // Where it is wet or worn: worked out here once, not for every point of every picture.
      wear.set([0.7 * noise(x * 1.5 + 3, z * 1.5 + 3) + 0.3 * noise(x * 5, z * 5), noise(x * 9, z * 9)], i * 2);
    }
    g.setAttribute('color', new BufferAttribute(tint, 3));
    g.setAttribute('aWear', new BufferAttribute(wear, 2));
    // The light is in the colours already, so the lamps of the case only add an even part.
    for (let i = 0; i < p.count; i++) g.attributes.normal.setXYZ(i, 0, 1, 0);
    const corners = g.index!.array, kept: number[] = [];
    for (let i = 0; i < corners.length; i += 3) if ([0, 1, 2].some((k) => beside(p.getX(corners[i + k]), p.getZ(corners[i + k])) > -0.12)) kept.push(corners[i], corners[i + 1], corners[i + 2]);
    g.setIndex(kept);
    this.floor.customProgramCacheKey = () => id;
    this.floor.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uFar: this.mirror, uTime: this.clock, uLow: this.low });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aWear; varying vec3 vAt, vWorld; varying vec2 vWear;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position; vWear = aWear; vWorld = (modelMatrix * vec4(position, 1.0)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt, vWorld; varying vec2 vWear; uniform sampler2D uFar; uniform float uTime, uLow;' + (trip.tools ?? ''))
        .replace('#include <map_fragment>', `float away = -vAt.z, soft = smoothstep(2.3, 4.0, away);
          vec3 ground = mix(texture2D(map, vMapUv).rgb, textureLod(map, vMapUv, 2.0 + 4.0 * soft).rgb, min(1.0, soft * 3.0)), shine = vec3(0.0);
          ${trip.paint}
          diffuseColor.a = 1.0 - smoothstep(${trip.ends[0].toFixed(2)}, ${trip.ends[1].toFixed(2)}, away);`)
        .replace('#include <opaque_fragment>', 'outgoingLight += shine;\n#include <opaque_fragment>');
    };
    this.sheet = new Mesh(g, yields(this.floor));
    this.sheet.renderOrder = -5;
    this.sheet.visible = false;
    this.ground.add(this.sheet);
    if (trip.stones) this.ground.add(this.blocks(trip.stones, height));
    if (trip.aurora) this.ground.add(this.aurora());
    this.ground.add(this.drifting(trip.drift));
    const more = trip.more?.(this.clock);
    if (more) this.ground.add(...more.things);
    this.group.add(this.ground);
    this.loaded = Promise.all([this.load(), more?.loaded]).then(() => {});
  }

  /** Blocks of old, blue ice. */
  private blocks({ many, kinds, size, chosen, flat }: NonNullable<Trip['stones']>, height: Trip['height']): Object3D {
    const shape = new IcosahedronGeometry(1, 2).toNonIndexed(), at = shape.attributes.position as BufferAttribute, v = new Vector3();
    for (let i = 0; i < at.count; i++) {
      v.fromBufferAttribute(at, i);
      let k = 1.05;
      for (const [x, y, z, cut] of [[0.62, 0.7, 0.35, 0.6], [-0.75, 0.5, 0.43, 0.66], [0.1, 0.85, -0.52, 0.55], [0.9, -0.2, -0.4, 0.7], [-0.5, 0.1, -0.86, 0.62], [0.2, 0.2, 0.96, 0.68], [-0.3, 0.95, 0.1, 0.62]]) k = Math.min(k, cut / Math.max(0.05, v.x * x + v.y * y + v.z * z));
      v.multiplyScalar(k); at.setXYZ(i, v.x, v.y, v.z);
    }
    shape.computeVertexNormals();
    const m = new MeshLambertMaterial();
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vUp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvUp = position.y;');
      // Light goes in at the top and comes out blue further down.
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vUp;').replace('#include <opaque_fragment>', 'outgoingLight = outgoingLight * vec3(0.55, 0.78, 0.95) + mix(vec3(0.00, 0.10, 0.20), vec3(0.10, 0.22, 0.24), smoothstep(-0.5, 0.7, vUp));\n#include <opaque_fragment>');
    };
    const ice = new InstancedMesh(shape, yields(m), many), o = new Object3D(), own = new Color();
    let seed = 41;
    const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < many; i++) {
      let [x, z, k] = chosen[i] ?? [0, 0, 0];
      if (!k) { k = size[0] + size[1] * r() ** 3; do { x = -2 + 4 * r(); z = 0.4 - 3.5 * r(); } while (beside(x, z) < k * 1.2 + 0.01 || r() > 0.15 + 0.7 * Math.exp(-beside(x, z) / 0.15)); }
      o.position.set(x, height(x, z) + k * 0.3, z); o.rotation.set((r() - 0.5) * 0.8, r() * 6, (r() - 0.5) * 0.8); o.scale.set(k * (1 + 0.5 * r()), k * flat * (0.8 + 0.5 * r()), k * (0.8 + 0.4 * r()));
      o.updateMatrix(); ice.setMatrixAt(i, o.matrix);
      ice.setColorAt(i, own.set(kinds[Math.floor(r() * kinds.length)]));
    }
    ice.frustumCulled = false;
    return ice;
  }

  /** Curtains of light over the mountains, always moving. */
  private aurora(): Object3D {
    const m = new Mesh(new PlaneGeometry(9, 8), new ShaderMaterial({
      transparent: true, depthWrite: false, blending: 2, uniforms: { uTime: this.clock },
      vertexShader: 'varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        varying vec2 vP; uniform float uTime;
        float h(float p) { return fract(sin(p * 127.1) * 43758.5453); }
        float n(float p) { float i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(h(i), h(i + 1.0), f); }
        vec3 curtain(float k, float foot, float tall) {
          float t = uTime * (0.05 + 0.012 * k), x = vP.x + 0.9 * sin(vP.x * 0.55 + t * 2.0 + k * 2.1) + 0.35 * sin(vP.x * 1.7 - t * 3.1 + k);
          float edge = foot + 0.75 * sin(vP.x * 0.62 + t * 1.7 + k * 1.9) + 0.26 * sin(vP.x * 1.9 - t * 2.3 + k * 4.0), up = (vP.y - edge) / tall;
          if (up < -0.12 || up > 1.3) return vec3(0.0);
          // Rays that run along it.
          float ray = 0.45 + 0.55 * n(x * 5.0 + k * 11.0 + t * 3.0); ray *= 0.65 + 0.35 * n(x * 17.0 - t * 5.0);
          float glow = smoothstep(-0.10, 0.05, up) * exp(-max(0.0, up) * (2.6 + 1.8 * (1.0 - ray))) * smoothstep(1.3, 0.7, up);
          float power = 0.35 + 0.65 * n(vP.x * 0.55 + k * 5.0 - t * 1.6);
          vec3 c = mix(vec3(0.10, 1.0, 0.45), vec3(0.10, 0.65, 0.75), smoothstep(0.1, 0.5, up));
          c = mix(c, vec3(0.62, 0.22, 0.85), smoothstep(0.40, 0.95, up));
          return c * glow * (0.35 + 0.65 * ray) * power;
        }
        void main() {
          vec3 c = curtain(0.0, -1.55, 3.6) * 0.95 + curtain(1.0, -0.2, 3.0) * 0.55 + curtain(2.0, -2.2, 2.2) * 0.35;
          gl_FragColor = vec4(c * smoothstep(-3.55, -2.4, vP.y) * smoothstep(4.0, 2.4, vP.y), 1.0);
        }`,
    }));
    m.position.set(0, 4.3, -5.9);
    m.renderOrder = -9;
    return m;
  }

  private drifting({ many, colours, size, pace, fall, low, petals, bubbles, strength }: Drift): Object3D {
    const corner = new Float32Array(many * 12), who = new Float32Array(many * 16), index: number[] = [];
    for (let i = 0; i < many; i++) {
      const r = (k: number) => { const v = Math.sin(i * 91.7 + k * 47.3) * 4375.5; return v - Math.floor(v); };
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, y], k) => { corner.set([x, y, 0], (i * 4 + k) * 3); who.set([r(1), r(2), r(3), r(4)], (i * 4 + k) * 4); });
      index.push(...[0, 1, 2, 0, 2, 3].map((k) => i * 4 + k));
    }
    const g = new BufferGeometry(), f = (x: number) => x.toFixed(4), rgb = (c: string) => { const k = new Color(c).convertLinearToSRGB(); return `vec3(${f(k.r)}, ${f(k.g)}, ${f(k.b)})`; };
    g.setIndex(index); g.setAttribute('position', new BufferAttribute(corner, 3)); g.setAttribute('aWho', new BufferAttribute(who, 4));
    const m = new Mesh(g, new ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uTime: this.clock },
      vertexShader: `attribute vec4 aWho; uniform float uTime; varying vec2 vQ; varying vec4 vC;
        void main() { float t = uTime * ${f(pace)} * (0.6 + 0.8 * aWho.w) + aWho.x, go = fract(t);
          vec3 c = ${bubbles ? 'vec3(-2.6 + 5.2 * aWho.y + 0.05 * sin(uTime * 2.6 + aWho.x * 40.0), -0.1 + 5.4 * go, -2.45 - 2.5 * aWho.z)' : `vec3(-2.9 + 5.8 * go, ${low ? '0.03 + 0.75 * aWho.y * aWho.y' : '0.1 + 4.6 * aWho.y'} + 0.16 * sin(uTime * (0.5 + aWho.z) + aWho.y * 30.0) - ${f(fall)} * (go - 0.5), -2.45 - 2.5 * aWho.z)`};
          float turn = uTime * (0.6 + 2.0 * aWho.z) + aWho.y * 9.0; vec2 q = position.xy * (${f(size[0])} + ${f(size[1])} * aWho.z)${petals ? ' * vec2(1.0, 0.25 + 0.6 * abs(sin(turn * 0.8)))' : ''};
          q = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * q; vQ = position.xy;
          vC = vec4(mix(${rgb(colours[0])}, ${rgb(colours[1])}, aWho.w)${petals ? ' * (0.72 + 0.28 * sin(turn * 0.8))' : ''}, ${f(strength)} * smoothstep(0.0, 0.1, go) * smoothstep(1.0, 0.9, go) * smoothstep(0.0, 0.15, c.y));
          vec4 p = modelViewMatrix * vec4(c, 1.0); p.xy += q; gl_Position = projectionMatrix * p; }`,
      fragmentShader: bubbles ? 'varying vec2 vQ; varying vec4 vC; void main() { float d = length(vQ); gl_FragColor = vec4(vC.rgb, vC.a * smoothstep(1.0, 0.9, d) * (0.12 + 0.75 * smoothstep(0.55, 0.95, d) + smoothstep(0.30, 0.15, length(vQ - vec2(-0.35, 0.4))))); }' : `varying vec2 vQ; varying vec4 vC; void main() { gl_FragColor = vec4(vC.rgb, vC.a * smoothstep(1.0, ${petals ? '0.8' : '0.2'}, length(vQ))); }`,
    }));
    m.frustumCulled = false;
    m.renderOrder = -4;
    return m;
  }

  private async load(): Promise<void> {
    const [map, view] = await Promise.all([picture(this.trip.floor), picture(this.trip.far)]);
    this.floor.map = map; this.floor.needsUpdate = true;
    this.far.map = this.mirror.value = view; this.far.needsUpdate = true;
    this.sheet.visible = true;
  }

  /** `foot` is how much lower the ground lies than the court. */
  update(dt: number, foot: number): void {
    this.low.value = this.ground.position.y = ROOM.floor - foot;
    this.clock.value += dt;
  }
}
