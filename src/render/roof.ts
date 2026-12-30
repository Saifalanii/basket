import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, Group, IcosahedronGeometry, InstancedMesh, Mesh, MeshBasicMaterial, MeshLambertMaterial, Object3D, PlaneGeometry, RepeatWrapping, ShaderMaterial, SRGBColorSpace, TextureLoader,
} from 'three';
import { ROOM } from '../physics/dimensions.ts';
import { beside, noise } from './beach.ts';

function heap(x: number, z: number): number {
  const d = beside(x, z);
  if (d < -0.05) return -0.25;
  const far = 1 - Math.exp(-Math.max(0, d) / 0.25);
  return (0.05 + 0.06 * noise(x * 2.3 + 5, z * 2.3)) * (1 - far) + 0.09 * noise(x * 1.3 + 2, z * 1.5) * far;
}
/** Where the bulbs hang, measured from the ground: two strings that sag between their hooks. */
const BULBS: [number, number, number][] = [];
for (const [from, to, high, sag, z, n] of [[-2.6, 2.7, 3.15, 1.05, -3.3, 9], [-2.9, 2.4, 1.75, 0.6, -3.75, 10]]) {
  for (let i = 0; i < n; i++) { const k = (i + 0.5) / n; BULBS.push([from + (to - from) * k, high + 0.5 * (k - 0.5) * (z > -3.5 ? 1 : -1) - sag * 4 * k * (1 - k), z]); }
}

/** The case stands in the pebbles of a flat roof at night, under a string of bulbs; the city over the river is only coloured light. */
export class RoofView {
  readonly group = new Group();
  private readonly ground = new Group();
  private readonly floor = new MeshLambertMaterial({ vertexColors: true, transparent: true });
  private readonly far = new MeshBasicMaterial({ toneMapped: false });
  private readonly sheet: Mesh;
  private readonly lights: ShaderMaterial;

