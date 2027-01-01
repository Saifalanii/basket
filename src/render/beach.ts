import {
  BufferAttribute, Color, Group, IcosahedronGeometry, InstancedMesh, Mesh, MeshLambertMaterial, Object3D, PlaneGeometry, ShaderMaterial, Vector3,
} from 'three';
import { ROOM, sideAt } from '../physics/dimensions.ts';
import { picture } from './pictures.ts';
import { yields } from './press.ts';
import { stands } from './scenery.ts';

/** A random number for each corner of a grid. Every one is asked for many times, so they are kept. */
const SPAN = 512, kept = new Float64Array(SPAN * SPAN);
function r(p: number, q: number): number {
  const at = (p + SPAN / 2) * SPAN + q + SPAN / 2, near = Math.abs(p) < SPAN / 2 && Math.abs(q) < SPAN / 2;
  if (near && kept[at]) return kept[at];
  const n = Math.sin(p * 127.1 + q * 311.7) * 43758.5453, v = n - Math.floor(n);
  if (near) kept[at] = v;
  return v;
}
/** A smooth random number between 0 and 1 for each place. */
export function noise(x: number, z: number): number {
  const i = Math.floor(x), j = Math.floor(z), u = x - i, v = z - j, a = u * u * u * (u * (u * 6 - 15) + 10), b = v * v * v * (v * (v * 6 - 15) + 10);
  return (r(i, j) * (1 - a) + r(i + 1, j) * a) * (1 - b) + (r(i, j + 1) * (1 - a) + r(i + 1, j + 1) * a) * b;
}
/** How far a place is from the side of the case, less than 0 under it. Its corners are round at the front and square at the back. */
export function beside(x: number, z: number): number {
  const r = z < -ROOM.depth / 2 ? 0.01 : 0.27, hw = 0.075 + sideAt(Math.max(-ROOM.depth, z)), hd = ROOM.depth / 2 + 0.075, qx = Math.abs(x) - hw + r, qz = Math.abs(z + ROOM.depth / 2) - hd + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) - r;
}
/** The nearest row of a ground goes on far to the front: the view moves up when the case has broken. */
export function onwards(g: PlaneGeometry): PlaneGeometry {
  const p = g.attributes.position;
  for (let i = p.count - g.parameters.widthSegments - 1; i < p.count; i++) p.setZ(i, 4.5);
  return g;
}
/** What the wind leaves: soft hollows between long, narrow crests. */
function dunes(x: number, z: number): number {
  const wx = x + 0.5 * noise(x * 0.9 + 3, z * 0.9), wz = z + 0.55 * noise(x * 0.8, z * 0.8 + 9);
  const crest = (n: number) => Math.max(0, 1 - Math.sqrt((2 * n - 1) ** 2 + 0.003));
  return 0.155 * crest(noise(wx * 1.15 + 11.3, wz * 1.9 + 2.1)) ** 1.7 + 0.04 * crest(noise(wx * 2.6 + 5, wz * 4.3)) ** 1.6 + 0.05 * noise(x * 1.1, z * 1.1);
}
/** Sand that the wind has piled up against what lies there (tools/beach.py): a line from x, z to x, z, how far it reaches and how high. */
const DRIFTS = [[-1.25, -2.84, -0.25, -2.84, 0.11, 0.070], [0.66, -2.60, 0.92, -2.66, 0.13, 0.045], [-0.42, -2.55, -0.30, -2.55, 0.08, 0.035], [0.98, -3.00, 1.18, -3.02, 0.10, 0.020]];
function drifts(x: number, z: number): number {
  let y = 0;
  for (const [a, b, c, d, reach, high] of DRIFTS) {
    const u = c - a, v = d - b, k = Math.min(1, Math.max(0, ((x - a) * u + (z - b) * v) / (u * u + v * v)));
    y += high * Math.exp(-((Math.hypot(x - a - u * k, z - b - v * k) / reach) ** 2));
  }
  return y;
}
/** The height of the sand, with a little bank where the case has sunk in. */
export function sand(x: number, z: number): number {
  const d = beside(x, z);
  if (d < -0.07) return -0.25;
  const near = Math.max(0, d), bank = 0.06 + 0.09 * noise(x * 2.1 + 7, z * 2.1) + 0.012 * noise(x * 11, z * 11), far = 1 - Math.exp(-near / 0.2);
  return bank * (1 - far) + (dunes(x, z) + drifts(x, z)) * far;
}

