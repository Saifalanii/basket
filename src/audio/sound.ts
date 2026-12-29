import type { ShotKind } from '../game/shot.ts';

/** [frequency ratio, level, decay seconds] */
type Mode = [number, number, number];

const RIM_MODES: Mode[] = [[1, 1, 0.5], [2.32, 0.55, 0.34], [3.9, 0.4, 0.22], [5.83, 0.22, 0.14], [8.1, 0.12, 0.08]];
const SHELL_MODES: Mode[] = [[1, 1, 0.07], [2.1, 0.5, 0.05], [3.6, 0.3, 0.03]];
const BOARD_MODES: Mode[] = [[1, 1, 0.09], [1.73, 0.6, 0.07], [2.9, 0.35, 0.04]];
const MALLET_MODES: Mode[] = [[1, 1, 0.9], [3.98, 0.22, 0.22], [9.6, 0.06, 0.06]];
/** D major pentatonic: a streak climbs it. */
const SCALE = [293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.25, 739.99, 880, 987.77];

/**
 * Every sound is synthesised here, so there are no samples to license or load.
 * Impacts are small banks of decaying partials; the net and roll are filtered noise.
 */
export class Sound {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private fx!: GainNode;
  private air!: GainNode;
  private room!: GainNode;
  private noise!: AudioBuffer;
  private roll!: { gain: GainNode; filter: BiquadFilterNode };
  private effects = 0.8;
  private ambience = 0.4;
  private last: Record<string, number> = {};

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

  private build(ctx: AudioContext): void {
    this.ctx = ctx;
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -10; limiter.ratio.value = 6; limiter.attack.value = 0.002; limiter.release.value = 0.12;
    this.master = ctx.createGain();
    this.master.gain.value = 0.9;
    this.master.connect(limiter).connect(ctx.destination);
    this.fx = ctx.createGain();
    this.fx.gain.value = this.effects;
    this.fx.connect(this.master);
    this.air = ctx.createGain();
    this.air.gain.value = this.ambience;
    this.air.connect(this.master);

    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

    // The inside of a small hard sphere: a short, bright, dense tail.
    const length = Math.floor(ctx.sampleRate * 0.7);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const ch = impulse.getChannelData(c);
      for (let i = 0; i < length; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp((-i / ctx.sampleRate) * 9);
    }
    const verb = ctx.createConvolver();
    verb.buffer = impulse;
    this.room = ctx.createGain();
    this.room.gain.value = 0.16;
    this.room.connect(verb).connect(this.fx);

    const rollSource = ctx.createBufferSource();
    rollSource.buffer = this.noise; rollSource.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass'; filter.frequency.value = 180; filter.Q.value = 1.1;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    rollSource.connect(filter).connect(gain).connect(this.fx);
    rollSource.start();
    this.roll = { gain, filter };

    // Room tone: soft brown-ish air plus two slow, barely-there drones.
    const hush = ctx.createBufferSource();
    hush.buffer = this.noise; hush.loop = true; hush.playbackRate.value = 0.5;
    const low = ctx.createBiquadFilter();
    low.type = 'lowpass'; low.frequency.value = 320;
    const hushGain = ctx.createGain();
    hushGain.gain.value = 0.035;
    hush.connect(low).connect(hushGain).connect(this.air);
    hush.start();
    for (const [f, rate, level] of [[146.83, 0.05, 0.022], [220.4, 0.037, 0.014], [293.2, 0.061, 0.007]]) {
      const o = ctx.createOscillator();
      o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = level;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = rate;
      const depth = ctx.createGain();
      depth.gain.value = level * 0.8;
      lfo.connect(depth).connect(g.gain);
      o.connect(g).connect(this.air);
      o.start(); lfo.start();
    }
  }

  /** Stop near-identical contacts from machine-gunning. */
  private ready(key: string, gap: number): boolean {
    if (!this.ctx || this.ctx.state !== 'running') return false;
    const t = this.ctx.currentTime;
    if (t - (this.last[key] ?? -1) < gap) return false;
    this.last[key] = t;
    return true;
  }

  private modes(freq: number, modes: Mode[], level: number, delay = 0, pan = 0): void {
    const ctx = this.ctx!;
    const t = ctx.currentTime + delay;
    const out = ctx.createStereoPanner();
    out.pan.value = pan;
    out.connect(this.fx); out.connect(this.room);
    for (const [ratio, amp, decay] of modes) {
      const o = ctx.createOscillator();
      o.frequency.value = freq * ratio;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(amp * level, t + 0.0015);
      g.gain.exponentialRampToValueAtTime(1e-4, t + 0.0015 + decay * 2.4);
      o.connect(g).connect(out);
      o.start(t); o.stop(t + decay * 2.4 + 0.05);
    }
  }

