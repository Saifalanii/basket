import type { ToyId } from '../toys/list.ts';
import type { Bounce } from '../game/progress.ts';
import type { Surface } from '../physics/world.ts';
import type { ShotKind } from '../game/shot.ts';

export const FILES = {
  bounce: ['bounce-1', 'bounce-2', 'bounce-3'], rim: ['rim-1', 'rim-2', 'rim-3'], board: ['board-1'], glass: ['glass-1', 'glass-2'], horn: ['horn'],
  net: ['net-1', 'net-2'], tick: ['tick'], clapping: ['clapping-1', 'clapping-2'],
  chime: ['chime-79', 'chime-84', 'chime-91', 'chime-96'], ignite: ['ignite'],
  whistle: ['whistle'], tada: ['tada'], shock: ['shock'], ice: ['ice-1', 'ice-2', 'ice-3'], shatter: ['shatter'], wipe: ['wipe-1', 'wipe-2', 'wipe-3'],
  crack: ['crack-1', 'crack-2'], smash: ['smash'], splash: ['splash-1', 'splash-2'], coin: ['coin-1', 'coin-2'], sleigh: ['sleigh-1', 'sleigh-2', 'sleigh-3'],
  rustle: ['rustle-1', 'rustle-2', 'rustle-3'], pour: ['pour'], fizz: ['fizz'], thunder: ['thunder-1', 'thunder-2', 'thunder-3'],
  toss: ['toss'], coindrop: ['coindrop'], wobble: ['wobble'], cookie: ['cookie'], slice: ['slice'], paper: ['paper'],
  meow: ['meow'], scratch: ['scratch'], clink: ['clink'],
  tennis: ['tennis-1', 'tennis-2'], plastic: ['plastic-1', 'plastic-2'], beach: ['beach-1'], clack: ['clack-1'], golf: ['golf-1'], wool: ['wool-1', 'wool-2'], football: ['football-1', 'football-2'],
  chain: ['chain-1', 'chain-2'],
  pop: ['pop-1', 'pop-2'], inflate: ['inflate'], deflate: ['deflate'],
  marble: ['marble-1', 'marble-2', 'marble-3', 'marble-4', 'marble-5'], slosh: ['slosh-1', 'slosh-2', 'slosh-3'],
};
type Around = ToyId | 'sea' | 'rain' | 'breeze' | 'beach' | 'forest' | 'roof' | 'moon';
/** A long recording that plays, or is on its way. */
interface Layer { name: Around | null; voice: { source: AudioBufferSourceNode; gain: GainNode; level: number; from: number } | null }
/** Long recordings: one for each toy and place, the sea of Glass House, and the rain and the wind of Power Play. `loop` is where a seamless one repeats, in seconds. */
export const AMBIENCE: Partial<Record<Around, { file: string; level: number; loop: number }>> = {
  globe: { file: 'musicbox', level: 0.55, loop: 0 },
  bottle: { file: 'waves', level: 1, loop: 36 },
  rain: { file: 'rain', level: 0.42, loop: 36 },
  breeze: { file: 'breeze', level: 0.4, loop: 20 },
  beach: { file: 'beach', level: 0.32, loop: 44 },
  forest: { file: 'forest', level: 0.32, loop: 44 },
  roof: { file: 'roof', level: 0.3, loop: 44 },
  moon: { file: 'moon', level: 0.22, loop: 44 },
  sea: { file: 'waves', level: 0.4, loop: 36 },
  jungle: { file: 'jungle', level: 0.8, loop: 40 },
  hourglass: { file: 'sand', level: 0.5, loop: 14 },
  lava: { file: 'lava', level: 0.32, loop: 24 },
  earth: { file: 'breeze', level: 0.9, loop: 20 },
};
/** Whether the menu has music at all. */
export const MUSIC: boolean = true;
/** The menu's tune. It repeats without a gap after this many seconds. */
export const MENU = { file: 'menu', level: 0.9, loop: 63.2967 };
type Clip = keyof typeof FILES;
/** What the ball struck. */
export type Struck = 'floor' | 'glass' | 'back' | 'rim' | 'board' | 'ice';

