/**
 * The leaderboard for Classic: a small store at Google's Firebase, spoken to directly. The key only says which store is meant,
 * and may be seen by all: what may be written there is up to firestore.rules. The game never waits for any of this.
 */
const KEY = 'AIzaSyDA6bWVuCm8fQB56o_jQFNtLuZMo7pmkvo';
const PROJECT = 'pocket-hoops-ce117';
const ROOT = `projects/${PROJECT}/databases/(default)/documents`;
const SAVED = 'pocket-hoops:online';
const DAY = 86_400_000;
export const SHOWN = 8;

/** Weeks run from Monday to Sunday, the same for everyone. The first day of 1970 was a Thursday. */
export const weekOf = (now: number): string => `w${Math.floor((now - 4 * DAY) / (7 * DAY))}`;

/** What others see of a player besides the name and the score. */
export interface Card { ball: string; /** The pin worn instead of the ball, or none. */ emblem: string; rank: number; accuracy: number; baskets: number; streak: number; power: number; tide: number; smash: number; moving: number; precision: number }
export interface Row extends Card { id: string; name: string; score: number }
export type Span = 'week' | 'all';
/** `place` is 0 for whoever has no score there yet; `next` is the score to beat for the place above. */
export interface Place { place: number; score: number; next: number }
export interface Table { rows: Row[]; mine: Place }

interface Saved {
  name: string; id: string; refresh: string;
  week: { id: string; best: number; sent: number }; all: { best: number; sent: number };
  /** When the card was last sent, and with which name and ball. */
  at: number; as: string;
  /** The week before this one, until its result is known. */
  last: { id: string; sent: number } | null;
  /** One of the first three of last week: worn until this week is over. */
  medal: { week: string; place: number; worn: boolean; told: boolean } | null;
  /** Has been shown where they would stand. */
  invited: boolean;
  /** Asked once, and not interested. */
  declined: boolean;
}
const NEW: Saved = { name: '', id: '', refresh: '', week: { id: '', best: 0, sent: 0 }, all: { best: 0, sent: 0 }, at: 0, as: '', last: null, medal: null, invited: false, declined: false };
const NUMBERS = ['score', 'rank', 'accuracy', 'baskets', 'streak', 'power', 'tide', 'smash', 'moving', 'precision'] as const;

type Value = { stringValue?: string; integerValue?: string };
type Doc = { name: string; fields: Record<string, Value> };

class Refused extends Error {}

export class Leaderboard {
  private readonly storage: Pick<Storage, 'getItem' | 'setItem'> | null;
  private readonly net: typeof fetch;
  private readonly now: () => number;
  private readonly card: () => Card;
  private s: Saved;
  private token = '';
  private until = 0;

  constructor(storage: Pick<Storage, 'getItem' | 'setItem'> | null, card: () => Card, net: typeof fetch = (...a) => fetch(...a), now: () => number = Date.now) {
    this.storage = storage; this.card = card; this.net = net; this.now = now;
    let kept: Partial<Saved> = {};
    try { kept = JSON.parse(storage?.getItem(SAVED) ?? '{}') ?? {}; } catch { /* corrupt: start fresh */ }
    this.s = { ...structuredClone(NEW), ...kept };
  }

  get joined(): boolean { return !!this.s.id && !!this.s.name; }
  get name(): string { return this.s.name; }
  get id(): string { return this.s.id; }
  get declined(): boolean { return this.s.declined; }
  /** Someone with a score who has not been asked yet. */
  get stranger(): boolean { return !this.joined && !this.s.declined && !this.s.invited && this.week.best > 0; }
  invited(): void { this.s.invited = true; this.save(); }
  decline(): void { this.s.declined = true; this.save(); }
  private save(): void { try { this.storage?.setItem(SAVED, JSON.stringify(this.s)); } catch { /* private mode or full */ } }
  private get week(): Saved['week'] {
    const id = weekOf(this.now());
    if (this.s.week.id !== id) {
      this.s.last = { id: this.s.week.id, sent: this.s.week.sent };
      this.s.week = { id, best: 0, sent: 0 };
    }
    return this.s.week;
  }

  /** A game of Classic is over. It counts from here on also for whoever joins later. */
  played(score: number): void {
    const { week } = this, { all } = this.s;
    week.best = Math.max(week.best, score);
    all.best = Math.max(all.best, score);
    this.save();
  }

  // ---- last week's medals ----

