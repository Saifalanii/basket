import type { Basket } from './shot.ts';
import { Session, type Award } from './rules.ts';

/** The glass breaks at this many cracks. */
export const PANES = 3;
/** Hits at this speed crack the glass. */
export const STRONG = 2;
/** One blow often strikes twice, round a corner say. That is still one crack. */
const PAUSE = 0.5;

/**
 * Glass House: the ball never stops bouncing and there is no clock. Hard hits crack the glass and
 * a swish mends one crack. The last crack brings it all down, and from then on the ball can fall
 * off the trampoline, which ends the game.
 */
export class GlassSession extends Session {
  cracks = 0;
  private last = -1;

  constructor() { super('glass'); }

  /** The glass is gone. */
  get broken(): boolean { return this.cracks >= PANES; }

  hit(speed: number): 'crack' | 'smash' | null {
    if (this.over || this.broken || speed < STRONG || this.elapsed - this.last < PAUSE) return null;
    this.last = this.elapsed;
    this.cracks++;
    return this.broken ? 'smash' : 'crack';
  }

  /** The ball went over the edge. */
  fell(): void { this.over = true; }

  override basket(b: Basket): Award | null {
    const { broken } = this;
    const award = super.basket(b);
    if (award && b.kind === 'swish' && this.cracks > 0 && !broken) { this.cracks--; award.mended = true; }
    return award;
  }
}