/** The case stands a little sunk in fine sand, seen from close by: the grains beside it are sharp, the surf behind is only light and colour. */
export class BeachView {
  readonly group = new Group();
  readonly loaded: Promise<void>;
  /** What lies on the ground, which is lower where the case has a foot. */
  private readonly ground = new Group();
  private readonly floor = new MeshLambertMaterial({ color: new Color(0.97, 1.18, 1.22), vertexColors: true, transparent: true });
  private readonly sea: ShaderMaterial;
  private readonly sheet: Mesh;

  constructor() {
    // Far out of focus: sky, sea, and surf that rolls up the sand and back.
    this.sea = new ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uShore: { value: 0 } },
      vertexShader: 'varying vec2 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: /* glsl */ `
        uniform float uTime, uShore; varying vec2 vP;
        float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        float soft(vec2 p) { return 0.6 * n(p) + 0.4 * n(p * 2.1 + 5.0); }
        void main() {
          float y = vP.y - uShore, t = uTime;
          vec3 c = vec3(0.94, 0.98, 0.98);
          if (y > 0.8) { // sky
            c = mix(vec3(0.62, 0.86, 0.95), vec3(0.16, 0.47, 0.83), smoothstep(0.9, 5.6, y));
            if (y > 1.1) c = mix(c, vec3(1.0), 0.5 * smoothstep(0.5, 0.85, soft(vec2(vP.x * 0.35 + t * 0.012, y * 0.75))) * smoothstep(1.1, 2.0, y));
          }
          if (y < 1.12 && y > -0.2) {
            vec3 sea = mix(vec3(0.16, 0.70, 0.66), vec3(0.005, 0.40, 0.46), smoothstep(0.15, 0.95, y));
            sea *= 0.86 + 0.3 * n(vec2(vP.x * 0.5 - t * 0.06, y * 5.0 + t * 0.12));
            c = mix(sea, c, smoothstep(0.86, 1.12, y));
            // Two lines of surf, the nearer one coming and going.
            float top = 0.36 + 0.07 * sin(t * 0.55) + 0.22 * (soft(vec2(vP.x * 0.8 + t * 0.05, t * 0.11)) - 0.5);
            float foam = smoothstep(top + 0.13, top - 0.12, y) * (0.72 + 0.4 * n(vec2(vP.x * 1.3, y * 4.0 - t * 0.25)));
            foam = max(foam, 0.32 * exp(-pow((y - 0.68 - 0.03 * sin(t * 0.4 + 2.0)) / 0.05, 2.0)) * smoothstep(0.35, 0.7, n(vec2(vP.x * 0.6 - t * 0.04, 3.0))));
            c = mix(c, vec3(0.94, 0.98, 0.98), clamp(foam, 0.0, 1.0));
          }
          c = mix(vec3(0.78, 0.51, 0.25), c, smoothstep(-0.16, 0.12, y - 0.028 * sin(t * 0.55)));
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`,
    });
    const vista = new Mesh(new PlaneGeometry(9, 14), this.sea);
    vista.position.set(0, -1, -6);
    // The far end of a wall that has fallen reaches beyond it.
    vista.renderOrder = -10; this.sea.depthWrite = false;
    this.group.add(vista);

    const nx = 130, nz = 160, g = onwards(new PlaneGeometry(5.6, 6.4, nx, nz).rotateX(-Math.PI / 2).translate(0, 0, -2));
    const p = g.attributes.position as BufferAttribute, uv = g.attributes.uv as BufferAttribute, tint = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), y = sand(x, z), drop = beside(x, z) < 0 ? y : 0, atSide = Math.abs(x) > 1 && z > -ROOM.depth - 0.02;
      p.setY(i, y);
      // Where it stands up against the glass, the grains follow the height instead.
      uv.setXY(i, (x - (atSide ? Math.sign(x) * drop : 0)) / 1.1, (-z + (atSide ? 0 : drop * (z > -1 ? -1 : 1))) / 1.1);
    }
    g.computeVertexNormals();
    // A low sun from the left: warm light on one side of each crest, amber shade on the other.
    const low = new Vector3(-0.72, 0.5, -0.38).normalize(), at = new Vector3(), up = new Vector3(0, 1, 0), lit = new Color('#fff6e4'), shade = new Color('#c08a5c'), c = new Color();
    for (let i = 0; i < p.count; i++) {
      const side = beside(p.getX(i), p.getZ(i)), d = Math.max(0, side), cut = Math.min(1, Math.max(0, 1 - side / 0.04));
      // Against the glass the bank is cut off sharp, but takes the light like the sand on top.
      at.fromBufferAttribute(g.attributes.normal as BufferAttribute, i).lerp(up, cut).normalize();
      g.attributes.normal.setXYZ(i, at.x, at.y, at.z);
      const k = Math.min(1, Math.max(0, 0.5 + 1.55 * (at.dot(low) - low.y)));
      c.copy(shade).lerp(lit, k * k * (3 - 2 * k)).multiplyScalar(1.75 * (1 - 0.3 * Math.exp(-d / 0.035)));
      tint.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute('color', new BufferAttribute(tint, 3));
    this.floor.normalScale.set(1.7, 1.7);
    // Out of focus with distance, and away into the surf. A few grains glint, others as the phone tilts.
    this.floor.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;\nfloat grain(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }')
        .replace('#include <map_fragment>', 'diffuseColor *= texture2D(map, vMapUv, 6.0 * smoothstep(2.6, 3.9, -vAt.z));\ndiffuseColor.a = 1.0 - smoothstep(3.7, 5.1, -vAt.z);')
        .replace('#include <opaque_fragment>', `vec2 cell = floor(vMapUv * 190.0), in1 = fract(vMapUv * 190.0) - 0.5;
          float glint = step(0.982, grain(cell)) * smoothstep(0.42, 0.1, length(in1)) * (0.5 + 0.5 * sin(grain(cell + 3.0) * 40.0 + cameraPosition.x * 9.0));
          outgoingLight += vec3(1.0, 0.93, 0.8) * glint * 0.75 * vColor.rgb * (1.0 - smoothstep(2.2, 3.4, -vAt.z));
          #include <opaque_fragment>`);
    };
    const ground = new Mesh(g, yields(this.floor));
    ground.renderOrder = -5;
    ground.visible = false;
    this.sheet = ground;
    // Nobody sees what lies under the case.
    const corners = g.index!.array, kept: number[] = [];
    for (let i = 0; i < corners.length; i += 3) if ([0, 1, 2].some((k) => beside(p.getX(corners[i + k]), p.getZ(corners[i + k])) > -0.12)) kept.push(corners[i], corners[i + 1], corners[i + 2]);
    g.setIndex(kept);
    this.ground.add(ground);

