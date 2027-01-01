import type { ModeId, Session } from './rules.ts';

/** One of the stars of a place. */
export interface Goal {
  how: string;
  /** The mode to play for it. */
  mode: ModeId;
  goal: number;
  /** What a game brings towards it: all games together if it adds up, otherwise the best one. */
  of: (s: Session) => number;
  adds?: boolean;
}
export interface Stop { place: string; /** As in "Earn 2 stars at the Beach". */ where: string; goals: [Goal, Goal]; /** The award for the third star, which also brings the toy, and its mode. */ last: string; mode: ModeId }

/** This many of the three open the next place. */
export const STARS_TO_GO_ON = 2;

const score = (mode: ModeId, name: string, goal: number): Goal => ({ how: `Score ${goal} ${mode === 'endless' ? 'baskets' : 'points'} in one ${name} game`, mode, goal, of: (s) => (s.mode === mode ? s.result : 0) });
const baskets = (goal: number): Goal => ({ how: `Score ${goal} baskets here`, mode: 'classic', goal, adds: true, of: (s) => s.tally.baskets });
const swishes = (goal: number): Goal => ({ how: `Score ${goal} swishes here`, mode: 'classic', goal, adds: true, of: (s) => s.tally.swish });

/** All places in their order. From one to the next the goals get harder. */
export const JOURNEY: Stop[] = [
  { place: 'beach', where: 'at the Beach', last: 'voyage', mode: 'classic', goals: [
    score('classic', 'Classic', 25),
    { how: 'Score 5 baskets in a row', mode: 'classic', goal: 5, of: (s) => s.bestStreak }] },
  { place: 'forest', where: 'in the Forest', last: 'expedition', mode: 'classic', goals: [score('glass', 'High Tide', 30), score('endless', 'Moving Target', 15)] },
  { place: 'roof', where: 'on the City Roof', last: 'heat', mode: 'classic', goals: [score('classic', 'Classic', 40), baskets(300)] },
  { place: 'moon', where: 'on the Moon', last: 'homesick', mode: 'power', goals: [
    { how: 'Score 8 swishes in one Classic game', mode: 'classic', goal: 8, of: (s) => (s.mode === 'classic' ? s.tally.swish : 0) },
    swishes(80)] },
  { place: 'ruins', where: 'in the Apocalypse', last: 'fallout', mode: 'smash', goals: [score('endless', 'Moving Target', 22), baskets(400)] },
  { place: 'tokyo', where: 'in Tokyo', last: 'rumble', mode: 'classic', goals: [score('classic', 'Classic', 50), swishes(120)] },
  { place: 'london', where: 'in London', last: 'fullcircle', mode: 'endless', goals: [score('precision', 'Precision', 18), baskets(500)] },
  { place: 'sahara', where: 'in the Sahara', last: 'wishes', mode: 'classic', goals: [score('glass', 'High Tide', 60), baskets(600)] },
  { place: 'antarctica', where: 'in Antarctica', last: 'breaker', mode: 'glass', goals: [score('classic', 'Classic', 60), baskets(750)] },
  { place: 'paris', where: 'in Paris', last: 'encore', mode: 'classic', goals: [score('precision', 'Precision', 22), baskets(850)] },
  { place: 'graveyard', where: 'in the Graveyard', last: 'spooked', mode: 'smash', goals: [{ ...score('endless', 'Moving Target', 30), how: 'Score 30 baskets in Moving Target' }, swishes(200)] },
  { place: 'reef', where: 'at the Coral Reef', last: 'deepend', mode: 'power', goals: [score('glass', 'High Tide', 85), baskets(1000)] },
  { place: 'window', where: 'at the Rainy Window', last: 'raincheck', mode: 'endless', goals: [score('classic', 'Classic', 65), baskets(1100)] },
  { place: 'palace', where: 'in the Palace', last: 'coronation', mode: 'classic', goals: [score('precision', 'Precision', 25), baskets(1200)] },
  { place: 'playroom', where: 'in the Playroom', last: 'sideways', mode: 'classic', goals: [score('glass', 'High Tide', 90), baskets(1300)] },
  { place: 'cell', where: 'in the Prison Cell', last: 'jailbreak', mode: 'power', goals: [score('precision', 'Precision', 26), swishes(300)] },
  // The end of it: open to whoever has won every star before.
  { place: 'summit', where: 'at the Summit', last: 'champion', mode: 'power', goals: [score('classic', 'Classic', 75), baskets(1500)] },
];
/** All the stars that the last place asks for. */
export const STARS_TO_THE_TOP = 3 * (JOURNEY.length - 1);
