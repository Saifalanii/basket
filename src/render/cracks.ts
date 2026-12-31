import {
  BufferAttribute, BufferGeometry, Color, DoubleSide, Euler, Group, Mesh, MeshBasicMaterial, PlaneGeometry, Quaternion, ShaderMaterial, SRGBColorSpace, TextureLoader, Vector3, type Texture,
} from 'three';
import { ROOM, sideAt } from '../physics/dimensions.ts';
import { room, ROOM_LIGHT } from '../toys/parts.ts';

const SIZE = 1.9;
/** The furthest from the back that a side or the roof is marked. */
const BACK = 0.18;

/** The part of a crack that lies on one pane, around the blow at (x, y). It ends where the pane ends. */
function patch(x: number, y: number, [left, right]: [number, number], [low, high]: [number, number], turn: number): PlaneGeometry {
  const g = new PlaneGeometry(1, 1), at = g.attributes.position as BufferAttribute, uv = g.attributes.uv as BufferAttribute, r = SIZE / 2;
  for (let i = 0; i < 4; i++) {
    const px = Math.max(left - x, Math.min(right - x, at.getX(i) * 2 * r)), py = Math.max(low - y, Math.min(high - y, at.getY(i) * 2 * r));
    at.setXY(i, px, py);
    uv.setXY(i, 0.5 + (px * Math.cos(turn) - py * Math.sin(turn)) / SIZE, 0.5 + (px * Math.sin(turn) + py * Math.cos(turn)) / SIZE);
  }
  return g;
}

