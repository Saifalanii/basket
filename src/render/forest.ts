import {
  BufferAttribute, BufferGeometry, DoubleSide, Group, Mesh, MeshBasicMaterial, MeshLambertMaterial, PlaneGeometry, RepeatWrapping, ShaderMaterial, SRGBColorSpace, TextureLoader, type Texture,
} from 'three';
import { ROOM } from '../physics/dimensions.ts';
import { beside, noise } from './beach.ts';

/** Soft cushions of moss with leaves gathered between them. */
const cushions = (x: number, z: number): number => {
  const n = noise(x * 1.5 + 4.2, z * 1.7 + 1.5), k = Math.min(1, Math.max(0, (n - 0.4) / 0.42));
  return k * k * (3 - 2 * k) * (0.75 + 0.25 * noise(x * 4 + 9, z * 4));
};
function earth(x: number, z: number): number {
  const d = beside(x, z);
  if (d < -0.03) return -0.25;
  const near = Math.max(0, d), far = 1 - Math.exp(-near / 0.22);
  return (0.05 + 0.08 * noise(x * 2.4 + 3, z * 2.4)) * (1 - far) + (cushions(x, z) * Math.min(1, Math.max(0.35, (4.4 + z) / 1.6)) * (0.17 + 0.07 * noise(x * 5, z * 5) + 0.025 * noise(x * 14, z * 14)) + 0.05 * noise(x * 3, z * 3)) * far;
}
/** Where a fern grows: place, size and how it is turned. */
const FERNS = [[-1.42, -2.95, 1.05, 0.3], [1.5, -2.85, 1.15, 2.1], [-0.95, -3.7, 0.8, 4], [1.1, -3.75, 0.85, 5.2], [-1.95, -1.9, 1, 1.4], [2.0, -1.7, 1, 3.3]];

/** The case stands on the forest floor: moss, fallen leaves and ferns from close by, and the sun between trees far behind. */
export class ForestView {
  readonly group = new Group();
  private readonly ground = new Group();
  private readonly floor = new MeshLambertMaterial({ vertexColors: true, transparent: true });
  private readonly far = new MeshBasicMaterial({ toneMapped: false });
  private readonly sheet: Mesh;
  private readonly ferns: Mesh[] = [];
  private readonly motes: Mesh<BufferGeometry, ShaderMaterial>;
  private readonly moss = { value: null as Texture | null };

