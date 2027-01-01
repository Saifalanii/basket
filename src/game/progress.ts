import type { AimHelp } from './launch.ts';
import { type Rim, rimAt, rimmed, unrim } from './emblems.ts';
import { basketXp, flameAt, FLAMES, roundXp, standing, type Standing } from './ranks.ts';
import { JOURNEY, STARS_TO_GO_ON, STARS_TO_THE_TOP } from './journey.ts';
import { BOARDS, FLOORS, GLASSES, NETS, PLACES, THEMES, WALLS } from '../render/themes.ts';
import { TOYS } from '../toys/list.ts';
import { PowerSession } from './power.ts';
import { CHALLENGES, type ModeId, type Session } from './rules.ts';

const KEY = 'pocket-hoops:v1';

export interface Settings {
  control: 'unset' | 'motion';
  tilt: number;
  sensitivity: number;
  flickSpeed: number | null;
  flickSlant: number;
  flickShots: number;
  /** Which way of reading flicks the three values above were learned with. */
  flickReading: number;
  autoLevel: boolean;
  aimHelp: AimHelp;
  effects: number;
  /** How loud the menu's tune is. */
  music: number;
  slowMotion: boolean;
  /** The place where the case stands is heard. */
  placeSound: boolean;
  /** Everything that has to be earned is open, to try it out. */
  openAll: boolean;
}

export interface Totals {
  rounds: number; seconds: number; attempts: number; baskets: number;
  swish: number; rim: number; bank: number; lucky: number;
  buzzers: number; bestStreak: number; swishRound: number; precisionHits: number; charged: number; /** Baskets at the beach, swishes in the forest, the best streak on the roof, the most rounds of Power Play on the Moon, and balloons popped. */ beach: number; forest: number; roof: number; moon: number; popped: number;
  /** Times the ball got away from the cat, and times it did not. */ saved: number; clawed: number;
  /** Rounds that began with a basket, prizes caught and cookies opened in Power Play, and baskets on the Moon. */ firsts: number; prizes: number; cookies: number; moonBaskets: number; /** The best game of Shatter in the Apocalypse. */ ruins: number;
  /** The best streak in Tokyo, the best game of Moving Target in London, lucky bounces in the Sahara, and the best game of High Tide in Antarctica. */ tokyo: number; london: number; sahara: number; antarctica: number;
  /** The best streak in Paris, the best game of Shatter in the Graveyard, and the most rounds of one Power Play game at the Coral Reef. */ paris: number; graveyard: number; reef: number; /** The best game of Moving Target at the Rainy Window, and the most swishes of one Classic game in the Palace. */ window: number; palace: number;
  /** The best game of Classic in the Playroom, and the most rounds of one Power Play game in the Prison Cell. */ playroom: number; cell: number; /** The most rounds of one Power Play game at the Summit. */ summit: number;
}

/** What the player has on: an id for each kind of thing in the locker. */
export type Kind = 'theme' | 'floor' | 'glass' | 'board' | 'ball' | 'hoop' | 'flame' | 'place' | 'wall' | 'net';
export type Outfit = Record<Kind, string>;

export interface Save extends Outfit {
  settings: Settings;
  totals: Totals;
  best: Record<'classic' | 'power' | 'glass' | 'smash' | 'endless' | 'precision', number>;
  /** Null in a save from before there were ranks. */
  xp: number | null;
  /** Coins to spend on looks in the Locker: some for each basket, and for each round beaten in Power Play. */
  bank: number;
  /** Looks that were bought, by id. No two that are for sale share one. */
  bought: string[];
  /** The pin worn on the leaderboard, or none. */
  /** The ball worn on the leaderboard, in its rim, or none: then it is the one played with. */
  emblem: string;
  /** Baskets scored with each ball. */
  mastery: Record<string, number>;
  achievements: Record<string, number>;
  /** How far the player is with the first two goals of each place, as place and number. */
  journey: Record<string, number>;
  challenges: string[];
  coached: boolean;
  /** What has been earned and also looked at, as kind and id. Null before this was kept. */
  seen: string[] | null;
  /** The kinds of things whose first has been shown to the player. Null before this was kept. */
  guided: string[] | null;
  /** The mode last chosen on the menu. */
  mode: string;
  /** Has seen how these modes work. */
  powerGuide: boolean;
  /** Its best was kept under the rules with twists. */
  powerTwists: boolean;
  /** Themes cost coins since version 1.84. */
  themesPaid: boolean;
  /** Aim help High has left the settings, once. */
  highMoved: boolean;
  risingGuide: boolean;
  shatterGuide: boolean;
  endlessGuide: boolean;
  /** Endless is played with lives. Its best was a streak before, which does not compare. */
  endlessLives: boolean;
}

const FRESH: Save = {
  settings: {
    control: 'unset', tilt: 1, sensitivity: 1, flickSpeed: null, flickSlant: 0, flickShots: 0, flickReading: 0, autoLevel: true,
    aimHelp: 'medium', effects: 0.8, music: 0.5, slowMotion: true, placeSound: true, openAll: false,
  },
  totals: {
    rounds: 0, seconds: 0, attempts: 0, baskets: 0, swish: 0, rim: 0, bank: 0, lucky: 0,
    buzzers: 0, bestStreak: 0, swishRound: 0, precisionHits: 0, charged: 0, beach: 0, forest: 0, roof: 0, moon: 0, popped: 0,
    saved: 0, clawed: 0, firsts: 0, prizes: 0, cookies: 0, moonBaskets: 0, ruins: 0, tokyo: 0, london: 0, sahara: 0, antarctica: 0, paris: 0, graveyard: 0, reef: 0, window: 0, palace: 0, playroom: 0, cell: 0, summit: 0,
  },
  best: { classic: 0, power: 0, glass: 0, smash: 0, endless: 0, precision: 0 },
  xp: null, bank: 0, bought: [], emblem: '', mastery: {}, achievements: {}, journey: {}, challenges: [], theme: 'purple', floor: 'match', glass: 'clear', board: 'white', ball: 'classic', hoop: 'orange', flame: '', place: 'none', wall: 'clear', net: 'cotton', coached: false, seen: null, guided: null, mode: 'classic', powerGuide: false, powerTwists: false, themesPaid: true, highMoved: false, risingGuide: false, shatterGuide: false, endlessGuide: false, endlessLives: false,
};

export interface Achievement {
  id: string;
  name: string;
  how: string;
  goal: number;
  progress: (s: Save) => number;
}

/** Awards earned, apart from the one that is given for having awards. */
const others = (s: Save): number => Object.keys(s.achievements).filter((id) => id !== 'flurry').length;

