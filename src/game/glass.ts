import { USUAL_RIM_R } from '../physics/dimensions.ts';
import { Session, type Award } from './rules.ts';
import type { Basket } from './shot.ts';

/** The glass breaks at this many cracks. */
export const PANES = 3;
/**
 * A shot that hits this hard cracks new glass. It gets thinner with every shot, in or not, until a touch
 * is enough: the misses of a player who aims well are soft, and would never crack it otherwise.
 * Simulated, one who scores with 83 of 100 shots lasts about 26 shots, with 57 about 20 and with 27 about 9.
 */
export const STRONG = 3.2;
/** Only this far above the court. Lower down, a ball that was still rolling when it was shot meets the wall at once. */
export const HIGH = 0.9;
const THINNEST = 0.4, THINNER = 0.94;
/** A shot from close to the front may brush it on its way up and still be perfect. Softer than this, that is nothing. */
const BRUSH = 1.8;
/** From this shot on every miss cracks it, whether it touches the glass or not: a steady player hardly ever does. */
export const PAPER = 21;
/**
 * And from this shot on it gives way by itself, at every few shots, in or not. So the game is over after
 * WORN + (PANES - 1) * GIVES shots at the latest, however well somebody plays.
 */
export const WORN = 30;
export const GIVES = 5;

/**
 * The ring gets narrower every few baskets, or someone who aims well would never miss. A higher hoop would not
 * do that: the flick is matched to it, and simulated players scored just as often.
 */
export const NARROWER = 6;
const RINGS = [USUAL_RIM_R, 0.335, 0.32];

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

  private get narrowed(): number { return Math.min(RINGS.length - 1, Math.floor(this.tally.baskets / NARROWER)); }
  /** How wide the ring is now. */
  get ring(): number { return RINGS[this.narrowed]; }

  override basket(b: Basket): Award | null {
    const before = this.narrowed;
    const award = super.basket(b);
    if (award && this.narrowed > before) award.narrower = true;
    return award;
  }

  /** What the glass still stands. The first shot meets it new. */
  get stands(): number { return Math.max(THINNEST, STRONG * THINNER ** Math.max(0, this.tally.attempts - 1)); }

  /** After a basket: the glass may give way by itself. A crack that the same shot has made will do. */
  wear(): 'crack' | 'smash' | null {
    const { attempts } = this.tally;
    if (this.over || attempts < WORN || (attempts - WORN) % GIVES || this.last === attempts) return null;
    return this.crack();
  }

  /** So thin by now that a miss is enough. */
  get paper(): boolean { return this.tally.attempts >= PAPER; }

  hit(speed: number, rising = false): 'crack' | 'smash' | null {
    if (this.over || !this.inFlight || speed < Math.max(this.stands, rising ? BRUSH : 0) || this.last === this.tally.attempts) return null;
    return this.crack();
  }
  private crack(): 'crack' | 'smash' {
    this.last = this.tally.attempts;
    this.cracks++;
    this.over = this.broken;
    return this.broken ? 'smash' : 'crack';
  }
}
