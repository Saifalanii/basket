import type { Basket, Miss } from './shot.ts';
import { FIRE, Session, type Award } from './rules.ts';
import { PRIZE_SECONDS, PrizeBox, type Prize } from './prizes.ts';

export type PowerId = 'time' | 'hot' | 'double' | 'chance' | 'rim' | 'magnet' | 'freeze' | 'swish' | 'gold' | 'rain' | 'late' | 'board';
export interface Power { id: PowerId; name: string; line: string; price: number }
export const POWERS: Power[] = [
  { id: 'time', name: '+10 seconds', line: 'More time next round', price: 250 },
  { id: 'hot', name: 'Hot start', line: 'Every basket: +2 points, until a miss', price: 200 },
  { id: 'double', name: 'Double coins', line: 'Every basket: coins \u00d7 2', price: 200 },
  { id: 'chance', name: 'Free miss', line: 'First miss: no time lost', price: 150 },
  { id: 'rim', name: 'Bigger rim', line: 'The hoop is bigger', price: 500 },
  { id: 'magnet', name: 'Magnet ball', line: 'The hoop pulls the ball in', price: 600 },
  { id: 'gold', name: 'Golden ball', line: '3 baskets: points \u00d7 2', price: 400 },
  { id: 'swish', name: 'Swish clock', line: 'Every swish: +2 seconds', price: 300 },
  { id: 'late', name: 'Overtime', line: '+5 seconds when time runs out', price: 350 },
  { id: 'freeze', name: 'Steady hoop', line: 'The hoop does not move', price: 350 },
  { id: 'rain', name: 'Prize rain', line: 'More prizes in the air', price: 250 },
  { id: 'board', name: 'Board bonus', line: 'Off the board: +3 points', price: 150 },
];
const OFFERS = 4;
/** Power-ups that can be used in one round. */
export const SLOTS = 2;
const GOLD_BASKETS = 3;
export const SWISH_CLOCK = 2;
export const LATE_SECONDS = 5;
const BOARD_POINTS = 3;
const COIN_PRIZE = 100;
/** What a gift can hold: whatever can start in the middle of a round. */
const GIFTS: PowerId[] = ['gold', 'swish', 'chance', 'magnet', 'late'];
/** What a prize that was hit brought. */
export interface Grabbed { prize: Prize; coins?: number; seconds?: number; power?: Power }
export const ROUND_SECONDS = 30;
export const MORE_SECONDS = 10;
const HOT_POINTS = 2;
const COINS_A_POINT = 15;
const COINS_A_SECOND = 5;
/** What the Locker gets for the first round that is beaten. The second brings twice as much, the third three times. */
const COINS_A_ROUND = 10;

/** What a miss takes off the clock. */
export const MISS_SECONDS = 2;
const SHORT_SECONDS = 20;
const STORM_SECONDS = 60;
/** Power-ups cost this much more each round. */
const DEARER = 0.1;
const dearer = (price: number, round: number, by = DEARER): number => Math.round(price * (1 + (round - 1) * by) / 10) * 10;

/** When the clock has run out: three ways back into the game, each of them once a run, paid with what this run has earned. */
export type Rescue = 'coin' | 'cookie' | 'balloon';
export type Fate = 'heads' | 'tails' | 'more' | 'big' | 'triple' | 'luck' | 'refund' | 'empty' | 'back' | 'swish';
/** Prices, and how much of them is added each round. */
const RESCUES: Record<Rescue, number> = { coin: 200, balloon: 250, cookie: 300 };
const RESCUE_DEARER = 0.25;
/** Once one has failed, the others cost this many times as much for the rest of the run. */
const AFTER_A_LOSS = 1.5;
/** Seconds that each fate puts on the clock. The rest end the run. */
export const FATE_SECONDS: Partial<Record<Fate, number>> = { heads: 10, more: 10, big: 15, triple: 5, swish: 10 };
/** Whether the run goes on. */
export const saves = (fate: Fate): boolean => fate === 'back' || !!FATE_SECONDS[fate];
/** From this round on a cookie can take the run back to half the way it has come. Before that it would be no use. */
export const BACK_FROM = 4;
export const backTo = (round: number): number => Math.floor(round / 2);
/** What is in the cookies, out of a hundred. */
const COOKIES: [Fate, number][] = [['more', 28], ['big', 16], ['triple', 22], ['back', 17], ['luck', 11], ['refund', 6]];

