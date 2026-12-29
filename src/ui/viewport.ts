/**
 * Keeps the game glued to the phone.
 *
 * When an iPhone is turned, Safari turns the page. The game must not follow: a wrist
 * flick often tips the phone over. So the page's turn is undone and play carries on.
 *
 * On the Home Screen, iOS also reports a window shorter than the glass, leaving a bar
 * along the bottom, so there the size comes from the screen itself.
 */
export class Viewport {
  /** Quarter turns applied to the game: -1, 0 or 1. */
  turn = 0;
  private readonly app: HTMLElement;
  private readonly changed: () => void;

  constructor(app: HTMLElement, changed: () => void) {
    this.app = app;
    this.changed = changed;
    const later = () => { this.fit(); setTimeout(() => this.fit(), 120); setTimeout(() => this.fit(), 500); };
    window.addEventListener('resize', later);
    window.addEventListener('orientationchange', later);
    this.fit();
  }

  fit(): void {
    const { innerWidth: iw, innerHeight: ih, screen } = window;
    const short = Math.min(screen.width, screen.height);
    const phone = short < 500 && matchMedia('(pointer: coarse)').matches;
    const angle = (window.orientation as number | undefined) ?? screen.orientation?.angle ?? 0;
    this.turn = phone && iw > ih ? (angle === 90 ? -1 : 1) : 0;

    let w = this.turn ? ih : iw;
    let h = this.turn ? iw : ih;
    if (phone && (navigator as { standalone?: boolean }).standalone) {
      w = short;
      h = Math.max(screen.width, screen.height);
    }
    const root = document.documentElement;
    root.style.setProperty('--w', `${w}px`);
    root.style.setProperty('--h', `${h}px`);
    root.style.setProperty('--gap', `${this.turn ? 0 : h - ih}px`);
    root.classList.toggle('short', h < 700);
    root.classList.toggle('turned', this.turn !== 0);
    this.app.style.transform = this.turn === -1 ? `translateY(${w}px) rotate(-90deg)` : this.turn === 1 ? `translateX(${h}px) rotate(90deg)` : '';
    this.changed();
  }

  /** A point on the page, as the turned game sees it. */
  point(e: { clientX: number; clientY: number }): { x: number; y: number } {
    if (this.turn === -1) return { x: -e.clientY, y: e.clientX };
    if (this.turn === 1) return { x: e.clientY, y: -e.clientX };
    return { x: e.clientX, y: e.clientY };
  }
}
