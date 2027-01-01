import { Group, Mesh, MeshBasicMaterial, PlaneGeometry, ShaderMaterial, Vector4, type Texture } from 'three';
import { ROOM } from '../physics/dimensions.ts';
import { dice } from '../toys/parts.ts';
import { mirrored, picture, wider } from './pictures.ts';

/** The picture is 1040 by 2460 points, and hangs far behind the case as wide and as high as this, from this height above the sill. */
const WIDE = 5.2, HIGH = 12.3, MIDDLE = 0.828, DEEP = -6;
/** The four panes in the picture: left, right, top and bottom, in points. Water only runs on them. */
const PANES = { left: [203, 504], right: [537, 838], upper: [0, 1171], lower: [1210, 1514] } as const;
const X = (px: number): number => (px / 1040 - 0.5) * WIDE, Y = (px: number): number => (0.5 - px / 2460) * HIGH;

/** A drop that has grown too heavy: it runs, sticks, and runs on, until it is behind the frame. */
interface Runner { mesh: Mesh; at: number; from: number; to: number; speed: number; wait: number; run: number; big: number }

/** The case stands on a windowsill. It rains on the garden, and drops run down the glass. The picture was made in Blender, for the eye of the game. */
export class WindowView {
  readonly group = new Group();
  readonly loaded: Promise<void>;
  private readonly inside = new Group();
  private readonly runners: Runner[] = [];
  private readonly chance = dice(77);

  constructor() {
    const far = new MeshBasicMaterial({ toneMapped: false, depthWrite: false }), vista = new Mesh(wider(WIDE, HIGH), far);
    vista.position.set(0, MIDDLE, DEEP); vista.renderOrder = -10;
    this.inside.add(vista); this.group.add(this.inside);
    const view: { value: Texture | null } = { value: null }, drop = new PlaneGeometry(1, 1);
    for (let i = 0; i < 7; i++) {
      const [left, right] = i % 2 ? PANES.left : PANES.right, [top, bottom] = i < 5 ? PANES.upper : PANES.lower;
      const mesh = new Mesh(drop, new ShaderMaterial({
        transparent: true, depthWrite: false, uniforms: { uView: view, uPane: { value: new Vector4(X(left), X(right), Y(bottom), Y(top)) }, uSeed: { value: i } },
        vertexShader: 'varying vec2 vQ, vP; void main(){ vQ = position.xy; vec4 p = modelMatrix * vec4(position, 1.0); vP = (modelMatrix * vec4(position, 1.0)).xy; vP.y = position.y * modelMatrix[1][1]; gl_Position = projectionMatrix * viewMatrix * p; }',
        fragmentShader: /* glsl */ `
varying vec2 vQ, vP; uniform sampler2D uView; uniform vec4 uPane; uniform float uSeed, uAt;
void main() {
  // The quad is five drops wide and twenty high, with the drop low in it and its wet track above.
  vec2 p = vec2(vQ.x * 5.0, vQ.y * 20.0 + 8.0), here = vec2(vP.x, vP.y + uAt);
  if (here.y < uPane.z || here.y > uPane.w || here.x < uPane.x || here.x > uPane.y) discard;
  vec2 uv = vec2(here.x / ${WIDE.toFixed(1)} + 0.5, here.y / ${HIGH.toFixed(1)} + 0.5);
  float thin = p.y > 0.0 ? 1.0 / (1.0 + 0.55 * p.y * 0.62) : 1.0, tall = p.y > 0.0 ? 0.48 : 1.0;
  vec2 q = vec2(p.x / thin, p.y * tall); float d = length(q), edge = fwidth(d) + 0.02;
  float drop = 1.0 - smoothstep(1.0 - edge, 1.0 + edge, d);
  // A thick drop is a lens: the garden stands on its head in it.
  float bulge = d * d; vec3 lens = texture2D(uView, uv - q * vec2(0.10, 0.085) * (0.35 + 0.65 * bulge), 3.0).rgb;
  float rim = smoothstep(0.62, 1.0, d);
  lens *= mix(1.06, 0.36, rim * smoothstep(-0.5, 0.9, q.y / max(d, 0.001))) ;
  lens += vec3(0.80, 0.86, 0.90) * (0.75 * smoothstep(0.30, 0.0, length(q - vec2(-0.32, 0.42))) + 0.42 * rim * smoothstep(0.2, -0.9, q.y / max(d, 0.001)));
  // Behind it the glass is washed clean, and beads stay hanging.
  float w = 0.45 + 0.12 * sin(p.y * 1.7 + uSeed), up = smoothstep(0.6, 1.6, p.y) * (1.0 - smoothstep(9.0, 17.5, p.y));
  float track = up * (1.0 - smoothstep(w - 0.15, w + 0.15, abs(p.x)));
  float side = up * smoothstep(0.22, 0.0, abs(abs(p.x) - w));
  vec3 washed = texture2D(uView, uv + vec2(p.x * 0.004, 0.004), 4.0).rgb * (1.0 + 0.10 * p.x) + side * 0.05;
  float n = floor(p.y / 1.35), r = fract(sin(n * 12.9 + uSeed * 7.1) * 4375.5), b = length(vec2(p.x - (r - 0.5) * 0.4, fract(p.y / 1.35) * 1.35 - 0.67)) / (0.16 + 0.20 * r);
  float bead = up * step(0.35, r) * (1.0 - smoothstep(0.85, 1.1, b)) * step(1.9, p.y);
  washed = mix(washed, washed * (0.65 + 0.6 * smoothstep(0.4, -0.6, (fract(p.y / 1.35) * 1.35 - 0.67) / 0.3)) + 0.25 * smoothstep(0.5, 0.0, b), bead);
  gl_FragColor = vec4(mix(washed, lens, drop), max(drop, max(track * 0.8, bead)));
  #include <colorspace_fragment>
}`,
      }));
      (mesh.material as ShaderMaterial).uniforms.uAt = { value: 0 };
      mesh.renderOrder = -9; mesh.visible = false; this.inside.add(mesh);
      const r: Runner = { mesh, at: 0, from: Y(top) + 0.15, to: Y(bottom) - 1.1, speed: 0, wait: 0, run: 0, big: 0 };
      this.runners.push(r); this.begin(r);
      r.at = r.from + (r.to - r.from) * this.chance() * 0.8;
    }
    this.loaded = picture('window.jpg').then((t) => { far.map = view.value = mirrored(t); far.needsUpdate = true; for (const r of this.runners) r.mesh.visible = true; });
  }