  /** 1, 2 or 3 for whoever came that far last week, otherwise 0. */
  get medal(): number { return this.s.medal?.week === weekOf(this.now()) ? this.s.medal.place : 0; }
  get medalWorn(): boolean { return !!this.medal && this.s.medal!.worn; }
  wearMedal(on: boolean): void { if (this.s.medal) this.s.medal.worn = on; this.save(); }
  /** Just won, and the player does not know yet. */
  get news(): boolean { return !!this.medal && !this.s.medal!.told; }
  told(): void { if (this.s.medal) this.s.medal.told = true; this.save(); }

  /** Once a week is over, see how it ended. */
  private async settle(): Promise<void> {
    const { week, s } = this, { last } = s;
    if (!last) return;
    if (last.sent && last.id === weekOf(this.now() - 7 * DAY)) {
      const { place } = await this.standing(last.id, last.sent);
      if (place <= 3) s.medal = { week: week.id, place, worn: false, told: false };
    }
    s.last = null;
    this.save();
  }

  // ---- the wire ----

  private async ask(url: string, body?: unknown, token = '', form = false): Promise<any> {
    const r = await this.net(url, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { ...(body === undefined ? {} : { 'Content-Type': form ? 'application/x-www-form-urlencoded' : 'application/json' }), ...(token && { Authorization: `Bearer ${token}` }) },
      body: body === undefined ? undefined : form ? String(body) : JSON.stringify(body),
      signal: AbortSignal.timeout(12_000),
    });
    if (r.status === 400 || r.status === 403 || r.status === 404) throw new Refused(String(r.status));
    if (!r.ok) throw new Error(String(r.status));
    return r.json();
  }
  private store(what: string, body: unknown, at = '', token = ''): Promise<any> {
    return this.ask(`https://firestore.googleapis.com/v1/${ROOT}${at}:${what}?key=${KEY}`, body, token);
  }

  /** A pass for writing. Nobody signs in: each phone gets a number, and keeps it. */
  private async pass(): Promise<string> {
    if (this.token && this.now() < this.until) return this.token;
    let life: string;
    if (this.s.refresh) {
      const r = await this.ask(`https://securetoken.googleapis.com/v1/token?key=${KEY}`, new URLSearchParams({ grant_type: 'refresh_token', refresh_token: this.s.refresh }), '', true);
      this.token = r.id_token; this.s.refresh = r.refresh_token; life = r.expires_in;
    } else {
      const r = await this.ask(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${KEY}`, { returnSecureToken: true });
      this.token = r.idToken; this.s.refresh = r.refreshToken; this.s.id = r.localId; life = r.expiresIn;
    }
    this.until = this.now() + (Number(life) - 120) * 1000;
    this.save();
    return this.token;
  }

  // ---- taking part ----

  async join(name: string): Promise<void> {
    await this.pass();
    this.s.name = name;
    this.s.declined = false;
    this.save();
    await this.send();
  }
  /** Everything of this player goes, also the number. */
  async leave(): Promise<void> {
    const token = await this.pass(), path = (board: string) => `${ROOT}/boards/${board}/rows/${this.s.id}`;
    await this.store('commit', { writes: [...new Set(['all', this.week.id, weekOf(this.now() - 7 * DAY)])].map((b) => ({ delete: path(b) })) }, '', token);
    await this.ask(`https://identitytoolkit.googleapis.com/v1/accounts:delete?key=${KEY}`, { idToken: token }).catch(() => {});
    this.token = '';
    this.s = { ...structuredClone(NEW), declined: true };
    this.save();
  }

  private sending: Promise<void> | null = null;
  /** Send what is new, once there is a connection. */
  send(): Promise<void> {
    return (this.sending ??= this.post().finally(() => { this.sending = null; }));
  }
  private async post(): Promise<void> {
    if (!this.joined) return;
    await this.settle().catch(() => {}); // asked again next time
    const { week, s } = this, { all } = s, card = this.card(), as = `${s.name} ${card.ball} ${card.emblem}`;
    const stale = s.as !== as || this.now() - s.at > DAY;
    const due = ([[week.id, week], ['all', all]] as const).filter(([, b]) => b.best > 0 && (stale || b.best > b.sent));
    if (!due.length) return;
    const token = await this.pass();
    const write = (board: string, score: number) => {
      const numbers = { ...card, score }, fields: Record<string, Value> = { name: { stringValue: s.name }, ball: { stringValue: card.ball }, ...(card.emblem && { emblem: { stringValue: card.emblem } }) };
      for (const k of NUMBERS) fields[k] = { integerValue: String(Math.max(0, Math.round(numbers[k]))) };
      return { update: { name: `${ROOT}/boards/${board}/rows/${s.id}`, fields }, updateTransforms: [{ fieldPath: 'at', setToServerValue: 'REQUEST_TIME' }] };
    };
    const scores = due.map(([, b]) => b.best);
    // Apart from each other: a phone whose clock is a week off must not lose its best of all time.
    const done = await Promise.allSettled(due.map(([board], i) => this.store('commit', { writes: [write(board, scores[i])] }, '', token)));
    done.forEach((d, i) => { if (d.status === 'fulfilled') due[i][1].sent = scores[i]; });
    if (done.every((d) => d.status === 'fulfilled')) { s.at = this.now(); s.as = as; }
    this.save();
    const lost = done.find((d) => d.status === 'rejected');
    if (lost) throw (lost as PromiseRejectedResult).reason;
  }

  // ---- looking at it ----

  private board(span: Span): string { return span === 'all' ? 'all' : this.week.id; }
  private query(more: object): object { return { from: [{ collectionId: 'rows' }], ...more }; }
  private above(score: number, op = 'GREATER_THAN'): object {
    return { where: { fieldFilter: { field: { fieldPath: 'score' }, op, value: { integerValue: String(score) } } } };
  }
  private static order(direction: 'ASCENDING' | 'DESCENDING', limit: number): object { return { orderBy: [{ field: { fieldPath: 'score' }, direction }], limit }; }

  /** Where this player stands. */
  async place(span: Span): Promise<Place> {
    const score = this.joined ? (span === 'all' ? this.s.all : this.week).sent : 0;
    return score ? this.standing(this.board(span), score) : { place: 0, score: 0, next: 0 };
  }
  private async standing(board: string, score: number): Promise<Place> {
    const at = `/boards/${board}`;
    const [count, next] = await Promise.all([
      this.store('runAggregationQuery', { structuredAggregationQuery: { structuredQuery: this.query(this.above(score)), aggregations: [{ alias: 'n', count: {} }] } }, at),
      this.store('runQuery', { structuredQuery: this.query({ ...this.above(score), ...Leaderboard.order('ASCENDING', 1) }) }, at),
    ]);
    return { place: Number(count[0].result.aggregateFields.n.integerValue) + 1, score, next: Number(next[0]?.document?.fields.score.integerValue ?? 0) };
  }

  async table(span: Span): Promise<Table> {
    await this.send().catch(() => {}); // what is there can be looked at all the same
    const [found, mine] = await Promise.all([
      this.store('runQuery', { structuredQuery: this.query(Leaderboard.order('DESCENDING', SHOWN)) }, `/boards/${this.board(span)}`), this.place(span)]);
    return { rows: Leaderboard.rows(found), mine };
  }
  private static rows(found: { document?: Doc }[]): Row[] {
    return found.filter((x) => x.document).map(({ document: d }) => {
      const row = { id: d!.name.split('/').pop()!, name: d!.fields.name?.stringValue ?? '', ball: d!.fields.ball?.stringValue ?? '', emblem: d!.fields.emblem?.stringValue ?? '' } as Row;
      for (const k of NUMBERS) row[k] = Number(d!.fields[k]?.integerValue ?? 0);
      return row;
    });
  }

  /** Where this week's best would come, and who is next to it, for someone who has not joined. */
  async preview(): Promise<{ place: number; score: number; above?: Row & { place: number }; below?: Row }> {
    const { id, best: score } = this.week, at = `/boards/${id}`;
    const next = (op: string, way: 'ASCENDING' | 'DESCENDING') => this.store('runQuery', { structuredQuery: this.query({ ...this.above(score, op), ...Leaderboard.order(way, 1) }) }, at);
    const [{ place }, above, below] = await Promise.all([this.standing(id, score), next('GREATER_THAN', 'ASCENDING'), next('LESS_THAN_OR_EQUAL', 'DESCENDING')]);
    const [up] = Leaderboard.rows(above);
    return { place, score, above: up && { ...up, place: (await this.standing(id, up.score)).place }, below: Leaderboard.rows(below)[0] };
  }
}

/** Those who have the same score share a place. */
export const placesOf = (rows: Row[]): number[] => rows.map((r) => rows.findIndex((x) => x.score === r.score) + 1);
export const nth = (n: number): string => {
  const teen = n % 100 >= 11 && n % 100 <= 13;
  return `${n}${teen ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th')}`;
};
