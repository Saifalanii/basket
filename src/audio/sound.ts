import type { ShotKind } from '../game/shot.ts';

const FILES = {
  bounce: ['bounce-1', 'bounce-2', 'bounce-3'], rim: ['rim-1', 'rim-2', 'rim-3'], board: ['board-1', 'board-2'],
  net: ['net-1', 'net-2'], tick: ['tick'], applause: ['applause'], crowd: ['crowd'],
  chime: ['chime-79', 'chime-84', 'chime-91', 'chime-96'], ignite: ['ignite'],
};
type Clip = keyof typeof FILES;
/** The recorded glockenspiel notes, and the five-note scale a combo climbs. */
const CHIMES = [79, 84, 91, 96];
const CLIMB = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93, 96];

/** Plays recorded clips (see public/sounds/CREDITS.md). Speed of impact sets loudness and brightness. */
export class Sound {
  private ctx: AudioContext | null = null;
  private fx!: GainNode;
  private air!: GainNode;
  private readonly clips: Partial<Record<Clip, AudioBuffer[]>> = {};
  private effects = 0.8;
  private ambience = 0.4;
  private last: Record<string, number> = {};
  private turn = 0;

  /** Call from a user gesture; safe to call repeatedly. */
  unlock(): void {
    if (this.ctx) {
      if (this.ctx.state !== 'running') void this.ctx.resume().catch(() => {});
      return;
    }
    try { this.build(new AudioContext({ latencyHint: 'interactive' })); } catch { this.ctx = null; }
  }

  suspend(): void { void this.ctx?.suspend().catch(() => {}); }
  resume(): void { void this.ctx?.resume().catch(() => {}); }

  setVolumes(effects: number, ambience: number): void {
    this.effects = effects;
    this.ambience = ambience;
    if (!this.ctx) return;
    this.fx.gain.setTargetAtTime(effects, this.ctx.currentTime, 0.05);
    this.air.gain.setTargetAtTime(ambience, this.ctx.currentTime, 0.2);
  }

  /** Which clips have finished loading. */
  get loaded(): string[] { return Object.keys(this.clips); }

  private build(ctx: AudioContext): void {
    this.ctx = ctx;
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -8; limiter.ratio.value = 6; limiter.attack.value = 0.002; limiter.release.value = 0.12;
    limiter.connect(ctx.destination);
    this.fx = ctx.createGain();
    this.fx.gain.value = this.effects;
    this.fx.connect(limiter);
    this.air = ctx.createGain();
    this.air.gain.value = this.ambience;
    this.air.connect(limiter);
    for (const [name, files] of Object.entries(FILES) as [Clip, string[]][]) {
      Promise.all(files.map(async (f) => ctx.decodeAudioData(await (await fetch(`./sounds/${f}.mp3`)).arrayBuffer())))
        .then((buffers) => { this.clips[name] = buffers; if (name === 'crowd') this.murmur(buffers[0]); })
        .catch(() => { /* play on without this clip */ });
    }
  }

  /** A quiet crowd behind everything. */
  private murmur(buffer: AudioBuffer): void {
    const s = this.ctx!.createBufferSource();
    s.buffer = buffer;
    s.loop = true;
    s.loopStart = 0.06; // step over the silence an MP3 carries at each end
    s.loopEnd = 0.06 + 10.5; // the recording repeats exactly every 10.5 s
    const g = this.ctx!.createGain();
    g.gain.value = 0.3;
    s.connect(g).connect(this.air);
    s.start();
  }

  /** Stop near-identical contacts from machine-gunning. */
  private ready(key: string, gap: number): boolean {
    if (!this.ctx || this.ctx.state !== 'running') return false;
    const t = this.ctx.currentTime;
    if (t - (this.last[key] ?? -1) < gap) return false;
    this.last[key] = t;
    return true;
  }

