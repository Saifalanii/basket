/** The coins of the first three places on the leaderboard. */
export const placePicture = (place: number): string => `./emblems/${['first', 'second', 'third'][place - 1]}.webp`;

/** The rims that a ball earns, by the baskets scored with it. A ball in its rim is how a player is shown on the leaderboard. */
export interface Rim { id: string; name: string; at: number }
export const RIMS: Rim[] = [
  { id: 'bronze', name: 'Bronze', at: 50 }, { id: 'silver', name: 'Silver', at: 200 }, { id: 'gold', name: 'Gold', at: 500 },
  { id: 'crystal', name: 'Crystal', at: 1000 }, { id: 'obsidian', name: 'Obsidian', at: 2000 },
];
export const rimPicture = (r: Rim): string => `./emblems/rims/${r.id}.webp`;
/** The best rim for so many baskets. */
export const rimAt = (baskets: number): Rim | null => RIMS.filter((r) => baskets >= r.at).pop() ?? null;
/** How it goes to the store, which takes up to 16 small letters: ball, the first letter of the rim, the ball. */
export const rimmed = (ball: string, r: Rim): string => `ball${r.id[0]}${ball}`;
export function unrim(emblem: string): { ball: string; rim: Rim } | null {
  const rim = emblem.startsWith('ball') && RIMS.find((r) => r.id[0] === emblem[4]);
  return rim && emblem.length > 5 ? { ball: emblem.slice(5), rim } : null;
}
