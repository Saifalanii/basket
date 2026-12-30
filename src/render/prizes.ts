import {
  BoxGeometry, CanvasTexture, CircleGeometry, CylinderGeometry, ExtrudeGeometry, Group, LatheGeometry, Mesh, MeshStandardMaterial, Shape, SRGBColorSpace, TorusGeometry, Vector2, Vector3,
  type BufferGeometry, type Material,
} from 'three';
import { PRIZE_R, PRIZE_STAYS, PRIZE_Z, type Prize, type PrizeKind } from '../game/prizes.ts';

const R = PRIZE_R;
const FACE = 256;

/** A round printed face, drawn at the size of the coin or the clock. */
function face(draw: (c: CanvasRenderingContext2D) => void): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = FACE;
  const c = canvas.getContext('2d')!;
  c.translate(FACE / 2, FACE / 2);
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.lineCap = 'round';
  draw(c);
  const t = new CanvasTexture(canvas);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const print = (c: CanvasRenderingContext2D, text: string, y: number, size: number, colour: string, wide = FACE) => {
  c.font = `900 ${size}px "Sofia Sans Extra Condensed Variable", sans-serif`;
  c.fillStyle = colour;
  c.fillText(text, 0, y, wide);
};

const paint = (color: string, roughness = 0.6, metalness = 0) => new MeshStandardMaterial({ color, roughness, metalness });
/** Gold that does not turn brown in the shade. */
const glow = (color: string, roughness: number, metalness: number) => new MeshStandardMaterial({ color, roughness, metalness, emissive: '#7a4300', emissiveIntensity: 0.55 });
const part = (g: BufferGeometry, m: Material, x = 0, y = 0, z = 0) => { const p = new Mesh(g, m); p.position.set(x, y, z); p.castShadow = true; return p; };
/** A disc that faces the player. */
const disc = (r: number, thick: number) => new CylinderGeometry(r, r, thick, 48).rotateX(Math.PI / 2);

/** A minted coin: raised edge, and a basketball's seams stamped round its value. */
function coin(): Group {
  const g = new Group();
  const gold = glow('#ffbf24', 0.45, 0.25);
  const edge = [[0, -0.03], [0.8, -0.03], [0.84, -0.045], [0.98, -0.045], [1, -0.03], [1, 0.03], [0.98, 0.045], [0.84, 0.045], [0.8, 0.03], [0, 0.03]]
    .map(([r, y]) => new Vector2(r * R, y));
  const body = part(new LatheGeometry(edge, 56).rotateX(Math.PI / 2), gold);
  const stamp = face((c) => {
    c.fillStyle = '#f7c43c'; c.fillRect(-128, -128, 256, 256);
    c.strokeStyle = '#c98a12'; c.lineWidth = 9;
    c.beginPath(); c.arc(-170, 0, 105, -0.9, 0.9); c.moveTo(0, 0); c.stroke();
    c.beginPath(); c.arc(170, 0, 105, Math.PI - 0.9, Math.PI + 0.9); c.stroke();
    print(c, '100', 11, 136, '#a86a00'); print(c, '100', 6, 136, '#fff6cf');
  });
  g.add(body, part(new CircleGeometry(R * 0.8, 48), new MeshStandardMaterial({ map: stamp, roughness: 0.55, metalness: 0.1, emissive: '#5a3500', emissiveIntensity: 0.5 }), 0, 0, 0.032));
  return g;
}

/** A stopwatch, with what it brings on its face. */
function clock(): Group {
  const g = new Group();
  const shell = paint('#e8263f', 0.5), steel = paint('#e3e6ee', 0.4, 0.4);
  const dial = face((c) => {
    c.fillStyle = '#ffffff'; c.fillRect(-128, -128, 256, 256);
    c.strokeStyle = '#1b1430';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 2 * Math.PI, from = i % 3 ? 107 : 98;
      c.lineWidth = i % 3 ? 6 : 10;
      c.beginPath(); c.moveTo(Math.sin(a) * from, -Math.cos(a) * from); c.lineTo(Math.sin(a) * 117, -Math.cos(a) * 117); c.stroke();
    }
    print(c, '+3', 0, 158, '#e8263f'); print(c, 'sec', 72, 48, '#1b1430');
  });
  g.add(
    part(new TorusGeometry(R * 0.86, 0.026, 16, 56), shell), part(disc(R * 0.88, 0.05), shell, 0, 0, -0.012),
    part(new CircleGeometry(R * 0.82, 48), new MeshStandardMaterial({ map: dial, roughness: 0.75 }), 0, 0, 0.0165),
    part(new CylinderGeometry(0.022, 0.022, 0.05, 20), steel, 0, R * 0.86 + 0.045), part(new CylinderGeometry(0.036, 0.036, 0.026, 24), steel, 0, R * 0.86 + 0.076),
  );
  for (const s of [-1, 1]) {
    const knob = part(new CylinderGeometry(0.018, 0.018, 0.04, 16), steel, s * R * 0.72, R * 0.78);
    knob.rotation.z = -s * 0.78;
    g.add(knob);
  }
  return g;
}

