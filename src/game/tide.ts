import type { Basket, Miss } from './shot.ts';
import { Session, type Award } from './rules.ts';

/** Seconds the water takes from the bottom to the net: at first, and at its fastest. */
const SLOWEST = 18, FASTEST = 1;
/** Each basket makes it this much quicker. */
const HOTTER = 0.945;
/** How far a miss makes it leap. */
export const LEAP = 0.14;
/** The share of the way that a basket pushes it back down. */
export const PUSH = { basket: 0.26, swish: 0.42 };
/**
 * What is left of that after each basket. As the water waits for a ball in the air, someone who never misses and
 * shoots again at once could go on for minutes; like this even they last about 70 seconds, and most players 40.
 */
const WEAKER = 0.96;

/**
 * High Tide: the ball lies in the water, and the water rises towards the hoop. Every basket pushes it
 * down, a little less each time. A miss makes it leap, and it climbs faster and faster.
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
    this.water = Math.max(0, this.water - (b.kind === 'swish' ? PUSH.swish : PUSH.basket) * WEAKER ** (this.tally.baskets - 1));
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
