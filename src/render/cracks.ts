import {
  BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, Group, Mesh, MeshBasicMaterial, PlaneGeometry, ShaderMaterial, SRGBColorSpace, Vector3,
} from 'three';
import { ROOM, sideAt } from '../physics/dimensions.ts';

const PX = 768;
const SIZE = 1.9;
/** The furthest from the back that a side or the roof is marked. */
const BACK = 0.18;

/** How a pane really cracks: rays run out from the blow, shorter cracks join them in rings, and the middle is crushed white. */
export function star(): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = PX;
  const x = c.getContext('2d')!;
  const mid = PX / 2, rnd = Math.random;
  const n = 11 + Math.floor(rnd() * 4);
  const rays = Array.from({ length: n }, (_, i) => {
    let a = ((i + (rnd() - 0.5) * 0.7) / n) * Math.PI * 2;
    const reach = mid * (0.42 + 0.56 * rnd());
    const pts: [number, number][] = [[mid, mid]];
    for (let r = 14; r < reach; r += 18 + rnd() * 34) { a += (rnd() - 0.5) * 0.1; pts.push([mid + Math.cos(a) * r, mid + Math.sin(a) * r]); }
    return { pts, reach, a };
  });
  const lines: { pts: [number, number][]; w: number }[] = rays.map((r) => ({ pts: r.pts, w: 3.2 }));
  for (const r of rays) if (rnd() < 0.6 && r.pts.length > 4) { // a branch
    const k = 2 + Math.floor(rnd() * (r.pts.length - 3)), [bx, by] = r.pts[k], a = r.a + (rnd() < 0.5 ? -1 : 1) * (0.35 + rnd() * 0.4), l = 30 + rnd() * 90;
    lines.push({ pts: [[bx, by], [bx + Math.cos(a) * l * 0.5, by + Math.sin(a) * l * 0.5], [bx + Math.cos(a + 0.12) * l, by + Math.sin(a + 0.12) * l]], w: 2 });
  }
  const on = (r: (typeof rays)[number], d: number) => r.pts.reduce((best, p) => (Math.abs(Math.hypot(p[0] - mid, p[1] - mid) - d) < Math.abs(Math.hypot(best[0] - mid, best[1] - mid) - d) ? p : best));
  for (const d of [34, 78, 138, 205]) rays.forEach((r, i) => {
    const q = rays[(i + 1) % n];
    if (r.reach > d && q.reach > d && rnd() < 1.05 - d / 260) lines.push({ pts: [on(r, d), on(q, d + (rnd() - 0.5) * 24)], w: 1.8 });
  });
  x.lineCap = x.lineJoin = 'round';
  // A dark side and a bright side, so a crack shows on any colour.
  for (const [off, colour, more] of [[2.2, 'rgba(18,14,44,.5)', 1.2], [0, 'rgba(255,255,255,.95)', 0]] as const) {
    x.strokeStyle = colour;
    for (const { pts, w } of lines) {
      for (let i = 1; i < pts.length; i++) { // thinner further out
        const far = Math.hypot(pts[i][0] - mid, pts[i][1] - mid) / mid;
        x.lineWidth = Math.max(0.8, w * (1.15 - far)) + more;
        x.beginPath(); x.moveTo(pts[i - 1][0] + off, pts[i - 1][1] + off); x.lineTo(pts[i][0] + off, pts[i][1] + off); x.stroke();
      }
    }
  }
  const g = x.createRadialGradient(mid, mid, 0, mid, mid, 46);
  g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(0.35, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, PX, PX);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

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

/** Cells of the pane as it falls apart. */
const NX = 9, NY = 19;
const TOP = 2.17;

/** The marks that hard hits leave on the glass, and the pane coming down after the last one. */
export class CracksView {
  readonly group = new Group();
  private readonly marks: Mesh<PlaneGeometry, MeshBasicMaterial>[] = [];
  private readonly shards: Mesh<BufferGeometry, ShaderMaterial>;

  /** Drawing a crack takes a while, so some are ready beforehand. */
  private readonly stars = Array.from({ length: 3 }, star);
  private next = 0;

