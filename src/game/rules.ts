import type { Basket, Miss, ShotKind } from './shot.ts';

export type ModeId = 'classic' | 'power' | 'glass' | 'smash' | 'endless' | 'precision' | 'challenge' | 'practice';

export const MODES: { id: ModeId; name: string; line: string }[] = [
  { id: 'classic', name: 'Classic', line: '60 seconds. A swish gives 1 second more.' },
  { id: 'power', name: 'Power Play', line: 'Score before time runs out. Buy power-ups.' },
  { id: 'glass', name: 'High Tide', line: 'The water rises. Score to push it down.' },
  { id: 'smash', name: 'Shatter', line: 'Score before the glass breaks.' },
  { id: 'endless', name: 'Moving Target', line: '5 lives, and the hoop moves.' },
  { id: 'precision', name: 'Precision', line: 'Ten shots. Swish 3, backboard 2, rim 1.' },
  { id: 'challenge', name: 'Challenge', line: 'Reach a goal. Win backboards and hoops.' },
];

export interface Tally {
  attempts: number; baskets: number;
  swish: number; rim: number; bank: number; lucky: number;
}

export interface Challenge {
  id: string;
  name: string;
  goal: string;
  target: number;
  seconds?: number;
  shots?: number;
  measure: (s: Session) => number;
}

/** Each wins a backboard, a hoop or a net: see `win` in render/themes.ts and progress.ts. */
export const CHALLENGES: Challenge[] = [
  { id: 'warm-up', name: 'Warm-up', goal: '3 baskets in 45 seconds', target: 3, seconds: 45, measure: (s) => s.tally.baskets },
  { id: 'untouched', name: 'Untouched', goal: '1 swish in 5 shots', target: 1, shots: 5, measure: (s) => s.tally.swish },
  { id: 'soft-hands', name: 'Soft hands', goal: '3 swishes in 60 seconds', target: 3, seconds: 60, measure: (s) => s.tally.swish },
  { id: 'high-five', name: 'High five', goal: '5 baskets in a row', target: 5, seconds: 90, measure: (s) => s.streak },
  { id: 'off-the-glass', name: 'Off the board', goal: '2 shots off the board', target: 2, seconds: 90, measure: (s) => s.tally.bank + s.boardLucky },
  { id: 'back-to-back', name: 'Back to back', goal: '3 swishes in a row', target: 3, seconds: 90, measure: (s) => s.swishRun },
  { id: 'rush-hour', name: 'Rush hour', goal: '8 baskets in 30 seconds', target: 8, seconds: 30, measure: (s) => s.tally.baskets },
  { id: 'no-mistakes', name: 'No mistakes', goal: '10 shots, 10 baskets', target: 10, shots: 10, measure: (s) => s.tally.baskets },
  { id: 'rattle', name: 'Rattle it in', goal: '5 off the rim in 60 seconds', target: 5, seconds: 60, measure: (s) => s.tally.rim },
  { id: 'one-of-each', name: 'One of each', goal: '1 swish, 1 rim, 1 board', target: 3, seconds: 90,
    measure: (s) => Math.min(1, s.tally.swish) + Math.min(1, s.tally.rim) + Math.min(1, s.tally.bank + s.boardLucky) },
  { id: 'last-second', name: 'Last second', goal: 'Shoot in time, score after zero', target: 1, seconds: 12, measure: (s) => s.buzzerBeaters },
  { id: 'quick-start', name: 'Quick start', goal: 'Your first 3 shots must score', target: 3, shots: 3, measure: (s) => s.tally.baskets },
  { id: 'big-score', name: 'Big score', goal: '30 points in 45 seconds', target: 30, seconds: 45, measure: (s) => s.score },
  { id: 'silky', name: 'Silky', goal: '3 swishes in 10 shots', target: 3, shots: 10, measure: (s) => s.tally.swish },
  { id: 'carpenter', name: 'Carpenter', goal: '3 off the board in 2 minutes', target: 3, seconds: 120, measure: (s) => s.tally.bank + s.boardLucky },
  { id: 'sprint', name: 'Sprint', goal: '6 baskets in 20 seconds', target: 6, seconds: 20, measure: (s) => s.tally.baskets },
  { id: 'five-clean', name: 'Five clean', goal: '5 swishes in 12 shots', target: 5, shots: 12, measure: (s) => s.tally.swish },
  { id: 'rim-run', name: 'Rim run', goal: '8 off the rim in 90 seconds', target: 8, seconds: 90, measure: (s) => s.tally.rim },
  { id: 'two-each', name: 'Two of each', goal: '2 swishes, 2 rim, 2 board', target: 6, seconds: 150,
    measure: (s) => Math.min(2, s.tally.swish) + Math.min(2, s.tally.rim) + Math.min(2, s.tally.bank + s.boardLucky) },
  { id: 'long-minute', name: 'Long minute', goal: '50 points in 60 seconds', target: 50, seconds: 60, measure: (s) => s.score },
  { id: 'ten-straight', name: 'Ten straight', goal: '10 baskets in a row', target: 10, seconds: 150, measure: (s) => s.streak },
  { id: 'fifteen', name: 'Fifteen straight', goal: '15 baskets in a row', target: 15, seconds: 210, measure: (s) => s.streak },
  { id: 'lucky-day', name: 'Lucky day', goal: '2 lucky bounces in 2 minutes', target: 2, seconds: 120, measure: (s) => s.tally.lucky },
  { id: 'one-shot', name: 'One shot', goal: '1 shot, and it must be a swish', target: 1, shots: 1, measure: (s) => s.tally.swish },
  { id: 'turbo', name: 'Turbo', goal: '12 baskets in 40 seconds', target: 12, seconds: 40, measure: (s) => s.tally.baskets },
  { id: 'window', name: 'Window shopping', goal: '5 off the board in 2 minutes', target: 5, seconds: 120, measure: (s) => s.tally.bank + s.boardLucky },
  { id: 'silk-road', name: 'Silk road', goal: '5 swishes in a row', target: 5, seconds: 150, measure: (s) => s.swishRun },
  { id: 'three-each', name: 'Three of each', goal: '3 swishes, 3 rim, 3 board', target: 9, seconds: 200,
    measure: (s) => Math.min(3, s.tally.swish) + Math.min(3, s.tally.rim) + Math.min(3, s.tally.bank + s.boardLucky) },
  { id: 'sharp-fifteen', name: 'Sharp fifteen', goal: '13 baskets in 15 shots', target: 13, shots: 15, measure: (s) => s.tally.baskets },
  { id: 'marathon', name: 'Marathon', goal: '100 points in 2 minutes', target: 100, seconds: 120, measure: (s) => s.score },
];