/** A star with soft edges: the next basket counts double. */
function star(): Group {
  const g = new Group();
  const shape = new Shape();
  const at = (i: number) => { const r = (i % 2 ? 0.6 : 1.12) * R, a = (i / 10) * 2 * Math.PI; return new Vector2(Math.sin(a) * r, Math.cos(a) * r); };
  // Every corner is cut and rounded.
  for (let i = 0; i < 10; i++) {
    const p = at(i), a = p.clone().lerp(at((i + 9) % 10), 0.24), b = p.clone().lerp(at((i + 1) % 10), 0.24);
    if (i) shape.lineTo(a.x, a.y); else shape.moveTo(a.x, a.y);
    shape.quadraticCurveTo(p.x, p.y, b.x, b.y);
  }
  shape.closePath();
  const body = new ExtrudeGeometry(shape, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.026, bevelSize: 0.022, bevelSegments: 6, curveSegments: 8 });
  body.translate(0, 0, -0.015);
  const label = face((c) => { c.clearRect(-128, -128, 256, 256); print(c, '×2', 10, 190, '#b4530a'); print(c, '×2', 0, 190, '#ffffff'); });
  g.add(part(body, glow('#ffc21a', 0.5, 0)));
  const sign = part(new CircleGeometry(R * 0.62, 40), new MeshStandardMaterial({ map: label, transparent: true, roughness: 0.7 }), 0, -0.006, 0.043);
  sign.castShadow = false;
  g.add(sign);
  return g;
}

/** A present in wrapping paper, with a ribbon and a bow. */
function gift(): Group {
  const g = new Group();
  const paper = paint('#14b8a6', 0.7), lid = paint('#19cdb9', 0.7), ribbon = paint('#fff3d6', 0.65);
  const s = R * 1.5;
  g.add(
    part(new BoxGeometry(s, s * 0.76, s), paper, 0, -s * 0.12), part(new BoxGeometry(s * 1.1, s * 0.24, s * 1.1), lid, 0, s * 0.32),
    part(new BoxGeometry(s * 0.2, s * 0.77, s * 1.015), ribbon, 0, -s * 0.12), part(new BoxGeometry(s * 0.2, s * 0.25, s * 1.115), ribbon, 0, s * 0.32),
    part(new BoxGeometry(s * 1.015, s * 0.77, s * 0.2), ribbon, 0, -s * 0.12), part(new BoxGeometry(s * 1.115, s * 0.25, s * 0.2), ribbon, 0, s * 0.32),
  );
  for (const side of [-1, 1]) {
    const loop = part(new TorusGeometry(s * 0.16, s * 0.055, 12, 28), ribbon, side * s * 0.17, s * 0.55);
    loop.scale.set(1.15, 0.8, 1.6);
    loop.rotation.z = side * 0.45;
    g.add(loop);
  }
  g.children.forEach((c) => { c.receiveShadow = true; });
  const turned = new Group();
  g.rotation.set(0.32, 0.6, 0);
  turned.add(g);
  return turned;
}

const MAKE: Record<PrizeKind, () => Group> = { coin, clock, star, gift };
const KINDS = Object.keys(MAKE) as PrizeKind[];

interface Shown { id: number; kind: PrizeKind; body: Group; age: number; left: number; gone: number }

/** The prizes hanging in the air. They sway, so that what is written on them can be read. */
export class PrizesView {
  readonly group = new Group();
  private readonly spare: Partial<Record<PrizeKind, Group[]>> = {};
  private readonly shown: Shown[] = [];

  /** Make two of each ahead of play, so that none has to be made in the middle of a shot. */
  prepare(): void {
    for (const k of KINDS) this.spare[k] ??= [this.make(k), this.make(k)];
  }

  private make(kind: PrizeKind): Group {
    const g = MAKE[kind]();
    g.visible = false;
    this.group.add(g);
    return g;
  }

  /** Where a prize that was hit used to be, for the confetti. */
  at(p: Prize, out: Vector3): Vector3 { return out.set(p.x, p.y, PRIZE_Z); }

  update(prizes: readonly Prize[], dt: number): void {
    for (const p of prizes) {
      if (this.shown.some((s) => s.id === p.id)) continue;
      const body = (this.spare[p.kind] ??= []).pop() ?? this.make(p.kind);
      body.visible = true;
      this.shown.push({ id: p.id, kind: p.kind, body, age: 0, left: PRIZE_STAYS, gone: 0 });
    }
    for (let i = this.shown.length - 1; i >= 0; i--) {
      const s = this.shown[i];
      const p = prizes.find((x) => x.id === s.id);
      s.age += dt;
      if (p) {
        s.left = p.left;
        s.body.position.set(p.x, p.y + Math.sin(s.age * 2.3) * 0.022, PRIZE_Z);
      } else if ((s.gone += dt) > 0.16) {
        s.body.visible = false;
        this.spare[s.kind]!.push(s.body);
        this.shown.splice(i, 1);
        continue;
      }
      // It springs into place, trembles before it goes, and shrinks away.
      const grow = 1 - Math.exp(-s.age * 9) * Math.cos(s.age * 15);
      const size = p ? grow : Math.max(0.01, (1 + s.gone * 2) * (1 - s.gone / 0.16));
      const hurry = p && s.left < 2 ? 1 - s.left / 2 : 0;
      s.body.scale.setScalar(size * (1 + hurry * 0.09 * Math.sin(s.age * 26)));
      s.body.rotation.set(0.08 * Math.sin(s.age * 1.7), 0.42 * Math.sin(s.age * 1.9), hurry * 0.12 * Math.sin(s.age * 31));
    }
  }
}
