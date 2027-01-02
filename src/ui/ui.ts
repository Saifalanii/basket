import { MUSIC } from '../audio/sound.ts';
import { nameSign } from './opening';
import type { UpdateState } from '../updates.ts';
import { flavourAt, TOYS, type ToyId } from '../toys/list.ts';
import './style.css';
import type { AimHelp } from '../game/launch.ts';
import {
  ACHIEVEMENTS, starsOf, ballNow, BALLS, HOOPS, type BallDesign, type Achievement, type HoopDesign, type Kind, type Outcome, type Progress,
  COINS_A_BASKET } from '../game/progress.ts';
import { FORTUNES, PRIZES } from '../render/rescue.ts';
import { picturesOf, SHOTS, timesOf, type Picture } from './shots.ts';
import { FLAMES, flameAt, flameOf, titleAt, type Flame, type Standing } from '../game/ranks.ts';
import { boardPicture, floorPicture, hoopPicture, netPicture } from '../render/skins.ts';
import { placePicture, type Rim, rimmed, rimPicture, RIMS, unrim } from '../game/emblems.ts';
import { nth, placesOf, type Card, type Leaderboard, type Row, type Span } from '../online/board.ts';
import { LONGEST, nameTrouble, newName, tidy } from '../online/names.ts';
import { wayTo, type Way } from '../game/ways.ts';
import { BOARDS, FLOORS, GLASSES, NETS, type NetDesign, PLACES, WALLS, type Wall, THEMES, type Board, type Floor, type Glass, type Place, type Theme } from '../render/themes.ts';
import { EndlessSession, FIRST_STEP, LIVES } from '../game/endless.ts';
import { PANES, PAPER, ShatterSession, WORN } from '../game/glass.ts';
import { TideSession } from '../game/tide.ts';
import { PracticeSession } from '../game/practice.ts';
import { FIRST_TWIST, LATE_SECONDS, MISS_SECONDS, MORE_SECONDS, PowerSession, secondsOf, SLOTS, targetOf, twistOf, saves, BACK_FROM, backTo, type Fate, type Grabbed, type PowerId, type Rescue, type Twist } from '../game/power.ts';
import { JOURNEY, STARS_TO_GO_ON, STARS_TO_THE_TOP } from '../game/journey.ts';
import { CHALLENGES, MODES, type Award, type Challenge, type ModeId, type Session } from '../game/rules.ts';

type Child = Node | string | null | false;
type Props = Record<string, unknown>;

function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Props = {}, ...children: Child[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v as EventListener);
    else if (v !== undefined && v !== null) el.setAttribute(k === 'cls' ? 'class' : k, String(v));
  }
  for (const c of children) if (c) el.append(c);
  return el;
}

const fact = (label: string, value: string | number) => h('div', { cls: 'row' }, h('div', {}, label), h('div', { cls: 'num' }, String(value)));

export type ScreenName = 'menu' | 'hud' | 'results' | 'toy-view' | 'none';

export interface Actions {
  tap(): void;
  play(mode: ModeId, challenge?: Challenge): void;
  pause(): void;
  begin(byKey?: boolean): void;
  resume(): void;
  restart(): void;
  finish(): void;
  /** Leave the practice for the game. */
  skip(): void;
  menu(): void;
  chooseMotion(): Promise<string | null>;
  /** Record the next half minute of play. */
  record(): void;
  recorded(): 'off' | 'armed' | 'on' | 'full';
  /** Opens the share sheet; resolves to what happened. */
  sendRecording(): Promise<string>;
  /** Restart in the newer build. */
  update(): void;
  level(): void;
  measureFlick(onCount: (n: number) => void): () => void;
  settingsChanged(): void;
  /** Choose something from the locker. */
  wear(kind: Kind, id: string): void;
  locker(open: boolean): void;
  /** The menu has turned to this mode. */
  showcase(mode: ModeId): void;
  /** Put something on without keeping it. */
  tryOn(kind: Kind, id: string): void;
  bought(): void;
  /** One of the coins of a game reaches the others. */
  counted(): void;
  portraits(ids: string[]): Record<string, string>;
  /** Say when a picture that was still missing can be taken. */
  onPortrait(then: () => void): void;
  /** Sets the ball alight, to show the fire. */
  burn(on: boolean): void;
  /** Photographs of things in the game, or of none if it cannot be done just now. */
  stills(kind: Kind, ids: string[], pixels: number): Promise<Record<string, string>>;
  toyPictures(ids: string[], sharp?: number): Record<string, string>;
  /** Resolves when the toy's pictures have come. */
  toyReady(id: ToyId): Promise<void>;
  /** Take a toy off the shelf. */
  toy(id: ToyId): void;
  toyReset(): void;
  toyHold(on: boolean): void;
  /** In half screen widths. */
  toyDrag(dx: number, dy: number): void;
  /** A finger, from -1 to 1 across and up the screen. */
  toyTouch(what: 'down' | 'move' | 'up', x: number, y: number): void;
  toyDone(): void;
  resetProgress(): void;
  online: Leaderboard;
  /** What others see of this player. */
  card(): Card;
}

type Ware = (Flame | BallDesign | HoopDesign | Theme | Floor | Glass | Board | Place | Wall | NetDesign) & { rank?: number; win?: string; price?: number };
const WARES: [Exclude<Kind, 'flame'>, Ware[]][] = [['theme', THEMES], ['floor', FLOORS], ['glass', GLASSES], ['board', BOARDS], ['ball', BALLS], ['hoop', HOOPS], ['net', NETS], ['place', PLACES], ['wall', WALLS]];
const called = (kind: string, it: Ware) => (kind === 'place' ? `the ${it.name}, a new place` : it.name.toLowerCase().endsWith(kind) ? `the ${it.name}` : `the ${it.name} ${kind}`);
const named = (gifts: [Kind, Ware][]) => gifts.map(([kind, it]) => (kind === 'flame' ? `${it.name} fire` : called(kind, it))).join(' and ');
/** What a rank brings, its fire first. */
const giftsOf = (rank: number): [Kind, Ware][] => [
  ...(rank > 1 && rank <= FLAMES.length ? [['flame', flameAt(rank)] as [Kind, Ware]] : []),
  ...WARES.flatMap(([kind, items]) => items.filter((it) => it.rank === rank).map((it): [Kind, Ware] => [kind, it])),
];

/** The shelves of the Locker, with plain icons that cannot be taken for things to put on. */
const SHELVES: [string, Kind, Ware[], string][] = [
  ['Balls', 'ball', BALLS, '<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 2.100A8 8 0 0 1 16.900 5.700 9.500 9.500 0 0 0 15.100 11H13zM11 4.100V11H8.900A9.500 9.500 0 0 0 7.100 5.700 8 8 0 0 1 11 4.100zM5.700 7.100A7.500 7.500 0 0 1 6.900 11H4.100a8 8 0 0 1 1.600-3.900zm12.600 0a8 8 0 0 1 1.600 3.900h-2.800a7.500 7.500 0 0 1 1.200-3.900zM4.100 13h2.800a7.500 7.500 0 0 1-1.200 3.900A8 8 0 0 1 4.100 13zm4.800 0H11v6.900a8 8 0 0 1-3.900-1.600A9.500 9.500 0 0 0 8.900 13zm4.100 0h2.100a9.500 9.500 0 0 0 1.800 5.300 8 8 0 0 1-3.900 1.600zm4.100 0h2.800a8 8 0 0 1-1.600 3.900 7.500 7.500 0 0 1-1.200-3.900z"/>'],
  ['Hoops', 'hoop', HOOPS, '<rect x="8" y="2.500" width="8" height="6" rx="1.300"/><ellipse cx="12" cy="11.500" rx="9.800" ry="3.700" fill="none" stroke="currentColor" stroke-width="2.800"/><path d="M4.600 16l2.200 5.500M19.400 16l-2.200 5.500M9.400 17l1.300 4.500M14.600 17l-1.300 4.500" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/>'],
  ['Boards', 'board', BOARDS, '<path fill-rule="evenodd" d="M2 19V11C2 6 6.500 3 12 3s10 3 10 8v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zm5-9v7.500h10V10zm2.200 2.200h5.600v3.100H9.200z"/>'],
  ['Nets', 'net', NETS, '<path d="M4 4h16M5 4l3 16M19 4l-3 16M8 20h8M9.700 4l7.600 9M14.300 4l-7.600 9M6.700 13l7 7M17.300 13l-7 7" fill="none" stroke="currentColor" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"/>'],
  ['Themes', 'theme', THEMES, '<path fill-rule="evenodd" d="M12 2C6.300 2 2 6.300 2 12s4.300 10 10 10c1.500 0 2.400-1.100 2.400-2.300 0-1.500-1-1.800-1-2.900 0-.9.700-1.600 1.700-1.600H17c3 0 5-2 5-4.700C22 5.500 17.500 2 12 2zM6.500 13.500a1.700 1.700 0 1 1 0-3.400 1.700 1.700 0 0 1 0 3.400zm3-5a1.700 1.700 0 1 1 0-3.400 1.700 1.700 0 0 1 0 3.400zm5.200 0a1.700 1.700 0 1 1 0-3.400 1.700 1.700 0 0 1 0 3.400zm3.300 4a1.700 1.700 0 1 1 0-3.400 1.700 1.700 0 0 1 0 3.400z"/>'],
  ['Floors', 'floor', FLOORS, '<path d="M6.800 5h2.500L7 19H1.500zM11 5h2l1.300 14H9.700zM14.700 5h2.500l5.300 14H17z"/>'],
  ['Glass', 'glass', GLASSES, '<path fill-rule="evenodd" d="M6 2h12a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3zm-.5 2.500v15h13v-15zM7 13.500L14 6.500h2.500L7 16zM10.500 17.500L17 11v2.500l-4 4z"/>'],
  ['Fire', 'flame', FLAMES, '<path fill-rule="evenodd" d="M12.500 1.500c.8 4-2 5.700-4 8.300-.8-.7-1.200-1.800-1.200-3C5 9 3.800 11.800 3.800 14.300 3.800 19 7.500 22.500 12 22.500s8.200-3.500 8.200-8.200c0-6-5.700-7.300-7.700-12.800zM12 20c-2.200 0-3.700-1.400-3.700-3.400 0-2.300 2.300-3.200 3.600-5.600 1.800 2 3.800 3.200 3.800 5.600 0 2-1.500 3.400-3.700 3.400z"/>'],
  ['Places', 'place', PLACES, '<path d="M1.500 20L9 7.500l4.200 7 2.300-3.500 7 9z"/><circle cx="17.500" cy="6" r="2.800"/>'],
];

type Debut = Kind | 'toy';
/** What the first of each kind is about. */
const DEBUTS: Record<Debut, [title: string, line: string]> = {
  place: ['Your first new place', 'Play here to win its stars. Two of them open the next place.'],
  toy: ['Your first toy', 'Pick it up, spin it and shake it.'],
  theme: ['Your first new theme', 'It changes the colours of the whole game.'],
  flame: ['Your first new fire', 'The ball burns like this when you score again and again.'],
  ball: ['Your first new ball', 'Play with it in every mode.'],
  board: ['Your first new backboard', 'Put it up behind the hoop.'],
  hoop: ['Your first new hoop', 'Put it on your board.'],
  net: ['Your first new net', 'Put it on your hoop.'],
  floor: ['Your first new floor', 'Play on it.'],
  glass: ['Your first new glass', 'It changes the colour of the case.'],
  wall: ['Your first back wall', 'Choose what is behind the board.'],
};

/** Draws the locker anew once a photograph has come. */
let redraw = () => {};
const boardColours = (b: Board) => (b.art ? `background:url(${boardPicture(b, () => redraw())}) center/cover;` : b.finish === 'wood' ? 'background:url(./hoop/plywood.jpg) center/160%;' : '') + `--c:${b.finish !== 'glass' ? b.colour : b.id === 'glass' ? '#ffffff2e' : `${b.colour}a8`};--f:${b.finish === 'glass' ? '#fff' : b.frame}`;
const wonBy = (c: Challenge): [Kind, Ware] | null => {
  for (const [kind, items] of [['board', BOARDS], ['hoop', HOOPS], ['net', NETS]] as [Kind, Ware[]][]) { const it = items.find((b) => b.win === c.id); if (it) return [kind, it]; }
  return null;
};
/** What a challenge brings, or that it is done. */
const prizeOf = (c: Challenge, done: boolean): Node | null => {
  const won = wonBy(c);
  if (!won) return done ? h('span', { cls: 'done' }, 'Done') : null;
  const [kind, it] = won, board = kind === 'board' ? it as Board : null;
  const look = kind === 'net' ? `background-image:url(${netPicture(it as NetDesign)})` : board ? boardColours(board) : `--c:${(it as HoopDesign).colour}`;
  return h('div', { cls: `swatches ${kind} prize`, 'aria-label': `Wins the ${it.name} ${kind}` },
    done ? h('i', { cls: board?.finish ?? '', style: look }) : hidden(), h('span', { cls: done ? 'done' : '' }, done ? 'Won' : it.name));
};

/** Scrolls only the list it is in. `scrollIntoView` would move the whole game along with it. */
const bring = (el: Element | null | undefined, middle = true): void => {
  const list = el?.closest('.body');
  if (!el || !list) return;
  const a = el.getBoundingClientRect(), b = list.getBoundingClientRect();
  if (middle) list.scrollTop += (a.top + a.bottom - b.top - b.bottom) / 2;
  else list.scrollTop += Math.min(0, a.top - b.top - 12) + Math.max(0, a.bottom - b.bottom + 12);
};
/** How far along something is: a bar with the numbers next to it. */
const meter = (now: number, goal: number): HTMLElement => h('div', { cls: 'gauge' },
  h('div', { cls: 'meter' }, h('i', { style: `width:${Math.min(1, now / goal) * 100}%` })),
  h('span', { cls: 'num' }, `${Math.min(now, goal).toLocaleString('en')} / ${goal.toLocaleString('en')}`));
/** Short facts, each on its own, so that none hides in a sentence. */
const chips = (...facts: (string | false)[]): HTMLElement => h('div', { cls: 'chips' }, ...facts.map((f) => f && h('span', {}, f)));