export interface Award {
  points: number;
  kind: ShotKind;
  streak: number; heat: number;
  bonusSeconds: number;
  buzzer: boolean;
  /** Power Play only. */
  coins: number;
  doubled?: boolean;
  tripled?: boolean;
  /** The same shot had hit a prize, which now counts twice. */
  again?: { coins?: number; seconds?: number; star?: boolean };
  /** High Tide: the water was there, and this basket pushed it back. */
  saved?: boolean;
  /** Endless: this basket won a life back, or made the hoop slide faster. */
  life?: boolean;
  faster?: number;
  /** Power Play: the one swish that wins the round. */
  dared?: boolean;
  /** Shatter: this basket made the ring narrower. */
  narrower?: boolean;
}

export const SWISH_SECONDS = 1;
export const PRECISION_SHOTS = 10;

/** One round. Pure rules: no rendering, no timers of its own. */
export class Session {
  readonly mode: ModeId;
  readonly challenge: Challenge | null;
  readonly tally: Tally = { attempts: 0, baskets: 0, swish: 0, rim: 0, bank: 0, lucky: 0 };
  score = 0;
  streak = 0;
  /** Climbs with each basket in a row, twice as fast for swishes. */
  heat = 0;
  bestStreak = 0;
  swishRun = 0;
  boardLucky = 0;
  /** Baskets while lightning had the hoop charged. */
  charged = 0;
  buzzerBeaters = 0;
  /** The very first shot went in. */
  opened = false;
  elapsed = 0;
  timeLeft: number | null = null;
  shotsLeft: number | null = null;
  /** Time is up, but a ball in the air is still allowed to drop. */
  overtime = false;
  over = false;
  won = false;
  /** Between two rounds of Power Play: nothing counts. */
  resting = false;
  protected inFlight = false;