const TOP = 2.13, THICK = 0.019, G = 17, PIECES = 165;
type P2 = [number, number];
/** One of three cracks, made beforehand (tools/cracks.py). */
export function star(k = 2): Texture { const t = new TextureLoader().load(`./glass/crack-${k}.webp`); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; }
/** The outline that belongs to each seed: what is nearer to it than to any other. */
function cells(seeds: P2[], edge: P2[]): P2[][] {
  return seeds.map(([x, y], i) => {
    let shape = edge;
    const near = seeds.filter((_, j) => j !== i).sort((a, b) => Math.hypot(a[0] - x, a[1] - y) - Math.hypot(b[0] - x, b[1] - y)).slice(0, 22);
    for (const [u, v] of near) {
      const nx = u - x, ny = v - y, c = (u * u + v * v - x * x - y * y) / 2, far = (p: P2) => p[0] * nx + p[1] * ny - c, cut: P2[] = [];
      shape.forEach((p, k) => {
        const q = shape[(k + 1) % shape.length], a = far(p), b = far(q);
        if (a <= 0) cut.push(p);
        if (a * b < 0) { const t = a / (a - b); cut.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
      });
      shape = cut;
    }
    return shape;
  });
}

/** The marks that hard hits leave on the glass, and the pane coming down after the last one. */
export class CracksView {
  readonly group = new Group();
  private readonly marks: Mesh<PlaneGeometry, MeshBasicMaterial>[] = [];
  private readonly shards: Mesh<BufferGeometry, ShaderMaterial>;

  private readonly stars = [1, 2, 3].map((k) => star(k));
  private next = 0;

  constructor() {
    this.shards = new Mesh(this.pane(), new ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uTime: { value: 0 }, uHit: { value: new Vector3() }, uTint: { value: new Color('#ffffff') }, uDyed: { value: 0 }, uRoom: { value: null }, uFloor: { value: ROOM.floor }, uNow: { value: 0 } },
      vertexShader: /* glsl */ `
        attribute vec3 aMid, aWay; attribute vec4 aBase, aSpin; attribute float aSide;
        uniform float uTime, uFloor, uNow; uniform vec3 uHit; varying vec3 vN, vP; varying float vSide;
        vec4 mul(vec4 a, vec4 b) { return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz)); }
        vec3 turn(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
        vec4 about(vec3 k, float a) { return vec4(k * sin(a / 2.0), cos(a / 2.0)); }
        void main() {
          vec3 off = aMid - uHit; float d = length(off);
          float t = max(0.0, uTime - d * 0.05); // the break runs outwards from the blow
          vec3 v = aWay + vec3(off.xy / (d + 0.15) * 1.5 / (0.5 + d), 0.0);
          // It falls, hops once, and lies still: on the court, or falls past it.
          float down = uFloor, g = ${G.toFixed(1)}, drop, land; vec2 at;
          for (int i = 0; i < 2; i++) {
            drop = max(0.0, aMid.y - down - 0.012); land = (v.y + sqrt(v.y * v.y + 2.0 * g * drop)) / g; at = aMid.xz + v.xz * land;
            if (i == 0 && (abs(at.x) > 1.0 || at.y > 0.0 || at.y < ${(-ROOM.depth).toFixed(2)})) down = -40.0; else break;
          }
          float up = 0.24 * (g * land - v.y), hop = 2.0 * up / g, h = clamp(t - land, 0.0, hop), a = min(t, land);
          vec3 p = vec3(aMid.xz + v.xz * (a + 0.4 * h), 0.0).xzy;
          p.y = t < land ? aMid.y + v.y * t - 0.5 * g * t * t : down + 0.012 + up * h - 0.5 * g * h * h;
          p.y += uNow - uFloor; // the menu lifts the court
          vec4 q = mul(about(normalize(aSpin.xyz), aSpin.w * a), aBase);
          // It comes to lie on the face that is nearest to the ground.
          vec3 face = turn(q, vec3(0.0, 0.0, 1.0)); float s = face.y < 0.0 ? -1.0 : 1.0; vec4 flat4 = vec4(cross(face, vec3(0.0, s, 0.0)), 1.0 + face.y * s);
          float k = clamp((t - land) / max(0.05, hop), 0.0, 1.0);
          q = normalize(mix(q, mul(normalize(flat4), q), k * k * (3.0 - 2.0 * k)));
          vN = turn(q, normal); vP = p + turn(q, position); vSide = aSide;
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uTint; uniform float uDyed; uniform sampler2D uRoom; varying vec3 vN, vP; varying float vSide; ${ROOM_LIGHT}
        void main() {
          vec3 n = normalize(vN), d = normalize(vP - cameraPosition); float c = max(0.0, -dot(d, n)), f = 0.04 + 0.96 * pow(1.0 - c, 5.0);
          vec3 seen = roomed(uRoom, reflect(d, n), 1.0), own = mix(vec3(0.62, 0.95, 0.88), uTint, uDyed);
          // A face mirrors the room, and only what is bright in it covers what is behind. A broken edge gathers the light.
          float shine = dot(seen, vec3(0.3, 0.6, 0.1)), a = mix(clamp(0.17 + 0.10 * uDyed + shine * (0.34 + 1.6 * f) + 0.5 * smoothstep(0.75, 1.3, shine), 0.0, 0.95), clamp(0.55 + 0.45 * shine, 0.0, 0.95), vSide);
          gl_FragColor = vec4(mix(mix(own * 0.9, vec3(1.0), smoothstep(0.1, 0.8, shine)), mix(own, vec3(1.0), smoothstep(0.15, 0.7, shine)), vSide), a);
          #include <colorspace_fragment>
        }`,
    }));
    if (typeof document !== 'undefined') room().then((t) => { this.shards.material.uniforms.uRoom.value = t; }, () => { /* it mirrors nothing, without a connection */ });
    this.shards.renderOrder = 9;
    this.shards.frustumCulled = false;
    this.shards.visible = false;
    this.group.add(this.shards);
  }

  /**
   * Mark the pane that was struck: a side, the back or the roof, never the front, which would look like
   * a broken phone. Side and roof are seen edge-on, so the crack is drawn well back and runs round the corner.
   */
  add(point: Vector3, normal: Vector3): void {
    const map = this.stars[this.next++ % this.stars.length], turn = Math.random() * 6;
    const z = Math.min(-ROOM.depth + BACK, point.z), wide = sideAt(-ROOM.depth), corner = -ROOM.depth - z;
    const lay = (along: number, up: number, span: [number, number], tall: [number, number], put: (m: Mesh) => void) => {
      const m = new Mesh(patch(along, up, span, tall, turn), new MeshBasicMaterial({ map, transparent: true, depthWrite: false, side: DoubleSide, toneMapped: false }));
      m.renderOrder = 1;
      put(m);
      m.scale.setScalar(0.3);
      this.marks.push(m);
      this.group.add(m);
    };
    // On every pane, `along` and `up` say where the blow was, as if the panes were unfolded.
    const back = (x: number, y: number) => lay(x, y, [-wide, wide], [ROOM.floor, ROOM.top], (m) => m.position.set(x, y, -ROOM.depth + 0.02));
    if (Math.abs(normal.x) > 0.7) {
      const s = Math.sign(point.x) || 1;
      lay(z, point.y, [-ROOM.depth, 0], [ROOM.floor, ROOM.top], (m) => { m.position.set(s * (sideAt(z) - 0.02), point.y, z); m.rotation.y = -Math.PI / 2; });
      back(s * (wide - corner), point.y);
    } else if (normal.y < -0.7) {
      lay(point.x, -z, [-wide, wide], [0, ROOM.depth], (m) => { m.position.set(point.x, ROOM.top - 0.02, z); m.rotation.x = -Math.PI / 2; });
      back(point.x, ROOM.top - corner);
    } else back(point.x, point.y);
  }

  smash(point: Vector3): void {
    const u = this.shards.material.uniforms;
    u.uTime.value = 0; u.uFloor.value = ROOM.floor;
    u.uHit.value.copy(point);
    this.shards.visible = true;
    this.wipe();
  }
  /** The colour of the glass, or none. */
  dye(c: string | null | undefined): void { const u = this.shards.material.uniforms; u.uDyed.value = c ? 1 : 0; if (c) u.uTint.value.set(c); }

  /** Whole glass again. */
  reset(): void { this.wipe(); this.shards.visible = false; }

  private wipe(): void { for (const m of this.marks.splice(0)) this.drop(m); }
  private drop(m: Mesh<PlaneGeometry, MeshBasicMaterial>): void { this.group.remove(m); m.geometry.dispose(); m.material.dispose(); }

  /** The front, the sides and the roof, in pieces with a thickness: small ones near the middle, long ones further out. */
  private pane(): BufferGeometry {
    const r = Math.random, LOW = ROOM.floor, D = ROOM.depth, at: number[] = [], facing: number[] = [], mid: number[] = [], base: number[] = [], way: number[] = [], spin: number[] = [], side: number[] = [], index: number[] = [];
    const spot = new Vector3(), q = new Quaternion(), e = new Euler();
    const pane = (many: number, w: number, h: number, dense: boolean, put: (x: number, y: number) => Vector3, turned: Quaternion, out: Vector3) => {
      const seeds: P2[] = Array.from({ length: many }, () => { const k = dense ? r() ** 1.6 : 1, a = r() * 6.283; return dense ? [Math.max(-0.99, Math.min(0.99, k * Math.cos(a) * 1.1)) * w, Math.max(-0.99, Math.min(0.99, k * Math.sin(a) * 1.15)) * h] : [(r() * 2 - 1) * w, (r() * 2 - 1) * h]; });
      for (const shape of cells(seeds, [[-w, -h], [w, -h], [w, h], [-w, h]])) {
        const n = shape.length; if (n < 3) continue;
        const cx = shape.reduce((s, p) => s + p[0], 0) / n, cy = shape.reduce((s, p) => s + p[1], 0) / n;
        spot.copy(put(cx, cy)); const flung = [out.x * (0.2 + 1.1 * r()) + (r() - 0.5) * 0.9, 0.2 + r() * 1.5 + out.y * r(), out.z * (0.5 * r() - 0.35) + (r() - 0.5) * 1.1], s = [r() - 0.5, r() - 0.5, (r() - 0.5) * 0.5, 2 + 9 * r()];
        const put3 = (x: number, y: number, z: number, nx: number, ny: number, nz: number, edge: number) => { at.push(x - cx, y - cy, z); facing.push(nx, ny, nz); mid.push(spot.x, spot.y, spot.z); base.push(turned.x, turned.y, turned.z, turned.w); way.push(...flung); spin.push(...s); side.push(edge); };
        for (const z of [1, -1]) {
          const first = at.length / 3; for (const p of shape) put3(p[0], p[1], (z * THICK) / 2, 0, 0, z, 0);
          for (let i = 1; i < n - 1; i++) index.push(first, first + (z > 0 ? i : i + 1), first + (z > 0 ? i + 1 : i));
        }
        shape.forEach((p, i) => {
          const o = shape[(i + 1) % n], l = Math.hypot(o[0] - p[0], o[1] - p[1]) || 1, nx = (o[1] - p[1]) / l, ny = (p[0] - o[0]) / l, first = at.length / 3;
          put3(p[0], p[1], THICK / 2, nx, ny, 0, 1); put3(p[0], p[1], -THICK / 2, nx, ny, 0, 1); put3(o[0], o[1], -THICK / 2, nx, ny, 0, 1); put3(o[0], o[1], THICK / 2, nx, ny, 0, 1);
          index.push(first, first + 1, first + 2, first, first + 2, first + 3);
        });
      }
    };
    const h = (TOP - LOW) / 2, y0 = (TOP + LOW) / 2;
    pane(PIECES, 1, h, true, (x, y) => new Vector3(x, y0 + y, 0), new Quaternion(), new Vector3(0, 0, 1));
    for (const s of [-1, 1]) pane(38, D / 2, h, false, (x, y) => new Vector3(s, y0 + y, -D / 2 - s * x), q.setFromEuler(e.set(0, (s * Math.PI) / 2, 0)).clone(), new Vector3(s, 0, 0.3));
    pane(18, 1, D / 2, false, (x, y) => new Vector3(x, TOP, -D / 2 - y), q.setFromEuler(e.set(-Math.PI / 2, 0, 0)).clone(), new Vector3(0, 0.6, 0.3));
    const g = new BufferGeometry();
    for (const [name, list, size] of [['position', at, 3], ['normal', facing, 3], ['aMid', mid, 3], ['aBase', base, 4], ['aWay', way, 3], ['aSpin', spin, 4], ['aSide', side, 1]] as const) g.setAttribute(name, new BufferAttribute(new Float32Array(list), size));
    g.setIndex(index);
    return g;
  }

  update(dt: number): void {
    for (const m of this.marks) m.scale.setScalar(m.scale.x + (1 - m.scale.x) * (1 - Math.exp(-dt * 26))); // it runs out in a flash
    if (this.shards.visible) { const u = this.shards.material.uniforms; u.uTime.value += dt; u.uNow.value = ROOM.floor; }
  }
}