/** What is in the balloons. Which is which is not known. `swish`: one swish wins the round, and misses cost no time. */
export const BALLOONS: Fate[] = ['more', 'swish', 'big', 'triple', 'empty', 'empty'];

/** What makes a round different from the one before. */
export type Twist = 'storm' | 'fog' | 'slide' | 'ice' | 'wind' | 'small' | 'short';
/** Never ice right before a storm, whose first drops fall in the round before it, nor next to fog. */
const TWISTS: Twist[] = ['storm', 'fog', 'slide', 'ice', 'wind', 'small', 'short'];
export const FIRST_TWIST = 3;
/** In a storm: seconds until lightning first strikes the hoop, how long the hoop stays charged, and the calm before the next. */
export const STORM = { first: 5, charge: 5, calm: [3, 6] };
/** Seconds that a ball hangs in the air when it touches the charged rim. The clock runs on. */
export const SHOCK_SECONDS = 1.5;
/** Seconds in which clean glass steams up again: when the round starts, and at its end. */
export const FOG = { slow: 17, fast: 7 };
/** Hits that break the ice on the hoop, the speed they need, how many seconds the hoop then stays open, and the seconds between two hits, so that one blow never counts twice. A ball that comes down on it again hits it again. */
export const ICE = { hits: [2, 3], hard: 1.9, open: 10, between: 0.25 };
/** From this round on the hoop slides as well, whatever the twist. */
const ALWAYS_SLIDES = FIRST_TWIST + TWISTS.length;
export const twistOf = (round: number): Twist | null => (round < FIRST_TWIST ? null : TWISTS[(round - FIRST_TWIST) % TWISTS.length]);

/** The hoop's slide in a round, or null while it stands still. Each time it goes further and faster. */
export function slideOf(round: number): [reach: number, seconds: number] | null {
  if (twistOf(round) !== 'slide' && round < ALWAYS_SLIDES) return null;
  const step = Math.floor((round - FIRST_TWIST) / TWISTS.length);
  return [Math.min(0.3, 0.1 + step * 0.05), Math.max(4, 8 - step)];
}

export const secondsOf = (round: number): number => ({ short: SHORT_SECONDS, storm: STORM_SECONDS } as Partial<Record<Twist | 'none', number>>)[twistOf(round) ?? 'none'] ?? ROUND_SECONDS;

/** Points needed in the first rounds, up to the end of the second time through the twists. */
const TARGETS = [8, 18, 45, 24, 22, 23, 26, 16, 20, 60, 25, 25, 24, 28, 17, 21];
/** After those, how much more each further time through asks for. */
const STEEPER = 1.25;
/**
 * Points needed in a round, set by what simulated players scored in it, one by one: from round 10 the hoop slides all
 * the time, so they score less there. A very good player gets about ten rounds far, and in the end nobody can go on.
 */
export const targetOf = (round: number): number => {
  const lap = Math.max(0, Math.ceil((round - TARGETS.length) / TWISTS.length));
  return Math.round(TARGETS[round - 1 - lap * TWISTS.length] * STEEPER ** lap);
};

/**
 * Power Play: beat the target before the clock runs out, shop, and face a harder round. The shop
 * and a rescue take only coins of this run, so it is spend now or save for a second try. What is
 * left is lost: the Locker is paid for the rounds that were beaten, so that it never pays to save and quit.
 */
export class PowerSession extends Session {
  round = 1;
  roundScore = 0;
  coins = 0;
  /** What helps in this round. */
  readonly active = new Set<PowerId>();
  /** What the shop has now, and what was bought there. */
  offers: Power[] = [];
  bought: PowerId[] = [];
  readonly prizes: PrizeBox;
  /** Baskets that the golden ball still doubles. */
  golden = 0;
  /** A star was hit: the next basket counts double. */
  star = false;
  /** Seconds the hoop stays charged: baskets count double. */
  charge = 0;
  /** Lightning has just struck. */
  struck = false;
  private calm = STORM.first;
  /** The last chance has just begun. */
  saved = false;
  /** This shot hit a prize, so it costs no time even if it misses the hoop. */
  private grabbed = false;
  /** What it brought, to be given once more if the shot scores as well. */
  private inHand: NonNullable<Award['again']> | null = null;
  private hot = false;
  /** A miss that will be forgiven. */
  spareMiss = false;
  private readonly random: () => number;

  constructor(random: () => number = Math.random) {
    super('power');
    this.random = random;
    this.prizes = new PrizeBox(random);
    this.timeLeft = ROUND_SECONDS;
  }

