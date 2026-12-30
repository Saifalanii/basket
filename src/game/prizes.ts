import { BALL_R } from '../physics/dimensions.ts';

export type PrizeKind = 'coin' | 'clock' | 'star' | 'gift';
export interface Prize {
  id: number;
  kind: PrizeKind;
  x: number; y: number;
  /** Seconds until it goes away. */
  left: number;
}
export const PRIZE_SECONDS = 3;
/** How long a prize stays. */
export const PRIZE_STAYS = 8;
/** Half its height, and how deep in the room it hangs: where a rising shot goes past. */
export const PRIZE_R = 0.17;
export const PRIZE_Z = -0.82;

/** Beside the board, where a straight shot never comes and one aimed a little sideways does. */
const SPOTS: [x: number, y: number][] = [[-0.6, 0.75], [0.6, 0.75], [-0.56, 1.2], [0.56, 1.2]];
/** One of these comes up at random; the gift is the rare one. */
const BAG: PrizeKind[] = ['coin', 'coin', 'coin', 'clock', 'clock', 'clock', 'star', 'star', 'star', 'gift'];
const FIRST = 2.5;
const GAP = [3, 6];

/** The prizes in the air during a round of Power Play. */
export class PrizeBox {
  readonly all: Prize[] = [];
  private wait = FIRST;
  private made = 0;
  private readonly random: () => number;

  constructor(random: () => number) { this.random = random; }

  clear(): void { this.all.length = 0; this.wait = FIRST; }

  tick(dt: number, rain: boolean): void {
    for (let i = this.all.length - 1; i >= 0; i--) if ((this.all[i].left -= dt) <= 0) this.all.splice(i, 1);
    if (this.all.length >= (rain ? 2 : 1)) return;
    if ((this.wait -= dt) > 0) return;
    this.wait = (GAP[0] + this.random() * (GAP[1] - GAP[0])) / (rain ? 2 : 1);
    const free = SPOTS.filter(([x]) => !this.all.some((p) => Math.sign(p.x) === Math.sign(x)));
    const [x, y] = free[Math.floor(this.random() * free.length)];
    this.all.push({ id: ++this.made, kind: BAG[Math.floor(this.random() * BAG.length)], x, y, left: PRIZE_STAYS });
  }

  /** The prize that a ball here touches. Depth is hard to judge on a screen, so it counts for little. */
  touched(at: { x: number; y: number; z: number }): Prize | null {
    return this.all.find((p) => Math.hypot(at.x - p.x, at.y - p.y, (at.z - PRIZE_Z) * 0.25) < BALL_R + PRIZE_R * 0.9) ?? null;
  }

  take(prize: Prize): boolean {
    const i = this.all.indexOf(prize);
    if (i >= 0) this.all.splice(i, 1);
    return i >= 0;
  }
}
