import { DataTexture, LinearFilter, RedFormat, UnsignedByteType } from 'three';

const W = 112, H = 240;
/** How wide a finger wipes, in screen widths, and how much of that is a clean edge. */
const FINGER = 0.12, SOFT = 0.35;
interface Drip { x: number; y: number; speed: number; left: number }

/** How much the glass is steamed up, spot by spot, and what wipes it clean. Places are 0 to 1, from the lower left. */
export class Fog {
  readonly cells = new Float32Array(W * H);
  readonly texture = new DataTexture(new Uint8Array(W * H), W, H, RedFormat, UnsignedByteType);
  /** Anything there to be seen. */
  any = false;
  /** Height of the screen over its width. */
  shape = 2;
  private drips: Drip[] = [];

  constructor() {
    this.texture.minFilter = this.texture.magFilter = LinearFilter;
    this.texture.unpackAlignment = 1;
  }

  /** The same all over: 0 is clear. */
  fill(amount: number): void { this.cells.fill(amount); this.drips = []; this.any = amount > 0; this.show(); }

  at(x: number, y: number): number { return this.cells[Math.min(H - 1, Math.floor(y * H)) * W + Math.min(W - 1, Math.floor(x * W))]; }

  /** `growth` is how much more there is after a second. Below zero it clears up. */
  update(dt: number, growth: number): void {
    if (!this.any && growth <= 0) return;
    const more = growth * dt, { cells } = this;
    let top = 0;
    for (let i = 0; i < cells.length; i++) { const v = Math.max(0, Math.min(1, cells[i] + more)); cells[i] = v; if (v > top) top = v; }
    this.any = top > 0;
    // Water that a finger pushed together runs down.
    for (const d of this.drips) {
      const y = d.y - d.speed * dt;
      this.wipe(d.x, d.y, d.x, y, 0.016);
      d.y = y; d.left -= d.speed * dt;
    }
    this.drips = this.drips.filter((d) => d.left > 0 && d.y > 0);
    this.show();
  }

  /** Clean the glass from one place to another. Returns whether there was anything to clean. */
  wipe(ax: number, ay: number, bx: number, by: number, radius = FINGER): boolean {
    let gone = 0;
    const { cells, shape } = this, dx = bx - ax, dy = (by - ay) * shape, long = dx * dx + dy * dy;
    const x0 = Math.max(0, Math.floor((Math.min(ax, bx) - radius) * W)), x1 = Math.min(W - 1, Math.ceil((Math.max(ax, bx) + radius) * W));
    const y0 = Math.max(0, Math.floor((Math.min(ay, by) - radius / shape) * H)), y1 = Math.min(H - 1, Math.ceil((Math.max(ay, by) + radius / shape) * H));
    for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) {
      const px = (i + 0.5) / W - ax, py = ((j + 0.5) / H - ay) * shape;
      const t = long > 0 ? Math.max(0, Math.min(1, (px * dx + py * dy) / long)) : 0;
      const d = Math.hypot(px - dx * t, py - dy * t) / radius;
      if (d < 1) { const k = j * W + i, was = cells[k]; cells[k] = Math.min(was, Math.max(0, (d - 1 + SOFT) / SOFT)); gone += was - cells[k]; }
    }
    return gone > 4;
  }

  /** The finger leaves the glass here. */
  drip(x: number, y: number, random: () => number = Math.random): void {
    for (let i = 0; i < 2; i++) this.drips.push({ x: x + (random() - 0.5) * FINGER * 1.2, y, speed: 0.10 + 0.16 * random(), left: 0.08 + 0.22 * random() });
  }

  private show(): void {
    const { data } = this.texture.image, { cells } = this;
    for (let i = 0; i < cells.length; i++) data![i] = cells[i] * 255;
    this.texture.needsUpdate = true;
  }
}
