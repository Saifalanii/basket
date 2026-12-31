import type { Session } from './rules.ts';

type Counts = Record<'swish' | 'rim' | 'bank' | 'lucky', number>;

/** What a basket is worth, and each step of the round's longest streak. */
const WORTH: Counts = { swish: 5, lucky: 3, bank: 4, rim: 3 };
const STREAK_STEP = 1;
const CHALLENGE_WON = 15;

/** A fire for the ball, from its edge to its heart. Each rank opens one. A dark one takes light away. */
export interface Flame { id: string; name: string; rank: number; needs: null; edge: string; body: string; heart: string; dark?: boolean }
export const FLAMES: Flame[] = [
  { id: 'orange', name: 'Orange', edge: '#f0143c', body: '#ff7a00', heart: '#ffdf3d' },
  { id: 'blue', name: 'Blue', edge: '#1430f5', body: '#0c9dff', heart: '#a8f4ff' },
  { id: 'green', name: 'Green', edge: '#00884f', body: '#1fdc4e', heart: '#e2ff70' },
  { id: 'pink', name: 'Pink', edge: '#c4007e', body: '#ff3fa4', heart: '#ffd0e6' },
  { id: 'ice', name: 'Ice', edge: '#2f8fe8', body: '#7fe6ff', heart: '#ffffff' },
  { id: 'red', name: 'Red', edge: '#7d0019', body: '#ff1f2e', heart: '#ffb08a' },
  { id: 'lime', name: 'Lime', edge: '#4f9a00', body: '#b4f000', heart: '#fbffb0' },
  { id: 'violet', name: 'Violet', edge: '#3a0a9e', body: '#a53dff', heart: '#f3c6ff' },
  { id: 'sunset', name: 'Sunset', edge: '#7a1fd0', body: '#ff4778', heart: '#ffc23d' },
  { id: 'gold', name: 'Gold', edge: '#d98200', body: '#ffc21a', heart: '#fffbe0' },
  { id: 'blackhole', name: 'Black hole', edge: '#cdb8ff', body: '#1d1233', heart: '#030206', dark: true },
].map((f, i) => ({ ...f, rank: i + 1, needs: null }));
export const flameOf = (id: string): Flame => FLAMES.find((f) => f.id === id) ?? FLAMES[0];
/** The newest one open at a rank. */
export const flameAt = (rank: number): Flame => FLAMES[Math.min(rank, FLAMES.length) - 1];

export const titleAt = (rank: number): string => (rank >= 10 ? 'Legend' : rank >= 6 ? 'All-Star' : rank >= 3 ? 'Starter' : 'Rookie');

/** Total XP at which a rank begins: 200 for the second, 16,200 for the tenth. */
export const startOf = (rank: number): number => 200 * (rank - 1) ** 2;
export const rankAt = (xp: number): number => Math.floor(Math.sqrt(Math.max(0, xp) / 200)) + 1;

export interface Standing { xp: number; rank: number; title: string; /** 0 to 1 through this rank. */ part: number; toNext: number }
export function standing(xp: number): Standing {
  const rank = rankAt(xp), from = startOf(rank), to = startOf(rank + 1);
  return { xp, rank, title: titleAt(rank), part: (xp - from) / (to - from), toNext: to - xp };
}

export const basketXp = (c: Counts): number => c.swish * WORTH.swish + c.lucky * WORTH.lucky + c.bank * WORTH.bank + c.rim * WORTH.rim;

export const roundXp = (s: Session): number =>
  basketXp(s.tally) + Math.max(0, s.bestStreak - 1) * STREAK_STEP + (s.won ? CHALLENGE_WON : 0);