  /** Points still needed. */
  get toGo(): number { return Math.max(0, this.target - this.roundScore); }
  get target(): number { return targetOf(this.round); }
  get twist(): Twist | null { return twistOf(this.round); }
  get slide(): [reach: number, seconds: number] | null { return this.active.has('freeze') ? null : slideOf(this.round); }
  /** Rounds survived. */
  override get result(): number { return Math.max(this.furthest, this.round - (this.resting ? 0 : 1)); }
  /** Coins for the Locker. Rounds that are beaten again after a run was taken back count once. */
  get reward(): number { return COINS_A_ROUND * this.result * (this.result + 1) / 2; }
  /** Rounds survived before the run was taken back. */
  private furthest = 0;

  protected override pay(points: number): { points: number; coins: number } {
    let won = points + (this.hot ? HOT_POINTS : 0) + (this.offBoard && this.active.has('board') ? BOARD_POINTS : 0);
    if (this.triple) { this.triple = false; won *= 3; }
    // The golden ball goes first, and a star waits for it.
    if (this.golden > 0) { this.golden--; won *= 2; } else if (this.star) { this.star = false; won *= 2; }
    if (this.charge > 0) won *= 2;
    const coins = won * COINS_A_POINT * (this.active.has('double') ? 2 : 1);
    this.roundScore += won;
    if (this.dared) this.roundScore = Math.max(this.roundScore, this.target);
    this.coins += coins;
    return { points: won, coins };
  }

  override attempt(): boolean {
    const counts = super.attempt();
    if (counts) { this.grabbed = this.chipped = false; this.inHand = null; }
    return counts;
  }

  override basket(b: Basket): Award | null {
    this.offBoard = b.boardHits > 0;
    const again = this.inHand;
    this.inHand = null;
    const doubled = this.golden > 0 || this.star || this.charge > 0, tripled = this.triple;
    this.dared = this.dare && b.kind === 'swish';
    const award = super.basket(b);
    if (award && this.dared) award.dared = true;
    this.dared = false;
    this.daredInVain();
    if (!award) return null;
    if (this.charge > 0) this.charged++;
    award.doubled = doubled;
    award.tripled = tripled;
    if (again) {
      this.coins += again.coins ?? 0;
      if (!this.resting && !award.buzzer) { this.timeLeft! += again.seconds ?? 0; this.star ||= !!again.star; }
      // Once the round is won, more time or a star is no use.
      if (again.coins || (!this.resting && !award.buzzer)) award.again = again;
    }
    if (b.kind === 'swish' && this.active.has('swish') && !this.resting && !award.buzzer) {
      award.bonusSeconds = SWISH_CLOCK;
      this.timeLeft! += SWISH_CLOCK;
    }
    return award;
  }
  private offBoard = false;

  override tick(dt: number): void {
    if (this.over || this.resting || this.overtime) return;
    if (this.timeLeft! <= dt) this.lastChance(dt);
    super.tick(dt);
    if (!this.overtime && !this.over) this.prizes.tick(dt, this.active.has('rain'));
    else this.prizes.clear();
    if (this.twist === 'ice') { this.thaw = Math.max(0, this.thaw - dt); this.bounced = Math.max(0, this.bounced - dt); }
    if (this.twist === 'storm' && !this.overtime && !this.over) this.brew(dt);
    this.daredInVain();
  }

  /** Hits left in the ice on the hoop; 0 when it is open, and then `thaw` seconds until it can freeze over. */
  ice = 0;
  thaw = 0;
  private bounced = 0;
  get thick(): number { return this.round < FIRST_TWIST + TWISTS.length ? ICE.hits[0] : ICE.hits[1]; }
  /** This shot struck ice, so it is no miss. */
  chipped = false;

  /** The ball struck the ice. */
  chip(speed: number): 'crack' | 'smash' | null {
    if (this.ice <= 0) return null;
    this.chipped = true;
    if (speed < ICE.hard || this.bounced > 0) return null;
    this.bounced = ICE.between;
    if (--this.ice > 0) return 'crack';
    this.thaw = ICE.open;
    return 'smash';
  }

  /** It freezes over once it is time and nothing is in the way. */
  refreeze(): boolean {
    if (this.twist !== 'ice' || this.ice > 0 || this.thaw > 0 || this.over || this.resting || this.overtime) return false;
    this.ice = this.thick;
    return true;
  }

