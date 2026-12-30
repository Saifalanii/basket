import {
  BufferAttribute, DynamicDrawUsage, Group, IcosahedronGeometry, InstancedMesh, LatheGeometry, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Quaternion, RingGeometry, ShaderMaterial, SphereGeometry, TorusGeometry, Vector2, Vector3,
  type BufferGeometry,
} from 'three';
import { dice, glass, matte, part, picture, type Toy } from './parts.ts';

/** Ten say yes, five do not know, and five say no. */
export const ANSWERS: string[][] = [
  ['Yes'], ['No', 'doubt'], ['Nothing', 'but net'], ['Take', 'the shot'], ['Count', 'on it'], ['Looking', 'good'], ['Oh', 'yes'], ['Slam', 'dunk'], ['The odds', 'are good'], ['For', 'sure'],
  ['Ask', 'again', 'later'], ['Too', 'close', 'to call'], ['Shake', 'me', 'harder'], ['It is up', 'to you'], ['Still', 'in the air'],
  ['No'], ['Not', 'today'], ['Air', 'ball'], ['Off', 'the rim'], ['Do not', 'bet on it'],
];
/** The window is this wide, and the die in the ball this big. */
const WINDOW = 0.58, DIE = 0.62;
const EDGE = Math.asin(WINDOW), PANE = -Math.cos(EDGE);
/** Where the middle of the die is when it lies against the window, and when it is out of sight. */
const NEAR = PANE + DIE * 0.7947 + 0.02, DEEP = 0.12;
const BUBBLES = 46;
/** Shaken harder than this, it thinks again. Without a phone to shake, a hard spin does it. */
const HARD = 0.22, WHIRL = 10;
const SHOW = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.PI);

/** A black ball with an eight on it, and a die of twenty answers that floats up to a window at the back. */
export class EightBall implements Toy {
  readonly group = new Group();
  turnTo: Quaternion | null = null;
  answer = -1;
  /** Seconds since it was last shaken, once it has been. */
  private calm = -1;
  private readonly die: Mesh<BufferGeometry, ShaderMaterial>;
  private readonly faces: Quaternion[] = [];
  private readonly tumble = new Vector3();
  private readonly bubbles: InstancedMesh;
  private readonly rising = Array.from({ length: BUBBLES }, () => ({ p: new Vector3(), size: 0, life: 0 }));
  private readonly random = dice(77);
  private clock = 0;
  private stir = 0;