/** A goal on the Journey, how far the player has come with it, and whether it is reached. */
export interface Star { how: string; mode: ModeId; now: number; goal: number; won: boolean }
export function starsOf(s: Save, place: string): Star[] {
  const stop = JOURNEY.find((x) => x.place === place);
  if (!stop) return [];
  const last = ACHIEVEMENTS.find((a) => a.id === stop.last)!, far = last.progress(s);
  return [
    ...stop.goals.map(({ how, mode, goal }, i) => { const now = s.journey[`${place}-${i + 1}`] ?? 0; return { how, mode, goal, now: Math.min(now, goal), won: now >= goal }; }),
    { how: last.how, mode: stop.mode, goal: last.goal, now: Math.min(far, last.goal), won: last.id in s.achievements || far >= last.goal },
  ];
}
const stars = (s: Save, place: string): number => starsOf(s, place).filter((x) => x.won).length;

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first', name: 'First Basket', how: 'Score your first basket', goal: 1, progress: (s) => s.totals.baskets },
  { id: 'warm', name: 'Warm-up', how: 'Play 10 games', goal: 10, progress: (s) => s.totals.rounds },
  { id: 'handful', name: 'Getting Hot', how: 'Score 150 baskets', goal: 150, progress: (s) => s.totals.baskets },
  { id: 'hat', name: 'On a Roll', how: 'Score 5 baskets in a row', goal: 5, progress: (s) => s.totals.bestStreak },
  { id: 'quarter', name: 'Big Night', how: 'Score 35 points in one Classic game', goal: 35, progress: (s) => s.best.classic },
  { id: 'net', name: 'Nothing But Net', how: 'Score 75 swishes', goal: 75, progress: (s) => s.totals.swish },
  { id: 'five', name: 'Eight Straight', how: 'Score 8 baskets in a row', goal: 8, progress: (s) => s.totals.bestStreak },
  { id: 'fortune', name: 'Fortune Cookie', how: 'Score 30 lucky bounces', goal: 30, progress: (s) => s.totals.lucky },
  { id: 'glass', name: 'Window Cleaner', how: 'Score 40 shots off the board', goal: 40, progress: (s) => s.totals.bank },
  { id: 'century', name: 'Five Hundred Club', how: 'Score 500 baskets', goal: 500, progress: (s) => s.totals.baskets },
  { id: 'double', name: 'Clean Dozen', how: 'Score 12 baskets in a row', goal: 12, progress: (s) => s.totals.bestStreak },
  { id: 'half', name: 'Showtime', how: 'Score 60 points in one Classic game', goal: 60, progress: (s) => s.best.classic },
  { id: 'rim', name: 'Rim Master', how: 'Score 250 shots off the rim', goal: 250, progress: (s) => s.totals.rim },
  { id: 'buzzer', name: 'Buzzer Beater', how: 'Score 5 times after the time is at zero', goal: 5, progress: (s) => s.totals.buzzers },
  { id: 'ten', name: 'Perfect Ten', how: 'Score with all 10 shots in Precision', goal: 10, progress: (s) => s.totals.precisionHits },
  { id: 'silk', name: 'Silk', how: 'Score 10 swishes in one game', goal: 10, progress: (s) => s.totals.swishRound },
  { id: 'setpieces', name: 'Set Pieces', how: 'Win 8 challenges', goal: 8, progress: (s) => s.challenges.length },
  { id: 'slam', name: 'Grand Slam', how: 'Win every challenge', goal: CHALLENGES.length, progress: (s) => s.challenges.length },
  { id: 'unstoppable', name: 'Unstoppable', how: 'Score 20 baskets in a row', goal: 20, progress: (s) => s.totals.bestStreak },
  { id: 'power3', name: 'Plugged In', how: 'Win 3 rounds in one Power Play game', goal: 3, progress: (s) => s.best.power },
  { id: 'power5', name: 'High Voltage', how: 'Win 5 rounds in one Power Play game', goal: 5, progress: (s) => s.best.power },
  { id: 'power8', name: 'Full Power', how: 'Win 8 rounds in one Power Play game', goal: 8, progress: (s) => s.best.power },
  { id: 'regular', name: 'Regular', how: 'Score 1,000 baskets', goal: 1000, progress: (s) => s.totals.baskets },
  { id: 'smooth', name: 'Smooth Operator', how: 'Score 300 swishes', goal: 300, progress: (s) => s.totals.swish },
  { id: 'hundred', name: 'Season Ticket', how: 'Play 100 games', goal: 100, progress: (s) => s.totals.rounds },
  { id: 'dry', name: 'Dry Feet', how: 'Score 40 points in one High Tide game', goal: 40, progress: (s) => s.best.glass },
  { id: 'thunder', name: 'Thunderstruck', how: 'Score 10 times while lightning is on the rim in Power Play', goal: 10, progress: (s) => s.totals.charged },
  { id: 'target', name: 'Sharpshooter', how: 'Score 25 baskets in one Moving Target game', goal: 25, progress: (s) => s.best.endless },
  { id: 'thirst', name: 'Thirsty Work', how: 'Play 25 games', goal: 25, progress: (s) => s.totals.rounds },
  { id: 'lost', name: 'Lost Your Marbles', how: 'Score 120 shots off the board', goal: 120, progress: (s) => s.totals.bank },
  { id: 'time', name: 'Time Well Spent', how: 'Play for 90 minutes', goal: 90, progress: (s) => Math.floor(s.totals.seconds / 60) },
  { id: 'lucky', name: 'Behind the Eight', how: 'Score 88 lucky bounces', goal: 88, progress: (s) => s.totals.lucky },
  { id: 'seaside', name: 'Day at the Beach', how: 'Score 250 baskets', goal: 250, progress: (s) => s.totals.baskets },
  { id: 'voyage', name: 'Set Sail', how: 'Score 150 baskets at the beach', goal: 150, progress: (s) => s.totals.beach },
  { id: 'woodland', name: 'Into the Woods', how: 'Earn 2 stars at the Beach', goal: STARS_TO_GO_ON, progress: (s) => stars(s, 'beach') },
  { id: 'expedition', name: 'Expedition', how: 'Score 40 swishes in the forest', goal: 40, progress: (s) => s.totals.forest },
  { id: 'rooftop', name: 'Up on the Roof', how: 'Earn 2 stars in the Forest', goal: STARS_TO_GO_ON, progress: (s) => stars(s, 'forest') },
  { id: 'heat', name: 'Heating Up', how: 'Score 12 baskets in a row on the city roof', goal: 12, progress: (s) => s.totals.roof },
  { id: 'liftoff', name: 'Lift-Off', how: 'Earn 2 stars on the City Roof', goal: STARS_TO_GO_ON, progress: (s) => stars(s, 'roof') },
  { id: 'homesick', name: 'Homesick', how: 'Win 5 rounds of one Power Play game on the Moon', goal: 5, progress: (s) => s.totals.moon },
  { id: 'laststand', name: 'Last One Standing', how: 'Earn 2 stars on the Moon', goal: STARS_TO_GO_ON, progress: (s) => stars(s, 'moon') },
  { id: 'fallout', name: 'Fallout', how: 'Score 40 points in one Shatter game in the Apocalypse', goal: 40, progress: (s) => s.totals.ruins },
  { id: 'redeye', name: 'Red-Eye Flight', how: 'Earn 2 stars in the Apocalypse', goal: STARS_TO_GO_ON, progress: (s) => stars(s, 'ruins') },
  { id: 'rumble', name: 'Big Rumble', how: 'Score 15 baskets in a row in Tokyo', goal: 15, progress: (s) => s.totals.tokyo },
  { id: 'teatime', name: 'Tea Time', how: 'Earn 2 stars in Tokyo', goal: STARS_TO_GO_ON, progress: (s) => stars(s, 'tokyo') },
  { id: 'fullcircle', name: 'Full Circle', how: 'Score 40 baskets in one Moving Target game in London', goal: 40, progress: (s) => s.totals.london },
  { id: 'caravan', name: 'Caravan', how: 'Earn 2 stars in London', goal: STARS_TO_GO_ON, progress: (s) => stars(s, 'london') },
  { id: 'wishes', name: 'Three Wishes', how: 'Score 60 lucky bounces in the Sahara', goal: 60, progress: (s) => s.totals.sahara },
  { id: 'frostbite', name: 'Frostbite', how: 'Earn 2 stars in the Sahara', goal: STARS_TO_GO_ON, progress: (s) => stars(s, 'sahara') },
  { id: 'breaker', name: 'Icebreaker', how: 'Score 70 points in one High Tide game in Antarctica', goal: 70, progress: (s) => s.totals.antarctica },
  { id: 'bonjour', name: 'Bonjour', how: 'Earn 2 stars in Antarctica', goal: STARS_TO_GO_ON, progress: (s) => stars(s, 'antarctica') },
  { id: 'encore', name: 'Encore', how: 'Score 20 baskets in a row in Paris', goal: 20, progress: (s) => s.totals.paris },
  { id: 'midnight', name: 'Midnight Walk', how: 'Earn 2 stars in Paris', goal: STARS_TO_GO_ON, progress: (s) => stars(s, 'paris') },
  { id: 'spooked', name: 'Spooked', how: 'Score 50 points in one Shatter game in the Graveyard', goal: 50, progress: (s) => s.totals.graveyard },
  { id: 'divein', name: 'Dive In', how: 'Earn 2 stars in the Graveyard', goal: STARS_TO_GO_ON, progress: (s) => stars(s, 'graveyard') },
  { id: 'deepend', name: 'Off the Deep End', how: 'Win 7 rounds of one Power Play game at the Coral Reef', goal: 7, progress: (s) => s.totals.reef },
  { id: 'cosy', name: 'Nice and Dry', how: 'Earn 2 stars at the Coral Reef', goal: STARS_TO_GO_ON, progress: (s) => stars(s, 'reef') },
  { id: 'raincheck', name: 'Rain Check', how: 'Score 45 baskets in one Moving Target game at the Rainy Window', goal: 45, progress: (s) => s.totals.window },
  { id: 'royal', name: 'By Invitation', how: 'Earn 2 stars at the Rainy Window', goal: STARS_TO_GO_ON, progress: (s) => stars(s, 'window') },
  { id: 'coronation', name: 'Coronation', how: 'Score 12 swishes in one Classic game in the Palace', goal: 12, progress: (s) => s.totals.palace },
  { id: 'playtime', name: 'Playtime', how: 'Earn 2 stars in the Palace', goal: STARS_TO_GO_ON, progress: (s) => stars(s, 'palace') },
  { id: 'sideways', name: 'Sideways', how: 'Score 70 points in one Classic game in the Playroom', goal: 70, progress: (s) => s.totals.playroom },
  { id: 'locked', name: 'Locked Up', how: 'Earn 2 stars in the Playroom', goal: STARS_TO_GO_ON, progress: (s) => stars(s, 'playroom') },
  { id: 'jailbreak', name: 'Jailbreak', how: 'Win 8 rounds of one Power Play game in the Prison Cell', goal: 8, progress: (s) => s.totals.cell },
  { id: 'topworld', name: 'Top of the World', how: `Win all ${STARS_TO_THE_TOP} stars on the Journey`, goal: STARS_TO_THE_TOP, progress: (s) => JOURNEY.slice(0, -1).reduce((n, x) => n + stars(s, x.place), 0) },
  { id: 'champion', name: 'Champion', how: 'Win 10 rounds of one Power Play game at the Summit', goal: 10, progress: (s) => s.totals.summit },
  { id: 'popper', name: 'Pop Star', how: 'Pop 5 balloons in Power Play', goal: 5, progress: (s) => s.totals.popped },
  { id: 'nine', name: 'Nine Lives', how: 'Save the ball from the cat 9 times in Power Play', goal: 9, progress: (s) => s.totals.saved },
  { id: 'scratched', name: 'Bad Kitty', how: 'Let the cat pop the ball 5 times', goal: 5, progress: (s) => s.totals.clawed },
  { id: 'sweet', name: 'Sweet Tooth', how: 'Slice 5 fortune cookies in Power Play', goal: 5, progress: (s) => s.totals.cookies },
  { id: 'eyes', name: 'Eyes on the Prize', how: 'Catch 40 prizes in Power Play', goal: 40, progress: (s) => s.totals.prizes },
  { id: 'hole', name: 'Hole in One', how: 'Score with the first shot of 25 games', goal: 25, progress: (s) => s.totals.firsts },
  { id: 'dark', name: 'After Dark', how: 'Score 150 swishes', goal: 150, progress: (s) => s.totals.swish },
  { id: 'broken', name: 'Broken In', how: 'Play 200 games', goal: 200, progress: (s) => s.totals.rounds },
  { id: 'giant', name: 'Gas Giant', how: 'Score 2,000 baskets', goal: 2000, progress: (s) => s.totals.baskets },
  { id: 'stars', name: 'Stargazer', how: 'Score 250 baskets on the Moon', goal: 250, progress: (s) => s.totals.moonBaskets },
  { id: 'playground', name: 'Playground Legend', how: 'Score 15 baskets in a row', goal: 15, progress: (s) => s.totals.bestStreak },
  { id: 'spectrum', name: 'Full Spectrum', how: 'Score 75 of each: swish, rim, board and lucky bounce', goal: 75,
    progress: (s) => Math.min(s.totals.swish, s.totals.rim, s.totals.bank, s.totals.lucky) },
  { id: 'barn', name: 'Can\u2019t Miss a Barn Door', how: 'Score 300 shots off the board', goal: 300, progress: (s) => s.totals.bank },
  { id: 'metal', name: 'Heavy Metal', how: 'Score 600 shots off the rim', goal: 600, progress: (s) => s.totals.rim },
  { id: 'sharp', name: 'Golden Hour', how: 'Score 22 points in one Precision game', goal: 22, progress: (s) => s.best.precision },
  { id: 'click', name: 'Chain Reaction', how: 'Score 400 shots off the rim', goal: 400, progress: (s) => s.totals.rim },
  { id: 'fragile', name: 'Handle with Care', how: 'Score 65 points in one Shatter game', goal: 65, progress: (s) => s.best.smash },
  { id: 'hands', name: 'All Hands on Deck', how: 'Score 80 points in one High Tide game', goal: 80, progress: (s) => s.best.glass },
  { id: 'neon', name: 'Neon Nights', how: 'Win 6 rounds in one Power Play game', goal: 6, progress: (s) => s.best.power },
  { id: 'overtime', name: 'Overtime', how: 'Win 10 rounds in one Power Play game', goal: 10, progress: (s) => s.best.power },
  { id: 'flurry', name: 'Snow Day', how: 'Earn 8 awards', goal: 8, progress: (s) => others(s) },
];

