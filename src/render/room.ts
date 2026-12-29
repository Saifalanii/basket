import {
  BackSide, BufferGeometry, CanvasTexture, CircleGeometry, Color, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial,
  MeshLambertMaterial, PlaneGeometry, RingGeometry, SRGBColorSpace, Vector3,
} from 'three';
import { BALL_R, RIM, RIM_R, ROOM, sideAt } from '../physics/dimensions.ts';

function paint(w: number, h: number, draw: (x: CanvasRenderingContext2D) => void): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d')!);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const LOW = -2.6;
/** Height of the floor's surface above its lowest point. */
const bowl = (x: number, z: number) => ROOM.bowl - Math.sqrt(Math.max(0.01, ROOM.bowl ** 2 - x * x - (z - ROOM.bowlZ) ** 2));

/**
 * The room behind the screen: purple walls that curve into each other, and an orange
 * court. The same surfaces the physics uses, so the ball always touches what you see.
 */
export class RoomView {
  readonly group = new Group();
  private readonly floor = new Group();
  /** Sits on the court straight under the ball. */
  private readonly marker = new Group();
  private readonly ring: Mesh<RingGeometry, MeshBasicMaterial>;
  private readonly spot: Mesh<CircleGeometry, MeshBasicMaterial>;

  constructor() {
    this.group.add(this.walls(), this.floor);
    this.floor.add(this.court());
    this.ring = new Mesh(new RingGeometry(BALL_R * 0.98, BALL_R * 1.2, 48), new MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false }));
    this.spot = new Mesh(new CircleGeometry(BALL_R * 0.98, 40), new MeshBasicMaterial({ color: '#7a2200', transparent: true, depthWrite: false }));
    this.marker.add(this.ring, this.spot);
    this.floor.add(this.marker);
  }

  private walls(): Mesh {
    const c = ROOM.corner;
    const arc = 14;
    const v: number[] = [];
    const uv: number[] = [];
    const nor: number[] = [];
    const ix: number[] = [];
    // One rounded rectangle, pulled back from the screen and closing in at the end.
    // `round` is 1 for the soft corners and 0 for the square ones at the glass, which
    // the phone's own rounded screen covers. `turn` is how far the wall has curved back.
    const loop = (z: number, round: number, turn = 0) => {
      const r = c * Math.cos(turn);
      for (const [sx, sy, q] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) {
        for (let i = 0; i <= arc; i++) {
          const a = ((q + i / arc) * Math.PI) / 2;
          const square = 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
          const out = r * (round + (1 - round) * square);
          const x = sx * (sideAt(z) - c) + Math.cos(a) * out;
          const y = (sy > 0 ? ROOM.top - c : LOW + c) + Math.sin(a) * out;
          v.push(x, y, z);
          nor.push(Math.cos(a) * Math.cos(turn), Math.sin(a) * Math.cos(turn), -Math.sin(turn));
          uv.push((x / sideAt(z) + 1) / 2, (y - LOW) / (ROOM.top - LOW));
        }
      }
    };
    loop(0.06, 0);
    loop(0, 0);
    for (let i = 1; i <= 5; i++) loop(-0.12 * i, i / 5);
    for (let i = 0; i <= arc; i++) {
      const a = ((i / arc) * Math.PI) / 2;
      loop(-(ROOM.depth - c) - c * Math.sin(a), 1, a);
    }
    const n = 4 * (arc + 1);
    const loops = v.length / 3 / n;
    for (let j = 0; j < loops - 1; j++) {
      for (let i = 0; i < n; i++) {
        const a = j * n + i, b = j * n + ((i + 1) % n);
        ix.push(a, a + n, b, b, a + n, b + n);
      }
    }
    const last = (loops - 1) * n;
    for (let i = 1; i < n - 1; i++) ix.push(last, last + i + 1, last + i);
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(v, 3));
    g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
    g.setAttribute('normal', new Float32BufferAttribute(nor, 3));
    g.setIndex(ix);
    const map = paint(512, 1222, (x) => {
      const fill = x.createLinearGradient(0, 0, 0, 1222);
      fill.addColorStop(0, '#6418de'); fill.addColorStop(0.5, '#9440ff'); fill.addColorStop(1, '#c552ff');
      x.fillStyle = fill;
      x.fillRect(0, 0, 512, 1222);
      for (const [r, a] of [[190, 0.09], [130, 0.08]]) {
        x.fillStyle = `rgba(255,255,255,${a})`;
        x.beginPath(); x.arc(256, 440, r, 0, 7); x.fill();
      }
    });
    const m = new Mesh(g, new MeshLambertMaterial({ map, side: BackSide }));
    m.receiveShadow = true;
    return m;
  }

  private court(): Mesh {
    const w = 2.7, d = ROOM.depth + 0.25;
    const g = new PlaneGeometry(w, d, 48, 48).rotateX(-Math.PI / 2).translate(0, 0, -ROOM.depth / 2 + 0.02);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, bowl(p.getX(i), p.getZ(i)));
    g.computeVertexNormals();
    const map = paint(1024, 1024, (x) => {
      const X = (wx: number) => (wx / w + 0.5) * 1024;
      const Z = (wz: number) => ((wz + ROOM.depth / 2 - 0.02) / d + 0.5) * 1024;
      const oval = (cx: number, cz: number, r: number) => {
        x.beginPath(); x.ellipse(X(cx), Z(cz), (r / w) * 1024, (r / d) * 1024, 0, 0, 7);
      };
      x.fillStyle = '#ff8a22'; x.fillRect(0, 0, 1024, 1024);
      // The painted circle lies straight under the hoop, to compare with the ball's own ring.
      x.fillStyle = '#ff6a1a'; oval(RIM.x, RIM.z, RIM_R + 0.14); x.fill();
      x.strokeStyle = '#ffd9a0'; x.lineWidth = 17; oval(RIM.x, RIM.z, RIM_R + 0.14); x.stroke();
    });
    const m = new Mesh(g, new MeshLambertMaterial({ map }));
    m.receiveShadow = true;
    return m;
  }

  update(ball: Vector3, lined: number): void {
    this.floor.position.y = ROOM.floor;
    const { x, z } = ball;
    const y = bowl(x, z);
    this.marker.position.set(x, y, z);
    N.set(-x, ROOM.bowl - y, ROOM.bowlZ - z).normalize();
    this.marker.quaternion.setFromUnitVectors(Z, N);
    this.marker.position.addScaledVector(N, 0.012);
    const high = Math.max(0, Math.min(1, (ball.y - ROOM.floor - y - BALL_R) / 1.2));
    this.ring.material.opacity = 0.25 + 0.7 * high;
    this.ring.material.color.set('#ffffff').lerp(LIT, lined);
    this.spot.material.opacity = 0.5 - 0.32 * high;
  }
}
const N = new Vector3();
const Z = new Vector3(0, 0, 1);
const LIT = new Color('#ffe600');
