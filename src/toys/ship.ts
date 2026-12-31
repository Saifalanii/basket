import {
  BoxGeometry, BufferAttribute, BufferGeometry, CylinderGeometry, DoubleSide, Group, MeshStandardMaterial, PlaneGeometry, SphereGeometry, Vector3,
} from 'three';
import { matte, part, picture, wood } from './parts.ts';

/** Length on the water. The bow points along +x, and y = 0 is the waterline. */
export const SHIP_LONG = 0.74;
const WIDE = 0.105;
const UP = new Vector3(0, 1, 0);

const half = (t: number) => WIDE * (1 - t ** 3.4) * (0.7 + 0.3 * Math.min(1, t / 0.3));
const rail = (t: number) => 0.075 + 0.075 * (2 * t - 1) ** 2 + (t < 0.24 ? 0.045 : t > 0.84 ? 0.018 : 0);
const keel = (t: number) => -0.075 * (1 - Math.abs(2 * t - 1) ** 5);
const along = (t: number) => (t - 0.5) * SHIP_LONG;

function hull(): BufferGeometry {
  const N = 48, S = 14, points: number[] = [], uv: number[] = [], faces: number[] = [];
  for (const side of [1, -1]) {
    const from = points.length / 3;
    for (let i = 0; i <= N; i++) for (let j = 0; j <= S; j++) {
      const t = i / N, s = j / S, top = rail(t), low = keel(t);
      points.push(along(t) + (t > 0.9 ? (t - 0.9) * 0.45 * (1 - s) : 0), top + (low - top) * s, side * half(t) * Math.cos((s * Math.PI) / 2) ** 0.5);
      uv.push(t, 1 - s);
      if (i < N && j < S) {
        const a = from + i * (S + 1) + j, b = a + S + 1;
        if (side > 0) faces.push(a, a + 1, b, b, a + 1, b + 1); else faces.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(points), 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  g.setIndex(faces);
  g.computeVertexNormals();
  return g;
}

/** A flat strip from stern to bow between the two sides, at some height below the rail. */
function strip(from: number, to: number, height: (t: number) => number, inset = 0.96): BufferGeometry {
  const N = 30, points: number[] = [], uv: number[] = [], faces: number[] = [];
  for (let i = 0; i <= N; i++) {
    const t = from + ((to - from) * i) / N, z = half(t) * inset, y = height(t);
    points.push(along(t), y, z, along(t), y, -z);
    uv.push(t * 2, 0, t * 2, 1);
    if (i < N) { const a = i * 2; faces.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(points), 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  g.setIndex(faces);
  g.computeVertexNormals();
  return g;
}

/** A square sail with the wind in it. */
function sail(wide: number, high: number, belly: number): BufferGeometry {
  const g = new PlaneGeometry(wide, high, 14, 10);
  const p = g.attributes.position as BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const u = (2 * p.getX(i)) / wide, v = 0.5 - p.getY(i) / high; // v runs down from the yard
    const pull = 1 - 0.1 * (1 - v) + 0.12 * v; // wider at the foot
    p.setXYZ(i, p.getX(i) * pull, p.getY(i) + 0.1 * high * (1 - u * u) * v * v, belly * (1 - u ** 4 * 0.75) * Math.sin(Math.min(1, v * 1.12) * Math.PI * 0.86));
  }
  g.computeVertexNormals();
  g.rotateY(Math.PI / 2);
  return g;
}

/** A three-masted ship: planked hull, full sails with a basketball on the biggest, and rigging. */
export function ship(): Group {
  const g = new Group();
  const planks = picture(1024, 256, (c) => {
    c.fillStyle = '#7a4420'; c.fillRect(0, 0, 1024, 256);
    for (let y = 0; y < 256; y += 13) {
      c.fillStyle = `rgba(${y % 26 ? '255,214,160,.10' : '40,16,4,.12'})`; c.fillRect(0, y, 1024, 13);
      c.fillStyle = 'rgba(30,12,4,.55)'; c.fillRect(0, y, 1024, 1.6);
      for (let x = (y * 37) % 190; x < 1024; x += 190) c.fillRect(x, y, 2, 13);
    }
    c.fillStyle = '#f4e6c8'; c.fillRect(0, 44, 1024, 34); // the gun deck's pale stripe
    c.fillStyle = '#ffc61a'; c.fillRect(0, 0, 1024, 12); c.fillRect(0, 82, 1024, 5);
    c.fillStyle = '#2a1408'; for (let x = 150; x < 880; x += 74) { c.fillRect(x, 50, 26, 22); }
    c.fillStyle = '#a33a22'; c.fillRect(0, 176, 1024, 80); // painted below the water
  });
  g.add(part(hull(), new MeshStandardMaterial({ map: planks, roughness: 0.75, side: DoubleSide })));
  const board = new MeshStandardMaterial({ map: wood('#d59b5c', '#7a4a20', 3), roughness: 0.85 });
  g.add(part(strip(0, 0.985, (t) => rail(t) - (t < 0.24 || t > 0.84 ? 0.02 : 0.028)), board));

  // The stern, with its lit windows.
  const stern = picture(256, 192, (c) => {
    c.fillStyle = '#7a4420'; c.fillRect(0, 0, 256, 192);
    c.fillStyle = '#ffc61a'; c.fillRect(0, 6, 256, 9); c.fillRect(0, 96, 256, 7);
    for (let i = 0; i < 5; i++) { c.fillStyle = '#3a1c0a'; c.fillRect(18 + i * 46, 30, 36, 54); c.fillStyle = '#ffe08a'; c.fillRect(23 + i * 46, 35, 11, 20); c.fillRect(38 + i * 46, 35, 11, 20); c.fillRect(23 + i * 46, 59, 11, 20); c.fillRect(38 + i * 46, 59, 11, 20); }
  });
  const back = new PlaneGeometry(half(0) * 2, rail(0) + 0.02);
  back.rotateY(-Math.PI / 2);
  g.add(part(back, new MeshStandardMaterial({ map: stern, roughness: 0.7, side: DoubleSide }), along(0) - 0.0005, rail(0) / 2 - 0.01));

  const spar = matte('#8d5a2e', 0.8), rope = matte('#4a3a2c', 1), seam = matte('#d8bf95', 1), cloth = new MeshStandardMaterial({ color: '#fff3dc', roughness: 1, side: DoubleSide, emissive: '#b98f5a', emissiveIntensity: 0.12 });
  const rod = (from: Vector3, to: Vector3, r: number, m = spar, end = r) => {
    const s = part(new CylinderGeometry(end, r, from.distanceTo(to), r > 0.003 ? 10 : 4), m);
    s.position.copy(from).lerp(to, 0.5);
    s.quaternion.setFromUnitVectors(UP, to.clone().sub(from).normalize());
    g.add(s);
  };
  const v = (x: number, y: number, z = 0) => new Vector3(x, y, z);
  const badge = picture(512, 384, (c) => {
    c.fillStyle = '#fff3dc'; c.fillRect(0, 0, 512, 384);
    c.strokeStyle = 'rgba(120,85,45,.25)'; c.lineWidth = 2;
    for (let x = 64; x < 512; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 384); c.stroke(); }
    c.fillStyle = '#ff7a1c'; c.beginPath(); c.arc(256, 196, 112, 0, 7); c.fill();
    c.strokeStyle = '#4a1a3a'; c.lineWidth = 9; c.save(); c.clip();
    c.beginPath(); c.moveTo(256, 60); c.lineTo(256, 330); c.moveTo(120, 196); c.lineTo(400, 196); c.stroke();
    for (const s of [-1, 1]) { c.beginPath(); c.arc(256 + s * 158, 196, 112, 0, 7); c.stroke(); }
    c.restore();
  });
  // Mast: where it stands, how tall it is, and its sails from the lowest up.
  const masts: [number, number, [number, number, number][]][] = [
    [0.19, 0.56, [[0.24, 0.155, 0.055], [0.2, 0.125, 0.045], [0.145, 0.085, 0.032]]],
    [0.005, 0.63, [[0.28, 0.18, 0.062], [0.23, 0.14, 0.05], [0.165, 0.095, 0.036]]],
    [-0.19, 0.5, [[0.2, 0.13, 0.045], [0.16, 0.105, 0.037], [0.115, 0.07, 0.026]]],
  ];
  masts.forEach(([x, tall, sails], m) => {
    rod(v(x, 0.03), v(x, tall), 0.0085, spar, 0.0035);
    let y = 0.145;
    sails.forEach(([w, h, belly], i) => {
      const main = m === 1 && i === 0;
      const s = part(sail(w, h, belly), main ? new MeshStandardMaterial({ map: badge, roughness: 1, side: DoubleSide, emissive: '#b98f5a', emissiveIntensity: 0.12 }) : cloth, x + 0.013, y + h / 2);
      g.add(s);
      rod(v(x + 0.013, y + h + 0.002, -w * 0.53), v(x + 0.013, y + h + 0.002, w * 0.53), 0.0042);
      y += h + 0.012;
    });
    g.add(part(new SphereGeometry(0.0065, 10, 8), matte('#ffc61a', 0.5), x, tall));
    // Shrouds down to the rail, and a stay forward.
    for (const s of [-1, 1]) for (const d of [-0.035, 0, 0.035]) {
      const t = (x + d * 1.4) / SHIP_LONG + 0.5;
      rod(v(x, tall * 0.82), v(x + d * 1.4 - 0.012, rail(t), s * half(t) * 0.98), 0.0011, rope);
    }
    const flag = part(new PlaneGeometry(0.085, 0.034, 8, 2), new MeshStandardMaterial({ color: '#ff2f8b', roughness: 1, side: DoubleSide }), x + 0.044, tall - 0.012);
    const p = flag.geometry.attributes.position as BufferAttribute;
    for (let i = 0; i < p.count; i++) { const u = p.getX(i) / 0.085 + 0.5; p.setZ(i, 0.009 * Math.sin(u * 7) * u); p.setY(i, p.getY(i) * (1 - u * 0.75)); }
    flag.geometry.computeVertexNormals();
    g.add(flag);
  });
  // Bowsprit, and two jibs. Each hangs on a stay of its own, well clear of the square sails, and is drawn over to one side.
  const bow = v(along(1) + 0.03, rail(1) - 0.01), tip = v(0.515, 0.268);
  rod(bow.clone().add(v(-0.05, -0.02)), tip, 0.0075, spar, 0.0032);
  rod(tip, v(along(1) + 0.012, 0.055), 0.0012, rope);
  rod(v(0.19, 0.55), v(0.005, 0.45), 0.0012, rope);
  rod(v(0.005, 0.62), v(-0.19, 0.4), 0.0012, rope);
  for (const [from, to, low, high, corner] of [[tip, v(0.19, 0.545), 0.05, 0.72, v(0.345, 0.246, 0.056)], [v(0.448, 0.221), v(0.19, 0.443), 0.05, 0.68, v(0.302, 0.19, 0.040)]] as [Vector3, Vector3, number, number, Vector3][]) {
    rod(from, to, 0.0012, rope);
    const tack = from.clone().lerp(to, low), head = from.clone().lerp(to, high), N = 14, points: number[] = [], faces: number[] = [];
    const at = (i: number, j: number): Vector3 => {
      const up = i / N, back = j / N, p = tack.clone().lerp(head, up).lerp(corner.clone().lerp(head, up), back), full = 1 - up;
      p.z += 0.03 * full ** 0.8 * Math.sin(Math.PI * back ** 0.75); // the wind in it
      p.y -= 0.012 * full ** 6 * Math.sin(Math.PI * back); // a rounded foot
      return p;
    };
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
      points.push(...at(i, j).toArray());
      if (i < N && j < N) { const a = i * (N + 1) + j, b = a + N + 1; faces.push(a, a + 1, b); if (i < N - 1) faces.push(b, a + 1, b + 1); }
    }
    const jib = new BufferGeometry();
    jib.setAttribute('position', new BufferAttribute(new Float32Array(points), 3));
    jib.setIndex(faces);
    jib.computeVertexNormals();
    g.add(part(jib, cloth));
    // A rope sewn round its edge, a few seams, and the sheet that holds its corner to the rail.
    for (let k = 0; k < N; k++) { rod(at(0, k), at(0, k + 1), 0.0011, rope); rod(at(k, N), at(k + 1, N), 0.0011, rope); }
    for (const i of [4, 8]) for (let k = 0; k < N; k += 2) rod(at(i, k), at(i, k + 2), 0.0006, seam);
    rod(corner, v(0.225, rail(0.8), half(0.8) * 0.97), 0.0011, rope);
  }
  // On deck: a hatch, a wheel house and a lantern.
  g.add(part(new BoxGeometry(0.07, 0.022, 0.06), spar, 0.095, 0.062), part(new BoxGeometry(0.075, 0.05, 0.095), matte('#8a4f26', 0.8), -0.285, rail(0.1) + 0.0),
    part(new BoxGeometry(0.085, 0.007, 0.108), matte('#c23b2a', 0.8), -0.285, rail(0.1) + 0.028), part(new SphereGeometry(0.011, 12, 10), new MeshStandardMaterial({ color: '#ffe08a', emissive: '#ffb52e', emissiveIntensity: 1 }), along(0) - 0.002, rail(0) + 0.03));
  return g;
}
