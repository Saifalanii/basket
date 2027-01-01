import {
  type BufferGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, OctahedronGeometry, Quaternion, RepeatWrapping, TextureLoader, Vector3, type Texture,
} from 'three';
import { RIM, RIM_R, USUAL_RIM_R } from '../physics/dimensions.ts';
import { shapes } from '../toys/parts.ts';

/** What the file holds, in this order (tools/iceround.py); the rest are the pieces of the lid. */
const PARTS = ['lid', 'crust', 'snow', 'crumb'] as const, PIECES = 17, CRUMBS = 46;
interface Piece { mesh: Mesh; home: Vector3; p: Vector3; v: Vector3; axis: Vector3; spin: number; lean: Quaternion }
interface Crumb { p: Vector3; v: Vector3; q: Quaternion; axis: Vector3; turn: number; size: number; left: number }

/** The ice on the hoop: a crust with icicles round the ring, snow on the board, and a lid that grows in from the ring, cracks, and falls to pieces. Modelled in Blender. */
export class IceView {
  /** Hangs on the hoop, and so moves and bends with it. */
  readonly ring = new Group();
  /** On the board, which slides but does not bend. */
  readonly board = new Group();
  /** What flies off. */
  readonly group = new Group();
  readonly frost: Texture = new TextureLoader().load('./frost.jpg');
  /** Settles when it can be seen, or could not be fetched. */
  ready: Promise<void> | null = null;
  private lid: Mesh | null = null;
  private crust: Mesh | null = null;
  private crumbs: InstancedMesh<BufferGeometry, MeshStandardMaterial> | null = null;
  private readonly pieces: Piece[] = [];
  private readonly dust: Crumb[] = Array.from({ length: CRUMBS }, () => ({ p: new Vector3(), v: new Vector3(), q: new Quaternion(), axis: new Vector3(0, 1, 0), turn: 0, size: 0, left: 0 }));
  private readonly u = { uHole: { value: 1 }, uCold: { value: 0 }, uIce: { value: null as Texture | null } };
  /** Seconds that the pieces still fly, and how far apart they stand in the ring. */
  private left = 0;
  private apart = 0;
  private goal = 0;

  constructor() {
    this.frost.wrapS = this.frost.wrapT = RepeatWrapping;
    this.ring.visible = this.board.visible = false;
  }

  /** Fetched before the first game that needs it. */
  load(): Promise<void> {
    return (this.ready ??= this.fetch().catch(() => { this.ready = null; }));
  }

  private async fetch(): Promise<void> {
    const [parts, look] = await Promise.all([shapes('iceround', PARTS.length + PIECES, 'hoop'), new TextureLoader().loadAsync('./toys/ice.jpg')]);
    look.wrapS = look.wrapT = RepeatWrapping; look.anisotropy = 4; this.u.uIce.value = look;
    const shape = (n: (typeof PARTS)[number]) => parts[PARTS.indexOf(n)].geometry, ice = this.ice('lid'), broken = this.ice('piece');
    this.lid = new Mesh(shape('lid'), ice);
    this.crust = new Mesh(shape('crust'), this.ice('crust'));
    const snow = new Mesh(shape('snow'), this.ice('snow'));
    this.lid.castShadow = this.crust.castShadow = snow.castShadow = true;
    this.lid.receiveShadow = this.crust.receiveShadow = true;
    this.ring.add(this.lid, this.crust);
    for (const { geometry, x, y, z } of parts.slice(PARTS.length)) {
      const mesh = new Mesh(geometry, broken), home = new Vector3(x, y, z), k = this.pieces.length;
      mesh.visible = false;
      this.ring.add(mesh);
      // Each leans its own way once the lid has cracked, the same each time.
      const lean = new Quaternion().setFromAxisAngle(new Vector3(Math.sin(k * 5.1), 0.4 * Math.sin(k * 3.3), Math.cos(k * 2.7)).normalize(), 0.30 + 0.16 * Math.sin(k * 9.1));
      this.pieces.push({ mesh, home, p: new Vector3(), v: new Vector3(), axis: new Vector3(0, 1, 0), spin: 0, lean });
    }
    snow.position.set(0, 0.12, -1.48);
    this.board.add(snow);
    this.crumbs = new InstancedMesh(shape('crumb') ?? new OctahedronGeometry(1), new MeshStandardMaterial({ color: '#d5f0ff', roughness: 0.15, transparent: true, opacity: 0.9, envMapIntensity: 1.5, emissive: '#4aa6d8', emissiveIntensity: 0.25 }), CRUMBS);
    this.crumbs.frustumCulled = false; this.crumbs.visible = false;
    this.group.add(this.crumbs);
    this.fit();
  }