    // Single grains, thrown up against the case and lying on its foot.
    const many = 1100, grains = new InstancedMesh(new IcosahedronGeometry(1, 0), yields(new MeshLambertMaterial()), many), o = new Object3D();
    const colours = ['#e2b271', '#d19a55', '#f3d7a4', '#b97b40', '#fff0d2'];
    let seed = 7;
    const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < many; i++) {
      let x = 0, z = 0, d = 0;
      do { x = -1.4 + 2.8 * r(); z = 0.3 - 2.8 * r(); d = beside(x, z); } while (d < -0.05 || r() > Math.exp(-Math.max(0, d) / 0.05) + 0.03);
      const k = 0.0035 + 0.0035 * r() ** 2;
      o.position.set(x, sand(x, z) + k * 0.4, z); o.rotation.set(r() * 6, r() * 6, r() * 6); o.scale.set(k * (0.8 + 0.5 * r()), k * (0.6 + 0.4 * r()), k);
      o.updateMatrix(); grains.setMatrixAt(i, o.matrix); grains.setColorAt(i, c.set(colours[Math.floor(r() * colours.length)]));
    }
    this.ground.add(grains);
    // What the sea has left, made in Blender (tools/beach.py).
    const left = stands([{ file: 'beach-front.webp', at: [-1.9, 1.9, -0.06, 0.92, -2.36] }]);
    this.ground.add(left.all);
    this.group.add(this.ground);
    this.loaded = Promise.all([this.load(), left.loaded]).then(() => {});
  }

  /** The grains are a photograph of real sand. */
  private async load(): Promise<void> {
    const [map, normal] = await Promise.all([picture('sand.jpg'), picture('sand-n.jpg', false)]);
    this.floor.map = map; this.floor.normalMap = normal; this.floor.needsUpdate = true;
    this.sheet.visible = true;
  }

  /** `foot` is how much lower the ground lies than the court. */
  update(dt: number, foot: number): void {
    if (!this.group.visible) return;
    this.sea.uniforms.uTime.value += dt;
    this.sea.uniforms.uShore.value = this.ground.position.y = ROOM.floor - foot;
  }
}
