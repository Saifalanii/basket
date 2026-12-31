import {
  BufferAttribute, Color, Group, IcosahedronGeometry, InstancedMesh, Mesh, MeshBasicMaterial, MeshLambertMaterial, Object3D, PlaneGeometry, ShaderMaterial, Vector3,
} from 'three';
import { ROOM } from '../physics/dimensions.ts';
import { beside, noise, onwards } from './beach.ts';
import { picture } from './pictures.ts';
import { yields, yieldsToo } from './press.ts';

/** Craters: where, how wide, how deep. Old ones, worn down: shallow, and none of them quite round. */
const CRATERS = [[-0.62, -1.95, 0.42, 0.085], [0.95, -2.55, 0.55, 0.12], [1.42, -0.8, 0.2, 0.03], [-1.2, -0.5, 0.1, 0.018], [-0.2, -2.1, 0.17, 0.022], [0.62, -1.75, 0.09, 0.014], [-0.75, -1.72, 0.07, 0.012], [-0.4, -3.3, 0.45, 0.06]];
/** Fine dust with a little bank where the case has sunk in. */
function dust(x: number, z: number): number {
  const d = beside(x, z);
  if (d < -0.07) return -0.25;
  const near = Math.max(0, d), far = 1 - Math.exp(-near / 0.16);
  let y = 0.09 * noise(x * 0.9 + 4, z * 0.9 + 1) + 0.034 * noise(x * 2.9, z * 2.9 + 8) + 0.016 * noise(x * 7.3 + 2, z * 7.3) + 0.007 * noise(x * 15, z * 15);
  for (const [cx, cz, r, deep] of CRATERS) {
    const turn = Math.atan2(z - cz, x - cx), q = Math.hypot(x - cx, z - cz) / (r * (0.8 + 0.4 * noise(Math.cos(turn) * 1.4 + cx * 9, Math.sin(turn) * 1.4 + cz * 9)));
    if (q < 2.5) y += deep * (0.3 * Math.exp(-(((q - 1.05) / 0.42) ** 2)) - Math.exp(-((q / 0.72) ** 4)));
  }
  return (0.035 + 0.05 * noise(x * 2.3 + 7, z * 2.3) + 0.01 * noise(x * 12, z * 12)) * (1 - far) + y * far;
}
/** The sun is low, on the left: long shadows, as in the photographs. */
const SUN = new Vector3(-0.78, 0.5, 0.38).normalize();

/** The case stands a little sunk in the dust of the Moon; the hills, the stars and the Earth are out of focus. */
export class MoonView {
  readonly group = new Group();
  readonly loaded: Promise<void>;
  private readonly ground = new Group();
  private readonly floor = new MeshLambertMaterial({ color: new Color(0.92, 0.965, 0.89), vertexColors: true, transparent: true });
  private readonly far = new MeshBasicMaterial({ toneMapped: false });
  private readonly sheet: Mesh;

