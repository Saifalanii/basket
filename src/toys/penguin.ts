import { Color, CustomBlending, DoubleSide, DynamicDrawUsage, Group, type IUniform, InstancedMesh, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, NoColorSpace, Object3D, OneFactor, OneMinusSrcAlphaFactor, Quaternion, RepeatWrapping, ShaderMaterial, SphereGeometry, type Texture, Vector3, BufferAttribute, type BufferGeometry, BackSide } from 'three';
import { dice, LAMPS, part, photo, room, shapes, type Toy } from './parts.ts';

/** The block: half of its width, height and depth. */
const W = 0.60, H = 0.80, D = 0.46, FLOE = -0.86, CRUMBS = 54;
/** Where the middle of the block is. */
const MIDDLE = FLOE + H - 0.006;
/** What the files hold, in this order. After the ice come the pieces that the block breaks into. */
const BIRD = ['body', 'head', 'eyes', 'jaw', 'armL', 'armR', 'footL', 'footR'] as const, ICE = ['block', 'cracks', 'bubbles', 'slab', 'snow', 'lumps', 'chip', 'fish'] as const, PIECES = 44;
type Said = 'crack' | 'burst' | 'freeze' | 'squawk';
/** Something that flies about when the ice bursts. */
interface Loose { p: Vector3; v: Vector3; turn: Vector3; spin: Vector3; size: number; low: number; left: number; mesh?: Mesh }

/** A penguin caught in a block of ice. Shaking cracks it, and out it comes, until the cold closes over it again. Modelled in Blender. */
export class FrozenPenguin implements Toy {
  readonly group = new Group();
  readonly up = new Vector3(0, 1, 0);
  readonly loaded: Promise<void>;
  /** How far the ice has cracked, how far it has grown back, and the seconds the penguin is still free. */
  cracked = 0;
  ice = 1;
  free = 0;
  private readonly bird = new Group();
  private readonly bones = Object.fromEntries(BIRD.map((n) => [n, new Group()])) as Record<(typeof BIRD)[number], Group>;
  private readonly look: Record<'uCrack' | 'uGrown' | 'uAt' | 'uIce', IUniform> = { uCrack: { value: 0 }, uGrown: { value: 1 }, uAt: { value: new Vector3(0.25, 0.2, D) }, uIce: { value: null } };
  private readonly block = new Group();
  private readonly pieces: { mesh: Mesh; home: Vector3; wide: number }[] = [];
  private crumbs: InstancedMesh | null = null;
  private loose: Loose[] = [];
  private readonly random = dice(53);
  private readonly said: Said[] = [];
  private step = 0;
  private hop = 0;
  private lift = 0;
  private excited = 0;
  private quack = 0;
  private clock = 0;

  constructor() {
    this.group.add(this.bird, this.block);
    this.block.position.y = MIDDLE;
    for (const n of BIRD) if (n !== 'eyes' && n !== 'jaw') this.bird.add(this.bones[n]);
    this.bird.position.y = FLOE;
    this.loaded = typeof document === 'undefined' ? Promise.resolve() : this.load().catch(() => { /* not there without a connection */ });
  }

