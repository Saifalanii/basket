import { CRUMPLE, FLAT_UNIFORMS, flatten, flatShadow } from './flat.ts';
import {
  AdditiveBlending, BufferGeometry, CircleGeometry, Color, Float32BufferAttribute, Group, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, Points, Quaternion,
  ShaderMaterial, SphereGeometry, Vector2, Vector3, type WebGLRenderer,
} from 'three';
import { BALL_R, ROOM, sideAt } from '../physics/dimensions.ts';

/** Rows of mirrors from top to bottom. */
const ROWS = 18;
const GAP = 0.09;

/** What the mirrors see: a room in the colour of the wall, with lamps that go slowly round it. */
const PARTY = /* glsl */ `
uniform float uTime;
uniform vec3 uWall;
const int LAMPS = 9;
vec4 lampAt(int i) {
  float k = float(i), a = k * 2.399 + uTime * (0.35 + 0.05 * mod(k, 3.0)), y = 0.85 - 1.45 * fract(k * 0.618);
  return vec4(cos(a) * sqrt(1.0 - y * y), y, sin(a) * sqrt(1.0 - y * y), k);
}
vec3 lampColour(int i) {
  int k = i % 5;
  return k == 0 ? vec3(1.0, 0.97, 0.9) : k == 1 ? vec3(1.0, 0.16, 0.55) : k == 2 ? vec3(0.1, 0.62, 1.0) : k == 3 ? vec3(1.0, 0.7, 0.12) : vec3(0.9, 0.95, 1.0);
}
`;

/** How much of a point is within the glass of the case: 1 inside, fading to 0 right at the glass, corners included. */
const WITHIN = /* glsl */ `
float within(vec3 p) {
  float side = 1.0 - ${ROOM.flare.toFixed(3)} * min(0.0, p.z) - 0.012;
  // Seen from the front the case is rounded at the top, and seen from above at the two front corners.
  vec2 e = max(vec2(abs(p.x) - side, p.y - 2.10) + 0.27, 0.0), g = max(vec2(abs(p.x) - side, p.z + 0.02) + 0.27, 0.0);
  return (1.0 - smoothstep(-0.02, 0.0, max(length(e), length(g)) - 0.27)) * step(-${ROOM.depth.toFixed(3)}, p.z);
}
`;

/** One flat mirror for each piece, a little askew as they are glued by hand. */
function mirrors(): { glass: BufferGeometry; middles: BufferGeometry } {
  const pos: number[] = [], nor: number[] = [], own: number[] = [], mid: number[] = [], midNor: number[] = [];
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const at = (t: number, p: number) => new Vector3(Math.sin(t) * Math.cos(p), Math.cos(t), Math.sin(t) * Math.sin(p));
  for (let r = 0; r < ROWS; r++) {
    const t0 = (r / ROWS) * Math.PI, high = Math.PI / ROWS, n = Math.max(4, Math.round(2 * ROWS * Math.sin(t0 + high / 2)));
    for (let i = 0; i < n; i++) {
      const wide = (2 * Math.PI) / n, a = i * wide + (r % 2) * wide * 0.5;
      const [ta, tb, pa, pb] = [t0 + high * GAP, t0 + high * (1 - GAP), a + wide * GAP, a + wide * (1 - GAP)];
      const c = at(t0 + high / 2, a + wide / 2);
      const lean = c.clone().add(new Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(0.11)).normalize(), k = rnd();
      const corners = [at(ta, pa), at(ta, pb), at(tb, pb), at(tb, pa)].map((v) => v.multiplyScalar(BALL_R));
      for (const j of [0, 1, 2, 0, 2, 3]) { pos.push(...corners[j].toArray()); nor.push(...lean.toArray()); own.push(k); }
      mid.push(...c.clone().multiplyScalar(BALL_R * 1.01).toArray()); midNor.push(...lean.toArray());
    }
  }
  const make = (p: number[], q: number[]) => new BufferGeometry().setAttribute('position', new Float32BufferAttribute(p, 3)).setAttribute('normal', new Float32BufferAttribute(q, 3));
  return { glass: make(pos, nor).setAttribute('own', new Float32BufferAttribute(own, 1)), middles: make(mid, midNor) };
}

/** A real mirror ball: flat pieces of glass that catch the lamps as it turns, and flash. */
export class MirrorBall {
  readonly body = new Group();
  private readonly shared = { uTime: { value: 0 }, uWall: { value: new Color('#8f3bff') }, uFire: { value: new Color(0) }, uHigh: { value: 800 }, ...FLAT_UNIFORMS };

