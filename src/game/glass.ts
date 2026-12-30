import type { Basket, Miss } from './shot.ts';
import { Session, type Award } from './rules.ts';

/** The glass breaks at this many cracks. */
export const PANES = 3;
/** Hits at this speed crack the glass. */
export const STRONG = 3;
/** One blow often strikes twice, round a corner say. That is still one crack. */
const PAUSE = 0.5;

/** Seconds the lava takes from the bottom to the trampoline: at first, and at its fastest. */
const SLOWEST = 18, FASTEST = 2.2;
/** Each basket makes it this much quicker. */
const HOTTER = 0.955;
/** How far it leaps when the ball lands in it. */
export const BURN = 0.25;
/** The share of the way that a basket pushes it back down. */
export const PUSH = { basket: 0.3, swish: 0.5 };

/**
 * Glass House: the ball never stops bouncing and the lava rises towards it. Every basket pushes
 * the lava down, and it climbs faster each time. A ball that misses the trampoline is thrown back,
 * but the lava leaps up. Hard hits break the glass. From then on points count double, and a ball
 * in the lava is lost.
 */
export class GlassSession extends Session {
  cracks = 0;
  /** 0 at the bottom, 1 when it reaches the trampoline. */
  lava = 0;
  /** The lava got there, rather than the ball falling off. */
  drowned = false;
  private last = -1;

  constructor() { super('glass'); }

  /** The glass is gone. */
  get broken(): boolean { return this.cracks >= PANES; }

  private get climb(): number { return Math.max(FASTEST, SLOWEST * HOTTER ** this.tally.baskets); }
  /** Seconds until the lava is there. */
  get left(): number { return (1 - this.lava) * this.climb; }

  override tick(dt: number): void {
    super.tick(dt);
    if (this.over) return;
    this.lava = Math.min(1, this.lava + dt / this.climb);
    this.reach();
  }

  /** It waits for a ball in the air, which can still save the game. */
  private reach(): void { if (this.lava >= 1 && !this.inFlight) this.drowned = this.over = true; }

  hit(speed: number): 'crack' | 'smash' | null {
    if (this.over || this.broken || speed < STRONG || this.elapsed - this.last < PAUSE) return null;
    this.last = this.elapsed;
    this.cracks++;
    return this.broken ? 'smash' : 'crack';
  }

  /** The ball is in the lava. Inside whole glass that throws it back, and the lava leaps up. True if play goes on. */
  burnt(): boolean {
    if (this.over) return false;
    if (this.broken) { this.over = true; return false; }
    this.lava = Math.min(1, this.lava + BURN);
    this.reach();
    return !this.over;
  }

  override basket(b: Basket): Award | null {
    const saved = this.lava >= 1;
    const award = super.basket(b);
    if (!award) return null;
    this.lava = Math.max(0, this.lava - (b.kind === 'swish' ? PUSH.swish : PUSH.basket));
    if (saved) award.saved = true;
    return award;
  }

  override miss(m: Miss): void { super.miss(m); this.reach(); }
  override takeBack(): void { super.takeBack(); this.reach(); }

  protected override pay(points: number): { points: number; coins: number; doubled?: boolean } {
    return this.broken ? { points: points * 2, coins: 0, doubled: true } : { points, coins: 0 };
  }
}