  private async load(): Promise<void> {
    const [paint, ice, around, bird, cold] = await Promise.all([photo('penguin'), photo('ice', false), room(), shapes('penguin', BIRD.length), shapes('icecube', ICE.length + PIECES)]);
    const { bones, look } = this, neck = bird[1];
    ice.wrapS = ice.wrapT = RepeatWrapping; ice.colorSpace = NoColorSpace; look.uIce.value = ice;
    const coat = new MeshStandardMaterial({ map: paint, color: new Color(1.16, 1.16, 1.18), roughness: 0.58, envMap: around, envMapIntensity: 0.55 }), wet = new MeshStandardMaterial({ color: '#07080c', roughness: 0.06, envMap: around, envMapIntensity: 1.6 });
    BIRD.forEach((n, i) => {
      const { geometry, x, y, z } = bird[i], hung = n === 'eyes' || n === 'jaw';
      bones[n].position.set(x - (hung ? neck.x : 0), y - (hung ? neck.y : 0), z - (hung ? neck.z : 0));
      bones[n].add(part(geometry, n === 'eyes' ? wet : coat));
      if (hung) bones.head.add(bones[n]);
    });
    // A light in each eye.
    const shine = new MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.9 });
    for (const [x, y, z] of EYES) // up and to the left, on the round of it
       bones.head.add(new Mesh(new SphereGeometry(0.0095, 12, 8), shine).translateX(x * 1.09 - 0.010).translateY(y + 0.018).translateZ(z + 0.014 + Math.sign(x) * 0.007));

    const shape = (n: (typeof ICE)[number]) => cold[ICE.indexOf(n)].geometry, clear = this.clear(around, true), shard = this.clear(around, false);
    const slab = new MeshStandardMaterial({ vertexColors: true, roughness: 0.16, envMap: around, envMapIntensity: 1.5, emissive: '#1a78ad', emissiveIntensity: 0.16 }), snow = new MeshStandardMaterial({ color: '#f4f9ff', roughness: 0.96, emissive: '#7fb4dd', emissiveIntensity: 0.10 });
    this.group.add(part(dyed(shape('slab'), (u, v, c) => c.set('#1f86bd').lerp(PALE, u * 0.85).multiplyScalar(0.78 + 0.44 * v)), slab), part(shape('snow'), snow), part(shape('lumps'), new MeshStandardMaterial({ color: '#a9def5', roughness: 0.10, envMap: around, envMapIntensity: 1.9, emissive: '#2a86bb', emissiveIntensity: 0.22 })));
    this.group.add(part(dyed(shape('fish'), (u, v, c) => c.set('#dfe9f1').lerp(BACK, Math.min(1, Math.max(0, (u - 0.52) * 7))).multiplyScalar(Math.hypot((v - 0.17) * 1.0, (u - 0.62) * 0.18) < 0.022 ? 0.03 : 1)), new MeshStandardMaterial({ vertexColors: true, roughness: 0.24, metalness: 0.35, envMap: around, envMapIntensity: 1.3 })));
    const block = new Mesh(shape('block'), clear), far = new Mesh(block.geometry, this.wall()), air = new Mesh(shape('bubbles'), this.grown(new MeshStandardMaterial({ color: '#ffffff', roughness: 0.3, emissive: '#dff2ff', emissiveIntensity: 0.9 }))), cracks = new Mesh(shape('cracks'), this.cracks());
    far.renderOrder = 4; cracks.renderOrder = 6;
    this.block.add(block, far, air, cracks);
    for (const { geometry, x, y, z } of cold.slice(ICE.length)) {
      const mesh = part(geometry, shard); mesh.visible = false; geometry.computeBoundingSphere();
      this.pieces.push({ mesh, home: new Vector3(x, y, z), wide: geometry.boundingSphere!.radius }); this.group.add(mesh);
    }
    // One of them is there from the start, too small to see, so that nothing has to be got ready when the ice bursts.
    const first = this.pieces[0].mesh; first.visible = true; first.position.set(0, MIDDLE, 0); first.scale.setScalar(1e-4);
    const crumbs = this.crumbs = new InstancedMesh(shape('chip'), new MeshStandardMaterial({ color: '#dff4ff', roughness: 0.1, envMap: around, envMapIntensity: 2, transparent: true, opacity: 0.7, emissive: '#5fb4e0', emissiveIntensity: 0.2 }), CRUMBS);
    crumbs.instanceMatrix.setUsage(DynamicDrawUsage); crumbs.frustumCulled = false; crumbs.count = 0;
    this.group.add(crumbs);
  }

  /** What is there only as far up as the ice has grown. */
  private grown<M extends MeshStandardMaterial>(m: M, more?: (s: { vertexShader: string; fragmentShader: string }) => void): M {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.look);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO, vNo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO = position; vNo = normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vO, vNo;\n${GROWN}`).replace('#include <map_fragment>', '#include <map_fragment>\nfloat edge = growth(); if (edge < 0.0) discard;');
      more?.(s);
    };
    return m;
  }

  /** Ice: it bends what is behind it, has waves in its sides, and is white with frost in places. */
  private clear(around: Texture, whole: boolean): MeshPhysicalMaterial {
    const m = new MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.02, transmission: 1, thickness: whole ? 0.42 : 0.16, ior: 1.24, attenuationColor: '#7fccf2', attenuationDistance: whole ? 0.9 : 0.6, envMap: around, envMapIntensity: 1.5, specularIntensity: 1, depthWrite: !whole });
    this.grown(m, (s) => {
      s.fragmentShader = s.fragmentShader
        .replace('#include <normal_fragment_maps>', `
          vec3 face = pow(abs(normalize(vNo)), vec3(4.0)); face /= face.x + face.y + face.z;
          vec3 tx = texture2D(uIce, vO.zy * ${whole ? '0.62' : '1.3'}).rgb, ty = texture2D(uIce, vO.xz * ${whole ? '0.62' : '1.3'} + 0.3).rgb, tz = texture2D(uIce, vO.xy * ${whole ? '0.62' : '1.3'} + 0.6).rgb;
          vec3 lean = face.x * vec3(0.0, tx.g - 0.5, tx.r - 0.5) + face.y * vec3(ty.r - 0.5, 0.0, ty.g - 0.5) + face.z * vec3(tz.r - 0.5, tz.g - 0.5, 0.0);
          float white = face.x * tx.b + face.y * ty.b + face.z * tz.b;
          normal = normalize(normalMatrix * normalize(normalize(vNo) - lean * ${whole ? '0.85' : '0.5'}));`)
        // Frost in clouds, thicker along the edges, near the ground and where it is just growing.
        .replace('#include <transmission_fragment>', `#include <transmission_fragment>
          vec3 e = abs(vO) / vec3(${W}, ${H}, ${D}); float two = e.x + e.y + e.z - min(e.x, min(e.y, e.z)) - max(e.x, max(e.y, e.z));
          float frost = ${whole ? 'smoothstep(0.42, 1.30, white + 0.50 * smoothstep(0.72, 1.0, two) + 0.38 * smoothstep(0.45, 1.0, -vO.y / ' + H.toFixed(2) + ') - 0.30 * smoothstep(0.62, 0.20, length(vO.xy * vec2(1.0, 0.85) - vec2(0.0, 0.12)))) * 0.80 + smoothstep(0.10, 0.0, edge) * 0.7' : 'smoothstep(0.45, 1.3, white) * 0.55'};
          float lit = 0.62 + 0.30 * normal.y + 0.12 * normal.z;
          totalDiffuse = mix(totalDiffuse${whole ? '' : ' * 0.90 + vec3(0.05, 0.11, 0.14) * (0.5 + normal.y) + vec3(0.55, 0.75, 0.85) * pow(1.0 - max(0.0, dot(normal, normalize(vViewPosition))), 2.2)'}, vec3(0.92, 0.97, 1.0) * lit * 1.18, clamp(frost, 0.0, 0.92));`);
      s.fragmentShader = s.fragmentShader.includes('uniform mat3 normalMatrix') ? s.fragmentShader : s.fragmentShader.replace('varying vec3 vO, vNo;', 'varying vec3 vO, vNo; uniform mat3 normalMatrix;');
    });
    m.customProgramCacheKey = () => `ice${whole}`;
    return m;
  }

  /** The far sides of the block: only their edges show, and the light that is thrown back. */
  private wall(): ShaderMaterial {
    return new ShaderMaterial({
      side: BackSide, transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, uniforms: this.look, vertexShader: PLAIN,
      fragmentShader: `varying vec3 vN, vP, vO; ${GROWN} ${LAMPS}
