import {
  BackSide, Color, CustomBlending, Matrix3, Matrix4, Mesh, NoBlending, OneFactor, PlaneGeometry, ShaderMaterial,
  SphereGeometry, Vector2, Vector3, Vector4, ZeroFactor, OneMinusSrcAlphaFactor, type Texture,
} from 'three';
import { BALL_R, CHAMBER_R, SHELL_R } from '../physics/dimensions.ts';
import { STUDIO_GLSL } from './studio.ts';

const FLOOR_Y = -1.115;
export { FLOOR_Y };

/** Seamless paper sweep, with the sphere's shadow and the light it focuses. */
const BACKDROP = /* glsl */ `
uniform vec3 uBall; uniform vec3 uBallTint; uniform float uPulse;
vec3 backdrop(vec3 ro, vec3 rd) {
  vec3 low = vec3(0.215, 0.375, 0.365), high = vec3(0.045, 0.115, 0.120);
  float h = rd.y - normalize(ro).y * -1.0;
  vec3 col = mix(low, high, smoothstep(-0.02, 0.42, h));
  float t = (${FLOOR_Y.toFixed(3)} - ro.y) / min(rd.y, -1e-3);
  vec3 p = ro + rd * t;
  float onFloor = smoothstep(9.0, 2.0, length(p.xz)) * step(rd.y, -1e-3);
  // Pool of key light, falling away to the right.
  float pool = exp(-dot(p.xz - vec2(-0.7, 0.2), p.xz - vec2(-0.7, 0.2)) * 0.11);
  vec3 ground = mix(vec3(0.130, 0.250, 0.245), vec3(0.40, 0.575, 0.535), pool);
  // Soft shadow, cast forward and to the right, denser at the contact.
  vec2 s = p.xz - vec2(0.34, 0.42);
  s = vec2(s.x * 0.62 + s.y * 0.78, s.y * 0.62 - s.x * 0.78) * vec2(0.80, 1.08);
  float r = length(s);
  float shade = 0.50 * smoothstep(1.75, 0.30, r);
  shade = max(shade, 0.80 * smoothstep(0.80, 0.45, length(p.xz)));
  ground *= 1.0 - shade;
  // Caustic: a lens-shaped bright crescent inside the shadow.
  vec2 q = p.xz - vec2(0.50, 0.70);
  q = vec2(q.x * 0.58 + q.y * 0.81, q.y * 0.58 - q.x * 0.81);
  float c1 = exp(-pow((length(q * vec2(1.25, 1.9)) - 0.26) * 7.0, 2.0)) * smoothstep(-0.30, 0.34, q.x);
  float c2 = exp(-dot(q * vec2(1.0, 1.6), q * vec2(1.0, 1.6)) * 7.0);
  float block = smoothstep(0.1, 0.8, length(uBall - vec3(0.0, 0.1, 0.1)));
  ground += (vec3(0.95, 0.86, 0.70) * (c1 * 0.16 + c2 * 0.26)) * (0.75 + 0.25 * block) * (1.0 + uPulse * 1.2);
  ground += uBallTint * c2 * (0.10 + uPulse * 0.5);
  return mix(col, ground, onFloor);
}
`;

const FULLSCREEN = /* glsl */ `
uniform mat4 uInvViewProj; varying vec3 vFar; varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 f = uInvViewProj * vec4(position.xy, 1.0, 1.0);
  vFar = f.xyz / f.w;
  gl_Position = vec4(position.xy, 0.9999, 1.0);
}`;

export interface Ripple { origin: Vector3; age: number; amp: number }

export class GlassView {
  /** Drawn in the scene pass, behind everything. */
  readonly backdrop: Mesh<PlaneGeometry, ShaderMaterial>;
  /** The far wall of the chamber, seen from inside. */
  readonly farWall: Mesh<SphereGeometry, ShaderMaterial>;
  /** Final pass: looks through the shell at the scene texture. */
  readonly composite: Mesh<PlaneGeometry, ShaderMaterial>;
  readonly shared: Record<string, { value: unknown }>;
  private readonly ripples: Ripple[] = [];

