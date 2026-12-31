import { Session } from './rules.ts';

/** The glass breaks at this many cracks. */
export const PANES = 3;
/**
 * A shot that hits this hard cracks new glass. It gets thinner with every basket, down to the second.
 * A simulated careful player lasts about 38 shots, an average one 29, and one who throws wildly 7.
 */
export const STRONG = 3.2;
/** Only this far above the court. Lower down, a ball that was still rolling when it was shot meets the wall at once. */
export const HIGH = 0.9;
const THINNEST = 1.8, THINNER = 0.98;

/**
 * Shatter: a case of thin glass, and no clock. A wild shot cracks it, and at the last crack everything
 * comes down and the game is over. Only shots count: a ball that rolls into the glass because the phone
 * is tilted hits it just as hard, and nobody could line up a shot without that.
 */
export class ShatterSession extends Session {
  cracks = 0;
  /** The last shot that cracked it. However often it bounces, that is one crack. */
  private last = 0;

  constructor() { super('smash'); }

  /** The glass is gone. */
  get broken(): boolean { return this.cracks >= PANES; }

  /** What the glass still stands. */
  get stands(): number { return Math.max(THINNEST, STRONG * THINNER ** this.tally.baskets); }

  hit(speed: number): 'crack' | 'smash' | null {
    if (this.over || !this.inFlight || speed < this.stands || this.last === this.tally.attempts) return null;
    this.last = this.tally.attempts;
    this.cracks++;
    this.over = this.broken;
    return this.broken ? 'smash' : 'crack';
  }
}