  constructor() {
    this.shards = new Mesh(this.pane(), new ShaderMaterial({
      transparent: true, depthWrite: false, side: DoubleSide,
      uniforms: { uTime: { value: 0 }, uHit: { value: new Vector3() }, uPull: { value: new Vector3(0, -18, 0) }, uTint: { value: new Color('#dff3ff') } },
      vertexShader: /* glsl */ `
        attribute vec3 aMid, aWay; attribute vec4 aSpin; attribute float aEdge;
        uniform float uTime; uniform vec3 uHit, uPull; varying float vEdge, vGlint, vGone;
        vec3 turn(vec3 p, vec3 k, float a) { return p * cos(a) + cross(k, p) * sin(a) + k * dot(k, p) * (1.0 - cos(a)); }
        void main() {
          vec2 away = aMid.xy - uHit.xy; float d = length(away);
          float t = max(0.0, uTime - d * 0.045); // the break runs outwards from the blow
          vec3 k = normalize(aSpin.xyz); float a = aSpin.w * t;
          vec3 v = aWay + vec3(normalize(away + 1e-4) * 2.6 / (0.5 + d), 0.0);
          vec3 p = aMid + turn(position, k, a) + v * t + 0.5 * uPull * t * t * 0.6;
          vec3 n = turn(vec3(0.0, 0.0, 1.0), k, a);
          vGlint = t > 0.0 ? pow(abs(dot(n, normalize(vec3(-0.35, 0.55, 0.75)))), 14.0) : 0.0;
          vEdge = aEdge; vGone = 1.0 - smoothstep(1.3, 1.9, uTime);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uTint; varying float vEdge, vGlint, vGone;
        void main() { float e = smoothstep(0.80, 0.97, vEdge); gl_FragColor = vec4(mix(uTint, vec3(1.0), max(e, vGlint)), (0.16 + 0.6 * e + 0.6 * vGlint) * vGone); }`,
    }));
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
    this.shards.geometry.dispose();
    this.shards.geometry = this.pane();
    const u = this.shards.material.uniforms;
    u.uTime.value = 0;
    u.uHit.value.copy(point);
    this.shards.visible = true;
    this.wipe();
  }

  /** Whole glass again. */
  reset(): void { this.wipe(); this.shards.visible = false; }

  private wipe(): void { for (const m of this.marks.splice(0)) this.drop(m); }
  private drop(m: Mesh<PlaneGeometry, MeshBasicMaterial>): void { this.group.remove(m); m.geometry.dispose(); m.material.dispose(); }

  /** The front as loose triangles. */
  private pane(): BufferGeometry {
    const r = () => Math.random() - 0.5, LOW = ROOM.floor;
    const grid = Array.from({ length: NY + 1 }, (_, j) => Array.from({ length: NX + 1 }, (_, i): [number, number] => [
      ((i + (i % NX ? r() * 0.8 : 0)) / NX) * 2 - 1, LOW + ((j + (j % NY ? r() * 0.8 : 0)) / NY) * (TOP - LOW)]));
    const at: number[] = [], mid: number[] = [], way: number[] = [], spin: number[] = [], edge: number[] = [], index: number[] = [];
    const shard = (a: [number, number], b: [number, number], c: [number, number]) => {
      const mx = (a[0] + b[0] + c[0]) / 3, my = (a[1] + b[1] + c[1]) / 3;
      const v = [r() * 1.6, r() * 1.6 + 0.6, 0.4 + Math.random() * 2.2], s = [r(), r(), r() * 0.4, 3 + Math.random() * 9], first = at.length / 3;
      for (const [px, py, e] of [[mx, my, 0], [a[0], a[1], 1], [b[0], b[1], 1], [c[0], c[1], 1]]) {
        at.push(px - mx, py - my, 0); mid.push(mx, my, 0); way.push(...v); spin.push(...s); edge.push(e);
      }
      index.push(first, first + 1, first + 2, first, first + 2, first + 3, first, first + 3, first + 1);
    };
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const [p, q, s, t] = [grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]];
      if ((i + j) % 2) { shard(p, q, s); shard(p, s, t); } else { shard(p, q, t); shard(q, s, t); }
    }
    const g = new BufferGeometry();
    for (const [name, list, size] of [['position', at, 3], ['aMid', mid, 3], ['aWay', way, 3], ['aSpin', spin, 4], ['aEdge', edge, 1]] as const) g.setAttribute(name, new BufferAttribute(new Float32Array(list), size));
    g.setIndex(index);
    return g;
  }

  update(dt: number, field: Vector3): void {
    for (const m of this.marks) m.scale.setScalar(m.scale.x + (1 - m.scale.x) * (1 - Math.exp(-dt * 26))); // it runs out in a flash
    if (!this.shards.visible) return;
    const u = this.shards.material.uniforms;
    u.uTime.value += dt;
    u.uPull.value.lerp(field, 0.1);
    if (u.uTime.value > 2) this.shards.visible = false;
  }
}
