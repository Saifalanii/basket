import { Fade } from './fade.ts';
import type { ToyId } from '../toys/list.ts';
import type { Bounce } from '../game/progress.ts';
import type { Surface } from '../physics/world.ts';
import type { ShotKind } from '../game/shot.ts';

export const FILES = {
  bounce: ['bounce-1', 'bounce-2', 'bounce-3'], rim: ['rim-1', 'rim-2', 'rim-3'], board: ['board-1'], glass: ['glass-1', 'glass-2'], horn: ['horn'],
  net: ['net-1', 'net-2'], tick: ['tick'], clapping: ['clapping-1', 'clapping-2'],
  chime: ['chime-79', 'chime-84', 'chime-91', 'chime-96'], ignite: ['ignite'],
  whistle: ['whistle'], tada: ['tada'], shock: ['shock'], ice: ['ice-1', 'ice-2', 'ice-3'], shatter: ['shatter'], wipe: ['wipe-1', 'wipe-2', 'wipe-3'],
  crack: ['crack-1', 'crack-2'], smash: ['smash'], splash: ['splash-1', 'splash-2'], coin: ['coin-1', 'coin-2'], pile: ['pile-1', 'pile-2', 'pile-3', 'pile-4', 'pile-5'], sleigh: ['sleigh-1', 'sleigh-2', 'sleigh-3'],
  rustle: ['rustle-1', 'rustle-2', 'rustle-3'], pour: ['pour'], fizz: ['fizz'], thunder: ['thunder-1', 'thunder-2', 'thunder-3'],
  toss: ['toss'], coindrop: ['coindrop'], wobble: ['wobble'], cookie: ['cookie'], slice: ['slice'], paper: ['paper'],
  meow: ['meow'], scratch: ['scratch'], clink: ['clink'],
  tennis: ['tennis-1', 'tennis-2'], plastic: ['plastic-1', 'plastic-2'], beach: ['beach-1'], clack: ['clack-1'], golf: ['golf-1'], football: ['football-1', 'football-2'],
  chain: ['chain-1', 'chain-2'],
  pop: ['pop-1', 'pop-2'], inflate: ['inflate'], deflate: ['deflate'],
  aww: ['ooh-small'], ooh: ['ooh-big'], stab: ['stab'],
  cradle: ['cradle-1', 'cradle-2', 'cradle-3'], blast: ['blast'], shimmer: ['shimmer'], laugh: ['laugh'], bubbles: ['bubbles'], genie: ['genie'], firework: ['firework-1', 'firework-2'], penguin: ['penguin-1', 'penguin-2', 'penguin-3'], geiger: ['geiger-1', 'geiger-2', 'geiger-3'],
  wind: ['wind-1', 'wind-2'], hop: ['hop-1', 'hop-2', 'hop-3', 'hop-4'],
  link: ['link-1', 'link-2', 'link-3', 'link-4'], rattle: ['rattle-1', 'rattle-2', 'rattle-3', 'rattle-4'],
  marble: ['marble-1', 'marble-2', 'marble-3', 'marble-4', 'marble-5'], slosh: ['slosh-1', 'slosh-2', 'slosh-3'],
};
type Around = ToyId | 'sea' | 'rain' | 'breeze' | 'beach' | 'forest' | 'roof' | 'moon' | 'ruins' | 'tokyo' | 'london' | 'sahara' | 'antarctica' | 'paris' | 'graveyard' | 'reef' | 'window' | 'palace' | 'playroom' | 'cell' | 'summit' | 'motor';
/** A long recording that plays, or is on its way. */
interface Layer { name: Around | null; voice: { source: AudioBufferSourceNode; gain: GainNode; fade: Fade; level: number } | null }
/** Long recordings: one for each toy and place, the sea of Glass House, and the rain and the wind of Power Play. `loop` is where a seamless one repeats, in seconds. */
export const AMBIENCE: Partial<Record<Around, { file: string; level: number; loop: number }>> = {
  // The mountain, the lamp and the chimes: the first two are heard as they are shaken or rubbed.
  fuji: { file: 'eruption', level: 0.75, loop: 13 },
  lamp: { file: 'lamp', level: 0.7, loop: 14 },
  tower: { file: 'sparkle', level: 0.5, loop: 24 },
  crown: { file: 'sparkle', level: 0.4, loop: 24 },
  eye: { file: 'bigben', level: 0.32, loop: 0 },
  penguin: { file: 'antarctica', level: 0.3, loop: 40 },
  globe: { file: 'musicbox', level: 0.55, loop: 0 },
  bottle: { file: 'waves', level: 1, loop: 36 },
  rain: { file: 'rain', level: 0.42, loop: 36 },
  breeze: { file: 'breeze', level: 0.4, loop: 20 },
  beach: { file: 'beach', level: 0.32, loop: 44 },
  forest: { file: 'forest', level: 0.32, loop: 44 },
  roof: { file: 'roof', level: 0.3, loop: 44 },
  moon: { file: 'moon', level: 0.22, loop: 44 },
  ruins: { file: 'ruins', level: 0.3, loop: 44 },
  tokyo: { file: 'tokyo', level: 0.32, loop: 40 },
  london: { file: 'london', level: 0.32, loop: 44 },
  sahara: { file: 'sahara', level: 0.32, loop: 44 },
  antarctica: { file: 'antarctica', level: 0.3, loop: 40 },
  paris: { file: 'paris', level: 0.32, loop: 44 },
  graveyard: { file: 'graveyard', level: 0.36, loop: 44 },
  reef: { file: 'reef', level: 0.34, loop: 44 },
  window: { file: 'window', level: 0.34, loop: 44 },
  palace: { file: 'palace', level: 0.5, loop: 44 },
  playroom: { file: 'playroom', level: 0.62, loop: 44 },
  cell: { file: 'cell', level: 0.62, loop: 44 },
  summit: { file: 'summit', level: 0.5, loop: 44 },
  trophy: { file: 'summit', level: 0.3, loop: 44 },
  chain: { file: 'cell', level: 0.34, loop: 44 },
  drift: { file: 'squeal', level: 0.42, loop: 8 },
  motor: { file: 'motor', level: 0.34, loop: 14 },
  pumpkin: { file: 'graveyard', level: 0.34, loop: 44 },
  puffer: { file: 'reef', level: 0.34, loop: 44 },
  sea: { file: 'waves', level: 0.4, loop: 36 },
  jungle: { file: 'jungle', level: 0.8, loop: 40 },
  frog: { file: 'window', level: 0.2, loop: 44 },
  hourglass: { file: 'sand', level: 0.5, loop: 14 },
  lava: { file: 'lava', level: 0.32, loop: 24 },
  earth: { file: 'breeze', level: 0.9, loop: 20 },
};
/** Whether the menu has music at all. */
export const MUSIC: boolean = true;
/** The menu's song. After its start, with the whistle, it goes round without a gap: `loop` seconds, from `from` on. */
export const MENU = { file: 'menu', level: 0.9, from: 12.81177, loop: 65.88236 };
/** Where in the recording the song is after it has played for a while from a point. */
export function songAt(start: number, played: number): number {
  const at = start + played, end = MENU.from + MENU.loop;
  return at < end ? at : MENU.from + ((at - MENU.from) % MENU.loop);
}
type Clip = keyof typeof FILES;
/** What the ball struck. */
export type Struck = 'floor' | 'glass' | 'back' | 'rim' | 'board' | 'ice';

