import { CanvasTexture, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, Shape, SRGBColorSpace } from 'three';
import { CASE, ROOM, sideAt } from '../physics/dimensions.ts';

/** How much ground there is to see in front of the case. */
export const TABLE = 0.22;
/** How much further away the case is seen from, with water under the court and without. */
export const AWAY_DEEP = 0.19, AWAY_FLAT = 0.11;
const CORNER = 0.27;

/** The foot of the case: rounded at the front, straight at the back panel, and a little larger than the glass. */
function plinth(out: number, high: number, bevel: number): ExtrudeGeometry {
  const s = new Shape(), f = 0.99 + out, b = sideAt(-ROOM.depth) - 0.01 + out, d = ROOM.depth + out, r = CORNER;
  s.moveTo(-b, d);
  s.lineTo(-f, r);
  s.quadraticCurveTo(-f, -out, -f + r + out, -out);
  s.lineTo(f - r - out, -out);
  s.quadraticCurveTo(f, -out, f, r);
  s.lineTo(b, d);
  s.closePath();
  return new ExtrudeGeometry(s, { depth: high, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 16 }).rotateX(-Math.PI / 2);
}

/** What shows that the court is in a glass case: the foot it stands in, and the ground of a plain room under it. */
export class TankView {
  readonly group = new Group();
  private readonly lower = new Group();
  /** Gone where the case stands in a place of its own. */
  readonly table: Mesh;
  private readonly ground = new MeshBasicMaterial({ toneMapped: false });

  constructor() {
    this.group.add(this.lower);
    const foot = new Mesh(plinth(0.05, 0.1, 0.025), new MeshStandardMaterial({ color: '#241a38', roughness: 0.42, envMapIntensity: 1.6 }));
    foot.position.y = 0.01;
    foot.castShadow = foot.receiveShadow = true;
    this.table = new Mesh(new PlaneGeometry(14, 7.5).rotateX(-Math.PI / 2), this.ground);
    this.table.position.z = -2.2;
    // The case takes the light from the ground round its foot.
    const c = document.createElement('canvas'), n = 256;
    c.width = c.height = n;
    const x = c.getContext('2d')!;
    // Worked out point by point: Safari knows no blur on a canvas, and would leave a hard edge.
    const soft = x.createImageData(n, n), edge = (d: number) => { const t = Math.max(0, Math.min(1, (d - 16) / 56)); return t * t * (3 - 2 * t); };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) soft.data.set([26, 14, 12, 191 * edge(Math.min(i, n - 1 - i)) * edge(Math.min(j, n - 1 - j))], (j * n + i) * 4);
    x.putImageData(soft, 0, 0);
    const dark = new CanvasTexture(c);
    const shade = new Mesh(new PlaneGeometry(3.32, 3.6).rotateX(-Math.PI / 2), new MeshBasicMaterial({ map: dark, transparent: true, depthWrite: false }));
    shade.position.set(0.05, 0.004, -ROOM.depth / 2 + 0.06);
    this.lower.add(foot, this.table, shade);
    this.group.visible = false;
  }

  /** The ground runs into the wall behind without an edge, as in a photographer's studio, and is a little darker close by. */
  setColours(near: string, far: string): void {
    const c = document.createElement('canvas');
    c.width = 4; c.height = 128;
    const x = c.getContext('2d')!, f = x.createLinearGradient(0, 0, 0, 128);
    f.addColorStop(0.35, far); f.addColorStop(1, near);
    x.fillStyle = f; x.fillRect(0, 0, 4, 128);
    const map = new CanvasTexture(c);
    map.colorSpace = SRGBColorSpace;
    this.ground.map?.dispose();
    this.ground.map = map;
    this.ground.needsUpdate = true;
  }

  update(): void { this.lower.position.y = ROOM.floor - CASE.foot; }
}
