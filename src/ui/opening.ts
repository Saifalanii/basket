/**
 * The game's name fills the wait while the game loads, its ball bouncing in place. Once all is ready the ball
 * jumps, drops through the hoop and comes back, and the name glides to its place on the menu. The movements are
 * in style.css, and only move and scale things, so that they stay smooth while the game sets itself up.
 */
const JUMP = 1000, GLIDE = 420;
const root = document.documentElement;
const screen = document.getElementById('opening');
const logo = screen?.querySelector<HTMLElement>('.logo') ?? null;
const pattern = logo?.cloneNode(true) as HTMLElement | undefined;
if (screen) root.classList.add('opening');

let leave: (() => void) | null = null;
screen?.addEventListener('pointerdown', () => leave?.());

/** The name for the menu, the same as the one that fills the wait. */
export const nameSign = (): Node => pattern?.cloneNode(true) ?? document.createTextNode('Pocket Hoops');

/** Remembers the wall's colours for the next time, when the page is shown long before the game knows them. */
export function keepWall(colours: readonly string[]): void {
  const wall = `linear-gradient(${colours.join(',')})`;
  screen?.querySelector<HTMLElement>('.wall')?.style.setProperty('background', wall);
  try { localStorage.setItem('pocket-hoops:wall', wall); } catch { /* private browsing */ }
}

const down = (el: HTMLElement | null): number => {
  let y = 0;
  for (; el && el.id !== 'app'; el = el.offsetParent as HTMLElement | null) y += el.offsetTop;
  return y;
};

/** The game is ready: play the jump, unless a tap skips it, and show the menu. */
export function openGame(atOnce = false): void {
  if (!screen || !logo || !root.classList.contains('opening')) return;
  const done = () => { screen.remove(); root.classList.remove('opening'); };
  if (atOnce) { done(); return; }
  let gone = false, jumped = false;
  leave = () => {
    if (gone) return;
    gone = true;
    const target = document.querySelector<HTMLElement>('#menu .logo');
    if (target) logo.style.transform = `translateY(${down(target) - down(logo)}px)`;
    screen.classList.add('leave');
    setTimeout(done, GLIDE + 30);
  };
  // The jump starts from the ground, so it waits for the bounce to end; and it needs all its pictures.
  const jump = () => {
    if (jumped || gone) return;
    jumped = true;
    screen.classList.add('jump');
    setTimeout(() => leave?.(), JUMP);
  };
  const drawn = [...logo.querySelectorAll('img')].every((i) => i.complete && i.naturalWidth > 0);
  if (screen.dataset.skip || !drawn || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) { leave(); return; }
  logo.querySelector('.y')?.addEventListener('animationiteration', jump, { once: true });
  setTimeout(jump, 700);
}