/** The case is glass except for its floor and the panel behind the hoop. */
export function struck(surface: Surface, normal: { y: number; z: number }): Struck {
  if (surface !== 'shell') return surface;
  return normal.y > 0.7 ? 'floor' : normal.z > 0.7 ? 'back' : 'glass';
}

/** The recorded glockenspiel notes. */
const CHIMES = [79, 84, 91, 96];
/**
 * The hits that an orchestra plays for so many baskets in a row: when, in seconds, and how many half-tones up.
 * One a step higher each time, three in a row for every fifth basket and five for every tenth. After ten it goes
 * round the higher ones.
 */
export function hits(count: number): [at: number, up: number][] {
  if (count % 10 === 0) return [[0, 0], [0.1, 0], [0.32, 2], [0.54, 4], [0.76, 7]];
  if (count % 5 === 0) return [[0, 0], [0.1, 2], [0.36, 5]];
  if (count > 10) return [[0, 2 + (count % 5)]];
  return [[0, count - (count < 5 ? 2 : 3)]];
}

/** Balls that hardly knock on the glass. */
const SOFT = new Set<Bounce>(['beach']);
const LOUD: Record<Bounce, number> = { tennis: 1, plastic: 0.9, beach: 0.9, clack: 0.8, golf: 0.9, football: 1.2 };

