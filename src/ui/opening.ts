/**
 * The game's name fills the wait while the game loads, large and on two lines, its ball bouncing in place. Once all
 * is ready it asks for a tap, as phones allow no sound before one. Then the music starts, the ball jumps, drops through
 * the hoop and comes back, and the name glides to its place on the menu, where it has one line. The movements are in
 * style.css, and only move and scale things, so that they stay smooth while the game sets itself up.
 */
const JUMP = 1000, GLIDE = 460;
const BIG = 1.95; // how much larger the name is than on the menu, as in style.css
const root = document.documentElement;
const screen = document.getElementById('opening');
const logo = screen?.querySelector<HTMLElement>('.logo') ?? null;
const pattern = logo?.cloneNode(true) as HTMLElement | undefined;
if (screen) { root.classList.add('opening'); screen.classList.add('near'); }

let next: (() => void) | null = null;
screen?.addEventListener('pointerup', () => next?.());
screen?.addEventListener('click', (e) => { if (!e.detail) next?.(); }); // from a keyboard or a screen reader

/** The name for the menu, the same as the one that fills the wait. */
export const nameSign = (): Node => pattern?.cloneNode(true) ?? document.createTextNode('Pocket Hoops');

/** Remembers the wall's colours for the next time, when the page is shown long before the game knows them. */
export function keepWall(colours: readonly string[], bright = false): void {
  const wall = `linear-gradient(${colours.slice(0, 2).join(',')})`;
  screen?.querySelector<HTMLElement>('.wall')?.style.setProperty('background', wall);
  screen?.classList.toggle('bright', bright);
  try { localStorage.setItem('pocket-hoops:wall', (bright ? '!' : '') + wall); } catch { /* private browsing */ }
}

const down = (el: HTMLElement | null): number => {
  let y = 0;
  for (; el && el.id !== 'app'; el = el.offsetParent as HTMLElement | null) y += el.offsetTop;
  return y;
};

/** A swish deserves its confetti. */
function burst(): void {
  const from = logo!.querySelector('.hoop')!, colours = ['#ffd23e', '#ff2f92', '#33c9ff', '#ffffff', '#3be08a'];
  for (let i = 0; i < 34; i++) {
    const bit = document.createElement('s'), a = (i / 33 - .5) * 3.4, far = 70 + 130 * Math.random();
    bit.style.cssText = `background:${colours[i % 5]};--x:${Math.sin(a) * far * 1.3}px;--y:${-Math.cos(a) * far}px;--a:${300 + 500 * Math.random()}deg`;
    from.after(bit);
  }
}

/** The game is ready: a tap plays the jump and shows the menu, and another one skips the jump. */
export function openGame(atOnce = false): void {
  if (!screen || !logo || !root.classList.contains('opening')) return;
  const done = () => { screen.remove(); root.classList.remove('opening'); };
  if (atOnce) { done(); return; }
  if (next) return;
  let gone = false, jumped = false;
  const leave = () => {
    if (gone) return;
    gone = true;
    const target = document.querySelector<HTMLElement>('#menu .logo');
    if (target) logo.style.transform = `translateY(${down(target) - down(logo)}px) scale(${1 / BIG})`;
    screen.classList.add('leave');
    setTimeout(done, GLIDE + 30);
  };
  // The jump starts from the ground, so it waits for the bounce to end; and it needs all its pictures.
  const jump = () => {
    if (jumped || gone) return;
    jumped = true;
    screen.classList.add('jump');
    burst();
    setTimeout(leave, JUMP);
  };
  screen.classList.add('full');
  screen.querySelector('button')?.focus({ preventScroll: true }); // and not the menu behind it
  next = () => {
    next = leave;
    screen.classList.add('going');
    const drawn = [...logo.querySelectorAll('img')].every((i) => i.complete && i.naturalWidth > 0);
    if (!drawn || matchMedia('(prefers-reduced-motion: reduce)').matches) { leave(); return; }
    logo.querySelector('.y')?.addEventListener('animationiteration', jump, { once: true });
    setTimeout(jump, 700);
  };
}
