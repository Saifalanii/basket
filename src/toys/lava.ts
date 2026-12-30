import { AdditiveBlending, BackSide, CylinderGeometry, Group, LatheGeometry, Mesh, MeshStandardMaterial, PlaneGeometry, Quaternion, ShaderMaterial, TorusGeometry, Vector2, Vector3, Vector4 } from 'three';
import { dice, fuse, glass, matte, part, type Toy } from './parts.ts';

/** The glass stands along y and is narrower at the top. */
const LOW = -0.62, TOP = 0.98, WIDE = 0.37, THIN = 0.2;
const inside = (y: number) => WIDE + ((THIN - WIDE) * (y - LOW)) / (TOP - LOW);
const f = (x: number) => x.toFixed(4);
const BLOBS = 11;
/** Wax warmer than this rises, colder sinks. */
const FLOATS = 0.5;

interface Blob { p: Vector3; v: Vector3; r: number; warm: number }

/** A lava lamp: wax is warmed at the bottom, rises, cools at the top and sinks. */
export class Lava implements Toy {
  readonly group = new Group();
  readonly up = new Vector3(0, 1, 0);
  readonly beside: Mesh<PlaneGeometry, ShaderMaterial>;
  readonly blobs: Blob[] = [];
  private readonly look: ShaderMaterial;
  private readonly random = dice(41);
  private clock = 0;
  /** Stirred wax pulls apart into more, smaller blobs. */
  private stir = 0;

