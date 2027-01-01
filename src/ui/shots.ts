/**
 * Small pictures of the ways to score, for those who do not know the words, and which picture goes with a goal. Each
 * is 48 wide and high. Nothing here touches the page, so the tests can read it.
 */
const ball = (x: number, y: number, r: number) => `<g transform="translate(${x} ${y}) scale(${r / 20})"><circle r="20" fill="#ff7a1c"/><path d="M-20 0h40M0-20v40M-14-14c8 8 8 20 0 28M14-14c-8 8-8 20 0 28" fill="none" stroke="#4a1a3a" stroke-width="3"/></g>`;
/** A ring from the side, and the net below it. */
const hoop = (x: number, y: number, w: number, h: number) => `<path d="M${x - w / 2} ${y}l${w * 0.2} ${h}h${w * 0.6}l${w * 0.2} ${-h}M${x - w * 0.25} ${y}l${w * 0.38} ${h}M${x + w * 0.25} ${y}l${-w * 0.38} ${h}M${x - w * 0.42} ${y + h * 0.45}h${w * 0.84}" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x - w / 2 - 1.5} ${y}h${w + 3}" stroke="#ff4d2e" stroke-width="5" stroke-linecap="round"/>`;
const line = (d: string, colour: string, wide = 3.6) => `<path d="${d}" stroke="${colour}" stroke-width="${wide}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const arrow = (d: string, colour: string) => line(d, '#3a0f8f', 6.5) + line(d, colour);

export const SHOTS = {
  basket: hoop(24, 23, 28, 20) + ball(24, 11, 9),
  /** Straight in, without touching anything. */
  swish: hoop(24, 20, 26, 17) + ball(24, 9, 8) + arrow('M24 21v22M18.500 37.500L24 43.500l5.500-6', '#4be08a'),
  rim: hoop(20, 27, 24, 16) + ball(34, 15.5, 9) + line('M41 29l4.500 2M37.500 32.500l2.500 4.500M43.500 25.500h3', '#ffd23e', 3.2),
  board: `<rect x="31" y="1" width="14" height="31" rx="3.500" fill="#fff"/>${line('M36 9v14', '#ff2f92', 3.4)}${hoop(16, 34, 22, 12)}${ball(8.5, 9, 7.5)}${arrow('M20 11L29.500 15L17 27M18.300 20.300L17 27l6.800-.6', '#ffd23e')}`,
  /** It hops about on the ring before it goes in. */
  lucky: hoop(24, 29, 30, 15) + line('M8 24C9 9 21 9 22.500 23.500C24 13 31 11 34 14', '#ffd23e', 3.2) + ball(39, 14.5, 7.5),
  /** One after the other. */
  row: line('M9 31h30', '#ffd23e', 4) + ball(8, 31, 7.5) + ball(24, 31, 7.5) + ball(40, 31, 7.5) + line('M9 16.500h28M31 10l7 6.500-7 6.500', '#ffd23e', 4),
  points: `<rect x="3" y="8" width="42" height="32" rx="7" fill="#1c0850" stroke="#fff" stroke-width="3"/><path d="M24 10v28" stroke="#ffffff66" stroke-width="2"/>${line('M10.500 17.500h6.500v13h-6.500zM31 17.500h6.500v13H31z', '#ffd23e', 3.6)}`,
  power: '<path d="M28 2L9 27h12l-3 19 21-27H26z" fill="#ffd23e" stroke="#ff8a1c" stroke-width="2.500" stroke-linejoin="round"/>',
  cup: '<path d="M13 6h22v13a11 11 0 0 1-22 0zM21 30h6v7h-6zM14 37h20v6H14z" fill="#ffd23e"/><path d="M13 10H6c0 8 3 12 8 12M35 10h7c0 8-3 12-8 12" stroke="#ffd23e" stroke-width="3.600" fill="none"/>',
} as const;
export type Picture = keyof typeof SHOTS | 'water' | 'glass' | 'slide' | 'storm' | 'balloon' | 'paw' | 'cookie' | 'prize' | 'clock' | 'star' | 'phone';

/** What to look for in the words of a goal. The first that fits counts. */
const WORDS: [RegExp, Picture[]][] = [
  [/swish.*rim.*board.*lucky/i, ['swish', 'rim', 'board', 'lucky']], [/swish.*rim.*board/i, ['swish', 'rim', 'board']],
  [/swish/i, ['swish']], [/lucky/i, ['lucky']], [/off the (back)?board/i, ['board']], [/off the rim/i, ['rim']],
  [/stars/i, ['star']], [/challenge|awards/i, ['cup']], [/balloon/i, ['balloon']], [/the cat/i, ['paw']], [/cookie/i, ['cookie']], [/prizes/i, ['prize']],
  [/lightning/i, ['storm']], [/zero|time is up|^play for/i, ['clock']], [/Power Play/, ['power']], [/High Tide/, ['water']], [/Shatter/, ['glass']], [/Moving Target/, ['slide']],
  [/in a row/i, ['row']], [/play \d+ games/i, ['phone']], [/points/i, ['points']], [/basket|shot/i, ['basket']],
];
export const picturesOf = (goal: string): Picture[] => WORDS.find(([words]) => words.test(goal))?.[1] ?? [];
/** A score or a time is not so many times something. */
export const timesOf = (goal: string): boolean => !/\d points|^Play for/.test(goal);
