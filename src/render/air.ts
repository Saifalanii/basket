import { BufferAttribute, BufferGeometry, Color, Mesh, Object3D, PlaneGeometry, ShaderMaterial } from 'three';

/** Small things that the wind carries past, behind the case. */
export interface Drift { many: number; colours: [string, string]; size: [least: number, more: number]; pace: number; fall: number; low?: boolean; petals?: boolean; /** Air, on its way up. */ bubbles?: boolean; strength: number }

/** Curtains of light over the mountains, always moving: they end where the mountains of the picture begin. */
export function aurora(clock: { value: number }): Object3D {
  const m = new Mesh(new PlaneGeometry(9, 8), new ShaderMaterial({
    transparent: true, depthWrite: false, blending: 2, uniforms: { uTime: clock },
    vertexShader: 'varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      varying vec2 vP; uniform float uTime;
      float h(float p) { return fract(sin(p * 127.1) * 43758.5453); }
      float n(float p) { float i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(h(i), h(i + 1.0), f); }
      vec3 curtain(float k, float foot, float tall) {
        float t = uTime * (0.05 + 0.012 * k), x = vP.x + 0.9 * sin(vP.x * 0.55 + t * 2.0 + k * 2.1) + 0.35 * sin(vP.x * 1.7 - t * 3.1 + k);
        float edge = foot + 0.75 * sin(vP.x * 0.62 + t * 1.7 + k * 1.9) + 0.26 * sin(vP.x * 1.9 - t * 2.3 + k * 4.0), up = (vP.y - edge) / tall;
        if (up < -0.12 || up > 1.3) return vec3(0.0);
        // Rays that run along it.
        float ray = 0.45 + 0.55 * n(x * 5.0 + k * 11.0 + t * 3.0); ray *= 0.65 + 0.35 * n(x * 17.0 - t * 5.0);
        float glow = smoothstep(-0.10, 0.05, up) * exp(-max(0.0, up) * (2.6 + 1.8 * (1.0 - ray))) * smoothstep(1.3, 0.7, up);
        float power = 0.35 + 0.65 * n(vP.x * 0.55 + k * 5.0 - t * 1.6);
        vec3 c = mix(vec3(0.10, 1.0, 0.45), vec3(0.10, 0.65, 0.75), smoothstep(0.1, 0.5, up));
        c = mix(c, vec3(0.62, 0.22, 0.85), smoothstep(0.40, 0.95, up));
        return c * glow * (0.35 + 0.65 * ray) * power;
      }
      void main() {
        vec3 c = curtain(0.0, -1.55, 3.6) * 0.95 + curtain(1.0, -0.2, 3.0) * 0.55 + curtain(2.0, -2.2, 2.2) * 0.35;
        gl_FragColor = vec4(c * 0.6 * smoothstep(-1.95, -1.4, vP.y) * smoothstep(4.0, 2.4, vP.y), 1.0);
      }`,
  }));
  m.position.set(0, 5.9, -5.9);
  m.renderOrder = -9;
  return m;
}


export function drifting({ many, colours, size, pace, fall, low, petals, bubbles, strength }: Drift, clock: { value: number }): Object3D {
  const corner = new Float32Array(many * 12), who = new Float32Array(many * 16), index: number[] = [];
  for (let i = 0; i < many; i++) {
    const r = (k: number) => { const v = Math.sin(i * 91.7 + k * 47.3) * 4375.5; return v - Math.floor(v); };
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, y], k) => { corner.set([x, y, 0], (i * 4 + k) * 3); who.set([r(1), r(2), r(3), r(4)], (i * 4 + k) * 4); });
    index.push(...[0, 1, 2, 0, 2, 3].map((k) => i * 4 + k));
  }
  const g = new BufferGeometry(), f = (x: number) => x.toFixed(4), rgb = (c: string) => { const k = new Color(c).convertLinearToSRGB(); return `vec3(${f(k.r)}, ${f(k.g)}, ${f(k.b)})`; };
  g.setIndex(index); g.setAttribute('position', new BufferAttribute(corner, 3)); g.setAttribute('aWho', new BufferAttribute(who, 4));
  const m = new Mesh(g, new ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uTime: clock },
    vertexShader: `attribute vec4 aWho; uniform float uTime; varying vec2 vQ; varying vec4 vC;
      void main() { float t = uTime * ${f(pace)} * (0.6 + 0.8 * aWho.w) + aWho.x, go = fract(t);
        vec3 c = ${bubbles ? 'vec3(-2.6 + 5.2 * aWho.y + 0.05 * sin(uTime * 2.6 + aWho.x * 40.0), -0.1 + 5.4 * go, -2.45 - 2.5 * aWho.z)' : `vec3(-2.9 + 5.8 * go, ${low ? '0.03 + 0.75 * aWho.y * aWho.y' : '0.1 + 4.6 * aWho.y'} + 0.16 * sin(uTime * (0.5 + aWho.z) + aWho.y * 30.0) - ${f(fall)} * (go - 0.5), -2.45 - 2.5 * aWho.z)`};
        float turn = uTime * (0.6 + 2.0 * aWho.z) + aWho.y * 9.0; vec2 q = position.xy * (${f(size[0])} + ${f(size[1])} * aWho.z)${petals ? ' * vec2(1.0, 0.25 + 0.6 * abs(sin(turn * 0.8)))' : ''};
        q = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * q; vQ = position.xy;
        vC = vec4(mix(${rgb(colours[0])}, ${rgb(colours[1])}, aWho.w)${petals ? ' * (0.72 + 0.28 * sin(turn * 0.8))' : ''}, ${f(strength)} * smoothstep(0.0, 0.1, go) * smoothstep(1.0, 0.9, go) * smoothstep(0.0, 0.15, c.y));
        vec4 p = modelViewMatrix * vec4(c, 1.0); p.xy += q; gl_Position = projectionMatrix * p; }`,
    fragmentShader: bubbles ? 'varying vec2 vQ; varying vec4 vC; void main() { float d = length(vQ); gl_FragColor = vec4(vC.rgb, vC.a * smoothstep(1.0, 0.9, d) * (0.12 + 0.75 * smoothstep(0.55, 0.95, d) + smoothstep(0.30, 0.15, length(vQ - vec2(-0.35, 0.4))))); }' : `varying vec2 vQ; varying vec4 vC; void main() { gl_FragColor = vec4(vC.rgb, vC.a * smoothstep(1.0, ${petals ? '0.8' : '0.2'}, length(vQ))); }`,
  }));
  m.frustumCulled = false;
  m.renderOrder = -4;
  return m;
}