  constructor() {
    const vista = new Mesh(new PlaneGeometry(9, 14), this.far);
    vista.position.set(0, 1.72, -6);
    this.ground.add(vista);

    // The low wall round the roof, out of focus as well.
    const wall = new Mesh(new PlaneGeometry(8, 1.3), new ShaderMaterial({
      transparent: true, depthWrite: false,
      vertexShader: 'varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec2 vP; void main() {
        float y = vP.y + 0.65, cap = smoothstep(0.66, 0.73, y);
        vec3 c = mix(vec3(0.05, 0.035, 0.06), vec3(0.16, 0.09, 0.085), smoothstep(0.0, 0.7, y)) * (0.8 + 0.25 * sin(vP.x * 1.9 + 0.6));
        c = mix(c, vec3(0.34, 0.19, 0.15), cap);
        gl_FragColor = vec4(c, 1.0 - smoothstep(0.80, 0.88, y));
        #include <colorspace_fragment>
      }`,
    }));
    wall.position.set(0, 0.6, -4.4);
    wall.renderOrder = -7;
    this.ground.add(wall);

    const g = new PlaneGeometry(5.6, 6.4, 100, 120).rotateX(-Math.PI / 2).translate(0, 0, -2);
    const p = g.attributes.position as BufferAttribute, uv = g.attributes.uv as BufferAttribute, tint = new Float32Array(p.count * 3);
    const warm = new Color('#ffdcb4'), city = new Color('#9a96ff'), c = new Color();
    /** Warm under the bulbs, violet where only the city reaches. */
    const light = (x: number, z: number) => {
      const pool = 0.35 + 0.65 * noise(x * 0.9 + 7, z * 0.8 + 3), side = beside(x, z);
      return c.copy(city).multiplyScalar(0.55).lerp(warm, pool).multiplyScalar((0.75 + 0.65 * pool) * (side < 0 ? 0.7 : 1 - 0.45 * Math.exp(-side / 0.05)));
    };
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), y = heap(x, z), drop = beside(x, z) < 0 ? y : 0, atSide = Math.abs(x) > 1 && z > -ROOM.depth - 0.02;
      p.setY(i, y);
      uv.setXY(i, (x - (atSide ? Math.sign(x) * drop : 0)) / 1.5, (-z + (atSide ? 0 : drop * (z > -1 ? -1 : 1))) / 1.5);
      light(x, z).toArray(tint, i * 3);
    }
    g.setAttribute('color', new BufferAttribute(tint, 3));
    g.computeVertexNormals();
    const corners = g.index!.array, kept: number[] = [];
    for (let i = 0; i < corners.length; i += 3) if ([0, 1, 2].some((k) => beside(p.getX(corners[i + k]), p.getZ(corners[i + k])) > -0.12)) kept.push(corners[i], corners[i + 1], corners[i + 2]);
    g.setIndex(kept);
    this.floor.normalScale.set(1.5, 1.5);
    this.floor.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vFar;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFar = -position.z;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFar;')
        .replace('#include <map_fragment>', `float soft = smoothstep(2.4, 3.8, vFar);
          vec3 stone = mix(texture2D(map, vMapUv).rgb, textureLod(map, vMapUv, 3.0 + 4.0 * soft).rgb, min(1.0, soft * 4.0));
          diffuseColor.rgb *= mix(vec3(dot(stone, vec3(0.33))), stone, 0.45);
          diffuseColor.a = 1.0 - smoothstep(4.0, 4.6, vFar);`)
        .replace('#include <normal_fragment_maps>', 'vec3 mapN = texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0; mapN.xy *= normalScale * (1.0 - min(1.0, soft * 3.0)); normal = normalize(tbn * mapN);');
    };
    this.sheet = new Mesh(g, this.floor);
    this.sheet.renderOrder = -5;
    this.sheet.visible = false;
    this.ground.add(this.sheet);

    // Loose pebbles, most of them against the case.
    const many = 620, stones = new InstancedMesh(new IcosahedronGeometry(1, 2), new MeshLambertMaterial(), many), o = new Object3D(), own = new Color();
    const kinds = ['#8c8a8c', '#a5a09a', '#6b6d75', '#c9c4bb', '#7d7068'];
    let seed = 5;
    const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < many; i++) {
      let x = 0, z = 0, d = 0;
      do { x = -1.7 + 3.4 * r(); z = 0.4 - 3.1 * r(); d = beside(x, z); } while (d < 0.012 || r() > Math.exp(-(d - 0.012) / 0.1) + 0.12);
      const k = 0.014 + 0.016 * r();
      o.position.set(x, heap(x, z) + k * 0.25, z); o.rotation.set((r() - 0.5) * 0.9, r() * 6, (r() - 0.5) * 0.9); o.scale.set(k * (1 + 0.5 * r()), k * (0.55 + 0.2 * r()), k);
      o.updateMatrix(); stones.setMatrixAt(i, o.matrix);
      own.set(kinds[Math.floor(r() * kinds.length)]); stones.setColorAt(i, own.multiply(light(x, z)).multiplyScalar(0.8));
    }
    this.ground.add(stones);

    // Bulbs out of focus are round discs of light with a glow; the wire is a faint line.
    const n = BULBS.length, quad = [[-1, -1], [1, -1], [1, 1], [-1, 1]], at = new Float32Array(n * 12), q = new Float32Array(n * 8), idx: number[] = [];
    BULBS.forEach((b, i) => {
      quad.forEach(([u, v], k) => { at.set(b, (i * 4 + k) * 3); q.set([u, v], (i * 4 + k) * 2); });
      idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
    });
    const bg = new BufferGeometry();
    bg.setIndex(idx); bg.setAttribute('position', new BufferAttribute(at, 3)); bg.setAttribute('aQ', new BufferAttribute(q, 2));
    this.lights = new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uTime: { value: 0 } },
      vertexShader: `attribute vec2 aQ; uniform float uTime; varying vec2 vQ; varying float vA;
        void main() { vQ = aQ; vA = 0.92 + 0.08 * sin(uTime * 1.3 + position.x * 7.0);
          vec4 p = modelViewMatrix * vec4(position + vec3(0.02 * sin(uTime * 0.7 + position.x), 0.012 * sin(uTime * 0.9 + position.x * 2.0), 0.0), 1.0); p.xy += aQ * 0.34; gl_Position = projectionMatrix * p; }`,
      fragmentShader: `varying vec2 vQ; varying float vA; void main() {
        float d = length(vQ), disc = smoothstep(0.25, 0.21, d) * (0.8 + 0.35 * smoothstep(0.12, 0.22, d));
        gl_FragColor = vec4((vec3(1.0, 0.74, 0.40) * disc * 0.95 + vec3(1.0, 0.46, 0.16) * 0.26 * pow(max(0.0, 1.0 - d), 2.2)) * vA, 1.0); }`,
    });
    const wire = new BufferGeometry(), line: number[] = [], across: number[] = [], order: number[] = [];
    BULBS.slice(1).forEach((b, i) => {
      const a = BULBS[i], from = line.length / 3;
      if (a[2] !== b[2]) return;
      for (const [e, v] of [[a, -1], [b, -1], [b, 1], [a, 1]] as const) { line.push(e[0], e[1] + 0.055 + v * 0.03, e[2] - 0.02); across.push(0, v); }
      order.push(from, from + 1, from + 2, from, from + 2, from + 3);
    });
    wire.setIndex(order); wire.setAttribute('position', new BufferAttribute(new Float32Array(line), 3)); wire.setAttribute('aQ', new BufferAttribute(new Float32Array(across), 2));
    const cord = new Mesh(wire, new ShaderMaterial({
      transparent: true, depthWrite: false,
      vertexShader: 'attribute vec2 aQ; varying float vV; void main() { vV = aQ.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying float vV; void main() { gl_FragColor = vec4(0.05, 0.03, 0.07, 0.6 * smoothstep(1.0, 0.2, abs(vV))); }',
    }));
    cord.renderOrder = -4.5;
    this.ground.add(cord);
    const bulbs = new Mesh(bg, this.lights);
    bulbs.frustumCulled = false;
    bulbs.renderOrder = -4;
    this.ground.add(bulbs);
    this.group.add(this.ground);
    void this.load();
  }

  private async load(): Promise<void> {
    const loader = new TextureLoader(), [map, normal, city] = await Promise.all(['pebbles', 'pebbles-n', 'city'].map((name) => loader.loadAsync(`./places/${name}.jpg`)));
    map.colorSpace = city.colorSpace = SRGBColorSpace;
    for (const t of [map, normal]) { t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 8; }
    this.floor.map = map; this.floor.normalMap = normal; this.floor.needsUpdate = true;
    this.far.map = city; this.far.needsUpdate = true;
    this.sheet.visible = true;
  }

  /** `foot` is how much lower the ground lies than the court. */
  update(dt: number, foot: number): void {
    this.ground.position.y = ROOM.floor - foot;
    this.lights.uniforms.uTime.value += dt;
  }
}