const pct = (n: number) => `${Math.round(n * 100)}%`;
const seconds = (t: number) => {
  const s = Math.ceil(t);
  return t < 10 ? t.toFixed(1) : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

const LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 11V8.2a4 4 0 0 1 8 0V11" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="5.6" y="10.6" width="12.8" height="9" rx="2.4" fill="currentColor"/></svg>';

/** What is not earned yet is only a grey shape, so that it still is a surprise. */
const hidden = (flame = false): HTMLElement => {
  const i = flame ? flameIcon({ edge: '#7d7a88', body: '#96939f', heart: '#b3b0bb' }) : h('i');
  i.classList.add('hidden');
  i.insertAdjacentHTML('beforeend', LOCK);
  return i;
};

const flameIcon = (f: Pick<Flame, 'edge' | 'body' | 'heart'>): HTMLElement => {
  const i = h('i', { cls: 'flame' });
  i.innerHTML = `<svg viewBox="0 0 24 28" aria-hidden="true"><path fill="${f.edge}" d="M12.6 0c1 5-3 7-5.4 10.6C5 9.6 5.2 7.6 5.3 6.2 2.6 9 1 12.5 1 16.3 1 23 5.9 28 12 28s11-4.7 11-11.2C23 9.5 16.2 7.5 12.6 0z"/><path fill="${f.body}" d="M12.8 6.5c.3 4-3.3 5.3-4.7 8.7-.9-.6-1.3-1.5-1.5-2.5C4.9 14.5 4 16.3 4 18.3 4 22.8 7.5 26 12 26s8-3.2 8-7.9c0-5-4.7-6.8-7.2-11.6z"/><path fill="${f.heart}" d="M12.3 14c0 2.6-4.3 4-4.3 7.4C8 23.7 9.7 25.5 12 25.5s4-1.7 4-4c0-3-2.9-4.3-3.7-7.5z"/></svg>`;
  return i;
};

const COIN = '<svg class="coin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="10.4" fill="#d98200"/><circle cx="12" cy="11.2" r="10.4" fill="#ffd23e"/><circle cx="12" cy="11.2" r="6.6" fill="none" stroke="#e89a00" stroke-width="2"/></svg>';
const coins = (n: number): HTMLElement => {
  const el = h('span', { cls: 'coins num', 'aria-label': `${n} coins` }, String(n));
  el.insertAdjacentHTML('afterbegin', COIN);
  return el;
};
const BALLOON = '<path fill="#f0203c" d="M24 3c10 0 16 7 16 16 0 9-8 17-14 18l3 5H19l3-5C16 36 8 28 8 19 8 10 14 3 24 3z"/><path d="M15 18c0-4 2-7 6-8" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" opacity=".8"/><path d="M24 42c3 2-3 3 0 6" fill="none" stroke="#fff" stroke-width="2"/>';
const COOKIE = '<path fill="#b8742a" d="M27 7C37 7 46 16 46 27c0 8-6 15-15 17z"/><path fill="#eab05a" d="M22 6C11 8 3 17 3 28c0 4 1 8 3 11 9-3 14-9 16-17 0 8-1 15 2 22 10-1 18-7 18-16C42 16 33 4 22 6z"/><path d="M22 22c0-5 1-8 3-11" fill="none" stroke="#a7641f" stroke-width="2.6" stroke-linecap="round"/><path fill="#fff3d6" d="M37 35l7 3-2 5-7-3z"/>';
/** A rim that one can look into, with a knotted net below it: half as wide as `wide`, from the middle of the rim at `top` down to `foot`. */
function hoopIcon(wide: number, top: number, foot: number, strands: number): string {
  const flat = wide * 0.34, waist = wide * 0.56, thick = 4.8;
  // Where a strand is, from side to side (-1 to 1) and from the rim (0) to the foot (1).
  const at = (x: number, y: number) => {
    const half = wide - (wide - waist) * (1 - (1 - y) ** 1.6);
    return `${(24 + x * half).toFixed(1)} ${(top + flat * Math.sqrt(Math.max(0, 1 - x * x)) * (1 - y * 0.6) + (foot - top - flat * 0.4) * y).toFixed(1)}`;
  };
  let net = '';
  for (let i = 0; i <= strands; i++) for (const way of [1, -1]) {
    let x = -1 + (2 * i) / strands, go = way, line = `M${at(x, 0)}`;
    for (let k = 1; k <= 3; k++) { if (Math.abs(x + go / strands) > 1.001) go = -go; x += go / strands; line += `L${at(x, k / 3)}`; }
    net += line;
  }
  const rim = (sweep: 0 | 1) => `<path d="M${24 - wide} ${top}a${wide} ${flat} 0 0 ${sweep} ${wide * 2} 0" fill="none" stroke="${sweep ? '#c94a0c' : '#ff7a1c'}" stroke-width="${thick}" stroke-linecap="round"/>`;
  return `${rim(1)}<path d="${net}" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>${rim(0)}`;
}
const arrows = (d: string) => `<path d="${d}" stroke="#ffd23e" stroke-width="3.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const POWER_ICONS: Record<PowerId, string> = {
  time: '<circle cx="24" cy="27" r="17" fill="#36c5ff"/><path d="M18 2h12v5h-3v4h-6V7h-3z" fill="#36c5ff"/><path d="M24 17v10l7 5" fill="none" stroke="#3d1090" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>',
  hot: '<path fill="#ff5a1f" d="M25 2c2 9-6 13-10 19-4-2-4-5-4-8-5 5-7 10-7 16 0 11 9 18 20 18s20-8 20-19C44 17 32 14 25 2z"/><path fill="#ffd23e" d="M25 23c0 5-8 7-8 13 0 5 3 8 7 8s7-3 7-7c0-5-5-8-6-14z"/>',
  double: '<circle cx="18" cy="29" r="14" fill="#d98200"/><circle cx="18" cy="27" r="14" fill="#ffd23e"/><circle cx="31" cy="20" r="14" fill="#d98200"/><circle cx="31" cy="18" r="14" fill="#ffe27a"/><path d="M27 14l8 8m0-8l-8 8" stroke="#a35f00" stroke-width="4" stroke-linecap="round"/>',
  chance: '<path fill="#ff5d8f" d="M24 44C8 33 3 25 3 16 3 9 8 4 14 4c4 0 8 2 10 6 2-4 6-6 10-6 6 0 11 5 11 12 0 9-5 17-21 28z"/><path d="M24 15v16M16 23h16" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
  freeze: '<path d="M24 10v31M11 28c1 9 6 13 13 13s12-4 13-13M15 20h18" stroke="#8fe3ff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="8" r="4.500" fill="none" stroke="#8fe3ff" stroke-width="4"/>',
  swish: '<circle cx="19" cy="27" r="16" fill="#bdeeff"/><path d="M19 18v9l6 4" stroke="#17a566" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 4v16M30 12h16" stroke="#2fce7c" stroke-width="6" stroke-linecap="round"/>',
  gold: '<circle cx="24" cy="24" r="20" fill="#ffc61a"/><path d="M4 24h40M24 4v40M10 10c8 8 8 20 0 28M38 10c-8 8-8 20 0 28" fill="none" stroke="#a86a00" stroke-width="2.600"/><path d="M13 14c3-4 6-5 9-5" stroke="#fff6cf" stroke-width="4" fill="none" stroke-linecap="round"/>',
  rain: '<path d="M13 22.500a7 7 0 0 1-.500-14 10.500 10.500 0 0 1 20-.500A7.300 7.300 0 0 1 35.500 22.500z" fill="#fff"/><path d="M13 25.500v2M35 25.500v2M24 26v5.500" stroke="#8fe3ff" stroke-width="3.200" stroke-linecap="round"/><circle cx="12.500" cy="38.500" r="8.500" fill="#d98200"/><circle cx="12.500" cy="37.300" r="8.500" fill="#ffd23e"/><circle cx="12.500" cy="37.300" r="4.800" fill="none" stroke="#d98200" stroke-width="1.800"/><path d="M36 30.500l2.700 5.500 6.100.900-4.400 4.300 1 6.100-5.400-2.900-5.400 2.900 1-6.100-4.400-4.300 6.100-.900z" fill="#ff8a3d" stroke="#ff8a3d" stroke-width="1.600" stroke-linejoin="round"/>',
  late: '<circle cx="24" cy="26" r="18" fill="#ff3d6e"/><path d="M19 4h10" stroke="#ff3d6e" stroke-width="5" stroke-linecap="round"/><path d="M30 17H20l-1 8c8-3 12 1 11 5-1 5-8 6-12 3" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>',
  board: '<path d="M4 34V22C4 11 12 5 24 5s20 6 20 17v12a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill="#ff9d3b"/><path d="M15 18h18v13H15z" fill="none" stroke="#fff" stroke-width="4"/><circle cx="37" cy="36" r="10" fill="#17a566"/><path d="M37 31v10M32 36h10" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>',
  magnet: '<path d="M12 5v20a12 12 0 0 0 24 0V5" fill="none" stroke="#ff4d5e" stroke-width="10"/><path d="M7 5h10v8H7zM31 5h10v8H31z" fill="#fff"/>',
  rim: hoopIcon(19, 11, 42, 4) + arrows('M9 36H2.500m0 0l3.800-3.800M2.500 36l3.800 3.800M39 36h6.500m0 0l-3.800-3.800M45.500 36l-3.800 3.800'),
};

const powerIcon = (id: PowerId): HTMLElement => {
  const i = h('i');
  i.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true">${POWER_ICONS[id]}</svg>`;
  return i;
};
const heart = (fill: string) => `<path d="M24 42C10 32 5 25 5 17A10 10 0 0 1 24 12 10 10 0 0 1 43 17C43 25 38 32 24 42Z" fill="${fill}"/>`;
const HEART = heart('#ff3d6e'), GONE = heart('#0f101866');
/** Board, rim and net, seen from the front. */
const SLIDE = '<rect x="8" y="2" width="32" height="21" rx="3.500" fill="#fff"/><rect x="18" y="8.500" width="12" height="9.500" rx="1" fill="none" stroke="#ff5a1f" stroke-width="2.400"/><path d="M15 25l3.500 11h11L33 25M20.500 25l5.500 11M27.500 25L22 36M16.500 30.500h15" stroke="#e6dcff" stroke-width="1.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.500 24h21" stroke="#ff5a1f" stroke-width="4.200" stroke-linecap="round"/><path d="M7 41.500h34M10 37.500l-4.500 4 4.500 4M38 37.500l4.500 4-4.500 4" stroke="#ffd23e" stroke-width="3.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
const WHOLE = '<rect x="6" y="6" width="36" height="36" rx="7" fill="#bdeeff"/><path d="M13 24L24 13M13 33L33 13" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';
const CRACKED = '<rect x="6" y="6" width="36" height="36" rx="7" fill="#ff5470"/><path d="M24 22L9 10M24 22l17-9M24 22l-6 19M24 22l14 16M24 22L8 28M16 16l-3 10M31 18l2 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>';
const WATER = '<path d="M3 45V29q5-5 10 0t11 0 11 0 10 0v16z" fill="#1598e0"/><path d="M3 34v-5q5-5 10 0t11 0 11 0 10 0v5q-5-5-10 0t-11 0-11 0-10 0z" fill="#7df0f0"/><path d="M24 3c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13z" fill="#35c6f0"/>';
/** What the save remembers of each mode's guide. */
const PHONE = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="13" y="3" width="22" height="42" rx="5" fill="#fff"/><rect x="16" y="7" width="16" height="34" rx="2" fill="#8f3bff"/><path d="M20 15h8" stroke="#ff7a1c" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="33" r="4.500" fill="#ff7a1c"/></svg>';
const LEAPS = '<path d="M3 45V33q5-5 10 0t11 0 11 0 10 0v12z" fill="#1598e0"/><path d="M24 4l12 13h-7v10h-10V17h-7z" fill="#ff5470"/>';
const SEEN = { power: 'powerGuide', glass: 'risingGuide', smash: 'shatterGuide', endless: 'endlessGuide' } as const;
/** A star of the Journey. */
const starIcon = (won: boolean) => `<svg class="star${won ? ' won' : ''}" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4.500l5.900 12.400 13.600 1.800-9.900 9.500 2.400 13.500L24 35.200l-12 6.500 2.400-13.500-9.900-9.500 13.600-1.800z"/></svg>`;
const ICONS = {
  /** This, the gear and the bear are from Material Design Icons, Apache 2.0. */
  path: '<path d="M18,15A3,3 0 0,1 21,18A3,3 0 0,1 18,21C16.69,21 15.58,20.17 15.17,19H14V17H15.17C15.58,15.83 16.69,15 18,15M18,17A1,1 0 0,0 17,18A1,1 0 0,0 18,19A1,1 0 0,0 19,18A1,1 0 0,0 18,17M18,8A1.43,1.43 0 0,0 19.43,6.57C19.43,5.78 18.79,5.14 18,5.14C17.21,5.14 16.57,5.78 16.57,6.57A1.43,1.43 0 0,0 18,8M18,2.57A4,4 0 0,1 22,6.57C22,9.56 18,14 18,14C18,14 14,9.56 14,6.57A4,4 0 0,1 18,2.57M8.83,17H10V19H8.83C8.42,20.17 7.31,21 6,21A3,3 0 0,1 3,18C3,16.69 3.83,15.58 5,15.17V14H7V15.17C7.85,15.47 8.53,16.15 8.83,17M6,17A1,1 0 0,0 5,18A1,1 0 0,0 6,19A1,1 0 0,0 7,18A1,1 0 0,0 6,17M6,3A3,3 0 0,1 9,6C9,7.31 8.17,8.42 7,8.83V10H5V8.83C3.83,8.42 3,7.31 3,6A3,3 0 0,1 6,3M6,5A1,1 0 0,0 5,6A1,1 0 0,0 6,7A1,1 0 0,0 7,6A1,1 0 0,0 6,5M11,19V17H13V19H11M7,13H5V11H7V13Z"/>',
  bear: '<path d="M15.75 19.13c-.83 0-1.5-.84-1.5-1.88c0-1.03.67-1.87 1.5-1.87s1.5.84 1.5 1.87c0 1.04-.67 1.88-1.5 1.88M12 11.25c-1.24 0-2.25-.84-2.25-1.87c0-1.04 1.01-1.88 2.25-1.88s2.25.84 2.25 1.88c0 1.03-1.01 1.87-2.25 1.87m-3.75 7.88c-.83 0-1.5-.84-1.5-1.88c0-1.03.67-1.87 1.5-1.87s1.5.84 1.5 1.87c0 1.04-.67 1.88-1.5 1.88M12 8.25c.41 0 .75.34.75.75s-.34.75-.75.75s-.75-.34-.75-.75s.34-.75.75-.75M18.75 12c-.32 0-.63.07-.91.2c-.48-.61-1.13-1.13-1.91-1.53c.57-.8.91-1.77.91-2.82v-.06c1.09-.23 1.91-1.2 1.91-2.37c0-1.33-1.09-2.42-2.42-2.42c-.69 0-1.33.29-1.75.75a4.81 4.81 0 0 0-5.16 0C9 3.29 8.36 3 7.67 3C6.34 3 5.25 4.09 5.25 5.42c0 1.16.82 2.13 1.9 2.37v.06c0 1.05.35 2.03.91 2.82c-.77.4-1.42.92-1.9 1.53A2.24 2.24 0 0 0 3 14.25c0 1.25 1 2.25 2.25 2.25h.06c-.04.24-.06.5-.06.75c0 2.07 1.34 3.75 3 3.75c1.01 0 1.9-.63 2.45-1.59c.42.06.85.09 1.3.09s.88-.03 1.3-.09c.55.96 1.44 1.59 2.45 1.59c1.66 0 3-1.68 3-3.75c0-.25-.02-.51-.06-.75h.06c1.25 0 2.25-1 2.25-2.25S20 12 18.75 12"/>',
  locker: '<path fill-rule="evenodd" d="M4.500 1.500h15a2 2 0 0 1 2 2v15.500a2 2 0 0 1-2 2v1.700h-3V21h-9v1.700h-3V21a2 2 0 0 1-2-2V3.500a2 2 0 0 1 2-2zM4.700 3.700v15.100h6.200V3.700zm8.400 0v15.100h6.200V3.700zM6 5.700h3.600v1.500H6zm0 2.700h3.600v1.500H6zm8.400-2.700H18v1.500h-3.600zm0 2.700H18v1.500h-3.600zM8.300 12.200h1.600v3.300H8.300zm5.800 0h1.600v3.300h-1.600z"/>',
  cup: '<path fill-rule="evenodd" d="M7 3h10v2h4v3a5 5 0 0 1-4.600 5 5.400 5.400 0 0 1-3 2v2.600H17V21H7v-3.400h3.600V15a5.400 5.400 0 0 1-3-2A5 5 0 0 1 3 8V5h4zm0 4.200H5.200V8A2.800 2.800 0 0 0 7 10.500zm10 0v3.300A2.800 2.800 0 0 0 18.800 8v-.8z"/>',
  podium: '<circle cx="12" cy="4.200" r="2.700"/><path d="M8.700 9.700a1.200 1.200 0 0 1 1.200-1.200h4.200a1.200 1.200 0 0 1 1.200 1.200V21H8.700z"/><path d="M1.500 14.200A1.200 1.200 0 0 1 2.700 13h4.700v8H2.700a1.200 1.200 0 0 1-1.200-1.200z"/><path d="M16.600 15.500h4.700a1.200 1.200 0 0 1 1.200 1.200v3.100a1.200 1.200 0 0 1-1.200 1.200h-4.700z"/>',
  gear: '<path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z"/>',
  /** A phone that leans both ways. */
  tilt: '<rect x="7.500" y="1.800" width="9" height="16.200" rx="2.200" fill="none" stroke="currentColor" stroke-width="2.200"/><path d="M5 21.800a13 13 0 0 1-3.600-6M19 21.800a13 13 0 0 0 3.600-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M-.100 17l1.100-4.300 3.200 3zM24.100 17l-1.100-4.300-3.200 3z"/>',
};
const CLOCK = '<circle cx="24" cy="26" r="18" fill="#fff"/><path d="M24 16v10l7 5" stroke="#ff3d6e" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 4h10" stroke="#ff3d6e" stroke-width="5" stroke-linecap="round"/>';
const PRIZE_ICON = '<path d="M24 5l5.500 12 13 1.500-9.700 8.800 2.700 12.800L24 33.500 12.500 40l2.700-12.800L5.500 18.500l13-1.500z" fill="#ffc61a" stroke="#ffc61a" stroke-width="5" stroke-linejoin="round"/><path d="M16 19l6 9m0-9l-6 9M26.500 20.500c1-3 6.500-2.500 6 1-.4 2.500-5 4-6 6.500h6.500" stroke="#a35f00" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
const TWIST_ICONS: Record<Twist, string> = {
  slide: SLIDE,
  small: hoopIcon(10, 14, 40, 3) + arrows('M2.500 14H8m0 0L4.200 10.200M8 14l-3.800 3.800M45.500 14H40m0 0l3.800-3.800M40 14l3.800 3.800'),
  short: CLOCK,
  ice: '<path d="M24 3v42M6 13.500l36 21M42 13.500l-36 21" stroke="#8fe3ff" stroke-width="5" stroke-linecap="round"/><path d="M17 6l7 6 7-6M17 42l7-6 7 6M4 21l8.500-3.500L11 8M44 27l-8.500 3.500L37 40M44 21l-8.500-3.500L37 8M4 27l8.500 3.500L11 40" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>',
  wind: '<image href="./paw.webp" width="48" height="48"/>', // the cat's own paw, as in render/paw.ts
  fog: '<rect x="5" y="5" width="38" height="38" rx="9" fill="#e4e9f7"/><path d="M13 33C15 18 23 28 25 18S34 14 36 13" stroke="#7a35ee" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M13 34v5" stroke="#7a35ee" stroke-width="2.500" stroke-linecap="round"/>',
  storm: '<path d="M13 30a9 9 0 0 1 1-18 12 12 0 0 1 22-1 9.500 9.500 0 0 1-1 19z" fill="#a9b8ff"/><path d="M27 19l-9 13h6l-3 13 11-16h-7l4-10z" fill="#ffd23e" stroke="#3a0f8f" stroke-width="1.500" stroke-linejoin="round"/><path d="M12 35l-3 6M38 34l-3 6" stroke="#5fd0ff" stroke-width="3.500" stroke-linecap="round"/>',
};
const TWIST_SHORT: Record<Twist, string> = { slide: 'Moving', storm: 'Storm', fog: 'Fog', ice: 'Ice', wind: 'Cat', small: 'Small rim', short: 'Less time' };
const TWIST_TEXT: Record<Twist, string> = { slide: 'The hoop moves', storm: 'Storm', fog: 'Fog', ice: 'Ice', wind: 'Sneaky cat', small: 'Smaller rim', short: 'Short clock' };
const svg = (inner: string) => `<svg viewBox="0 0 48 48" aria-hidden="true">${inner}</svg>`;
const BALL = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="#ff7a1c"/><path d="M4 24h40M24 4v40M10 10c8 8 8 20 0 28M38 10c-8 8-8 20 0 28" fill="none" stroke="#4a1a3a" stroke-width="2.6"/></svg>';

const PICTURES: Record<Picture, string> = { ...SHOTS, water: WATER, glass: CRACKED, slide: SLIDE, storm: TWIST_ICONS.storm, paw: TWIST_ICONS.wind, balloon: BALLOON, cookie: COOKIE, prize: PRIZE_ICON, clock: CLOCK, star: starIcon(true), phone: PHONE };
function picture(id: Picture): HTMLElement {
  const i = h('i', { 'aria-hidden': 'true' });
  i.innerHTML = PICTURES[id].startsWith('<svg') ? PICTURES[id] : svg(PICTURES[id]);
  return i;
}
/** A goal as pictures and a number. The words next to it say the same. */
function aim(goal: string, n: number): HTMLElement {
  const all = picturesOf(goal), each = all.length > 1 && !goal.includes('of each') ? n / all.length : n, count = each.toLocaleString('en');
  return h('span', { cls: `target${all.length > 1 ? ' many' : ''}${count.length > 3 ? ' long' : ''}`, 'aria-hidden': 'true' }, h('span', {}, ...all.map(picture)), h('b', {}, timesOf(goal) ? `\u00d7${count}` : count));
}

export class UI {
  private readonly screens: Record<string, HTMLElement> = {};
  private readonly root: HTMLElement;
  private readonly progress: Progress;
  private readonly act: Actions;
  mode: ModeId;
  private readonly titleEl = h('div', { role: 'status' });

