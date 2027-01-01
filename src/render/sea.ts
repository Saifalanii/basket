import {
  BufferGeometry, CustomBlending, DataTexture, DoubleSide, Float32BufferAttribute, Group, InstancedBufferAttribute, InstancedMesh, LinearFilter, LinearMipmapLinearFilter, Mesh, OneFactor, OneMinusSrcAlphaFactor, PlaneGeometry, RedFormat, type Texture, RepeatWrapping, ShaderMaterial, Vector2, Vector3,
} from 'three';
import { fetchOcean, OCEAN, RIPPLED } from './ocean.ts';
import { picture } from './pictures.ts';
import { CASE, ROOM, sideAt } from '../physics/dimensions.ts';

/** The swell, with the rings that something falling in sends out. */
const SWELL = /* glsl */ `
  uniform float uTime, uPower; uniform vec3 uHit; uniform vec2 uWave;
  float swell(vec2 p) {
    float t = uTime, h = 0.017 * sin(p.x * 2.3 + p.y * 1.4 + t * 1.5) + 0.011 * sin(p.x * -3.7 + p.y * 2.9 + t * 2.1) + 0.006 * sin(p.x * 7.1 + p.y * 5.3 - t * 2.9);
    float d = distance(p, uHit.xy), out_ = uHit.z * 1.25;
    float w = p.x * uWave.x + 1.7 - uWave.y * 3.2; // a wave rolls in from one side
    h += 0.17 * abs(uWave.x) * exp(-w * w * 9.0) * exp(-uWave.y * 0.9);
    return h + 0.085 * uPower * sin((d - out_) * 13.0) * exp(-pow((d - out_) * 3.2, 2.0)) * exp(-uHit.z * 1.5);
  }`;
/**
 * Light as water bends it: a net of bright lines that never stands still. Working it out for every
 * pixel is a heavy load for a phone, so it is drawn once, and two copies drift through each other.
 */
const NET = /* glsl */ `
  uniform sampler2D uNet;
  float net(vec2 p, float t) {
    p /= 6.2832;
    float a = texture2D(uNet, p + t * vec2(0.055, 0.035)).r, b = texture2D(uNet, vec2(0.37, 0.61) + p.yx * vec2(1.0, -1.0) - t * vec2(0.04, 0.06)).r;
    return min(1.0, 1.7 * sqrt(a * b) + 0.25 * a * b);
  }`;
function drawNet(): DataTexture {
  const n = 256, data = new Uint8Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = (i / n) * 2 * Math.PI - 250, y = (j / n) * 2 * Math.PI - 250;
    let u = x, v = y, c = 1;
    for (let k = 1; k <= 5; k++) {
      const s = 9 * (1 - 0.29 * k), a = x + Math.cos(s - u) + Math.sin(s + v), b = y + Math.sin(s - v) + Math.cos(s + u);
      u = a; v = b;
      c += 1 / Math.hypot(x / (Math.sin(u + s) * 200), y / (Math.cos(v + s) * 200));
    }
    data[j * n + i] = 255 * Math.min(1, Math.abs(1.17 - (c / 5) ** 1.4) ** 8);
  }
  const t = new DataTexture(data, n, n, RedFormat);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter;
  t.generateMipmaps = t.needsUpdate = true;
  return t;
}
const BLEND = { transparent: true, depthWrite: false, side: DoubleSide, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor } as const;
/** The film of the splash: how many stills there are and how they lie, how much of the sea one shows, and how high its middle is over the water. */
const FILM = { stills: 35, across: 5, down: 7, wide: 1.9, high: 1.9 * 328 / 480, middle: 0.4 };
const BUBBLES = 26, DEEP = 3.4, CORNER = 0.27, FRONT = 0.985;

/** How far the water reaches to the side at this depth, round the corners of the glass. */
function reach(z: number): number {
  if (z > -CORNER) return FRONT - CORNER * (1 - Math.sqrt(-z / CORNER)) ** 2;
  return z > -1 ? FRONT + ((sideAt(-1) - FRONT) * (-z - CORNER)) / (1 - CORNER) : sideAt(z);
}

