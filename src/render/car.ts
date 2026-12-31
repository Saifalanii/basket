import {
  BufferAttribute, BufferGeometry, Color, Group, Mesh, MeshLambertMaterial, PlaneGeometry, ShaderMaterial,
} from 'three';
import { ROOM } from '../physics/dimensions.ts';
import { beside } from './beach.ts';
import { picture } from './pictures.ts';
import { hands } from './hands.ts';
import { yields } from './press.ts';

/** Metres a second, and metres from one street lamp to the next. */
const SPEED = 17, LAMPS = 34;
/** The picture beyond the windscreen: where the road ends in it, how large it is, and how high the eye is over the road. */
const VIEW = /* glsl */ `
uniform float uTime;
const vec2 END = vec2(0.0, 0.62); const float F = 4.0, HIGH = 1.35;
/** The road bends now one way, now the other. */
float bend(float z) { return (0.55 * sin(uTime * 0.13) + 0.35 * sin(uTime * 0.071 + 1.0)) * z * z * 0.0016; }`;

/** Lights in the street: where they are beside and above the eye, how far away, what colour, and how fast they come. */
interface Lamp { x: number; y: number; z: number; far: number; pace: number; colour: string; power: number; size: number }
function street(): Lamp[] {
  const all: Lamp[] = [];
  let seed = 11;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const far = LAMPS * 5;
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) all.push({ x: s * 7.4, y: 5.6, z: (i + (s < 0 ? 0.5 : 0)) * LAMPS, far, pace: SPEED, colour: '#ffb04a', power: 1.25, size: 0.3 });
  // Whoever comes the other way, and whoever drives ahead.
  for (let i = 0; i < 4; i++) { const z = i * 52 + 20 * r(); for (const s of [-1, 1]) all.push({ x: -3.9 + s * 0.68, y: -0.62, z, far: 208, pace: SPEED * 1.9, colour: '#fff3dc', power: 1.25, size: 0.22 }); }
  for (const [x, z, pace] of [[0.15, 24, 0.35], [0.1, 58, 0.8], [3.7, 41, -0.9]]) for (const s of [-1, 1]) all.push({ x: x + s * 0.7, y: -0.5, z, far: 90, pace, colour: '#ff1c22', power: 1.0, size: 0.2 });
  // Signs and shop windows.
  const signs = ['#ff3d9a', '#27d3ff', '#ffd23a', '#8a5bff', '#3dff9e', '#ff6a2a', '#ffe9c4', '#ffe9c4'];
  for (let i = 0; i < 66; i++) { const s = r() < 0.5 ? -1 : 1; all.push({ x: s * (9 + 9 * r()), y: -0.6 + 7.5 * r() ** 1.5, z: 170 * r(), far: 170, pace: SPEED, colour: signs[Math.floor(r() * signs.length)], power: 0.35 + 0.45 * r(), size: 0.5 + 0.7 * r() }); }
  return all;
}

/** The case stands on the dashboard of a car that drives through a city in the evening. */
export class CarView {
  readonly group = new Group();
  readonly loaded: Promise<void>;
  private readonly clock = { value: 0 };
  private readonly inside = new Group();
  private readonly leather = new MeshLambertMaterial({ vertexColors: true, transparent: true });
  private readonly dash: Mesh;
  readonly held: Group;

