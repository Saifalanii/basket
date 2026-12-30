import {
  BackSide, BufferAttribute, BufferGeometry, CatmullRomCurve3, CircleGeometry, Color, Group, IcosahedronGeometry, Mesh, MeshBasicMaterial, PlaneGeometry, ShaderMaterial, Shape, ShapeGeometry,
  SphereGeometry, TubeGeometry, Vector3,
} from 'three';
import { ROOM } from '../physics/dimensions.ts';

/** Flat paint in two tones with a clean edge between them, as on the cat's paw. `pattern` gives the share of the second colour. */
function paint(colour: string, second = colour, pattern = '0.0', shade = '#b8a0d8'): ShaderMaterial {
  return new ShaderMaterial({
    uniforms: { uA: { value: new Color(colour) }, uB: { value: new Color(second) }, uShade: { value: new Color(shade) } },
    vertexShader: 'varying vec3 vN, vP; varying vec2 vUv; void main() { vN = normalize(mat3(modelMatrix) * normal); vP = position; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      uniform vec3 uA, uB, uShade; varying vec3 vN, vP; varying vec2 vUv;
      float cut(float at, float v) { float w = fwidth(v) + 1e-4; return smoothstep(at - w, at + w, v); }
      void main() {
        vec3 c = mix(uA, uB, ${pattern});
        c *= mix(uShade, vec3(1.0), cut(0.0, dot(normalize(vN), normalize(vec3(0.55, 0.62, 0.55)))));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  });
}
/** The line round a thing: the thing itself, a little larger, seen from behind. */
function line(wide: number, colour = '#3a1436'): ShaderMaterial {
  return new ShaderMaterial({
    side: BackSide, uniforms: { uInk: { value: new Color(colour) }, uWide: { value: wide } },
    vertexShader: 'uniform float uWide; void main() { vec4 w = modelMatrix * vec4(position, 1.0); w.xyz += normalize(mat3(modelMatrix) * normal) * uWide; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'uniform vec3 uInk; void main() { gl_FragColor = vec4(uInk, 1.0); \n#include <colorspace_fragment>\n }',
  });
}
const flat = (colour: string, opacity = 1) => new MeshBasicMaterial({ color: colour, toneMapped: false, transparent: opacity < 1, opacity });
const inked = (g: BufferGeometry, p: ShaderMaterial, ink: ShaderMaterial) => { const both = new Group(); both.add(new Mesh(g, p), new Mesh(g, ink)); return both; };

/** A palm leaf: it rises, bends down under its own weight, and has a notched edge. */
function frond(long: number, droop: number): BufferGeometry {
  const n = 44, m = 8, pos: number[] = [], uv: number[] = [], at: number[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, x = long * u * (1 - 0.12 * u), y = long * (0.42 * u - droop * u * u);
    const saw = 1 - 0.42 * ((u * 9) % 1) * Math.min(1, u * 5), w = long * 0.17 * Math.sin(Math.PI * Math.min(1, u * 0.93 + 0.07) ** 0.75) * saw + 0.004, slope = 0.42 - 2 * droop * u, k = Math.hypot(1, slope);
    for (let j = 0; j < m; j++) {
      const a = (j / m) * 2 * Math.PI, side = Math.cos(a) * w, up = Math.sin(a) * 0.022 - Math.abs(Math.cos(a)) * w * 0.55; // folded along the middle
      pos.push(x - (slope / k) * up, y + up / k, side); uv.push(u, side / w);
      if (i < n) { const p = i * m + j, q = i * m + ((j + 1) % m); at.push(p, p + m, q, q, p + m, q + m); }
    }
  }
  const g = new BufferGeometry();
  g.setIndex(at);
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  g.computeVertexNormals();
  return g;
}

/** A strip of sea with a rolling top edge, as in a paper theatre: the lighter band along it is the crest. */
function wave(from: number, high: number, step: number, down: number, z: number): ShapeGeometry {
  const s = new Shape(), y = (x: number) => high * (Math.sin((x / step) * 2 * Math.PI) + 0.25 * Math.sin((x / step) * 4 * Math.PI + 1));
  s.moveTo(-9, -down);
  for (let i = 0; i <= 360; i++) { const x = -9 + i * 0.05; s.lineTo(x, y(x) + from); }
  s.lineTo(9, -down);
  return new ShapeGeometry(s).translate(0, 0, z) as ShapeGeometry;
}

/** A cartoon beach round the case, made of simple solid things. Close ones pass before far ones as the phone tilts. */
export class BeachView {
  readonly group = new Group();
  /** What lies on the ground, which is lower where the case has a foot. */
  private readonly ground = new Group();
  private readonly waves: Group[] = [];
  private readonly clouds: Group[] = [];
  private readonly leaves: Group[] = [];
  private readonly palm = new Group();
  private readonly foam: Mesh;
  private time = 0;

  constructor() {
    const sky = new Mesh(new PlaneGeometry(26, 18), new ShaderMaterial({
      uniforms: { uTop: { value: new Color('#1f8df2') }, uLow: { value: new Color('#7fdcff') } },
      vertexShader: 'varying float vY; void main() { vY = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform vec3 uTop, uLow; varying float vY; void main() { gl_FragColor = vec4(mix(uLow, uTop, smoothstep(-2.4, 4.2, vY)), 1.0); \n#include <colorspace_fragment>\n }',
    }));
    sky.position.z = -11.5;
    this.group.add(sky);

    const sun = new Group();
    sun.add(new Mesh(new CircleGeometry(1.02, 48), flat('#ffffff', 0.16)), new Mesh(new CircleGeometry(0.82, 48).translate(0, 0, 0.01), flat('#fff3b0', 0.4)), new Mesh(new CircleGeometry(0.64, 48).translate(0, 0, 0.02), flat('#ffd83a')));
    sun.position.set(1.75, 1.5, -11);
    this.group.add(sun);

    const puff = new IcosahedronGeometry(1, 5), white = paint('#ffffff', '#ffffff', '0.0', '#b9d9f7'), rim = line(0.035, '#3f7fc4');
    const cloud = (x: number, y: number, z: number, size: number, bumps: [number, number, number][]) => {
      const c = new Group();
      for (const [bx, by, r] of bumps) { const p = inked(puff, white, rim); p.position.set(bx, by, 0); p.scale.set(r, r, r * 0.6); c.add(p); }
      c.position.set(x, y, z); c.scale.setScalar(size); c.userData.x = x;
      this.clouds.push(c); this.group.add(c);
    };
    cloud(-1.75, 1.35, -10, 0.72, [[-0.75, -0.08, 0.34], [-0.25, 0.14, 0.5], [0.38, 0.05, 0.42], [0.85, -0.12, 0.28]]);
    cloud(1.9, -0.75, -10.4, 0.6, [[-0.6, -0.06, 0.32], [-0.05, 0.12, 0.45], [0.52, -0.05, 0.33]]);
    cloud(-0.35, 3.0, -10.6, 0.5, [[-0.55, -0.03, 0.3], [0, 0.12, 0.42], [0.5, -0.02, 0.3]]);

    // A green island on the horizon.
    const isle = inked(new SphereGeometry(1, 40, 20), paint('#43c46b', '#2f9d5c', '0.0', '#7aa0b8'), line(0.035, '#1c5a78'));
    isle.position.set(-1.7, -2.95, -9.6); isle.scale.set(1.15, 0.62, 0.3);
    const isle2 = inked(new SphereGeometry(1, 40, 20), paint('#62d67c', '#2f9d5c', '0.0', '#7aa0b8'), line(0.035, '#1c5a78'));
    isle2.position.set(-0.75, -2.95, -9.5); isle2.scale.set(0.62, 0.34, 0.3);
    this.group.add(isle, isle2);

    // The sea, from deep blue at the horizon to turquoise at the shore.
    const sea: [string, string, number, number, number, number][] = [['#1479d6', '#2f97ea', -2.72, 0.0, 1, -9], ['#1690de', '#4fb9f3', -2.72, 0.035, 1.5, -8.1], ['#18a9dc', '#6fd4f4', -2.78, 0.045, 1.7, -7.2], ['#22c3d6', '#a5f0f2', -2.8, 0.05, 1.9, -6.2]];
    for (const [deep, crest, y, high, step, z] of sea) {
      const w = new Group();
      w.add(new Mesh(wave(0, high, step, 3, 0), flat(crest)), new Mesh(wave(-0.085, high, step, 3, 0.01), flat(deep)));
      w.position.set(0, y, z); w.userData.y = y;
      this.waves.push(w); this.group.add(w);
    }

    // The sand, with a wavy shore, and foam that runs up on it.
    const shore = (grow: number) => {
      const s = new Shape(), edge = (x: number) => 3.75 + grow + 0.13 * Math.sin(x * 1.5 + 0.6) + 0.05 * Math.sin(x * 3.7);
      s.moveTo(-6, -3); s.lineTo(6, -3);
      for (let i = 0; i <= 120; i++) { const x = 6 - i * 0.1; s.lineTo(x, edge(x)); }
      return new ShapeGeometry(s).rotateX(-Math.PI / 2);
    };
    this.foam = new Mesh(shore(0.24), flat('#ffffff'));
    this.foam.position.y = -0.012;
    const wet = new Mesh(shore(0.06), flat('#e0b06a')), dry = new Mesh(shore(-0.16), flat('#ffd98f'));
    wet.position.y = -0.006;
    this.ground.add(this.foam, wet, dry);
    const spot = (x: number, z: number, a: number, b: number, colour: string, turn = 0) => { const m = new Mesh(new CircleGeometry(1, 28).rotateX(-Math.PI / 2), flat(colour)); m.position.set(x, 0.004, z); m.scale.set(a, 1, b); m.rotation.y = turn; this.ground.add(m); };
    for (let i = 0; i < 26; i++) { const r = (k: number) => { const v = Math.sin(i * 91.7 + k * 37.3) * 4375.5; return v - Math.floor(v); }, x = -3 + 6 * r(1), z = -3.3 + 4 * r(2); if (Math.abs(x) > 1.35 || z < -2.4) spot(x, z, 0.025 + 0.03 * r(3), 0.018 + 0.02 * r(4), '#eebb6c'); }

    this.plant(spot);
    this.shade(spot);
    this.group.add(this.ground);
    this.group.visible = false;
  }

  private plant(spot: (x: number, z: number, a: number, b: number, colour: string, turn?: number) => void): void {
    const way = new CatmullRomCurve3([new Vector3(0, -0.1, 0), new Vector3(0.1, 0.8, 0), new Vector3(0.02, 1.75, 0), new Vector3(0.3, 2.75, 0)]);
    const trunk = new TubeGeometry(way, 90, 0.1, 18), p = trunk.attributes.position as BufferAttribute, o = new Vector3();
    for (let i = 0; i < p.count; i++) { // thinner at the top, in rings
      const u = Math.floor(i / 19) / 90, k = 1.35 - 0.6 * u + 0.14 * ((u * 11) % 1);
      way.getPointAt(u, o);
      p.setXYZ(i, o.x + (p.getX(i) - o.x) * k, o.y + (p.getY(i) - o.y) * k, o.z + (p.getZ(i) - o.z) * k);
    }
    trunk.computeVertexNormals();
    this.palm.add(inked(trunk, paint('#c98548', '#8f5328', 'cut(0.8, fract(vUv.x * 11.0))'), line(0.022)));
    const green = paint('#3fcf5a', '#24a34b', 'cut(0.0, vUv.y)', '#7fa6a0'), ink = line(0.018);
    [[0.15, 1.05, 0.62], [0.9, 0.95, 0.8], [1.75, 0.9, 0.7], [2.5, 1.0, 0.85], [3.2, 1.05, 0.6], [3.95, 0.95, 0.8], [4.75, 0.9, 0.75], [5.5, 1.0, 0.85]].forEach(([turn, long, droop]) => {
      const f = inked(frond(long, droop), green, ink);
      f.position.copy(way.getPoint(1)); f.rotation.y = turn; f.userData.turn = turn;
      this.leaves.push(f); this.palm.add(f);
    });
    const nut = new SphereGeometry(0.075, 20, 14), brown = paint('#8a4b2a');
    for (const [x, y, z] of [[0.36, 2.66, 0.1], [0.22, 2.64, 0.12], [0.3, 2.6, -0.06]]) { const c = inked(nut, brown, ink); c.position.set(x, y, z); this.palm.add(c); }
    this.palm.position.set(-1.36, 0, -2.75);
    spot(-1.2, -2.72, 0.5, 0.13, '#e9b567', 0.1);
    this.ground.add(this.palm);
  }

  private shade(spot: (x: number, z: number, a: number, b: number, colour: string, turn?: number) => void): void {
    const parasol = new Group(), top = new SphereGeometry(0.62, 48, 16, 0, 2 * Math.PI, 0, 1.12).translate(0, -0.27, 0);
    parasol.add(inked(top, paint('#ff4f6d', '#ffffff', 'cut(0.0, sin(atan(vP.z, vP.x) * 5.0))'), line(0.022)));
    const under = new Mesh(new CircleGeometry(0.555, 40).rotateX(Math.PI / 2), flat('#a82d55')); // the inside, in shadow
    const pole = inked(new TubeGeometry(new CatmullRomCurve3([new Vector3(0, -1.15, 0), new Vector3(0, 0.38, 0)]), 2, 0.022, 10), paint('#fff4dc'), line(0.016));
    const knob = inked(new SphereGeometry(0.045, 14, 10).translate(0, 0.38, 0), paint('#ffd83a'), line(0.016));
    parasol.add(under, pole, knob);
    parasol.position.set(1.27, 1.02, -2.7); parasol.rotation.set(0.12, 0, 0.2);
    const ball = inked(new SphereGeometry(0.17, 40, 24), paint('#ffffff', '#2f8df0', 'cut(0.0, sin(atan(vP.z, vP.x) * 3.0)) * cut(-0.93, -abs(vP.y / 0.17))'), line(0.018));
    ball.position.set(0.8, 0.17, -2.45); ball.rotation.set(0.5, 0.4, -0.5);
    spot(1.36, -2.66, 0.62, 0.17, '#e9b567'); spot(0.85, -2.44, 0.2, 0.06, '#e2a95a');
    this.ground.add(parasol, ball);
  }

  /** `foot` is how much lower the ground lies than the court. */
  update(dt: number, foot: number): void {
    if (!this.group.visible) return;
    const t = (this.time += dt);
    this.ground.position.y = ROOM.floor - foot - (foot > 0 ? 0 : 0.05);
    this.waves.forEach((w, i) => { w.position.x = 0.35 * Math.sin(t * (0.35 + 0.07 * i) + i * 1.7); w.position.y = w.userData.y + 0.03 * i * Math.sin(t * 0.8 + i * 1.3) * 0.6; });
    this.clouds.forEach((c, i) => { c.position.x = c.userData.x + 0.35 * Math.sin(t * 0.05 + i * 2); });
    this.foam.position.z = 0.1 * Math.sin(t * 0.7);
    this.palm.rotation.z = 0.018 * Math.sin(t * 0.9);
    this.leaves.forEach((f, i) => { f.rotation.z = 0.07 * Math.sin(t * 1.4 + i * 1.1); });
  }
}