export type Bounce = 'tennis' | 'plastic' | 'beach' | 'clack' | 'golf' | 'football';
/** Ball pattern ids match the ones in render/ball.ts. */
export interface BallDesign {
  id: string; name: string; pattern: number;
  a: string; b: string; seam: string; gloss: number; metal: number; needs: string | null; rank?: number; price?: number;
  /** Its colour from afar, on the varnish of the court, if not that of `a` and `b` mixed. */
  glow?: string;
  /** Covered with a picture from public/balls. */
  photo?: boolean;
  /** What it sounds like when it bounces, if not like a basketball. */
  sound?: Bounce;
}

export const BALLS: BallDesign[] = [
  { id: 'classic', name: 'Classic', pattern: 0, a: '#f2641c', b: '#f2641c', seam: '#1a1014', gloss: 0.12, metal: 0, needs: null },
  { id: 'street', name: 'Blacktop', pattern: 0, a: '#26272c', b: '#26272c', seam: '#e6bd78', gloss: 0.3, metal: 0, needs: 'first' },
  { id: 'tricolour', name: 'Seventy-Six', pattern: 1, a: '#c2272d', b: '#24479c', seam: '#efe9dc', gloss: 0.25, metal: 0, needs: 'five' },
  { id: 'varsity', name: 'Varsity', pattern: 26, a: '#d2432f', b: '#ecce9c', seam: '#17100f', gloss: 0.15, metal: 0, needs: 'net' },
  { id: 'royal', name: 'Royal blue', pattern: 0, a: '#2468dc', b: '#2468dc', seam: '#0c1230', gloss: 0.25, metal: 0, needs: 'glass' },
  { id: 'crimson', name: 'Crimson', pattern: 0, a: '#dc3329', b: '#dc3329', seam: '#16090c', gloss: 0.25, metal: 0, needs: 'half' },
  { id: 'melon', name: 'Watermelon', pattern: 5, a: '#2f6b32', b: '#a9c96a', seam: '#1c3b1e', gloss: 0.45, metal: 0, needs: 'silk' },
  { id: 'gold', name: 'Trophy', pattern: 0, a: '#e2ab43', b: '#e2ab43', seam: '#5a3a10', gloss: 0.75, metal: 1, needs: 'unstoppable' },
  { id: 'tennis', name: 'Tennis ball', pattern: 9, a: '#c9e02a', b: '#c9e02a', seam: '#f4f3ea', gloss: 0, metal: 0, needs: null, sound: 'tennis' },
  { id: 'camo', name: 'Camouflage', pattern: 6, a: '#66713a', b: '#c4ad7c', seam: '#17160f', gloss: 0.1, metal: 0, needs: null, rank: 2 },
  { id: 'airless', name: '3D mesh', pattern: 12, a: '#f1ede4', b: '#f1ede4', seam: '#3b3650', gloss: 0, metal: 0, needs: null, rank: 5, sound: 'plastic' },
  { id: 'beach', name: 'Beach ball', pattern: 11, a: '#ffffff', b: '#ffffff', seam: '#ffffff', glow: '#b98a86', gloss: 1, metal: 0, needs: null, rank: 6, sound: 'beach' },
  { id: 'duo', name: 'Black and white', pattern: 26, a: '#1a1a1f', b: '#f3efe6', seam: '#8b8b92', gloss: 0.25, metal: 0, needs: null, rank: 9 },
  { id: 'football', name: 'Football', pattern: 10, a: '#f5f5f2', b: '#17181c', seam: '#54555c', gloss: 0.7, metal: 0, needs: 'regular', sound: 'football' },
  { id: 'leopard', name: 'Leopard', pattern: 7, a: '#e0a04a', b: '#a8622a', seam: '#24140c', gloss: 0.2, metal: 0, needs: null, rank: 15 },
  { id: 'redcamo', name: 'Red camo', pattern: 36, a: '#d42c28', b: '#54292a', seam: '#170f12', gloss: 0.1, metal: 0, needs: 'power8' },
  { id: 'baseball', name: 'Baseball', pattern: 14, a: '#f4efe4', b: '#f4efe4', seam: '#d4202c', gloss: 0.3, metal: 0, needs: null, rank: 11 },
  { id: 'volley', name: 'Volleyball', pattern: 15, a: '#ffcf24', b: '#1f55c9', seam: '#122b66', gloss: 0.3, metal: 0, needs: null, rank: 14, sound: 'football' },
  { id: 'candy', name: 'Candy swirl', pattern: 17, a: '#f7263f', b: '#fff7f2', seam: '#fff7f2', gloss: 1.8, metal: 0, needs: null, rank: 18 },
  { id: 'eight', name: 'Eight ball', pattern: 13, a: '#0d0d10', b: '#f7f3ea', seam: '#0d0d10', gloss: 2, metal: 0, needs: 'smooth', sound: 'clack' },
  { id: 'berry', name: 'Strawberry', pattern: 18, a: '#e8142c', b: '#e8142c', seam: '#2f7d1c', gloss: 0.8, metal: 0, needs: null },
  { id: 'violet', name: 'Purple', pattern: 0, a: '#9a35bd', b: '#9a35bd', seam: '#170d20', gloss: 0.2, metal: 0, needs: 'nine' },
  { id: 'golf', name: 'Golf ball', pattern: 20, a: '#f7f6f0', b: '#f7f6f0', seam: '#f7f6f0', gloss: 0.9, metal: 0, needs: 'hole', sound: 'golf' },
  { id: 'carved', name: 'Carved wood', pattern: 32, a: '#cf8848', b: '#7a431c', seam: '#1a110c', gloss: 0.35, metal: 0, needs: 'broken' },
  { id: 'halftone', name: 'Halftone', pattern: 35, a: '#fcc11c', b: '#5a2292', seam: '#4a1c84', gloss: 0.25, metal: 0, needs: 'eyes' },
  { id: 'jupiter', name: 'Jupiter', pattern: 22, a: '#a65f33', b: '#f0dcb8', seam: '#c98a55', gloss: 0.2, metal: 0, needs: 'giant' },
  { id: 'rainbow', name: 'Rainbow', pattern: 25, a: '#a0646e', b: '#a0646e', seam: '#141318', gloss: 0.25, metal: 0, needs: null, rank: 17 },
  { id: 'nebula', name: 'Nebula', pattern: 21, a: '#3a2352', b: '#3a2352', seam: '#120a24', gloss: 0.4, metal: 0, needs: 'stars', photo: true },
  { id: 'disco', name: 'Disco ball', pattern: 16, a: '#dfe6f5', b: '#ffffff', seam: '#23252e', gloss: 2, metal: 0, needs: 'target' },
  { id: 'tiger', name: 'Tiger', pattern: 8, a: '#1a120c', b: '#ff8a1c', seam: '#fff3dc', gloss: 0.2, metal: 0, needs: null, price: 5000 },
  { id: 'redblack', name: 'Red and black', pattern: 26, a: '#d41b26', b: '#17171b', seam: '#f3efe6', gloss: 0.25, metal: 0, needs: null, price: 4000 },
  { id: 'leather', name: 'Old leather', pattern: 28, a: '#c8602e', b: '#7e3417', seam: '#1c100c', gloss: 0.35, metal: 0, needs: null, price: 6000 },
  { id: 'electric', name: 'Electric blue', pattern: 0, a: '#1747c4', b: '#1747c4', seam: '#58c8f0', gloss: 0.3, metal: 0, needs: null, price: 2500 },
  { id: 'whiteball', name: 'Crown', pattern: 34, a: '#ece4da', b: '#17161a', seam: '#17161a', gloss: 0.2, metal: 0, needs: null, price: 1500 },
  { id: 'hotpink', name: 'Hot pink', pattern: 2, a: '#f07a98', b: '#f2458c', seam: '#fdeee2', gloss: 0.25, metal: 0, needs: null, price: 1500 },
  { id: 'lemon', name: 'Yellow', pattern: 0, a: '#fbb312', b: '#fbb312', seam: '#17151a', gloss: 0.25, metal: 0, needs: null, price: 1500 },
  { id: 'mintball', name: 'Teal', pattern: 0, a: '#1fb8b2', b: '#1fb8b2', seam: '#0c1c20', gloss: 0.25, metal: 0, needs: null, price: 1500 },
  { id: 'clover', name: 'Green and cream', pattern: 26, a: '#1c6b43', b: '#efdfc4', seam: '#14120f', gloss: 0.2, metal: 0, needs: null, price: 1500 },
  { id: 'swirl', name: 'Blue swirl', pattern: 31, a: '#2a6cac', b: '#f3e8d6', seam: '#131318', gloss: 0.25, metal: 0, needs: null, price: 3000 },
  { id: 'tealorange', name: 'Teal and orange', pattern: 26, a: '#22b2ae', b: '#f06a2a', seam: '#161114', gloss: 0.25, metal: 0, needs: null, price: 3000 },
  { id: 'steelseam', name: 'Black and silver', pattern: 0, a: '#25262b', b: '#25262b', seam: '#c9c9d2', gloss: 0.3, metal: 0, needs: null, price: 1500 },
  { id: 'bluewhite', name: 'White and blue', pattern: 0, a: '#e6e0da', b: '#e6e0da', seam: '#1c4fae', gloss: 0.2, metal: 0, needs: null, price: 1500 },
  { id: 'cocoa', name: 'Brown and cream', pattern: 26, a: '#b06a35', b: '#efcf9e', seam: '#20130c', gloss: 0.15, metal: 0, needs: null, price: 3000 },
  { id: 'blend', name: 'Spectrum', pattern: 29, a: '#c0803f', b: '#c0803f', seam: '#15121a', gloss: 0.25, metal: 0, needs: null, price: 6000 },
  { id: 'glowseam', name: 'Neon', pattern: 30, a: '#1b1a26', b: '#b63cff', seam: '#20c4f4', gloss: 0.5, metal: 0, needs: null, price: 8000 },
  { id: 'cosmos', name: 'Galaxy', pattern: 33, a: '#4a3cb4', b: '#4a3cb4', seam: '#0e0a1c', gloss: 0.35, metal: 0, needs: null, price: 10000 },
  { id: 'checkball', name: 'Checkered', pattern: 41, a: '#c8242a', b: '#f1e6d2', seam: '#17151a', gloss: 0.2, metal: 0, needs: null, price: 4000 },
  { id: 'mintwave', name: 'Mint waves', pattern: 38, a: '#58c79c', b: '#f0e6cc', seam: '#123f3c', gloss: 0.2, metal: 0, needs: null, price: 4000 },
  { id: 'sundown', name: 'Sundown', pattern: 40, a: '#c42aa4', b: '#ff8a34', seam: '#3c1446', gloss: 0.3, metal: 0, needs: null, price: 5000 },
  { id: 'tiedye', name: 'Tie-dye', pattern: 44, a: '#e8b6ec', b: '#f4e6a0', seam: '#3a2c50', gloss: 0.15, metal: 0, needs: null, price: 6000 },
  { id: 'oceanball', name: 'Ocean', pattern: 42, a: '#0f6f9e', b: '#d4f4f2', seam: '#0c2236', gloss: 0.5, metal: 0, needs: null, price: 6000 },
  { id: 'starry', name: 'Starry night', pattern: 37, a: '#2a1470', b: '#7a3cc8', seam: '#e0ab4a', gloss: 0.35, metal: 0, needs: null, price: 8000 },
  { id: 'circuit', name: 'Circuit', pattern: 39, a: '#141322', b: '#ff2fb4', seam: '#25d4f0', gloss: 0.4, metal: 0, needs: null, price: 9000 },
  { id: 'lavaball', name: 'Lava', pattern: 43, a: '#3a3234', b: '#ff5a10', seam: '#ffb02a', gloss: 0.1, metal: 0, needs: null, price: 10000 },
  { id: 'silver', name: 'Silver', pattern: 0, a: '#cfd6de', b: '#cfd6de', seam: '#2a2d35', gloss: 0.75, metal: 1, needs: null, price: 9000 },
];