/** The case is glass except for its floor and the panel behind the hoop. */
export function struck(surface: Surface, normal: { y: number; z: number }): Struck {
  if (surface !== 'shell') return surface;
  return normal.y > 0.7 ? 'floor' : normal.z > 0.7 ? 'back' : 'glass';
}

/** The recorded glockenspiel notes, and the five-note scale a combo climbs. */
const CHIMES = [79, 84, 91, 96];
const CLIMB = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93, 96];

/** Balls that hardly knock on the glass. */
const SOFT = new Set<Bounce>(['beach', 'wool']);
const LOUD: Record<Bounce, number> = { tennis: 1, plastic: 0.9, beach: 0.9, clack: 0.8, golf: 0.9, wool: 0.9, football: 1.2 };

interface Voice { source: AudioBufferSourceNode; gain: GainNode; from: number }
/** What else is going on when the ball goes in. */
export type Moment = 'usual' | 'fire' | 'won' | 'last';
/**
 * Only one sound leads at a time. A basket is the net, then one bell, then soft clapping. The horn has the
 * stage to itself for this long (s), and people clap after it.
 */
const BELL = 0.13, CLAP = 0.5, HORN = 1.5;

/** Plays recorded clips (see public/sounds/CREDITS.md). Speed of impact sets loudness and brightness. */
export class Sound {
  private ctx: AudioContext | null = null;
  private fx!: GainNode;
  private readonly clips: Partial<Record<Clip, AudioBuffer[]>> = {};
  private effects = 0.8;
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

  setVolumes(effects: number, music: number): void {
    this.effects = effects;
    this.loud = music;
    if (!this.ctx) return;
    this.piano?.gain.gain.setTargetAtTime(MENU.level * music, this.ctx.currentTime, 0.05);
    void this.tune();
    this.fx.gain.setTargetAtTime(effects, this.ctx.currentTime, 0.05);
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
    for (const [name, files] of Object.entries(FILES) as [Clip, string[]][]) {
      Promise.all(files.map(async (f) => ctx.decodeAudioData(await (await fetch(`./sounds/${f}.mp3`)).arrayBuffer())))
        .then((buffers) => { this.clips[name] = buffers; })
        .catch(() => { /* play on without this clip */ });
    }
    this.limiter = limiter;
    void this.tune();
  }

  /** Whether the menu's tune is wanted. It starts as soon as the browser allows sound, which takes a first tap. */
  music(on: boolean): void {
    this.wanted = on;
    void this.tune();
  }
  private async tune(): Promise<void> {
    const { ctx, limiter, piano } = this;
    if (!ctx || !limiter) return;
    const wanted = () => this.wanted && this.loud > 0;
    if (!wanted()) {
      if (!piano) return;
      piano.gain.gain.cancelScheduledValues(ctx.currentTime);
      piano.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
      piano.source.stop(ctx.currentTime + 1);
      this.piano = null;
      return;
    }
    if (piano) return;
    try {
      this.score ??= fetch(`./sounds/${MENU.file}.mp3`).then((r) => r.arrayBuffer()).then((b) => ctx.decodeAudioData(b));
      const buffer = await this.score;
      if (!wanted() || this.piano) return; // a game has started meanwhile
      const source = ctx.createBufferSource(), gain = ctx.createGain();
      source.buffer = buffer;
      source.loop = true; source.loopStart = 0.3; source.loopEnd = 0.3 + MENU.loop;
      gain.gain.value = MENU.level * this.loud;
      source.connect(gain).connect(limiter);
      source.start(0, 0.3);
      this.piano = { source, gain };
    } catch { this.score = null; }
  }
  private wanted = false;
  private loud = 0;
  private limiter: AudioNode | null = null;
  private score: Promise<AudioBuffer> | null = null;
  private piano: { source: AudioBufferSourceNode; gain: GainNode } | null = null;

  /** Stop near-identical contacts from machine-gunning. */
  private ready(key: string, gap: number): boolean {
    if (!this.ctx || this.ctx.state !== 'running') return false;
    const t = this.ctx.currentTime;
    if (t - (this.last[key] ?? -1) < gap) return false;
    this.last[key] = t;
    return true;
  }

