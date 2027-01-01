import { Backboard } from './backboard.ts';
import { cord, knot, threads } from './cords.ts';
import { gloss } from './doughnut.ts';
import { fibres, RIMS } from './rims.ts';
import { lit } from './bounce.ts';
import {
  AdditiveBlending, BoxGeometry, BufferGeometry, CanvasTexture, Color, DynamicDrawUsage, ExtrudeGeometry, Group, InstancedMesh, type Material, Matrix4, Mesh,
  type Object3D, Euler, MeshBasicMaterial, MeshStandardMaterial, Path, Quaternion, RepeatWrapping, Shape, ShapeGeometry, SphereGeometry, SRGBColorSpace, type Texture, TorusGeometry, ShaderMaterial, Vector2, Vector3,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { HoopDesign } from '../game/progress.ts';
import { BOARD, BOARD_OUTLINE, GRAVITY, NECK, NET_COLS, NET_ROWS, RIM, RIM_R, RIM_TUBE, ROOM } from '../physics/dimensions.ts';
import { ART, boardArt, hoopArt, netColour, seeded } from './skins.ts';
import type { Board, NetDesign } from './themes.ts';
import { neonCast, neonRing } from './neon.ts';
import { icicle, iciclePaint, pass, silk, type Weave, weavePaint } from './weaves.ts';
import type { Net } from '../physics/net.ts';

const CORD_R = 0.0155;

/** The face of a sheet of plywood: long, wavering grain with a few darker streaks and knots. */
function plywood(): CanvasTexture {
  const w = 512, h = 512;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d')!;
  let seed = 23;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  x.fillStyle = '#d9ab70';
  x.fillRect(0, 0, w, h);
  const knots = [[130, 150], [390, 330], [250, 440]];
  for (let i = 0; i < 230; i++) {
    const y0 = rnd() * h, phase = rnd() * 6, dark = rnd();
    x.strokeStyle = dark < 0.2 ? `rgba(120,70,28,${0.18 + rnd() * 0.2})` : dark < 0.6 ? `rgba(168,112,58,${0.2 + rnd() * 0.2})` : `rgba(246,214,160,${0.15 + rnd() * 0.25})`;
    x.lineWidth = 0.6 + rnd() * 2.6;
    x.beginPath();
    for (let px = 0; px <= w; px += 8) {
      let y = y0 + 7 * Math.sin(px / 95 + y0 / 60) + 1.5 * Math.sin(px / 23 + phase);
      for (const [kx, ky] of knots) { const d = y - ky; y += Math.sign(d || 1) * 15 * Math.exp(-(((px - kx) / 38) ** 2) - (d / 26) ** 2); }
      x.lineTo(px, y);
    }
    x.stroke();
  }
  for (const [kx, ky] of knots) {
    for (let r = 11; r > 0; r -= 2.5) { x.fillStyle = r > 8 ? '#a8713d' : r > 4 ? '#8a5529' : '#5f3717'; x.beginPath(); x.ellipse(kx, ky, r * 1.3, r, 0.2, 0, 7); x.fill(); }
  }
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(1 / 1.6, 1 / 1.6); // the board's own coordinates are lengths, not shares
  t.offset.set(0.5, 0.2);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
/** The steel links between two knots, one unit long: each a quarter turn from the last. */
function chain(): BufferGeometry {
  const LINKS = 4, long = 0.11; // about what one cord measures
  return mergeGeometries(Array.from({ length: LINKS }, (_, i) => {
    const g = new TorusGeometry(0.0115, 0.0046, 7, 14).scale(1, 1.62, 1).rotateY(i % 2 ? Math.PI / 2 : 0);
    return g.scale(1, 1 / long, 1).translate(0, (i + 0.5) / LINKS - 0.5, 0);
  }));
}
/** Strands seen round the rope, and full turns of the twist along one link of the net. */

function roundedRect<T extends Path>(path: T, w: number, h: number, r: number): T {
  path.moveTo(-w + r, -h);
  path.lineTo(w - r, -h).quadraticCurveTo(w, -h, w, -h + r);
  path.lineTo(w, h - r).quadraticCurveTo(w, h, w - r, h);
  path.lineTo(-w + r, h).quadraticCurveTo(-w, h, -w, h - r);
  path.lineTo(-w, -h + r).quadraticCurveTo(-w, -h, -w + r, -h);
  return path;
}

/** It hangs on for a moment (s) after the glass has gone, and hops for this long where it lands. */
const HOLD = 0.16, HOP = 0.24;

export class HoopView {
  readonly group = new Group();
  private readonly paint = new MeshStandardMaterial({ roughness: 0.9 });
  /** The ring may be wound with something, while what holds it stays plain. */
  private readonly ringPaint = new MeshStandardMaterial({ roughness: 0.9 });
  private readonly boardPaint = new MeshStandardMaterial({ roughness: 0.95 });
  private readonly framePaint = new MeshStandardMaterial({ roughness: 0.95 });
  private readonly modelled = new Backboard(this.boardPaint, this.paint);
  private readonly blockPaint = new MeshStandardMaterial({ color: '#5a17c4', roughness: 1 });
  private readonly board: Mesh<BufferGeometry, Material>;
  private readonly block: Mesh;
  /** The metal edge that holds a glass board. */
  private readonly edge: Mesh<BufferGeometry, Material>;
  private readonly grain = plywood();
  private readonly ring = new Mesh<BufferGeometry, MeshStandardMaterial>(undefined, this.ringPaint);
  /** The light a neon tube gives off. */
  private readonly halo = new Mesh<TorusGeometry, ShaderMaterial>(undefined, new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uC: { value: new Color() } },
    vertexShader: 'varying vec3 vN, vV; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -p.xyz; gl_Position = projectionMatrix * p; }',
    fragmentShader: 'varying vec3 vN, vV; uniform vec3 uC; void main() { float a = pow(max(0.0, dot(normalize(vN), normalize(vV))), 2.4) * 0.75; gl_FragColor = vec4(uC * a, a); }',
  }));
  private glowing = 0;
  private neon: HoopDesign | null = null;
  /** A hoop of clear acrylic with a tube of light in it, and what that throws onto the board. */
  private readonly glassSkin = neonRing(RIM_R, RIM_TUBE);
  private readonly cast: Mesh<ShapeGeometry, ShaderMaterial>;
  private readonly tube = { value: 0 };
  private readonly ice = { value: 0 };
  private readonly cords: InstancedMesh<BufferGeometry, MeshStandardMaterial>;
  private readonly knots: InstancedMesh<BufferGeometry, MeshStandardMaterial>;
  private readonly net: Net;
  private readonly pivot = new Group();

  /** 0–1 warmth of the rim after a score or hit. */
  private glow = 0;
  private readonly base = new Color();
  private readonly ringBase = new Color();

  constructor(net: Net) {
    this.net = net;
    const face = BOARD.z + BOARD.halfDepth;
    const slab = (shape: Shape, depth: number, bevel: number) => new ExtrudeGeometry(shape, {
      depth: depth - bevel * 2, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 6, curveSegments: 16,
    }).translate(0, 0, bevel);

    const bevel = 0.024;
    const middle = 0.45;
    const inset = 1 - bevel / 0.6;
    const outline = new Shape(BOARD_OUTLINE.map(([x, y]) => new Vector2(x * inset, middle + (y - middle) * inset)));
    this.cast = new Mesh(new ShapeGeometry(outline), neonCast(new Vector2(0, RIM.y), RIM_R));
    this.cast.position.z = face + 0.006; this.cast.visible = false; this.cast.renderOrder = 1;
    this.group.add(this.cast);
    const board = new Mesh<BufferGeometry, Material>(slab(outline, BOARD.halfDepth * 2, bevel), this.boardPaint);
    this.board = board;
    // Its edges show what is painted next to them.
    const at = board.geometry.attributes;
    for (let i = 0; i < at.uv.count; i++) at.uv.setXY(i, at.position.getX(i), at.position.getY(i));
    board.position.set(BOARD.x, 0, BOARD.z - BOARD.halfDepth);

    const band = new Shape(outline.getPoints());
    band.holes.push(new Path(BOARD_OUTLINE.map(([x, y]) => new Vector2(x * 0.925, middle + (y - middle) * 0.925))));
    this.edge = new Mesh<BufferGeometry, Material>(slab(band, BOARD.halfDepth * 2 + 0.012, 0.012), new MeshStandardMaterial({ color: '#f4f4f6', roughness: 0.5 }));
    this.edge.position.copy(board.position);

    // A thin square-cornered frame, half the board's width, standing just behind the rim.
    const frame = roundedRect(new Shape(), 0.37, 0.3, 0.02);
    frame.holes.push(roundedRect(new Path(), 0.333, 0.263, 0.006));
    const target = new Mesh(slab(frame, 0.01, 0.003), this.framePaint);
    target.position.set(BOARD.x, RIM.y + 0.3, face);

    const plate = new Mesh(slab(roundedRect(new Shape(), 0.13, 0.12, 0.03), 0.03, 0.008), this.paint);
    plate.position.set(BOARD.x, RIM.y - 0.07, face);

    // Narrower at the back, so that no side of it is ever seen edge-on: that would draw a hairline through the board.
    const wood = new BoxGeometry(0.3, 0.3, 0.2), corner = wood.attributes.position;
    for (let i = 0; i < corner.count; i++) if (corner.getZ(i) < 0) corner.setXY(i, corner.getX(i) * 0.7, corner.getY(i) * 0.7);
    wood.computeVertexNormals();
    const block = new Mesh(wood, this.blockPaint);
    this.block = block;
    block.position.set(BOARD.x, middle, BOARD.z - BOARD.halfDepth - 0.09);

    // Rim, neck and net flex together.
    const rim = this.ring;
    rim.rotation.x = Math.PI / 2;
    const neck = new Mesh(slab(roundedRect(new Shape(), NECK.half.x - 0.01, NECK.half.y - 0.01, 0.028), NECK.half.z * 2 + 0.04, 0.01), this.paint);
    neck.position.set(NECK.center.x, NECK.center.y, NECK.center.z - NECK.half.z);
    const hinge = new Vector3(0, RIM.y, face);
    this.pivot.position.copy(hinge);
    neck.position.sub(hinge);
    this.halo.visible = false;
    this.halo.renderOrder = 3;
    rim.add(this.halo);
    this.pivot.add(rim, neck);
    this.fit();
    // A tube of gas is nearly white where one looks straight into it, and coloured towards its edges.
    this.ringPaint.onBeforeCompile = (shader) => {
      shader.uniforms.uTube = this.tube; shader.uniforms.uIce = this.ice;
      shader.fragmentShader = `uniform float uTube, uIce;\n${shader.fragmentShader}`.replace('#include <emissivemap_fragment>',
        `if (uTube > 0.0) totalEmissiveRadiance = mix(totalEmissiveRadiance, vec3(1.0), pow(clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 5.0) * uTube);
        // Ice: clear where one looks into it, white at its edges and where there is snow on it.
        if (uIce > 0.0) {
          float into = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), snow = smoothstep(0.55, 0.9, diffuseColor.r), edge = pow(1.0 - into, 2.2);
          diffuseColor.rgb = mix(diffuseColor.rgb * (0.45 + 0.55 * edge), diffuseColor.rgb, snow);
          totalEmissiveRadiance += vec3(0.55, 0.85, 1.0) * edge * 0.45 * (1.0 - snow);
          diffuseColor.a = mix(0.80, 1.0, max(snow, smoothstep(0.0, 0.8, edge)));
        }`);
    };

    const cotton = this.cotton = new MeshStandardMaterial({ ...threads(false), bumpScale: 1.2, roughness: 1, vertexColors: true });
    const linkCount = net.links.length / 2;
    this.cords = new InstancedMesh<BufferGeometry, MeshStandardMaterial>((this.cord = cord(CORD_R * 1.1, 0, 0.66)), cotton, linkCount);
    this.knots = new InstancedMesh<BufferGeometry, MeshStandardMaterial>((this.tie = knot(CORD_R * 1.08, 0.66)), cotton, net.pos.length / 3);
    for (const m of [this.cords, this.knots]) {
      m.instanceMatrix.setUsage(DynamicDrawUsage);
      m.frustumCulled = false;
      m.position.copy(hinge).negate();
      this.pivot.add(m);
    }

    lit(this.boardPaint, 'board'); lit(this.framePaint, 'board'); lit(this.paint, 'thing'); lit(this.ringPaint, 'thing'); lit(cotton, 'thing');
    this.group.add(block, board, this.edge, target, plate, this.pivot);
    this.group.traverse((o) => { if (o instanceof Mesh) o.castShadow = o.receiveShadow = true; });
    this.halo.castShadow = this.halo.receiveShadow = false;
    this.cast.castShadow = this.cast.receiveShadow = false;
    this.setNet({ id: '', name: '', needs: null, colours: ['#ffffff'] });
    target.castShadow = false;
    // The modelled board, when it is here, instead of the plain slab.
    if (typeof document !== 'undefined') void this.modelled.load().then((parts) => {
      this.group.remove(target, plate);
      // The plain one still throws the shadow, which would be ragged from anything finer.
      board.material = this.edge.material = new MeshBasicMaterial({ colorWrite: false, depthWrite: false });
      this.group.add(...parts);
      if (this.worn) this.modelled.wear(this.worn);
    });
  }

  /** Something that hangs on the ring, and moves and bends with it. */
  hang(thing: Object3D): void { thing.position.set(0, RIM.y, RIM.z).sub(this.pivot.position); this.pivot.add(thing); }

  /** Draw the ring at its present size. */
  fit(): void {
    this.ring.geometry.dispose();
    this.ring.geometry = RIMS[this.hooped?.art ?? '']?.make(RIM_R) ?? new TorusGeometry(RIM_R, RIM_TUBE * (this.neon ? NEON_FAT : 1), this.neon ? 40 : 22, this.neon ? 128 : 72);
    this.ring.position.set(0, RIM.y, RIM.z).sub(this.pivot.position);
    this.halo.geometry.dispose();
    this.halo.geometry = new TorusGeometry(RIM_R, RIM_TUBE * (this.neon ? 3.4 : 2.5), 18, 72);
    (this.glassSkin.uniforms.uSize.value as Vector2).set(RIM_R, RIM_TUBE * NEON_FAT); this.cast.material.uniforms.uR.value = RIM_R;
  }

  private worn: Board | null = null;
  setBoard(b: Board): void {
    if (b === this.worn) return;
    this.worn = b;
    const { boardPaint: p } = this;
    if (p.map && p.map !== this.grain) p.map.dispose();
    const glass = b.finish === 'glass', wood = b.finish === 'wood';
    p.color.set(wood || b.art ? '#ffffff' : b.colour);
    p.map = wood ? this.grain : this.painted(b);
    p.roughness = glass ? 0.08 : wood ? 0.7 : 0.95;
    p.transparent = glass;
    p.opacity = !glass ? 1 : b.id === 'glass' ? 0.22 : 0.72;
    p.depthWrite = !glass;
    p.needsUpdate = true;
    this.framePaint.color.set(b.frame);
    this.modelled.wear(b);
    this.edge.visible = glass;
    this.board.castShadow = !glass;
    this.block.visible = !glass;
  }

  private painted(b: Board): CanvasTexture | null {
    const art = boardArt(b, () => { if (this.worn === b) { this.worn = null; this.setBoard(b); } });
    if (!art) return null;
    const t = new CanvasTexture(art);
    t.repeat.set(1 / ART.size, 1 / ART.size); // the board's own coordinates are lengths, not shares
    t.offset.set(0.5, ART.low / ART.size);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }

  private strung: NetDesign | null = null;
  private slim = 1;
  setNet(n: NetDesign): void {
    if (n.id === this.strung?.id) return;
    this.strung = n;
    const { net, cords, knots } = this, rows = NET_ROWS - 1, c = new Color();
    for (let l = 0; l < net.links.length / 2; l++) cords.setColorAt(l, c.set(netColour(n, Math.floor(net.links[l * 2] / NET_COLS) / rows)));
    for (let i = 0; i < net.pos.length / 3; i++) knots.setColorAt(i, c.set(netColour(n, Math.min(0.999, Math.floor(i / NET_COLS) / rows))));
    cords.instanceColor!.needsUpdate = knots.instanceColor!.needsUpdate = true;
    if (n.chain) this.steel ??= { links: chain(), balls: new SphereGeometry(CORD_R * 1.3, 14, 10), paint: new MeshStandardMaterial({ metalness: 0.75, roughness: 0.34, envMapIntensity: 3.2 }) };
    if (n.hemp) this.straw ??= { cords: cord(CORD_R * 1.12, 22, 0.45), paint: lit(new MeshStandardMaterial({ ...threads(true), color: new Color('#fff3df').multiplyScalar(1.5), bumpScale: 1.4, roughness: 1, vertexColors: true }), 'thing') };
    const w = n.weave;
    this.slim = w === 'wire' ? 0.62 : w && w !== 'web' ? 0.84 : 1; // a pattern shows better with more air between the cords
    if (w) {
      // No colour of its own, but what its pattern goes by.
      const rnd = seeded(9);
      for (let l = 0; l < cords.count; l++) cords.setColorAt(l, c.setRGB((Math.floor(net.links[l * 2] / NET_COLS) + 0.5) / NET_ROWS, rnd(), 0));
      for (let i = 0; i < knots.count; i++) knots.setColorAt(i, c.setRGB(Math.floor(i / NET_COLS) / NET_ROWS, rnd(), 1));
    }
    this.trim(w);
    cords.visible = knots.visible = w !== 'web';
    cords.geometry = n.chain ? this.steel!.links : n.hemp ? this.straw!.cords : this.cord;
    knots.geometry = n.chain ? this.steel!.balls : this.tie;
    cords.material = knots.material = w ? (this.woven[w] ??= weavePaint(w)) : n.chain ? this.steel!.paint : n.hemp ? this.straw!.paint : this.cotton;
  }
  private readonly woven: Partial<Record<Weave, MeshStandardMaterial>> = {};
  /** The threads of a spider's web, and the ice that hangs from a frozen net. */
  private webbing: InstancedMesh | null = null;
  private icicles: InstancedMesh | null = null;
  private trim(w: Weave | undefined): void {
    const more = (g: BufferGeometry, m: Material, n: number) => {
      const made = new InstancedMesh(g, m, n);
      made.instanceMatrix.setUsage(DynamicDrawUsage); made.frustumCulled = false; made.castShadow = true;
      made.position.copy(this.cords.position); this.pivot.add(made);
      return made;
    };
    if (w === 'web' && !this.webbing) {
      this.webbing = more(silk(CORD_R * 0.27), (this.woven.web ??= weavePaint('web')), WEBS.reduce((n, w) => n + w.spokes * (5 + w.rings * SAG), 0));
      for (let i = 0; i < this.webbing.count; i++) this.webbing.setColorAt(i, C.setRGB(i < WEBS[0].spokes * (5 + WEBS[0].rings * SAG) ? 1 : 0.35, (i * 0.618) % 1, 0)); // the one behind is darker
    }
    if (w === 'frost') this.icicles ??= more(icicle(), iciclePaint(), NET_COLS * 2);
    if (this.webbing) this.webbing.visible = w === 'web';
    if (this.icicles) this.icicles.visible = w === 'frost';
  }
  /** A spot on the net: `u` columns round it, `t` rows down. */
  private skin(u: number, t: number, to: Vector3): Vector3 {
    const { pos } = this.net, j = Math.min(NET_ROWS - 2, Math.max(0, Math.floor(t))), f = t - j;
    const row = (r: number, v: Vector3) => {
      const x = u - 0.5 * (r % 2), i = Math.floor(x), at = (c: number) => (r * NET_COLS + ((c % NET_COLS) + NET_COLS) % NET_COLS) * 3;
      return v.fromArray(pos, at(i)).lerp(V.fromArray(pos, at(i + 1)), x - i);
    };
    return row(j, to).lerp(row(j + 1, W), f);
  }
  private drawTrim(): void {
    const { pos } = this.net, { webbing, icicles } = this;
    if (icicles?.visible) for (let i = 0; i < icicles.count; i++) {
      // Along the hem, and short ones one row higher.
      const hem = i < NET_COLS, k = (NET_ROWS - (hem ? 1 : 2)) * NET_COLS + (i % NET_COLS);
      icicles.setMatrixAt(i, M.compose(A.fromArray(pos, k * 3), Q.setFromAxisAngle(Y, i * 2.1), S.set(0.16, (hem ? 0.095 : 0.05) * (1 + 0.45 * Math.sin(i * 4.7)), 0.13)));
      icicles.instanceMatrix.needsUpdate = true;
    }
    if (!webbing?.visible) return;
    // Two webs, in front and, with fewer rings, behind. Each has a middle, threads that run out from it to the edges, and rings that sag inwards.
    let n = 0;
    const line = (fat: number) => {
      const len = D.subVectors(B, A).length() || 1e-4;
      Q.setFromUnitVectors(Y, D.divideScalar(len));
      webbing.setMatrixAt(n++, M.compose(A.add(B).multiplyScalar(0.5), Q, S.set(fat, len + CORD_R * 0.4, fat)));
    };
    for (const { at, mid, spokes, rings } of WEBS) {
      const point = (k: number, f: number, to: Vector3) => {
        const a = ((k + 0.5 + 0.16 * Math.sin((k % spokes) * 4.1)) / spokes) * TAU, x = Math.cos(a), y = Math.sin(a);
        // Round near its middle, and out to all four corners at its edge.
        const wide = 1 + (1 / Math.max(Math.abs(x), Math.abs(y)) - 1) * f;
        return this.skin(at + x * wide * f * NET_COLS / 4, mid + y * wide * f * (y < 0 ? mid - 0.02 : NET_ROWS - 1 - mid), to);
      };
      for (let k = 0; k < spokes; k++) {
        for (let s = 0; s < 5; s++) { point(k, s / 5, A); point(k, (s + 1) / 5, B); line(1.5); }
        for (let r = 1; r <= rings; r++) for (let s = 0; s < SAG; s++) {
          const f = (r / rings) ** 1.12, sag = (q: number) => f * (1 - (r === rings ? 0.10 : 0.17) * 4 * q * (1 - q));
          // From one thread to the next, straight on the net but for the sagging.
          const between = (q: number, to: Vector3) => { const own = sag(q); point(k, own, to); point(k + 1, own, E3); return to.lerp(E3, q); };
          between(s / SAG, A); between((s + 1) / SAG, B); line(r === rings ? 1.5 : 1);
        }
      }
    }
    webbing.instanceMatrix.needsUpdate = true;
  }
  private steel: { links: BufferGeometry; balls: BufferGeometry; paint: MeshStandardMaterial } | null = null;
  private straw: { cords: BufferGeometry; paint: MeshStandardMaterial } | null = null;
  private cord!: BufferGeometry;
  private tie!: BufferGeometry;
  private cotton!: MeshStandardMaterial;

  private hooped: HoopDesign | null = null;
  private sweet: Texture | null = null;
  /** What shows in a hoop that shines, and how bright that is in this place. */
  room: Texture | null = null;
  private bright = 0.22;
  reflect(bright: number): void { this.bright = bright; this.ringPaint.envMapIntensity = bright * (RIMS[this.hooped?.art ?? '']?.shine ?? 1); }
  setDesign(d: HoopDesign): void {
    if (d === this.hooped) return;
    const own = RIMS[d.art ?? ''], shaped = !!own, was = this.hooped?.art ?? '';
    this.hooped = d;
    if (own !== RIMS[was]) this.fit();
    const ring = this.ringPaint, art = d.art && !own ? hoopArt(d.art) : null;
    ring.vertexColors = shaped;
    ring.transparent = !!own?.clear;
    this.ice.value = own?.clear ? 1 : 0;
    ring.envMap = own ? this.room : null; // else it is lit as everything else is
    this.reflect(this.bright);
    ring.roughnessMap = shaped && !own.dry ? (this.sweet ??= gloss()) : null;
    ring.map?.dispose(); ring.bumpMap?.dispose();
    ring.map = ring.bumpMap = null;
    if (art) {
      ring.map = new CanvasTexture(art);
      ring.map.wrapS = ring.map.wrapT = RepeatWrapping;
      ring.map.colorSpace = SRGBColorSpace;
      ring.map.anisotropy = 8;
    }
    if (own?.dry) {
      const picture = fibres();
      ring.map = new CanvasTexture(picture); ring.bumpMap = new CanvasTexture(picture);
      ring.map.colorSpace = SRGBColorSpace;
      for (const t of [ring.map, ring.bumpMap]) { t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 8; }
    }
    ring.bumpScale = 3;
    this.ringBase.set(art || shaped ? '#ffffff' : d.colour);
    ring.metalness = d.metal;
    ring.roughness = d.metal ? 0.42 : shaped ? 1 : 0.9;
    ring.needsUpdate = true;
    this.glowing = d.art === 'neon' ? 1 : 0;
    const glass = d.art === 'tube';
    const fatter = glass !== !!this.neon;
    this.neon = glass ? d : null;
    if (fatter) this.fit();
    this.halo.visible = this.glowing > 0 || glass;
    this.cast.visible = glass;
    this.tube.value = 0;
    (this.ring as Mesh).material = glass ? this.glassSkin : this.ringPaint;
    this.ring.renderOrder = glass ? 4 : 0;
    this.ring.castShadow = !glass;
    if (this.glowing) this.ringBase.set('#2a0418');
    this.halo.material.uniforms.uC.value.set(d.colour);

    this.base.set(d.colour);
    this.paint.color.copy(this.base);
    this.paint.metalness = d.metal;
    this.paint.roughness = d.metal ? 0.42 : 0.9;
  }

  hit(speed: number): void { this.glow = Math.max(this.glow, Math.min(1, speed / 8) * 0.35); }

  scored(perfect: boolean): void { this.glow = perfect ? 1 : 0.6; }

  /** `lined` is 0-1: the ball is straight above the hoop. `rim` is how the hoop is bent. */
  /** Torn off the wall for this many seconds: it drops onto its lower edge, hops, and falls on its back. Null puts it up again. */
  fall(t: number | null): void {
    const low = BOARD_OUTLINE[0][1], { position, rotation } = this.group;
    if (t === null) { position.y = position.z = 0; rotation.set(0, 0, 0); return; }
    const land = this.lands, high = low - ROOM.floor, since = t - land;
    const up = since < 0 ? high - (GRAVITY / 2) * Math.max(0, t - HOLD) ** 2 : since < HOP ? 0.16 * 4 * (since / HOP) * (1 - since / HOP) : 0;
    const tip = Math.max(0, Math.min(1, (since + 0.1) / 0.75)), a = -1.5 * tip ** 2.2, lean = 0.16 * Math.min(1, Math.max(0, t - HOLD) / (land - HOLD));
    // About the middle of its lower edge.
    A.set(0, low, BOARD.z).applyEuler(rotation.set(a, 0, lean));
    position.set(RIM.x - A.x, ROOM.floor + up + 0.05 - A.y, BOARD.z - A.z);
  }
  /** When it hits the court. */
  get lands(): number { return HOLD + Math.sqrt((2 * (BOARD_OUTLINE[0][1] - ROOM.floor)) / GRAVITY); }

  update(dt: number, lined: number, rim: { pitch: number; roll: number }): void {
    if (this.group.position.y === 0) this.group.position.x = RIM.x; // the net, too, is measured from there
    this.pivot.rotation.set(rim.pitch, 0, -rim.roll);
    if (this.strung?.weave) pass(dt);
    this.glow *= Math.exp(-dt * 3.4);
    this.paint.emissive.copy(this.base).multiplyScalar(this.glow * 0.7);
    this.paint.color.copy(this.base).lerp(LIT, lined);
    this.paint.emissive.lerp(LIT, lined * 0.55);
    this.ringPaint.color.copy(this.ringBase).lerp(LIT, lined);
    this.ringPaint.emissive.copy(this.paint.emissive);
    const { plate } = this.modelled;
    plate.color.copy(this.paint.color); plate.emissive.copy(this.paint.emissive); plate.metalness = this.paint.metalness; plate.roughness = this.paint.roughness;
    if (this.glowing) {
      this.tube.value = 0.75 + 0.25 * this.glow;
      this.ringPaint.emissive.copy(this.base).multiplyScalar(0.9 + 0.5 * this.glow).lerp(LIT, lined);
    }
    if (this.neon) {
      const c = C.set(this.neon.colour).convertLinearToSRGB().lerp(LIT, lined);
      for (const m of [this.glassSkin, this.cast.material]) { (m.uniforms.uC.value as Color).copy(c); m.uniforms.uHot.value = this.glow; }
      (this.halo.material.uniforms.uC.value as Color).copy(c).multiplyScalar(0.2 + 0.5 * this.glow);
      // The plate is steel. What holds the hoop is black, as the sleeve that it goes into.
      const { plate: held } = this.modelled;
      held.color.set('#c9d6e4').lerp(LIT, lined); held.emissive.copy(this.paint.emissive); held.metalness = 0.6; held.roughness = 0.35;
      this.paint.color.set('#14141c'); this.paint.emissive.setScalar(0); this.paint.metalness = 0; this.paint.roughness = 0.6;
    }
    this.drawNet();
  }

  private drawNet(): void {
    const { pos, links } = this.net;
    for (let l = 0; l < links.length / 2; l++) {
      A.fromArray(pos, links[l * 2] * 3);
      B.fromArray(pos, links[l * 2 + 1] * 3);
      D.subVectors(B, A);
      const len = D.length();
      let fat = 1;
      Q.setFromUnitVectors(Y, D.divideScalar(len || 1));
      // No two pieces are turned alike, or quite as thick. Chain is.
      if (!this.strung?.chain) { Q.multiply(P.setFromAxisAngle(Y, l * 2.4)); fat = this.slim * (1 + 0.07 * Math.sin(l * 5.3)); }
      M.compose(A.add(B).multiplyScalar(0.5), Q, S.set(fat, len, fat));
      this.cords.setMatrixAt(l, M);
    }
    for (let i = 0; i < pos.length / 3; i++) {
      A.fromArray(pos, i * 3);
      // A knot looks outwards from the middle of the hoop, a little askew.
      this.knots.setMatrixAt(i, M.compose(A, Q.setFromEuler(E.set(0, Math.atan2(A.x - RIM.x, A.z - RIM.z), 0.35 * Math.sin(i * 7.1))), S.setScalar(this.slim * (1 + 0.08 * Math.sin(i * 3.7)))));
    }
    this.cords.instanceMatrix.needsUpdate = true;
    this.knots.instanceMatrix.needsUpdate = true;
    this.drawTrim();
  }
}

const LIT = new Color('#ffe600');
/** Pieces of a web's thread from one meeting to the next. */
const SAG = 4, TAU = Math.PI * 2;
const WEBS = [{ at: 2, mid: 2.5, spokes: 14, rings: 6 }, { at: 6, mid: 2.5, spokes: 10, rings: 3 }];
const E3 = new Vector3();
const W = new Vector3(), V = new Vector3();
const C = new Color();
/** The acrylic is a little thicker than a painted ring; the ball meets both alike. */
const NEON_FAT = 1.12;
const A = new Vector3();
const B = new Vector3();
const D = new Vector3();
const S = new Vector3();
const Y = new Vector3(0, 1, 0);
const Q = new Quaternion();
const P = new Quaternion();
const E = new Euler();
const M = new Matrix4();