export interface HoopDesign { id: string; name: string; colour: string; metal: number; needs: string | null; win?: string; price?: number;
  /** What is wound or painted round the ring: see skins.ts. */
  art?: 'candy' | 'sailor' | 'caution' | 'rainbow' | 'doughnut' | 'rope' | 'neon' | 'tube' | 'ice' }

export const HOOPS: HoopDesign[] = [
  { id: 'orange', name: 'Rim orange', colour: '#ff5a1f', metal: 0, needs: null },
  { id: 'red', name: 'Pillar red', colour: '#b81420', metal: 0, needs: 'fortune' },
  { id: 'white', name: 'Enamel', colour: '#eeeae0', metal: 0, needs: 'rim' },
  { id: 'yellow', name: 'Signal yellow', colour: '#f2b50f', metal: 0, needs: 'buzzer' },
  { id: 'black', name: 'Blackout', colour: '#1b1c1e', metal: 0, needs: 'setpieces' },
  { id: 'brass', name: 'Brass', colour: '#d9a441', metal: 1, needs: 'ten' },
  { id: 'blue', name: 'Blue', colour: '#1f6bff', metal: 0, needs: null, win: 'sprint' },
  { id: 'pink', name: 'Hot pink', colour: '#ff2f92', metal: 0, needs: null, win: 'five-clean' },
  { id: 'lime', name: 'Lime', colour: '#8fe01a', metal: 0, needs: null, win: 'fifteen' },
  { id: 'ice', name: 'Ice blue', colour: '#8fe3ff', metal: 0, needs: null, win: 'untouched', art: 'ice' },
  { id: 'candy', name: 'Candy cane', colour: '#e3142f', metal: 0, needs: null, art: 'candy' },
  { id: 'doughnut', name: 'Doughnut', colour: '#ff6fae', metal: 0, needs: 'sweet', art: 'doughnut' },
  { id: 'caution', name: 'Caution', colour: '#ffc800', metal: 0, needs: 'fragile', art: 'caution' },
  { id: 'rope', name: 'Ship\u2019s rope', colour: '#d8b078', metal: 0, needs: 'hands', art: 'rope' },
  { id: 'rainbow', name: 'Rainbow', colour: '#ff8a1c', metal: 0, needs: 'spectrum', art: 'rainbow' },
  { id: 'neon', name: 'Neon', colour: '#12c2ff', metal: 0, needs: 'neon', art: 'tube' },
  { id: 'pinkglow', name: 'Pink glow', colour: '#ff2fa8', metal: 0, needs: 'neon', art: 'neon' },
  { id: 'chrome', name: 'Chrome', colour: '#dfe6ee', metal: 1, needs: null, price: 3500 },
  { id: 'rose', name: 'Rose gold', colour: '#f0a08c', metal: 1, needs: null, price: 8000 },
  { id: 'amethyst', name: 'Amethyst', colour: '#7a35ee', metal: 0, needs: null, price: 1500 },
  { id: 'turquoise', name: 'Turquoise', colour: '#12c4c0', metal: 0, needs: null, win: 'turbo' },
  { id: 'copper', name: 'Copper', colour: '#d9774a', metal: 1, needs: null, win: 'sharp-fifteen' },
  { id: 'emerald', name: 'Emerald', colour: '#0c9f57', metal: 0, needs: null, price: 1500 },
  { id: 'sailor', name: 'Blue and white', colour: '#1f55c9', metal: 0, needs: null, price: 3000, art: 'sailor' },
];