  constructor() {
    const view = new Group(), flat = 'varying vec2 vP; void main() { vP = position.xy + vec2(0.0, 1.72); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', uniforms = { uTime: this.clock };
    const sheet = (order: number, z: number, transparent: boolean, fragmentShader: string) => {
      const m = new Mesh(new PlaneGeometry(9, 14), new ShaderMaterial({ uniforms, transparent, depthWrite: false, vertexShader: flat, fragmentShader }));
      m.position.set(0, 1.72, z); m.renderOrder = order; view.add(m);
    };
    sheet(-10, -6, false, /* glsl */ `varying vec2 vP; ${VIEW}
      float h(float p) { return fract(sin(p * 127.1) * 43758.5453); }
      float n(float p) { float i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(h(i), h(i + 1.0), f); }
      void main() {
        vec2 q = vP - END; vec3 c;
        float up = max(0.0, q.y);
        // What is left of the evening.
        vec3 sky = mix(vec3(1.0, 0.42, 0.30), vec3(0.62, 0.20, 0.52), smoothstep(0.0, 0.55, up)); sky = mix(sky, vec3(0.16, 0.10, 0.44), smoothstep(0.4, 1.5, up)); sky = mix(sky, vec3(0.035, 0.03, 0.16), smoothstep(1.3, 3.2, up));
        // Houses against it, higher towards the sides.
        float x = q.x - F * bend(70.0) / 70.0, roof = 0.10 + 0.34 * n(x * 2.3 + 4.0) + 0.24 * n(x * 5.1) + 0.55 * smoothstep(0.35, 1.9, abs(x));
        sky = mix(vec3(0.085, 0.045, 0.16) + 0.05 * vec3(1.0, 0.45, 0.35) * exp(-up * 3.0), sky, smoothstep(-0.10, 0.12, q.y - roof));
        float z = F * HIGH / max(0.02, -q.y), wx = q.x * z / F - bend(z), soft = 0.10 * z / F;
        vec3 road = vec3(0.050, 0.046, 0.075) + vec3(0.30, 0.13, 0.16) * exp(q.y * 1.5) * 0.7;
        float side = smoothstep(-soft, soft, abs(wx + 1.85) - 6.0); road = mix(road, vec3(0.060, 0.040, 0.085), side);
        float line = smoothstep(0.09 + soft, 0.09, abs(wx - 1.85)) + smoothstep(0.09 + soft, 0.09, abs(wx + 5.5)), dash = smoothstep(0.09 + soft, 0.09, abs(wx + 1.85));
        float at = fract((z + uTime * ${SPEED.toFixed(1)}) / 9.0), edge = 0.05 + soft * 0.11; dash *= smoothstep(0.0, edge, at) * smoothstep(0.45 + edge, 0.45, at);
        // Our own lamps light it up nearby.
        float own = exp(-pow((wx - 0.1) / (1.0 + 0.16 * z), 2.0)) * smoothstep(1.0, 5.0, z) * exp(-z / 16.0);
        road += (vec3(0.22, 0.20, 0.17) + 0.05 * n(z * 1.7 + uTime * 29.0)) * own + vec3(0.62, 0.58, 0.55) * min(1.0, line + dash) * (0.10 + 1.0 * own) / (1.0 + 2.5 * soft);
        c = mix(road, sky, smoothstep(-0.07, 0.05, q.y));
        gl_FragColor = vec4(c, 1.0);
      }`);
    view.add(this.lights());
    // The bonnet, which mirrors the sky and the lamps that go over it, and the dark frame of the windscreen.
    sheet(-8, -5.8, true, /* glsl */ `varying vec2 vP; ${VIEW}
      void main() {
        vec2 q = vP - END; float top = -2.42 - 0.085 * q.x * q.x, in_ = top - q.y;
        float go = fract(uTime * ${(SPEED / LAMPS).toFixed(4)}), lamp = exp(-pow((in_ - 1.5 * go * go) * 3.2, 2.0)) * smoothstep(0.0, 0.15, go) * smoothstep(1.0, 0.8, go);
        float other = fract(go + 0.5), lamp2 = exp(-pow((in_ - 1.5 * other * other) * 3.2, 2.0)) * smoothstep(0.0, 0.15, other) * smoothstep(1.0, 0.8, other);
        vec3 c = mix(vec3(0.60, 0.17, 0.35), vec3(0.15, 0.03, 0.17), smoothstep(0.0, 0.55, in_));
        c += vec3(1.0, 0.62, 0.25) * 0.55 * (lamp * exp(-pow((q.x - 0.85) * 1.6, 2.0)) + lamp2 * exp(-pow((q.x + 0.85) * 1.6, 2.0)));
        c += vec3(0.35, 0.12, 0.25) * exp(-pow(abs(abs(q.x) - 0.95) * 9.0, 2.0)) * 0.6;
        float hood = smoothstep(-0.05, 0.09, in_), post = smoothstep(-0.07, 0.09, abs(q.x) - 2.02 + 0.13 * max(0.0, q.y + 0.4));
        gl_FragColor = vec4(mix(c, vec3(0.022, 0.018, 0.035), post), max(hood, post));
      }`);
    this.dash = this.board();
    this.inside.add(this.dash);
    this.group.add(view, this.inside);
    const held = hands(); this.group.add(held.group); this.held = held.group;
    this.loaded = Promise.all([picture('leather.jpg'), held.loaded]).then(([t]) => { this.leather.map = t; this.leather.needsUpdate = true; this.dash.visible = true; });
    //(t) => { this.leather.map = t; this.leather.needsUpdate = true; this.dash.visible = true; });
  }

