import type { Session } from './rules.ts';

type Counts = Record<'swish' | 'rim' | 'bank' | 'lucky', number>;

/** What a basket is worth, and each step of the round's longest streak. */
const WORTH: Counts = { swish: 15, lucky: 15, bank: 12, rim: 10 };
const STREAK_STEP = 5;
const CHALLENGE_WON = 40;

/** The flame for each rank, from its edge to its heart. The last one stays for every rank after it. */
export interface Flame { name: string; edge: string; body: string; heart: string }
export const FLAMES: Flame[] = [
  { name: 'Orange', edge: '#f0143c', body: '#ff7a00', heart: '#ffdf3d' },
  { name: 'Blue', edge: '#1430f5', body: '#0c9dff', heart: '#a8f4ff' },
  { name: 'Green', edge: '#00884f', body: '#1fdc4e', heart: '#e2ff70' },
  { name: 'Pink', edge: '#c4007e', body: '#ff3fa4', heart: '#ffd0e6' },
  { name: 'Ice', edge: '#2f8fe8', body: '#7fe6ff', heart: '#ffffff' },
  { name: 'Red', edge: '#7d0019', body: '#ff1f2e', heart: '#ffb08a' },
  { name: 'Lime', edge: '#4f9a00', body: '#b4f000', heart: '#fbffb0' },
  { name: 'Violet', edge: '#3a0a9e', body: '#a53dff', heart: '#f3c6ff' },
  { name: 'Sunset', edge: '#7a1fd0', body: '#ff4778', heart: '#ffc23d' },
  { name: 'Gold', edge: '#d98200', body: '#ffc21a', heart: '#fffbe0' },
];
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