/** Deep-merge stored data over defaults, so old saves survive new fields. */
function merge<T>(base: T, stored: unknown): T {
  if (typeof base !== 'object' || base === null) return (typeof stored === typeof base ? stored : base) as T;
  if (Array.isArray(base)) return (Array.isArray(stored) ? stored : [...base]) as T;
  const src = (typeof stored === 'object' && stored !== null ? stored : {}) as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(base)) {
    out[k] = v === null ? (src[k] ?? null) : k in src ? merge(v, src[k]) : structuredClone(v);
  }
  if (Object.keys(base).length === 0) Object.assign(out, src);
  return out as T;
}

/** What was for sale once and is no more: the coins go back. */
/** The award that each theme came with before it had a price. Teal was there from the start. */
const THEMES_WON: Record<string, string | null> = { teal: null, blue: 'warm', red: 'handful', green: 'hat', pink: 'quarter', yellow: 'century', black: 'double' };
/** Balls that have been taken out, and the one that came in place of each. See `ballNow`. */
const SWAPPED: Record<string, string> = { stained: 'rainbow', pinkcamo: 'redcamo', wool: 'violet', denim: 'carved', showtime: 'halftone', mintcandy: 'electric', grass: 'clover', sky: 'swirl', sorbet: 'tealorange' };
/** The ball that a player with an older game is shown with. */
export const ballNow = (id: string): string => SWAPPED[id] ?? id;
const GONE: Record<string, number> = { snow: 6000, nero: 10000, sprinkles: 2500,
  'emblem-cherries': 2000, 'emblem-mushroom': 2000, 'emblem-cactus': 2000, 'emblem-doughnut': 3000, 'emblem-pizza': 3000, 'emblem-avocado': 3000, 'emblem-watermelon': 3000, 'emblem-dice': 4000, 'emblem-skateboard': 4000, 'emblem-headphones': 5000, 'emblem-guitar': 5000, 'emblem-gamepad': 6000, 'emblem-robot': 7000, 'emblem-alien': 7000, 'emblem-shark': 8000, 'emblem-trex': 10000, 'emblem-dragon': 12000, 'emblem-unicorn': 12000, 'emblem-diamond': 20000, 'emblem-crown': 30000 };

