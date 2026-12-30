import type { Basket, Miss } from './shot.ts';
import { Session, type Award } from './rules.ts';

/** Seconds the water takes from the bottom to the diving board: at first, and at its fastest. */
const SLOWEST = 18, FASTEST = 2.2;
/** Each basket makes it this much quicker. */
const HOTTER = 0.955;
/** How far it leaps when the ball lands in it. */
export const LEAP = 0.25;
/** The share of the way that a basket pushes it back down. */
export const PUSH = { basket: 0.3, swish: 0.5 };

/**
 * High Tide: the ball never stops bouncing on its diving board, and the water rises towards it. Every
 * basket pushes the water down, and it climbs faster each time. A ball that misses the board is
 * thrown back, but the water leaps up.
 */
export class TideSession extends Session {
  /** 0 at the bottom, 1 when it reaches the diving board. */
  water = 0;
  /** The water got there, rather than the ball falling off. */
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

  /** The ball is in the water, which throws it back and leaps up. True if play goes on. */
  overboard(): boolean {
    if (this.over) return false;
    this.water = Math.min(1, this.water + LEAP);
    this.reach();
    return !this.over;
  }

  override basket(b: Basket): Award | null {
    const saved = this.water >= 1;
    const award = super.basket(b);
    if (!award) return null;
    this.water = Math.max(0, this.water - (b.kind === 'swish' ? PUSH.swish : PUSH.basket));
    if (saved) award.saved = true;
    return award;
  }

  override miss(m: Miss): void { super.miss(m); this.reach(); }
  override takeBack(): void { super.takeBack(); this.reach(); }
}
