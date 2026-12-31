import {
  BufferAttribute, BufferGeometry, Color, DoubleSide, Group, IcosahedronGeometry, InstancedMesh, Mesh, MeshBasicMaterial, MeshLambertMaterial, Object3D, PlaneGeometry, ShaderMaterial, Vector3,
} from 'three';
import { ROOM } from '../physics/dimensions.ts';
import { beside, noise, onwards } from './beach.ts';
import { picture } from './pictures.ts';
import { yields } from './press.ts';

/** An old road: level, but not quite, with dust blown up against the case. */
function road(x: number, z: number): number {
  const d = beside(x, z);
  if (d < -0.05) return -0.25;
  return 0.02 * noise(x * 1.3 + 5, z * 1.3) - 0.012 + 0.03 * noise(x * 2.7, z * 2.7 + 4) * Math.exp(-Math.max(0, d) / 0.09);
}

/** After the end of the world: the case stands on a cracked road, among rubble and dry grass. The city is out of focus. */
export class RuinsView {
  readonly group = new Group();
  readonly loaded: Promise<void>;
  private readonly ground = new Group();
  private readonly floor = new MeshLambertMaterial({ vertexColors: true, transparent: true });
  private readonly far = new MeshBasicMaterial({ toneMapped: false });
  private readonly sheet: Mesh;
  private readonly ash: Mesh<BufferGeometry, ShaderMaterial>;
  private readonly grass: { value: number } = { value: 0 };