  private readonly scoreEl = h('b', {}, '0');
  private readonly scoreText = h('small');
  private readonly helpEl = h('div', { cls: 'helping' });
  private readonly comboEl = h('div', { cls: 'combo', 'aria-hidden': 'true' });
  private combo = 0;
  private readonly callEl = h('div', { cls: 'call', role: 'status' });
  private readonly leftNum = h('div', { cls: 'num' });
  private readonly leftText = h('p');
  private readonly rightNum = h('div', { cls: 'num' });
  private readonly rightText = h('p');
  private readonly beginEl = h('button', { cls: 'begin', id: 'begin', hidden: true, onclick: (e: MouseEvent) => this.act.begin(e.detail === 0) });
  private readonly versionEl = h('p', { cls: 'version', role: 'status' }, `Version ${__APP_VERSION__}`);
  private readonly coachEl = h('div', { cls: 'coach', role: 'status', hidden: true });
  private readonly recEl = h('div', { cls: 'rec num', role: 'status' });
  private shown = { score: -1, left: '', right: '' };

  private levelled = 0;
  private helping = '';

  constructor(root: HTMLElement, progress: Progress, act: Actions) {
    this.root = root;
    this.progress = progress;
    this.act = act;
    this.mode = MODES.find((m) => m.id === progress.data.mode)?.id ?? 'classic';
    for (const id of ['menu', 'hud', 'results', 'toy-view']) {
      this.screens[id] = h('section', { cls: 'screen', id });
      root.append(this.screens[id]);
    }
    this.screens.hud.append(
      this.beginEl,
      h('button', { cls: 'pause', 'aria-label': 'Pause', onclick: () => { act.tap(); act.pause(); } }, h('i')),
      this.tiltButton(),
      h('div', { cls: 'score num' }, this.scoreEl, this.scoreText),
      this.helpEl, this.comboEl,
      this.callEl, this.recEl, this.coachEl,
      h('div', { cls: 'foot' }, h('div', {}, this.leftNum, this.leftText), h('div', {}, this.rightNum, this.rightText)),
    );
    this.swiping(this.screens.menu);
    document.addEventListener('keydown', () => document.documentElement.classList.add('keys'));
    document.addEventListener('pointerdown', () => document.documentElement.classList.remove('keys'), true);
    this.renderMenu();
  }