  private begin(r: Runner): void {
    const { chance } = this, p = (r.mesh.material as ShaderMaterial).uniforms.uPane.value as Vector4;
    r.big = 0.036 + 0.016 * chance();
    r.mesh.scale.set(r.big * 5, r.big * 20, 1);
    r.mesh.position.x = p.x + (p.y - p.x) * (0.08 + 0.84 * chance());
    r.at = r.from; r.speed = 0; r.run = 0; r.wait = 0.5 + 7 * chance();
  }

  update(dt: number, foot: number): void {
    this.inside.position.y = ROOM.floor - foot;
    for (const r of this.runners) {
      // It hangs for a while, lets go, and is caught again.
      if (r.wait > 0) { r.wait -= dt; r.speed *= Math.exp(-dt * 7); if (r.wait <= 0) r.run = 0.4 + 1.5 * this.chance(); } else {
        r.speed += (0.35 + 0.9 * (r.big - 0.036) / 0.016 - r.speed) * (1 - Math.exp(-dt * 3));
        if ((r.run -= dt) <= 0) r.wait = 0.3 + 2.6 * this.chance() ** 2;
      }
      r.at -= r.speed * dt;
      if (r.at < r.to) this.begin(r);
      r.mesh.position.set(r.mesh.position.x, MIDDLE + r.at + r.big * 8, DEEP + 0.01);
      (r.mesh.material as ShaderMaterial).uniforms.uAt.value = r.at + r.big * 8;
    }
  }
}