  private burst(type: BiquadFilterType, from: number, to: number, q: number, level: number, attack: number, decay: number, delay = 0): void {
    const ctx = this.ctx!;
    const t = ctx.currentTime + delay;
    const s = ctx.createBufferSource();
    s.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(to, t + attack + decay);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(level, t + attack);
    g.gain.exponentialRampToValueAtTime(1e-4, t + attack + decay);
    s.connect(f).connect(g);
    g.connect(this.fx); g.connect(this.room);
    s.start(t, Math.random()); s.stop(t + attack + decay + 0.05);
  }

  /** Rubber: a thump whose pitch drops as the ball recovers. */
  private thump(level: number, pitch: number): void {
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.frequency.setValueAtTime(pitch * 1.9, t);
    o.frequency.exponentialRampToValueAtTime(pitch, t + 0.035);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(level, t + 0.002);
    g.gain.exponentialRampToValueAtTime(1e-4, t + 0.16);
    o.connect(g);
    g.connect(this.fx); g.connect(this.room);
    o.start(t); o.stop(t + 0.2);
  }

  impact(surface: 'shell' | 'rim' | 'board', speed: number, x: number): void {
    if (!this.ready(surface, surface === 'rim' ? 0.035 : 0.05)) return;
    const k = Math.min(1, speed / 5);
    const loud = k ** 1.4;
    if (loud < 0.01) return;
    const vary = 0.97 + Math.random() * 0.06;
    if (surface === 'shell') {
      this.thump(0.55 * loud, 118 * vary);
      this.modes(690 * vary, SHELL_MODES, 0.09 * loud, 0, x * 0.5);
      this.burst('lowpass', 1800, 300, 0.4, 0.12 * loud, 0.001, 0.03);
    } else if (surface === 'rim') {
      this.modes(612 * vary, RIM_MODES, 0.13 * loud + 0.015, 0, x * 0.5);
      this.thump(0.22 * loud, 170 * vary);
    } else {
      this.modes(265 * vary, BOARD_MODES, 0.3 * loud, 0, x * 0.5);
      this.thump(0.3 * loud, 140 * vary);
    }
  }

  rolling(speed: number): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const k = Math.min(1, speed / 2.5);
    this.roll.gain.gain.setTargetAtTime(speed < 0.05 ? 0 : 0.11 * k, t, 0.04);
    this.roll.filter.frequency.setTargetAtTime(130 + 330 * k, t, 0.05);
  }

  net(speed: number): void {
    if (!this.ready('net', 0.25)) return;
    const k = Math.min(1, 0.45 + speed / 7);
    this.burst('bandpass', 5200, 1700, 0.9, 0.34 * k, 0.022, 0.2);
    this.burst('highpass', 6500, 5000, 0.5, 0.09 * k, 0.01, 0.09, 0.03);
  }

  basket(kind: ShotKind, streak: number): void {
    if (!this.ready('basket', 0.1)) return;
    const i = Math.min(SCALE.length - 4, Math.max(0, streak - 1));
    this.modes(SCALE[i], MALLET_MODES, 0.13, 0.03, -0.1);
    this.modes(SCALE[i + 2], MALLET_MODES, 0.1, 0.11, 0.1);
    if (kind === 'swish' || kind === 'lucky') this.modes(SCALE[i + 3] * 2, MALLET_MODES, 0.045, 0.2, 0);
  }

  achievement(): void {
    if (!this.ready('achievement', 0.5)) return;
    [293.66, 440, 587.33, 739.99].forEach((f, i) => this.modes(f, MALLET_MODES, 0.1, i * 0.1, (i - 1.5) * 0.2));
  }

  launch(strength: number): void {
    if (!this.ready('launch', 0.1)) return;
    this.burst('bandpass', 500, 1400, 0.7, 0.05 * Math.min(1.5, strength), 0.03, 0.1);
  }

  tick(last: boolean): void {
    if (this.ready('tick', 0.2)) this.modes(last ? 880 : 587.33, SHELL_MODES, last ? 0.12 : 0.08);
  }

  end(): void {
    if (this.ready('end', 0.5)) [440, 369.99, 293.66].forEach((f, i) => this.modes(f, MALLET_MODES, 0.09, i * 0.13));
  }

  tap(): void { if (this.ready('tap', 0.04)) this.modes(1150, SHELL_MODES, 0.035); }
}