  constructor() {
    const vista = new Mesh(new PlaneGeometry(9, 14), this.far);
    vista.position.set(0, 1.72, -6); // measured from the ground, so that the wood stands on it
    this.ground.add(vista);

    const g = new PlaneGeometry(5.6, 6.4, 130, 160).rotateX(-Math.PI / 2).translate(0, 0, -2);
    const p = g.attributes.position as BufferAttribute, uv = g.attributes.uv as BufferAttribute, tint = new Float32Array(p.count * 3), green = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), y = earth(x, z), side = beside(x, z), drop = side < 0 ? y : 0, atSide = Math.abs(x) > 1 && z > -ROOM.depth - 0.02;
      p.setY(i, y);
      uv.setXY(i, (x - (atSide ? Math.sign(x) * drop : 0)) / 1.9, (-z + (atSide ? 0 : drop * (z > -1 ? -1 : 1))) / 1.9);
      const c = cushions(x, z);
      green[i] = c;
      const lit = side < 0 ? 0.8 : (0.6 + 0.5 * Math.min(1, c * 1.4)) * (0.55 + 0.75 * noise(x * 7 + 1, z * 7)) * (1 - 0.35 * Math.exp(-side / 0.05)) * (0.72 + 0.6 * noise(x * 0.9 + 2, z * 0.7 + 5));
      tint.set([lit * 1.04, lit, lit * 0.9], i * 3);
    }
    g.setAttribute('color', new BufferAttribute(tint, 3));
    g.setAttribute('aMoss', new BufferAttribute(green, 1));
    g.computeVertexNormals();
    const corners = g.index!.array, kept: number[] = [];
    for (let i = 0; i < corners.length; i += 3) if ([0, 1, 2].some((k) => beside(p.getX(corners[i + k]), p.getZ(corners[i + k])) > -0.12)) kept.push(corners[i], corners[i + 1], corners[i + 2]);
    g.setIndex(kept);
    this.floor.normalScale.set(1.2, 1.2);
    this.floor.onBeforeCompile = (s) => {
      s.uniforms.uMoss = this.moss;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aMoss; varying float vMoss, vFar;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMoss = aMoss; vFar = -position.z;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uMoss; varying float vMoss, vFar; float mossy;')
        .replace('#include <map_fragment>', `float soft = 6.0 * smoothstep(2.4, 4.0, vFar);
          vec3 litter = texture2D(map, vMapUv).rgb, moss = texture2D(uMoss, vMapUv * 1.7).rgb;
          // Out of focus the same way in all directions, where a slanting picture would only smear.
          if (soft > 0.0) { float k = min(1.0, soft); litter = mix(litter, textureLod(map, vMapUv, 3.0 + soft).rgb, k); moss = mix(moss, textureLod(uMoss, vMapUv * 1.7, 3.0 + soft).rgb, k); }
          // Moss creeps in between the leaves along its edge.
          mossy = smoothstep(0.34, 0.52, vMoss + 0.35 * (moss.g - litter.g));
          diffuseColor.rgb *= mix(litter, moss * vec3(0.95, 0.92, 1.0), mossy);
          diffuseColor.a = 1.0 - smoothstep(3.6, 5.0, vFar);`)
        .replace('#include <normal_fragment_maps>', 'vec3 mapN = texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0; mapN.xy *= normalScale * (1.0 - mossy); normal = normalize(tbn * mapN);');
    };
    const sheet = new Mesh(g, this.floor);
    sheet.renderOrder = -5;
    sheet.visible = false;
    this.sheet = sheet;
    this.ground.add(sheet);

    // Tufts of moss, thicker where it is highest.
    const blades = 9000, spike = new Float32Array(blades * 9), shade = new Float32Array(blades * 9), up = new Float32Array(blades * 9);
    let seed = 11;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < blades;) {
      const x = -1.75 + 3.5 * rnd(), z = 0.45 - 3.6 * rnd(), c = cushions(x, z);
      if (beside(x, z) < 0.01 || c < 0.3 + 0.35 * rnd()) continue;
      const y = earth(x, z) - 0.004, turn = rnd() * 6.3, w = 0.006 + 0.005 * rnd(), h = 0.022 + 0.034 * rnd() ** 2, a = Math.cos(turn) * w, b = Math.sin(turn) * w, k = 0.6 + 0.8 * rnd();
      spike.set([x - a, y, z - b, x + a, y, z + b, x + (rnd() - 0.5) * h * 1.2, y + h, z + (rnd() - 0.5) * h * 1.2], i * 9);
      shade.set([0.05 * k, 0.09 * k, 0.012, 0.05 * k, 0.09 * k, 0.012, 0.3 * k, 0.4 * k, 0.05 * k], i * 9);
      up.set([0, 1, 0.2, 0, 1, 0.2, 0, 1, 0.2], i++ * 9);
    }
    const fur = new BufferGeometry();
    fur.setAttribute('position', new BufferAttribute(spike, 3)); fur.setAttribute('color', new BufferAttribute(shade, 3)); fur.setAttribute('normal', new BufferAttribute(up, 3));
    this.ground.add(new Mesh(fur, new MeshBasicMaterial({ vertexColors: true, side: DoubleSide, toneMapped: false })));

    // Specks that drift through the light, out of focus.
    const n = 26, at = new Float32Array(n * 4), quad = new PlaneGeometry(1, 1), many = new Float32Array(n * 4 * 3), who = new Float32Array(n * 4 * 4), idx: number[] = [];
    for (let i = 0; i < n; i++) {
      const r = (k: number) => { const v = Math.sin(i * 91.7 + k * 47.3) * 4375.5; return v - Math.floor(v); };
      at.set([r(1), r(2), r(3), r(4)], i * 4);
      for (let k = 0; k < 4; k++) { many.set([quad.attributes.position.getX(k), quad.attributes.position.getY(k), 0], (i * 4 + k) * 3); who.set(at.subarray(i * 4, i * 4 + 4), (i * 4 + k) * 4); }
      idx.push(i * 4, i * 4 + 2, i * 4 + 1, i * 4 + 2, i * 4 + 3, i * 4 + 1);
    }
    const mg = new BufferGeometry();
    mg.setIndex(idx); mg.setAttribute('position', new BufferAttribute(many, 3)); mg.setAttribute('aWho', new BufferAttribute(who, 4));
    this.motes = new Mesh(mg, new ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uTime: { value: 0 } },
      vertexShader: `attribute vec4 aWho; uniform float uTime; varying vec2 vQ; varying float vA;
        void main() { float t = uTime * (0.012 + 0.02 * aWho.w) + aWho.y, up = fract(t);
          vec3 c = vec3((aWho.x - 0.5) * 4.6 + 0.25 * sin(uTime * 0.3 + aWho.z * 20.0), 0.3 + 4.6 * up, -2.6 - 2.2 * aWho.z);
          vQ = position.xy * 2.0; vA = sin(3.1416 * up) * (0.6 + 0.4 * sin(uTime * 0.9 + aWho.w * 30.0));
          vec4 p = modelViewMatrix * vec4(c, 1.0); p.xy += position.xy * (0.035 + 0.075 * aWho.w); gl_Position = projectionMatrix * p; }`,
      fragmentShader: 'varying vec2 vQ; varying float vA; void main() { gl_FragColor = vec4(1.0, 0.97, 0.72, 0.5 * vA * smoothstep(1.0, 0.7, length(vQ))); }',
    }));
    this.motes.frustumCulled = false;
    this.motes.renderOrder = -4;
    this.ground.add(this.motes);
    this.group.add(this.ground);
    void this.load();
  }

  private async load(): Promise<void> {
    const loader = new TextureLoader(), get = async (name: string, colour = true) => {
      const t = await loader.loadAsync(`./places/${name}`);
      if (colour) t.colorSpace = SRGBColorSpace;
      t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 8;
      return t;
    };
    const [leaves, normal, moss, wood, fern, bytes] = await Promise.all([get('leaves.jpg'), get('leaves-n.jpg', false), get('moss.jpg'), get('forest.jpg'), get('fern.webp'), fetch('./places/fern.bin').then((r) => r.arrayBuffer())]);
    this.floor.map = leaves; this.floor.normalMap = normal; this.moss.value = moss; this.floor.needsUpdate = true; this.sheet.visible = true;
    this.far.map = wood; this.far.needsUpdate = true;
    const [n, m] = new Uint32Array(bytes, 0, 2), g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Int16Array(bytes, 8, n * 3), 3, true));
    g.setAttribute('uv', new BufferAttribute(new Uint16Array(bytes, 8 + n * 6, n * 2), 2, true));
    g.setIndex(new BufferAttribute(new Uint16Array(bytes, 8 + n * 10, m), 1));
    g.setAttribute('normal', new BufferAttribute(new Int8Array(bytes, 8 + n * 10 + m * 2, n * 3), 3, true));
    fern.flipY = false;
    const near = new MeshLambertMaterial({ map: fern, alphaTest: 0.4, side: DoubleSide, color: '#f6ffd0', emissive: '#1c3a08' });
    for (const [x, z, size, turn] of FERNS) {
      const f = new Mesh(g, near);
      f.position.set(x, earth(x, z) - 0.02, z); f.rotation.y = turn; f.scale.setScalar(size);
      this.ferns.push(f); this.ground.add(f);
    }
  }

  /** `foot` is how much lower the ground lies than the court. */
  update(dt: number, foot: number): void {
    this.ground.position.y = ROOM.floor - foot;
    const t = (this.motes.material.uniforms.uTime.value += dt);
    this.ferns.forEach((f, i) => { f.rotation.z = 0.025 * Math.sin(t * 0.8 + i * 1.9); f.rotation.x = 0.02 * Math.sin(t * 0.63 + i); });
  }
}
