import {
  BufferAttribute, Color, DoubleSide, Group, Mesh, MeshBasicMaterial, MeshLambertMaterial, PlaneGeometry, Vector3, type Texture,
} from 'three';
import { ROOM } from '../physics/dimensions.ts';
import { drifting, type Drift } from './air.ts';
import { beside, noise, onwards } from './beach.ts';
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
  /** The ground needs a fine mesh, for its ripples. */
  fine?: boolean;
  /** Written before `paint`, outside of it. */
  tools?: string;
  more?(clock: { value: number }): Scenery;
}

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
/** The light of a low sun on a slope: 0 in the shade, 1 facing it. */
const facing = (height: Trip['height'], x: number, z: number, sun: Vector3) => {
  const e = 0.012; N.set(height(x - e, z) - height(x + e, z), 2 * e, height(x, z - e) - height(x, z + e)).normalize();
  // Cut off against the glass, it takes the light like what lies on top.
  if (beside(x, z) < 0.03) N.set(0, 1, 0);
  return Math.min(1, Math.max(0, 0.5 + 1.5 * (N.dot(sun) - sun.y)));
};
const N = new Vector3(), WEST = new Vector3(0.72, 0.42, -0.55).normalize();

export const TRIPS: Record<string, Trip> = {
  // A white hall: polished marble with black smoke in it, and daylight on a plain wall.
  palace: {
    far: 'palace.jpg', floor: 'marble.jpg', wide: 5.6, ends: [4.86, 5.0],
    height: () => 0,
    light: (x, z, c) => c.setRGB(0.94, 0.975, 1.02).multiplyScalar(0.76 * shade(x, z, 0.42, 0.09)),
    paint: `vec3 d = normalize(vWorld - cameraPosition); float t = (-6.0 - vWorld.z) / d.z;
      vec2 at = vec2(vWorld.x + d.x * t, vWorld.y - uLow - d.y * t);
      vec3 wall = textureLod(uFar, vec2(at.x / 9.0 + 0.5, (at.y - 1.72) / 14.0 + 0.5), 4.0).rgb;
      float polish = 0.10 + 0.55 * pow(1.0 - abs(d.y), 3.0);
      ground = mix(texture2D(map, vMapUv).rgb, textureLod(map, vMapUv, 3.2 * smoothstep(2.6, 5.0, away)).rgb, smoothstep(2.2, 3.6, away)); // never one or the other: on a phone that leaves a line
     
      diffuseColor.rgb *= ground; shine = wall * polish * 0.55; diffuseColor.rgb *= 1.0 - 0.5 * polish;`,
    drift: { many: 16, colours: ['#fff3c8', '#ffffff'], size: [0.004, 0.006], pace: 0.02, fall: 0.2, strength: 0.5 },
  },
  // Red sand in ripples, with the sun going down behind the dunes.
  sahara: {
    far: 'sahara.jpg', floor: 'sand.jpg', wide: 1.0, ends: [2.7, 4.3], height: sahara, fine: true,
    light: (x, z, c) => { const k = facing(sahara, x, z, WEST), s = k * k * (3 - 2 * k); return c.setRGB(0.62 + 0.95 * s, 0.30 + 0.62 * s, 0.17 + 0.36 * s).multiplyScalar(1.12 * shade(x, z, 0.4)); },
    paint: `diffuseColor.rgb *= pow(ground, vec3(0.75)) * vec3(1.16, 0.98, 0.94);`,
    drift: { many: 60, colours: ['#ffd9a0', '#ffb870'], size: [0.004, 0.006], pace: 0.20, fall: 0.25, low: true, strength: 0.55 },
  },
  // Midnight, with a full moon.
  graveyard: {
    far: 'graveyard.jpg', floor: 'graves.jpg', wide: 1.7, ends: [2.6, 4.3], fine: true,
    height: (x, z) => bank(x, z, 0.05, 0.12) + 0.05 * noise(x * 1.6 + 3, z * 1.6) + 0.012 * noise(x * 9, z * 9) - 0.03,
    light: (x, z, c) => c.setRGB(0.72, 0.90, 1.25).multiplyScalar((0.75 + 0.5 * noise(x * 0.9 + 2, z * 0.9)) * shade(x, z, 0.5)),
    paint: `float grey = dot(ground, vec3(0.33)); diffuseColor.rgb *= mix(vec3(grey), ground, 0.45) * (0.55 + 1.1 * grey);`,
    drift: { many: 26, colours: ['#b8652a', '#7a3a1c'], size: [0.016, 0.014], pace: 0.07, fall: 1.5, petals: true, strength: 0.85 },
    more: graves,
  },
  // Clear, warm water, a few metres down.
  reef: {
    far: 'reef.jpg', floor: 'sand.jpg', wide: 1.0, ends: [2.4, 4.0], fine: true,
    height: (x, z) => bank(x, z, 0.055, 0.14) + 1.5 * ripples(x, z) + 0.05 * noise(x * 0.9 + 1, z * 0.9),
    light: (x, z, c) => c.setRGB(0.62, 0.95, 1.02).multiplyScalar((0.80 + 0.3 * noise(x * 1.1 + 4, z * 1.1)) * shade(x, z, 0.45)),
    tools: WAVES,
    paint: `diffuseColor.rgb *= pow(ground, vec3(0.8)) * (1.75 + 1.7 * waves(vAt.xz, uTime)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.10, 0.45, 0.62), 0.55 * smoothstep(0.8, 3.2, away));`,
    drift: { many: 44, colours: ['#ffffff', '#c9f4ff'], size: [0.012, 0.022], pace: 0.055, fall: 0, bubbles: true, strength: 0.75 },
    more: corals,
  },
};

/** The case stands somewhere else in the world: real ground beside it, and a photograph of the place out of focus behind. */
export class TravelView {
  readonly group = new Group();
  readonly loaded: Promise<void>;
  private readonly ground = new Group();
  private readonly floor = new MeshLambertMaterial({ vertexColors: true, transparent: true, side: DoubleSide });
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

    const flat = !trip.fine, g = onwards(new PlaneGeometry(5.6, 6.4, ...(flat ? [80, 100] : [190, 230]) as [number, number]).rotateX(-Math.PI / 2).translate(0, 0, -2));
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
    this.ground.add(drifting(trip.drift, this.clock));
    const more = trip.more?.(this.clock);
    if (more) this.ground.add(...more.things);
    this.group.add(this.ground);
    this.loaded = Promise.all([this.load(), more?.loaded]).then(() => {});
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