/** Raise when flicks are measured differently, so old habits are learned afresh. */
const FLICK_READING = 3;
/** What a basket puts in the bank outside Power Play, where they are earned faster but mostly spent. */
export const COINS_A_BASKET = 5;

/** How a thing is come by: an award, a rank, a challenge or coins. */
export interface Terms { id: string; needs: string | null; rank?: number; win?: string; price?: number }

export interface Outcome {
  previousBest: number; isBest: boolean; unlocked: Achievement[];
  xp: number; before: Standing; after: Standing;
  /** Coins that went into the bank. */
  banked: number;
  /** Stars won on the Journey, without the third of a place, which is an award. */
  stars: { place: string; how: string }[];
  /** A better rim for the ball that was played with. */
  rim: Rim | null;
  /** A challenge completed for the first time. */
  firstWin: boolean;
}

/** All that can be unlocked, the biggest things first. */
const KINDS = { place: PLACES, toy: TOYS, theme: THEMES, flame: FLAMES, ball: BALLS, board: BOARDS, hoop: HOOPS, net: NETS, floor: FLOORS, glass: GLASSES };

export class Progress {
  data: Save;
  private storage: Pick<Storage, 'getItem' | 'setItem'> | null;

  constructor(storage: Pick<Storage, 'getItem' | 'setItem'> | null) {
    this.storage = storage;
    let stored: unknown = null;
    try { stored = JSON.parse(storage?.getItem(KEY) ?? 'null'); } catch { /* corrupt or blocked: start fresh */ }
    this.data = merge(FRESH, stored);
    if (this.data.settings.control !== 'motion') this.data.settings.control = 'unset'; // older saves could hold 'touch'
    if (typeof this.data.xp !== 'number' || !(this.data.xp >= 0)) this.data.xp = basketXp(this.data.totals); // old baskets count
    for (const [old, ball] of Object.entries(SWAPPED)) { // bought, earned and played with, all of it goes on with the new one
      if (this.data.ball === old) this.data.ball = ball;
      if (this.data.bought.includes(old)) this.data.bought = this.data.bought.map((b) => (b === old ? ball : b));
      if (this.data.mastery[old]) { this.data.mastery[ball] = this.scoredWith(ball) + this.data.mastery[old]; delete this.data.mastery[old]; }
    }
    // Some have been taken out.
    for (const [kind, items] of Object.entries({ theme: THEMES, floor: FLOORS, glass: GLASSES, board: BOARDS, ball: BALLS, hoop: HOOPS, net: NETS, place: PLACES, wall: WALLS }) as [Kind, { id: string }[]][])
      if (!items.some((it) => it.id === this.data[kind])) this.data[kind] = FRESH[kind];
    for (const [id, price] of Object.entries(GONE)) if (this.data.bought.includes(id)) {
      this.data.bank += price;
      this.data.bought = this.data.bought.filter((b) => b !== id);
    }
    if (!this.data.endlessLives) { this.data.best.endless = 0; this.data.endlessLives = true; }
    if (!this.data.powerTwists) {
      this.earn(); // what the old, easier rounds won is kept
      this.data.best.power = 0;
      this.data.powerTwists = true;
    }
    const worn = unrim(this.data.emblem);
    if (worn) this.wearBall(ballNow(worn.ball)); else this.data.emblem = '';
    this.data.flame = this.flame();
    const s = this.data.settings;
    // Version 1.73 could already read the turning sensor, and kept what it learned that way apart. Speeds of the old way hold, slants do not.
    if (s.flickReading === FLICK_READING - 1) {
      const t = (stored as { settings: { turned?: Partial<Settings> | null } }).settings.turned;
      const sound = [t?.flickSpeed, t?.flickSlant, t?.flickShots].every(Number.isFinite);
      Object.assign(s, sound ? { flickSpeed: t!.flickSpeed, flickSlant: t!.flickSlant, flickShots: t!.flickShots } : { flickSlant: 0, flickShots: Math.min(s.flickShots, 3) }, { flickReading: FLICK_READING });
    }
    if (s.flickReading !== FLICK_READING) Object.assign(s, { flickSpeed: null, flickSlant: 0, flickShots: 0, flickReading: FLICK_READING });
    // The strongest help made every mode too easy, and has moved in with the tuning.
    if (!this.data.highMoved) { if (s.aimHelp === 'high') s.aimHelp = 'medium'; this.data.highMoved = true; }
    this.earn(); // awards added since the last visit count what was already done
    // Themes came with awards once. Who had one keeps it.
    if (stored && !(stored as Partial<Save>).themesPaid) {
      const { achievements, bought, totals } = this.data;
      const had = Object.entries(THEMES_WON).filter(([, award]) => (award ? award in achievements : totals.rounds > 0)).map(([id]) => id);
      this.data.bought = [...new Set([...bought, ...had])];
      this.data.themesPaid = true;
    }
    this.data.seen ??= this.earnedWares();
    this.data.guided ??= [...new Set(this.data.seen.filter((w) => !this.starters.has(w)).map((w) => w.split('-')[0]))];
  }

