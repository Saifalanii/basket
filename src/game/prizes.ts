import { BALL_R } from '../physics/dimensions.ts';

export type PrizeKind = 'coin' | 'clock' | 'star' | 'gift';
export interface Prize {
  id: number;
  kind: PrizeKind;
  x: number; y: number;
  /** Which of the two heights it is at, and how far along it is in its drift. A gift does not drift. */
  lane?: number;
  phase?: number;
  /** Seconds until it goes away. */
  left: number;
}
export const PRIZE_SECONDS = 5;
/** How long a prize stays. */
export const PRIZE_STAYS = 9;
/** Half its height, and how deep in the room it hangs: where a rising shot goes past. */
export const PRIZE_R = 0.17;
export const PRIZE_Z = -0.82;

/** They drift to and fro above the hoop, across the way of a good shot: with the right moment it takes the prize and scores. */
const LANES = [0.96, 0.59];
const REACH = 0.72;
/** Seconds there and back. */
const DRIFT = 5.6;
/** The gift hangs still beside the board, where only a shot aimed sideways comes: a gamble. */
const GIFT_X = 0.6;
/** One of these comes up at random; the gift is the rare one. */
const BAG: PrizeKind[] = ['coin', 'coin', 'coin', 'clock', 'clock', 'clock', 'star', 'star', 'star', 'gift'];
const FIRST = 2.5;
const GAP = [5.5, 9];

/** The prizes in the air during a round of Power Play. */
export class PrizeBox {
  readonly all: Prize[] = [];
  private wait = FIRST;
  private made = 0;
  private readonly random: () => number;

  constructor(random: () => number) { this.random = random; }

  clear(): void { this.all.length = 0; this.wait = FIRST; }

  tick(dt: number, rain: boolean): void {
    for (const p of this.all) if (p.phase !== undefined) p.x = REACH * Math.cos((p.phase += (dt / DRIFT) * 2 * Math.PI));
    for (let i = this.all.length - 1; i >= 0; i--) if ((this.all[i].left -= dt) <= 0) this.all.splice(i, 1);
    if (this.all.length >= (rain ? 2 : 1)) return;
    if ((this.wait -= dt) > 0) return;
    this.wait = (GAP[0] + this.random() * (GAP[1] - GAP[0])) / (rain ? 2 : 1);
    // Two at a time keep to different heights, so that they never meet.
    const lane = this.all.length ? 1 - this.all[0].lane! : Math.floor(this.random() * LANES.length);
    const right = this.random() < 0.5, kind = BAG[Math.floor(this.random() * BAG.length)], still = kind === 'gift';
    this.all.push({ id: ++this.made, kind, x: (right ? 1 : -1) * (still ? GIFT_X : REACH), y: LANES[lane], left: PRIZE_STAYS, lane, phase: still ? undefined : right ? 0 : Math.PI });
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
