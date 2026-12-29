import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  BackSide, CanvasTexture, CircleGeometry, Color, FrontSide, Group, Mesh, MeshBasicMaterial, MeshLambertMaterial, PlaneGeometry,
  RingGeometry, ShaderMaterial, Shape, ShapeGeometry, SRGBColorSpace, type Vector3,
} from 'three';
import type { Theme } from './themes.ts';
import { BALL_R, ROOM, sideAt } from '../physics/dimensions.ts';

function paint(w: number, h: number, draw: (x: CanvasRenderingContext2D) => void): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d')!);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** The case runs on below the lowest floor, out of sight. */
const LOW = -2.6;

/**
 * A case with the hoop and a half court inside. One rounded piece of glass wraps the
 * front and sides; the back panel is solid. Same size as the walls the physics uses.
 */
export class RoomView {
  readonly group = new Group();
  private readonly floor = new Group();
  /** Sits on the court straight under the ball. */
  private readonly marker = new Group();
  private readonly ring: Mesh<RingGeometry, MeshBasicMaterial>;
  private readonly spot: Mesh<CircleGeometry, MeshBasicMaterial>;

  private out!: Mesh<PlaneGeometry, MeshBasicMaterial>;
  private back!: Mesh<ShapeGeometry, MeshLambertMaterial>;
  private floorMesh!: Mesh<ShapeGeometry, MeshLambertMaterial>;
  private readonly line = { value: new Color() };

  /** Repaint everything for a theme. */
  setTheme(t: Theme): void {
    const shades = (c: readonly string[], from: number, to: number) => paint(64, 1024, (x) => {
      const f = x.createLinearGradient(0, from, 0, to);
      c.forEach((v, i) => f.addColorStop(i / (c.length - 1), v));
      x.fillStyle = f; x.fillRect(0, 0, 64, 1024);
    });
    const put = (m: MeshBasicMaterial | MeshLambertMaterial, map: CanvasTexture) => { m.map?.dispose(); m.map = map; m.needsUpdate = true; };
    put(this.out.material, shades(t.out, 300, 760));
    put(this.back.material, shades(t.wall, 0, 900));
    put(this.floorMesh.material, this.markings(t.ground, t.zone));
    this.line.value.set(t.line);
  }