  /** 0 to 1: how far the round is, by the clock or by the points, whichever is further. */
  get through(): number { return Math.min(1, Math.max(1 - (this.timeLeft ?? 0) / this.length, this.roundScore / this.target)); }
  private length = ROUND_SECONDS;
  /** 0 to 1: how hard it rains. It begins with a few drops in the round before a storm. */
  get rain(): number {
    if (this.twist === 'storm') return this.resting ? 0 : Math.min(1, 0.5 + 1.6 * this.through);
    if (twistOf(this.round + 1) !== 'storm') return 0;
    return this.resting ? 0.5 : 0.5 * Math.max(0, this.through * 1.25 - 0.25);
  }
  /** How fast the glass steams up, per second. */
  get fog(): number { return this.twist === 'fog' ? 1 / (FOG.slow + (FOG.fast - FOG.slow) * this.through) : 0; }

  /** The ball touched the rim. If that was charged, the charge goes into the ball. */
  shock(): boolean {
    if (this.charge <= 0 || this.over || this.resting) return false;
    this.charge = 0;
    return true;
  }

  private brew(dt: number): void {
    if (this.charge > 0) { this.charge = Math.max(0, this.charge - dt); return; }
    if ((this.calm -= dt) > 0) return;
    const [least, most] = STORM.calm;
    this.calm = least + this.random() * (most - least);
    this.charge = STORM.charge;
    this.struck = true;
  }

  /** Time is about to run out, and that power-up puts more on the clock, once. */
  private lastChance(needed: number): void {
    if (!this.active.delete('late')) return;
    this.timeLeft = LATE_SECONDS + needed;
    this.saved = true;
  }

  /** The ball has hit this prize. */
  grab(prize: Prize): Grabbed | null {
    if (this.over || this.resting || this.overtime || !this.prizes.take(prize)) return null;
    this.caught++;
    this.grabbed = true;
    const left = GIFTS.filter((id) => !this.active.has(id));
    // A gift with nothing new to give holds coins.
    if (prize.kind === 'coin' || (prize.kind === 'gift' && !left.length)) { this.coins += COIN_PRIZE; if (prize.kind === 'coin') this.inHand = { coins: COIN_PRIZE }; return { prize, coins: COIN_PRIZE }; }
    if (prize.kind === 'clock') { this.timeLeft! += PRIZE_SECONDS; this.inHand = { seconds: PRIZE_SECONDS }; return { prize, seconds: PRIZE_SECONDS }; }
    if (prize.kind === 'star') { this.star = true; this.inHand = { star: true }; return { prize }; }
    const id = left[Math.floor(this.random() * left.length)];
    const power = POWERS.find((p) => p.id === id)!;
    this.active.add(power.id);
    this.start(power.id);
    return { prize, power };
  }

  private start(id: PowerId): void {
    if (id === 'chance') this.spareMiss = true;
    if (id === 'gold') this.golden = GOLD_BASKETS;
    if (id === 'hot') { this.hot = true; this.heat = Math.max(this.heat, FIRE); }
  }

  /** A single swish wins the round now. */
  dare = false;
  private dared = false;
  /** It did not come in time: that rescue has failed after all. */
  private daredInVain(): void { if (this.dare && this.over) { this.dare = false; this.failed = true; } }

  /** The next basket counts triple. */
  triple = false;
  /** What has been tried in this run. */
  readonly used = new Set<Rescue>();
  /** One has failed, so the others cost more. */
  failed = false;
  get rescues(): Rescue[] { return (Object.keys(RESCUES) as Rescue[]).filter((kind) => !this.used.has(kind)); }
  /** The cheapest that is left, or null. */
  cheapest(round = this.round): number | null { return this.rescues.length ? Math.min(...this.rescues.map((kind) => this.rescuePrice(kind, round))) : null; }
  usualPrice(kind: Rescue, round = this.round): number { return dearer(RESCUES[kind], round, RESCUE_DEARER); }
  rescuePrice(kind: Rescue, round = this.round): number { return this.usualPrice(kind, round) * (this.failed ? AFTER_A_LOSS : 1); }
  payRescue(kind: Rescue): boolean {
    const price = this.rescuePrice(kind);
    if (this.used.has(kind) || price > this.coins) return false;
    this.coins -= price;
    this.paid = price;
    return true;
  }
  private paid = 0;

