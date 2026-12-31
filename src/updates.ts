export type UpdateState = 'unknown' | 'checking' | 'latest' | 'loading' | 'ready';

/**
 * Watches for a newer build. The service worker fetches it beside the running one;
 * it only takes over when the player asks, or when the game is next opened.
 */
export class Updates {
  state: UpdateState = 'unknown';
  private worker: ServiceWorkerRegistration | null = null;
  private asked = false;
  private readonly changed: (state: UpdateState) => void;

  constructor(changed: (state: UpdateState) => void) { this.changed = changed; }

  async start(url: string): Promise<void> {
    try { this.worker = await navigator.serviceWorker.register(url); } catch { return; }
    this.worker.addEventListener('updatefound', () => this.follow());
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (this.asked) location.reload(); });
    await this.check();
  }

  async check(): Promise<void> {
    const { worker } = this;
    if (!worker || this.state === 'checking') return;
    if (this.state !== 'ready' && this.state !== 'loading') this.set('checking');
    try {
      if (!navigator.onLine) throw new Error('offline');
      await worker.update();
    } catch {
      this.set(worker.waiting ? 'ready' : 'unknown'); // no way to tell
      return;
    }
    this.follow();
  }

  /** Switch to the waiting build and start again in it. */
  apply(): void {
    this.asked = true;
    this.worker?.waiting?.postMessage('take over');
  }

  private follow(): void {
    const { installing, waiting } = this.worker!;
    // Without a controller this is the very first visit, so the page is already the newest.
    if (!navigator.serviceWorker.controller) this.set('latest');
    else if (installing) {
      this.set('loading');
      installing.onstatechange = () => { if (installing.state === 'installed' || installing.state === 'redundant') this.follow(); };
    } else this.set(waiting ? 'ready' : 'latest');
  }

  private set(state: UpdateState): void { this.state = state; this.changed(state); }
}