  constructor(mode: ModeId, challenge: Challenge | null = null) {
    this.mode = mode;
    this.challenge = challenge;
    if (mode === 'classic') this.timeLeft = 60;
    if (mode === 'precision') this.shotsLeft = PRECISION_SHOTS;
    if (challenge?.seconds) this.timeLeft = challenge.seconds;
    if (challenge?.shots) this.shotsLeft = challenge.shots;
  }

  /** `dt` is game time, so slow motion never costs the player seconds. */
  tick(dt: number): void {
    if (this.over || this.resting) return;
    this.elapsed += dt;
    if (this.timeLeft === null || this.overtime) return;
    this.timeLeft = Math.max(0, this.timeLeft - dt);
    if (this.timeLeft === 0) {
      if (this.inFlight) this.overtime = true;
      else this.over = true;
    }
  }

  /** False when the shot may not count (no shots or time left). */
  attempt(): boolean {
    if (this.over || this.resting || this.overtime || this.shotsLeft === 0) return false;
    this.tally.attempts++;
    this.inFlight = true;
    if (this.shotsLeft !== null) this.shotsLeft--;
    return true;
  }

  /** The last attempt turned out to be the start of a shake: take it back. */
  takeBack(): void {
    if (!this.inFlight) return;
    this.inFlight = false;
    this.tally.attempts--;
    if (this.shotsLeft !== null) this.shotsLeft++;
    if (this.overtime) this.over = true;
  }

  /**
   * Shaken in rather than shot. A bonus point against the clock, and only fun elsewhere:
   * it is never a shot, so it neither builds nor breaks a streak.
   */
  shakenIn(): number | null {
    if (this.over || this.resting || this.overtime) return null;
    const points = this.mode === 'classic' ? 1 : 0;
    this.score += points;
    return points;
  }

  basket(b: Basket): Award | null {
    if (this.over || !this.inFlight) return null;
    this.inFlight = false;
    this.tally.baskets++;
    if (this.tally.attempts === 1) this.opened = true;
    this.tally[b.kind]++;
    if (b.kind === 'lucky' && b.boardHits > 0) this.boardLucky++;
    this.streak++;
    this.heat += b.kind === 'swish' ? 2 : 1;
    this.swishRun = b.kind === 'swish' ? this.swishRun + 1 : 0;
    this.bestStreak = Math.max(this.bestStreak, this.streak);

    let points: number;
    let bonusSeconds = 0;
    if (this.mode === 'precision') points = b.kind === 'swish' ? 3 : b.kind === 'bank' ? 2 : 1;
    else {
      const base = b.kind === 'swish' ? 3 : 2;
      points = base + Math.min(3, Math.floor((this.streak - 1) / 3));
      if (this.mode === 'classic' && b.kind === 'swish' && !this.overtime) {
        bonusSeconds = SWISH_SECONDS;
        this.timeLeft = Math.min(99, this.timeLeft! + bonusSeconds);
      }
    }
    const paid = this.pay(points);
    this.score += paid.points;
    const buzzer = this.overtime;
    if (buzzer) this.buzzerBeaters++;
    this.settle();
    return { ...paid, kind: b.kind, streak: this.streak, heat: this.heat, bonusSeconds, buzzer };
  }

  miss(_: Miss): void {
    if (this.over || !this.inFlight) return;
    this.inFlight = false;
    this.streak = 0;
    this.heat = 0;
    this.swishRun = 0;
    this.settle();
  }

  /** Endless rounds end when the player says so. */
  finish(): void { this.over = true; }

  /** What a basket brings in the end. */
  protected pay(points: number): { points: number; coins: number; doubled?: boolean } { return { points, coins: 0 }; }

  protected settle(): void {
    if (this.challenge && this.challenge.measure(this) >= this.challenge.target) {
      this.won = this.over = true;
    } else if (this.overtime || this.shotsLeft === 0) this.over = true;
  }

  get accuracy(): number { return this.tally.attempts ? this.tally.baskets / this.tally.attempts : 0; }

  /** The number that personal bests are kept for. */
  get result(): number { return this.score; }
}

/** Heat at which the ball catches fire. */
export const FIRE = 3;