  /** Makes the way the phone is held now the middle. */
  private tiltButton(): HTMLElement {
    const word = h('span', {}, 'Reset tilt'), b = h('button', { cls: 'level', onclick: () => {
      this.act.level();
      word.textContent = 'Done';
      b.classList.add('set');
      this.say('Tilt reset', 'Hold it like this to keep the ball still', 1900, false);
      clearTimeout(this.levelled);
      this.levelled = window.setTimeout(() => { word.textContent = 'Reset tilt'; b.classList.remove('set'); }, 1200);
    } }, word);
    b.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS.tilt}</svg>`);
    return b;
  }

  show(name: ScreenName): void {
    if (name === 'menu') this.renderMenu();
    clearTimeout(this.debutIn);
    if (name === 'menu') this.debut(1100);
    for (const [id, el] of Object.entries(this.screens)) {
      el.classList.toggle('on', id === name);
      el.inert = id !== name;
    }
  }

  // ---- menu ------------------------------------------------------------

  /** The coins that the menu has shown, and how far the count is while those of a game are added. */
  private known: number | null = null;
  private counting: number | null = null;
  private counts = 0;

  /** Back in the menu: the coins earned since fly up to the others, and each is heard as it lands. */
  payOut(): void {
    const to = this.progress.data.bank, from = this.known ?? to, earned = to - from, run = ++this.counts;
    this.known = to;
    this.counting = null;
    if (earned <= 0) return;
    const { menu } = this.screens, many = Math.max(4, Math.min(12, Math.round(earned / 10)));
    const purse = () => menu.querySelector<HTMLElement>('#wallet')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const box = this.root.getBoundingClientRect();
    const plus = h('b', { cls: 'earned num', 'aria-hidden': 'true' }, `+${earned.toLocaleString('en')}`), flying: HTMLElement[] = [plus];
    /** Off to a game or another page: all of it is there at once. */
    const done = () => { if (run === this.counts) this.counting = null; for (const el of flying) el.remove(); };
    const land = (k: number) => {
      if (!menu.classList.contains('on') || run !== this.counts) { done(); return; }
      this.counting = Math.round(from + (earned * k) / many);
      purse().replaceChildren(coins(this.counting));
      purse().animate([{ transform: 'scale(1.1)' }, { transform: 'none' }], { duration: 200, easing: 'ease-out' });
      this.act.counted();
      if (k === many) { this.counting = null; setTimeout(done, 900); }
    };
    this.counting = from;
    purse().replaceChildren(coins(from));
    setTimeout(() => {
      if (!menu.classList.contains('on') || run !== this.counts) { done(); return; }
      const at = purse().getBoundingClientRect(), x = at.left + at.width / 2 - box.left, y = at.top + at.height / 2 - box.top;
      plus.style.cssText = `left:${x}px;top:${at.bottom - box.top + 8}px`;
      this.root.append(plus);
      for (let k = 1; k <= many; k++) {
        const wait = (k - 1) * 120;
        setTimeout(() => land(k), wait + 520);
        if (still) continue;
        const coin = h('i', { cls: 'flying' }), side = ((k * 5) % 7 - 3) * 24;
        coin.innerHTML = COIN;
        coin.style.cssText = `left:${x}px;top:${y}px`;
        flying.push(coin);
        this.root.append(coin);
        coin.animate([
          { transform: `translate(${side}px, ${box.height * 0.42}px) scale(.5)`, opacity: 0 },
          { transform: `translate(${side * 1.25}px, ${box.height * 0.3}px) scale(1.5)`, opacity: 1, offset: 0.3 },
          { transform: 'none', opacity: 1 },
        ], { duration: 520, delay: wait, easing: 'cubic-bezier(.45,0,.75,.6)', fill: 'backwards' }).onfinish = () => coin.remove();
      }
    }, 550);
  }

  private renderMenu(): void {
    const { act, progress } = this;
    this.known = Math.min(this.known ?? Infinity, progress.data.bank); // some may have been spent
    const mode = MODES.find((m) => m.id === this.mode)!;
    const best = progress.bestFor(this.mode);
    const tag = this.mode === 'challenge' ? `${progress.data.challenges.length} of ${CHALLENGES.length} done`
      : !best ? '' : this.mode === 'power' ? `Best ${best} round${best === 1 ? '' : 's'}` : `Best ${best}`;
    const at = MODES.indexOf(mode);
    const guide = { power: () => this.howPower(), glass: () => this.howTide(), smash: () => this.howShatter(), endless: () => this.howEndless() }[this.mode as string];
    const step = (by: number, points: string) => {
      const to = MODES[(at + by + MODES.length) % MODES.length];
      const b = h('button', { cls: 'step', 'aria-label': `${by < 0 ? 'Previous' : 'Next'}: ${to.name}`, onclick: () => this.turn(by) });
      b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${points}"/></svg>`;
      return b;
    };
    const { fresh } = progress, toys = fresh.filter((w) => w.startsWith('toy-')).length, places = fresh.filter((w) => w.startsWith('place-')).length;
    const link = (name: string, icon: string, open: () => void, news = 0) => {
      const b = h('button', { 'data-link': name, onclick: () => { act.tap(); open(); }, 'aria-label': news ? `${name}, ${news} new` : null }, name, news ? h('em', { cls: 'news num' }, String(news)) : null);
      b.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>`);
      return b;
    };
    this.titleEl.replaceChildren(h('h2', {}, mode.name), mode.id === 'precision' ? h('p', { cls: 'pays', 'aria-label': mode.line }, '10 shots', ...([['swish', 3], ['board', 2], ['rim', 1]] as const).map(([id, n]) => h('span', {}, picture(id), `+${n}`))) : h('p', {}, mode.line));
    this.screens.menu.replaceChildren(
      h('h1', {}, nameSign()),
      this.versionEl,
      this.looks(h('button', { cls: 'wallet', id: 'wallet', 'aria-label': `${progress.data.bank} coins. Open the Locker`, onclick: () => { act.tap(); this.locker(); } }, coins(this.counting ?? progress.data.bank))),
      h('div', { cls: 'foot panel' },
        h('div', { cls: 'pages', role: 'group', 'aria-label': 'Game mode' }, ...MODES.map((m) => h('button', {
          'aria-pressed': m.id === this.mode, 'data-mode': m.id, 'aria-label': m.name, onclick: () => this.turn(MODES.indexOf(m) - at),
        }, h('i')))),
        h('div', { cls: 'chooser' }, step(-1, 'M15 4l-8 8 8 8'), this.titleEl, step(1, 'M9 4l8 8-8 8')),
        h('div', { cls: 'modeline' }, tag ? h('b', {}, tag) : null,
          guide ? h('button', { id: 'how', onclick: () => { act.tap(); guide(); } }, 'How it works')
            : this.mode === 'classic' ? h('button', { id: 'practice', onclick: () => { act.tap(); act.play('practice'); } }, 'How to play') : null),
        h('button', { cls: 'primary', id: 'play', onclick: () => {
          act.tap();
          const { data } = progress;
          if (this.mode === 'challenge') this.challenges();
          else if (guide && !data[SEEN[this.mode as keyof typeof SEEN]]) guide();
          else act.play(this.mode);
        } }, this.mode === 'challenge' ? 'Choose a challenge' : 'Play'),
        h('nav', { cls: 'links' },
          link('Journey', ICONS.path, () => this.journey(), places), link('Locker', ICONS.locker, () => this.locker(), fresh.length - toys - places), link('Awards', ICONS.cup, () => this.awards()),
          link('Leaderboard', ICONS.podium, () => this.leaderboard()), link('Toys', ICONS.bear, () => this.toys(), toys), link('Settings', ICONS.gear, () => this.settings()))),
    );
  }

  /** The colour of the theme and the wall behind the hoop, on either side of the coins. */
  private looks(wallet: HTMLElement): HTMLElement {
    const { act, progress: { data } } = this, theme = THEMES.find((t) => t.id === data.theme) ?? THEMES[0], place = PLACES.find((p) => p.id === data.place)!;
    const solid = !!WALLS.find((w) => w.id === data.wall)?.solid;
    const look = (id: string, title: string, now: string, picture: string, go: () => void) => h('button', { id, 'aria-label': `${title}: ${now}. Change it`, onclick: () => { act.tap(); go(); } },
      h('i', { style: picture }), h('span', {}, h('b', {}, title), now));
    return h('div', { cls: 'looks' },
      look('look-theme', 'Theme', theme.name, this.view(PLACES[0]), () => this.locker('theme')),
      wallet,
      // Home is always solid, so there the way to other places stands here instead: the coins stay in the middle.
      data.place === 'none' ? look('look-place', 'Place', 'Home', this.view(PLACES[0]), () => this.journey()) : look('look-wall', 'Back wall', solid ? 'Solid' : 'See-through', this.view(solid ? PLACES[0] : place), () => {
        act.wear('wall', WALLS.find((w) => w.solid !== solid)!.id);
        this.renderMenu();
      }));
  }

  /** The two walls to choose from, wherever a place is up. */
  private wallSwitch(then: () => void): HTMLElement {
    const { act, progress: { data } } = this;
    return h('div', { cls: 'walls' }, h('b', {}, 'Back wall'), h('div', { cls: 'pick', role: 'group', 'aria-label': 'Back wall' },
      ...WALLS.map((w) => h('button', { 'data-wall': w.id, 'aria-pressed': data.wall === w.id, onclick: () => { act.tap(); act.wear('wall', w.id); then(); } }, w.solid ? 'Solid' : 'See-through'))));
  }

  /** Go to another mode, this many further on. The court behind changes with it. */
  private turn(by: number): void {
    if (!by) return;
    this.act.tap();
    this.mode = MODES[(MODES.findIndex((m) => m.id === this.mode) + by + MODES.length) % MODES.length].id;
    this.renderMenu();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.titleEl.animate([{ opacity: 0, transform: `translateX(${Math.sign(by) * 44}px)` }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
    }
    this.act.showcase(this.mode);
  }

  /** Swiping anywhere on the menu turns to the next mode, and does not count as a tap on what is under the finger. */
  private swiping(menu: HTMLElement): void {
    let from: { x: number; y: number } | null = null;
    let swiped = 0;
    menu.addEventListener('pointerdown', (e) => { from = e.isPrimary ? { x: e.clientX, y: e.clientY } : null; });
    menu.addEventListener('pointercancel', () => { from = null; });
    menu.addEventListener('pointerup', (e) => {
      if (!from) return;
      const dx = e.clientX - from.x, dy = e.clientY - from.y;
      from = null;
      if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      swiped = e.timeStamp;
      this.turn(dx < 0 ? 1 : -1);
    });
    menu.addEventListener('click', (e) => { if (swiped && e.timeStamp - swiped < 80) { e.stopPropagation(); e.preventDefault(); } }, true);
  }

  // ---- the first of its kind -------------------------------------------

  private debutIn = 0;
  /** The player is being led to something. */
  private touring = false;

  /** The first place, toy, ball and so on is a big moment: it gets the screen to itself, and the way to it is lit. One at a time. */
  private debut(after: number): void {
    clearTimeout(this.debutIn);
    this.debutIn = window.setTimeout(() => {
      if (this.act.online.news && !this.touring && this.idle()) { this.medalWon(); return; }
      const { debut } = this.progress;
      if (!debut && this.act.online.stranger && !this.touring && this.idle()) { void this.invite(); return; }
      if (!debut || this.touring || !this.idle()) return;
      void this.unveil(debut.kind as Debut, debut.id);
    }, after);
  }

  /** On the menu or the results, with nothing open over it. */
  private idle(): boolean {
    const on = this.root.querySelector('.screen.on')?.id;
    return (on === 'menu' || on === 'results') && !this.root.querySelector('dialog');
  }

  private async unveil(kind: Debut, id: string): Promise<void> {
    this.touring = true;
    const [title, line] = DEBUTS[kind];
    let name: string, picture: HTMLElement;
    if (kind === 'toy') {
      name = TOYS.find((t) => t.id === id)!.name;
      await Promise.race([this.act.toyReady(id as ToyId), new Promise((r) => setTimeout(r, 4000))]);
      if (!this.idle()) { this.touring = false; return; } // the player has gone on meanwhile; it comes the next time
      picture = h('i', { cls: 'still', style: `background-image:url(${this.act.toyPictures([id as ToyId], 2.25)[id]})` });
    } else {
      const it = SHELVES.find((s) => s[1] === kind)![2].find((x) => x.id === id)!;
      name = it.name;
      const still = kind === 'place' ? `./places/${id}-small.jpg` : (await this.act.stills(kind, [id], 720))[id];
      if (!still || !this.idle()) { this.touring = false; return; } // it comes the next time
      picture = h('i', { cls: 'still', style: `background-image:url(${still})` });
    }
    /** Not now: straight back to where the player was. It does not ask again. */
    const skip = () => { d.close(); this.progress.guide(kind); this.touring = false; };
    const d = h('dialog', { cls: 'debut', 'aria-label': title }, this.cross(skip),
      h('p', { cls: 'first' }, title), h('div', { cls: 'stage' }, picture), h('h2', {}, name), h('p', {}, line),
      h('button', { cls: 'primary', id: 'show-me', onclick: () => {
        this.act.tap();
        d.close();
        if (this.root.querySelector('.screen.on')?.id !== 'menu') this.act.menu();
        void this.tour(kind, id);
      } }, 'Show me'));
    d.addEventListener('cancel', (e) => { e.preventDefault(); skip(); });
    d.addEventListener('close', () => d.remove());
    this.root.append(d);
    d.showModal();
  }

  /** Once, after a game of Classic: the place that is waiting on the leaderboard. */
  private async invite(): Promise<void> {
    const { act, act: { online } } = this, results = () => this.root.querySelector('.screen.on')?.id === 'results';
    if (!results()) return;
    const at = await online.preview().catch(() => null); // without a connection it comes another time
    if (!at || !results() || !this.idle() || this.touring || !online.stranger) return;
    online.invited();
    const row = (r: { ball: string; emblem: string; score: number }, name: string, place: number, me = false) => h('div', { cls: me ? 'me' : '' },
      this.spot(place), this.face(r), h('b', {}, name), h('span', { cls: 'num' }, String(r.score)));
    const list = h('div', { cls: 'places' });
    const draw = () => list.replaceChildren(...[at.above && row(at.above, at.above.name, at.above.place), row({ ...act.card(), score: at.score }, 'You', at.place, true),
      at.below && row(at.below, at.below.name, at.below.score === at.score ? at.place : at.place + 1)].filter((x) => !!x));
    draw();
    act.onPortrait(() => { if (d.isConnected) draw(); });
    const d = h('dialog', { cls: 'debut', id: 'invite', 'aria-label': 'The leaderboard' }, this.cross(() => d.close()),
      h('p', { cls: 'first' }, 'The leaderboard'), h('h2', {}, `You\u2019d be ${nth(at.place)}`), h('p', {}, `with your ${at.score} ${at.score === 1 ? 'point' : 'points'} in Classic this week.`),
      list, h('button', { cls: 'primary', id: 'take-place', onclick: () => { act.tap(); d.close(); this.join(() => { this.refill?.(); if (online.joined) this.leaderboard(); }); } }, 'Take your place'));
    d.addEventListener('close', () => d.remove());
    this.root.append(d);
    d.showModal();
  }

  /** One of the first three of last week. */
  private medalWon(): void {
    const { act, act: { online } } = this;
    const leave = () => { online.told(); d.close(); this.debut(900); };
    const d = h('dialog', { cls: 'debut', 'aria-label': 'Last week' }, this.cross(leave),
      h('p', { cls: 'first' }, 'Last week is over'), h('div', { cls: 'stage' }, h('i', { cls: 'still pin', style: `background-image:url(${placePicture(online.medal)})` })),
      h('h2', {}, `You came ${nth(online.medal)}`), h('p', {}, 'on the leaderboard. A new week has started, and everyone is back at zero.'),
      h('button', { cls: 'primary', id: 'new-week', onclick: () => { act.tap(); online.told(); d.close(); this.leaderboard(); } }, 'See the leaderboard'));
    d.addEventListener('cancel', (ev) => { ev.preventDefault(); leave(); });
    d.addEventListener('close', () => d.remove());
    this.root.append(d);
    d.showModal();
  }

  private cross(leave: () => void): HTMLElement {
    const b = h('button', { cls: 'cross', 'aria-label': 'Close', onclick: (e: Event) => { e.stopPropagation(); this.act.tap(); leave(); } });
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    return b;
  }

  /** From the menu to the thing itself, one tap at a time. */
  private async tour(kind: Debut, id: string): Promise<void> {
    const key = kind === 'toy' ? `[data-toy="${id}"]` : `[data-item="${kind === 'ball' || kind === 'hoop' ? id : `${kind}-${id}`}"]`;
    this.leadTo = kind;
    const went = kind === 'place' ? await this.light('[data-link=Journey]', 'Tap Journey', 500) : await this.light(kind === 'toy' ? '[data-link=Toys]' : '[data-link=Locker]', kind === 'toy' ? 'Tap Toys' : 'Tap the Locker', 500);
    if (went) await this.light(kind === 'place' ? `[data-stop="${id}"]` : key, kind === 'toy' ? 'Tap to play with it' : kind === 'place' ? 'Tap to go there' : 'Tap to put it on', 600);
    this.leadTo = null;
    this.progress.guide(kind);
    this.touring = false;
  }
  /** Which shelf the Locker is to open on. */
  private leadTo: Debut | null = null;

  /** Everything goes dark but this one thing, with an arrow to it, until it is tapped. False if the player would rather not. */
  private async light(selector: string, text: string, after: number): Promise<boolean> {
    await new Promise((r) => setTimeout(r, after));
    const find = () => this.root.querySelector<HTMLElement>(selector);
    bring(find());
    const to = find();
    if (!to) return false;
    if (this.root.closest('.turned') || document.querySelector('.turned')) { to.click(); return true; } // the light would fall beside it
    return new Promise((done) => {
      let astray = 0;
      const hole = h('button', { cls: 'hole', 'aria-label': text }), sign = h('div', { cls: 'sign' }, h('b', {}, text));
      sign.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 48 60" aria-hidden="true"><path d="M17 3h14v27h13L24 56 4 30h13z"/></svg>');
      const d = h('dialog', { cls: 'spot', 'aria-label': text }, hole, sign, this.cross(() => end(false)));
      const end = (went: boolean) => { d.close(); d.remove(); if (went) find()?.click(); done(went); };
      hole.addEventListener('click', () => end(true));
      d.addEventListener('cancel', (e) => { e.preventDefault(); end(false); });
      // A tap beside it makes the arrow jump. Whoever keeps doing that is let go.
      d.addEventListener('click', (e) => {
        if (hole.contains(e.target as Node)) return;
        if (++astray >= 4) { end(false); return; }
        sign.animate([{ scale: '1' }, { scale: '1.18' }, { scale: '1' }], { duration: 320 });
      });
      this.root.append(d);
      d.showModal();
      // It follows the thing, should that still move.
      const place = () => {
        const it = find();
        if (!d.isConnected || !it) return;
        const all = d.getBoundingClientRect(), r = it.getBoundingClientRect();
        let { left, top, width, height } = r, edge = 8;
        // In the Locker a button is as tall as the tallest in its row. The light is for the picture and its name, as far from the one as from the other.
        const picture = it.closest('.swatches') && it.querySelector('i');
        if (picture) {
          const inside = document.createRange(), p = picture.getBoundingClientRect();
          inside.selectNodeContents(it);
          const c = inside.getBoundingClientRect(), middle = p.left + p.width / 2, ring = 6;
          const half = Math.max(p.width / 2 + ring, middle - c.left, c.right - middle);
          edge = 13;
          left = middle - half; width = half * 2; top = p.top - ring; height = c.bottom - top - 4;
        }
        const x = left - all.left - edge, y = top - all.top - edge, w = width + edge * 2;
        const middle = Math.max(100, Math.min(all.width - 100, x + w / 2));
        hole.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${height + edge * 2}px${picture ? ';border-radius:32px' : ''}`;
        sign.style.cssText = `left:${middle}px;bottom:${all.height - y + 6}px;--to:${x + w / 2 - middle}px`;
        setTimeout(place, 150);
      };
      place();
    });
  }

  // ---- sheets ----------------------------------------------------------

  /** Opens a bottom sheet. `onclose` runs however it is dismissed. */
  sheet(title: string, body: Child[], opts: { close?: string | null; clear?: boolean; onclose?: () => void; id?: string } = {}): HTMLDialogElement {
    const d = h('dialog', { cls: opts.clear ? 'clear' : '', id: opts.id, 'aria-label': title },
      h('header', {}, h('h2', {}, title),
        opts.close !== null && h('button', { onclick: () => { this.act.tap(); d.close(); } }, opts.close ?? 'Done')),
      h('div', { cls: 'body' }, ...body));
    d.addEventListener('close', () => { d.remove(); opts.onclose?.(); });
    if (opts.close === null) d.addEventListener('cancel', (e) => e.preventDefault());
    else d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    this.root.append(d);
    d.showModal();
    return d;
  }

  /** Height of the panel at the bottom of the current screen, in pixels. */
  panel(): number { return this.root.querySelector<HTMLElement>('.screen.on .panel')?.offsetHeight ?? 0; }

  closeSheets(): void { this.root.querySelectorAll('dialog').forEach((d) => d.close()); }

  controlChoice(then: () => void): void {
    const note = h('p', { role: 'status' });
    const d = this.sheet('Tilt and flick to play', [
      h('p', {}, 'Pocket Hoops reads the motion sensors so that tilting rolls the ball and a flick of the wrist shoots it. Your phone will ask permission. Nothing is recorded or sent anywhere.'),
      note,
      h('div', { cls: 'stack' },
        h('button', { cls: 'primary', id: 'allow-motion', onclick: async (e: Event) => {
          // The permission call has to happen inside this tap, so no await comes before it.
          const pending = this.act.chooseMotion();
          const b = e.currentTarget as HTMLButtonElement;
          b.disabled = true;
          const problem = await pending;
          b.disabled = false;
          if (problem) { note.textContent = problem; note.style.cssText = 'color:#ffd23e;margin-top:12px'; return; }
          d.close(); then();
        } }, 'Turn on motion')),
    ], { close: 'Back', id: 'controls' });
  }

  private challenges(): void {
    const done = this.progress.data.challenges;
    const d = this.sheet('Challenges', CHALLENGES.map((c) => {
      const b = h('button', { cls: 'ware goal', 'data-challenge': c.id, onclick: () => { this.act.tap(); this.challenge(c, () => d.close()); } },
        aim(c.goal, c.target), h('div', {}, h('b', {}, c.name), h('p', {}, c.goal)), done.includes(c.id) ? h('span', { cls: 'done' }, 'Won') : null);
      b.insertAdjacentHTML('beforeend', '<svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg>');
      return b;
    }), { close: 'Back' });
  }

  /** One challenge up close. The game only starts from here, so a tap by mistake does no harm. */
  private challenge(c: Challenge, leave: () => void): void {
    const done = this.progress.data.challenges.includes(c.id), won = wonBy(c);
    const d = this.sheet(c.name, [
      h('div', { cls: 'aim' }, aim(c.goal, c.target), h('p', {}, c.goal)),
      chips(!!c.seconds && `${c.seconds} seconds`, !!c.shots && `${c.shots} shots`, done && 'Already won'),
      won && h('div', { cls: 'ware' }, prizeOf(c, done), h('div', {}, h('b', {}, `${won[1].name} ${won[0]}`), h('p', {}, done ? 'Yours. It is in the Locker' : 'Yours when you win'))),
      h('div', { cls: 'stack' }, h('button', { cls: 'primary', id: 'start-challenge', onclick: () => { this.act.tap(); d.close(); leave(); this.act.play('challenge', c); } }, done ? 'Play again' : 'Start')),
    ], { close: 'Back', id: 'challenge' });
  }

  /** The awards, and the balls with their rims. */
  private awards(tab: 'awards' | 'balls' = 'awards', onclose?: () => void): void {
    const { act } = this, page = h('div'), tabs = h('div', { cls: 'pick wide' });
    const draw = () => {
      tabs.replaceChildren(...([['awards', 'Awards'], ['balls', 'Balls']] as const).map(([id, label]) =>
        h('button', { 'data-tab': id, 'aria-pressed': id === tab, onclick: () => { act.tap(); if (tab !== id) { tab = id; draw(); d.querySelector('.body')!.scrollTop = 0; } } }, label)));
      page.replaceChildren(...(tab === 'awards' ? this.prizes() : this.balls(draw)));
    };
    const d = this.sheet('Awards', [tabs, page], { onclose: () => { if (onclose) onclose(); else this.renderMenu(); } });
    act.onPortrait(() => { if (page.isConnected && tab === 'balls') draw(); });
    draw();
  }

  /** A ball in the rim it has earned, or without one. */
  private coin(ball: string, rim: Rim | null, cls = ''): HTMLElement {
    return h('i', { cls: `coin ${rim ? '' : 'bare'} ${cls}` }, h('i', { style: this.ballPicture(ball) }), rim && h('img', { src: rimPicture(rim), alt: '' }));
  }

  /** Every ball, with the rim that its baskets have earned: it is how others see the player. */
  private balls(redraw: () => void): HTMLElement[] {
    const { act, progress, act: { online } } = this, { data } = progress, shown = unrim(data.emblem)?.ball ?? data.ball;
    const send = () => { progress.save(); void online.send().catch(() => {}); };
    act.portraits(BALLS.map((b) => b.id)); // all at once is quicker
    const open = (b: BallDesign) => {
      const n = progress.scoredWith(b.id), rim = progress.rimOf(b.id), next = RIMS.find((r) => n < r.at), mine = progress.unlocked(b);
      const d = this.sheet(b.name, [
        this.coin(b.id, rim, 'big'),
        h('p', { cls: 'hush' }, !mine ? 'Get this ball in the Locker first' : next ? `${(next.at - n).toLocaleString('en')} more ${next.at - n === 1 ? 'basket' : 'baskets'} with it for ${next.name}` : 'The best ring there is'),
        meter(n, next?.at ?? RIMS[RIMS.length - 1].at),
        h('div', { cls: 'rims' }, ...RIMS.map((r) => h('div', { cls: n < r.at ? 'shut' : '' }, this.coin(b.id, r), h('b', {}, r.name), h('span', { cls: 'num' }, r.at.toLocaleString('en'))))),
        rim && shown === b.id && h('p', { cls: 'hush now' }, 'This is the one others see on the leaderboard'),
        rim && shown !== b.id && h('button', { cls: 'primary', id: 'wear-ball', onclick: () => { act.tap(); progress.wearBall(b.id); send(); d.close(); redraw(); } }, 'Show on the leaderboard'),
        mine && data.ball !== b.id && h('button', { cls: rim && shown !== b.id ? 'secondary' : 'primary', id: 'use-ball', onclick: () => { act.tap(); act.wear('ball', b.id); d.close(); redraw(); } }, 'Play with this ball'),
      ], { id: 'mastery' });
    };
    const rank = (b: BallDesign) => (b.id === data.ball ? -1 : progress.unlocked(b) ? 0 : 1);
    const list = [...BALLS].sort((a, b) => rank(a) - rank(b) || progress.scoredWith(b.id) - progress.scoredWith(a.id));
    return [h('p', { cls: 'hush' }, 'Score with a ball to earn better rings for it. Everyone sees them on the leaderboard.'),
      h('div', { cls: 'rims' }, ...RIMS.map((r) => h('div', {}, this.coin(data.ball, r), h('b', {}, r.name), h('span', { cls: 'num' }, r.at.toLocaleString('en'))))),
      h('div', { cls: 'shelfhead' }, h('h3', {}, 'Your balls'), h('p', {}, `${BALLS.filter((b) => progress.rimOf(b.id)).length} of ${BALLS.length} with a ring`)),
      h('div', { cls: 'pins' }, ...list.map((b) => {
        const n = progress.scoredWith(b.id), next = RIMS.find((r) => n < r.at), mine = progress.unlocked(b);
        return h('button', { cls: mine ? '' : 'shut', 'data-ball': b.id, 'aria-pressed': shown === b.id, onclick: () => { act.tap(); open(b); } }, this.coin(b.id, progress.rimOf(b.id)), h('span', {}, b.name),
          h('small', {}, !mine ? 'Locked' : next ? `${n} / ${next.at}` : 'Done'), mine && !!next && h('div', { cls: 'meter' }, h('i', { style: `width:${(n / next.at) * 100}%` })));
      }))];
  }

  private prizes(): HTMLElement[] {
    const { data } = this.progress;
    const at = this.progress.standing;
    const flames = h('div', { cls: 'flames' }, ...FLAMES.map((f) => {
      const open = this.progress.unlocked(f);
      const icon = open ? flameIcon(f) : hidden(true);
      return h('div', { cls: open ? '' : 'shut', 'aria-label': `${f.name} fire, rank ${f.rank}${open ? '' : ', locked'}` }, icon, h('span', {}, f.name), h('small', {}, `Rank ${f.rank}`));
    }));
    return [this.rankBar(at, at.part), flames, ...ACHIEVEMENTS.map((a) => {
      const now = Math.min(a.goal, a.progress(data));
      const got = a.id in data.achievements;
      const prize = this.prize(a);
      return h('div', { cls: `row award${got ? '' : ' dim'}` }, aim(a.how, a.goal),
        h('div', {}, h('b', {}, a.name), h('p', {}, a.how), prize && h('p', { cls: 'gift' }, `Unlocks ${prize}`),
          !got && a.goal > 1 && meter(now, a.goal)),
        got && h('span', { cls: 'done' }, 'Earned'));
    })];
  }

  private toyPictures: Record<string, string> = {};

  // ---- the journey -----------------------------------------------------

  /** All places on one path, each with its three stars. */
  private journey(from?: string): void {
    const { act, progress } = this, { fresh } = progress;
    const stops = JOURNEY.map((s) => ({ ...s, name: PLACES.find((p) => p.id === s.place)!.name, open: progress.unlocked(PLACES.find((p) => p.id === s.place)!), stars: starsOf(progress.data, s.place) }));
    const won = (s: (typeof stops)[number]) => s.stars.filter((x) => x.won).length;
    // Where there is something to do: the last one that is open, or else the first that still lacks a star.
    const shut = stops.findIndex((s) => !s.open), top = stops.length - 1, now = shut > 0 && shut < top ? stops[shut - 1] : shut === 0 ? undefined : stops.find((s) => s.open && won(s) < 3);
    const all = stops.reduce((n, s) => n + won(s), 0), every = 3 * stops.length;
    const next = h('div', { cls: 'onward', role: 'status' });
    const say = (title: string, line: string) => { next.innerHTML = starIcon(true); next.append(h('div', {}, h('b', {}, title), h('p', {}, line))); };
    const lacks = (i: number) => (i ? STARS_TO_GO_ON - won(stops[i - 1]) : 0);
    const locked = (i: number) => {
      const a = ACHIEVEMENTS.find((x) => x.id === PLACES.find((p) => p.id === stops[i].place)!.needs)!;
      if (i === top) say(`${STARS_TO_THE_TOP - all} more ${STARS_TO_THE_TOP - all === 1 ? 'star opens' : 'stars open'} ${stops[i].name}`, `You have ${all} of ${STARS_TO_THE_TOP}. Win 3 in every place`);
      else if (!i) say(`${a.how} to open ${stops[i].name}`, `You have ${Math.min(a.goal, a.progress(progress.data))}. They count everywhere`);
      else if (stops[i - 1].open) say(`${lacks(i)} more ${lacks(i) === 1 ? 'star opens' : 'stars open'} ${stops[i].name}`, `You have ${won(stops[i - 1])} of 3 ${stops[i - 1].where}`);
      else say(`${stops[i].name} is still far away`, `${stops[i - 1].name} comes first`);
    };
    if (shut >= 0) locked(shut); else if (now) say('Every place is open', `${every - all} stars to go`); else say(`All ${every} stars`, 'You have been everywhere and won it all');
    // The path runs to the right, turns, and comes back.
    const at = (i: number) => { if (i === top) return [50, Math.ceil(top / 4)]; const row = Math.floor(i / 4), c = i % 4; return [12.5 + 25 * (row % 2 ? 3 - c : c), row]; };
    const path = stops.slice(1).map((s, i) => {
      const [x, r] = at(i), [to, q] = at(i + 1), y = (k: number) => 117 + 152 * k, side = x > 50 ? 17 : -17;
      return `<path d="${r === q ? `M${x} ${y(r)}Q${(x + to) / 2} ${y(r) - 26} ${to} ${y(r)}` : `M${x} ${y(r)}C${x + side} ${y(r) + 55} ${x + side} ${y(q) - 55} ${to} ${y(q)}`}" class="${s.open ? 'gone' : ''}"/>`;
    }).join('');
    const high = 78 + 152 * at(top)[1] + 176, map = h('div', { cls: 'map', style: `height:${high}px` });
    map.innerHTML = `<svg viewBox="0 0 100 ${high}" preserveAspectRatio="none" aria-hidden="true"><path d="M12.5 40V117" class="${stops[0].open ? 'gone' : ''}"/>${path}</svg>`;
    const go = (place: string) => { on = true; d.close(); this.stop(place); };
    map.append(h('button', { cls: `home${shut ? '' : ' now'}`, 'data-stop': 'none', onclick: () => { act.tap(); go('none'); } }, h('i', { style: this.view(PLACES[0]) }), h('span', {}, h('b', {}, 'Home'), 'A solid room in your own colour')));
    stops.forEach((s, i) => {
      const [x, row] = at(i), n = won(s), picture = h('i', { style: s.open ? `background-image:url(./places/${s.place}-small.jpg)` : null });
      if (!s.open) picture.innerHTML = LOCK;
      const marks = h('span', { cls: 'trio' }); marks.innerHTML = s.stars.map((_, k) => starIcon(k < n)).join('');
      map.append(h('button', {
        'data-stop': s.place, cls: `${s.open ? '' : 'shut'}${s === now ? ' now' : ''}${i === top ? ' top' : ''}`, style: `left:${x}%;top:${78 + row * 152}px`, 'data-new': fresh.includes(`place-${s.place}`) ? '' : null,
        'aria-label': s.open ? `${s.name}, ${n} of 3 stars` : `${s.name}, locked`,
        onclick: () => { act.tap(); if (s.open) go(s.place); else locked(i); },
      }, picture, h('b', {}, s.name), s.open ? marks : i === top ? h('small', {}, `${all} of ${STARS_TO_THE_TOP} stars`) : null));
    });
    let on = false;
    const count = h('span', { cls: 'count num', 'aria-label': `${all} of ${every} stars` }); count.innerHTML = `${starIcon(true)}${all} of ${every}`;
    const d = this.sheet('Journey', [map], { id: 'journey', onclose: () => { if (!on) this.renderMenu(); } });
    d.querySelector('header h2')!.after(count);
    d.append(next);
    const to = map.querySelector<HTMLElement>(from && from !== 'none' ? `[data-stop=${from}]` : '.now');
    if (to) { const body = d.querySelector('.body')!; body.scrollTop = to.offsetTop - body.clientHeight / 2 + 70; }
  }

  /** What explains this mode, if the player has not seen it yet. */
  private guideTo(mode: ModeId): (() => void) | null {
    const guide = { power: () => this.howPower(), glass: () => this.howTide(), smash: () => this.howShatter(), endless: () => this.howEndless() }[mode as string];
    return guide && !this.progress.data[SEEN[mode as keyof typeof SEEN]] ? guide : null;
  }
  /** The stars of the place where the game was played, over the result. Tap one that is still to be won to play for it. */
  private challengesHere(place: string): void {
    const { act, progress } = this, { data } = progress, at = JOURNEY.findIndex((s) => s.place === place), stop = JOURNEY[at], after = JOURNEY[at + 1];
    const stars = starsOf(data, place), lacks = STARS_TO_GO_ON - stars.filter((s) => s.won).length;
    const beyond = after && at + 1 < JOURNEY.length - 1 ? PLACES.find((p) => p.id === after.place)! : null;
    const d = this.sheet('Challenges', [
      h('p', { cls: 'towin' }, h('b', {}, PLACES.find((p) => p.id === place)!.name),
        beyond && lacks > 0 && !progress.unlocked(beyond) && h('span', {}, `${lacks} more ${lacks === 1 ? 'star opens' : 'stars open'} ${beyond.name}`)),
      h('div', { cls: 'goals', role: 'group', 'aria-label': 'Goals' }, ...stars.map((s, i) => {
        const toy = i === 2 && TOYS.find((t) => t.needs === stop.last);
        const b = h('button', { 'data-goal': i, cls: s.won ? 'done' : '', onclick: () => {
          act.tap();
          const guide = this.guideTo(s.mode);
          this.mode = data.mode = s.mode;
          d.close();
          if (guide) { act.menu(); guide(); } else act.play(s.mode);
        } }, h('div', {}, h('b', {}, s.how.replace(new RegExp(` ${stop.where}$`, 'i'), '')), s.won ? h('small', {}, 'Done') : toy ? h('small', {}, `Wins a toy: ${toy.name}`) : null, s.won ? null : meter(s.now, s.goal)));
        b.disabled = s.won;
        b.insertAdjacentHTML('afterbegin', starIcon(s.won));
        if (!s.won) b.insertAdjacentHTML('beforeend', '<svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>');
        return b;
      }))], { id: 'here' });
  }

  /** One place up close, with the case standing in it above. Coming here takes the player to it. */
  private stop(place: string): void {
    if (place === 'none') { this.home(); return; }
    const { act, progress } = this, { data } = progress, it = PLACES.find((p) => p.id === place)!, stop = JOURNEY.find((s) => s.place === place)!;
    const stars = starsOf(data, place), after = JOURNEY[JOURNEY.indexOf(stop) + 1], beyond = after && PLACES.find((p) => p.id === after.place)!;
    const n = stars.filter((s) => s.won).length, toy = TOYS.find((t) => t.needs === stop.last)!;
    act.locker(true);
    progress.see([`place-${place}`]);
    act.wear('place', place);
    let chosen = Math.max(0, stars.findIndex((s) => !s.won)), leave: 'map' | 'play' = 'map';
    const play = h('button', { cls: 'primary', id: 'play-here', onclick: () => {
      act.tap();
      const { mode } = stars[chosen];
      const guide = this.guideTo(mode);
      leave = 'play';
      this.mode = mode;
      data.mode = mode;
      d.close();
      if (guide) { act.locker(false); this.renderMenu(); guide(); } else { act.locker(false); act.play(mode); }
    } });
    const goals = h('div', { cls: 'goals', role: 'group', 'aria-label': 'Goals' });
    const wall = h('div');
    const draw = () => {
      goals.replaceChildren(...stars.map((s, i) => {
        const gift = s.won ? 'Done' : i === 2 ? `Wins a toy: ${toy.name}` : beyond && after !== JOURNEY[JOURNEY.length - 1] && !progress.unlocked(beyond) && n === STARS_TO_GO_ON - 1 ? `Opens ${beyond.name}` : '';
        const b = h('button', { 'aria-pressed': i === chosen, 'data-goal': i, cls: s.won ? 'done' : '', onclick: () => { act.tap(); chosen = i; draw(); } },
          h('div', {}, h('b', {}, s.how.replace(new RegExp(` ${stop.where}$`, 'i'), '')), gift ? h('small', {}, gift) : null, s.won ? null : h('div', { cls: 'way' }, ...picturesOf(s.how).map(picture), meter(s.now, s.goal))));
        b.insertAdjacentHTML('afterbegin', starIcon(s.won));
        return b;
      }));
      wall.replaceChildren(this.wallSwitch(draw));
      play.textContent = `Play ${MODES.find((m) => m.id === stars[chosen].mode)!.name}`;
    };
    draw();
    const d = this.sheet(it.name, [goals], { clear: true, close: 'Back', id: 'stop', onclose: () => { if (leave === 'map') { act.locker(false); this.renderMenu(); this.journey(place); } } });
    const marks = h('span', { cls: 'trio', 'aria-label': `${n} of 3 stars` }); marks.innerHTML = stars.map((_, k) => starIcon(k < n)).join('');
    d.querySelector('header h2')!.after(marks);
    d.append(h('div', { cls: 'stand' }, wall, play));
  }

  /** The first stop: the room in the solid colour of the theme, and all the themes to choose from. */
  private home(): void {
    const { act, progress } = this, { data } = progress, a = ACHIEVEMENTS.find((x) => x.id === PLACES.find((p) => p.id === JOURNEY[0].place)!.needs)!;
    act.locker(true);
    act.wear('place', 'none');
    let leave: 'map' | 'away' = 'map';
    const away = (then: () => void) => { leave = 'away'; d.close(); act.locker(false); then(); };
    const colours = h('div', { cls: 'colours', role: 'group', 'aria-label': 'Themes' }), name = h('span');
    const draw = () => {
      name.textContent = THEMES.find((t) => t.id === data.theme)!.name;
      colours.replaceChildren(...THEMES.filter((t) => progress.unlocked(t)).map((t) => h('button', { 'data-theme-of': t.id, 'aria-label': t.name, 'aria-pressed': t.id === data.theme, onclick: () => {
        act.tap(); progress.see([`theme-${t.id}`]); act.wear('theme', t.id); draw();
      } }, this.icon('theme', t))));
    };
    draw();
    // What opens the first place. It is no star of Home's own, and it is gone once that place is open.
    const beach = PLACES.find((p) => p.id === JOURNEY[0].place)!;
    const next = progress.unlocked(beach) ? null : h('div', { cls: 'goals' }, h('div', { cls: 'goal' }, hidden(), h('div', {}, h('b', {}, `Next stop: ${beach.name}`), h('small', {}, `${a.how} to open it`), meter(Math.min(a.goal, a.progress(data)), a.goal))));
    const d = this.sheet('Home', [...(next ? [next] : []), h('div', { cls: 'walls' }, h('b', {}, 'Theme'), name), colours], { clear: true, close: 'Back', id: 'stop', onclose: () => { if (leave === 'map') { act.locker(false); this.renderMenu(); this.journey('none'); } } });
    d.append(h('div', { cls: 'stand' },
      progress.data.settings.openAll || THEMES.every((t) => progress.unlocked(t)) ? null : h('button', { cls: 'secondary', id: 'more-themes', onclick: () => { act.tap(); away(() => this.locker('theme')); } }, 'More themes in the Locker'),
      h('button', { cls: 'primary', id: 'play-here', onclick: () => { act.tap(); away(() => { this.mode = 'classic'; data.mode = 'classic'; act.play('classic'); }); } }, 'Play Classic')));
  }

  private toys(): void {
    const { data, fresh } = this.progress;
    const shelf = h('div', { cls: 'toys' }, ...TOYS.map((t) => {
      const open = this.progress.unlocked(t), a = ACHIEVEMENTS.find((x) => x.id === t.needs)!;
      const place = PLACES.find((x) => x.id === t.place);
      const picture = h('i', { 'data-picture': t.id });
      if (!open) picture.insertAdjacentHTML('beforeend', LOCK);
      // One opened from the settings to try it out has no date.
      const on = data.achievements[t.needs];
      const earned = on ? `Unlocked ${new Date(on).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).replaceAll(' ', '\u00a0')}` : 'Tap to play';
      return h('button', { 'data-toy': t.id, 'data-new': fresh.includes(`toy-${t.id}`) ? `toy-${t.id}` : null, cls: open ? '' : 'shut', 'aria-disabled': !open, 'aria-label': `${t.name}${open ? '' : ', locked'}`, onclick: () => {
        if (!open) { this.act.tap(); if (place && !this.progress.unlocked(place)) { d.close(); this.journey(place.id); } else { picture.animate([0, -7, 6, -4, 0].map((x) => ({ transform: `translateX(${x}px)` })), 260); } return; }
        this.progress.see([`toy-${t.id}`]);
        this.act.tap(); d.close(); this.act.toy(t.id);
      } }, picture, h('b', {}, t.name), h('small', {}, open ? earned : place && !this.progress.unlocked(place) ? `Open ${place.name} on the Journey first` : a.how), !open && !(place && !this.progress.unlocked(place)) && meter(a.progress(data), a.goal));
    }));
    const d = this.sheet('Toys', [shelf], { onclose: () => this.renderMenu() });
    bring(d.querySelector('[data-new]'));
    // One picture at a time, so that the shelf opens at once.
    const fill = async (left: HTMLElement[]) => {
      const i = left.shift(), id = i?.dataset.picture as ToyId;
      if (!i || !d.open) return;
      const made = id in this.toyPictures;
      if (!made) await this.act.toyReady(id);
      if (!d.open) return;
      if (!made) this.toyPictures[id] = this.act.toyPictures([id])[id];
      i.style.backgroundImage = `url(${this.toyPictures[id]})`;
      if (made) void fill(left); else setTimeout(() => void fill(left), 30);
    };
    void fill([...shelf.querySelectorAll<HTMLElement>('[data-picture]')]);
  }

  /** The toy has the whole screen, and a finger anywhere on it turns it. */
  showToy(id: ToyId, at: Standing): void {
    const { act } = this, toy = TOYS.find((t) => t.id === id)!, s = this.screens['toy-view'];
    const done = h('button', { cls: 'secondary', id: 'toy-done', onclick: () => { act.tap(); act.toyDone(); this.toys(); } }, 'Done');
    const reset = h('button', { cls: 'secondary', id: 'toy-reset', onclick: () => { act.tap(); act.toyReset(); } }, id === 'hourglass' ? 'Turn over' : 'Reset');
    s.replaceChildren(h('header', {}, h('h2', {}, toy.name), h('div', {}, reset, done)), h('p', {}, id === 'juice' ? h('span', {}, h('b', {}, `${flavourAt(at.rank).name}, ${Math.floor(at.part * 100)}% full`), `Next is ${flavourAt(at.rank + 1).name.toLowerCase()}, in ${at.toNext.toLocaleString('en')} XP`) : toy.hint));
    let finger: { id: number; x: number; y: number } | null = null;
    const touch = (what: 'down' | 'move' | 'up', e: PointerEvent) => act.toyTouch(what, (e.clientX / s.clientWidth) * 2 - 1, 1 - (e.clientY / s.clientHeight) * 2);
    s.onpointerdown = (e) => {
      if (finger || (e.target as Element).closest('button')) return;
      finger = { id: e.pointerId, x: e.clientX, y: e.clientY };
      s.setPointerCapture(e.pointerId);
      act.toyHold(true);
      touch('down', e);
    };
    s.onpointermove = (e) => {
      if (finger?.id !== e.pointerId) return;
      const half = s.clientWidth / 2;
      act.toyDrag((e.clientX - finger.x) / half, (e.clientY - finger.y) / half);
      finger.x = e.clientX; finger.y = e.clientY;
      touch('move', e);
    };
    s.onpointerup = s.onpointercancel = (e) => { if (finger?.id === e.pointerId) { finger = null; act.toyHold(false); touch('up', e); } };
    this.show('toy-view');
  }

  /** What the toy answers, in place of its hint. */
  toySays(text: string): void {
    const p = this.screens['toy-view'].querySelector('p')!;
    if (p.dataset.says === text || (!text && !p.dataset.says)) return;
    p.dataset.says = text;
    p.textContent = text || 'Hmm…';
    p.classList.toggle('answer', !!text);
  }

  /** Says why shaking does nothing. */
  toyNote(text: string): void { this.screens['toy-view'].querySelector('p')!.textContent = `${text} A finger still spins the toy.`; }

  /** Rank, how far through it, and what the next one brings. `from` is where the bar starts filling. */
  private rankBar(at: Standing, from: number, gained: string | null = null): HTMLElement {
    const next = named(giftsOf(at.rank + 1));
    const fill = h('i', { style: `width:${at.part * 100}%` });
    fill.animate([{ width: `${from * 100}%` }, { width: `${at.part * 100}%` }], { duration: 900, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.2,.8,.2,1)' });
    return h('div', { cls: 'rank' }, flameIcon(flameOf(this.progress.data.flame)),
      h('div', {},
        h('div', {}, h('b', {}, `${at.title}, rank ${at.rank}`), h('span', { cls: 'done' }, gained ?? `${at.xp.toLocaleString('en')} XP`)),
        h('div', { cls: 'meter' }, fill),
        h('p', {}, h('b', {}, `${at.toNext.toLocaleString('en')} XP to go`)),
        next && h('p', { cls: 'gift' }, `Rank ${at.rank + 1} unlocks ${next}`)));
  }

  /** What a locked thing asks for, and how far along that is. */
  private toEarn(it: Ware): [string, HTMLElement | null] {
    const { data, standing } = this.progress;
    if (it.rank) return [`Reach rank ${it.rank}`, meter(standing.rank, it.rank)];
    const c = CHALLENGES.find((x) => x.id === it.win);
    if (c) return [`Win the challenge “${c.name}”`, null];
    const a = ACHIEVEMENTS.find((x) => x.id === it.needs)!;
    return [a.how, a.goal > 1 ? meter(a.progress(data), a.goal) : null];
  }

  private floorSwatch(f: Floor): string {
    const t = THEMES.find((x) => x.id === this.progress.data.theme) ?? THEMES[0];
    const ground = f.ground ?? t.ground, wood = f.ground ? f.wood : t.wood;
    const planks = wood ? 'repeating-linear-gradient(90deg,#0004 0 1.5px,#0000 1.5px 9px,#fff3 9px 18px),' : '';
    if (f.pattern) return `background:url(${floorPicture(f)}) center/cover`;
    if (f.photo) return `background:linear-gradient(#0000 72%,${f.photo.lines} 72% 77%,${f.zone && f.zone !== f.ground ? f.zone : '#0000'} 77%),url(./floors/${f.id}.jpg) center/150%`;
    return `background:${planks}linear-gradient(${ground} 70%,${f.zone ?? t.zone} 70%)`;
  }

  /** A picture of the place; or the wall of the theme. */
  private view(p: Place): string {
    if (p.view.length) return `background:url(./places/${p.id}-small.jpg) center/cover`;
    const c = (THEMES.find((x) => x.id === this.progress.data.theme) ?? THEMES[0]).wall;
    return `background:linear-gradient(${c.join()})`;
  }

  /** What it looks like, small. */
  private icon(kind: Kind, it: Ware): HTMLElement {
    if ('heart' in it) return flameIcon(it);
    const style = kind === 'board' ? boardColours(it as Board) : kind === 'ball' ? `background-image:url(${this.act.portraits([it.id])[it.id] ?? 'data:,'})`
      : 'colours' in it ? `background-image:url(${netPicture(it)})`
      : 'colour' in it ? ('art' in it ? `background:url(${hoopPicture(it as HoopDesign)}) center/cover !important;border:0;box-shadow:none` : `--c:${it.colour}`)
        : 'wall' in it ? `background:linear-gradient(${it.wall[1]} 62%,${it.zone} 62% 80%,${it.ground} 80%)`
          : kind === 'glass' ? `--c:${(it as Glass).tint ?? '#d9f2ee'}` : 'view' in it ? this.view(it) : 'solid' in it ? this.view((it.solid ? PLACES[0] : PLACES.find((p) => p.id === this.progress.data.place)) ?? PLACES[0]) : this.floorSwatch(it as Floor);
    return h('i', { cls: 'finish' in it ? it.finish : '', style });
  }

  /** The first look at things just earned: they turn from grey to their colours. */
  private reveal(things: [Kind, Ware][], toy?: ToyId): HTMLElement | null {
    if (!things.length && !toy) return null;
    return h('div', { cls: 'reveal' }, ...things.map(([kind, it]) => h('div', { cls: `swatches prize ${kind === 'flame' ? 'flame-pick' : kind}` }, this.icon(kind, it))),
      toy ? h('i', { cls: 'toy', style: `background-image:url(${this.act.toyPictures([toy])[toy]})` }) : null);
  }

  private prize(a: Achievement): string {
    for (const [kind, items] of WARES) for (const it of items) if (it.needs === a.id) return called(kind, it);
    for (const t of TOYS) if (t.needs === a.id) return `the ${t.name}, a toy to play with`;
    return '';
  }

  private numbers(): HTMLElement[] {
    const { totals: t, best } = this.progress.data;
    const mins = Math.floor(t.seconds / 60);
    return [
      fact('Shot accuracy', t.attempts ? pct(t.baskets / t.attempts) : '–'),
      fact('Baskets', `${t.baskets} of ${t.attempts}`),
      fact('Swishes', t.swish), fact('Off the rim', t.rim), fact('Off the backboard', t.bank), fact('Lucky bounces', t.lucky),
      fact('Best streak', t.bestStreak),
      fact('Classic best', best.classic), fact('Power Play rounds won', best.power), fact('High Tide best', best.glass), fact('Shatter best', best.smash), fact('Moving Target best', best.endless), fact('Precision best', best.precision),
      fact('Games played', t.rounds), fact('Time played', mins < 60 ? `${mins} min` : `${(mins / 60).toFixed(1)} h`),
    ];
  }

  // ---- the leaderboard -------------------------------------------------

  private span: Span = 'week';
  /** How a player is shown: the ball in its rim, or without one. */
  private face({ ball, emblem }: { ball: string; emblem: string }, cls = ''): HTMLElement {
    const r = unrim(emblem);
    return r ? this.coin(ballNow(r.ball), r.rim, cls) : h('i', { cls, style: this.ballPicture(ball) });
  }
  private ballPicture(id: string): string {
    const now = ballNow(id), known = BALLS.some((b) => b.id === now) ? now : 'classic';
    return `background-image:url(${this.act.portraits([known])[known] ?? 'data:,'})`;
  }

  /** Everyone's scores, and from there each player's own numbers. */
  private leaderboard(): void {
    const { act, act: { online } } = this, page = h('div', { cls: 'board' }), spans = h('div', { cls: 'pick wide' }), list = h('div', { cls: 'places' });
    page.append(spans, list, h('button', { cls: 'secondary', id: 'my-stats', onclick: () => { act.tap(); this.stats(load); } }, 'My stats'), h('p', { cls: 'when' }, 'Best game of Classic. A new week starts on Monday.'));
    const row = (r: Row, place: number) => {
      const me = r.id === online.id;
      return h('button', { cls: me ? 'me' : '', onclick: () => { act.tap(); if (me) this.stats(load); else this.player(r); } },
        this.spot(place), this.face(r), h('b', {}, me ? `${r.name} (you)` : r.name), h('span', { cls: 'num' }, String(r.score)));
    };
    const load = () => {
      const span = this.span;
      spans.replaceChildren(...([['week', 'This week'], ['all', 'All time']] as const).map(([id, label]) =>
        h('button', { 'data-span': id, 'aria-pressed': id === span, onclick: () => { act.tap(); if (this.span !== id) { this.span = id; load(); } } }, label)));
      if (!list.childElementCount) list.append(h('p', { cls: 'hush', role: 'status' }, 'Fetching the scores…'));
      online.table(span).then(({ rows, mine }) => {
        if (!page.isConnected || span !== this.span) return;
        const draw = () => {
          const places = placesOf(rows), listed = rows.some((r) => r.id === online.id);
          const own = { ...act.card(), id: online.id, name: online.name, score: mine.score };
          list.replaceChildren(...rows.map((r, i) => row(r, places[i])));
          if (!rows.length) list.append(h('p', { cls: 'hush' }, span === 'week' ? 'Nobody has played yet this week. Be the first.' : 'Nobody has played yet. Be the first.'));
          if (!online.joined) list.append(h('button', { cls: 'primary', id: 'join', onclick: () => { act.tap(); this.join(load); } }, 'Join'));
          else if (mine.place && !listed) list.append(h('p', { cls: 'gap', 'aria-hidden': 'true' }, '···'), row(own, mine.place));
          else if (!listed) list.append(h('p', { cls: 'hush' }, 'Play a game of Classic to get on the list.'));
        };
        act.onPortrait(() => { if (page.isConnected) draw(); });
        draw();
      }, () => {
        if (page.isConnected && span === this.span) list.replaceChildren(h('p', { cls: 'hush', role: 'status' }, 'The scores cannot be reached right now. Yours are kept, and sent later.'),
          h('button', { cls: 'secondary', onclick: () => { act.tap(); list.replaceChildren(); load(); } }, 'Try again'));
      });
    };
    this.sheet('Leaderboard', [page], { id: 'leaderboard' });
    load();
  }

  /** The place in the list: a coin for the first three. */
  private spot(place: number): HTMLElement {
    return place <= 3 ? h('img', { cls: 'n', src: placePicture(place), alt: String(place) }) : h('span', { cls: 'n' }, String(place));
  }

  private who(face: { ball: string; emblem: string }, title: string, line: string, more: Child = null): HTMLElement {
    return h('div', { cls: 'who' }, this.face(face), h('div', {}, h('b', {}, title), h('p', {}, line)), more);
  }

  /** What others can see of one player. */
  private player(r: Row): void {
    this.sheet(r.name, [
      this.who(r, `${titleAt(r.rank)}, rank ${r.rank}`, `${r.score} in Classic`),
      fact('Shot accuracy', `${r.accuracy}%`), fact('Baskets', r.baskets), fact('Best streak', r.streak),
      fact('Power Play rounds won', r.power), fact('High Tide best', r.tide), fact('Shatter best', r.smash), fact('Moving Target best', r.moving), fact('Precision best', r.precision),
    ], { id: 'player' });
  }

  /** All of the player's own numbers, on the leaderboard or not. */
  private stats(changed: () => void): void {
    const { act, act: { online } } = this, { rank } = this.progress.standing;
    let sure = false;
    const leave = h('button', { cls: 'secondary', id: 'leave', onclick: () => {
      act.tap();
      if (!sure) { sure = true; leave.textContent = 'Tap again to delete your scores there'; return; }
      leave.disabled = true; leave.textContent = 'Deleting…';
      online.leave().then(() => { d.close(); changed(); }, () => { leave.disabled = false; sure = false; leave.textContent = 'No connection. Try again later'; });
    } }, 'Leave the leaderboard');
    const d = this.sheet('My stats', [
      this.who(act.card(), online.joined ? online.name : `${titleAt(rank)}, rank ${rank}`, online.joined ? `${titleAt(rank)}, rank ${rank}` : 'Not on the leaderboard yet',
        h('button', { cls: 'secondary', id: 'change-ball', onclick: () => { act.tap(); d.close(); this.awards('balls', () => { changed(); this.stats(changed); }); } }, 'Balls')),
      ...this.numbers(),
      online.joined && h('div', { cls: 'stack' }, h('button', { cls: 'secondary', id: 'rename', onclick: () => { act.tap(); d.close(); this.join(changed); } }, 'Change name'), leave),
    ], { id: 'player' });
  }

  /** Write a name, or take one on offer. Nothing is sent before Join is tapped. */
  private join(then: () => void): void {
    const { act, act: { online } } = this;
    const problem = h('p', { cls: 'hush', role: 'status' });
    const field = h('input', { id: 'name', type: 'text', maxlength: LONGEST, autocomplete: 'off', autocapitalize: 'words', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'done', 'aria-label': 'Your player name',
      oninput: () => { problem.textContent = ''; }, onkeydown: (e: Event) => { if ((e as KeyboardEvent).key === 'Enter') field.blur(); } });
    field.value = online.name || newName();
    const send = () => {
      act.tap();
      const name = tidy(field.value), wrong = nameTrouble(name);
      if (wrong) { problem.textContent = wrong; return; }
      field.blur();
      go.disabled = true; go.textContent = 'One moment…'; problem.textContent = '';
      online.join(name).then(() => { d.close(); then(); }, () => { go.disabled = false; go.textContent = label; problem.textContent = 'That did not work. Check the connection and try again.'; });
    };
    const label = online.joined ? 'Use this name' : 'Join', go = h('button', { cls: 'primary', id: 'join-now', onclick: send }, label);
    // The keyboard lies over the page, so the sheet goes on top of it.
    const view = window.visualViewport;
    const lift = () => {
      const typing = !!view && innerHeight - view.height > 120;
      d.classList.toggle('typing', typing);
      d.style.top = typing ? `${view!.offsetTop + view!.height}px` : '';
      d.style.maxHeight = typing ? `${view!.height - 8}px` : '';
    };
    const d = this.sheet('Your player name', [
      this.face(act.card(), 'newball'),
      h('label', { cls: 'nameline' }, field, h('span', {}, 'Tap the name to write your own')),
      h('button', { cls: 'secondary', id: 'another', onclick: () => { act.tap(); field.value = newName(field.value); problem.textContent = ''; } }, 'Random name'),
      go, problem,
      h('p', { cls: 'hush small' }, 'Everyone can see this name, your ball, your rank, and your scores and shot stats. Better not use your full name.'),
      h('button', { cls: 'quiet', id: 'not-now', onclick: () => { act.tap(); if (!online.joined) online.decline(); d.close(); then(); } }, online.joined ? 'Keep my name' : 'Not now'),
    ], { close: null, id: 'naming', onclose: () => { view?.removeEventListener('resize', lift); view?.removeEventListener('scroll', lift); scrollTo(0, 0); } });
    view?.addEventListener('resize', lift); view?.addEventListener('scroll', lift);
    (document.activeElement as HTMLElement | null)?.blur(); // the keyboard only comes when asked for
  }

  /** After a game of Classic: where it puts the player this week. */
  private refill?: () => void;
  private standingLine(s: Session): HTMLElement | null {
    this.refill = undefined;
    const { act, act: { online } } = this;
    if (s.mode !== 'classic' || !s.score || (!online.joined && online.declined)) return null;
    const line = h('button', { cls: 'standing', id: 'standing' });
    const look = () => { act.tap(); this.leaderboard(); };
    const fill = () => {
      if (this.progress.data.settings.aimHelp === 'high') { line.textContent = 'Aim help High does not count on the leaderboard'; line.onclick = look; return; }
      if (!online.joined) {
        if (online.declined) { line.remove(); return; }
        line.textContent = 'Join the leaderboard'; line.onclick = () => { act.tap(); this.join(fill); };
        return;
      }
      line.textContent = 'Finding your place…'; line.onclick = look;
      online.send().then(() => online.place('week')).then(({ place, score, next }) => {
        const gap = next - score + 1;
        line.replaceChildren(h('strong', {}, nth(place)), place === 1 ? 'this week. Nobody is ahead of you' : `this week, ${gap} ${gap === 1 ? 'point' : 'points'} to pass the next`);
      }).catch(() => { line.textContent = 'No connection. Your score is sent later'; });
    };
    fill();
    this.refill = fill;
    return line;
  }

  /** The shelf that was open last. */
  private shelf: Kind = 'ball';

  private locker(on?: Kind): void {
    const { progress, act } = this;
    act.locker(true);
    act.portraits(BALLS.filter((b) => b.price || progress.unlocked(b)).map((b) => b.id)); // all at once is quicker
    const body = h('div'), note = h('p', { role: 'status', cls: 'note' });
    const tabs = h('nav', { cls: 'tabs', 'aria-label': 'Shelves' }), purse = h('span');
    const isNew = (kind: Kind, id = '') => progress.fresh.some((w) => (id ? w === `${kind}-${id}` : w.startsWith(`${kind}-`)));
    const { leadTo } = this;
    if (on) this.shelf = on;
    else if (leadTo && leadTo !== 'toy') this.shelf = leadTo;
    else if (!isNew(this.shelf)) this.shelf = SHELVES.find(([, kind]) => isNew(kind))?.[1] ?? this.shelf;
    let asked = '';
    /** What is owned, what is for sale, and what has to be won. It stays like this while the shelf is open. */
    let order: Ware[] = [];
    /** What comes after the Locker, or that a game has begun already. */
    let next: (() => void) | null = null, away = false;
    const lead = (way: Way) => {
      if ('challenge' in way) {
        // Back from its card is back in the Locker.
        this.challenge(CHALLENGES.find((c) => c.id === way.challenge)!, () => { away = true; this.mode = 'challenge'; act.locker(false); d.close(); });
        return;
      }
      if ('challenges' in way) { this.mode = 'challenge'; next = () => this.challenges(); }
      else if ('place' in way) next = () => (progress.unlocked(PLACES.find((p) => p.id === way.place)!) ? this.stop(way.place) : this.journey());
      else this.mode = way.mode ?? (this.mode === 'challenge' ? 'classic' : this.mode);
      d.close();
    };
    const wear = (kind: Kind, it: Ware) => { asked = ''; progress.see([`${kind}-${it.id}`]); act.wear(kind, it.id); note.replaceChildren(); };
    const pick = (kind: Kind, it: Ware) => {
      if (progress.unlocked(it)) { wear(kind, it); return; }
      asked = kind + it.id;
      if (!it.price) { act.wear(kind, progress.data[kind]); const [how, far] = this.toEarn(it); note.replaceChildren(h('div', {}, h('b', {}, it.name), h('p', {}, how), far), h('button', { cls: 'go-there', id: 'go-there', onclick: () => { act.tap(); lead(wayTo(it)); } }, 'Go there')); return; }
      // Put on to look at. It comes off again unless it is bought.
      act.tryOn(kind, it.id);
      const short = it.price - progress.data.bank;
      if (short > 0) { note.replaceChildren(h('div', {}, h('b', {}, it.name, coins(it.price)), h('p', {}, `${short.toLocaleString('en')} coins to go. A basket brings ${COINS_A_BASKET}`), meter(progress.data.bank, it.price))); return; }
      note.replaceChildren(h('b', {}, it.name), h('button', { cls: 'buy', id: 'buy', onclick: () => {
        act.tap();
        if (progress.buy(kind, it)) { act.bought(); wear(kind, it); note.replaceChildren(h('b', {}, `${it.name} is yours`), h('p', {}, 'It is on now')); }
        draw();
      } }, 'Buy for ', coins(it.price)));
    };
    const cells = (kind: Kind, items: Ware[]) => h('div', { cls: `swatches ${kind === 'flame' ? 'flame-pick' : kind}` }, ...items.map((it) => {
      const open = progress.unlocked(it), sale = !open && it.price;
      return h('button', {
        'aria-pressed': it.id === progress.data[kind], 'data-item': kind === 'ball' || kind === 'hoop' ? it.id : `${kind}-${it.id}`, 'data-asked': asked === kind + it.id,
        'aria-label': open ? it.name : sale ? `${it.name}, ${it.price} coins` : `${it.name}, locked`,
        'data-new': isNew(kind, it.id) ? '' : null, onclick: () => { act.tap(); pick(kind, it); draw(); bring(body.querySelector('[data-asked=true]'), false); },
      }, open || sale ? this.icon(kind, it) : hidden(kind === 'flame'), it.name, sale ? coins(it.price!) : null);
    }));
    const draw = () => {
      const { shelf } = this;
      purse.replaceChildren(coins(progress.data.bank));
      body.replaceChildren(...((shelf === 'place' || shelf === 'theme') && progress.data.place !== 'none' ? [this.wallSwitch(draw)] : []), cells(shelf, order));
      for (const b of tabs.querySelectorAll<HTMLElement>('button')) {
        b.setAttribute('aria-pressed', String(b.dataset.shelf === shelf));
        b.toggleAttribute('data-dot', isNew(b.dataset.shelf as Kind));
      }
    };
    const turn = (kind: Kind) => {
      if (asked) act.wear(this.shelf, progress.data[this.shelf]); // off with what was only tried on
      this.shelf = kind;
      asked = '';
      note.replaceChildren();
      const place = (it: Ware) => (progress.unlocked(it) ? 0 : it.price ? 1 : 2);
      order = [...SHELVES.find((s) => s[1] === kind)![2]].sort((a, b) => place(a) - place(b) || (place(a) === 1 ? a.price! - b.price! : 0)); // the dearest last
      act.burn(kind === 'flame');
      draw();
      const tab = tabs.querySelector<HTMLElement>('[aria-pressed=true]')!;
      tabs.scrollLeft = tab.offsetLeft - tabs.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2;
      const first = body.querySelector('[data-new]');
      if (first) bring(first); else if (body.parentElement) body.parentElement.scrollTop = 0;
    };
    tabs.append(...SHELVES.map(([name, kind, , icon]) => {
      const b = h('button', { 'data-shelf': kind, onclick: () => { act.tap(); turn(kind); } }, name);
      b.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>`);
      return b;
    }));
    act.onPortrait((redraw = () => { if (body.isConnected) draw(); }));
    const d = this.sheet('Locker', [body], { clear: true, onclose: () => { if (away) return; act.locker(false); this.renderMenu(); next?.(); }, id: 'locker' });
    d.querySelector('header h2')!.after(purse);
    d.querySelector('header')!.after(tabs);
    d.append(note);
    turn(this.shelf);
  }

  /** The tuning settings stay out of sight until the version line in Settings is tapped five times. */
  private tuning = false;

  settings(onclose?: () => void): void {
    const { act, progress } = this;
    const body = h('div');
    const draw = () => {
      const s = progress.data.settings;
      const set = () => { progress.save(); act.settingsChanged(); };
      const row = (name: string, hint: string, control: Node) => h('div', { cls: 'row' }, h('div', {}, name, hint ? h('p', {}, hint) : null), control);
      const slider = (key: 'tilt' | 'sensitivity' | 'effects' | 'music', min: number, max: number, label: string) => {
        const i = h('input', { type: 'range', min, max, step: 0.05, value: s[key], 'aria-label': label });
        i.addEventListener('input', () => { s[key] = +i.value; set(); });
        return i;
      };
      const toggle = (key: 'autoLevel' | 'slowMotion' | 'placeSound' | 'openAll', label: string) => {
        const b = h('button', { cls: 'switch', role: 'switch', 'aria-checked': s[key], 'aria-label': label, onclick: () => {
          act.tap(); s[key] = !s[key]; b.setAttribute('aria-checked', String(s[key])); set();
        } });
        return b;
      };
      const pick = (options: [string, string][], current: string, choose: (v: string) => void) => h('div', { cls: 'pick' },
        ...options.map(([v, label]) => h('button', { 'aria-pressed': v === current, onclick: () => { act.tap(); choose(v); } }, label)));

      let sure = false;
      const reset = h('button', { cls: 'secondary', onclick: () => {
        act.tap();
        if (!sure) { sure = true; reset.textContent = 'Tap again to erase scores, rank and awards'; return; }
        act.resetProgress(); reset.textContent = 'Progress erased'; sure = false;
      } }, 'Reset progress');

      /** These read the sensors, which iOS only starts from inside a tap. */
      const sensing = (then: () => void) => void act.chooseMotion().then((problem) => {
        if (problem) body.prepend(h('p', { role: 'status', style: 'color:#ffd23e' }, problem)); else then();
      });

      const waiting = act.recorded() === 'armed' || act.recorded() === 'on';
      const record = h('button', { cls: 'secondary', id: 'record', onclick: () => {
        act.tap(); act.record(); record.textContent = 'Now play';
      } }, waiting ? 'Now play' : 'Record');

      let taps = 0;
      const version = h('p', { cls: 'build', onclick: () => {
        if (++taps < 5) return;
        this.tuning = !this.tuning; act.tap(); draw();
      } }, `Version ${__APP_VERSION__}`);
      const hidden = !this.tuning ? [] : [
        h('h3', {}, 'Tuning'),
        row('Open everything', 'Toys, balls, fire and the rest', toggle('openAll', 'Open everything')),
        row('First unlocks', 'Shows the first of each kind again, one each time you come to the menu', h('button', { cls: 'secondary', id: 'again-debuts', onclick: (e: Event) => {
          act.tap(); progress.data.guided = []; progress.save(); (e.currentTarget as HTMLElement).textContent = 'Ready';
        } }, 'Show again')),
        row('Reset tilt each game', 'Uses how you hold the phone when a game starts', toggle('autoLevel', 'Reset tilt each game')),
        row('Your flick', s.flickShots >= 5 ? 'Matched to how you shoot' : 'Learns from your shots as you play', h('button', { cls: 'secondary', onclick: () => {
          act.tap(); sensing(() => this.measure(draw));
        } }, 'Relearn')),
        row('Tilt response', '', slider('tilt', 0.5, 1.8, 'Tilt response')),
        row('Flick response', '', slider('sensitivity', 0.6, 1.6, 'Flick response')),
        row('Record my play', 'Saves 30 seconds of phone movement and the ball\u2019s path. Nothing is sent until you share it.', record),
        ...(act.recorded() === 'full' ? [h('div', { cls: 'stack' }, this.sendButton('secondary'))] : []),
      ];

      body.replaceChildren(...[
        h('h3', {}, 'Playing'),
        row('Reset tilt', 'Hold the phone the way you like to play, then tap', h('button', { cls: 'secondary', onclick: (e: Event) => {
          const b = e.currentTarget as HTMLElement;
          sensing(() => { act.level(); b.textContent = 'Done'; setTimeout(() => { b.textContent = 'Reset'; }, 1500); });
        } }, 'Reset')),
        row('Aim help', 'How much your shots bend towards the hoop', pick([['low', 'Low'], ['medium', 'Normal'], ...(this.tuning || s.aimHelp === 'high' ? [['high', 'High'] as [string, string]] : [])], s.aimHelp, (v) => {
          s.aimHelp = v as AimHelp; set(); draw();
        })),
        row('Slow motion', 'On important shots', toggle('slowMotion', 'Slow motion')),
        h('h3', {}, 'Sound'),
        row('Sound effects', '', slider('effects', 0, 1, 'Sound effects')),
        ...(MUSIC ? [row('Music', 'On the menu', slider('music', 0, 1, 'Music'))] : []),
        row('Place sounds', 'Like the waves at the beach', toggle('placeSound', 'Place sounds')),
        ...hidden,
        h('div', { cls: 'stack' }, reset),
        version,
      ]);
    };
    draw();
    this.sheet('Settings', [body], { onclose });
  }

  private sendButton(cls: string): HTMLElement {
    const b = h('button', { cls, id: 'send', onclick: () => {
      this.act.tap();
      void this.act.sendRecording().then((said) => { b.textContent = said; });
    } }, 'Send recording');
    return b;
  }

  /** Shows whether this is the newest build, with a button when it is not. */
  updates(state: UpdateState): void {
    const name = `Version ${__APP_VERSION__}`;
    if (state !== 'ready') {
      this.versionEl.textContent = name + { unknown: '', checking: ', checking\u2026', latest: ', up to date', loading: ', getting a new one\u2026' }[state];
      return;
    }
    const b = h('button', { id: 'update', onclick: () => { this.act.tap(); b.textContent = 'Updating\u2026'; this.act.update(); } }, 'New version ready. Tap to update');
    this.versionEl.replaceChildren(b);
  }

  recording(left: number | null): void {
    const text = left === null ? '' : `Recording ${left}`;
    if (this.recEl.textContent !== text) this.recEl.textContent = text;
  }

  private measure(done: () => void): void {
    const dots = [0, 1, 2].map(() => h('i'));
    const text = h('p', { style: 'text-align:center' }, 'Flick at the hoop three times, the way you like to shoot. Pause between each.');
    const stop = this.act.measureFlick((n) => {
      dots.forEach((d, i) => d.classList.toggle('on', i < n));
      if (n >= 3) { text.textContent = 'Got it. That is now a perfect-power shot.'; setTimeout(() => d.close(), 1100); }
    });
    const d = this.sheet('Your flick', [text, h('div', { cls: 'dots' }, ...dots)], { close: 'Cancel', onclose: () => { stop(); done(); } });
  }

  pauseSheet(endless: boolean, recorded = false): void {
    let next: () => void = this.act.resume;
    const choose = (fn: () => void) => () => { this.act.tap(); next = fn; d.close(); };
    const d = this.sheet(recorded ? 'Recorded' : 'Paused', [h('div', { cls: 'stack', style: 'margin-top:4px' },
      recorded && this.sendButton('primary'),
      h('button', { cls: recorded ? 'secondary' : 'primary', id: 'resume', onclick: choose(this.act.resume) }, 'Resume'),
      endless && h('button', { cls: 'secondary', id: 'finish', onclick: choose(this.act.finish) }, 'Finish and save score'),
      h('button', { cls: 'secondary', onclick: choose(this.act.restart) }, 'Restart'),
      h('button', { cls: 'secondary', onclick: () => { this.act.tap(); this.settings(); } }, 'Settings'),
      h('button', { cls: 'secondary', id: 'quit', onclick: choose(this.act.menu) }, 'Quit to menu'))],
    { close: null, id: 'paused', onclose: () => next() });
    d.addEventListener('cancel', () => d.close());
  }

  /** A mode in three pictures, shown before the first go. */
  private guide(mode: 'power' | 'glass' | 'smash' | 'endless', steps: [picture: string, title: string, line: string, more?: Node][]): void {
    const d = this.sheet(MODES.find((m) => m.id === mode)!.name, [
      ...steps.map(([picture, title, line, more]) => {
        const i = h('i');
        i.innerHTML = picture;
        return h('div', { cls: 'ware' }, i, h('div', {}, h('b', {}, title), line && h('p', {}, line), more ?? null));
      }),
      h('div', { cls: 'stack' }, h('button', { cls: 'primary', id: `start-${mode}`, onclick: () => {
        this.act.tap();
        this.progress.data[SEEN[mode]] = true;
        this.progress.save();
        d.close();
        this.act.play(mode);
      } }, 'Start')),
    ], { close: 'Back', id: `how-${mode}` });
  }

  private howPower(): void {
    const dangers = h('div', { cls: 'dangers' }, ...(Object.keys(TWIST_ICONS) as Twist[]).map((t) => {
      const el = h('span', {}, TWIST_SHORT[t]);
      el.insertAdjacentHTML('afterbegin', svg(TWIST_ICONS[t]));
      return el;
    }));
    this.guide('power', [
      [BALL, 'Bring the number to zero', 'It shows the points you still need.', chips('30 seconds', `Miss: \u2212${MISS_SECONDS} seconds`)],
      [svg(TWIST_ICONS.storm), `From round ${FIRST_TWIST} it gets harder`, '', dangers],
      [svg(PRIZE_ICON), 'Hit the prizes in the air', 'Wait until one is over the hoop.', chips('Hit it and score: prize \u00d7 2', 'Miss: no time lost')],
      [COIN, 'Spend your coins in this run', 'Each round you beat pays the Locker.', chips('Power-ups', 'Three rescues')],
    ]);
  }

  private howEndless(): void {
    this.guide('endless', [
      [svg(HEART), `You have ${LIVES} lives`, 'Miss: \u22121 life', chips('No clock, take your time')],
      [svg(SLIDE), 'The hoop starts to slide', 'Shoot where it will be.', chips(`After ${FIRST_STEP} baskets`, 'Faster and faster')],
      [svg(SHOTS.swish), 'Swish: +1 life', 'The ball touches only the net.'],
    ]);
  }

  private howTide(): void {
    this.guide('glass', [
      [svg(WATER), 'The water is rising', 'If it reaches the hoop, you lose.', chips('Faster and faster')],
      [svg(SHOTS.basket), 'Score: the water goes down', 'The ball floats. Flick it out of the water.', chips('Most with a swish')],
      [svg(LEAPS), 'Don\u2019t miss', 'Miss: the water goes up.'],
    ]);
  }

  private howShatter(): void {
    this.guide('smash', [
      [svg(WHOLE), 'Don\u2019t hit the glass', 'Hard shots crack it. Rolling does not.', chips('No clock, take your time')],
      [svg(CRACKED), `${PANES} cracks and it breaks`, 'Then the game is over.'],
      [svg(SHOTS.basket), 'Score as much as you can', 'The glass gets thinner, the hoop smaller.', chips(`From shot ${PAPER} every miss cracks it`, `From shot ${WORN} it cracks by itself`)],
    ]);
  }

  /** What the round won brought, and one power-up for the next. */
  shop(run: PowerSession, go: () => void): void {
    const body = h('div');
    const say = ([title, line]: string[]) => h('div', {}, h('b', {}, title), h('p', {}, line));
    const draw = () => body.replaceChildren(
      h('div', { cls: 'purse' }, coins(run.coins), say(run.bought.length === SLOTS ? ['You are ready', 'You have 2 power-ups.']
        : run.bought.length ? ['Choose 1 more', `For round ${run.round + 1}`]
        : run.offers.some((p) => p.price <= run.coins) ? ['Choose 1 or 2', `For round ${run.round + 1}`]
          : ['Not enough yet', 'Save them for the next round.'])),
      ...run.offers.map((p) => {
        const mine = run.bought.includes(p.id);
        return h('button', {
          cls: `ware${mine ? ' mine' : ''}`, 'data-power': p.id, disabled: mine || run.bought.length === SLOTS || p.price > run.coins ? '' : null,
          onclick: () => { if (run.buy(p.id)) { this.act.tap(); draw(); } },
        }, powerIcon(p.id), h('div', {}, h('b', {}, p.name), h('p', {}, p.line)), mine ? h('span', { cls: 'done' }, 'Bought') : coins(p.price));
      }),
      this.saving(run),
      this.upNext(run),
      h('div', { cls: 'stack' }, h('button', { cls: 'primary', id: 'next-round', onclick: () => { this.act.tap(); d.close(); } },
        `Start round ${run.round + 1}`)));
    const d = this.sheet(`Round ${run.round} won`, [body], { close: null, id: 'shop', onclose: go });
    draw();
  }

  /** Spend or save: how far these coins go towards a second try in the next round. */
  private saving(run: PowerSession): HTMLElement {
    const price = run.cheapest(run.round + 1);
    if (price === null) return h('p', { cls: 'saving' }, h('b', {}, 'Rescues', h('em', {}, 'All used')));
    const short = price - run.coins;
    return h('p', { cls: `saving${short > 0 ? '' : ' enough'}` }, h('b', {}, 'Rescue if you lose', coins(price)),
      h('span', { role: 'img', 'aria-label': `${run.coins} of ${price} coins`, style: `--k:${Math.min(1, run.coins / price)}` }),
      short > 0 ? `${short} coins to go` : 'You have enough');
  }

  /** The clock has run out. Without enough coins it still shows what a rescue costs. `choose` gets null for no, thanks. */
  rescue(run: PowerSession, choose: (kind: Rescue | null) => void): void {
    const purse = run.coins, short = run.cheapest()! - purse, last = run.rescues.length === 1;
    let kind: Rescue | null = null;
    const offer = (id: Rescue, icon: string, name: string, line: string) => {
      const price = run.rescuePrice(id), used = run.used.has(id), i = h('i');
      i.innerHTML = icon;
      return h('button', { cls: 'ware', 'data-rescue': id, disabled: used || price > purse ? '' : null, onclick: () => { this.act.tap(); kind = id; d.close(); } },
        i, h('div', {}, h('b', {}, name), h('p', {}, line)),
        used ? h('span', { cls: 'done' }, 'Used') : h('span', { cls: 'cost' }, run.failed && h('s', {}, String(run.usualPrice(id))), coins(price)));
    };
    const d = this.sheet(short > 0 ? 'Out of time' : 'Not over yet?', [
      h('div', { cls: 'purse' }, coins(purse), h('div', {}, h('b', {}, short > 0 ? `${short} coins short` : `${run.toGo} point${run.toGo === 1 ? '' : 's'} to go`),
        h('p', {}, short > 0 ? 'Save some in the shop next time.' : last ? 'This is your last rescue.' : run.failed ? 'One failed, so these cost more.' : 'If one fails, the others cost half more.'))),
      offer('coin', COIN, 'Coin toss', 'Flick it. Heads gives you 10 seconds'),
      offer('balloon', svg(BALLOON), 'Balloons', 'Pop one of six. Four hold a prize, two are empty'),
      offer('cookie', svg(COOKIE), 'Fortune cookie', run.round < BACK_FROM ? 'Slice it. More time, a triple basket or bad luck' : `Slice it. More time, or even back to round ${backTo(run.round)}`),
      h('div', { cls: 'stack' }, h('button', { cls: short > 0 ? 'primary' : 'secondary', id: 'no-rescue', onclick: () => { this.act.tap(); d.close(); } }, short > 0 ? 'See results' : 'No thanks, end the run')),
    ], { close: null, id: 'rescue', onclose: () => choose(kind) });
  }

  /** Clears the screen for the coin or the cookie. */
  rescuing(on: boolean): void { this.screens.hud.classList.toggle('rescuing', on); }

  /** What came of it, until the next tap. */
  fate(fate: Fate, run: PowerSession, kind: Rescue): void {
    const good = saves(fate), needs = fate === 'back' ? `Back to round ${backTo(run.round)}` : fate === 'swish' ? 'It wins the round' : `${run.toGo} point${run.toGo === 1 ? '' : 's'} to go`;
    const said = fate === 'heads' ? 'Heads! 10 more seconds' : fate === 'tails' ? 'Tails. No more seconds' : '';
    this.ready([said, good && needs].filter(Boolean).join('\n'), good ? 'Tap to play on' : 'Tap to go on');
    if (!said) this.beginEl.append(h('span', { cls: 'unseen' }, (kind === 'balloon' ? PRIZES : FORTUNES)[fate]!.filter(Boolean).join('. ')));
  }

  private upNext(run: PowerSession): HTMLElement {
    const round = run.round + 1, twist = twistOf(round);
    const p = h('p', { cls: 'upnext' }, h('span', {}, h('b', {}, twist ? `Next: ${TWIST_TEXT[twist]}` : 'Next round'),
      `${targetOf(round)} points in ${secondsOf(round) + (run.bought.includes('time') ? MORE_SECONDS : 0)} seconds`));
    if (twist) p.insertAdjacentHTML('afterbegin', svg(TWIST_ICONS[twist]));
    return p;
  }

  // ---- play ------------------------------------------------------------

  /** How many pixels at the top belong to the phone's clock and camera. */
  get clear(): number { return parseFloat(getComputedStyle(this.screens.hud).paddingTop) || 0; }

  resetHud(s: Session): void {
    this.shown = { score: -1, left: '-', right: '-' }; // nothing it can ever say, so that what the last game left is cleared
    this.screens.hud.classList.toggle('tide', s instanceof TideSession);
    this.screens.hud.classList.toggle('power', s instanceof PowerSession);
    this.screens.hud.classList.toggle('practice', s instanceof PracticeSession);
    this.coachEl.hidden = !(s instanceof PracticeSession) || !this.beginEl.hidden;
    this.coached = '';
    if (s instanceof PracticeSession) this.coach(s);
    this.callEl.getAnimations().forEach((a) => a.cancel());
  }

  private coached = '';
  /** What to do now, with a phone that shows it. */
  coach(s: PracticeSession): void {
    const now = `${s.step}${s.left}${s.right}`;
    if (now === this.coached) return;
    this.coached = now;
    const [title, line] = {
      tilt: ['Tilt to roll the ball', ''],
      flick: ['Now flick at the hoop', 'Ball in the middle. Then a short, quick flick away from you'],
      again: ['Once more', 'Touch only the net: a swish! It gives the most points'],
      done: ['That\u2019s it', ''],
    }[s.step];
    const phone = h('i', { cls: `phone ${s.step === 'tilt' ? 'tilting' : s.step === 'done' || s.step === 'again' ? '' : 'flicking'}` });
    phone.innerHTML = s.step === 'again' ? svg(SHOTS.swish) : PHONE;
    this.coachEl.replaceChildren(phone, h('div', {}, h('b', {}, title), line && h('p', {}, line),
      s.step === 'tilt' && h('div', { cls: 'sides' }, h('span', { cls: s.left ? 'on' : '' }, 'Left'), h('span', { cls: s.right ? 'on' : '' }, 'Right'))),
      h('button', { id: 'skip', onclick: () => { this.act.tap(); this.act.skip(); } }, 'Skip'));
  }

  /** The end of the practice: the rest that is good to know, and on to the game. */
  practised(go: () => void): void {
    const d = this.sheet('You\u2019ve got it', [
      h('div', { cls: 'ways' }, ...([['swish', 'Swish', 3], ['rim', 'Rim', 2], ['board', 'Board', 2]] as const).map(([id, name, points]) => h('div', {}, picture(id), h('b', {}, name), h('span', {}, `+${points}`)))),
      ...([[COIN, 'Baskets earn coins', 'Spend them on new looks in the Locker.'],
        [PHONE, 'Ball rolls to one side?', 'Tap Reset tilt while you play.']] as const).map(([picture, title, line]) => {
        const i = h('i');
        i.innerHTML = picture;
        return h('div', { cls: 'ware' }, i, h('div', {}, h('b', {}, title), h('p', {}, line)));
      }),
      h('div', { cls: 'stack' }, h('button', { cls: 'primary', id: 'practised', onclick: () => { this.act.tap(); d.close(); } }, 'Let\u2019s play'))], { close: null, onclose: go });
  }

  updateHud(s: Session, hidden: boolean): void {
    this.showCombo(hidden ? 0 : s.streak);
    this.scoreEl.style.opacity = hidden ? '0' : '1';
    const c = s.challenge;
    const run = s instanceof PowerSession ? s : null;
    const headline = c ? c.measure(s) : run ? run.dare ? 1 : run.toGo : s.score;
    if (this.shown.score < 0) {
      this.scoreEl.parentElement!.classList.toggle('run', !!run);
      this.scoreText.textContent = run ? run.dare ? 'swish to go' : 'points to go' : '';
      this.helping = '-'; // so that what the last game left is cleared
    }
    const helping = run ? [...run.active].filter((id) => (id !== 'chance' || run.spareMiss) && (id !== 'gold' || run.golden || run.resting)).join() + (run.star ? ' star' : '') : '';
    if (helping !== this.helping || !run) {
      this.helping = helping;
      const icons = helping.split(' ')[0].split(',').filter(Boolean).map((id) => powerIcon(id as PowerId));
      if (run?.star) { const i = h('i'); i.innerHTML = svg(PRIZE_ICON); icons.push(i); }
      this.helpEl.replaceChildren(...icons);
    }
    this.scoreText.style.opacity = hidden ? '0' : '1';
    if (headline !== this.shown.score) {
      const up = this.shown.score >= 0 && (run ? headline < this.shown.score : headline > this.shown.score);
      this.shown.score = headline;
      this.scoreEl.textContent = String(headline);
      if (up) this.scoreEl.animate([{ transform: 'scale(1.1) translateY(-3%)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,1.6,.4,1)' });
    }
    let left = '', leftText = '', hurry = false;
    const tide = s instanceof TideSession ? s : null, glass = s instanceof ShatterSession ? s : null;
    if (tide) { left = seconds(tide.over ? 0 : tide.left); leftText = tide.water >= 1 && !tide.over ? 'Last ball' : 'until it floods'; hurry = tide.left < 5; }
    else if (glass) { left = String(PANES - glass.cracks); leftText = 'glass'; }
    else if (s.timeLeft !== null) { left = seconds(s.timeLeft); leftText = s.overtime ? 'Last ball' : run ? `left in round ${run.round}` : 'left'; hurry = s.timeLeft > 0 && s.timeLeft < 10; }
    else if (s.shotsLeft !== null) { left = String(s.shotsLeft); leftText = s.shotsLeft === 1 ? 'shot left' : 'shots left'; }
    else if (s instanceof EndlessSession) { left = String(s.lives); leftText = s.lives === 1 ? 'last life' : 'lives'; hurry = s.lives === 1; }
    else { left = String(s.bestStreak); leftText = 'best streak'; }
    if (left + leftText !== this.shown.left) {
      this.shown.left = left + leftText;
      this.leftNum.textContent = left;
      this.leftText.textContent = leftText;
      this.leftNum.classList.toggle('hurry', hurry);
      if (glass) this.leftNum.innerHTML = `<span class="panes" role="img" aria-label="${left}">${Array.from({ length: PANES }, (_, i) => svg(i < PANES - glass.cracks ? WHOLE : CRACKED)).join('')}</span>`;
      if (s instanceof EndlessSession) this.leftNum.innerHTML = `<span class="panes lives" role="img" aria-label="${left}">${Array.from({ length: LIVES }, (_, i) => svg(i < s.lives ? HEART : GONE)).join('')}</span>`;
    }
    let right: string, rightText: string;
    if (c) { right = `/ ${c.target}`; rightText = c.name; }
    else if (run) { right = String(run.coins); rightText = 'coins'; }
    else { right = ''; rightText = ''; } // the combo says how many in a row
    if (right + rightText !== this.shown.right) {
      this.shown.right = right + rightText;
      this.rightNum.textContent = right;
      if (run) this.rightNum.insertAdjacentHTML('afterbegin', COIN);
      this.rightText.textContent = rightText;
    }
  }

  /** It swells and bursts into the stars of its own picture. */
  private popCombo(): void {
    const el = this.comboEl, SWELL = 110;
    el.getAnimations().forEach((a) => a.cancel());
    el.animate([{ transform: 'none' }, { transform: 'scale(1.2) rotate(-3deg)', opacity: 1, offset: 0.7, easing: 'ease-in' }, { transform: 'scale(1.34)', opacity: 0 }], { duration: SWELL * 1.5, fill: 'forwards' })
      .onfinish = (e) => { if (this.combo < 2) el.replaceChildren(); (e.target as Animation).cancel(); };
    const stars = Array.from({ length: 9 }, (_, i) => {
      const star = h('i'), a = (i / 9) * Math.PI * 2 + 0.3, far = 44 + ((i * 29) % 34), x = Math.cos(a) * far * 1.15, y = Math.sin(a) * far, big = 0.55 + ((i * 7) % 5) * 0.16;
      star.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1.200 7.500 3 10 12 12-9 2-10.800 4.500-12 12-1.200-7.500-3-10-12-12 9-2 10.800-4.500 12-12z"/></svg>';
      star.animate([
        { transform: `scale(${big * 0.4})`, opacity: 1, easing: 'cubic-bezier(.1,.8,.3,1)' },
        { transform: `translate(${x}px, ${y}px) scale(${big}) rotate(${60 + i * 20}deg)`, opacity: 1, offset: 0.55, easing: 'ease-in' },
        { transform: `translate(${x * 1.15}px, ${y * 1.15 + 16}px) scale(0) rotate(${150 + i * 20}deg)`, opacity: 1 },
      ], { duration: 520 + (i % 3) * 70, delay: SWELL, fill: 'backwards' });
      return star;
    });
    const box = h('div', { cls: 'stars', 'aria-hidden': 'true' }, ...stars);
    // The stars are the colour that the streak had reached.
    box.classList.toggle('warm', el.classList.contains('warm'));
    box.classList.toggle('hot', el.classList.contains('hot'));
    el.after(box);
    setTimeout(() => box.remove(), 900);
  }

  /** The one place that tells how many baskets in a row, from the second on. At a miss it pops. */
  private showCombo(n: number): void {
    if (n === this.combo) return;
    const up = n > this.combo, el = this.comboEl;
    this.combo = n;
    if (n < 2) {
      if (el.firstChild) this.popCombo();
      return;
    }
    el.classList.toggle('warm', n >= 5 && n < 10);
    el.classList.toggle('hot', n >= 10);
    el.getAnimations().forEach((a) => a.cancel());
    const number = h('b', { cls: ['', '', 'long', 'longest'][Math.min(3, String(n).length)] }, `×${n}`);
    const fresh = !el.firstChild;
    if (fresh) el.replaceChildren(h('span', {}, 'Combo'), number, h('i', {}, '✦'), h('i', {}, '✦'), h('i', {}, '✦'));
    else el.querySelector('b')!.replaceWith(number);
    if (!up) return;
    const pop = [{ transform: 'scale(.3) rotate(-30deg)', easing: 'cubic-bezier(.2,1.4,.4,1)' }, { transform: 'scale(1.3) rotate(8deg)', offset: 0.45 }, { transform: 'scale(.93) rotate(-4deg)', offset: 0.7 }, { transform: 'none' }];
    if (fresh) el.animate(pop, { duration: 480 });
    else { number.animate(pop, { duration: 480 }); el.firstElementChild!.animate([{ transform: 'none' }, { transform: 'scale(1.1) rotate(-3deg)', offset: 0.35 }, { transform: 'none' }], { duration: 420 }); }
  }

  /** "Tap to begin", with what to do below it. Null takes it away. */
  ready(line: string | null, call = 'Tap to begin'): void {
    this.beginEl.hidden = line === null;
    // What to do in the practice comes after the tap, not with it.
    this.coachEl.hidden = line !== null || !this.screens.hud.classList.contains('practice');
    if (line !== null) this.beginEl.replaceChildren(h('div', {}, h('b', {}, call), line && h('p', {}, h('span', {}, line))));
  }

  /** The words let a ball behind them show through. `x` and `y` are where it is on the screen, `r` its size there, 0 to 1. */
  passing(x: number, y: number, r: number): void {
    const { innerHeight: tall, innerWidth: wide } = window, [top, bottom] = this.words;
    const over = y * tall + r * wide > top && y * tall - r * wide < bottom && Math.abs(x - 0.5) < 0.42;
    if (over !== this.faint) this.callEl.classList.toggle('faint', (this.faint = over));
  }
  private faint = false;
  /** Their upper and their lower edge. */
  private words = [0, 0];

  private say(big: string, small: string, ms: number, strong: boolean): void {
    this.callEl.replaceChildren(big, small ? h('small', {}, small) : '');
    this.words = [this.callEl.offsetTop, this.callEl.offsetTop + this.callEl.offsetHeight];
    this.callEl.getAnimations().forEach((a) => a.cancel());
    this.callEl.animate([
      { opacity: 0, transform: `translateY(14px) scale(${strong ? 0.8 : 0.95})`, easing: 'cubic-bezier(.2,1.5,.4,1)' },
      { opacity: 1, transform: 'none', offset: 260 / ms },
      { opacity: 1, transform: 'none', offset: 1 - 350 / ms },
      { opacity: 0, transform: 'translateY(-8px)' },
    ], { duration: ms });
  }

  award(a: Award, lit: boolean): void {
    const name = a.saved ? 'Just in time' : a.buzzer ? 'Buzzer beater' : { swish: 'Swish', rim: 'Off the rim', bank: 'Off the board', lucky: 'Lucky bounce' }[a.kind];
    const extra: string[] = [];
    if (a.bonusSeconds) this.addTime(a.bonusSeconds);
    if (a.faster) extra.push(a.faster === 1 ? 'The hoop is moving' : 'The hoop speeds up');
    if (a.narrower) extra.push('The ring gets smaller');
    if (a.life) extra.push('One life back');
    if (a.dared) extra.push('Round won');
    if (a.again) {
      if (!a.again.star) extra.push(a.again.seconds ? 'Time \u00d7 2' : 'Prize \u00d7 2');
      if (a.again.seconds) this.addTime(a.again.seconds);
    }
    if (a.tripled) extra.push(a.doubled ? 'Points \u00d7 6' : 'Points \u00d7 3'); else if (a.doubled) extra.push('Points \u00d7 2');
    if (a.again?.star) extra.push('Next one \u00d7 2');
    if (a.coins) extra.push(`${a.coins} coins`);
    if (lit) { this.say('On fire', [`${name} +${a.points}`, ...extra.slice(0, a.coins || a.faster || a.narrower || a.life ? 1 : 0)].join(', '), 2200, true); return; }
    this.say(`${name} +${a.points}`, extra.join(', '), 2000, a.kind === 'swish' || a.kind === 'lucky' || a.buzzer || !!a.saved);
  }

  /** The clock runs on, so a second more is easy to miss: show it landing there. */
  addTime(n: number): void {
    const less = n < 0;
    const plus = h('b', { cls: less ? 'plus less' : 'plus', 'aria-label': `${Math.abs(n)} second${less ? 's less' : ' more'}` }, `${less ? '−' : '+'}${Math.abs(n)} sec`);
    this.leftNum.parentElement!.append(plus);
    plus.animate([
      { opacity: 0, transform: 'translateY(14px) scale(.6)', easing: 'cubic-bezier(.2,1.5,.4,1)' },
      { opacity: 1, transform: 'none', offset: 0.18 },
      { opacity: 1, transform: 'none', offset: 0.75, easing: 'ease-in' },
      { opacity: 0, transform: 'translateY(30px) scale(.7)' },
    ], { duration: 1500 }).onfinish = () => plus.remove();
    this.leftNum.animate([{ transform: 'none', color: '#fff' }, { transform: 'scale(1.3)', color: less ? '#ff5470' : '#5dff9b' }, { transform: 'none', color: '#fff' }], { duration: 700, easing: 'ease-out' });
  }

  paperThin(): void { this.say('Thin glass', 'Now every miss cracks it', 2200, true); }
  wornOut(): void { this.say('Worn out', 'Now the glass cracks by itself', 2200, true); }
  cracked(run: ShatterSession): void { const left = PANES - run.cracks; this.say('Crack', left === 1 ? 'One more and it breaks' : `${left} more and it breaks`, 1800, true); }
  charged(): void { this.say('Lightning', 'Swish: points \u00d7 2. Don\'t touch the rim', 1900, true); }
  shocked(): void { this.say('Zapped', 'The rim was electric', 1500, true); }
  iceCracked(left: number): void { this.say('Cracked', left === 1 ? 'One more hit' : `${left} more hits`, 1300, true); }
  iceBroken(): void { this.say('Ice broken', 'Score before it freezes over', 1700, true); }
  windy(): void { this.say('Wind', 'Aim a little left', 1700, true); }
  hunted(): void { this.say('Here comes the cat', 'Keep the ball moving', 1900, true); }
  popped(): void { this.say('Popped', 'Here comes a new ball', 1700, true); }
  escaped(): void { this.say('Missed', '', 900, false); }
  frozenOver(): void { this.say('Frozen over', 'Break the ice again', 1500, true); }
  smashed(): void { this.say('Shattered', '', 1800, true); }

  spared(): void { this.say('Free miss', 'No time lost', 2600, true); }

  /** A prize was hit. */
  grabbed(g: Grabbed): void {
    if (g.seconds) this.addTime(g.seconds);
    if (g.power) { this.say(g.power.name, `Yours for this round. ${g.power.line}`, 2800, true); return; }
    this.say(g.coins ? `${g.coins} coins` : g.seconds ? `${g.seconds} more seconds` : 'Star', g.coins || g.seconds ? '' : 'Next basket: points \u00d7 2', 1900, true);
  }

  /** The power-up that comes to the rescue when the clock runs out. */
  lastChance(): void { this.addTime(LATE_SECONDS); this.say('Overtime', `${LATE_SECONDS} more seconds`, 2200, true); }

  shakenIn(points: number): void {
    this.say(points ? `Shaken in +${points}` : 'Shaken in', points ? '' : 'Just for fun', 2000, true);
  }

  miss(near: boolean, hint: string | null): void {
    const why = { soft: 'Too soft', hot: 'Too hard', left: 'Too far left', right: 'Too far right' }[hint ?? ''] ?? '';
    if (near) this.say('So close', why, 2800, false);
    else if (why) this.say(why, '', 2800, false);
  }

  hint(text: string): void { this.say(text, '', 5000, false); }

  // ---- results ---------------------------------------------------------

  results(s: Session, r: Outcome, tick: () => void): void {
    const { act } = this;
    const c = s.challenge;
    const run = s instanceof PowerSession ? s : null;
    const total = h('div', { cls: 'total num' }, c ? (s.won ? 'Done' : `${Math.min(c.target, c.measure(s))}/${c.target}`) : '0');
    const versus = h('p', { cls: 'versus' });
    const next = c && s.won ? CHALLENGES[CHALLENGES.indexOf(c) + 1] : null;
    const fact = (v: string | number, label: string) => h('div', {}, h('div', { cls: 'num' }, String(v)), h('p', {}, label));

    /** In a place of the Journey: its challenges, and the way back. Only Classic goes back to the map, the other games to the menu. */
    const here = c ? undefined : JOURNEY.find((x) => x.place === this.progress.data.place)?.place;
    const back = !!here && h('button', { cls: 'secondary back', id: 'to-places', 'aria-label': s.mode === 'classic' ? 'Back to the places' : 'Back to the menu', onclick: () => { act.tap(); act.menu(); if (s.mode === 'classic') this.journey(here); } });
    const win = !!here && h('button', { cls: 'secondary', id: 'to-win', onclick: () => { act.tap(); this.challengesHere(here); } }, 'Challenges');
    if (win) win.insertAdjacentHTML('afterbegin', starIcon(true));
    if (back) back.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
    const promoted = r.after.rank > r.before.rank;
    const won = r.firstWin && c ? wonBy(c) : null, prize = won ? `${won[1].name} ${won[0]}` : '';
    const gifts = Array.from({ length: r.after.rank - r.before.rank }, (_, i) => giftsOf(r.before.rank + 1 + i)).flat();
    /** The ball has earned a better rim. */
    const ringed = () => {
      const { data } = this.progress, { ball } = data, on = this.progress.shown === rimmed(ball, r.rim!);
      const b = h('button', { cls: 'wearpin', onclick: () => {
        act.tap();
        this.progress.wearBall(ball); this.progress.save();
        void act.online.send().catch(() => {});
        b.replaceChildren('Shown');
      } }, 'Show');
      return h('div', { cls: 'up' }, this.coin(ball, r.rim), h('b', {}, `${r.rim!.name} ring`), h('span', {}, `${r.rim!.at.toLocaleString('en')} baskets with this ball`), !on && b);
    };
    this.screens.results.replaceChildren(
      h('h2', {}, c ? c.name : run ? 'Rounds won' : MODES.find((m) => m.id === s.mode)!.name),
      total,
      h('div', { cls: 'foot panel' },
      versus,
      this.standingLine(s),
      h('div', { cls: 'facts' },
        fact(s.tally.attempts ? pct(s.accuracy) : '–', 'accuracy'), fact(`${s.tally.baskets}/${s.tally.attempts}`, 'baskets'),
        run ? fact(`${run.roundScore}/${run.target}`, `round ${run.round}`) : fact(s.tally.swish, 'swishes'), fact(s.bestStreak, 'best streak')),
      this.rankBar(r.after, promoted ? 0 : r.before.part, `+${r.xp} XP`),
      r.banked > 0 && h('p', { cls: 'paid' }, coins(r.banked), run ? `for the Locker: ${s.result} round${s.result === 1 ? '' : 's'} beaten` : 'more to spend in the Locker'),
      (promoted || prize || !!r.rim || r.unlocked.length > 0 || r.stars.length > 0) && h('div', { cls: 'won' },
        !!r.rim && ringed(),
        prize && h('div', { cls: 'up' }, this.reveal([won!]), h('b', {}, prize), h('span', {}, 'Unlocked. Put it up in the Locker.')),
        ...r.stars.map((x) => { const el = h('div', { cls: 'starred' }, h('b', {}, `A star ${JOURNEY.find((s) => s.place === x.place)!.where}`), h('span', {}, x.how)); el.insertAdjacentHTML('afterbegin', starIcon(true)); return el; }),
        promoted && h('div', { cls: 'up' }, this.reveal(gifts), h('b', {}, `Rank ${r.after.rank}`), h('span', {}, gifts.length ? `Unlocked ${named(gifts)}` : r.after.title)),
        ...r.unlocked.map((a, i) => h('div', { style: `animation-delay:${0.9 + i * 0.16}s` },
        this.reveal(WARES.flatMap(([kind, items]) => items.filter((it) => it.needs === a.id).map((it): [Kind, Ware] => [kind, it])), TOYS.find((t) => t.needs === a.id)?.id),
        h('b', {}, a.name), h('span', {}, this.prize(a) ? `Unlocked ${this.prize(a)}` : a.how)))),
      h('div', { cls: here ? 'pair three' : 'pair' },
        back || h('button', { cls: 'secondary', id: 'to-menu', onclick: () => { act.tap(); act.menu(); } }, 'Menu'),
        h('button', { cls: 'primary', id: 'again', onclick: () => {
          act.tap();
          if (next) act.play('challenge', next); else act.restart();
        } }, next ? `Next: ${next.name}` : c && !s.won ? 'Try again' : 'Play again'),
        win)));

    const verdict = () => {
      if (c) versus.textContent = c.goal;
      else if (r.isBest) {
        versus.className = 'versus best';
        versus.textContent = r.previousBest ? `New best, up from ${r.previousBest}` : 'Your first score';
      } else {
        const gap = r.previousBest - s.result;
const left = run ? `${run.toGo} more needed` : gap ? `${gap} more to match it` : '';
        versus.replaceChildren(chips(!!r.previousBest && `Your best ${r.previousBest}`, gap === 0 && s.result ? 'Same as your best' : left || 'No baskets this time'));
      }
      this.debut(1500);
      total.animate([{ transform: 'scale(1.12)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,1.6,.4,1)' });
    };
    if (c || s.result === 0) { verdict(); return; }

    const start = performance.now() + 350;
    const span = Math.min(1300, 350 + s.result * 28);
    let last = 0;
    const step = (now: number) => {
      if (!total.isConnected) return;
      const k = Math.max(0, Math.min(1, (now - start) / span));
      const v = Math.round(s.result * (1 - (1 - k) ** 3));
      if (v !== last) { last = v; total.textContent = String(v); tick(); }
      if (k < 1) requestAnimationFrame(step); else verdict();
    };
    requestAnimationFrame(step);
  }
}
