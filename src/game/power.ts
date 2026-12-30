import type { Miss } from './shot.ts';
import { FIRE, Session } from './rules.ts';

export type PowerId = 'time' | 'hot' | 'double' | 'chance' | 'rim' | 'magnet';
export interface Power { id: PowerId; name: string; line: string; price: number }
export const POWERS: Power[] = [
  { id: 'time', name: '+10 seconds', line: 'More time next round', price: 250 },
  { id: 'hot', name: 'Hot start', line: '+2 a basket until you miss', price: 200 },
  { id: 'double', name: 'Double coins', line: 'Every basket pays twice', price: 200 },
  { id: 'chance', name: 'Second chance', line: 'One miss costs you nothing', price: 150 },
  { id: 'rim', name: 'Bigger rim', line: 'A wider hoop next round', price: 500 },
  { id: 'magnet', name: 'Magnet ball', line: 'Shots bend to the hoop', price: 600 },
];
const OFFERS = 3;
export const ROUND_SECONDS = 30;
export const MORE_SECONDS = 10;
const HOT_POINTS = 2;
const COINS_A_POINT = 15;
const COINS_A_SECOND = 5;

/** What a miss takes off the clock. */
export const MISS_SECONDS = 2;
const SHORT_SECONDS = 20;
/** Power-ups cost this much more each round. */
const DEARER = 0.1;

/** What makes a round different from the one before. */
export type Twist = 'slide' | 'small' | 'short';
const TWISTS: Twist[] = ['slide', 'small', 'short'];
export const FIRST_TWIST = 3;
/** From this round on the hoop slides as well, whatever the twist. */
const ALWAYS_SLIDES = 9;
export const twistOf = (round: number): Twist | null => (round < FIRST_TWIST ? null : TWISTS[(round - FIRST_TWIST) % TWISTS.length]);

/** The hoop's slide in a round, or null while it stands still. Each time it goes further and faster. */
export function slideOf(round: number): [reach: number, seconds: number] | null {
  if (twistOf(round) !== 'slide' && round < ALWAYS_SLIDES) return null;
  const step = Math.floor((round - FIRST_TWIST) / TWISTS.length);
  return [Math.min(0.3, 0.1 + step * 0.05), Math.max(4, 8 - step)];
}

export const secondsOf = (round: number): number => (twistOf(round) === 'short' ? SHORT_SECONDS : ROUND_SECONDS);

/** Points needed in a round. A short round asks for less. */
export const targetOf = (round: number): number =>
  round === 1 ? 8 : Math.round((10 + (round - 1) * 5 + (round - 1) * (round - 2) * 0.5) * (twistOf(round) === 'short' ? 0.67 : 1));

/**
 * Power Play: beat the target before the clock runs out, shop, and face a harder round. Coins
 * last only for this run, so nobody can save up and buy the mode easy.
 */
export class PowerSession extends Session {
  round = 1;
  roundScore = 0;
  coins = 0;
  /** What helps in this round. */
  readonly active = new Set<PowerId>();
  /** What the shop has now, and what was bought there. */
  offers: Power[] = [];
  bought: PowerId | null = null;
  private hot = false;
  /** A miss that will be forgiven. */
  spareMiss = false;
  private readonly random: () => number;

  constructor(random: () => number = Math.random) {
    super('power');
    this.random = random;
    this.timeLeft = ROUND_SECONDS;
  }

  /** Points still needed. */
  get toGo(): number { return Math.max(0, this.target - this.roundScore); }
  get target(): number { return targetOf(this.round); }
  get twist(): Twist | null { return twistOf(this.round); }
  get slide(): [reach: number, seconds: number] | null { return slideOf(this.round); }
  /** Rounds survived. */
  override get result(): number { return this.round - (this.resting ? 0 : 1); }

  protected override pay(points: number): { points: number; coins: number } {
    const won = points + (this.hot ? HOT_POINTS : 0);
    const coins = won * COINS_A_POINT * (this.active.has('double') ? 2 : 1);
    this.roundScore += won;
    this.coins += coins;
    return { points: won, coins };
  }

  override miss(m: Miss): void {
    if (this.spareMiss && this.inFlight) {
      this.spareMiss = this.inFlight = false;
      this.settle();
      return;
    }
    this.hot = false;
    const counts = this.inFlight;
    super.miss(m);
    if (!counts || this.over || this.resting) return;
    this.timeLeft = Math.max(0, this.timeLeft! - MISS_SECONDS);
    if (this.timeLeft === 0) this.over = true;
  }

  protected override settle(): void {
    if (this.roundScore < this.target) { super.settle(); return; }
    this.resting = true;
    this.coins += Math.floor(this.timeLeft ?? 0) * COINS_A_SECOND;
    this.bought = null;
    const left = POWERS.map((p) => ({ ...p, price: Math.round(p.price * (1 + (this.round - 1) * DEARER) / 10) * 10 }));
    this.offers = Array.from({ length: OFFERS }, () => left.splice(Math.floor(this.random() * left.length), 1)[0]);
    this.offers.sort((a, b) => a.price - b.price);
  }

  /** One power-up a visit. */
  buy(id: PowerId): boolean {
    const p = this.offers.find((x) => x.id === id);
    if (!this.resting || this.bought || !p || p.price > this.coins) return false;
    this.coins -= p.price;
    this.bought = id;
    return true;
  }

  next(): void {
    if (!this.resting) return;
    this.resting = this.overtime = false;
    this.round++;
    this.roundScore = 0;
    this.active.clear();
    if (this.bought) this.active.add(this.bought);
    this.timeLeft = secondsOf(this.round) + (this.active.has('time') ? MORE_SECONDS : 0);
    this.hot = this.active.has('hot');
    this.spareMiss = this.active.has('chance');
    if (this.hot) this.heat = Math.max(this.heat, FIRE);
  }
}
