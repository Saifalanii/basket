import type { Miss } from './shot.ts';
import { FIRE, Session } from './rules.ts';

export type PowerId = 'time' | 'hot' | 'double' | 'chance' | 'rim' | 'magnet';
export interface Power { id: PowerId; name: string; line: string; price: number }
export const POWERS: Power[] = [
  { id: 'time', name: '+10 seconds', line: 'More time next round', price: 250 },
  { id: 'hot', name: 'Hot start', line: '+2 a basket until you miss', price: 200 },
  { id: 'double', name: 'Double coins', line: 'Every basket pays twice', price: 200 },
  { id: 'chance', name: 'Second chance', line: 'One free miss: streak kept', price: 150 },
  { id: 'rim', name: 'Bigger rim', line: 'A wider hoop next round', price: 500 },
  { id: 'magnet', name: 'Magnet ball', line: 'Shots bend to the hoop', price: 600 },
];
const OFFERS = 3;
export const ROUND_SECONDS = 30;
export const MORE_SECONDS = 10;
const HOT_POINTS = 2;
const COINS_A_POINT = 15;
const COINS_A_SECOND = 5;

/** Points needed in a round: 10, 15, 22, 30, and 6 more each round from there. */
export const targetOf = (round: number): number => [10, 15, 22, 30][round - 1] ?? 30 + (round - 4) * 6;

/**
 * Power Play: beat the target before the clock runs out, shop, and face a higher one. Coins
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
    super.miss(m);
  }

  protected override settle(): void {
    if (this.roundScore < this.target) { super.settle(); return; }
    this.resting = true;
    this.coins += Math.floor(this.timeLeft ?? 0) * COINS_A_SECOND;
    this.bought = null;
    const left = [...POWERS];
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
    this.timeLeft = ROUND_SECONDS + (this.active.has('time') ? MORE_SECONDS : 0);
    this.hot = this.active.has('hot');
    this.spareMiss = this.active.has('chance');
    if (this.hot) this.heat = Math.max(this.heat, FIRE);
  }
}