  /** Balloons popped in this run. */
  popped = 0;
  /** Cookies opened, and prizes caught. */
  cookies = 0;
  caught = 0;
  /** Times the ball got away from the cat, and times it did not. */
  escapes = 0;
  clawed = 0;
  /** Toss the coin, open the cookie, or pop a balloon. */
  rescue(kind: Rescue): Fate {
    this.used.add(kind);
    const fate = this.draw(kind);
    // Who gets the coins back has lost nothing.
    if (fate === 'refund') { this.coins += this.paid; this.paid = 0; } else if (!saves(fate)) this.failed = true;
    return fate;
  }
  private draw(kind: Rescue): Fate {
    if (kind === 'cookie') this.cookies++;
    let at = this.random() * 100;
    if (kind === 'coin') return at < 50 ? 'heads' : 'tails';
    if (kind === 'balloon') { this.popped++; return BALLOONS[Math.min(BALLOONS.length - 1, Math.floor((at / 100) * BALLOONS.length))]; }
    const fate = (COOKIES.find(([, share]) => (at -= share) < 0) ?? COOKIES[0])[0];
    return fate === 'back' && this.round < BACK_FROM ? 'luck' : fate;
  }

  /** Back into the round, if fate has it so. */
  revive(fate: Fate): boolean {
    if (!this.over || !saves(fate)) return false;
    this.over = this.overtime = this.inFlight = false;
    if (fate === 'back') {
      this.furthest = this.result;
      this.bought = [];
      this.enter(backTo(this.round));
      return true;
    }
    this.timeLeft = FATE_SECONDS[fate]!;
    this.charge = 0;
    this.calm = STORM.first;
    if (fate === 'big') this.active.add('rim');
    if (fate === 'triple') this.triple = true;
    if (fate === 'swish') { this.dare = true; this.ice = 0; this.thaw = ICE.open; } // through ice there is no swish
    return true;
  }

  override miss(m: Miss): void {
    if (this.chipped && this.inFlight) {
      // The ice was in the way: no miss, and no mark against the player's accuracy.
      this.chipped = this.inFlight = false;
      this.tally.attempts--;
      this.settle();
      return;
    }
    if (this.spareMiss && this.inFlight) {
      this.spareMiss = this.inFlight = false;
      this.settle();
      return;
    }
    this.hot = false;
    const counts = this.inFlight;
    super.miss(m);
    this.daredInVain();
    if (!counts || this.over || this.resting || this.grabbed || this.dare) return;
    if (this.timeLeft! <= MISS_SECONDS) this.lastChance(MISS_SECONDS);
    this.timeLeft = Math.max(0, this.timeLeft! - MISS_SECONDS);
    if (this.timeLeft === 0) this.over = true;
  }

  protected override settle(): void {
    if (this.roundScore < this.target) { super.settle(); return; }
    this.resting = true;
    this.dare = false;
    this.ice = 0;
    this.coins += Math.floor(this.timeLeft ?? 0) * COINS_A_SECOND;
    this.bought = [];
    this.star = false;
    this.charge = 0;
    this.prizes.clear();
    // No use offering to stop a hoop that stands still.
    const left = POWERS.filter((p) => p.id !== 'freeze' || slideOf(this.round + 1)).map((p) => ({ ...p, price: dearer(p.price, this.round) }));
    this.offers = Array.from({ length: OFFERS }, () => left.splice(Math.floor(this.random() * left.length), 1)[0]);
    this.offers.sort((a, b) => a.price - b.price);
  }

  /** Up to two power-ups a visit. */
  buy(id: PowerId): boolean {
    const p = this.offers.find((x) => x.id === id);
    if (!this.resting || this.bought.length >= SLOTS || this.bought.includes(id) || !p || p.price > this.coins) return false;
    this.coins -= p.price;
    this.bought.push(id);
    return true;
  }

  next(): void {
    if (this.resting) this.enter(this.round + 1);
  }

  private enter(round: number): void {
    this.resting = this.overtime = false;
    this.round = round;
    this.roundScore = 0;
    this.active.clear();
    for (const id of this.bought) this.active.add(id);
    this.timeLeft = secondsOf(this.round) + (this.active.has('time') ? MORE_SECONDS : 0);
    this.length = this.timeLeft;
    this.ice = this.twist === 'ice' ? this.thick : 0;
    this.thaw = 0;
    this.chipped = false;
    this.hot = this.spareMiss = this.saved = false;
    this.triple = this.dare = false;
    this.golden = this.charge = 0;
    this.calm = STORM.first;
    this.struck = false;
    this.prizes.clear();
    for (const id of this.active) this.start(id);
  }
}
