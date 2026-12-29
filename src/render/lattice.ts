import { BufferGeometry, Color, Float32BufferAttribute, IcosahedronGeometry, Vector3 } from 'three';

/**
 * A printed, airless ball: a shell of six-sided holes with walls you can see into, and
 * solid ribs where a basketball has its seams. Real geometry, so the far side shows through.
 */
const DEEP = 0.88; // inner radius of the shell, as a share of the ball's
const HOLE = 0.76; // how far each hole reaches towards its cell's edge
const RIB = 0.052;

export function latticeGeometry(radius: number, skin: string, seam: string): BufferGeometry {
  const pos: number[] = [], nor: number[] = [], col: number[] = [];
  const paint = { skin: new Color(skin), seam: new Color(seam), inside: new Color(skin).multiplyScalar(0.62) };
  const quad = (p: Vector3[], n: Vector3[], c: Color) => {
    for (const i of [0, 1, 2, 0, 2, 3]) { pos.push(...p[i].clone().multiplyScalar(radius).toArray()); nor.push(...n[i].toArray()); col.push(c.r, c.g, c.b); }
  };

  for (const { centre, corners } of cells()) {
    const rim = corners.map((c) => centre.clone().lerp(c, HOLE).normalize());
    for (let i = 0; i < corners.length; i++) {
      const j = (i + 1) % corners.length;
      const [a, b, c, d] = [corners[i], corners[j], rim[j], rim[i]];
      quad([d, a, b, c], [d, a, b, c], paint.skin);
      const into = centre.clone().sub(c.clone().add(d).multiplyScalar(0.5)).normalize();
      const [ci, di] = [c.clone().multiplyScalar(DEEP), d.clone().multiplyScalar(DEEP)];
      quad([c, ci, di, d], [into, into, into, into], paint.inside);
      const back = [c, b, a, d].map((v) => v.clone().negate());
      quad([ci, b.clone().multiplyScalar(DEEP), a.clone().multiplyScalar(DEEP), di], back, paint.inside);
    }
  }

  for (const line of SEAMS) rib(line, (p, n) => quad(p, n, paint.seam));

  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new Float32BufferAttribute(col, 3));
  return g;
}

/** Hexagons (and twelve pentagons) covering the unit sphere: one around each point of a fine icosahedron. */
function cells(): { centre: Vector3; corners: Vector3[] }[] {
  const at = new IcosahedronGeometry(1, 5).getAttribute('position');
  const found = new Map<string, { centre: Vector3; corners: Vector3[] }>();
  for (let i = 0; i < at.count; i += 3) {
    const tri = [0, 1, 2].map((k) => new Vector3().fromBufferAttribute(at, i + k).normalize());
    const middle = tri[0].clone().add(tri[1]).add(tri[2]).normalize();
    for (const v of tri) {
      const key = v.toArray().map((x) => Math.round(x * 1e4) + 0).join();
      if (!found.has(key)) found.set(key, { centre: v, corners: [] });
      found.get(key)!.corners.push(middle);
    }
  }
  for (const { centre, corners } of found.values()) {
    const x = corners[0].clone().sub(centre).cross(centre).normalize(), y = centre.clone().cross(x);
    const angle = (c: Vector3) => Math.atan2(c.dot(y), c.dot(x));
    corners.sort((a, b) => angle(a) - angle(b));
  }
  return [...found.values()];
}

/** The same lines as on the other balls (see `fields` in ball.ts, whose axes are z, x, y). */
const SEAMS: ((t: number) => Vector3)[] = [
  (t) => new Vector3(Math.cos(t), Math.sin(t), 0),
  (t) => new Vector3(0, Math.sin(t), Math.cos(t)),
  ...[1, -1].map((side) => (t: number) => {
    const y = Math.sqrt(0.73 / 1.62) * Math.sin(t);
    return new Vector3(y, Math.sqrt(0.73) * Math.cos(t), side * Math.sqrt(0.27 + 0.62 * y * y)).normalize();
  }),
];

function rib(line: (t: number) => Vector3, quad: (p: Vector3[], n: Vector3[]) => void): void {
  const N = 96;
  // Across the rib: up one side, over the top, down the other.
  const across = [[-1, DEEP], [-1, 0.995], [-0.6, 1.008], [0.6, 1.008], [1, 0.995], [1, DEEP]];
  const row = (i: number) => {
    const t = (i / N) * Math.PI * 2;
    const p = line(t), side = line(t + 0.01).sub(line(t - 0.01)).cross(p).normalize();
    return { p, side, points: across.map(([s, r]) => p.clone().multiplyScalar(r).addScaledVector(side, s * RIB / 2)) };
  };
  for (let i = 0; i < N; i++) {
    const a = row(i), b = row(i + 1);
    for (let k = 0; k < across.length - 1; k++) {
      const flat = (r: typeof a) => k === 0 ? r.side.clone().negate() : k === across.length - 2 ? r.side : r.p;
      quad([a.points[k], a.points[k + 1], b.points[k + 1], b.points[k]], [flat(a), flat(a), flat(b), flat(b)]);
    }
    quad([a.points[0], b.points[0], b.points[5], a.points[5]], [a.p, b.p, b.p, a.p].map((v) => v.clone().negate()));
  }
}