  constructor() {
    this.group.add(this.walls(), this.floor);
    this.floor.add(this.court());
    this.ring = new Mesh(new RingGeometry(BALL_R * 0.98, BALL_R * 1.2, 48), new MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false }));
    this.spot = new Mesh(new CircleGeometry(BALL_R * 0.98, 40), new MeshBasicMaterial({ color: '#0c0d14', transparent: true, depthWrite: false }));
    this.marker.rotation.x = -Math.PI / 2;
    this.marker.add(this.ring, this.spot);
    this.floor.add(this.marker);
  }

  private walls(): Group {
    const g = new Group();
    const D = ROOM.depth, W = sideAt(-D), top = 2.13, low = LOW, H = top - low, mid = (top + low) / 2, R = 0.27;
    // A soft, light studio, as in the first version.
    const out = new Mesh(new PlaneGeometry(14, 14), new MeshBasicMaterial({ toneMapped: false, }));
    this.out = out;
    out.position.z = -6; g.add(out);
    // The back panel carries the hoop. Light, with rounded corners of its own.
    const sh = new Shape();
    const hw = W - 0.03, r = R;
    sh.moveTo(-hw, low); sh.lineTo(hw, low); sh.lineTo(hw, top - r); sh.quadraticCurveTo(hw, top, hw - r, top);
    sh.lineTo(-hw + r, top); sh.quadraticCurveTo(-hw, top, -hw, top - r); sh.closePath();
    const bg = new ShapeGeometry(sh, 16);
    const pos = bg.attributes.position, uv = bg.attributes.uv;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / (2 * hw) + 0.5, (pos.getY(i) - low) / H);
    const back = new Mesh(bg, new MeshLambertMaterial());
    this.back = back;
    back.position.z = -D; back.receiveShadow = true; g.add(back);

    // One rounded pane wraps the front and both sides. No frame: only its bends catch light.
    const box = new RoundedBoxGeometry(2, H + 0.5, D, 10, R);
    const q = box.attributes.position;
    for (let i = 0; i < q.count; i++) q.setX(i, q.getX(i) * (1 + (W - 1) * (0.5 - q.getZ(i) / D)) * 0.99);
    for (const side of [BackSide, FrontSide]) {
      const m = new Mesh(box, new ShaderMaterial({
        side, transparent: true, depthWrite: false,
        uniforms: { uFront: { value: side === FrontSide ? 1 : 0 }, uLine: this.line },
        vertexShader: 'varying vec3 vN, vV, vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = position; vN = normal; vV = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: `varying vec3 vN, vV, vP; uniform float uFront; uniform vec3 uLine;
          float pill(vec2 p, vec2 c, vec2 h, float r, float f) { p -= c; p.x -= p.y * 0.22; vec2 d = abs(p) - h + r; return 1.0 - smoothstep(-f, f, length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r); }
          void main() {
            vec3 n = normalize(vN), v = normalize(vV);
            float f = 1.0 - abs(dot(n, v));
            float bend = smoothstep(0.02, 0.3, abs(n.x) * abs(n.z) + abs(n.y) * abs(n.z));
            vec3 c = vec3(0.93, 1.0, 0.98); float a = 0.0;
            vec2 s = vec2(cameraPosition.x, cameraPosition.y - 1.8) * 0.35; // reflections slide as the phone tilts
            if (uFront > 0.5) {
              a = 0.02 + 0.30 * pow(f, 2.5) * bend;
              // The studio lamps, bent along the rounded corners.
              float lamp = smoothstep(0.50, 0.58, abs(n.x)) * (1.0 - smoothstep(0.66, 0.74, abs(n.x))) * step(abs(n.y), 0.02);
              float span = n.x < 0.0 ? smoothstep(0.35, 0.5, vP.y - s.y) * (1.0 - smoothstep(1.35, 1.5, vP.y - s.y)) : smoothstep(-0.9, -0.7, vP.y - s.y) * (1.0 - smoothstep(0.75, 0.95, vP.y - s.y));
              a += 0.75 * lamp * span;
              if (n.z > 0.99) a += 0.17 * pill(vP.xy - s, vec2(-0.42, 1.62), vec2(0.15, 0.27), 0.07, 0.012) + 0.10 * pill(vP.xy - s, vec2(0.45, -0.5), vec2(0.12, 0.22), 0.06, 0.012);
              float line = smoothstep(0.86, 0.985, f);
              c = mix(c, uLine, line * 0.8); a = max(a, line * 0.5);
            } else a = abs(n.x) > 0.9 ? 0.13 + 0.10 * smoothstep(-1.0, 1.0, sin(vP.y * 1.7 + vP.z * 2.0)) : 0.0;
            gl_FragColor = vec4(c, a);
          }`,
      }));
      m.position.set(0, mid - 0.25, -D / 2); m.renderOrder = side === FrontSide ? 6 : 1; g.add(m);
    }
    return g;
  }

  /** A half court to scale, marked like the real thing. */
  private markings(DARK: string, BLUE: string): CanvasTexture {
    const w = 2.7, d = ROOM.depth;
    return paint(2048, 2048, (x) => {
      const u = 0.0415; // one real foot
      const X = (wx: number) => (wx / w + 0.5) * 2048;
      const Z = (wz: number) => (wz / d + 1) * 2048;
      const base = -d + 0.1; // baseline
      const at = (ft: number) => base + ft * u;
      const oval = (cz: number, rad: number, a: number, b: number) => { x.beginPath(); x.ellipse(X(0), Z(cz), (rad / w) * 2048, (rad / d) * 2048, 0, a, b); };
      const box = (hw: number, z0: number, z1: number) => { x.beginPath(); x.rect(X(-hw), Z(z0), X(hw) - X(-hw), Z(z1) - Z(z0)); };
      x.fillStyle = DARK; x.fillRect(0, 0, 2048, 2048);
      x.strokeStyle = '#ffffff'; x.lineWidth = 15;
      // Three-point zone: straight at the corners, then the arc.
      const arc = 23.75, half = 22, rim = 5.25, turn = Math.acos(half / arc);
      const zone = () => {
        x.beginPath(); x.moveTo(X(half * u), Z(base));
        for (let i = 0; i <= 60; i++) { const a = turn + ((Math.PI - 2 * turn) * i) / 60; x.lineTo(X(Math.cos(a) * arc * u), Z(at(rim + Math.sin(a) * arc))); }
        x.lineTo(X(-half * u), Z(base)); x.closePath();
      };
      zone(); x.fillStyle = BLUE; x.fill(); x.stroke();
      const lane = 8 * u, ft = at(19), ring = 6 * u;
      box(lane, base, ft); x.fillStyle = DARK; x.fill();
      oval(ft, ring, Math.PI, 2 * Math.PI); x.fillStyle = BLUE; x.fill();
      oval(ft, ring, 0, Math.PI); x.fillStyle = DARK; x.fill();
      box(lane, base, ft); x.stroke();
      oval(ft, ring, 0, 7); x.stroke();
      oval(at(rim), 4 * u, 0, Math.PI); x.stroke();
      // Halfway line and centre circle, under the ball's resting place.
      oval(at(46), ring, 0, 7); x.fillStyle = BLUE; x.fill(); x.stroke();
      x.beginPath(); x.moveTo(X(-25 * u), Z(at(46))); x.lineTo(X(25 * u), Z(at(46))); x.stroke();
      box(24.6 * u, base, 1); x.stroke();
    });
  }

  private court(): Group {
    const group = new Group();
    const w = 2.7, d = ROOM.depth;
    // The ground follows the glass round its corners.
    const f = sideAt(-d) - 0.02, r = 0.27, sh = new Shape();
    sh.moveTo(-0.985, r); sh.quadraticCurveTo(-0.985, 0, -0.985 + r, 0); sh.lineTo(0.985 - r, 0); sh.quadraticCurveTo(0.985, 0, 0.985, r);
    sh.lineTo(f, d); sh.lineTo(-f, d); sh.closePath();
    const g = new ShapeGeometry(sh, 16).rotateX(-Math.PI / 2);
    const p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, -p.getZ(i) / d);
    const m = new Mesh(g, new MeshLambertMaterial());
    this.floorMesh = m;
    m.receiveShadow = true;
    group.add(m);
    return group;
  }

  update(ball: Vector3, lined: number): void {
    this.floor.position.y = ROOM.floor;
    this.marker.position.set(ball.x, 0.012, ball.z);
    const high = Math.max(0, Math.min(1, (ball.y - ROOM.floor - BALL_R) / 1.2));
    this.ring.material.opacity = 0.25 + 0.7 * high;
    this.ring.material.color.set('#ffffff').lerp(LIT, lined);
    this.spot.material.opacity = 0.5 - 0.32 * high;
  }
}
const LIT = new Color('#ffe600');