  constructor() {
    const vista = new Mesh(new PlaneGeometry(9, 14), this.far);
    vista.position.set(0, 1.72, -6);
    // The far end of a wall that has fallen reaches beyond it.
    vista.renderOrder = -10; this.far.depthWrite = false;
    this.ground.add(vista);

    const g = onwards(new PlaneGeometry(5.6, 5.6, 150, 150).rotateX(-Math.PI / 2).translate(0, 0, -1.6));
    const p = g.attributes.position as BufferAttribute, uv = g.attributes.uv as BufferAttribute, tint = new Float32Array(p.count * 3), n = new Vector3(), c = new Color();
    const high = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) p.setY(i, high[i] = dust(p.getX(i), p.getZ(i)));
    /** How bright the sun makes the ground there. */
    const light = (x: number, z: number) => {
      const e = 0.03, side = beside(x, z);
      n.set(dust(x - e, z) - dust(x + e, z), 2 * e, dust(x, z - e) - dust(x, z + e)).normalize();
      const sun = side < 0.03 ? 0.55 : Math.max(0, n.dot(SUN)) / SUN.y;
      return (0.07 + 0.90 * Math.min(1.5, sun) ** 1.7) * (side < 0 ? 0.6 : 1 - 0.5 * Math.exp(-side / 0.04));
    };
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), drop = beside(x, z) < 0 ? high[i] : 0, atSide = Math.abs(x) > 1 && z > -ROOM.depth - 0.02;
      uv.setXY(i, (x - (atSide ? Math.sign(x) * drop : 0)) / 0.9, (-z + (atSide ? 0 : drop * (z > -1 ? -1 : 1))) / 0.9);
      const k = light(x, z);
      c.setRGB(k, k * 0.99, k * 0.985).toArray(tint, i * 3);
    }
    g.setAttribute('color', new BufferAttribute(tint, 3));
    g.computeVertexNormals();
    const corners = g.index!.array, kept: number[] = [];
    for (let i = 0; i < corners.length; i += 3) if ([0, 1, 2].some((k) => beside(p.getX(corners[i + k]), p.getZ(corners[i + k])) > -0.12)) kept.push(corners[i], corners[i + 1], corners[i + 2]);
    g.setIndex(kept);
    // The grains catch the low sun; the picture itself is almost one grey.
    this.floor.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vFar;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFar = -position.z;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFar;')
        .replace('#include <map_fragment>', `float soft = smoothstep(2.3, 4.0, vFar);
          vec3 grain = mix(texture2D(map, vMapUv).rgb, textureLod(map, vMapUv, 2.0 + 5.0 * soft).rgb, min(1.0, soft * 3.0));
          diffuseColor.rgb *= grain;
          diffuseColor.a = 1.0 - smoothstep(2.9, 4.2, vFar);`);
    };
    this.sheet = new Mesh(g, yields(this.floor));
    this.sheet.renderOrder = -5;
    this.sheet.visible = false;
    this.ground.add(this.sheet);
    this.ground.add(...this.stones());
    this.group.add(this.ground);
    this.loaded = this.load();
  }

  /** Broken rocks, each with the hard shadow of a place without air. */
  private stones(): Object3D[] {
    const many = 190, shape = new IcosahedronGeometry(1, 3), at = shape.attributes.position as BufferAttribute, v = new Vector3();
    for (let i = 0; i < at.count; i++) {
      v.fromBufferAttribute(at, i);
      let k = 0.72 + 0.4 * noise(v.x * 1.7 + 5 + v.z, v.y * 1.7 + v.z * 1.3) + 0.13 * noise(v.x * 5 + v.y * 2, v.z * 5 + 3);
      for (const [x, y, z, cut] of [[0.6, 0.7, 0.4, 0.62], [-0.7, 0.4, 0.6, 0.66], [0.1, 0.9, -0.5, 0.6], [0.9, -0.1, -0.4, 0.68], [-0.5, 0.1, -0.86, 0.66]]) k = Math.min(k, cut / Math.max(0.05, v.x * x + v.y * y + v.z * z));
      v.multiplyScalar(k); at.setXYZ(i, v.x, v.y, v.z);
    }
    shape.computeVertexNormals();
    const sun = { value: SUN };
    const rock = new ShaderMaterial({
      uniforms: { uSun: sun },
      vertexShader: `varying vec3 vN, vAt; varying float vUp; void main() { mat3 m = mat3(instanceMatrix); vN = normalize(m * (normal / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])))); vAt = position * 5.0 + instanceMatrix[3].xyz * 9.0; vec4 w = instanceMatrix * vec4(position, 1.0); vUp = position.y; gl_Position = projectionMatrix * modelViewMatrix * w; }`,
      fragmentShader: `uniform vec3 uSun; varying vec3 vN, vAt; varying float vUp;
        float h(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
        float n(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
        void main() {
          vec3 b = vec3(n(vAt * 1.7), n(vAt * 1.7 + 31.0), n(vAt * 1.7 + 57.0)) - 0.5 + 0.6 * (vec3(n(vAt * 5.0), n(vAt * 5.0 + 31.0), n(vAt * 5.0 + 57.0)) - 0.5);
          float lit = max(0.0, dot(normalize(vN + 0.42 * b), uSun));
          vec3 c = vec3(0.60, 0.59, 0.575) * (0.86 + 0.28 * n(vAt * 2.6)) * (0.13 + 1.05 * lit);
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`,
    });
    const rocks = new InstancedMesh(shape, yieldsToo(rock), many);
    const shades = new InstancedMesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), yieldsToo(new ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
      vertexShader: 'varying vec2 vQ; void main() { vQ = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec2 vQ; void main() { float w = vQ.x < 0.0 ? 1.0 : 1.0 - 0.45 * vQ.x; float d = length(vec2(vQ.x, vQ.y / w)); gl_FragColor = vec4(0.012, 0.011, 0.012, 0.62 * smoothstep(1.0, 0.3, d)); }',
    })), many);
    const o = new Object3D(), turn = Math.atan2(SUN.z, -SUN.x), up = new Vector3(0, 1, 0), n = new Vector3();
    let seed = 9;
    const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const chosen = [[-1.33, -0.75, 0.085], [1.28, -1.5, 0.12], [-0.62, -2.0, 0.1], [0.95, -2.0, 0.06], [1.24, 0.02, 0.05]];
    for (let i = 0; i < many; i++) {
      let [x, z, k] = chosen[i] ?? [0, 0, 0];
      if (!k) {
        k = 0.011 + 0.034 * r() ** 3;
        do { x = -2.1 + 4.2 * r(); z = 0.4 - 3.3 * r(); } while (beside(x, z) < k * 1.1 + 0.01 || r() > 0.35 + Math.exp(-beside(x, z) / 0.2));
      }
      const y = dust(x, z), e = Math.max(0.02, k);
      o.position.set(x, y + k * 0.42, z); o.rotation.set((r() - 0.5) * 0.7, r() * 6, (r() - 0.5) * 0.7); o.scale.set(k * (1 + 0.45 * r()), k * (0.75 + 0.3 * r()), k * (0.9 + 0.3 * r()));
      o.updateMatrix(); rocks.setMatrixAt(i, o.matrix);
      // Its shadow lies along the ground, away from the sun.
      const long = 1.7 * k, sx = x + Math.cos(turn) * long * 0.5, sz = z - Math.sin(turn) * long * 0.5;
      n.set(dust(sx - e, sz) - dust(sx + e, sz), 2 * e, dust(sx, sz - e) - dust(sx, sz + e)).normalize();
      o.position.set(sx, dust(sx, sz) + 0.004, sz); o.quaternion.setFromUnitVectors(up, n); o.rotateY(turn); o.scale.set(long * 1.9, 1, k * 1.9);
      o.updateMatrix(); shades.setMatrixAt(i, o.matrix);
    }
    shades.renderOrder = -4.5;
    rocks.frustumCulled = shades.frustumCulled = false;
    return [shades, rocks];
  }

  private async load(): Promise<void> {
    const [map, sky] = await Promise.all([picture('dust.jpg'), picture('moon.jpg')]);
    this.floor.map = map; this.floor.needsUpdate = true;
    this.far.map = sky; this.far.needsUpdate = true;
    this.sheet.visible = true;
  }

  /** `foot` is how much lower the ground lies than the court. */
  update(_dt: number, foot: number): void { this.ground.position.y = ROOM.floor - foot; }
}
