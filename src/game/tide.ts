import type { Basket, Miss } from './shot.ts';
import { Session, type Award } from './rules.ts';

/** Seconds the water takes from the bottom to the net: at first, and at its fastest. */
const SLOWEST = 18, FASTEST = 2.2;
/** Each basket makes it this much quicker. */
const HOTTER = 0.945;
/** How far a miss makes it leap. */
export const LEAP = 0.14;
/** The share of the way that a basket pushes it back down. */
export const PUSH = { basket: 0.26, swish: 0.42 };

/**
 * High Tide: the ball never stops bouncing on the water, and the water rises towards the hoop. Every
 * basket pushes it down, a miss makes it leap, and it climbs faster each time.
 */
export class TideSession extends Session {
  /** 0 at the bottom, 1 when it is just under the net. */
  water = 0;
  /** The hoop has gone under. */
  drowned = false;

  constructor() { super('glass'); }

  private get climb(): number { return Math.max(FASTEST, SLOWEST * HOTTER ** this.tally.baskets); }
  /** Seconds until the water is there. */
  get left(): number { return (1 - this.water) * this.climb; }

  override tick(dt: number): void {
    super.tick(dt);
    if (this.over) return;
    this.water = Math.min(1, this.water + dt / this.climb);
    this.reach();
  }

  /** It waits for a ball in the air, which can still save the game. */
  private reach(): void { if (this.water >= 1 && !this.inFlight) this.drowned = this.over = true; }

  override basket(b: Basket): Award | null {
    const saved = this.water >= 1;
    const award = super.basket(b);
    if (!award) return null;
    this.water = Math.max(0, this.water - (b.kind === 'swish' ? PUSH.swish : PUSH.basket));
    if (saved) award.saved = true;
    return award;
  }

  override miss(m: Miss): void {
    if (this.over || !this.inFlight) return;
    super.miss(m);
    this.water = Math.min(1, this.water + LEAP);
    this.reach();
  }

  override takeBack(): void { super.takeBack(); this.reach(); }
}
