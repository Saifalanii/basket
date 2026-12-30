import type { Basket } from './shot.ts';
import { Session, type Award } from './rules.ts';

/** How far to either side the ball has to roll before the player has the feel of it. */
const ASIDE = 0.3;
export type Step = 'tilt' | 'flick' | 'again' | 'done';

/** The first time: roll the ball, score, and score once more. No clock, no points kept. */
export class PracticeSession extends Session {
  step: Step = 'tilt';
  left = false;
  right = false;

  constructor() { super('practice'); }

  /** Where the ball is, every moment. */
  watch(x: number): void {
    if (this.step !== 'tilt') return;
    if (x < -ASIDE) this.left = true;
    if (x > ASIDE) this.right = true;
    if (this.left && this.right) this.step = 'flick';
  }

  override basket(b: Basket): Award | null {
    const award = super.basket(b);
    if (!award) return null;
    // Somebody who scores before rolling the ball has no need of the rest of that step.
    if (this.step === 'again') { this.step = 'done'; this.over = true; } else this.step = 'again';
    return award;
  }
}