/** What else is going on when the ball goes in. */
export type Moment = 'usual' | 'fire' | 'won' | 'last';
/** Seconds until the horn has rung out, and people can be heard clapping. */
const HORN = 2.7;
/** Seconds from one round of clapping for a basket to the next, at least. */
const CLAPS = 7;

/** Takes of one sound that were recorded less loud than the others are made as loud. */
const EVEN: Partial<Record<Clip, readonly number[]>> = { cradle: [2.1, 1, 2.5] };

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
  /** Back from another app: everything comes up softly. */
  resume(): void {
    const { ctx, whole } = this;
    if (!ctx) return;
    if (whole) { whole.go(0, ctx.currentTime, 0); whole.go(1, ctx.currentTime, 1); }
    void ctx.resume().catch(() => {});
  }
  private whole: Fade | null = null;

  setVolumes(effects: number, music: number): void {
    this.effects = effects;
    this.loud = music;
    if (!this.ctx) { void this.tune(); return; }
    this.song?.gain.gain.setTargetAtTime(MENU.level * music, this.ctx.currentTime, 0.05);
    void this.tune();
    this.fx.gain.setTargetAtTime(effects, this.ctx.currentTime, 0.05);
  }

  /** Which clips have finished loading. */
  get loaded(): string[] { return Object.keys(this.clips); }

  private build(ctx: AudioContext): void {
    this.ctx = ctx;
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -8; limiter.ratio.value = 6; limiter.attack.value = 0.002; limiter.release.value = 0.12;
    const out = ctx.createGain();
    this.whole = new Fade(out.gain);
    this.whole.go(1, ctx.currentTime, 0);
    limiter.connect(out).connect(ctx.destination);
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
  /** The tune is unpacked before the first tap. Unpacked after it, along with all the other sounds, it would come seconds late. */
  private prepare(): Promise<AudioBuffer> {
    return this.score ??= fetch(`./sounds/${MENU.file}.mp3`).then((r) => r.arrayBuffer()).then((b) => new OfflineAudioContext(2, 1, 44100).decodeAudioData(b));
  }
  private async tune(): Promise<void> {
    const { ctx, limiter, song } = this;
    const wanted = () => this.wanted && this.loud > 0;
    if (!ctx || !limiter) { if (wanted()) this.prepare().catch(() => { this.score = null; }); return; }
    if (song) {
      const on = wanted();
      if (on === song.on) return;
      song.on = on;
      const seconds = song.fade.go(on ? 1 : 0, ctx.currentTime);
      clearTimeout(song.end);
      if (!on) song.end = setTimeout(() => {
        // Next time it goes on from here.
        this.bar = songAt(this.bar, ctx.currentTime - song.since);
        song.source.stop();
        this.song = null;
      }, seconds * 1000 + 100);
      return;
    }
    if (!wanted()) return;
    try {
      const buffer = await this.prepare();
      if (!wanted() || this.song) return; // a game has started meanwhile
      const source = ctx.createBufferSource(), gain = ctx.createGain();
      source.buffer = buffer;
      source.loop = true; source.loopStart = MENU.from; source.loopEnd = MENU.from + MENU.loop;
      gain.gain.value = MENU.level * this.loud;
      const veil = ctx.createGain(), fade = new Fade(veil.gain);
      source.connect(gain).connect(veil).connect(limiter);
      source.start(0, this.bar);
      fade.go(1, ctx.currentTime);
      this.song = { source, gain, fade, on: true, since: ctx.currentTime, end: undefined };
    } catch { this.score = null; }
  }
  private wanted = false;
  private loud = 0;
  private limiter: AudioNode | null = null;
  private score: Promise<AudioBuffer> | null = null;
  private song: { source: AudioBufferSourceNode; gain: GainNode; fade: Fade; on: boolean; since: number; end: ReturnType<typeof setTimeout> | undefined } | null = null;
  /** Seconds into the recording at which it was last left. */
  private bar = 0;

  /** Stop near-identical contacts from machine-gunning. */
  private ready(key: string, gap: number): boolean {
    if (!this.ctx || this.ctx.state !== 'running') return false;
    const t = this.ctx.currentTime;
    if (t - (this.last[key] ?? -1) < gap) return false;
    this.last[key] = t;
    return true;
  }

  private clip(name: Clip, level: number, o: { rate?: number; pan?: number; cutoff?: number; delay?: number; seconds?: number; exact?: boolean } = {}): void {
    const ctx = this.ctx;
    const set = this.clips[name];
    if (!ctx || !set || level < 0.004) return;
    const t = ctx.currentTime + (o.delay ?? 0);
    const s = ctx.createBufferSource();
    const which = this.turn++ % set.length;
    s.buffer = set[which];
    s.playbackRate.value = (o.rate ?? 1) * (o.exact ? 1 : 0.97 + Math.random() * 0.06);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = o.cutoff ?? 18000;
    const g = ctx.createGain();
    g.gain.value = level * (EVEN[name]?.[which] ?? 1);
    const p = ctx.createStereoPanner();
    p.pan.value = o.pan ?? 0;
    s.connect(f).connect(g).connect(p).connect(this.fx);
    s.start(t);
    if (o.seconds) {
      g.gain.setTargetAtTime(0, t + o.seconds * 0.5, o.seconds * 0.2);
      s.stop(t + o.seconds * 1.6);
    }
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
    if (this.chained) { if (this.ready('net', 0.25)) this.clip('chain', 0.78 * Math.min(1.1, 0.6 + speed / 14)); return; }
    if (this.ready('net', 0.25)) this.clip('net', Math.min(1, 0.55 + speed / 14));
  }

  /**
   * People clap for a basket, louder and longer for good ones and long runs. When there is something else to
   * hear, the fire, the end of a round or the horn, they leave it at that. They clap once and then rest: for
   * someone who scores every second it would never stop.
   */
  basket(kind: ShotKind, streak: number, moment: Moment = 'usual'): void {
    if (moment !== 'usual' || !this.ready('basket', CLAPS)) return;
    const fine = kind === 'swish' || kind === 'lucky';
    this.clip('clapping', Math.min(0.85, (fine ? 0.65 : 0.5) + streak * 0.03), { delay: streak > 1 ? 0.5 : 0.15, seconds: Math.min(2.2, (fine ? 1.8 : 1.5) + streak * 0.1) });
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

  /** How many baskets in a row: an orchestra plays a short chord, higher and higher. */
  combo(count: number): void {
    if (count < 2 || !this.ready('combo', 0.1)) return;
    const all = hits(count);
    all.forEach(([at, up], i) => this.clip('stab', i < all.length - 1 ? 0.71 : 0.95, { delay: 0.05 + at, rate: 2 ** (up / 12), exact: true }));
  }
  /** A miss ends a combo of this many: a few people go "aww", louder the longer it was, and from ten on a crowd gasps. */
  comboOver(count: number): void {
    if (this.ready('combo', 0.1)) this.clip(count < 10 ? 'aww' : 'ooh', Math.min(1, 0.5 + count * 0.05));
  }

  crack(cracks: number): void { if (this.ready('crack', 0.1)) this.clip('crack', 0.75 + 0.08 * cracks); }
  /** The ball goes into the water. */
  /** The ball comes down on the water, softly time after time. */
  splash(speed: number): void { if (this.ready('splash', 0.3)) { const k = Math.min(1, speed / 12); this.clip('splash', 0.1 + 0.4 * k * k, { rate: 1.12 - 0.17 * k, cutoff: 1500 + 5000 * k }); } }
  /** A prize is hit. Coins jingle, and each of the others rings two notes of its own. */
  prize(kind: 'coin' | 'clock' | 'star' | 'gift'): void {
    if (!this.ready('prize', 0.1)) return;
    if (kind === 'coin') { this.clip('coin', 0.95); return; }
    const notes = { clock: [79, 84], star: [84, 91], gift: [79, 84, 91, 96] }[kind];
    notes.forEach((n, i) => this.note(n, 0.5, i * 0.08));
  }
  /** One coin lands on the others, as what a game earned is counted. */
  counted(): void { this.clip('pile', 0.8); }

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
  won(): void { if (this.ready('won', 0.5)) this.clip('tada', 0.3, { rate: 1, delay: 0.5, cutoff: 3200 }); }
  /** The ice on the hoop falls to pieces, or quietly closes over. */
  shatter(): void { if (this.ready('shatter', 0.5)) this.clip('shatter', 0.9, { rate: 1 }); }
  freeze(): void { if (this.ready('freeze', 0.5)) this.clip('ice', 0.3, { rate: 0.7, cutoff: 5000 }); }
  /** The ball is struck by lightning. */
  shock(): void { if (this.ready('shock', 0.5)) this.clip('shock', 0.6, { rate: 1 }); }

  /** What a toy or a place sounds like, or nothing. */
  ambience(name: Around | null): Promise<void> {
    // The car has two: its tyres, and its motor.
    if (name === 'drift' || this.sky.name === 'motor') void this.keep(this.sky, name === 'drift' ? 'motor' : null);
    return this.keep(this.near, name);
  }
  /** The motor of the toy car, 0 to 1: louder and higher, the harder it works. */
  drive(k: number): void {
    const { voice, name } = this.sky;
    if (name !== 'motor' || !voice || !this.ctx || !this.ready('drive', 0.05)) return;
    voice.gain.gain.setTargetAtTime(voice.level * Math.min(1, k * 1.4), this.ctx.currentTime, 0.08);
    voice.source.playbackRate.setTargetAtTime(0.72 + 0.62 * k, this.ctx.currentTime, 0.1);
  }
  /** Rain or wind, heard over the place, which goes on more softly under it. */
  weather(name: 'rain' | 'breeze' | null): Promise<void> {
    if (name !== this.sky.name) this.under(name === 'breeze' ? 0.55 : 1);
    return this.keep(this.sky, name);
  }
  /** How loud the place is under the weather. */
  private under(k: number): void {
    this.softer = k;
    const { voice } = this.near;
    if (voice && this.ctx) voice.gain.gain.setTargetAtTime(voice.level * k, this.ctx.currentTime, 0.6);
  }
  private softer = 1;
  /** Change what is heard in a layer. A recording is only loaded when it is wanted. */
  private async keep(layer: Layer, name: Around | null): Promise<void> {
    if (name && name === layer.name && layer.voice) return;
    layer.name = name;
    const { ctx } = this;
    if (!ctx) return;
    if (layer.voice) {
      const { source, fade } = layer.voice;
      source.stop(ctx.currentTime + fade.go(0, ctx.currentTime) + 0.05);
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
      // These are only heard as something moves.
      gain.gain.value = name === 'rain' || name === 'hourglass' || name === 'earth' || name === 'fuji' || name === 'lamp' || name === 'tower' || name === 'crown' || name === 'drift' || name === 'motor' ? 0 : level * (layer === this.near ? this.softer : 1);
      const veil = ctx.createGain(), fade = new Fade(veil.gain);
      source.connect(gain).connect(veil).connect(this.fx);
      source.start(0, loop ? 0.3 : 0);
      fade.go(1, ctx.currentTime);
      layer.voice = { source, gain, fade, level };
    } catch { /* quiet without it */ }
  }
  /** The waves grow as the bottle is shaken, 0 to 1. */
  swell(k: number): void {
    const { voice } = this.near;
    if (voice && this.ctx && this.ready('swell', 0.15)) voice.gain.gain.setTargetAtTime(voice.level * (1 + 0.9 * k), this.ctx.currentTime, k > 0.1 ? 0.2 : 1.2);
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
  /** The mountain rumbles, or the finger rubs the brass, 0 to 1. */
  stir(what: 'fuji' | 'lamp' | 'tower' | 'crown' | 'drift', k: number): void {
    const { voice, name } = this.near;
    if (name === what && voice && this.ctx && this.ready('stir', 0.05)) voice.gain.gain.setTargetAtTime(voice.level * k, this.ctx.currentTime, what === 'fuji' ? 0.3 : 0.07);
  }
  erupt(): void { this.clip('blast', 0.8); }
  genie(): void { if (this.ready('genie', 4)) this.clip('genie', 0.6); }
  firework(): void { if (this.ready('firework', 0.12)) this.clip('firework', 0.3 + 0.25 * Math.random(), { rate: 0.85 + 0.3 * Math.random() }); }
  shimmer(): void { if (this.ready('shimmer', 2)) this.clip('shimmer', 0.55); }
  laugh(): void { if (this.ready('laugh', 4)) { this.pop(); this.clip('laugh', 0.6, { rate: 1 }); } }
  /** The pufferfish fills itself, and lets go. */
  gulp(): void { if (this.ready('gulp', 1.6)) this.clip('inflate', 0.5, { rate: 0.85, cutoff: 1400 }); }
  bubbles(): void { if (this.ready('bubbles', 1)) this.clip('bubbles', 0.5, { rate: 1 }); }
  /** The key of the tin frog, and its clockwork at every hop. */
  wind(): void { if (this.ready('wind', 0.6)) this.clip('wind', 0.55); }
  hop(): void { this.clip('hop', 0.4, { rate: 0.96 + 0.08 * Math.random() }); }
  squawk(): void { this.clip('penguin', 0.5, { rate: 0.95 + 0.12 * Math.random() }); }
  /** One click of a Geiger counter. */
  click(): void { this.clip('geiger', 0.16 + 0.1 * Math.random(), { rate: 0.96 + 0.08 * Math.random() }); }
  /** Two steel balls on their threads meet. */
  cradle(speed: number): void {
    const k = Math.min(1, speed / 2.6);
    if (this.ready('cradle', 0.05)) this.clip('cradle', 0.12 + 1.03 * k ** 1.1, { rate: 0.98 + 0.04 * Math.random(), cutoff: 4000 + 14000 * k });
  }
  /** The cup of the champion: the brass, and a handful of paper. */
  cheer(): void { if (this.ready('cheer', 3)) this.clip('tada', 0.34, { rate: 1, cutoff: 4200 }); }
  ruffle(k: number): void { if (this.ready('ruffle', 0.28)) this.clip('rustle', 0.10 + 0.22 * Math.min(1, k), { rate: 1.2 + 0.3 * Math.random() }); }
  /** One link of the iron chain clinks on the next, or all of it rattles. */
  link(k: number): void { if (this.ready('link', 0.11)) this.clip('link', 0.10 + 0.42 * Math.min(1, k), { rate: 0.80 + 0.14 * Math.random() }); }
  rattle(k: number): void { if (k > 0.2 && this.ready('rattle', 0.34)) this.clip('rattle', 0.25 + 0.65 * Math.min(1, k), { rate: 0.90 + 0.12 * Math.random() }); }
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
  ignite(): void { if (this.ready('ignite', 0.5)) this.clip('ignite', 0.75); }
  /** People clap for something new, once the horn has rung out. */
  applause(): void { if (this.ready('applause', 0.5)) this.clip('clapping', 1, { delay: Math.max(0, this.blast + HORN - this.ctx!.currentTime) }); }
  private blast = -9;
  launch(strength: number): void { if (this.ready('launch', 0.1)) this.clip('net', 0.1 * Math.min(1.5, strength), { rate: 0.7, cutoff: 2500 }); }
  tick(last: boolean, delay = 0): void { if (this.ready('tick', 0.09)) this.clip('tick', 0.6, { rate: last ? 1.5 : 1, delay }); }
/** The horn of a real match. */
  horn(): void { if (this.ready('horn', 0.5)) { this.blast = this.ctx!.currentTime; this.clip('horn', 0.75, { rate: 1 }); } }
  tap(): void { if (this.ready('tap', 0.04)) this.clip('tick', 0.35, { rate: 1.8 }); }
}