void main() { float edge = growth(); if (edge < 0.0) discard;
  vec3 v = normalize(cameraPosition - vP), n = -normalize(vN); float f = pow(1.0 - abs(dot(n, v)), 2.5), light = lamps(reflect(-v, n)) * 0.25;
  vec3 e = abs(vO) / vec3(${W}, ${H}, ${D}); float two = e.x + e.y + e.z - min(e.x, min(e.y, e.z)) - max(e.x, max(e.y, e.z));
  float a = 0.05 + 0.16 * f + 0.14 * smoothstep(0.86, 0.96, two); gl_FragColor = vec4(vec3(0.72, 0.90, 1.0) * a + light, a);
}`,
    });
  }

  /** The cracks: broken sides inside the block. They spread from where it gave way, and flash white where they catch the light. */
  private cracks(): ShaderMaterial {
    return new ShaderMaterial({
      side: DoubleSide, transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, uniforms: this.look, vertexShader: PLAIN,
      fragmentShader: `varying vec3 vN, vP, vO; ${GROWN}
void main() {
  if (uCrack < 0.01 || growth() < 0.0) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  vec2 q = abs(n.z) > 0.6 ? vO.xy : abs(n.x) > 0.6 ? vO.zy : vO.xz; float t = texture2D(uIce, q * 1.9).b, fine = texture2D(uIce, q * 4.3 + 0.4).b;
  float reach = uCrack * 2.5 - distance(vO, uAt) + 0.5 * (t - 0.5); if (reach < 0.0) discard;
  reach = smoothstep(0.0, 0.10, reach);
  vec3 e = abs(vO) / vec3(${W}, ${H}, ${D}); float out_ = max(e.x, max(e.y, e.z)), near = smoothstep(0.90, 0.965, out_);
  float flash = pow(max(0.0, dot(reflect(-v, n), normalize(vec3(-0.55, 0.62, 0.56)))), 5.0) + pow(1.0 - max(0.0, dot(n, v)), 3.0) * 0.6;
  float a = (0.05 + 0.26 * smoothstep(0.35, 0.90, t) * (0.4 + fine) + 0.34 * flash * (0.4 + t) + 0.55 * near) * reach * (0.55 + 0.45 * uCrack);
  a = clamp(a, 0.0, 0.7); gl_FragColor = vec4(vec3(0.90, 0.97, 1.0) * a, a);
}`,
    });
  }

  update(dt: number, down: Vector3, _spin: Vector3, shake: number): void {
    const r = this.random;
    this.clock += dt;
    if (this.free <= 0) {
      this.ice = Math.min(1, this.ice + dt * 0.42);
      const before = this.cracked;
      // Three good jolts. Cracks close up again if it is left alone.
      if (shake > 0.12 && this.ice > 0.9) this.cracked += Math.min(1, shake) * dt * 1.05; else this.cracked = Math.max(0, this.cracked - dt * 0.035);
      for (const k of [0.12, 0.36, 0.62, 0.84]) if (before < k && this.cracked >= k) { this.said.push('crack'); this.excited = 1; }
      if (this.cracked >= 1) this.burst();
    } else {
      this.free -= dt * (shake > 0.2 ? 0.25 : 1);
      if (this.free <= 0) { this.free = 0; this.ice = 0; this.cracked = 0; this.said.push('freeze'); }
      this.excited = Math.min(1, this.excited + shake * dt * 3);
      this.quack -= dt * (1 + 2 * this.excited);
      if (this.quack <= 0 && this.free > 1.2) { this.quack = 2 + 2.4 * r(); this.said.push('squawk'); this.mouth = 0.55; this.excited = Math.max(this.excited, 0.7); }
    }
    this.excited *= Math.exp(-dt / 1.3); this.mouth = Math.max(0, this.mouth - dt);
    this.look.uCrack.value = this.cracked; this.look.uGrown.value = this.ice; this.block.visible = this.free <= 0;
    this.pose(dt, down); this.chips(dt, down);
  }
  private mouth = 0;
  /** What has happened that can be heard, one at a time. */
  heard(): Said | undefined { return this.said.shift(); }

  private burst(): void {
    const r = this.random;
    this.said.push('burst', 'squawk'); this.free = 9; this.excited = 1; this.quack = 2.2; this.mouth = 0.6; this.lift = 1.5;
    this.loose = this.pieces.map(({ mesh, home, wide }) => {
      const out = V.set(home.x / W, 0, home.z / D).normalize();
      return { p: new Vector3(home.x, home.y + MIDDLE, home.z), v: new Vector3(out.x * (1.3 + 1.2 * r()), 0.5 + 1.1 * r() + 0.9 * (home.y / H), out.z * (1.2 + 1.0 * r())), turn: new Vector3(), spin: new Vector3((r() - 0.5) * 7, (r() - 0.5) * 5, (r() - 0.5) * 7), size: 0.84, low: wide * 0.36, left: 3.4 + 2.6 * r(), mesh };
    });
    for (let i = 0; i < CRUMBS; i++) {
      const a = r() * 6.283, y = 2 * r() - 1, x = Math.cos(a) * W, z = Math.sin(a) * D, k = 0.012 + 0.034 * r() ** 2;
      this.loose.push({ p: new Vector3(x, MIDDLE + y * H, z), v: new Vector3(x * (1.5 + 2.6 * r()), 0.8 + 2 * r(), z * (1.5 + 2.6 * r()) + 0.3), turn: new Vector3(r() * 6, r() * 6, 0), spin: new Vector3((r() - 0.5) * 16, (r() - 0.5) * 16, 0), size: k, low: k * 0.5, left: 2.6 + 3.5 * r() });
    }
  }

  private chips(dt: number, down: Vector3): void {
    const { crumbs } = this, pull = P.copy(down).applyQuaternion(Q.copy(this.group.quaternion).invert()).multiplyScalar(5);
    let n = 0;
    this.loose = this.loose.filter((s) => {
      s.left -= dt;
      if (s.left > 0 && s.p.y > -3) {
        s.v.addScaledVector(pull, dt); s.p.addScaledVector(s.v, dt);
        const low = FLOE + s.low, on = (s.p.x / 0.94) ** 2 + (s.p.z / 0.85) ** 2 < 1;
        if (on && s.p.y < low && s.p.y > low - 0.3) { s.p.y = low; if (s.v.y < 0) s.v.y *= -0.22; const k = Math.exp(-dt * 4); s.v.x *= k; s.v.z *= k; s.spin.multiplyScalar(Math.exp(-dt * 9)); }
        s.turn.addScaledVector(s.spin, dt);
      } else s.left = 0;
      // It melts away.
      O.position.copy(s.p); O.rotation.set(s.turn.x, s.turn.y, s.turn.z); O.scale.setScalar(s.size * Math.min(1, s.left / 1.1)); O.updateMatrix();
      if (s.mesh) { s.mesh.visible = s.left > 0; s.mesh.position.copy(O.position); s.mesh.quaternion.copy(O.quaternion); s.mesh.scale.copy(O.scale); } else if (crumbs && s.left > 0) crumbs.setMatrixAt(n++, O.matrix);
      return s.left > 0;
    });
    if (crumbs && (n || crumbs.count)) { crumbs.count = n; crumbs.instanceMatrix.needsUpdate = true; }
  }

  private pose(dt: number, down: Vector3): void {
    const { bird, bones: { head, jaw, armL, armR, footL, footR } } = this, out = this.free > 0 ? 1 : Math.max(0, 1 - this.ice * 3), wild = this.excited * out;
    this.step += dt * (5 + 9 * wild) * out;
    // It hops for joy now and then.
    if (this.lift > 0 || this.hop > 0) { this.hop += this.lift * dt; this.lift -= 6.5 * dt; if (this.hop <= 0) { this.hop = 0; this.lift = wild > 0.45 ? 0.75 : 0; } }
    if (!out) this.hop = this.lift = 0;
    const s = Math.sin(this.step), sway = Math.max(-0.14, Math.min(0.14, down.x * 0.3)) * out;
    bird.position.y = FLOE + this.hop;
    bird.rotation.set(0, 0.12 * Math.sin(this.step * 0.23) * out - 0.18, s * 0.075 * out - sway);
    [footL, footR].forEach((f, i) => { const up = Math.max(0, i ? s : -s) * out; f.position.y = 0.045 * up; f.rotation.x = 0.25 * up + 0.5 * Math.min(1, this.hop * 6); });
    const flap = Math.sin(this.clock * 24) * wild;
    // In the ice one flipper is stuck in a wave.
    [armL, armR].forEach((f, i) => { const side = i ? 1 : -1, stuck = i ? 0.44 : 2.5; f.rotation.z = side * (stuck + ((0.42 + 0.08 * s * side + 0.95 * wild + 0.7 * flap) - stuck) * out); });
    const shiver = this.free > 0 ? 0 : 0.012 * Math.sin(this.clock * 45) * this.excited;
    head.rotation.set(-0.10 * wild - 0.22 * (this.mouth > 0 ? 1 : 0), 0.45 * Math.sin(this.clock * 0.9) * out + shiver, 0.14 * Math.sin(this.clock * 1.3) * out);
    jaw.rotation.x = 0.42 * Math.min(1, this.mouth * 6) * (0.7 + 0.3 * Math.sin(this.clock * 30));
  }
}

/** What all ice has: how far up it has grown, with a ragged edge. */
const GROWN = `uniform float uCrack, uGrown; uniform vec3 uAt; uniform sampler2D uIce;
float growth() { if (uGrown >= 1.0) return 1.0; vec3 o = vO; return -${H.toFixed(2)} + ${(2 * H + 0.3).toFixed(2)} * uGrown - o.y + 0.30 * (texture2D(uIce, vec2(o.x + o.z * 0.7, o.y * 0.3) * 0.9).b - 0.5); }`;
const PLAIN = 'varying vec3 vN, vP, vO; void main() { vO = position; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }';
const PALE = new Color('#c8eefc'), BACK = new Color('#3d5f86');
/** The middle of each eye, from the neck. */
const EYES = [[0.104, 0.171, 0.180], [-0.104, 0.171, 0.180]];
/** Colours from the two numbers that every corner carries. */
function dyed(g: BufferGeometry, paint: (u: number, v: number, c: Color) => void): BufferGeometry {
  const uv = g.attributes.uv as BufferAttribute, k = new Float32Array(uv.count * 3), c = new Color();
  for (let i = 0; i < uv.count; i++) { paint(uv.getX(i), uv.getY(i), c); c.toArray(k, i * 3); }
  g.setAttribute('color', new BufferAttribute(k, 3));
  return g;
}
const V = new Vector3(), P = new Vector3(), O = new Object3D();
const Q = new Quaternion();
