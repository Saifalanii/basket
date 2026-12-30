import {
  BoxGeometry, CanvasTexture, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial, PlaneGeometry, RepeatWrapping, Shape, SRGBColorSpace,
} from 'three';
import { CASE, ROOM, sideAt } from '../physics/dimensions.ts';

/** How much table there is to see in front of the case. */
export const TABLE = 0.22;
/** How much further away the case is seen from. */
export const AWAY = 1.19;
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

/** What shows that the court is in a glass case: the foot it stands in, and a wooden table under it. */
export class TankView {
  readonly group = new Group();
  private readonly lower = new Group();
  /** Gone where the case stands in a real place: there it stands on the ground of the photograph. */
  readonly table = new Group();
  private readonly wood = new MeshLambertMaterial({ color: '#8a5a3a' });

  constructor() {
    this.group.add(this.lower);
    const foot = new Mesh(plinth(0.05, 0.1, 0.025), new MeshStandardMaterial({ color: '#241a38', roughness: 0.42, envMapIntensity: 1.6 }));
    foot.position.y = 0.01;
    foot.castShadow = foot.receiveShadow = true;
    const table = new Mesh(new PlaneGeometry(9, 7).rotateX(-Math.PI / 2), this.wood);
    table.position.z = -0.9;
    table.receiveShadow = true;
    const lip = new Mesh(new BoxGeometry(9, 0.12, 0.05), this.wood);
    lip.position.set(0, -0.06, -4.4);
    // The case takes the light from the table round its foot.
    const c = document.createElement('canvas'), n = 256;
    c.width = c.height = n;
    const x = c.getContext('2d')!;
    x.filter = 'blur(14px)';
    x.fillStyle = 'rgba(26,14,12,.75)';
    x.fillRect(44, 44, n - 88, n - 88);
    const dark = new CanvasTexture(c);
    const shade = new Mesh(new PlaneGeometry(3.32, 3.6).rotateX(-Math.PI / 2), new MeshBasicMaterial({ map: dark, transparent: true, depthWrite: false }));
    shade.position.set(0.05, 0.004, -ROOM.depth / 2 + 0.06);
    this.table.add(table, lip);
    this.lower.add(foot, this.table, shade);
    this.group.visible = false;
  }

  /** The wood is a photograph. */
  load(): void {
    if (this.wood.map) return;
    const image = new Image();
    image.onload = () => {
      const t = new CanvasTexture(image);
      t.colorSpace = SRGBColorSpace;
      t.wrapS = t.wrapT = RepeatWrapping;
      t.anisotropy = 8;
      t.repeat.set(2.2, 1.9);
      t.offset.set(0.4, 0);
      this.wood.map = t;
      this.wood.color.setRGB(1.9, 1.45, 1.15);
      this.wood.needsUpdate = true;
    };
    image.src = './floors/planks.jpg';
  }

  update(): void { this.lower.position.y = ROOM.floor - CASE.deep; }
}