  constructor() {
    const black = new MeshStandardMaterial({ color: '#0c0a12', roughness: 0.16, metalness: 0, envMapIntensity: 1.6 });
    this.group.add(part(new SphereGeometry(1, 72, 60, 0, 2 * Math.PI, EDGE, Math.PI - EDGE).rotateX(-Math.PI / 2), black));

    // A white disc that follows the ball, with the eight in the middle.
    const disc = new RingGeometry(0, 0.47, 72, 14), at = disc.attributes.position as BufferAttribute;
    for (let i = 0; i < at.count; i++) at.setZ(i, Math.sqrt(1.003 ** 2 - at.getX(i) ** 2 - at.getY(i) ** 2));
    disc.computeVertexNormals();
    const eight = picture(512, 512, (c) => {
      c.fillStyle = '#f7f4ee'; c.fillRect(0, 0, 512, 512);
      c.fillStyle = '#0c0a12'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      c.font = '900 430px "Sofia Sans Extra Condensed Variable", sans-serif';
      const m = c.measureText('8'); c.fillText('8', 256, 256 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
    });
    this.group.add(part(disc, new MeshStandardMaterial({ map: eight, roughness: 0.22 })));

    // The window: a ring, and a deep blue pool behind it.
    const ring = part(new TorusGeometry(WINDOW - 0.012, 0.034, 18, 90), matte('#17131f', 0.4), 0, 0, PANE + 0.004);
    const pool = new LatheGeometry([[WINDOW - 0.02, PANE + 0.01], [WINDOW + 0.02, PANE + 0.05], [0.8, -0.35], [0.78, 0.2], [0.5, 0.6], [0, 0.74]].map(([x, y]) => new Vector2(x, y)), 60).rotateX(Math.PI / 2);
    const ink = new Mesh(pool, new ShaderMaterial({
      side: 2, vertexShader: 'varying vec3 vL; void main(){ vL = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec3 vL; void main(){ float d = clamp((vL.z - ${PANE.toFixed(3)}) / 0.8, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.012, 0.022, 0.16), vec3(0.002, 0.004, 0.035), d), 1.0);\n#include <colorspace_fragment>\n}`,
    }));

    this.die = new Mesh(new IcosahedronGeometry(DIE, 0), dieLook());
    this.print();
    this.die.position.z = DEEP;
    this.die.material.uniforms.uIn.value = this.die.matrix;

    this.bubbles = new InstancedMesh(new SphereGeometry(0.02, 12, 9), new MeshBasicMaterial({ color: '#8fa6ff', transparent: true, opacity: 0.5 }), BUBBLES);
    this.bubbles.instanceMatrix.setUsage(DynamicDrawUsage);
    this.bubbles.frustumCulled = false;
    const pane = new Mesh(new SphereGeometry(0.998, 48, 16, 0, 2 * Math.PI, 0, EDGE).rotateX(-Math.PI / 2), glass('#c9d6ff', undefined, 1));
    const coat = new Mesh(new SphereGeometry(1.004, 64, 48, 0, 2 * Math.PI, EDGE, Math.PI - EDGE).rotateX(-Math.PI / 2), glass('#8f86c8', undefined, 0.85));
    this.bubbles.renderOrder = 3; pane.renderOrder = coat.renderOrder = 5;
    this.group.add(ring, ink, this.die, this.bubbles, pane, coat);
  }

  /** Every face of the die gets an answer that stands on its base, and is remembered the way round it is read. */
  private print(): void {
    const { geometry } = this.die, p = geometry.attributes.position as BufferAttribute, uv = new Float32Array(p.count * 2), CELL = 256, TALL = CELL * 0.866;
    const sheet = picture(CELL * 5, CELL * 4, (c) => {
      c.fillStyle = '#2f4dff'; c.fillRect(0, 0, CELL * 5, CELL * 4);
      c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle';
      ANSWERS.forEach((lines, i) => {
        const x = (i % 5) * CELL, y = Math.floor(i / 5) * CELL + CELL, words = lines.map((w) => w.toUpperCase());
        const shine = c.createRadialGradient(x + CELL / 2, y - TALL / 3, 10, x + CELL / 2, y - TALL / 3, CELL * 0.55);
        shine.addColorStop(0, '#3f63ff'); shine.addColorStop(1, '#1c2fd0');
        c.fillStyle = shine; c.fillRect(x, y - CELL, CELL, CELL);
        c.strokeStyle = '#9db4ff'; c.lineWidth = 7; c.beginPath(); c.moveTo(x, y); c.lineTo(x + CELL, y); c.lineTo(x + CELL / 2, y - TALL); c.closePath(); c.stroke();
        c.fillStyle = '#ffffff';
        // As big as the lines fit between the slanting sides.
        for (let size = 92; size > 20; size -= 2) {
          c.font = `850 ${size}px "Sofia Sans Extra Condensed Variable", sans-serif`;
          const step = size * 0.86, foot = y - 22 - (words.length === 1 ? 18 : 0), top = foot - step * words.length;
          if (!words.every((w, k) => c.measureText(w).width < ((top + step * k + size * 0.12 - (y - TALL)) / TALL) * CELL - 26)) continue;
          words.forEach((w, k) => c.fillText(w, x + CELL / 2, top + step * (k + 0.5)));
          break;
        }
      });
    });
    const v = [new Vector3(), new Vector3(), new Vector3()];
    for (let i = 0; i < 20; i++) {
      const col = i % 5, row = Math.floor(i / 5);
      v.forEach((q, k) => q.fromBufferAttribute(p, i * 3 + k));
      const out = v[0].clone().add(v[1]).add(v[2]).normalize(), up = v[2].clone().sub(v[0].clone().lerp(v[1], 0.5)).normalize(), side = up.clone().cross(out);
      const right = v[1].clone().sub(v[0]).dot(side) > 0;
      [[right ? 0 : 1, 0], [right ? 1 : 0, 0], [0.5, 0.866]].forEach(([a, b], k) => { uv[(i * 3 + k) * 2] = (col + a) / 5; uv[(i * 3 + k) * 2 + 1] = 1 - (row + 1 - b) / 4; });
      // Turned so that this face looks out of the window, which is at -z, with its top up.
      const from = new Matrix4().makeBasis(side, up, out), to = new Matrix4().makeBasis(new Vector3(-1, 0, 0), new Vector3(0, 1, 0), new Vector3(0, 0, -1));
      this.faces.push(new Quaternion().setFromRotationMatrix(to.multiply(from.transpose())));
    }
    geometry.setAttribute('uv', new BufferAttribute(uv, 2));
    this.die.material.uniforms.uMap.value = sheet;
  }

  /** The answer, once it can be read. */
  get says(): string { return this.calm > 1.5 ? ANSWERS[this.answer].join(' ') : ''; }

  update(dt: number, down: Vector3, spin: Vector3, shake: number): void {
    this.clock += dt;
    const { die, tumble } = this, hard = shake > HARD || spin.length() > WHIRL;
    this.stir = Math.min(1, this.stir * Math.exp(-dt / 0.7) + (shake * 5 + (spin.length() > WHIRL ? 2 : 0)) * dt);
    Q.copy(this.group.quaternion).invert();
    const g = G.copy(down).applyQuaternion(Q);
    if (hard) {
      this.calm = 0; this.answer = -1;
      tumble.add(A.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(90 * dt)).clampLength(0, 11);
    } else if (this.calm >= 0) {
      const was = this.calm;
      this.calm += dt;
      if (was < 0.35 && this.calm >= 0.35) {
        // Settled: one of the other answers comes up, and the window turns to whoever asked.
        this.answer = Math.floor(Math.random() * ANSWERS.length);
        this.turnTo = SHOW;
      }
    }
    if (this.answer < 0) {
      tumble.multiplyScalar(Math.exp(-dt * 0.9));
      const s = tumble.length();
      if (s > 0.01) die.quaternion.premultiply(T.setFromAxisAngle(A.copy(tumble).divideScalar(s), s * dt)).normalize();
      const k = 1 - Math.exp(-dt * 5);
      die.position.lerp(A.set(g.x * 0.08, g.y * 0.08, DEEP), k);
    } else {
      tumble.set(0, 0, 0);
      // It rises slowly, sways, and leans with the ball.
      const rise = 1 - Math.exp(-dt * Math.min(3.4, this.calm * 2.2)), sway = 0.07 * Math.exp(-this.calm * 0.35) + 0.012;
      T.copy(this.faces[this.answer]);
      T.premultiply(R.setFromAxisAngle(A.set(0, 0, 1), Math.sin(this.clock * 1.7) * sway + Math.max(-0.3, Math.min(0.3, g.x * 0.35))));
      T.premultiply(R.setFromAxisAngle(A.set(1, 0, 0), Math.sin(this.clock * 1.3) * sway * 0.6));
      die.quaternion.slerp(T, rise);
      die.position.lerp(A.set(-g.x * 0.03, -0.035 + 0.01 * Math.sin(this.clock * 1.1), NEAR + 0.012 * Math.sin(this.clock * 1.5)), rise * 0.8);
    }
    die.updateMatrix();

    this.rising.forEach((b, i) => {
      if (b.life <= 0 && this.random() < this.stir * dt * 9) {
        const a = this.random() * 2 * Math.PI, d = Math.sqrt(this.random()) * 0.5;
        b.p.set(Math.cos(a) * d, Math.sin(a) * d, PANE + 0.04 + this.random() * 0.12); b.life = 0.8 + this.random() * 1.6; b.size = 0.3 + this.random() * 0.9;
      }
      if (b.life > 0) {
        b.life -= dt;
        b.p.x -= g.x * dt * 0.35 * b.size; b.p.y -= g.y * dt * 0.35 * b.size;
        if (Math.hypot(b.p.x, b.p.y) > WINDOW - 0.05) b.life = Math.min(b.life, 0);
      }
      const s = b.life > 0 ? b.size * Math.min(1, b.life * 4) : 0;
      this.bubbles.setMatrixAt(i, M.makeScale(s, s, s).setPosition(b.p));
    });
    this.bubbles.instanceMatrix.needsUpdate = true;
  }
}
const A = new Vector3(), G = new Vector3(), Q = new Quaternion(), T = new Quaternion(), R = new Quaternion(), M = new Matrix4();

/** The die comes out of the dark as it nears the window. */
const dieLook = () => new ShaderMaterial({
  uniforms: { uMap: { value: null }, uIn: { value: new Matrix4() } },
  vertexShader: 'uniform mat4 uIn; varying vec2 vU; varying float vZ; varying vec3 vN; void main(){ vU = uv; vZ = (uIn * vec4(position, 1.0)).z; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: /* glsl */ `
uniform sampler2D uMap; varying vec2 vU; varying float vZ; varying vec3 vN;
void main() {
  vec3 c = texture2D(uMap, vU).rgb * (0.62 + 0.38 * max(0.0, dot(normalize(vN), normalize(vec3(-0.35, 0.5, 0.9)))));
  float murk = 1.0 - exp(-max(0.0, vZ - ${(PANE + 0.03).toFixed(3)}) * 8.5);
  gl_FragColor = vec4(mix(c, vec3(0.006, 0.012, 0.09), murk), 1.0);
  #include <colorspace_fragment>
}`,
});
