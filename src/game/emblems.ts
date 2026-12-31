/** The pin a player wears on the leaderboard: earned with an award (gold rim), bought (silver rim), or won with a place last week. */
export interface Emblem { id: string; name: string; /** An award, or all stars of the Journey. */ needs?: string; price?: number }

export const EMBLEMS: Emblem[] = [
  { id: 'fire', name: 'Unstoppable', needs: 'unstoppable' },
  { id: 'anchor', name: 'All Hands on Deck', needs: 'hands' },
  { id: 'bolt', name: 'Full Power', needs: 'power8' },
  { id: 'target', name: 'Golden Hour', needs: 'sharp' },
  { id: 'cat', name: 'Nine Lives', needs: 'nine' },
  { id: 'lolly', name: 'Sweet Tooth', needs: 'sweet' },
  { id: 'balloon', name: 'Pop Star', needs: 'popper' },
  { id: 'eightball', name: 'Behind the Eight', needs: 'lucky' },
  { id: 'hourglass', name: 'Time Well Spent', needs: 'time' },
  { id: 'saturn', name: 'Gas Giant', needs: 'giant' },
  { id: 'butterfly', name: 'Silk', needs: 'silk' },
  { id: 'ticket', name: 'Season Ticket', needs: 'hundred' },
  { id: 'hammer', name: 'Handle with Care', needs: 'fragile' },
  { id: 'chain', name: 'Chain Reaction', needs: 'click' },
  { id: 'sailboat', name: 'Set Sail', needs: 'voyage' },
  { id: 'compass', name: 'Expedition', needs: 'expedition' },
  { id: 'city', name: 'Heating Up', needs: 'heat' },
  { id: 'globe', name: 'Homesick', needs: 'homesick' },
  { id: 'fallout', name: 'Fallout', needs: 'fallout' },
  { id: 'volcano', name: 'Big Rumble', needs: 'rumble' },
  { id: 'wheel', name: 'Full Circle', needs: 'fullcircle' },
  { id: 'camel', name: 'Three Wishes', needs: 'wishes' },
  { id: 'penguin', name: 'Icebreaker', needs: 'breaker' },
  { id: 'accordion', name: 'Encore', needs: 'encore' },
  { id: 'ghost', name: 'Spooked', needs: 'spooked' },
  { id: 'fish', name: 'Off the Deep End', needs: 'deepend' },
  { id: 'trophy', name: 'Grand Slam', needs: 'slam' },
  { id: 'star', name: 'Star Collector', needs: 'stars' },
  { id: 'cherries', name: 'Cherries', price: 2000 },
  { id: 'mushroom', name: 'Mushroom', price: 2000 },
  { id: 'cactus', name: 'Cactus', price: 2000 },
  { id: 'doughnut', name: 'Doughnut', price: 3000 },
  { id: 'pizza', name: 'Pizza', price: 3000 },
  { id: 'avocado', name: 'Avocado', price: 3000 },
  { id: 'watermelon', name: 'Watermelon', price: 3000 },
  { id: 'dice', name: 'Dice', price: 4000 },
  { id: 'skateboard', name: 'Skateboard', price: 4000 },
  { id: 'headphones', name: 'Headphones', price: 5000 },
  { id: 'guitar', name: 'Guitar', price: 5000 },
  { id: 'gamepad', name: 'Gamepad', price: 6000 },
  { id: 'robot', name: 'Robot', price: 7000 },
  { id: 'alien', name: 'Alien', price: 7000 },
  { id: 'shark', name: 'Shark', price: 8000 },
  { id: 'trex', name: 'T-Rex', price: 10000 },
  { id: 'dragon', name: 'Dragon', price: 12000 },
  { id: 'unicorn', name: 'Unicorn', price: 12000 },
  { id: 'diamond', name: 'Diamond', price: 20000 },
  { id: 'crown', name: 'Crown', price: 30000 },
];
/** For the first three of last week, to wear until this one is over. */
export const MEDALS: Emblem[] = [{ id: 'first', name: '1st last week' }, { id: 'second', name: '2nd last week' }, { id: 'third', name: '3rd last week' }];
export const emblemPicture = (id: string): string => `./emblems/${id}.webp`;
export const isEmblem = (id: string): boolean => [...EMBLEMS, ...MEDALS].some((e) => e.id === id);

/** The rims that a ball earns, by the baskets scored with it. A ball in its rim is an emblem too. */
export interface Rim { id: string; name: string; at: number }
export const RIMS: Rim[] = [
  { id: 'bronze', name: 'Bronze', at: 50 }, { id: 'silver', name: 'Silver', at: 200 }, { id: 'gold', name: 'Gold', at: 500 },
  { id: 'platinum', name: 'Platinum', at: 1000 }, { id: 'obsidian', name: 'Obsidian', at: 2000 },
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