  /** How it all looks: blue where it is thick, white with frost in clouds and along its edges. */
  private ice(kind: 'lid' | 'piece' | 'crust' | 'snow'): MeshStandardMaterial {
    const snow = kind === 'snow';
    const m = new MeshStandardMaterial({ color: '#ffffff', roughness: snow ? 0.95 : 0.12, transparent: !snow, envMapIntensity: snow ? 0.6 : 1.5, emissive: snow ? '#7fa9d8' : '#2f8fcb', emissiveIntensity: snow ? 0.16 : 0.20 });
    if (snow) { m.onBeforeCompile = (s) => this.cold(s, 'if (uCold < 0.02 + vO.x * 0.0) discard;'); m.customProgramCacheKey = () => 'ice-snow'; return m; }
    m.onBeforeCompile = (s) => {
      this.cold(s, `
        vec3 face = pow(abs(normalize(vNo)), vec3(4.0)); face /= face.x + face.y + face.z;
        vec3 o = vO * ${kind === 'crust' ? '3.1' : '1.5'}, a = texture2D(uIce, o.zy).rgb, b = texture2D(uIce, o.xz + 0.37).rgb, c = texture2D(uIce, o.xy + 0.61).rgb;
        float white = face.x * a.b + face.y * b.b + face.z * c.b, fine = texture2D(uIce, vO.xz * 5.3 + vO.y * 3.0).b;
        vec3 lean = face.x * vec3(0.0, a.g - 0.5, a.r - 0.5) + face.y * vec3(b.r - 0.5, 0.0, b.g - 0.5) + face.z * vec3(c.r - 0.5, c.g - 0.5, 0.0);
        float edge = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.0);
        ${kind === 'lid' ? 'float reach = length(vO.xz) / 0.35 + (fine - 0.45) * 0.34 - uHole * 1.25; if (reach < 0.0) discard;' : 'float reach = 1.0;'}
        float frost = ${kind === 'crust' ? 'smoothstep(0.20, 0.85, white + 0.45 * normalize(vNo).y + 0.25 * fine)' : 'smoothstep(0.30, 0.95, white + 0.22 * fine)'};
        ${kind === 'piece' ? 'float side = smoothstep(0.55, 0.25, face.y); frost *= 1.0 - side;' : ''}
        diffuseColor.rgb = mix(mix(vec3(0.30, 0.66, 0.90), vec3(0.62, 0.88, 1.0), edge + 0.35 * fine), vec3(0.95, 0.985, 1.0), max(frost, smoothstep(0.10, 0.0, reach)));
        ${kind === 'piece' ? 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.10, 0.42, 0.74), side * 0.75);' : ''}
        diffuseColor.a = ${kind === 'crust' ? '(0.62 + 0.36 * max(frost, edge)) * smoothstep(0.0, 0.25, uCold)' : '0.86 + 0.13 * max(frost, edge)'};`);
      s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normal - (viewMatrix * vec4(lean, 0.0)).xyz * 0.8);');
    };
    m.customProgramCacheKey = () => `ice-${kind}`;
    return m;
  }

  private cold(s: { uniforms: Record<string, unknown>; vertexShader: string; fragmentShader: string }, paint: string): void {
    Object.assign(s.uniforms, this.u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO, vNo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO = position; vNo = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO, vNo; uniform float uHole, uCold; uniform sampler2D uIce;').replace('#include <color_fragment>', `#include <color_fragment>\n${paint}`);
  }

  /** As wide as the rim is now. */
  fit(): void { const k = RIM_R / USUAL_RIM_R; this.ring.scale.set(k, 1, k); }

  /** `grown` is 0 for an open hoop and 1 for a whole lid; `cracked` 0 to 1, how near it is to breaking; `cold`: this is a round of ice. */
  set(grown: number, cracked: number, cold: boolean): void {
    this.ring.visible = this.board.visible = cold && !!this.lid;
    this.u.uCold.value = cold ? 1 : 0;
    if (!this.lid) return;
    this.goal = grown >= 1 ? cracked : 0;
    if (!this.goal) this.apart = 0;
    this.lid.visible = grown > 0 && !this.goal;
    this.u.uHole.value = 1 - grown;
  }

  /** A blow that it has stood: it cracks right across, and crumbs fly. */
  crack(): void { this.spray(14, 0.6); }

  smash(): void {
    const any = () => Math.random() * 2 - 1;
    this.left = 1.8;
    for (const s of this.pieces) {
      // From where it was in the ring out into the room, the nearest to the player first.
      s.p.copy(s.home).multiply(this.ring.scale).add(V.set(RIM.x, RIM.y, RIM.z));
      const out = V.set(s.home.x, 0, s.home.z).multiplyScalar(5.5);
      s.v.set(out.x + any() * 0.5, 1.2 + 1.7 * Math.random(), out.z * 0.8 + 1.0 + 0.5 * Math.random());
      s.axis.set(any(), any(), any()).normalize();
      s.spin = 3 + Math.random() * 8;
      this.group.add(s.mesh);
    }
    this.spray(CRUMBS, 1);
  }

  private spray(many: number, hard: number): void {
    const any = () => Math.random() * 2 - 1;
    for (const s of this.dust.slice(0, many)) {
      const a = Math.random() * 2 * Math.PI, far = Math.sqrt(Math.random()) * RIM_R * 0.9;
      s.p.set(RIM.x + Math.cos(a) * far, RIM.y + 0.09, RIM.z + Math.sin(a) * far);
      s.v.set(Math.cos(a) * (0.5 + far * 4) + any() * 0.5, 0.9 + Math.random() * 2.6, Math.sin(a) * (0.4 + far * 2) + 0.7).multiplyScalar(0.55 + 0.45 * hard);
      s.axis.set(any(), any(), any()).normalize();
      s.turn = 5 + Math.random() * 14;
      s.size = (0.007 + 0.020 * Math.random() ** 2) * (0.7 + 0.3 * hard);
      s.left = 0.8 + Math.random() * 0.8;
    }
  }

  update(dt: number, field: Vector3): void {
    const flying = this.left > 0;
    if (flying) this.left -= dt;
    this.apart += (this.goal - this.apart) * (1 - Math.exp(-dt * 40));
    for (const s of this.pieces) {
      const { mesh } = s;
      if (flying) {
        s.v.addScaledVector(field, dt * 0.62);
        s.p.addScaledVector(s.v, dt);
        mesh.visible = this.left > 0;
        mesh.position.copy(s.p);
        mesh.quaternion.premultiply(Q.setFromAxisAngle(s.axis, s.spin * dt));
        mesh.scale.setScalar(Math.max(0.01, Math.min(1, this.left / 0.4)));
        if (this.left > 0) continue;
        this.ring.add(mesh); // back in its place for the next time
      }
      mesh.visible = this.goal > 0;
      if (!mesh.visible) continue;
      const k = this.apart;
      mesh.position.copy(s.home).multiplyScalar(1 + 0.02 * k); mesh.position.y = s.home.y + 0.020 * k * Math.sin(s.home.x * 40);
      mesh.quaternion.identity().slerp(s.lean, k); mesh.scale.setScalar(1 - 0.13 * k);
    }
    const { crumbs } = this;
    if (!crumbs) return;
    crumbs.visible = false;
    this.dust.forEach((s, i) => {
      if (s.left > 0) {
        s.left -= dt; crumbs.visible = true;
        s.v.addScaledVector(field, dt * 0.62);
        s.p.addScaledVector(s.v, dt);
        s.q.premultiply(Q.setFromAxisAngle(s.axis, s.turn * dt));
      }
      crumbs.setMatrixAt(i, M.compose(s.p, s.q, V.setScalar(s.size * Math.max(0, Math.min(1, s.left / 0.3)))));
    });
    if (crumbs.visible) crumbs.instanceMatrix.needsUpdate = true;
  }
}

const Q = new Quaternion(), V = new Vector3(), M = new Matrix4();
