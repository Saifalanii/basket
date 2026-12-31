import { BackSide, BufferAttribute, CatmullRomCurve3, Color, DoubleSide, DynamicDrawUsage, Group, InstancedMesh, LatheGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PointLight, Quaternion, ShaderMaterial, Shape, ShapeGeometry, SphereGeometry, TubeGeometry, Vector2, Vector3 } from 'three';
import { noise } from '../render/beach.ts';
import { FACE, pumpkin } from '../render/scenery.ts';
import { dice, fuse, matte, part, type Toy } from './parts.ts';
import { Sparks } from './sparks.ts';

const SIZE = 0.92, LOW = -0.98, BATS = 14;
/** Where the lid is cut, in a zigzag, out of a pumpkin 1 wide. */
const LID = 'float lid(vec3 p) { float a = atan(p.x, p.z); return 0.44 + 0.045 * abs(fract(a * 2.2282) * 2.0 - 1.0) - length(p.xz) - 10.0 * step(p.y, 0.0); }';
const NOISE = `float h(vec3 p) { return fract(sin(dot(p, vec3(12.99, 78.23, 37.7))) * 43758.55); }
  float n(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h(i), h(i + vec3(1, 0, 0)), f.x), mix(h(i + vec3(0, 1, 0)), h(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h(i + vec3(0, 0, 1)), h(i + vec3(1, 0, 1)), f.x), mix(h(i + vec3(0, 1, 1)), h(i + vec3(1, 1, 1)), f.x), f.y), f.z); }`;

/** A lantern cut from a pumpkin. Shaken long enough, its candle turns green, the lid flies up, and out come the bats. */
export class Pumpkin implements Toy {
  readonly group = new Group();
  readonly up = new Vector3(0, 1, 0);
  /** How much it has been stirred, 0 to 1, and the seconds it is still haunted. */
  energy = 0;
  haunted = 0;
  private readonly look = { uTime: { value: 0 }, uLit: { value: 0.75 }, uHot: { value: new Color('#ffd257') }, uDeep: { value: new Color('#ff5a08') } };
  private readonly lid = new Group();
  private readonly hollow: Mesh;
  private readonly under: Mesh;
  private lift = 0;
  private rise = 0;
  private green = 0;
  private rattle = 0;
  private readonly glow = new PointLight('#ff8a2a', 1, 5, 1.6);
  private readonly above = new PointLight('#ff8a2a', 0, 3, 1.6);
  private readonly wings: InstancedMesh;
  private readonly bats: { p: Vector3; v: Vector3; age: number; size: number; beat: number; wait: number }[] = [];
  private readonly sparks = new Sparks(110);
  private readonly random = dice(31);
  private due = 0;
  private laughs = 0;

  constructor() {
    const shell = pumpkin(150, 76), top = shell.clone(), at = shell.attributes.position, all = shell.index!, body = part(shell, this.rind(false)), inside = this.hollow = new Mesh(shell, this.within());
    // Of the lid only the lid is drawn.
    const kept: number[] = []; for (let i = 0; i < all.count; i += 3) { const k = all.getX(i); if (at.getY(k) > 0.3 && Math.hypot(at.getX(k), at.getZ(k)) < 0.6) kept.push(k, all.getX(i + 1), all.getX(i + 2)); } top.setIndex(kept);
    inside.scale.setScalar(0.93);
    const pot = new Group(); pot.add(body, inside, this.lid); pot.scale.setScalar(SIZE); pot.position.y = LOW + 0.70 * SIZE;
    this.lid.add(part(top, this.rind(true)), this.stem());
    const under = this.under = new Mesh(top, this.within(true)); under.scale.setScalar(0.975); this.lid.add(under);
    this.glow.position.set(0, LOW + 0.1, 1.9); this.above.position.set(0, LOW + 1.55, 0.1);
    this.group.add(this.ground(), pot, this.glow, this.above);

    // Half a bat: the other half is its mirror image.
    const s = new Shape(); s.moveTo(0, 0.20); s.lineTo(0.05, 0.34); s.lineTo(0.09, 0.19); s.quadraticCurveTo(0.24, 0.12, 0.36, 0.30); s.quadraticCurveTo(0.72, 0.30, 1, 0.02);
    s.quadraticCurveTo(0.84, 0.05, 0.74, -0.12); s.quadraticCurveTo(0.58, 0.0, 0.46, -0.18); s.quadraticCurveTo(0.30, -0.04, 0.17, -0.16); s.lineTo(0, -0.34); s.closePath();
    this.wings = new InstancedMesh(new ShapeGeometry(s, 8), new MeshBasicMaterial({ color: '#0b0714', side: DoubleSide }), BATS * 2);
    this.wings.instanceMatrix.setUsage(DynamicDrawUsage); this.wings.frustumCulled = false; this.wings.count = 0;
    this.group.add(this.wings, this.sparks.points);
    this.update(0, new Vector3(0, -1, 0), P, 0);
  }