  save(): void {
    try { this.storage?.setItem(KEY, JSON.stringify(this.data)); } catch { /* private mode or full */ }
  }

  reset(): void {
    const { settings, coached } = this.data;
    this.data = { ...structuredClone(FRESH), xp: 0, settings, coached, flame: FLAMES[0].id };
    this.data.seen = this.earnedWares();
    this.data.guided = [];
    this.save();
  }

  unlocked(item: Terms): boolean {
    return this.data.settings.openAll || this.has(item);
  }
  /** Earned, and not merely opened from the settings. */
  private has(item: Terms): boolean {
    if (item.price) return this.data.bought.includes(item.id);
    if (item.win) return this.data.challenges.includes(item.win);
    if (item.rank) return this.standing.rank >= item.rank;
    return item.needs === null || item.needs in this.data.achievements;
  }

  /** Pays for a look. False without enough coins. */
  buy(kind: Kind, item: Terms): boolean {
    if (!item.price || this.has(item) || this.data.bank < item.price) return false;
    this.data.bank -= item.price;
    this.data.bought.push(item.id);
    this.see([`${kind}-${item.id}`]);
    return true;
  }

  /** Baskets scored with a ball, and the rim they earned it. */
  scoredWith(ball: string): number { return this.data.mastery[ball] ?? 0; }
  rimOf(ball: string): Rim | null { return BALLS.some((b) => b.id === ball) ? rimAt(this.scoredWith(ball)) : null; }
  /** Puts on a ball in the best rim it has. */
  wearBall(ball: string): void { const r = this.rimOf(ball); this.data.emblem = r ? rimmed(ball, r) : ''; }
  /** How the player is shown: the ball that is worn, or else the one played with, if it has a rim. */
  get shown(): string { const r = this.rimOf(this.data.ball); return this.data.emblem || (r ? rimmed(this.data.ball, r) : ''); }

  private wares(which: (it: Terms) => boolean): string[] {
    return Object.entries(KINDS).flatMap(([kind, items]) => (items as Terms[]).filter(which).map((it) => `${kind}-${it.id}`));
  }
  private earnedWares(): string[] { return this.wares((it) => this.has(it)); }
  /** What everyone has from the start. */
  private readonly starters = new Set(this.wares((it) => !it.price && !it.win && (it.rank ? it.rank <= 1 : it.needs === null)));

  /** The first thing of a new kind, which is still to be shown to the player. The biggest kind comes first. */
  get debut(): { kind: string; id: string } | null {
    const won = (w: string) => !this.starters.has(w), fresh = this.fresh.filter(won), earned = this.earnedWares().filter(won);
    for (const kind of Object.keys(KINDS)) {
      if (this.data.guided!.includes(kind)) continue;
      const mine = (w: string) => w.startsWith(`${kind}-`), found = fresh.find(mine) ?? earned.filter(mine).pop();
      if (found) return { kind, id: found.slice(kind.length + 1) };
    }
    return null;
  }
  guide(kind: string): void {
    if (this.data.guided!.includes(kind)) return;
    this.data.guided!.push(kind);
    this.save();
  }
  /** Earned, but not looked at yet, as kind and id. */
  get fresh(): string[] { const seen = new Set(this.data.seen); return this.earnedWares().filter((w) => !seen.has(w)); }
  see(wares: Iterable<string>): void {
    const list = [...wares];
    this.data.seen = [...new Set([...(this.data.seen ?? []), ...list])];
    for (const w of list) if (!this.starters.has(w)) this.guide(w.split('-')[0]); // found without being shown
    this.save();
  }

