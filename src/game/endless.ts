import { Session, type Award } from './rules.ts';
import type { Basket, Miss } from './shot.ts';

export const LIVES = 5;
/** Baskets before the hoop starts to slide, and between one step up and the next after that. */
export const FIRST_STEP = 3;
const STEP_UP = 4;

/** How far the hoop slides each way, and how long there and back takes. It stays at the last. */
const SLIDES: [reach: number, seconds: number][] = [[0, 0], [0.15, 6], [0.21, 5], [0.26, 4.4], [0.3, 3.8], [0.33, 3.2], [0.33, 2.7]];

/** A few lives and no clock: a miss costs one, a swish wins one back. Every few baskets the hoop slides further and faster. */
export class EndlessSession extends Session {
  lives = LIVES;

  constructor() { super('endless'); }

  get level(): number { return Math.max(0, Math.floor((this.tally.baskets - FIRST_STEP) / STEP_UP) + 1); }
  get slide(): [reach: number, seconds: number] { return SLIDES[Math.min(this.level, SLIDES.length - 1)]; }

  override basket(b: Basket): Award | null {
    const before = this.level;
    const award = super.basket(b);
    if (!award) return null;
    this.score = this.tally.baskets; // every basket is one, however it went in
    award.points = 1;
    if (b.kind === 'swish' && this.lives < LIVES) { this.lives++; award.life = true; }
    // Once it is at its fastest there is nothing more to announce.
    if (this.level > before && this.level < SLIDES.length) award.faster = this.level;
    return award;
  }

  override miss(m: Miss): void {
    if (this.over || !this.inFlight) return;
    super.miss(m);
    if (--this.lives <= 0) this.over = true;
  }
}