  /** The skin, and what is seen where the knife went through it. */
  private rind(lid: boolean): MeshStandardMaterial {
    const m = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.42, envMapIntensity: 1.1 });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.look);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO, vWay;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO = position; vWay = position - (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vO, vWay; uniform float uTime, uLit; uniform vec3 uHot, uDeep; ${NOISE} ${LID} ${FACE}
        float open(vec3 p) { return p.z < 0.0 ? -1.0 : cut(vec2(atan(p.x, p.z), p.y)); }`)
        .replace('#include <map_fragment>', `
        if (${lid ? 'lid(vO) < 0.012' : 'lid(vO) > -0.004'}) discard;
        float a = atan(vO.x, vO.z), rib = pow(abs(cos(a * 5.5 + 1.57)), 9.0), hole = ${lid ? '-1.0' : 'open(vO)'};
        vec3 skin = mix(vec3(0.93, 0.27, 0.015), vec3(1.0, 0.44, 0.05), n(vec3(a * 9.0, vO.y * 1.6, 3.0)));
        skin = mix(skin, vec3(0.62, 0.13, 0.01), rib * 0.75);
        skin = mix(skin, vec3(0.34, 0.27, 0.05), smoothstep(0.42, 0.10, length(vO.xz)) * step(0.0, vO.y) * 0.8);
        // Little scars and specks, as on one from the field.
        float big = n(vO * 5.0); skin *= 0.86 + 0.24 * big; skin = mix(skin, vec3(0.80, 0.55, 0.26), 0.55 * smoothstep(0.80, 0.90, n(vO * vec3(42.0, 13.0, 42.0))) * smoothstep(0.45, 0.8, big));
        skin = mix(skin, vec3(0.25, 0.05, 0.0), 0.8 * smoothstep(-0.018, 0.0, hole));
        ${lid ? 'skin = mix(skin, vec3(0.3, 0.08, 0.0), smoothstep(0.03, 0.012, lid(vO)));' : 'skin = mix(skin, vec3(0.3, 0.08, 0.0), smoothstep(-0.02, -0.004, lid(vO)));'}
        diffuseColor.rgb = skin * skin;`)
        .replace('#include <opaque_fragment>', lid ? '#include <opaque_fragment>' : `
        if (hole > 0.0) {
          // On along the line of sight: either it meets the flesh at the side of the cut, or it comes out inside.
          vec3 way = normalize(vWay), p = vO; float deep = -1.0;
          for (int i = 1; i <= 12; i++) { p = vO + way * 0.0145 * float(i); if (length(p * vec3(1.0, 1.12, 1.0)) < length(vO * vec3(1.0, 1.12, 1.0)) - 0.115) break; if (open(p) < 0.0) { deep = float(i) / 12.0; break; } }
          if (deep >= 0.0) outgoingLight = mix(vec3(0.95, 0.50, 0.13), uHot, 0.35) * uLit * (0.35 + 1.05 * deep) * (0.85 + 0.3 * n(p * 40.0));
          else {
            // Where that line passes the candle.
            vec3 mid = vec3(0.0, -0.42, 0.0), flat2 = normalize(vec3(way.x, 0.0, way.z)), near = vO + way * dot(mid - vO, flat2) / max(0.2, dot(way, flat2)); vec2 q = vec2(dot(near - mid, cross(flat2, vec3(0.0, 1.0, 0.0))), near.y - mid.y);
            q.x += 0.05 * sin(uTime * 7.0 + q.y * 7.0) * smoothstep(-0.05, 0.5, q.y);
            float tall = 0.62 + 0.30 * uLit, w = 0.19 * pow(clamp((q.y + 0.12) / 0.16, 0.0, 1.0), 0.6) * clamp(1.0 - q.y / tall, 0.0, 1.0), flame = smoothstep(w + 0.02, w * 0.25, abs(q.x)) * step(-0.12, q.y);
            float glow = exp(-3.4 * length((q - vec2(0.0, 0.25)) * vec2(1.0, 0.75))), wall = 0.55 + 0.45 * n(near * 9.0 + 3.0);
            outgoingLight = (uDeep * (0.26 + 0.42 * wall) + uHot * glow * 0.85) * uLit; outgoingLight = mix(outgoingLight, mix(uHot, vec3(1.0, 0.98, 0.86), smoothstep(0.3, 0.9, flame)) * min(1.25, 0.6 + uLit * 0.6), flame);
          }
        } else outgoingLight += uDeep * uLit * (0.30 * smoothstep(-0.09, 0.0, hole) + 0.035);
        #include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => `pumpkin ${lid}`;
    return m;
  }

  /** The hollow inside, seen when the lid is off. */
  private within(lid = false): ShaderMaterial {
    return new ShaderMaterial({
      side: lid ? DoubleSide : BackSide, uniforms: this.look, vertexShader: 'varying vec3 vO; void main() { vO = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec3 vO; uniform float uLit, uTime; uniform vec3 uHot, uDeep; ${NOISE} ${LID}
        void main() { if (${lid ? 'lid(vO) < 0.02' : 'lid(vO) > 0.0'}) discard; float k = 0.75 + 0.4 * n(vO * vec3(14.0, 5.0, 14.0)); gl_FragColor = vec4(mix(uDeep, uHot, 0.45 + 0.3 * ${lid ? '1.0' : 'smoothstep(0.7, -0.6, vO.y)'}) * k * uLit, 1.0); }`,
    });
  }

  private stem(): Group {
    const g = new Group(), line = new CatmullRomCurve3([[0, 0.655, 0], [0, 0.74, 0], [0.03, 0.86, 0.01], [0.13, 1.0, 0.04], [0.25, 1.05, 0.08]].map((p) => new Vector3(...p))), tube = new TubeGeometry(line, 40, 0.085, 40, false), at = tube.attributes.position as BufferAttribute;
    for (let i = 0; i < at.count; i++) {
      const t = Math.floor(i / 41) / 40, a = (i % 41) / 40 * Math.PI * 2, c = line.getPointAt(t); P.fromBufferAttribute(at, i).sub(c);
      P.multiplyScalar((1.75 - 1.15 * Math.min(1, t * 2.2) + 0.3 * Math.max(0, t - 0.8) * 5 * 0.35) * (1 + 0.16 * Math.cos(a * 5 + t * 2.5))); at.setXYZ(i, c.x + P.x, c.y + P.y, c.z + P.z);
    }
    tube.computeVertexNormals();
    const green = matte('#5d6b2c', 0.85); g.add(part(tube, green)); const end = part(new SphereGeometry(0.085, 20, 12), matte('#8a8048', 0.95), 0.25, 1.05, 0.08); end.scale.set(0.35, 0.95, 0.95); end.rotation.z = 0.25; g.add(end);
    return g;
  }

  /** A flat stone with moss, and leaves that have come down on it. */
  private ground(): Group {
    const g = new Group(), r = dice(77), ring = (at: number[][], c: MeshStandardMaterial) => {
      const s = new LatheGeometry(at.map(([x, y]) => new Vector2(x, y)), 100), p = s.attributes.position as BufferAttribute;
      for (let i = 0; i < p.count; i++) { P.fromBufferAttribute(p, i); const a = Math.atan2(P.z, P.x), k = 1 + 0.09 * (noise(Math.cos(a) * 1.7 + 5, Math.sin(a) * 1.7 + 5) - 0.5) + 0.05 * (noise(Math.cos(a) * 6 + 9, Math.sin(a) * 6 + P.y * 11 + 9) - 0.5); p.setXYZ(i, P.x * k, P.y + 0.012 * noise(P.x * 7 + 9, P.z * 7 + 9) * (P.y > -1.03 ? 1 : 0), P.z * k); }
      s.computeVertexNormals(); return part(s, c);
    };
    const slate = matte('#3a3d4a', 0.85);
    slate.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO = position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vO; ${NOISE}`).replace('#include <map_fragment>', 'float k = n(vO * vec3(5.0, 14.0, 5.0)) * 0.6 + n(vO * 19.0) * 0.4; diffuseColor.rgb *= 0.55 + 0.9 * k; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.09, 0.15, 0.03) * (0.6 + k), smoothstep(0.50, 0.68, n(vO * 3.4 + 2.0) * 0.7 + n(vO * 16.0) * 0.3));');
    };
    g.add(ring([[0, -1.17], [0.86, -1.17], [0.98, -1.12], [1.01, -1.05], [0.96, -0.995], [0.88, -0.985], [0.4, -0.985], [0, -0.985]], slate));
    const s = new Shape(); s.moveTo(0, -0.5); s.quadraticCurveTo(0.42, -0.2, 0.30, 0.12); s.quadraticCurveTo(0.16, 0.36, 0, 0.56); s.quadraticCurveTo(-0.16, 0.36, -0.30, 0.12); s.quadraticCurveTo(-0.42, -0.2, 0, -0.5);
    const leaf = new ShapeGeometry(s, 10), p = leaf.attributes.position as BufferAttribute;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.75 * x * x + 0.35 * y * y); } leaf.computeVertexNormals();
    const colours = ['#c8571b', '#a3341a', '#d9912a', '#7c4a24'].map((c) => new MeshStandardMaterial({ color: c, roughness: 0.75, side: DoubleSide }));
    for (let i = 0; i < 26; i++) { const a = r() * 6.283, o = 0.72 + 0.23 * r(), m = part(leaf, colours[Math.floor(r() * 4)], Math.cos(a) * o, -0.957 + 0.022 * r(), Math.sin(a) * o); m.rotation.set(-Math.PI / 2 + (r() - 0.5) * 0.5, (r() - 0.5) * 0.5, r() * 6); m.scale.setScalar(0.10 + 0.07 * r()); g.add(m); }
    return fuse(g);
  }

  update(dt: number, down: Vector3, _spin: Vector3, shake: number): void {
    const r = this.random, { look } = this, t = (look.uTime.value += dt);
    if (this.haunted > 0) { this.haunted = Math.max(0, this.haunted - dt * (shake > 0.2 ? 0.35 : 1)); if (!this.haunted) this.energy = 0.25; } else {
      this.energy = shake > 0.1 ? Math.min(1, this.energy + Math.min(1, shake * 2) * dt * 0.75) : Math.max(0, this.energy - dt * 0.12);
      if (this.energy >= 1) this.haunt();
    }
    const wild = this.haunted > 0 ? 1 : 0;
    this.green += (wild - this.green) * (1 - Math.exp(-dt * 2.6));
    const flicker = 0.88 + 0.07 * Math.sin(t * 8.3) + 0.05 * Math.sin(t * 13.7 + 1) + 0.05 * Math.sin(t * 23) * this.energy, lit = (0.72 + 0.45 * this.energy + 0.45 * this.green) * flicker;
    look.uLit.value = lit;
    look.uHot.value.copy(HOT).lerp(HOT_GREEN, this.green); look.uDeep.value.copy(DEEP).lerp(DEEP_GREEN, this.green);
    this.glow.color.copy(look.uDeep.value).lerp(look.uHot.value, 0.35); this.above.color.copy(this.glow.color);
    this.glow.intensity = 0.8 * lit; this.above.intensity = Math.min(1, this.rise * 5) * 2.2 * lit;

    // The lid rattles, and jumps up when it has had enough.
    this.rattle += (Math.min(1, shake) - this.rattle) * (1 - Math.exp(-dt * 9));
    const over = wild && this.haunted > 1.1 ? 0.16 + 0.025 * Math.sin(t * 4) : 0;
    this.lift += ((over - this.rise) * 60 - this.lift * 6) * dt; this.rise += this.lift * dt;
    if (this.rise < 0) { this.rise = 0; this.lift = Math.abs(this.lift) > 0.4 ? -this.lift * 0.3 : 0; }
    this.hollow.visible = this.under.visible = this.rise > 0;
    const hop = 0.018 * Math.abs(Math.sin(t * 31)) * this.rattle * (0.4 + this.energy);
    this.lid.position.y = this.rise + hop; this.lid.rotation.set(0.9 * this.rise * Math.sin(t * 2.1) + hop * Math.sin(t * 19), Math.sin(t * 1.3) * this.rise, 0.9 * this.rise * Math.cos(t * 1.7) + hop * Math.cos(t * 23));

    P.copy(down).applyQuaternion(Q.copy(this.group.quaternion).invert());
    if (wild) for (this.due += dt * 26; this.due > 1; this.due--) { const a = r() * 6.283, o = 0.30 * Math.sqrt(r()); this.sparks.add(V.set(Math.cos(a) * o, LOW + 1.32, Math.sin(a) * o), W.set(Math.cos(a) * 0.35 * r(), 0.7 + 0.8 * r(), Math.sin(a) * 0.35 * r()), 0.03 + 0.05 * r(), 0.7 + 0.7 * r(), C.copy(look.uHot.value).lerp(look.uDeep.value, r()), 0.15, 1.2); }
    this.sparks.update(dt, P);
    this.fly(dt, t);
  }

  private haunt(): void {
    const r = this.random; this.haunted = 7; this.laughs++; this.lift = 2.2; this.bats.length = 0;
    for (let i = 0; i < BATS; i++) {
      const a = i / BATS * 6.283 + r() * 0.4; this.bats.push({ p: new Vector3(0, LOW + 1.32, 0), v: new Vector3(Math.cos(a) * (0.35 + 0.3 * r()), 0.9 + 0.7 * r(), Math.sin(a) * 0.35 + 0.22), age: 0, size: 0.11 + 0.07 * r(), beat: 15 + 8 * r(), wait: i * 0.13 });
    }
  }

  private fly(dt: number, t: number): void {
    let n = 0;
    this.bats.forEach((b, i) => {
      if ((b.wait -= dt) > 0 || b.age > 4) return;
      b.age += dt;
      // Round and round, wider and wider, and away.
      const turn = (i % 2 ? 1 : -1) * 2.1 * dt; b.v.applyAxisAngle(Y, turn); b.v.y += (0.25 - b.v.y) * 0.8 * dt; b.v.x *= 1 + 0.35 * dt; b.v.z *= 1 + 0.25 * dt; b.p.addScaledVector(b.v, dt); b.p.y += 0.12 * Math.sin(t * 5 + i) * dt * 5 * 0.3;
      const flap = 0.85 * Math.sin(t * b.beat + i), k = b.size * Math.min(1, b.age * 3) * Math.min(1, (4 - b.age) * 1.5), bank = Math.max(-0.6, Math.min(0.6, -b.v.x * 0.5));
      for (const s of [-1, 1]) { O.position.copy(b.p); O.rotation.set(-0.35, 0, bank); O.rotateY(-s * flap); O.scale.set(s * k, k, k); O.updateMatrix(); this.wings.setMatrixAt(n++, O.matrix); }
    });
    this.wings.count = n; this.wings.instanceMatrix.needsUpdate = true;
  }
  /** Whether it has just begun to laugh. */
  laugh(): boolean { if (!this.laughs) return false; this.laughs--; return true; }
}
const HOT = new Color('#ffd257'), DEEP = new Color('#ff5a08'), HOT_GREEN = new Color('#d8ff6a'), DEEP_GREEN = new Color('#22b82a');
const Y = new Vector3(0, 1, 0), V = new Vector3(), P = new Vector3(), W = new Vector3(), Q = new Quaternion(), O = new Object3D(), C = new Color();
