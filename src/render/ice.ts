import {
  BufferAttribute, ConeGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, OctahedronGeometry, Quaternion, RepeatWrapping, SphereGeometry, TextureLoader, Vector3, type CanvasTexture, type Texture,
} from 'three';
import { LID, lidCurve, RIM, RIM_R, RIM_TUBE } from '../physics/dimensions.ts';
import { star } from './cracks.ts';

const PIECES = 34, ICICLES = 21;

/** The lid of ice on the hoop: how it grows in from the rim, cracks, and falls to pieces. */
export class IceView {
  /** Hangs on the hoop, and so moves and bends with it. */
  readonly lid: Mesh<SphereGeometry, MeshStandardMaterial>;
  readonly pieces: InstancedMesh<OctahedronGeometry, MeshStandardMaterial>;
  readonly group = new Group();
  readonly frost: Texture = new TextureLoader().load('./frost.jpg');
  private readonly u = { uHole: { value: 1 }, uCracks: { value: 0 }, uFrost: { value: this.frost }, uStar: { value: null as CanvasTexture | null } };
  private readonly at = Array.from({ length: PIECES }, () => ({ p: new Vector3(), v: new Vector3(), q: new Quaternion(), axis: new Vector3(), turn: 0, size: 0 }));
  private left = 0;
  /** Icicles under the rim. */
  readonly icicles: InstancedMesh<ConeGeometry, MeshStandardMaterial>;

  constructor() {
    this.frost.wrapS = this.frost.wrapT = RepeatWrapping;
    const ice = new MeshStandardMaterial({ color: '#d6efff', roughness: 0.16, metalness: 0, transparent: true, opacity: 0.96, envMapIntensity: 1.2 });
    ice.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, this.u);
      shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vFlat;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFlat = uv;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec2 vFlat; uniform float uHole, uCracks; uniform sampler2D uFrost, uStar;')
        .replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
          float grain = texture2D(uFrost, vFlat * vec2(0.30, 0.45) + 0.3).g, far = length(vFlat);
          float reach = far + (grain - 0.5) * 0.35 - uHole * 1.2; // it freezes from the rim inwards, in needles
          if (reach < 0.0) discard;
          diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.50, 0.78, 0.98), vec3(0.95, 0.99, 1.0), smoothstep(0.2, 0.8, grain) * 0.85);
          diffuseColor.a *= (0.88 + 0.12 * smoothstep(0.35, 0.95, far)) * smoothstep(0.0, 0.08, reach);
          float cut = texture2D(uStar, vFlat * 0.42 + 0.5).a * min(1.0, uCracks) + texture2D(uStar, vec2(-vFlat.y, vFlat.x) * 0.36 + vec2(0.42, 0.56)).a * clamp(uCracks - 1.0, 0.0, 1.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05, 0.22, 0.45), min(1.0, cut * 1.6)); diffuseColor.a = max(diffuseColor.a, min(1.0, cut));`);
    };
    this.lid = new Mesh(new SphereGeometry(), ice);
    this.lid.castShadow = this.lid.receiveShadow = true;
    this.lid.visible = false;
    this.pieces = new InstancedMesh(new OctahedronGeometry(1), new MeshStandardMaterial({ color: '#bfe6ff', roughness: 0.12, transparent: true, opacity: 0.88, flatShading: true, envMapIntensity: 1.4 }), PIECES);
    this.pieces.frustumCulled = false;
    this.pieces.visible = false;
    this.group.add(this.pieces);
    const cone = new ConeGeometry(1, 1, 9).rotateX(Math.PI).translate(0, -0.5, 0);
    this.icicles = new InstancedMesh(cone, new MeshStandardMaterial({ color: '#d9f0ff', roughness: 0.12, transparent: true, opacity: 0.9, envMapIntensity: 1.4 }), ICICLES);
    this.icicles.castShadow = true;
    this.icicles.frustumCulled = false;
    this.icicles.visible = false;
    this.fit();
  }

  /** As wide as the rim is now. */
  fit(): void {
    const r = lidCurve(), { lid } = this;
    this.grown = -1;
    lid.geometry.dispose();
    lid.geometry = new SphereGeometry(r, 48, 10, 0, 2 * Math.PI, 0, Math.asin(RIM_R / r));
    lid.geometry.translate(0, LID - r, 0);
    const { position: p } = lid.geometry.attributes, flat = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) { flat[2 * i] = p.getX(i) / RIM_R; flat[2 * i + 1] = p.getZ(i) / RIM_R; }
    lid.geometry.setAttribute('uv', new BufferAttribute(flat, 2));
  }

  private grown = -1;

  /** `grown` is 0 for an open hoop and 1 for a whole lid. */
  set(grown: number, cracks: number): void {
    if (grown !== this.grown) {
      this.grown = grown;
      this.icicles.visible = grown > 0;
      for (let i = 0; grown > 0 && i < ICICLES; i++) {
        // Uneven, but the same each time.
        const a = ((i + 0.6 * Math.sin(i * 7.3)) / ICICLES) * 2 * Math.PI, long = (0.05 + 0.11 * Math.sin(i * 12.99) ** 2) * grown;
        this.icicles.setMatrixAt(i, M.compose(V.set(Math.cos(a) * RIM_R, -RIM_TUBE * 0.7, Math.sin(a) * RIM_R), Q.identity(), W.set(0.013 + 0.05 * long, long, 0.013 + 0.05 * long)));
      }
      this.icicles.instanceMatrix.needsUpdate = true;
    }
    this.lid.visible = grown > 0;
    if (grown > 0) this.u.uStar.value ??= star();
    this.u.uHole.value = 1 - grown;
    this.u.uCracks.value = cracks;
  }

  smash(): void {
    const any = () => Math.random() * 2 - 1;
    this.left = 1.6;
    for (const s of this.at) {
      const a = Math.random() * 2 * Math.PI, far = Math.sqrt(Math.random()) * RIM_R;
      s.p.set(RIM.x + Math.cos(a) * far, RIM.y + 0.04, RIM.z + Math.sin(a) * far);
      s.v.set(Math.cos(a) * (0.5 + far * 3) + any() * 0.5, 0.8 + Math.random() * 2.4, Math.sin(a) * (0.4 + far * 2) + 0.7);
      s.axis.set(any(), any(), any()).normalize();
      s.turn = 4 + Math.random() * 12;
      s.size = 0.024 + 0.06 * Math.random() ** 2;
    }
  }

  update(dt: number, field: Vector3): void {
    this.pieces.visible = this.left > 0;
    if (this.left <= 0) return;
    this.left -= dt;
    const fade = Math.min(1, this.left / 0.35);
    this.at.forEach((s, i) => {
      s.v.addScaledVector(field, dt * 0.7);
      s.p.addScaledVector(s.v, dt);
      s.q.premultiply(Q.setFromAxisAngle(s.axis, s.turn * dt));
      this.pieces.setMatrixAt(i, M.compose(s.p, s.q, V.set(1.4, 0.8, 1).multiplyScalar(s.size * fade)));
    });
    this.pieces.instanceMatrix.needsUpdate = true;
  }
}

const Q = new Quaternion(), V = new Vector3(), W = new Vector3(), M = new Matrix4();