  constructor() {
    this.shared = {
      uInvViewProj: { value: new Matrix4() },
      uViewProj: { value: new Matrix4() },
      uCam: { value: new Vector3() },
      uFwd: { value: new Vector3() },
      uStudioRot: { value: new Matrix3() },
      uBall: { value: new Vector3() },
      uBallTint: { value: new Color() },
      uPulse: { value: 0 },
    };

    this.backdrop = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
      depthWrite: false, depthTest: false, uniforms: this.shared, vertexShader: FULLSCREEN,
      fragmentShader: /* glsl */ `
        uniform vec3 uCam; varying vec3 vFar; varying vec2 vUv;
        ${BACKDROP}
        void main() { gl_FragColor = vec4(backdrop(uCam, normalize(vFar - uCam)), 1.0); }`,
    }));
    this.backdrop.frustumCulled = false;
    this.backdrop.renderOrder = -10;

    this.farWall = new Mesh(new SphereGeometry(CHAMBER_R, 96, 64), new ShaderMaterial({
      side: BackSide, depthWrite: false, transparent: false, uniforms: this.shared,
      blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
      blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor,
      vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        uniform vec3 uCam, uBall, uBallTint; uniform mat3 uStudioRot;
        varying vec3 vP;
        ${STUDIO_GLSL}
        void main() {
          vec3 P = normalize(vP), N = -P, V = normalize(vP - uCam);
          float cosT = max(dot(-V, N), 0.0);
          float F = 0.08 + 0.92 * pow(1.0 - cosT, 5.0);
          vec3 R = reflect(V, N);
          vec3 light = studio(uStudioRot * R, 0.035) * F * 0.55;
          // The ball mirrored in the wall: an exact ray–sphere test.
          vec3 oc = vP - uBall; float b = dot(oc, R), c = dot(oc, oc) - ${(BALL_R * BALL_R).toFixed(5)};
          float disc = b * b - c;
          if (disc > 0.0 && b < 0.0) {
            vec3 n = normalize(oc + R * (-b - sqrt(disc)));
            float edge = smoothstep(0.0, 0.004, disc) * exp(-1.9 * max(0.0, length(oc) - 0.12));
            light = mix(light, uBallTint * (0.35 + 0.65 * max(n.y, 0.0)) * F * 1.5, edge);
          }
          // Contact shadow where the ball nears the wall, and a warm bounce around it.
          float gap = max(0.0, length(uBall - vP) - ${BALL_R.toFixed(4)});
          float occ = 0.72 * exp(-gap * 15.0) + 0.16 * exp(-gap * 5.0);
          light += uBallTint * 0.16 * exp(-gap * 9.0);
          // A trace of body tint, denser at grazing angles.
          float body = 0.035 + 0.16 * pow(1.0 - cosT, 3.0);
          light += vec3(0.20, 0.27, 0.26) * body;
          gl_FragColor = vec4(light, clamp(occ + body, 0.0, 1.0));
        }`,
    }));
    this.farWall.renderOrder = -9;

    this.composite = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
      depthTest: false, depthWrite: false, blending: NoBlending, vertexShader: FULLSCREEN,
      uniforms: {
        ...this.shared,
        tScene: { value: null },
        uRipple: { value: Array.from({ length: 4 }, () => new Vector4()) },
        uRippleAmp: { value: new Vector4() },
        uSweep: { value: -1 },
        uDim: { value: 0 },
        uCentre: { value: new Vector2(0.5, 0.5) },
      },
      fragmentShader: /* glsl */ `
        uniform sampler2D tScene;
        uniform mat4 uViewProj; uniform mat3 uStudioRot;
        uniform vec3 uCam, uFwd;
        uniform vec4 uRipple[4]; uniform vec4 uRippleAmp;
        uniform float uSweep, uDim; uniform vec2 uCentre;
        varying vec3 vFar; varying vec2 vUv;
        const float RO = ${SHELL_R.toFixed(4)}, RI = ${CHAMBER_R.toFixed(4)}, IOR = 1.47, LENS = 0.89;
        ${STUDIO_GLSL}

        vec2 screenOf(vec3 p) { vec4 c = uViewProj * vec4(p, 1.0); return c.xy / c.w * 0.5 + 0.5; }
        vec3 seen(vec2 uv) { return texture2D(tScene, clamp(uv, 0.002, 0.998)).rgb; }
        float fresnel(float c, float f0) { return f0 + (1.0 - f0) * pow(clamp(1.0 - c, 0.0, 1.0), 5.0); }

        // Where a ray that leaves P along d meets the slab of space we have rendered.
        vec2 landing(vec3 P, vec3 d, float depth) {
          float den = max(dot(d, uFwd), 0.12);
          return screenOf(P + d * clamp(dot(uFwd * depth - P, uFwd) / den, 0.0, 6.0));
        }

        vec3 ripples(vec3 N) {
          vec3 push = vec3(0.0);
          for (int i = 0; i < 4; i++) {
            float amp = uRippleAmp[i];
            if (amp < 0.001) continue;
            vec3 o = uRipple[i].xyz; float age = uRipple[i].w;
            float ang = acos(clamp(dot(N, o), -1.0, 1.0));
            float front = ang - age * 3.4;
            float w = sin(front * 30.0) * exp(-front * front * 26.0) * exp(-age * 3.2);
            push += normalize(o - N * dot(o, N) + 1e-4) * w * amp;
          }
          return push;
        }

        // Khronos PBR Neutral: keeps the ball's orange honest where filmic curves wash it out.
        vec3 neutral(vec3 c) {
          float x = min(c.r, min(c.g, c.b));
          float off = x < 0.08 ? x - 6.25 * x * x : 0.04;
          c -= off;
          float peak = max(c.r, max(c.g, c.b));
          if (peak < 0.76) return c;
          float n = 1.0 - 0.0576 / (peak + 0.24 - 0.76);
          c *= n / peak;
          return mix(c, vec3(n), 1.0 - 1.0 / (0.15 * (peak - n) + 1.0));
        }

        void main() {
          vec3 rd = normalize(vFar - uCam);
          vec4 base = texture2D(tScene, vUv);
          vec3 col = base.rgb;
          float along = -dot(uCam, rd);
          float b = length(uCam + rd * along);         // impact parameter
          float aa = max(fwidth(b), 1e-5);
          float cover = smoothstep(RO + aa * 0.5, RO - aa, b) * base.a;

          if (cover > 0.0) {
            float bb = min(b, RO - 1e-4);
            vec3 mid = uCam + rd * along; mid *= bb / max(b, 1e-5);
            vec3 P0 = mid - rd * sqrt(RO * RO - bb * bb);
            vec3 N0 = P0 / RO;
            vec3 wob = ripples(N0);
            vec3 N = normalize(N0 + wob);
            float cos0 = max(dot(-rd, N), 0.0);
            float F0 = fresnel(cos0, 0.04);

            // Into the wall of the shell.
            vec3 d1 = refract(rd, normalize(N0 + wob * 0.28), 1.0 / IOR); // glass rings; it doesn't slosh
            float h = dot(P0, d1);
            float disc = h * h - (RO * RO - RI * RI);
            vec3 through; float path;
            vec3 P1 = P0 + d1 * (-h - sqrt(max(disc, 0.0)));
            vec3 N1 = normalize(P1);
            vec3 d2 = disc > 0.0 ? refract(d1, N1, IOR) : vec3(0.0);
            float cos1 = 0.0;
            if (dot(d2, d2) > 0.0) {
              // Across the cavity. The three primaries bend by slightly different amounts.
              path = -h - sqrt(max(disc, 0.0));
              cos1 = dot(-d2, N1);
              float edge = smoothstep(0.80, 1.0, bb);
              vec2 uv = landing(P1, d2, 0.0);
              vec2 direct = screenOf(mid);
              vec2 bend = uv - direct;
              // The cavity acts as a weak lens: the middle is magnified, the rim compressed.
              float mag = bb / RI;
              uv = uCentre + (uv - uCentre) * (LENS + (1.0 - LENS) * mag * mag);
              through = edge > 0.0
                ? vec3(seen(uv - bend * 0.10 * edge).r, seen(uv).g, seen(uv + bend * 0.12 * edge).b)
                : seen(uv);
              through *= 1.0 - fresnel(cos1, 0.04) * 0.85;
            } else {
              // Beyond the critical angle: light runs round inside the wall.
              vec3 inner = disc > 0.0 ? reflect(d1, N1) : d1;
              vec3 from = disc > 0.0 ? P1 : P0;
              float t = -dot(from, inner) + sqrt(max(0.0, dot(from, inner) * dot(from, inner) - dot(from, from) + RO * RO));
              path = 0.30 + t;
              vec3 P2 = from + inner * t, N2 = P2 / RO;
              vec3 d3 = refract(inner, -N2, IOR);
              if (dot(d3, d3) < 0.5) d3 = reflect(inner, -N2);
              through = mix(seen(landing(P2, d3, 1.6)), studio(uStudioRot * d3, 0.12) * 0.55, 0.45);
            }
            // Clear acrylic is faintly green along long paths.
            through *= exp(-path * vec3(0.95, 0.42, 0.50));

            // Reflections from the outer skin, then the fainter one off the inner skin.
            vec3 outer = studio(uStudioRot * reflect(rd, N), 0.018);
            vec3 second = studio(uStudioRot * reflect(rd, normalize(N1 + wob * 1.4)), 0.03);
            float F1 = fresnel(max(dot(-rd, N1), 0.0), 0.035);
            vec3 glass = through * (1.0 - F0) + outer * F0 + second * F1 * (1.0 - F0) * 0.55;

            // The critical-angle seam: a hairline of shade where the two paths meet.
            float seam = (bb - RI) / (aa * 1.6);
            glass *= 1.0 - 0.45 * exp(-seam * seam);

            // Reward: a band of light travels over the skin.
            float s = dot(N, normalize(vec3(0.55, 0.80, 0.25)));
            float band = exp(-pow((s - uSweep) * 7.0, 2.0));
            glass += vec3(1.0, 0.86, 0.66) * band * (0.05 + 0.75 * F0) * step(-0.99, uSweep);
            glass += vec3(1.0, 0.93, 0.84) * abs(dot(wob, vec3(1.0, 1.0, 0.3))) * 0.9;
            col = mix(col, glass, cover);
          }

          vec2 v = (vUv - 0.5) * vec2(0.9, 1.0);
          col *= 1.0 - dot(v, v) * 0.55;
          col *= 1.0 - uDim;
          col = neutral(col * 1.12);
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
          // Dither, so the backdrop never bands.
          float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          gl_FragColor.rgb += (n - 0.5) / 255.0;
        }`,
    }));
    this.composite.frustumCulled = false;
  }

  set scene(texture: Texture) { this.composite.material.uniforms.tScene.value = texture; }
  set sweep(v: number) { this.composite.material.uniforms.uSweep.value = v; }
  /** Screen position of the sphere's centre, 0–1. */
  centre(x: number, y: number): void { this.composite.material.uniforms.uCentre.value.set(x, y); }
  set dim(v: number) { this.composite.material.uniforms.uDim.value = v; }

  ripple(point: Vector3, amp: number): void {
    if (this.ripples.length >= 4) this.ripples.shift();
    this.ripples.push({ origin: point.clone().normalize(), age: 0, amp });
  }

  update(dt: number): void {
    const u = this.composite.material.uniforms;
    for (let i = 0; i < 4; i++) {
      const r = this.ripples[i];
      if (r) {
        r.age += dt;
        u.uRipple.value[i].set(r.origin.x, r.origin.y, r.origin.z, r.age);
      }
      u.uRippleAmp.value.setComponent(i, r && r.age < 1.3 ? r.amp : 0);
    }
    while (this.ripples.length && this.ripples[0].age > 1.3) this.ripples.shift();
  }
}