  /** Every light is a round spot, for the eye looks at the toy and not at the street. In the wet road it is a long one. */
  private lights(): Mesh {
    const all = street(), many = all.length * 2, corner = new Float32Array(many * 12), where = new Float32Array(many * 16), move = new Float32Array(many * 16), tint = new Float32Array(many * 12), index: number[] = [], c = new Color();
    all.forEach((l, k) => [0, 1].forEach((wet) => {
      const i = k * 2 + wet;
      c.set(l.colour).convertLinearToSRGB();
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, y], j) => {
        const p = i * 4 + j;
        corner.set([x, y, wet], p * 3); where.set([l.x, l.y, l.z, l.far], p * 4); move.set([l.pace, l.power, l.size, 0], p * 4); tint.set([c.r, c.g, c.b], p * 3);
      });
      index.push(...[0, 1, 2, 0, 2, 3].map((j) => i * 4 + j));
    }));
    const g = new BufferGeometry();
    g.setIndex(index); g.setAttribute('position', new BufferAttribute(corner, 3)); g.setAttribute('aAt', new BufferAttribute(where, 4)); g.setAttribute('aGo', new BufferAttribute(move, 4)); g.setAttribute('aTint', new BufferAttribute(tint, 3));
    const m = new Mesh(g, new ShaderMaterial({
      transparent: true, depthWrite: false, blending: 2, uniforms: { uTime: this.clock },
      vertexShader: /* glsl */ `attribute vec4 aAt, aGo; attribute vec3 aTint; varying vec2 vQ; varying vec3 vC; varying float vWet; ${VIEW}
        void main() {
          float z = mod(aAt.z - uTime * aGo.x, aAt.w) + 3.2, wet = position.z, size = 0.115 + 0.5 * F * aGo.z / z;
          vec2 at = F * vec2(aAt.x + bend(z), wet > 0.5 ? -2.0 * HIGH - aAt.y : aAt.y) / z, q = position.xy * size;
          float power = 1.45 * aGo.y * min(1.0, 0.22 + 15.0 / z) * smoothstep(3.2, 5.5, z) * smoothstep(aAt.w, aAt.w * 0.85, z);
          if (wet > 0.5) { q *= vec2(0.75, 3.6); at.y = max(at.y, -F * HIGH / z - 2.2 * size); power *= 0.30; }
          vQ = position.xy; vC = aTint * power; vWet = wet;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(END + at + q, -5.9, 1.0);
        }`,
      fragmentShader: /* glsl */ `varying vec2 vQ; varying vec3 vC; varying float vWet;
        void main() { float d = length(vQ), spot = smoothstep(1.0, 0.86, d) * (0.52 + 0.30 * smoothstep(0.45, 0.93, d)), long_ = pow(max(0.0, 1.0 - d), 1.6);
          gl_FragColor = vec4(vC * mix(spot, long_, vWet), 1.0); }`,
    }));
    m.frustumCulled = false; m.renderOrder = -9;
    return m;
  }

  /** The top of the dashboard: leather with a seam and the slots that blow on the windscreen. */
  private board(): Mesh {
    const g = new PlaneGeometry(6.4, 5.2, 96, 110).rotateX(-Math.PI / 2).translate(0, 0, -1.4), p = g.attributes.position as BufferAttribute, uv = g.attributes.uv as BufferAttribute, tint = new Float32Array(p.count * 3);
    const c = new Color('#5c4a78');
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), over = Math.max(0, -2.95 - z - 0.05 * x * x), d = beside(x, z);
      p.setY(i, d < -0.08 ? -0.2 : -0.9 * over * over - 0.02 * x * x);
      uv.setXY(i, x / 1.1, z / 1.1);
      c.set('#574672').multiplyScalar((d < 0 ? 0.5 : 1 - 0.65 * Math.exp(-d / 0.09)) * (1 - 0.6 * Math.min(1, over * 1.5))).toArray(tint, i * 3);
    }
    g.setAttribute('color', new BufferAttribute(tint, 3));
    g.computeVertexNormals();
    this.leather.onBeforeCompile = (s) => {
      s.uniforms.uTime = this.clock;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; uniform float uTime;')
        .replace('#include <map_fragment>', `float away = -vAt.z, soft = smoothstep(1.6, 3.4, away);
          vec3 hide = textureLod(map, vMapUv, 0.6 + 3.2 * soft).rgb; diffuseColor.rgb *= 0.80 + 0.95 * hide.g;
          diffuseColor.a = 1.0 - smoothstep(-0.06, 0.24, away - 2.95 - 0.05 * vAt.x * vAt.x);
          float seam = away - 2.52 + 0.05 * vAt.x * vAt.x, k = 0.008 + 0.016 * soft;
          diffuseColor.rgb *= 1.0 - 0.55 * smoothstep(k + 0.012, 0.0, abs(seam));
          for (float s = -1.0; s < 2.0; s += 2.0) { float stitch = smoothstep(0.35, 0.15, abs(fract(vAt.x * 17.0) - 0.5) * 0.9) * smoothstep(k + 0.008, 0.004, abs(seam - s * 0.045)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.95, 0.42, 0.20), 0.75 * stitch); }
          // The slots, black, with light on their edges.
          vec2 b = vec2(abs(abs(vAt.x) - 0.80) - 0.50, abs(away - 2.80 + 0.05 * vAt.x * vAt.x) - 0.075); float slot = smoothstep(0.03, -0.02, max(b.x, b.y)), rib = smoothstep(0.2, 0.75, abs(fract(vAt.x * 11.0) - 0.5) * 2.0);
          diffuseColor.rgb *= 1.0 - slot * (0.92 - 0.35 * rib);`)
        .replace('#include <opaque_fragment>', `// Each street lamp sends its light over the dashboard as the car goes under it.
          for (float s = 0.0; s < 2.0; s++) { float go = fract(uTime * ${(SPEED / LAMPS).toFixed(4)} + 0.5 * s), way = s < 0.5 ? 1.0 : -1.0;
            float band = exp(-pow((away - 4.6 + 6.0 * go) * 1.1, 2.0)) * exp(-pow((vAt.x - way * 0.8) * 0.55, 2.0)); outgoingLight += diffuseColor.rgb * vec3(1.0, 0.60, 0.26) * 2.3 * band * smoothstep(0.0, 0.2, go) * smoothstep(1.0, 0.7, go); }
          outgoingLight += diffuseColor.rgb * vec3(0.75, 0.25, 0.5) * 1.1 * smoothstep(1.6, 3.1, away);\n#include <opaque_fragment>`);
    };
    const m = new Mesh(g, yields(this.leather));
    m.renderOrder = -5; m.visible = false;
    return m;
  }

  update(dt: number, foot: number): void {
    this.clock.value += dt;
    this.inside.position.y = ROOM.floor - foot - (this.held.visible ? 1.3 : 0);
  }
}