  private clip(name: Clip, level: number, o: { rate?: number; pan?: number; cutoff?: number; delay?: number; seconds?: number } = {}): void {
    const ctx = this.ctx;
    const set = this.clips[name];
    if (!ctx || !set || level < 0.004) return;
    const t = ctx.currentTime + (o.delay ?? 0);
    const s = ctx.createBufferSource();
    s.buffer = set[this.turn++ % set.length];
    s.playbackRate.value = (o.rate ?? 1) * (0.97 + Math.random() * 0.06);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = o.cutoff ?? 18000;
    const g = ctx.createGain();
    g.gain.value = level;
    const p = ctx.createStereoPanner();
    p.pan.value = o.pan ?? 0;
    s.connect(f).connect(g).connect(p).connect(this.fx);
    s.start(t);
    if (o.seconds) {
      g.gain.setTargetAtTime(0, t + o.seconds * 0.5, o.seconds * 0.2);
      s.stop(t + o.seconds * 1.6);
    }
  }

  impact(surface: 'shell' | 'rim' | 'board', speed: number, x: number): void {
    if (!this.ready(surface, surface === 'rim' ? 0.05 : 0.06)) return;
    const k = Math.min(1, speed / 9);
    const pan = x * 0.5;
    // A soft touch is duller as well as quieter.
    const cutoff = 700 + 15000 * k;
    if (surface === 'shell') this.clip('bounce', 1.1 * k ** 1.3, { pan, cutoff, rate: 0.94 + 0.14 * k });
    else if (surface === 'rim') {
      this.clip('rim', Math.min(0.9, 0.05 + 1.1 * k), { pan, cutoff: cutoff + 2000 });
      this.clip('bounce', 0.35 * k, { pan });
    } else {
      this.clip('board', Math.min(1, 1.5 * k), { pan, cutoff });
      this.clip('bounce', 0.35 * k, { pan });
    }
  }

  net(speed: number): void {
    if (this.ready('net', 0.25)) this.clip('net', Math.min(1, 0.55 + speed / 14));
  }

  basket(kind: ShotKind, streak: number): void {
    if (!this.ready('basket', 0.1)) return;
    const loud = kind === 'swish' || kind === 'lucky' ? 0.34 : 0.2;
    this.clip('applause', Math.min(0.7, loud + streak * 0.04), { delay: 0.12, seconds: Math.min(2.4, 0.9 + streak * 0.2) });
  }

  private note(midi: number, level: number, delay = 0): void {
    const ctx = this.ctx;
    const set = this.clips.chime;
    if (!ctx || !set) return;
    const i = CHIMES.reduce((best, n, k) => (Math.abs(n - midi) < Math.abs(CHIMES[best] - midi) ? k : best), 0);
    const s = ctx.createBufferSource();
    s.buffer = set[i];
    s.playbackRate.value = 2 ** ((midi - CHIMES[i]) / 12);
    const g = ctx.createGain();
    g.gain.value = level;
    s.connect(g).connect(this.fx);
    s.start(ctx.currentTime + delay);
  }

  /** Each basket in a row rings higher than the last. Swishes climb faster and ring in full. */
  combo(heat: number, swish: boolean): void {
    if (!this.ready('combo', 0.1)) return;
    const i = Math.min(CLIMB.length - 1, heat - 1);
    const level = Math.min(0.62, 0.3 + heat * 0.045);
    if (heat < 3) { this.note(CLIMB[i], level); if (swish) this.note(CLIMB[i] + 12, level * 0.5, 0.07); return; }
    // A run up to the new note, longer as the combo grows.
    const run = heat < 6 ? 2 : 3;
    for (let k = run; k >= 0; k--) this.note(CLIMB[Math.max(0, i - k)], level * (k ? 0.55 : 1), (run - k) * 0.065);
    if (swish) this.note(CLIMB[i] + 12, level * 0.5, (run + 1) * 0.065);
  }

  ignite(): void { if (this.ready('ignite', 0.5)) this.clip('ignite', 0.75); }
  achievement(): void { if (this.ready('achievement', 0.5)) this.clip('applause', 0.8); }
  launch(strength: number): void { if (this.ready('launch', 0.1)) this.clip('net', 0.1 * Math.min(1.5, strength), { rate: 0.7, cutoff: 2500 }); }
  tick(last: boolean): void { if (this.ready('tick', 0.09)) this.clip('tick', 0.6, { rate: last ? 1.5 : 1 }); }
  end(): void { if (this.ready('end', 0.5)) { this.clip('board', 0.7); this.clip('board', 0.6, { rate: 0.8, delay: 0.17 }); } }
  tap(): void { if (this.ready('tap', 0.04)) this.clip('tick', 0.35, { rate: 1.8 }); }
}
