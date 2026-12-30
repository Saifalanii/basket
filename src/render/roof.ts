import {
  BufferAttribute, BufferGeometry, Color, CustomBlending, Group, IcosahedronGeometry, InstancedMesh, Mesh, MeshBasicMaterial, MeshLambertMaterial, Object3D, OneFactor, OneMinusSrcAlphaFactor, PlaneGeometry, RepeatWrapping, ShaderMaterial, SRGBColorSpace, TextureLoader,
} from 'three';
import { ROOM } from '../physics/dimensions.ts';
import { beside, noise } from './beach.ts';

function heap(x: number, z: number): number {
  const d = beside(x, z);
  if (d < -0.05) return -0.25;
  const far = 1 - Math.exp(-Math.max(0, d) / 0.25);
  return (0.05 + 0.06 * noise(x * 2.3 + 5, z * 2.3)) * (1 - far) + 0.09 * noise(x * 1.3 + 2, z * 1.5) * far;
}
/** The strings of bulbs, measured from the ground: they sag between their hooks. */
const STRINGS = [{ from: -2.6, to: 2.7, high: 3.25, tilt: 0.5, sag: 0.95, z: -3.3, bulbs: 8 }, { from: -2.9, to: 2.4, high: 1.95, tilt: -0.5, sag: 0.55, z: -3.75, bulbs: 10 }];
const hang = (s: (typeof STRINGS)[number], k: number): [number, number, number] => [s.from + (s.to - s.from) * k, s.high + s.tilt * (k - 0.5) - s.sag * 4 * k * (1 - k), s.z];

/** The case stands in the pebbles of a flat roof at night, under a string of bulbs; the city over the river is only coloured light. */
export class RoofView {
  readonly group = new Group();
  private readonly ground = new Group();
  private readonly floor = new MeshLambertMaterial({ vertexColors: true, transparent: true });
  private readonly far = new MeshBasicMaterial({ toneMapped: false });
  private readonly sheet: Mesh;
  private readonly lights: ShaderMaterial;
  private readonly bulbs: Mesh;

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
        // Each bulb of the lower string lights a bit of it.
        c += vec3(0.30, 0.13, 0.035) * (0.55 + 0.45 * cos((vP.x + 2.635) * 11.855)) * smoothstep(0.25, 0.8, y);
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

    // Each bulb is a picture of a real one, with its glow around it. The string farther away is less in focus.
    const at: number[] = [], q: number[] = [], trait: number[] = [], line: number[] = [], across: number[] = [], order: number[] = [], idx: number[] = [], corner = [0, 1, 2, 0, 2, 3];
    for (const s of STRINGS) {
      for (let i = 0; i < s.bulbs; i++) {
        const first = at.length / 3;
        for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { at.push(...hang(s, (i + 0.5) / s.bulbs)); q.push(u, v); trait.push(0.86 + 0.14 * noise(i * 3.7, s.z * 5), s.z < -3.5 ? 0.034 : 0.016); }
        idx.push(...corner.map((k) => first + k));
      }
      const parts = 48, first = line.length / 3;
      for (let i = 0; i <= parts; i++) {
        const [x, y, z] = hang(s, i / parts);
        line.push(x, y - 0.024, z - 0.01, x, y + 0.024, z - 0.01); across.push(0, -1, 0, 1);
        if (i < parts) order.push(...[0, 2, 3, 0, 3, 1].map((k) => first + i * 2 + k));
      }
    }
    // The cable and what hangs from it move together in the wind.
    const sway = 'uniform float uTime; vec3 sway(vec3 p) { return p + vec3(0.0, 0.012 * sin(uTime * 0.9 + p.x * 2.0), 0.0); }';
    const uTime = { value: 0 }, make = (points: number[], edge: number[], index: number[]) => {
      const b = new BufferGeometry();
      b.setIndex(index); b.setAttribute('position', new BufferAttribute(new Float32Array(points), 3)); b.setAttribute('aQ', new BufferAttribute(new Float32Array(edge), 2));
      return b;
    };
    const cord = new Mesh(make(line, across, order), new ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uTime },
      vertexShader: `attribute vec2 aQ; ${sway} varying float vV; void main() { vV = aQ.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(sway(position), 1.0); }`,
      fragmentShader: 'varying float vV; void main() { gl_FragColor = vec4(0.06, 0.04, 0.07, 0.85 * smoothstep(1.0, 0.25, abs(vV))); }',
    }));
    this.lights = new ShaderMaterial({
      transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, uniforms: { uTime, uBulb: { value: null } },
      vertexShader: `attribute vec2 aQ, aOwn; ${sway} varying vec2 vQ, vOwn;
        void main() { vQ = aQ; vOwn = aOwn;
          float a = 0.07 * sin(uTime * 1.1 + position.x * 3.1) + 0.05 * sin(position.x * 9.0);
          vec2 d = vec2(aQ.x * 0.5, aQ.y * 0.5 - 0.24); // from where it is held
          vec4 p = modelViewMatrix * vec4(sway(position), 1.0); p.xy += mat2(cos(a), sin(a), -sin(a), cos(a)) * d; gl_Position = projectionMatrix * p; }`,
      fragmentShader: `uniform sampler2D uBulb; varying vec2 vQ, vOwn;
        vec4 bulb(vec2 p) { // colour and, in the other half of the picture, what it covers
          vec2 uv = p * vec2(4.0, 2.0) * 0.5 + 0.5; uv.y -= 0.085;
          if (uv.x < 0.01 || uv.x > 0.99 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
          return vec4(texture2D(uBulb, vec2(uv.x * 0.5, uv.y)).rgb, texture2D(uBulb, vec2(uv.x * 0.5 + 0.5, uv.y)).r); }
        void main() {
          vec4 c = bulb(vQ);
          for (int i = 0; i < 10; i++) { float a = float(i) * 2.4, r = vOwn.y * sqrt((float(i) + 1.0) / 10.0); c += bulb(vQ + r * vec2(cos(a), sin(a))); }
          c /= 11.0;
          float d = length(vQ - vec2(0.0, -0.22)), halo = pow(max(0.0, 1.0 - d / 0.78), 2.4);
          gl_FragColor = vec4((c.rgb * 1.12 + vec3(1.0, 0.50, 0.17) * 0.42 * halo) * vOwn.x, c.a); }`,
    });
    const shown = make(at, q, idx);
    shown.setAttribute('aOwn', new BufferAttribute(new Float32Array(trait), 2));
    this.bulbs = new Mesh(shown, this.lights);
    this.bulbs.visible = false;
    cord.frustumCulled = this.bulbs.frustumCulled = false;
    cord.renderOrder = -4.5; this.bulbs.renderOrder = -4;
    this.ground.add(cord, this.bulbs);
    this.group.add(this.ground);
    void this.load();
  }

  private async load(): Promise<void> {
    const loader = new TextureLoader(), [map, normal, city, bulb] = await Promise.all(['pebbles', 'pebbles-n', 'city', 'bulb'].map((name) => loader.loadAsync(`./places/${name}.jpg`)));
    map.colorSpace = city.colorSpace = SRGBColorSpace;
    for (const t of [map, normal]) { t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 8; }
    this.floor.map = map; this.floor.normalMap = normal; this.floor.needsUpdate = true;
    this.far.map = city; this.far.needsUpdate = true;
    this.lights.uniforms.uBulb.value = bulb;
    this.sheet.visible = this.bulbs.visible = true;
  }

  /** `foot` is how much lower the ground lies than the court. */
  update(dt: number, foot: number): void {
    this.ground.position.y = ROOM.floor - foot;
    this.lights.uniforms.uTime.value += dt;
  }
}