  private clip(name: Clip, level: number, o: { rate?: number; pan?: number; cutoff?: number; delay?: number; seconds?: number; rise?: number } = {}): Voice | null {
    const ctx = this.ctx;
    const set = this.clips[name];
    if (!ctx || !set || level < 0.004) return null;
    const t = ctx.currentTime + (o.delay ?? 0);
    const s = ctx.createBufferSource();
    s.buffer = set[this.turn++ % set.length];
    s.playbackRate.value = (o.rate ?? 1) * (0.97 + Math.random() * 0.06);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = o.cutoff ?? 18000;
    const g = ctx.createGain();
    if (o.rise) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + o.rise); } else g.gain.value = level;
    const p = ctx.createStereoPanner();
    p.pan.value = o.pan ?? 0;
    s.connect(f).connect(g).connect(p).connect(this.fx);
    s.start(t);
    if (o.seconds) {
      g.gain.setTargetAtTime(0, t + o.seconds * 0.5, o.seconds * 0.2);
      s.stop(t + o.seconds * 1.6);
    }
    return { source: s, gain: g, from: t };
  }

  /** Let a sound make way for another: it fades this quickly, or does not start at all. */
  private hush(voice: Voice | null, soft: number): void {
    if (!voice || !this.ctx) return;
    const t = this.ctx.currentTime, { gain } = voice.gain;
    try {
      if (voice.from > t) { voice.source.stop(); return; }
      const now = gain.value;
      gain.cancelScheduledValues(t);
      gain.setValueAtTime(now, t);
      gain.setTargetAtTime(0, t, soft);
      voice.source.stop(t + soft * 6);
    } catch { /* it has ended by itself */ }
  }

  /** How the ball that is worn bounces, and whether the net is of steel. */
  ball: Bounce | undefined;
  chained = false;

  impact(what: Struck, speed: number, x: number): void {
    if (!this.ready(what, what === 'rim' ? 0.05 : 0.06)) return;
    const k = Math.min(1, speed / 9);
    const pan = x * 0.5;
    // A soft touch is duller as well as quieter.
    const cutoff = 700 + 15000 * k;
    if (this.ball && (what === 'floor' || what === 'back' || (what === 'glass' && SOFT.has(this.ball)))) {
      this.clip(this.ball, LOUD[this.ball] * k ** 1.2, { pan, cutoff: what === 'floor' ? cutoff + 2500 : cutoff * 0.5, rate: (what === 'back' ? 0.86 : 0.95) + 0.1 * k });
    } else if (what === 'floor') this.clip('bounce', 1.1 * k ** 1.3, { pan, cutoff, rate: 0.94 + 0.14 * k });
    else if (what === 'glass') this.clip('glass', 1.1 * k ** 1.2, { pan, cutoff, rate: 0.96 + 0.1 * k });
    else if (what === 'back') this.clip('bounce', 0.8 * k ** 1.3, { pan, cutoff: cutoff * 0.35, rate: 0.82 }); // a solid panel: duller than the floor
    else if (what === 'rim') this.clip('rim', Math.min(0.9, 0.05 + 1.1 * k), { pan, cutoff: cutoff + 2000 });
    else if (what === 'ice') this.clip('ice', Math.min(1.9, 0.3 + 2.1 * k), { pan, rate: 0.9 + 0.2 * Math.random() });
    else this.clip('board', Math.min(1, 1.5 * k), { pan, cutoff, rate: 0.95 + 0.1 * k });
  }

  net(speed: number): void {
    if (this.chained) { if (this.ready('net', 0.25)) this.clip('chain', Math.min(1.1, 0.6 + speed / 14)); return; }
    if (this.ready('net', 0.25)) this.clip('net', Math.min(1, 0.55 + speed / 14));
  }

  private claps: Voice | null = null;
  private blast: Voice | null = null;
  private owed = false;
  /** Seconds until the horn is out of the way. */
  private get horned(): number { return this.blast && this.ctx ? Math.max(0, this.blast.from + HORN - this.ctx.currentTime) : 0; }

  /**
   * People clap softly for a basket, more for good ones and long runs, once the net and the bell have been
   * heard. Fire and a won round have a sound of their own instead, and after the last shot the clapping waits.
   */
  basket(kind: ShotKind, streak: number, moment: Moment = 'usual'): void {
    if (!this.ready('basket', 0.1)) return;
    this.hush(this.claps, 0.12);
    this.claps = null;
    if (this.horned) this.hush(this.blast, 0.15); // in at the buzzer: the basket is the news now
    this.owed = moment === 'last';
    if (moment !== 'usual') return;
    const fine = kind === 'swish' || kind === 'lucky';
    this.claps = this.clip('clapping', Math.min(0.5, (fine ? 0.32 : 0.2) + streak * 0.02), { delay: CLAP, rise: 0.25, seconds: Math.min(2, (fine ? 1.5 : 1) + streak * 0.08) });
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

  /** Each basket in a row rings higher than the last. A swish adds a soft octave, and a long run a note on the way up. */
  combo(heat: number, swish: boolean): void {
    if (!this.ready('combo', 0.1)) return;
    const i = Math.min(CLIMB.length - 1, heat - 1), at = BELL + (this.chained ? 0.12 : 0);
    const level = Math.min(0.42, 0.26 + heat * 0.025);
    if (heat >= 3) this.note(CLIMB[i - 1], level * 0.4, at - 0.07);
    this.note(CLIMB[i], level, at);
    if (swish) this.note(CLIMB[i] + 12, level * 0.35, at + 0.08);
  }

  crack(cracks: number): void { if (this.ready('crack', 0.1)) this.clip('crack', 0.75 + 0.08 * cracks); }
  /** The ball comes down on the water, softly time after time. */
  splash(speed: number): void { if (this.ready('splash', 0.3)) { const k = Math.min(1, speed / 12); this.clip('splash', 0.1 + 0.4 * k * k, { rate: 1.12 - 0.17 * k, cutoff: 1500 + 5000 * k }); } }
  /** A prize is hit. Coins jingle, and each of the others rings two notes of its own. */
  prize(kind: 'coin' | 'clock' | 'star' | 'gift'): void {
    if (!this.ready('prize', 0.1)) return;
    if (kind === 'coin') { this.clip('coin', 0.95); return; }
    const notes = { clock: [79, 84], star: [84, 91], gift: [79, 84, 91, 96] }[kind];
    notes.forEach((n, i) => this.note(n, 0.5, i * 0.08));
  }
  /** The coin that is tossed, and the fortune cookie. */
  rescue(what: 'pop' | 'slice' | 'toss' | 'coindrop' | 'wobble' | 'cookie' | 'paper' | 'rattle', level = 1): void {
    if (!this.ready(what, 0.08)) return;
    if (what === 'pop') { this.clip('pop', 0.75); return; }
    if (what === 'rattle') this.clip('rustle', 0.35 * level, { rate: 1.3 }); else this.clip(what, { toss: 2, coindrop: 1.7, wobble: 1.2, cookie: 1, slice: 0.4, paper: 0.8 }[what] * level);
  }
  /** A balloon bursts, and a new one is blown up. */
  pop(): void { if (this.ready('pop', 0.05)) this.clip('pop', 0.75); }
  inflate(): void { if (this.ready('inflate', 0.5)) this.clip('inflate', 0.6, { rate: 1 }); }
  /** The cat has popped the ball, and the air goes out of it. */
  burst(): void { this.pop(); if (this.ready('deflate', 0.5)) this.clip('deflate', 0.8, { delay: 0.08, rate: 1 }); }
  /** Sleigh bells, for as long as the snow globe is shaken. */
  bells(k: number): void { if (this.ready('bells', 0.3)) this.clip('sleigh', 0.15 + 0.55 * k); }

  /** Leaves, for as long as the jungle globe is shaken. */
  rustle(k: number): void { if (this.ready('rustle', 0.42)) this.clip('rustle', 0.2 + 0.5 * k); }
  /** Juice is poured for this long, and then fizzes. */
  pour(seconds: number): void {
    if (!this.ready('pour', 0.5)) return;
    this.clip('pour', 0.7, { rate: 1, delay: 0.3, seconds });
    this.clip('fizz', 0.4, { rate: 1, delay: 0.1 + seconds });
  }
  fizz(k: number): void { if (this.ready('fizz', 1.6)) this.clip('fizz', 0.15 + 0.4 * k, { rate: 1 }); }

  /** It follows the light by a moment. From far away only the rumble is left. */
  thunder(far = false): void {
    if (this.ready('thunder', 2)) this.clip('thunder', far ? 0.5 : 1.1, { delay: 0.12 + Math.random() * 0.25, cutoff: far ? 420 : undefined, rate: far ? 0.8 : 1 });
  }
  /** How hard it rains, 0 to 1. */
  rain(k: number): void {
    const { voice, name } = this.sky;
    if (name !== 'rain' || !voice || !this.ctx || !this.ready('rain', 0.2)) return;
    voice.gain.gain.setTargetAtTime(voice.level * Math.min(1, 0.04 + 0.96 * k * k), this.ctx.currentTime, 0.5);
    this.under(1 - 0.6 * k * k);
  }
  /** The cat, its claw on the glass, and the piece that drops. */
  cat(what: 'meow' | 'scratch' | 'clink'): void { if (this.ready(what, 0.1)) this.clip(what, { meow: 0.9, scratch: 0.45, clink: 0.5 }[what], { pan: -0.3, rate: 1 }); }
  /** A finger over wet glass. */
  wipe(): void { if (this.ready('wipe', 0.42)) this.clip('wipe', 0.4); }
  /** The referee starts a round. */
  whistle(): void { if (this.ready('whistle', 0.5)) this.clip('whistle', 0.5, { rate: 1 }); }
  /** A round of Power Play is won: a soft "ta da" of brass, once the bells of the last basket have rung. */
  won(): void { if (this.ready('won', 0.5)) this.clip('tada', 0.3, { rate: 1, delay: 0.75, cutoff: 3200 }); }
  /** The ice on the hoop falls to pieces, or quietly closes over. */
  shatter(): void { if (this.ready('shatter', 0.5)) this.clip('shatter', 0.9, { rate: 1 }); }
  freeze(): void { if (this.ready('freeze', 0.5)) this.clip('ice', 0.3, { rate: 0.7, cutoff: 5000 }); }
  /** The ball is struck by lightning. */
  shock(): void { if (this.ready('shock', 0.5)) this.clip('shock', 0.6, { rate: 1 }); }

  /** What a toy or a place sounds like, or nothing. */
  ambience(name: Around | null): Promise<void> { return this.keep(this.near, name); }
  /** Rain or wind, heard over the place, which goes on more softly under it. */
  weather(name: 'rain' | 'breeze' | null): Promise<void> {
    if (name !== this.sky.name) this.under(name === 'breeze' ? 0.55 : 1);
    return this.keep(this.sky, name);
  }
  /** How loud the place is under the weather. */
  private under(k: number): void {
    this.softer = k;
    const { voice } = this.near;
    if (voice && this.ctx && this.ctx.currentTime > voice.from) voice.gain.gain.setTargetAtTime(voice.level * k, this.ctx.currentTime, 0.6);
  }
  private softer = 1;
  /** Change what is heard in a layer. A recording is only loaded when it is wanted. */
  private async keep(layer: Layer, name: Around | null): Promise<void> {
    if (name && name === layer.name && layer.voice) return;
    layer.name = name;
    const { ctx } = this;
    if (!ctx) return;
    if (layer.voice) {
      const { source, gain } = layer.voice;
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
      source.stop(ctx.currentTime + 0.8);
      layer.voice = null;
    }
    const sound = name && AMBIENCE[name];
    if (!sound) return;
    const { file, level, loop } = sound;
    try {
      const buffer = await ctx.decodeAudioData(await (await fetch(`./sounds/${file}.mp3`)).arrayBuffer());
      if (layer.name !== name || layer.voice) return; // put away again meanwhile
      const source = ctx.createBufferSource(), gain = ctx.createGain();
      source.buffer = buffer;
      source.loop = true;
      if (loop) { source.loopStart = 0.3; source.loopEnd = 0.3 + loop; }
      gain.gain.setValueAtTime(0, ctx.currentTime);
      if (name !== 'rain' && name !== 'hourglass' && name !== 'earth') gain.gain.linearRampToValueAtTime(level * (layer === this.near ? this.softer : 1), ctx.currentTime + 0.9);
      source.connect(gain).connect(this.fx);
      source.start(0, loop ? 0.3 : 0);
      layer.voice = { source, gain, level, from: ctx.currentTime + 1 };
    } catch { /* quiet without it */ }
  }
  /** The waves grow as the bottle is shaken, 0 to 1. */
  swell(k: number): void {
    // Not before it has faded in, or the two pull the volume to and fro.
    const { voice } = this.near;
    if (voice && this.ctx && this.ctx.currentTime > voice.from && this.ready('swell', 0.15)) voice.gain.gain.setTargetAtTime(voice.level * (1 + 0.9 * k), this.ctx.currentTime, k > 0.1 ? 0.2 : 1.2);
  }
  /** Sand is heard as long as it moves, 0 to 1. */
  trickle(k: number): void {
    const { voice, name } = this.near;
    if (name === 'hourglass' && voice && this.ctx && this.ready('trickle', 0.06)) voice.gain.gain.setTargetAtTime(voice.level * k, this.ctx.currentTime, 0.09);
  }
  /** The wind that takes the clouds off the Earth, 0 to 1. */
  gust(k: number): void {
    const { voice, name } = this.near;
    if (name === 'earth' && voice && this.ctx && this.ready('gust', 0.08)) voice.gain.gain.setTargetAtTime(voice.level * k, this.ctx.currentTime, k > 0.1 ? 0.15 : 0.9);
  }
  /** Marbles knock together, or against the glass. */
  marble(speed: number): void {
    const k = Math.min(1, speed / 4);
    if (this.ready('marble', 0.035)) this.clip('marble', 0.1 + 1.7 * k ** 1.1, { rate: 0.92 + 0.2 * Math.random(), cutoff: 2500 + 14000 * k });
  }
  /** The ink in the 8 ball, through its thick shell. */
  slosh(k: number): void { if (this.ready('slosh', 0.24)) this.clip('slosh', 0.2 + 0.25 * k, { rate: 0.75 + 0.15 * Math.random(), cutoff: 1400 }); }
  private readonly near: Layer = { name: null, voice: null };
  private readonly sky: Layer = { name: null, voice: null };
  smash(): void { if (this.ready('smash', 0.5)) this.clip('smash', 1); }
  ignite(): void { if (this.ready('ignite', 0.5)) this.clip('ignite', 0.6, { delay: 0.3 }); }
  /** The game is over: people clap once the horn has faded, louder for something new than for a last basket. */
  applause(good: boolean): void {
    if (!(good || this.owed) || !this.ready('applause', 0.5)) return;
    this.owed = false;
    this.hush(this.claps, 0.12);
    this.claps = this.clip('clapping', good ? 0.7 : 0.4, { delay: this.horned, rise: 0.3, seconds: good ? 2.6 : 1.8 });
  }
  launch(strength: number): void { if (this.ready('launch', 0.1)) this.clip('net', 0.1 * Math.min(1.5, strength), { rate: 0.7, cutoff: 2500 }); }
  tick(last: boolean, delay = 0): void { if (this.ready('tick', 0.09)) this.clip('tick', 0.6, { rate: last ? 1.5 : 1, delay }); }
  /** The horn of a real match. */
  horn(): void {
    if (!this.ready('horn', 0.5)) return;
    this.hush(this.claps, 0.1);
    this.claps = null;
    this.blast = this.clip('horn', 0.65, { rate: 1, seconds: HORN });
  }
  tap(): void { if (this.ready('tap', 0.04)) this.clip('tick', 0.35, { rate: 1.8 }); }
}