  constructor() {
    const vista = new Mesh(new PlaneGeometry(9, 14), this.far);
    vista.position.set(0, 1.72, -6);
    vista.renderOrder = -10; this.far.depthWrite = false;
    this.ground.add(vista);

    const g = onwards(new PlaneGeometry(5.6, 6.4, 100, 120).rotateX(-Math.PI / 2).translate(0, 0, -2));
    const p = g.attributes.position as BufferAttribute, uv = g.attributes.uv as BufferAttribute, tint = new Float32Array(p.count * 3), wear = new Float32Array(p.count * 2), c = new Color();
    /** The low sun behind, and the shade of the case. */
    const light = (x: number, z: number) => {
      const side = beside(x, z), k = 0.86 + 0.3 * noise(x * 0.8 + 3, z * 0.8);
      return c.setRGB(0.80, 0.62, 0.48).multiplyScalar(k * (side < 0 ? 0.55 : 1 - 0.55 * Math.exp(-side / 0.06)));
    };
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), y = road(x, z), drop = beside(x, z) < 0 ? y : 0, atSide = Math.abs(x) > 1 && z > -ROOM.depth - 0.02;
      p.setY(i, y);
      uv.setXY(i, (x - (atSide ? Math.sign(x) * drop : 0)) / 2.3 + 0.36, (-z + (atSide ? 0 : drop * (z > -1 ? -1 : 1))) / 2.3);
      light(x, z).toArray(tint, i * 3);
      // Where dust lies, and where the paint has worn: worked out here once, not for every point of every picture.
      wear.set([0.7 * noise(x * 1.5 + 3, z * 1.5 + 3) + 0.3 * noise(x * 5, z * 5), noise(x * 9, z * 9)], i * 2);
    }
    g.setAttribute('color', new BufferAttribute(tint, 3));
    g.setAttribute('aWear', new BufferAttribute(wear, 2));
    g.computeVertexNormals();
    const corners = g.index!.array, kept: number[] = [];
    for (let i = 0; i < corners.length; i += 3) if ([0, 1, 2].some((k) => beside(p.getX(corners[i + k]), p.getZ(corners[i + k])) > -0.12)) kept.push(corners[i], corners[i + 1], corners[i + 2]);
    g.setIndex(kept);
    this.floor.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aWear; varying vec3 vAt; varying vec2 vWear;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position; vWear = aWear;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; varying vec2 vWear;')
        .replace('#include <map_fragment>', `float away = -vAt.z, soft = smoothstep(2.3, 4.0, away);
          vec3 tar = mix(texture2D(map, vMapUv).rgb, textureLod(map, vMapUv, 2.0 + 4.0 * soft).rgb, min(1.0, soft * 3.0));
          float grey = dot(tar, vec3(0.33));
          // What is left of a double yellow line. It has gone where the road has cracked.
          float line = max(smoothstep(0.052, 0.044, abs(vAt.x + 0.52)), smoothstep(0.052, 0.044, abs(vAt.x + 0.70)));
          line *= smoothstep(0.30, 0.44, grey * 0.55 + vWear.y * 0.42) * smoothstep(0.13, 0.24, grey);
          tar = mix(tar, vec3(0.80, 0.50, 0.08) * (0.45 + 1.1 * grey), line * 0.88);
          // Dust that the wind has left.
          float dust = smoothstep(0.52, 0.86, vWear.x + 0.12 * soft);
          tar = mix(tar, vec3(0.50, 0.37, 0.25) * (0.8 + 0.4 * grey), 0.62 * dust);
          diffuseColor.rgb *= tar;
          diffuseColor.a = 1.0 - smoothstep(3.7, 5.0, away);`);
    };
    this.sheet = new Mesh(g, yields(this.floor));
    this.sheet.renderOrder = -5;
    this.sheet.visible = false;
    this.ground.add(this.sheet, this.rubble(light), this.weeds(light));
    this.ash = this.ashes();
    this.ground.add(this.ash);
    this.group.add(this.ground);
    this.loaded = this.load();
  }

  /** Broken concrete, and a brick here and there. */
  private rubble(light: (x: number, z: number) => Color): Object3D {
    const many = 330, shape = new IcosahedronGeometry(1, 2), at = shape.attributes.position as BufferAttribute, v = new Vector3();
    for (let i = 0; i < at.count; i++) {
      v.fromBufferAttribute(at, i);
      let k = 1.05;
      // Flat faces, as where concrete has broken.
      for (const [x, y, z, cut] of [[0.62, 0.7, 0.35, 0.6], [-0.75, 0.5, 0.43, 0.66], [0.1, 0.85, -0.52, 0.55], [0.9, -0.2, -0.4, 0.7], [-0.5, 0.1, -0.86, 0.62], [0.2, 0.2, 0.96, 0.68], [-0.3, 0.95, 0.1, 0.62]]) k = Math.min(k, cut / Math.max(0.05, v.x * x + v.y * y + v.z * z));
      v.multiplyScalar(k * (0.95 + 0.08 * noise(v.x * 6 + 3, v.y * 6 + v.z * 4))); at.setXYZ(i, v.x, v.y, v.z);
    }
    shape.computeVertexNormals();
    const stones = new InstancedMesh(shape, yields(new MeshLambertMaterial()), many), o = new Object3D(), own = new Color(), kinds = ['#9a938a', '#b3aa9c', '#7a746d', '#8d8478', '#a55338'];
    let seed = 23;
    const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const chosen = [[-1.3, -0.35, 0.075], [1.27, -1.05, 0.085], [0.72, -2.52, 0.13], [0.95, -2.42, 0.075], [-0.5, -2.62, 0.07], [0.5, -2.75, 0.06], [1.2, 0.12, 0.05]];
    for (let i = 0; i < many; i++) {
      let [x, z, k] = chosen[i] ?? [0, 0, 0];
      if (!k) {
        k = 0.009 + 0.034 * r() ** 3.2;
        // Most of it lies in a few heaps.
        do { x = -1.9 + 3.8 * r(); z = 0.4 - 3.6 * r(); } while (beside(x, z) < k * 1.1 + 0.008 || r() > 0.10 + 0.55 * Math.exp(-beside(x, z) / 0.09) + 0.9 * Math.exp(-(((x - 0.8) / 0.4) ** 2) - (((z + 2.55) / 0.22) ** 2)));
      }
      o.position.set(x, road(x, z) + k * 0.4, z); o.rotation.set((r() - 0.5) * 0.9, r() * 6, (r() - 0.5) * 0.9); o.scale.set(k * (1 + 0.5 * r()), k * (0.62 + 0.3 * r()), k * (0.85 + 0.3 * r()));
      o.updateMatrix(); stones.setMatrixAt(i, o.matrix);
      own.set(kinds[r() < 0.16 ? 4 : Math.floor(r() * 4)]); stones.setColorAt(i, own.multiply(light(x, z)).multiplyScalar(0.85 + 0.3 * r()));
    }
    stones.frustumCulled = false;
    return stones;
  }

  /** Dry grass that has come up through the cracks. */
  private weeds(light: (x: number, z: number) => Color): Object3D {
    const tufts = [[-1.24, -0.95, 1], [1.33, -0.45, 0.8], [-0.86, -2.38, 1.25], [1.12, -2.36, 0.9], [-0.2, -2.6, 0.6], [1.22, -1.75, 0.8], [-1.3, 0.1, 0.6]];
    const each = 54, n = tufts.length * each, at = new Float32Array(n * 15), shade = new Float32Array(n * 15), bend = new Float32Array(n * 5), index: number[] = [];
    let seed = 77, i = 0;
    const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (const [x, z, size] of tufts) for (let k = 0; k < each; k++, i++) {
      let turn = r() * 6.283, bx = x + (r() - 0.5) * 0.07, bz = z + (r() - 0.5) * 0.07;
      const high = size * (0.10 + 0.22 * r()), lean = high * (0.15 + 0.7 * r() ** 1.5), w = 0.0045 + 0.003 * r();
      // It cannot grow through the glass.
      for (let t = 0; t < 8 && beside(bx + Math.cos(turn) * lean, bz + Math.sin(turn) * lean) < 0.012; t++) turn = r() * 6.283;
      if (beside(bx + Math.cos(turn) * lean, bz + Math.sin(turn) * lean) < 0.012) { bx = x; bz = z; turn = x > 0 ? 0 : Math.PI; }
      const dx = Math.cos(turn), dz = Math.sin(turn), y = road(bx, bz) - 0.005, sx = -dz * w, sz = dx * w;
      at.set([bx - sx, y, bz - sz, bx + sx, y, bz + sz, bx + dx * lean * 0.35 - sx * 0.7, y + high * 0.62, bz + dz * lean * 0.35 - sz * 0.7, bx + dx * lean * 0.35 + sx * 0.7, y + high * 0.62, bz + dz * lean * 0.35 + sz * 0.7, bx + dx * lean, y + high, bz + dz * lean], i * 15);
      const l = light(bx + 0.1 * Math.sign(bx), bz), a = 0.55 + 0.7 * r();
      const low = [0.13 * a * l.r, 0.09 * a * l.g, 0.045 * a * l.b], top = [0.62 * a * l.r, 0.44 * a * l.g, 0.2 * a * l.b], mid = low.map((q, j) => (q + top[j]) / 2);
      shade.set([...low, ...low, ...mid, ...mid, ...top], i * 15);
      bend.set([0, 0, 0.35 * high, 0.35 * high, high], i * 5);
      index.push(...[0, 1, 2, 2, 1, 3, 2, 3, 4].map((q) => i * 5 + q));
    }
    const g = new BufferGeometry();
    g.setIndex(index); g.setAttribute('position', new BufferAttribute(at, 3)); g.setAttribute('color', new BufferAttribute(shade, 3)); g.setAttribute('aBend', new BufferAttribute(bend, 1));
    const m = new MeshBasicMaterial({ vertexColors: true, side: DoubleSide, toneMapped: false }), time = this.grass;
    m.onBeforeCompile = (s) => {
      s.uniforms.uTime = time;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aBend; uniform float uTime;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.x += aBend * (0.07 * sin(uTime * 1.7 + position.z * 3.0) + 0.04 * sin(uTime * 4.1 + position.x * 9.0));');
    };
    const blades = new Mesh(g, yields(m));
    blades.frustumCulled = false;
    return blades;
  }

  /** Ash and embers that drift past, behind the case. */
  private ashes(): Mesh<BufferGeometry, ShaderMaterial> {
    const n = 44, corner = new Float32Array(n * 12), who = new Float32Array(n * 16), index: number[] = [];
    for (let i = 0; i < n; i++) {
      const r = (k: number) => { const v = Math.sin(i * 91.7 + k * 47.3) * 4375.5; return v - Math.floor(v); };
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, y], k) => { corner.set([x, y, 0], (i * 4 + k) * 3); who.set([r(1), r(2), r(3), r(4)], (i * 4 + k) * 4); });
      index.push(...[0, 1, 2, 0, 2, 3].map((k) => i * 4 + k));
    }
    const g = new BufferGeometry();
    g.setIndex(index); g.setAttribute('position', new BufferAttribute(corner, 3)); g.setAttribute('aWho', new BufferAttribute(who, 4));
    const m = new Mesh(g, new ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uTime: this.grass },
      vertexShader: `attribute vec4 aWho; uniform float uTime; varying vec2 vQ; varying vec4 vC;
        void main() { float t = uTime * (0.035 + 0.04 * aWho.w) + aWho.x, go = fract(t), ember = step(0.8, aWho.w);
          vec3 c = vec3(-2.9 + 5.8 * go, 0.15 + 4.2 * aWho.y + 0.22 * sin(uTime * (0.5 + aWho.z) + aWho.y * 30.0) - 0.5 * go, -2.5 - 2.4 * aWho.z);
          float turn = uTime * (0.6 + 2.0 * aWho.z) + aWho.y * 9.0; vec2 q = position.xy * (0.010 + 0.014 * aWho.z) * mix(vec2(1.0, 0.35 + 0.65 * abs(sin(turn))), vec2(0.6), ember);
          q = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * q; vQ = position.xy;
          vC = vec4(mix(vec3(0.16, 0.12, 0.11), vec3(1.0, 0.52, 0.16), ember), smoothstep(0.0, 0.1, go) * smoothstep(1.0, 0.9, go) * mix(0.75, 0.6 + 0.4 * sin(uTime * 7.0 + aWho.x * 40.0), ember));
          vec4 p = modelViewMatrix * vec4(c, 1.0); p.xy += q; gl_Position = projectionMatrix * p; }`,
      fragmentShader: 'varying vec2 vQ; varying vec4 vC; void main() { gl_FragColor = vec4(vC.rgb, vC.a * smoothstep(1.0, 0.55, length(vQ))); }',
    }));
    m.frustumCulled = false;
    m.renderOrder = -4;
    return m;
  }

  private async load(): Promise<void> {
    const [map, city] = await Promise.all([picture('tar.jpg'), picture('ruins.jpg')]);
    this.floor.map = map; this.floor.needsUpdate = true;
    this.far.map = city; this.far.needsUpdate = true;
    this.sheet.visible = true;
  }

  /** `foot` is how much lower the ground lies than the court. */
  update(dt: number, foot: number): void {
    this.ground.position.y = ROOM.floor - foot;
    this.grass.value += dt;
  }
}