  constructor() {
    const { glass, middles } = mirrors();
    const core = new Mesh(new SphereGeometry(BALL_R * 0.972, 40, 24), new MeshStandardMaterial({ color: '#4d5162', roughness: 0.8 }));
    core.material.onBeforeCompile = flatten; core.customDepthMaterial = flatShadow();
    const skin = new Mesh(glass, new ShaderMaterial({
      uniforms: this.shared,
      vertexShader: /* glsl */ `attribute float own; varying vec3 vN, vP; varying float vOwn; ${CRUMPLE}
        void main() { vOwn = own; vec3 q = position, n = normal, a, b; crumple(q, n, a, b); vec4 p = modelMatrix * vec4(q, 1.0); vP = p.xyz; vN = normalize(mat3(modelMatrix) * n); gl_Position = projectionMatrix * viewMatrix * p; }`,
      fragmentShader: /* glsl */ `varying vec3 vN, vP; varying float vOwn; uniform vec3 uFire; ${PARTY}
        void main() {
          vec3 n = normalize(vN), r = reflect(normalize(vP - cameraPosition), n);
          // The room: light above, the wall behind and to the sides, a dark court below, and the bright day through the front.
          vec3 col = mix(uWall * 0.10, uWall * 0.75, smoothstep(-0.5, 0.3, r.y));
          col = mix(col, vec3(0.80, 0.82, 0.92), smoothstep(0.35, 0.80, r.y) * 0.85);
          col = mix(col, vec3(0.62, 0.64, 0.76), smoothstep(0.35, 0.95, r.z) * 0.7);
          col *= 0.62 + 0.62 * vOwn;
          for (int i = 0; i < LAMPS; i++) {
            float d = max(0.0, dot(r, lampAt(i).xyz));
            col += lampColour(i) * (pow(d, 26.0) * 1.5 + pow(d, 5.0) * 0.16);
          }
          col += uFire * (0.25 + 0.75 * pow(1.0 - max(0.0, dot(n, normalize(cameraPosition - vP))), 2.0));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    core.castShadow = true;
    const glints = new Points(middles, new ShaderMaterial({
      uniforms: this.shared, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: /* glsl */ `uniform float uHigh; varying float vK, vSize; varying vec3 vC, vP; ${PARTY}
        ${CRUMPLE}
        void main() {
          vec3 q = position, face = normal, a, b; crumple(q, face, a, b);
          vec4 p = modelMatrix * vec4(q, 1.0);
          vec3 n = normalize(mat3(modelMatrix) * face), eye = normalize(cameraPosition - p.xyz), r = reflect(-eye, n);
          vK = 0.0; vC = vec3(1.0);
          for (int i = 0; i < LAMPS; i++) { float d = smoothstep(0.984, 0.999, dot(r, lampAt(i).xyz)); if (d > vK) { vK = d; vC = mix(lampColour(i), vec3(1.0), 0.45); } }
          vK *= smoothstep(0.05, 0.3, dot(n, eye));
          // Drawn just before the ball, so that it does not cut them off.
          vec4 view = viewMatrix * vec4(p.xyz + eye * ${BALL_R.toFixed(3)}, 1.0);
          gl_Position = vK > 0.02 ? projectionMatrix * view : vec4(0.0, 0.0, 9.0, 1.0);
          vP = p.xyz; vSize = 0.40 * (0.45 + 0.55 * vK);
          gl_PointSize = vSize * projectionMatrix[1][1] * uHigh * 0.5 / gl_Position.w;
        }`,
      fragmentShader: /* glsl */ `varying float vK, vSize; varying vec3 vC, vP; ${WITHIN}
        void main() {
          vec2 q = abs(gl_PointCoord - 0.5) * 2.0;
          float r = length(q), arms = max(0.0, 1.0 - q.x) * exp(-q.y * 34.0) + max(0.0, 1.0 - q.y) * exp(-q.x * 34.0);
          float a = (arms * arms * 0.9 + exp(-r * 15.0)) * smoothstep(1.0, 0.55, r) * vK * within(vec3(vP.xy + (gl_PointCoord - 0.5) * vec2(vSize, -vSize), min(vP.z, -0.3)));
          gl_FragColor = vec4(vC * a, a);
          #include <colorspace_fragment>
        }`,
    }));
    glints.frustumCulled = false;
    glints.renderOrder = 5;
    const size = new Vector2();
    glints.onBeforeRender = (renderer) => { this.shared.uHigh.value = (renderer as WebGLRenderer).getDrawingBufferSize(size).y; };
    this.body.add(core, skin, glints);
  }

  /** The colour of the room it hangs in. */
  setRoom(colour: string): void { this.shared.uWall.value.set(colour); }

  update(dt: number, fire: Color, heat: number): void {
    this.shared.uTime.value += dt;
    this.shared.uFire.value.copy(fire).multiplyScalar(heat);
  }

  dispose(): void { for (const m of this.body.children as Mesh[]) { m.geometry.dispose(); (m.material as ShaderMaterial).dispose(); } }
}

const SPOTS = 54;
const COLOURS = ['#ffffff', '#ff7fc0', '#ffffff', '#8fd4ff', '#ffe08a'];

/** The spots of light a mirror ball throws on the back wall and the court. They go round slowly, however fast the ball spins. */
export class PartyLights {
  readonly mesh: InstancedMesh<CircleGeometry, ShaderMaterial>;
  private readonly rays: Vector3[] = [];
  private readonly from = new Vector3(0, -0.6, -0.8);
  private turn = 0;
  private k = 0;

  constructor() {
    this.mesh = new InstancedMesh(new CircleGeometry(1, 20), new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uK: { value: 0 }, uFloor: { value: ROOM.floor } },
      vertexShader: 'varying vec2 vQ; varying vec3 vC, vP; void main() { vQ = position.xy; vC = instanceColor; vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: `varying vec2 vQ; varying vec3 vC, vP; uniform float uK, uFloor; ${WITHIN}
        void main() { float a = smoothstep(1.0, 0.62, length(vQ)) * uK * within(vP) * step(uFloor, vP.y); gl_FragColor = vec4(vC * a, a); }`,
    }), SPOTS);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    const c = new Color();
    for (let i = 0; i < SPOTS; i++) {
      const y = 0.92 - (1.84 * (i + 0.5)) / SPOTS, a = i * 2.39996;
      this.rays.push(new Vector3(Math.cos(a) * Math.sqrt(1 - y * y), y, Math.sin(a) * Math.sqrt(1 - y * y)));
      this.mesh.setColorAt(i, c.set(COLOURS[i % COLOURS.length]));
    }
    this.mesh.visible = false;
  }

  /** `wall` and `floor` say whether there is one to fall on. */
  update(on: boolean, ball: Vector3, dt: number, wall: boolean, floor: boolean): void {
    this.k += ((on ? 1 : 0) - this.k) * (1 - Math.exp(-dt * 3));
    this.mesh.visible = this.k > 0.01;
    if (!this.mesh.visible) return;
    this.turn += dt * 0.28;
    this.from.lerp(ball, 1 - Math.exp(-dt * 2.2));
    this.mesh.material.uniforms.uK.value = 0.7 * this.k;
    this.mesh.material.uniforms.uFloor.value = ROOM.floor;
    const cos = Math.cos(this.turn), sin = Math.sin(this.turn), { from } = this;
    this.rays.forEach((r, i) => {
      D.set(r.x * cos + r.z * sin, r.y, r.z * cos - r.x * sin);
      // The nearest of the back wall, the court and the two sides, which open out towards the back. Clear glass lets the light through,
      // so on the sides there is no spot; one there looks as if it hung in the air beside the case.
      const back = D.z < 0 ? (-ROOM.depth + 0.012 - from.z) / D.z : Infinity;
      const down = D.y < 0 ? (ROOM.floor + 0.012 - from.y) / D.y : Infinity;
      const s = Math.sign(D.x) || 1, slope = D.x * s + ROOM.flare * D.z;
      const side = slope > 0 ? (sideAt(from.z) - 0.02 - from.x * s) / slope : Infinity;
      const t = Math.min(back, down, side);
      P.copy(from).addScaledVector(D, t);
      const lost = !(t > 0.05) || P.z > -0.05 || P.y > ROOM.top || t === side || (t === back && !wall) || (t === down && !floor);
      if (t === back) N.set(0, 0, 1); else N.set(0, 1, 0);
      // The further it falls, the larger; where it falls at a slant, it is drawn out.
      const size = lost ? 0 : 0.024 + 0.017 * t, slant = Math.min(2.2, 1 / Math.max(0.3, -D.dot(N)));
      Q.setFromUnitVectors(Z, N);
      X.copy(D).addScaledVector(N, -D.dot(N));
      if (X.lengthSq() > 1e-6) { X.normalize().applyQuaternion(T.copy(Q).invert()); Q.multiply(T.setFromAxisAngle(Z, Math.atan2(X.y, X.x))); }
      this.mesh.setMatrixAt(i, M.compose(P, Q, S.set(size * slant, size, 1)));
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
const D = new Vector3(), P = new Vector3(), N = new Vector3(), X = new Vector3(), S = new Vector3(), Z = new Vector3(0, 0, 1), Q = new Quaternion(), T = new Quaternion(), M = new Matrix4();
