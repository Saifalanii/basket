import { Session } from './rules.ts';

/** The glass breaks at this many cracks. */
export const PANES = 3;
/** Hits at this speed crack new glass. It gets thinner with every basket, down to the second. */
export const STRONG = 3.4;
const THINNEST = 2.2, THINNER = 0.97;
/** One blow often strikes twice, round a corner say. That is still one crack. */
const PAUSE = 0.5;

/** Shatter: a case of thin glass, and no clock. Hard hits crack it, and at the last crack everything comes down and the game is over. */
export class ShatterSession extends Session {
  cracks = 0;
  private last = -1;

  constructor() { super('smash'); }

  /** The glass is gone. */
  get broken(): boolean { return this.cracks >= PANES; }

  /** What the glass still stands. */
  get stands(): number { return Math.max(THINNEST, STRONG * THINNER ** this.tally.baskets); }

  hit(speed: number): 'crack' | 'smash' | null {
    if (this.over || speed < this.stands || this.elapsed - this.last < PAUSE) return null;
    this.last = this.elapsed;
    this.cracks++;
    this.over = this.broken;
    return this.broken ? 'smash' : 'crack';
  }
}