  /** Takes off whatever is worn but not open. */
  takeOff(): void {
    const { data } = this;
    const kinds = { theme: THEMES, floor: FLOORS, glass: GLASSES, board: BOARDS, ball: BALLS, hoop: HOOPS, net: NETS, place: PLACES, wall: WALLS };
    for (const [kind, items] of Object.entries(kinds) as [keyof typeof kinds, Terms[]][]) {
      const on = items.find((it) => it.id === data[kind]);
      if (!on || !this.unlocked(on)) data[kind] = FRESH[kind];
    }
    data.flame = this.flame();
  }

  /** The one chosen. Before there was a choice, it was the newest one earned. */
  private flame(): string { return (FLAMES.find((f) => f.id === this.data.flame && this.unlocked(f)) ?? flameAt(this.standing.rank)).id; }

  get standing(): Standing { return standing(this.data.xp ?? 0); }

  bestFor(mode: ModeId): number { return mode === 'challenge' || mode === 'practice' ? 0 : this.data.best[mode]; }

  private earn(): Achievement[] {
    const earned: Achievement[] = [];
    // The awards for having awards come last in the list, so they count the ones just earned.
    for (const a of ACHIEVEMENTS) if (!(a.id in this.data.achievements) && a.progress(this.data) >= a.goal) {
      this.data.achievements[a.id] = Date.now();
      earned.push(a);
    }
    return earned;
  }

  /** Put what a game has earned into the bank, once. Also when the player walks out. */
  deposit(s: Session): number {
    if (s.mode === 'practice' || this.paidIn.has(s)) return 0;
    this.paidIn.add(s);
    const coins = s instanceof PowerSession ? s.reward : s.tally.baskets * COINS_A_BASKET;
    this.data.bank += coins;
    this.save();
    return coins;
  }
  private readonly paidIn = new WeakSet<Session>();

  /** Fold a finished round into the save. */
  record(s: Session): Outcome {
    const banked = this.deposit(s);
    const before = this.standing;
    const xp = roundXp(s);
    this.data.xp = before.xp + xp;
    const { totals, best, challenges } = this.data;
    totals.rounds++;
    totals.seconds += s.elapsed;
    totals.attempts += s.tally.attempts;
    totals.baskets += s.tally.baskets;
    const { ball } = this.data, had = this.rimOf(ball);
    // Others see the rims: a ball that was only opened from the settings earns nothing.
    if (s.mode !== 'practice' && this.has(BALLS.find((b) => b.id === ball)!)) this.data.mastery[ball] = this.scoredWith(ball) + s.tally.baskets;
    const rim = this.rimOf(ball);
    if (rim && rim !== had && unrim(this.data.emblem)?.ball === ball) this.wearBall(ball); // the one that is worn gets better by itself
    if (this.data.place === 'beach') totals.beach += s.tally.baskets;
    if (this.data.place === 'forest') totals.forest += s.tally.swish;
    totals.swish += s.tally.swish;
    totals.rim += s.tally.rim;
    totals.bank += s.tally.bank;
    totals.lucky += s.tally.lucky;
    totals.charged += s.charged;
    totals.buzzers += s.buzzerBeaters;
    if (this.data.place === 'roof') totals.roof = Math.max(totals.roof, s.bestStreak);
    if (this.data.place === 'moon' && s.mode === 'power') totals.moon = Math.max(totals.moon, s.result);
    if (this.data.place === 'moon') totals.moonBaskets += s.tally.baskets;
    if (this.data.place === 'ruins' && s.mode === 'smash') totals.ruins = Math.max(totals.ruins, s.result);
    if (this.data.place === 'tokyo') totals.tokyo = Math.max(totals.tokyo, s.bestStreak);
    if (this.data.place === 'london' && s.mode === 'endless') totals.london = Math.max(totals.london, s.result);
    if (this.data.place === 'sahara') totals.sahara += s.tally.lucky;
    if (this.data.place === 'paris') totals.paris = Math.max(totals.paris, s.bestStreak);
    if (this.data.place === 'graveyard' && s.mode === 'smash') totals.graveyard = Math.max(totals.graveyard, s.result);
    if (this.data.place === 'reef' && s.mode === 'power') totals.reef = Math.max(totals.reef, s.result);
    if (this.data.place === 'window' && s.mode === 'endless') totals.window = Math.max(totals.window, s.result);
    if (this.data.place === 'palace' && s.mode === 'classic') totals.palace = Math.max(totals.palace, s.tally.swish);
    if (this.data.place === 'playroom' && s.mode === 'classic') totals.playroom = Math.max(totals.playroom, s.result);
    if (this.data.place === 'cell' && s.mode === 'power') totals.cell = Math.max(totals.cell, s.result);
    if (this.data.place === 'summit' && s.mode === 'power') totals.summit = Math.max(totals.summit, s.result);
    if (this.data.place === 'antarctica' && s.mode === 'glass') totals.antarctica = Math.max(totals.antarctica, s.result);
    const stop = s.mode === 'practice' ? undefined : JOURNEY.find((x) => x.place === this.data.place), won: Outcome['stars'] = [];
    stop?.goals.forEach((g, i) => {
      const id = `${stop.place}-${i + 1}`, was = this.data.journey[id] ?? 0, now = g.adds ? was + g.of(s) : Math.max(was, g.of(s));
      this.data.journey[id] = now;
      if (was < g.goal && now >= g.goal) won.push({ place: stop.place, how: g.how });
    });
    if (s.opened) totals.firsts++;
    if (s instanceof PowerSession) {
      totals.popped += s.popped;
      totals.saved += s.escapes;
      totals.clawed += s.clawed;
      totals.prizes += s.caught;
      totals.cookies += s.cookies;
    }
    totals.bestStreak = Math.max(totals.bestStreak, s.bestStreak);
    // A Power Play run is many rounds long, so it cannot count as one.
    if (s.mode !== 'power') totals.swishRound = Math.max(totals.swishRound, s.tally.swish);
    if (s.mode === 'precision') totals.precisionHits = Math.max(totals.precisionHits, s.tally.baskets);
    const firstWin = s.won && s.challenge !== null && !challenges.includes(s.challenge.id);
    if (firstWin) challenges.push(s.challenge!.id);

    let previousBest = 0;
    let isBest = false;
    if (s.mode !== 'challenge' && s.mode !== 'practice') {
      previousBest = best[s.mode];
      if (s.result > previousBest) { best[s.mode] = s.result; isBest = true; }
    }
    const unlocked = this.earn();
    this.save();
    return { previousBest, isBest, unlocked, stars: won, rim: rim !== had ? rim : null, firstWin, xp, banked, before, after: this.standing };
  }
}