function mesh(at: number[], uv: number[], across: number, down: number): BufferGeometry {
  const index: number[] = [];
  for (let j = 0; j < down; j++) for (let i = 0; i < across; i++) {
    const a = j * (across + 1) + i, b = a + across + 1;
    index.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(at, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  return g;
}

function sheet(): BufferGeometry {
  const at: number[] = [], uv: number[] = [], across = 48, down = 48;
  for (let j = 0; j <= down; j++) {
    const z = -ROOM.depth * (j / down) ** 1.7, x = reach(z);
    for (let i = 0; i <= across; i++) { const s = (2 * i) / across - 1; at.push(s * x, 0, z); uv.push(s, z); }
  }
  return mesh(at, uv, across, down);
}

/** What the glass shows of its depth: a strip along the front and round both corners, going straight down. */
function face(): BufferGeometry {
  const half: [number, number][] = [];
  for (let i = 0; i <= 10; i++) { const z = -1 + (i / 10) * (1 - CORNER); half.push([-reach(z), z]); }
  for (let i = 1; i <= 12; i++) { const z = -CORNER * (1 - i / 12) ** 2; half.push([-reach(z), z]); }
  const flat = -reach(0), line = [...half];
  for (let i = 1; i < 30; i++) line.push([flat * (1 - i / 15), 0]);
  line.push(...half.map(([a, b]): [number, number] => [-a, b]).reverse());
  const at: number[] = [], uv: number[] = [];
  for (const y of [0, DEEP]) {
    let run = 0;
    line.forEach(([a, b], i) => {
      if (i) run += Math.hypot(a - line[i - 1][0], b - line[i - 1][1]);
      at.push(a, -y, b); uv.push(run, y);
    });
  }
  return mesh(at, uv, line.length - 1, 1);
}

/** A clear blue sea in place of the court. */
export class SeaView {
  readonly group = new Group();
  private readonly u = { uOcean: OCEAN, uTime: { value: 0 }, uHit: { value: new Vector3(0, 0, 9) }, uPower: { value: 1 }, /** Which way a wave rolls, and for how long it has. */ uWave: { value: new Vector2(0, 9) }, /** Where the case ends and its foot begins. */ uFoot: { value: -9 }, uNet: { value: drawNet() } };
  private readonly crowns: { m: Mesh; uniforms: { uAt: { value: number }; uSide: { value: number }; uReach: { value: number }; uLast: { value: number } }; pace: number }[];

  constructor() {
    fetchOcean();
    const top = new Mesh(sheet(), new ShaderMaterial({
      ...BLEND, uniforms: this.u,
      vertexShader: /* glsl */ `
        ${SWELL} varying vec3 vW, vH; varying vec2 vP, vS;
        void main() {
          vP = position.xz; vS = uv;
          float h = swell(vP); vec2 e = vec2(0.012, 0.0);
          vH = vec3(h, (swell(vP + e.xy) - h) / e.x, (swell(vP + e.yx) - h) / e.x); // its height, and how steep it is
          vec4 w = modelMatrix * vec4(position.x, h, position.z, 1.0);
          vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uTime, uPower; uniform vec3 uHit; ${NET} ${RIPPLED} varying vec3 vW, vH; varying vec2 vP, vS;
        void main() {
          float h = vH.x;
          vec3 sm = rippled(vP * 0.55, uTime * 1.5); vec2 fine = -0.24 * sm.xy;
          vec3 n = normalize(vec3(-vH.y - fine.x, 1.0, -vH.z - fine.y));
          vec3 v = normalize(cameraPosition - vW), r = reflect(-v, n);
          float f = 0.04 + 0.96 * pow(1.0 - max(0.0, dot(n, v)), 4.0);
          // Bright and shallow at the front, deeper to the back.
          vec3 sea = mix(vec3(0.22, 0.80, 0.86), vec3(0.12, 0.64, 0.78), smoothstep(0.0, ${ROOM.depth.toFixed(2)}, -vP.y));
          sea += vec3(0.10, 0.26, 0.22) * clamp(h * 22.0 + (sm.x - sm.y) * 0.75, -0.9, 1.1);
          sea += vec3(0.55, 0.75, 0.62) * net(vP * 3.4 + 20.0 + n.xz, uTime * 0.55) * 0.55;
          vec3 sky = mix(vec3(0.60, 0.88, 0.98), vec3(1.0), smoothstep(0.1, 0.9, r.y));
          float sun = pow(max(0.0, dot(r, normalize(vec3(-0.35, 0.62, -0.70)))), 160.0);
          float edge = min((1.0 - abs(vS.x)) * 1.1, min(-vP.y + 0.012, vP.y + ${ROOM.depth.toFixed(2)}));
          float d = distance(vP, uHit.xy);
          float froth = smoothstep(0.035, 0.005, edge + h * 0.35) * 0.65 + 0.9 * uPower * exp(-d * d * 22.0) * exp(-uHit.z * 1.9) + smoothstep(0.035, 0.07, h) * 0.5 + smoothstep(0.45, 1.0, sm.z) * 0.35;
          vec3 c = mix(mix(sea, sky, f * 0.7), vec3(1.0), clamp(froth, 0.0, 0.95)) + sun * 1.2;
          float a = clamp(0.64 + 0.30 * smoothstep(0.25, 0.60, -vP.y / ${ROOM.depth.toFixed(2)}) + froth * 0.35 + f * 0.25, 0.0, 1.0);
          gl_FragColor = vec4(c * a, a);
        }`,
    }));
    const front = new Mesh(face(), new ShaderMaterial({
      ...BLEND, uniforms: this.u,
      vertexShader: `${SWELL} varying vec2 vQ; varying float vY; void main() { vQ = uv; vec3 p = position; if (uv.y == 0.0) p.y += swell(p.xz); vY = (modelMatrix * vec4(p, 1.0)).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
      fragmentShader: /* glsl */ `
        uniform float uTime, uFoot; varying vec2 vQ; varying float vY; ${NET}
        void main() {
          if (vY < uFoot) discard;
          float deep = vQ.y;
          vec3 c = mix(vec3(0.26, 0.82, 0.88), vec3(0.14, 0.66, 0.80), smoothstep(0.0, 0.42, deep));
          c = mix(c, vec3(0.06, 0.46, 0.70), smoothstep(0.3, 1.1, deep));
          // Shafts of light from above.
          float x = vQ.x + deep * 0.45, shaft = 0.5 + 0.5 * sin(x * 5.0 + uTime * 0.35) * sin(x * 8.3 - uTime * 0.5);
          c += vec3(0.20, 0.32, 0.26) * shaft * shaft * exp(-deep * 2.0);
          c += vec3(0.4, 0.5, 0.42) * net(vQ * vec2(3.0, 4.5) + 9.0, uTime * 0.5) * 0.35 * exp(-deep * 3.0);
          float line = 1.0 - smoothstep(0.010, 0.026, deep);
          c = mix(c, vec3(0.93, 1.0, 1.0), line * 0.9);
          float a = max(line, mix(0.52, 0.80, smoothstep(0.0, 0.9, deep)));
          gl_FragColor = vec4(c * a, a);
        }`,
    }));

    const rnd = (i: number) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
    // Bubbles just behind the glass.
    const bubbles = new InstancedMesh(new PlaneGeometry(1, 1), new ShaderMaterial({
      ...BLEND, uniforms: this.u,
      vertexShader: /* glsl */ `
        attribute vec4 aGo; uniform float uTime; varying vec2 vQ; varying float vA, vY;
        void main() {
          float t = fract(uTime * aGo.z + aGo.y); vQ = position.xy * 2.0; vA = smoothstep(0.0, 0.1, t) * smoothstep(1.0, 0.94, t);
          vec4 p = viewMatrix * modelMatrix * vec4(aGo.x + 0.02 * sin(uTime * 2.0 + aGo.y * 40.0), -0.9 * (1.0 - t), 0.0, 1.0);
          p.xy += position.xy * aGo.w; vY = (modelMatrix * vec4(0.0, -0.9 * (1.0 - t), 0.0, 1.0)).y; gl_Position = projectionMatrix * p;
        }`,
      fragmentShader: `uniform float uFoot; varying vec2 vQ; varying float vA, vY; void main() { if (vY < uFoot) discard; float d = length(vQ), a = (smoothstep(1.0, 0.85, d) * (0.18 + 0.6 * smoothstep(0.45, 0.85, d)) + smoothstep(0.3, 0.1, distance(vQ, vec2(-0.35, 0.4)))) * vA * 0.8; if (d > 1.0) discard; a = min(a, 1.0); gl_FragColor = vec4(vec3(a), a); }`,
    }), BUBBLES);
    bubbles.geometry.setAttribute('aGo', new InstancedBufferAttribute(new Float32Array(Array.from({ length: BUBBLES }, (_, i) => [(rnd(i) - 0.5) * 1.55, rnd(i + 40), 0.14 + rnd(i + 80) * 0.16, 0.014 + rnd(i + 120) * 0.028]).flat()), 4));

    // What the water throws on the panel behind.
    const light = new Mesh(new PlaneGeometry(2 * sideAt(-ROOM.depth) - 0.08, 1.5).translate(0, 0.75, 0), new ShaderMaterial({
      ...BLEND, uniforms: this.u,
      vertexShader: 'varying vec2 vUv, vP; void main() { vUv = uv; vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform float uTime; varying vec2 vUv, vP; ${NET} void main() { float a = pow(1.0 - vUv.y, 1.6), k = net(vP * 2.6 + 14.0, uTime * 0.45); gl_FragColor = vec4(vec3(0.62, 1.0, 0.98) * a * (0.06 + 0.5 * k), a * 0.05); }`,
    }));
    light.position.z = -ROOM.depth + 0.012;

    // The water that the ball throws up and drags along as it leaps out again: a film of real water (tools/splash.py),
    // on an upright picture where it goes in. Two of them, as the ball can be back before the first has come down.
    const film = { value: null as Texture | null };
    picture('splash.webp', false).then((t) => { t.generateMipmaps = false; t.minFilter = LinearFilter; film.value = t; }, () => { /* the rings alone */ });
    this.crowns = [0, 1].map(() => {
      const uniforms = { uFilm: film, uAt: { value: 0 }, uSide: { value: 1 }, uReach: { value: 1 }, uLast: { value: 1 } };
      const m = new Mesh(new PlaneGeometry(FILM.wide, FILM.high).translate(0, FILM.middle, 0), new ShaderMaterial({
        ...BLEND, uniforms,
        vertexShader: 'varying vec2 vUv; varying float vX; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vX = w.x; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: /* glsl */ `
          uniform sampler2D uFilm; uniform float uAt, uSide, uReach, uLast; varying vec2 vUv; varying float vX;
          vec4 still(float n) {
            vec2 at = clamp(vec2(uSide > 0.0 ? vUv.x : 1.0 - vUv.x, vUv.y), 0.004, 0.996);
            vec4 c = texture2D(uFilm, (vec2(mod(n, ${FILM.across}.0), ${FILM.down - 1}.0 - floor(n / ${FILM.across}.0)) + at) / vec2(${FILM.across}.0, ${FILM.down}.0));
            return vec4(c.rgb * c.a, c.a);
          }
          void main() {
            vec4 c = still(floor(uAt)) * smoothstep(uLast, uLast - 6.0, uAt) * smoothstep(uReach, uReach - 0.03, abs(vX));
            if (c.a < 0.004) discard;
            gl_FragColor = c;
          }`,
      }));
      m.visible = false;
      return { m, uniforms, pace: 30 };
    });

    light.renderOrder = 1; top.renderOrder = 2; front.renderOrder = 3; bubbles.renderOrder = 4; for (const { m } of this.crowns) m.renderOrder = 5;
    for (const m of [top, front, bubbles]) m.frustumCulled = false;
    bubbles.position.z = 0.002;
    this.group.add(light, top, front, bubbles, ...this.crowns.map(({ m }) => m));
    this.group.visible = false;
  }

  /** Something falls in, this hard (0 to 1). If it `stays` there it pulls no water up after it. */
  splash(x: number, z: number, power: number, stays = false): void { 
    this.u.uHit.value.set(x, z, 0); this.u.uPower.value = power;
    const c = this.crowns.reverse()[0], size = 0.55 + 0.5 * power, front = Math.min(-0.03, z + 0.2);
    c.m.position.set(x, 0, front); c.m.scale.setScalar(size); c.m.visible = true;
    c.pace = 30 / Math.sqrt(size); // small water moves faster
    c.uniforms.uAt.value = 0; c.uniforms.uLast.value = stays ? 15 : FILM.stills - 1; c.uniforms.uSide.value = -c.uniforms.uSide.value; c.uniforms.uReach.value = reach(front);
  }

  wave(way: number): void { this.u.uWave.value.set(way, 0); }

  /** `level` is how high it stands over the court. */
  update(dt: number, level: number): void {
    if (!this.group.visible) return;
    this.group.position.y = ROOM.floor + level;
    this.u.uFoot.value = ROOM.floor - CASE.deep + 0.07;
    this.u.uTime.value = (this.u.uTime.value + dt) % 600;
    this.u.uHit.value.z = Math.min(9, this.u.uHit.value.z + dt);
    this.u.uWave.value.y = Math.min(9, this.u.uWave.value.y + dt);
    for (const { m, uniforms, pace } of this.crowns) if (m.visible) m.visible = (uniforms.uAt.value += dt * pace) < uniforms.uLast.value;
  }
}
