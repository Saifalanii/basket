import type { Basket } from './shot.ts';
import { Session, type Award } from './rules.ts';

/** The glass breaks at this many cracks. */
export const PANES = 4;
/** Hits at this speed crack fresh glass. Each point scored weakens it, down to the least. */
const STRONG = 4;
const WEAKER = 0.04;
const WEAKEST = 2;
/** One blow often strikes twice, round a corner say. That is still one crack. */
const PAUSE = 0.5;

/**
 * Glass House: the ball never stops bouncing and there is no clock. Hard hits crack the glass,
 * a swish mends one crack, and the last crack brings it all down.
 */
export class GlassSession extends Session {
  cracks = 0;
  private last = -1;

  constructor() { super('glass'); }

  /** Speed at which a hit cracks the glass now. */
  get limit(): number { return Math.max(WEAKEST, STRONG - this.score * WEAKER); }

  hit(speed: number): 'crack' | 'smash' | null {
    if (this.over || speed < this.limit || this.elapsed - this.last < PAUSE) return null;
    this.last = this.elapsed;
    this.cracks++;
    if (this.cracks < PANES) return 'crack';
    this.over = true;
    return 'smash';
  }

  override basket(b: Basket): Award | null {
    const award = super.basket(b);
    if (award && b.kind === 'swish' && this.cracks > 0) { this.cracks--; award.mended = true; }
    return award;
  }
}
