/** Seconds that one long recording takes to give way to the next. */
export const CROSS = 1.8;

/**
 * Brings a sound in or out. Two that cross are together as loud as either alone, and one that turns round
 * halfway goes on from where it is. Nothing else may touch this volume.
 */
export class Fade {
  private readonly param: AudioParam;
  private from = 0;
  private to = 0;
  private start = 0;
  private seconds = 0;

  constructor(param: AudioParam) { this.param = param; param.value = 0; }

  /** How far in it is, 0 to 1. */
  at(now: number): number {
    if (this.seconds <= 0) return this.to;
    return this.from + (this.to - this.from) * Math.min(1, Math.max(0, (now - this.start) / this.seconds));
  }

  /** Go all the way in (1) or out (0). Gives the seconds that takes. */
  go(to: 0 | 1, now: number, whole = CROSS): number {
    this.from = this.at(now);
    this.to = to;
    this.start = now;
    this.seconds = whole * Math.abs(to - this.from);
    this.param.cancelScheduledValues(now);
    this.param.setValueAtTime(loud(this.seconds > 0 ? this.from : to), now);
    if (this.seconds > 0) for (let i = 1; i <= STEPS; i++) this.param.linearRampToValueAtTime(loud(this.from + (to - this.from) * (i / STEPS)), now + this.seconds * (i / STEPS));
    return this.seconds;
  }
}
const STEPS = 16;
const loud = (k: number) => Math.sin(k * Math.PI / 2);