  constructor() {
    const r = this.random;
    for (let i = 0; i < BLOBS; i++) {
      const y = LOW + 0.12 + (i / BLOBS) * 1.35;
      this.blobs.push({ p: new Vector3((r() - 0.5) * 0.22, y, (r() - 0.5) * 0.22), v: new Vector3(), r: [0.15, 0.09, 0.12, 0.065, 0.135, 0.08, 0.11, 0.06, 0.1, 0.075, 0.055][i], warm: r() });
    }
    this.look = new ShaderMaterial({
      transparent: true, depthWrite: true,
      uniforms: { uEye: { value: new Vector3() }, uSun: { value: new Vector3() }, uBlobs: { value: this.blobs.map(() => new Vector4()) }, uSoft: { value: 0.1 } },
      vertexShader: 'varying vec3 vL, vG; void main(){ vL = position; vG = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
varying vec3 vL, vG; uniform vec3 uEye, uSun; uniform vec4 uBlobs[${BLOBS}]; uniform float uSoft;
float join(float a, float b) { float h = max(uSoft - abs(a - b), 0.0) / uSoft; return min(a, b) - h * h * uSoft * 0.25; }
float wax(vec3 p) {
  // The wax that always lies on the coil, and what swims above it.
  float d = p.y - ${f(LOW + 0.06)} + dot(p.xz, p.xz) * 0.35;
  for (int i = 0; i < ${BLOBS}; i++) d = join(d, length(p - uBlobs[i].xyz) - uBlobs[i].w);
  // Rounded where it nears the glass, which it never touches.
  float wall = length(p.xz) - (${f(WIDE - 0.022)} + ${f((THIN - WIDE) / (TOP - LOW))} * (p.y - ${f(LOW)})), h = max(0.07 - abs(d - wall), 0.0) / 0.07;
  return max(d, wall) + h * h * 0.07 * 0.25;
}
void main() {
  vec3 dir = normalize(vL - uEye), p = vL; float t = 0.0, near = 1.0; bool hit = false;
  for (int i = 0; i < 34; i++) {
    p = vL + dir * t;
    float r = ${f(WIDE)} + ${f((THIN - WIDE) / (TOP - LOW))} * (p.y - ${f(LOW)});
    if (t > 0.02 && (length(p.xz) > r || p.y < ${f(LOW)} || p.y > ${f(TOP)})) break;
    float d = wax(p);
    near = min(near, d);
    if (d < 0.002) { hit = true; break; }
    t += max(d * 0.92, 0.006);
  }
  // The bulb is below: all is brightest there.
  float up = clamp((vL.y - ${f(LOW)}) / ${f(TOP - LOW)}, 0.0, 1.0);
  vec3 col = mix(vec3(1.0, 0.10, 0.36), vec3(0.20, 0.012, 0.42), pow(up, 0.75)) * (1.0 - 0.35 * up);
  col += vec3(1.0, 0.35, 0.10) * exp(-near * 16.0) * 0.32 * (1.0 - up * 0.5); // the wax lights up what is around it
  if (hit) {
    vec2 e = vec2(0.004, -0.004);
    vec3 n = t < 0.008 ? normalize(vG) : normalize(e.xyy * wax(p + e.xyy) + e.yyx * wax(p + e.yyx) + e.yxy * wax(p + e.yxy) + e.xxx * wax(p + e.xxx));
    float high = clamp((p.y - ${f(LOW)}) / ${f(TOP - LOW)}, 0.0, 1.0), below = 0.5 - 0.5 * n.y, edge = pow(1.0 - max(0.0, dot(n, -dir)), 2.0);
    col = mix(vec3(1.0, 0.72, 0.10), vec3(1.0, 0.20, 0.02), clamp(high * 0.85 + (1.0 - below) * 0.35, 0.0, 1.0));
    col *= 0.62 + 0.55 * below * (1.15 - high * 0.6) + 0.18 * max(0.0, dot(n, uSun));
    col = mix(col, vec3(1.0, 0.16, 0.22), edge * 0.55);
    col += vec3(1.0, 0.85, 0.6) * pow(max(0.0, dot(reflect(dir, n), uSun)), 40.0) * 0.35;
  }
  gl_FragColor = vec4(col, hit ? 1.0 : 0.93);
  #include <colorspace_fragment>
}`,
    });
    const ys = Array.from({ length: 30 }, (_, i) => LOW + ((TOP - LOW) * i) / 29);
    const liquid = new Mesh(new LatheGeometry(ys.map((y) => new Vector2(inside(y), y)), 60), this.look);
    liquid.onBeforeRender = (_r, _s, camera) => {
      const back = Q.copy(this.group.quaternion).invert();
      this.look.uniforms.uEye.value.copy(camera.position).applyQuaternion(back);
      this.look.uniforms.uSun.value.set(-2.4, 4.2, 3.6).normalize().applyQuaternion(back);
    };

    // Spun metal: a foot with a waist, and a cap.
    const steel = new MeshStandardMaterial({ color: '#dcd6ee', roughness: 0.28, metalness: 0.85, envMapIntensity: 3.2 }), still = new Group();
    const lathe = (at: number[][]) => new LatheGeometry(at.map(([x, y]) => new Vector2(x, y)), 80);
    still.add(part(lathe([[0, -1.36], [0.5, -1.36], [0.515, -1.345], [0.51, -1.32], [0.3, -0.93], [0.285, -0.89], [0.3, -0.85], [0.412, -0.6], [0.418, -0.56], [0.395, -0.555], [WIDE, -0.6]]), steel));
    still.add(part(lathe([[THIN - 0.01, TOP - 0.03], [THIN + 0.035, TOP - 0.035], [THIN + 0.04, TOP - 0.01], [0.15, 1.3], [0.135, 1.32], [0, 1.325]]), steel));
    still.add(part(new TorusGeometry(0.292, 0.012, 10, 60).rotateX(Math.PI / 2), matte('#ff5a1f', 0.5), 0, -0.89));
    const wall = new CylinderGeometry(THIN + 0.022, WIDE + 0.022, TOP - LOW, 60, 1, true).translate(0, (TOP + LOW) / 2, 0);
    const back = new Mesh(wall, glass('#ffc9e6', BackSide, 0.4)), front = new Mesh(wall, glass('#ffe3f2'));
    back.renderOrder = 1; liquid.renderOrder = 3; front.renderOrder = 5;
    this.group.add(fuse(still), back, liquid, front);

    // Its light on the wall behind.
    this.beside = new Mesh(new PlaneGeometry(7, 7), new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uGlow: { value: 1 } },
      vertexShader: 'varying vec2 vQ; void main(){ vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec2 vQ; uniform float uGlow; void main(){ float d = length(vQ * vec2(1.0, 0.62)); gl_FragColor = vec4(vec3(1.0, 0.16, 0.30) * 0.26 * uGlow * exp(-d * d * 0.85), 1.0); }',
    }));
    this.beside.position.set(0, 0.1, -1.6);
    this.beside.renderOrder = 0;
    for (let i = 0; i < 900; i++) this.flow(1 / 30, UP.set(0, 1, 0), W.set(0, 0, 0), 0);
    this.draw();
  }

  update(dt: number, down: Vector3, spin: Vector3, shake: number): void {
    Q.copy(this.group.quaternion).invert();
    this.flow(dt, UP.copy(down).multiplyScalar(-1).applyQuaternion(Q), W.copy(spin).applyQuaternion(Q), shake);
    this.draw();
  }

  private flow(dt: number, up: Vector3, spin: Vector3, shake: number): void {
    this.clock += dt;
    this.stir = Math.min(1, this.stir * Math.exp(-dt / 4) + shake * dt * 3);
    const { blobs, stir, clock } = this, drag = Math.exp(-dt * 1.7);
    blobs.forEach((b, i) => {
      const { p, v } = b;
      // Warmed by the coil, cooled everywhere else, and most of all under the cap.
      const heat = p.y < LOW + 0.24 ? 0.3 * (1.25 - b.warm) : -0.034 * (b.warm + 0.35) - (p.y > TOP - 0.3 ? 0.13 * (b.warm + 0.1) : 0);
      b.warm = Math.max(0, Math.min(1, b.warm + heat * dt * (1.25 - b.r * 3)));
      v.addScaledVector(up, (b.warm - FLOATS) * 0.8 * dt);
      v.addScaledVector(A.crossVectors(spin, p), -1.6 * dt);
      const q = i * 2.1;
      const wild = 0.05 + stir * 3.2;
      v.x += Math.sin(clock * (0.37 + stir * 5) + q + p.y * 3) * wild * dt; v.z += Math.cos(clock * (0.31 + stir * 4.3) + q * 1.7) * wild * dt; v.y += Math.sin(clock * (0.2 + stir * 6) + q * 2.3) * stir * 2.6 * dt;
      for (let j = i + 1; j < BLOBS; j++) {
        const c = blobs[j], n = A.subVectors(p, c.p), d = n.length(), touch = (b.r + c.r) * 0.86;
        if (d > touch || d < 1e-5) continue;
        n.multiplyScalar(((touch - d) * 3.5 * dt) / d);
        v.addScaledVector(n, c.r / (b.r + c.r) * 2); c.v.addScaledVector(n, -b.r / (b.r + c.r) * 2);
      }
      v.multiplyScalar(drag);
      p.addScaledVector(v, dt);
      p.y = Math.max(LOW + 0.01, Math.min(TOP - b.r * 0.8, p.y));
      const reach = Math.max(0.01, inside(p.y) - b.r * 0.82), out = Math.hypot(p.x, p.z);
      if (out > reach) { p.x *= reach / out; p.z *= reach / out; v.x *= 0.8; v.z *= 0.8; }
    });
  }

  private draw(): void {
    // A blob that moves is drawn out by it a little: the wobble keeps it alive.
    const u = this.look.uniforms;
    this.blobs.forEach((b, i) => u.uBlobs.value[i].set(b.p.x, b.p.y, b.p.z, b.r * (1 + 0.05 * Math.sin(this.clock * 1.1 + i * 1.9)) * (1 - 0.25 * this.stir)));
    u.uSoft.value = 0.17 - 0.12 * this.stir;
    this.beside.material.uniforms.uGlow.value = 1 + 0.05 * Math.sin(this.clock * 0.8);
  }
}
const A = new Vector3(), UP = new Vector3(), W = new Vector3(), Q = new Quaternion();
