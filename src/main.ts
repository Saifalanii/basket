import { BOUNCE } from './render/bounce.ts';
import { openGame } from './ui/opening';
import { Leaderboard, type Card } from './online/board.ts';
import { Vector3 } from 'three';
import { EndlessSession } from './game/endless.ts';
import { flameAt, flameOf, FLAMES } from './game/ranks.ts';
import { BOARDS, NETS, PLACES } from './render/themes.ts';
import { fetchPlace } from './render/pictures.ts';
import { flickVelocity } from './game/launch.ts';
import { BALLS, Progress } from './game/progress.ts';
import { FIRE, Session, type Challenge, type ModeId } from './game/rules.ts';
import { HIGH, NARROWER, PAPER, ShatterSession, WORN } from './game/glass.ts';
import { TideSession } from './game/tide.ts';
import { PracticeSession } from './game/practice.ts';
import type { Prize } from './game/prizes.ts';
import { MISS_SECONDS, SHOCK_SECONDS, ICE, PowerSession, saves, type Fate, type Rescue, type Twist } from './game/power.ts';
import { ShotTracker } from './game/shot.ts';
import { DEFAULT_FLICK, NEUTRAL_DOWN } from './input/interpreter.ts';
import { learnFlick, type Habit } from './input/learner.ts';
import { MotionInput, now } from './input/motion.ts';
import { Recorder } from './input/recorder.ts';
import { Updates } from './updates.ts';
import { BALL_R, BIG_RIM_R, SMALL_RIM_R, GRAVITY, RIM, RIM_R, ROOM, setRim, USUAL_RIM_R, waterAt, waterOver } from './physics/dimensions.ts';
import { pouring } from './toys/juice.ts';
import { Hourglass } from './toys/hourglass.ts';
import { Balloon } from './toys/balloon.ts';
import { Cradle } from './toys/cradle.ts';
import { Fuji } from './toys/fuji.ts';
import { LondonEye } from './toys/eye.ts';
import { MagicLamp } from './toys/lamp.ts';
import { FrozenPenguin } from './toys/penguin.ts';
import { Tower } from './toys/tower.ts';
import { Pumpkin } from './toys/pumpkin.ts';
import { Pufferfish } from './toys/puffer.ts';
import { TinFrog } from './toys/frog.ts';
import { Crown } from './toys/crown.ts';
import { Drift } from './toys/drift.ts';
import { Chain } from './toys/chain.ts';
import { Trophy } from './toys/trophy.ts';
import { Toxic } from './toys/toxic.ts';
import { Marbles } from './toys/marbles.ts';
import { World, type Impact } from './physics/world.ts';
import { Stage } from './render/stage.ts';
import { MUSIC, Sound, struck } from './audio/sound.ts';
import { UI } from './ui/ui.ts';
import { Viewport } from './ui/viewport.ts';

type State = 'menu' | 'ready' | 'play' | 'paused' | 'shop' | 'rescue' | 'results' | 'toy';

const query = new URLSearchParams(location.search);
const canvas = document.getElementById('toy') as HTMLCanvasElement;

let storage: Storage | null = null;
try { storage = window.localStorage; } catch { /* blocked: play without saving */ }
const progress = new Progress(storage);
const settings = () => progress.data.settings;

const world = new World();
const stage = new Stage(canvas, world, query.has('dpr') ? Number(query.get('dpr')) : undefined);
const sound = new Sound();

let state: State = 'menu';
let session: Session | null = null;
let usingMotion = false;
let endingIn = -1;
let honked = false;
/** Seconds from the tap to the start of play; 0 while waiting for the tap. */
let startIn = 0;
let timeScale = 1;
let slowHold = 0;
let demoIn = 1.6;
/** On the menu, seconds until a ball lost in the water is back. */
let netHeard = false;
let resumeTo: State = 'play';
let flickSamples: { values: number[]; onCount: (n: number) => void } | null = null;

// ---- shots ---------------------------------------------------------------

/** Put on what is chosen, and have it sound like that. */
function dress(): void {
  stage.dress(progress.data);
  sound.ball = BALLS.find((b) => b.id === progress.data.ball)?.sound;
  const strung = NETS.find((n) => n.id === progress.data.net);
  sound.chained = world.net.chain = !!strung?.chain || strung?.weave === 'wire';
}

const tracker = new ShotTracker({
  attempt(flicked) { netHeard = false; if (session instanceof ShatterSession && state === 'play' && !session.over) sizeHoop(Math.min(RIM_R, session.ring)); if (flicked && state === 'play') session?.attempt(); },
  basket(b) {
    recorder.event(now(), 'basket', b.kind);
    if (state !== 'play' || !session) { stage.scored(b.kind === 'swish'); return; }
    if (!b.flicked) {
      const points = session.shakenIn();
      if (points === null) return;
      stage.scored(false);
      sound.basket('lucky', session.streak);
      ui.shakenIn(points);
      return;
    }
    const award = session.basket(b);
    if (!award) return;
    if (session.mode !== 'practice') world.bounceAside(session instanceof ShatterSession ? Math.min(1.6, 1 + 0.15 * Math.floor(session.tally.baskets / NARROWER)) : 1);
    stage.scored(b.kind === 'swish');
    const lit = award.heat >= FIRE && stage.fire.goal === 0;
    sound.basket(b.kind, award.streak, session.resting ? 'won' : session.over ? 'last' : lit ? 'fire' : 'usual');
    sound.combo(award.streak);
    if (lit) sound.ignite();
    stage.fire.goal = award.heat < FIRE ? 0 : Math.min(1, 0.4 + (award.heat - FIRE) * 0.12);
    if (award.saved || award.life) sound.tick(true, 0.35);
    if (award.faster && session instanceof EndlessSession) world.slideHoop(...session.slide);
    praise = { say: () => ui.award(award, lit), within: 0.45 };
    if (session instanceof ShatterSession) { wearOut(session); warnPaper(session); }
    if (timeScale < 0.8) slowHold = 0.22;
  },
  miss(m) {
    if (state !== 'play' || !session || session.over) return;
    const spared = session instanceof PowerSession && session.spareMiss;
    const clock = session.timeLeft ?? 0;
    const chipped = session instanceof PowerSession && session.chipped;
    const { streak } = session, cracked = session instanceof ShatterSession && giveWay(session);
    session.miss(m);
    if (session instanceof ShatterSession) warnPaper(session);
    if (streak > 1 && session.streak < 2 && !session.over) sound.comboOver(streak);
    const costly = session instanceof PowerSession && session.timeLeft! < clock;
    if (chipped) return;
    if (spared) { sound.tick(true); ui.spared(); return; }
    stage.fire.goal = 0;
    if (cracked) return;
    ui.miss(m.near, m.hint);
    if (costly) ui.addTime(-MISS_SECONDS);
  },
});

function shoot(strength: number, side: number, aim: Vector3): void {
  if (flickSamples || (state !== 'play' && state !== 'menu')) return;
  if (state === 'play' && (!session || session.over || session.resting || session.overtime || session.shotsLeft === 0)) return;
  sound.launch(strength);
  // On the sea the ball is always in the air, so there only a shot under way, or a ball up at the rim, cannot be shot.
  const away = world.springy ? (tracker.active && tracker.flicked) || world.pos.y > RIM.y - 0.45 : world.pos.y > ROOM.floor + 1 && !world.supported;
  if (world.frozen > 0 || world.popped !== null) return;
  if (away) {
    // Already in the air: the stroke jostles the ball but is not a new shot.
    world.kick(new Vector3(side * 1.1, 1.4 * Math.min(1.5, strength), 0));
    return;
  }
  tracker.launched();
  const field = aim.clone();
  const help = session instanceof PowerSession && session.active.has('magnet') ? 'magnet' : settings().aimHelp;
  world.launch((from, moving) => flickVelocity(from, field, strength, side, help, moving));
}

world.onImpact = (hit) => {
  if (!world.launching) motion.interpreter.touched();
  tracker.impact(hit);
  if (world.popped !== null) return;
  if (hit.speed > 1) recorder.event(now(), 'hit', struck(hit.surface, hit.normal), hit.speed);
  stage.impact(hit.surface, hit.normal, hit.speed);
  if (world.springy && hit.surface === 'shell' && hit.normal.y > 0.7) stage.splash(hit.point, hit.speed, world.lies);
  if (state === 'menu') return;
  const what = struck(hit.surface, hit.normal);
  if (what === 'ice' && state === 'play' && session instanceof PowerSession) chip(session, hit.speed);
  if (what === 'rim' && state === 'play' && session instanceof PowerSession && session.shock()) shocked = true; // once this step is done
  if (what === 'floor' && world.springy) sound.splash(hit.speed); else sound.impact(what === 'back' && progress.data.place !== 'none' ? 'glass' : what, hit.speed, hit.point.x);
  if ((what === 'back' || (what === 'glass' && hit.normal.z > -0.7)) && state === 'play' && session instanceof ShatterSession) strain(session, hit);
};
world.onWave = (way) => stage.wave(way);
/** Shatter: a hit that the glass may not stand. The front never cracks, as that is the phone's own screen. */
function strain(run: ShatterSession, hit: Pick<Impact, 'speed' | 'point' | 'normal'>, result = hit.point.y > ROOM.floor + HIGH && run.hit(hit.speed, world.vel.y > 0), scored = false): boolean {
  if (!result) return false;
  praise = null;
  if (result === 'smash') {
    shattered = true; // once this step is done, as the ball is in the middle of its bounce
    stage.smash(hit.point);
    sound.smash();
    ui.smashed();
  } else {
    stage.cracks.add(hit.point, hit.normal);
    sound.crack(run.cracks);
    // After a basket the ball is still in the way of the words.
    praise = { say: () => ui.cracked(run), within: scored ? 0.45 : 0 };
  }
  return true;
}
/** Shatter, late in a game: a miss cracks the back, behind where the ball comes down, if the shot has cracked nothing yet. */
function giveWay(run: ShatterSession): boolean {
  return run.paper && strain(run, behind());
}
const behind = () => ({ speed: Infinity, point: new Vector3(world.pos.x, Math.max(world.pos.y, ROOM.floor + HIGH + 0.1), -ROOM.depth), normal: new Vector3(0, 0, 1) });
/** Later still the glass gives way by itself, so that every game ends. */
function wearOut(run: ShatterSession): void { strain(run, behind(), run.wear() ?? false, true); }

/** What a basket earned is said once the ball is out of the way of the words. */
let praise: { say: () => void; within: number } | null = null;
function praised(dt: number): void {
  if (!praise || ((praise.within -= dt) > 0 && world.pos.y > -1)) return;
  const { say } = praise;
  praise = null;
  say();
}
/** Said once the last shot before that is over, and its own words have been read. */
function warnPaper(run: ShatterSession): void {
  const { attempts } = run.tally;
  if (attempts === PAPER - 1 || attempts === WORN - 1) setTimeout(() => { if (session === run && state === 'play' && !run.over) { if (attempts < PAPER) ui.paperThin(); else ui.wornOut(); } }, 1100);
}
/** The hoop comes down with the glass. */
stage.onCrash = () => { sound.impact('board', 9, 0); sound.impact('rim', 8, 0); };
let shattered = false;
let shocked = false;
/** How hard the blow was that broke the ice; the lid goes once this step is done. */
let smashedIce = 0;
function chip(run: PowerSession, speed: number): void {
  const result = run.chip(speed);
  if (result === 'smash') { smashedIce = speed; stage.ice.smash(); sound.shatter(); ui.iceBroken(); }
  else if (result) { stage.ice.crack(); sound.crack(1); ui.iceCracked(run.ice); }
}
/** Ice on the hoop, as the round has it. It never closes on a ball or on a shot that is under way. */
function changeIce(): void {
  const run = session instanceof PowerSession && session.twist === 'ice' && state !== 'menu' && state !== 'results' ? session : null;
  const busy = (tracker.active && tracker.flicked) || tracker.inHoop || Math.hypot(world.pos.x - RIM.x, world.pos.y - RIM.y, world.pos.z - RIM.z) < RIM_R + BALL_R + 0.15;
  if (run && state === 'play' && !busy && run.refreeze()) { sound.freeze(); ui.frozenOver(); }
  world.lid = !!run && (run.ice > 0 || smashedIce > 0);
  const closed = run && run.ice > 0;
  stage.ice.set(!run || run.resting ? 0 : closed ? 1 : Math.max(0, 0.75 * (1 - run.thaw / 2.5)), closed ? (run.thick - run.ice) / (run.thick - 1) : 0, !!run && !run.resting);
  stage.weather.frost = !run || run.resting ? 0 : closed ? 1 : 0.45 + 0.55 * (1 - run.thaw / ICE.open);
}
/** The water as high as the round has it, flowing there rather than jumping. */
function raiseWater(dt: number): void {
  if (!world.springy) return;
  const run = session instanceof TideSession ? session : null;
  const part = run ? run.water : 0.3 - 0.3 * Math.cos(clock * 0.6);
  if (run?.drowned && !world.drowned) { world.drowned = true; sound.splash(9); }
  const goal = world.drowned ? waterOver() : waterAt(part);
  world.water += (goal - world.water) * (1 - Math.exp(-dt * 5));
}
/** Power Play: the ball has hit a prize. */
function grab(run: PowerSession, prize: Prize): void {
  const won = run.grab(prize);
  if (!won) return;
  sound.prize(prize.kind);
  ui.grabbed(won);
}
world.onStep = (w, dt) => {
  if (shattered) { shattered = false; w.shatter(); }
  if (smashedIce > 0) { w.breakLid(smashedIce); smashedIce = 0; }
  if (shocked) { shocked = false; w.freeze(SHOCK_SECONDS); sound.shock(); ui.shocked(); }
  if (w.popped !== null) return;
  if (state === 'ready') w.hold(dt);
  tracker.step(w, dt);
  if (state === 'play' && session instanceof PowerSession) {
    const prize = session.prizes.touched(w.pos);
    if (prize) grab(session, prize);
  }
  if (!netHeard && tracker.inHoop && w.net.touching >= 4) {
    netHeard = true;
    if (state !== 'menu') sound.net(w.vel.length());
  }
};

// ---- input ---------------------------------------------------------------

/** What was known of the player's flick before the last one, in case it was a shake. */
let habit: Habit | null = null;

const recorder = new Recorder();

const motion = new MotionInput({
  flick(strength, side, raw, slant, curl) {
    recorder.event(now(), 'flick', strength, side, raw, slant, curl);
    if (flickSamples) {
      if (flickSamples.values.length >= 3) return;
      flickSamples.values.push(raw);
      const { values, onCount } = flickSamples;
      if (values.length === 3) {
        Object.assign(settings(), { flickSpeed: [...values].sort((a, b) => a - b)[1], flickSlant: 0, flickShots: 5 });
        progress.save();
        applySettings();
        sound.applause();
      } else sound.tick(false);
      onCount(values.length);
      return;
    }
    if (state === 'rescue') return;
    const shots = session?.tally.attempts;
    const { flickSpeed, flickSlant, flickShots } = settings();
    habit = { flickSpeed, flickSlant, flickShots };
    Object.assign(world.twirl, { back: Math.max(0.6, Math.min(1.5, strength)), side: curl });
    shoot(strength, side, motion.interpreter.aim);
    // Learn from real shots only, after they are away.
    if (state === 'play' && session?.tally.attempts !== shots) { learnFlick(settings(), raw, slant, DEFAULT_FLICK); progress.save(); applySettings(); }
  },
  toss(strength) {
    // One that comes while the coin is still on its way counts as soon as it is there.
    if (state === 'rescue' && chosen === 'coin' && !fate) tossed = { strength, at: now() };
  },
  shake(direction, energy, first) {
    recorder.event(now(), 'shake', energy);
    if (state !== 'play' && state !== 'menu') return;
    if (first && tracker.shaken() && state === 'play') {
      session?.takeBack();
      if (habit) { Object.assign(settings(), habit); applySettings(); }
    }
    world.rattle(direction, energy);
  },
});

motion.onReading = (t, kind, values) => recorder.reading(t, kind, values);

/** Hand the file to the player, who decides where it goes. Must run inside a tap. */
async function sendRecording(): Promise<string> {
  const file = recorder.toFile();
  if (navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return 'Shared'; } catch (e) {
      if ((e as Error).name === 'AbortError') return 'Not sent. Tap to try again';
    }
  }
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  return 'Saved to your files';
}

function startRecording(): void {
  const { flickSpeed, flickSlant, flickShots, tilt, sensitivity, aimHelp, autoLevel } = settings();
  recorder.begin(now(), {
    version: __APP_VERSION__, app: Boolean((navigator as { standalone?: boolean }).standalone), screen: [innerWidth, innerHeight],
    flickSpeed, flickSlant, flickShots, tilt, sensitivity, aimHelp, autoLevel,
    levelled: motion.interpreter.levelled, ball: world.pos.toArray(), floor: ROOM.floor,
  });
}

const PROBLEMS: Record<string, string> = {
  denied: 'Motion access was declined, and the game needs it. Close the game fully, open it again, tap Play and choose Allow. If iPhone does not ask, clear this site in Settings, Safari, Advanced, Website Data.',
  unsupported: 'This device has no motion sensors. Open the game on an iPhone to play.',
  insecure: 'Motion sensors only work over a secure https address.',
  embedded: 'This preview runs inside another page, which blocks the motion sensors. Open the game at its own address to play.',
  silent: 'No motion readings arrived, so this device probably has no sensors. Open the game on an iPhone to play.',
};

async function chooseMotion(): Promise<string | null> {
  sound.unlock();
  const status = await motion.enable(); // requests permission synchronously, inside the tap
  usingMotion = status === 'active';
  if (!usingMotion) return PROBLEMS[status];
  settings().control = 'motion';
  progress.save();
  motion.interpreter.calibrate();
  return null;
}

function applySettings(): void {
  const s = settings();
  const m = motion.interpreter;
  m.tiltGain = s.tilt;
  m.sensitivity = s.sensitivity;
  const { flickSpeed, flickSlant } = s;
  m.nominalFlick = flickSpeed ?? DEFAULT_FLICK;
  m.usualSlant = flickSlant;
  sound.setVolumes(s.effects, s.music);
}

// ---- flow ----------------------------------------------------------------

function sizeHoop(radius: number): void {
  if (radius === RIM_R) return;
  setRim(radius);
  world.net.hang();
  stage.hoop.fit();
  stage.ice.fit();
}

/** Shatter: the ring closes a little, once the ball has come down and the net hangs still again. */
let settled = 0;
function narrowRing(dt: number): void {
  if (!(session instanceof ShatterSession) || state !== 'play' || session.over || RIM_R <= session.ring) { settled = 0; return; }
  settled = tracker.active || world.net.touching > 0 || world.pos.y > RIM.y - 0.7 ? 0 : settled + dt;
  if (settled > 0.35) sizeHoop(Math.max(session.ring, RIM_R - dt * 0.05));
}

/** Get the court ready for a mode, or for none. */
function courtFor(mode: ModeId | null): void {
  shattered = false;
  world.setSea(mode === 'glass');
  world.centreHoop();
  stage.setRail(mode === 'endless');
  stage.setCase(mode === 'glass' ? 'water' : mode === 'smash' ? 'court' : null);
  stage.setFlame(flameOf(progress.data.flame));
}

function floorFor(mode: ModeId | null): void {
  courtFor(mode);
  stage.setBoard(progress.data.board);
  raining = false;
  surround(mode !== null);
}

/** What is heard around the case during a game: the place it stands in, and the weather over it. */
function surround(playing = true): void {
  const place = settings().placeSound && (['beach', 'forest', 'roof', 'moon', 'ruins', 'tokyo', 'london', 'sahara', 'antarctica', 'paris', 'graveyard', 'reef', 'window', 'palace', 'playroom', 'cell', 'summit'] as const).find((id) => id === progress.data.place) || null;
  void sound.ambience(!playing ? null : place ?? (world.springy ? 'sea' : null));
  void sound.weather(!playing ? null : windy ? 'breeze' : raining ? 'rain' : null);
}

let raining = false;
/** Far thunder has announced the storm. */
let warned = false;
/** Rain, darkness and fog, as the round of Power Play has them. */
function changeWeather(dt: number): void {
  const run = session instanceof PowerSession && (state === 'ready' || state === 'play' || state === 'shop') ? session : null;
  const { weather } = stage, rain = run ? run.rain : 0, storm = run?.twist === 'storm' && !run.resting;
  weather.rain = rain;
  weather.night = storm ? 1 : rain * 0.5;
  weather.charged = !!run && run.charge > 0;
  if (rain > 0 !== raining) { raining = rain > 0; warned = false; surround(state !== 'menu'); }
  if (raining) sound.rain(rain);
  if (!storm && rain > 0.25 && !warned) { warned = true; sound.thunder(true); }
  const foggy = run?.twist === 'fog' && !run.resting;
  if (foggy) { if (state === 'play') weather.fog.update(dt, run.fog); } else weather.fog.update(dt, -1.2);
}

let windy = false;
/** How long a windy round has been played, and when in it the cat comes. */
let calm = 0;
const CAT_COMES = 0.4;
/** Seconds until it reaches through its hole for the ball. */
let returns = 0;
/** The wind of a round of Power Play, and the cat that lets it in while one plays. */
function changeWind(dt: number): void {
  const run = session instanceof PowerSession && session.twist === 'wind' && state !== 'menu' && state !== 'results' && state !== 'shop' ? session : null, cat = run ? stage.cat : stage.catHere;
  if (!cat) return;
  if (!run) { calm = 0; if (cat.open || cat.playing) cat.stop(); }
  else if (state === 'play' && !run.over && !run.resting && !cat.playing && world.popped === null) {
    // First it lets the wind in, and reaches for the ball right after. From then on nobody knows when it comes back.
    if (!cat.open) { if ((calm += dt) > CAT_COMES) { cat.start(); returns = Math.random(); } }
    else if ((returns -= dt) < 0) { cat.pounce(); ui.hunted(); returns = 4.5 + Math.random() * 6; }
  }
  for (let c = cat.heard(); c; c = cat.heard()) {
    if (c === 'hit') popBall(); else if (c === 'miss') { sound.impact('floor', 3, cat.claw.x); if (state === 'play') { if (run) run.escapes++; ui.escaped(); } } else sound.cat(c);
  }
  cat.wind += ((cat.open ? 1 : 0) - cat.wind) * (1 - Math.exp(-dt * 1.6));
  if (!cat.open && cat.wind < 0.01) cat.wind = 0;
  world.wind = run && state === 'play' ? cat.wind : 0;
  if (cat.open !== windy) { windy = cat.open; if (windy) ui.windy(); surround(state !== 'menu'); }
}

/** The cat has got the ball. A shot that was on its way does not count. */
function popBall(): void {
  if (state !== 'play' || !session || session.over || session.resting) return;
  if (tracker.shaken()) session.takeBack();
  tracker.reset();
  stage.fire.goal = 0;
  world.pop();
  sound.burst();
  if (session instanceof PowerSession) session.clawed++;
  ui.popped();
}

/** The court behind the menu shows what the chosen mode is about. */
function showcase(mode: ModeId | null): void {
  courtFor(mode);
  tracker.reset();
  if (mode === 'endless') world.slideHoop(0.3, 4);
  stage.fire.goal = mode === 'power' ? 0.8 : 0;
  // A challenge shows a board still to be won.
  const prize = mode === 'challenge' && BOARDS.find((b) => b.win && !progress.data.challenges.includes(b.win));
  stage.setBoard(prize ? prize.id : progress.data.board);
  demoIn = Math.min(demoIn, 0.9);
}

function goMenu(): void {
  if (session) progress.deposit(session);
  leaveRescue();
  sizeHoop(USUAL_RIM_R);
  floorFor(null);
  state = 'menu';
  sound.music(MUSIC);
  showcase(ui.mode);
  session = null;
  timeScale = 1;
  demoIn = 1.6;
  ui.ready(null);
  ui.show('menu');
  ui.payOut();
  stage.cover(ui.panel());
  releaseScreen();
}

/** What was asked for before the first practice came in between. */
let wanted: [ModeId, Challenge | null] = ['classic', null];
function requestPlay(mode: ModeId, challenge: Challenge | null = null): void {
  if (mode !== 'practice') {
    wanted = [mode, challenge];
    if (!progress.data.coached) mode = 'practice';
  }
  sound.unlock();
  const start = () => startRound(mode, challenge);
  if (motion.status === 'active') start();
  else if (settings().control === 'motion') {
    // Permission lasts for one page load on iOS; ask again within this tap.
    void chooseMotion().then((problem) => { if (problem) ui.controlChoice(start); else start(); });
  } else ui.controlChoice(start);
}

function startRound(mode: ModeId, challenge: Challenge | null): void {
  sound.music(false);
  if (session) progress.deposit(session);
  leaveRescue();
  if (recorder.state === 'on') recorder.arm(); // cut short: take it again in this round
  session = mode === 'practice' ? new PracticeSession() : mode === 'power' ? new PowerSession() : mode === 'glass' ? new TideSession() : mode === 'smash' ? new ShatterSession() : mode === 'endless' ? new EndlessSession() : new Session(mode, challenge);
  stage.fire.goal = 0;
  sizeHoop(USUAL_RIM_R);
  floorFor(mode);
  world.home();
  if (mode === 'power') stage.preparePower();
  getReady();
  ui.resetHud(session);
  ui.updateHud(session, true);
  ui.show('hud');
  stage.cover(0);
  void holdScreen();
}

function getReady(): void {
  praise = null;
  tracker.reset();
  world.frozen = smashedIce = 0;
  shocked = false;
  state = 'ready';
  endingIn = -1;
  honked = false;
  startIn = 0;
  timeScale = 1;
  ui.ready(session?.challenge ? session.challenge.goal
    : session instanceof PowerSession ? `${twistLine(session)}${session.target} points in ${session.timeLeft} seconds`
      : session?.mode === 'glass' ? 'Score: the water goes down. Miss: it goes up'
        : session?.mode === 'smash' ? 'The glass gets thinner with every shot' : '');
}

function begin(byKey = false): void {
  // The cookie is for slicing. Without a finger, from a keyboard or a screen reader, pressing does it.
  if (state === 'rescue') { if (fate || chosen === 'coin' || byKey) tapRescue(); return; }
  if (state !== 'ready' || startIn > 0) return;
  sound.unlock();
  sound.tick(true);
  ui.ready(null);
  startIn = 0.3;
}

/** What the round is about, unless a power-up has seen to it. */
function twistLine(run: PowerSession): string {
  const { twist, active } = run;
  if (!twist || (twist === 'slide' && active.has('freeze')) || (twist === 'small' && active.has('rim'))) return '';
  return `${TWIST_LINES[twist]}\n`;
}
const TWIST_LINES: Record<Twist, string> = { slide: 'The hoop moves', storm: 'Storm! Avoid the electric rim',
  fog: 'Fog! Wipe the glass with a finger',
  ice: 'Ice! Break it with the ball',
  wind: 'Watch out for the cat',
  small: 'A smaller rim', short: 'Short clock' };

/** Between two rounds of Power Play. */
function openShop(run: PowerSession): void {
  state = 'shop';
  ui.shop(run, () => { run.next(); enterRound(run); });
}
function enterRound(run: PowerSession): void {
  // The hoop is hung anew in the middle, and only then starts to slide.
  world.centreHoop();
  sizeHoop(run.active.has('rim') ? BIG_RIM_R : run.twist === 'small' ? SMALL_RIM_R : USUAL_RIM_R);
  stage.setRail(!!run.slide);
  if (run.twist === 'fog') stage.weather.fog.fill(0.3);
  world.slideHoop(...(run.slide ?? [0, 0]));
  if (run.active.has('hot')) { sound.ignite(); stage.fire.goal = 0.4; }
  getReady();
  ui.resetHud(run);
  ui.updateHud(run, true);
}

// Out of time in Power Play: a coin, a cookie and a balloon may each bring some back, once a run.
let chosen: Rescue | null = null;
let fate: Fate | null = null;
function offerRescue(run: PowerSession): void {
  state = 'rescue';
  chosen = fate = null;
  stage.fire.goal = 0;
  ui.rescue(run, (kind) => {
    if (!kind || !run.payRescue(kind)) { endRound(); return; }
    chosen = kind;
    tossed = null;
    if (kind === 'coin') sound.prize('coin');
    ui.rescuing(true);
    stage.rescue.start(kind);
    ui.ready('', kind === 'coin' ? usingMotion ? 'Flick the phone' : 'Tap to toss' : kind === 'balloon' ? 'Pop one' : 'Swipe to slice');
  });
}
/** A flick for the coin, a swipe for the cookie or a tap on a balloon sets it off, and the last one goes on from what came of it. */
function tapRescue(strength = 1): void {
  if (!(session instanceof PowerSession) || !chosen) return;
  const run = session;
  if (!fate) {
    sound.unlock();
    fate = run.rescue(chosen);
    ui.ready(null);
    stage.rescue.go(fate, strength);
  } else if (stage.rescue.done) {
    const back = run.revive(fate), wide = fate === 'big', earlier = fate === 'back';
    leaveRescue();
    if (!back) {
      // Whoever can pay may try another.
      if ((run.cheapest() ?? Infinity) <= run.coins) offerRescue(run); else endRound();
      return;
    }
    if (earlier) { enterRound(run); return; }
    if (wide) sizeHoop(BIG_RIM_R);
    if (run.heat >= FIRE) stage.fire.goal = 0.4;
    if (run.twist === 'fog') stage.weather.fog.fill(0.3);
    getReady();
    ui.resetHud(session);
    ui.updateHud(run, true);
    begin();
  }
}
function leaveRescue(): void {
  chosen = fate = null;
  toldFate = false;
  stage.rescueHere?.stop();
  ui.rescuing(false);
}
let toldFate = false;
/** A flick of the phone that the coin has still to follow. */
let tossed: { strength: number; at: number } | null = null;
function followToss(): void {
  if (!tossed || state !== 'rescue' || !stage.rescue.waiting) return;
  const { strength, at } = tossed;
  tossed = null;
  if (now() - at < 1) tapRescue(strength);
}
stage.onRescueCue = (cue, level) => sound.rescue(cue, level);
/** Once it can be seen what came of it. */
function tellFate(): void {
  if (state !== 'rescue' || !fate || toldFate || !stage.rescue.done || !(session instanceof PowerSession)) return;
  toldFate = true;
  const good = saves(fate);
  if (good) { sound.won(); stage.confetti.burst(50); }
  ui.fate(fate, session, chosen!);
}

/** The practice is done, or skipped. It does not come back by itself. */
function practised(): void {
  progress.data.coached = true;
  progress.save();
  requestPlay(...wanted);
}

function endRound(): void {
  if (!session) return;
  if (session instanceof PracticeSession) {
    state = 'results';
    sound.won();
    ui.practised(practised);
    return;
  }
  sizeHoop(USUAL_RIM_R);
  world.slideHoop(0, 0);
  world.quiet = true; // the results panel lifts the floor, so let the ball rest
  honk();
  state = 'results';
  stage.fire.goal = 0;
  releaseScreen();
  const outcome = progress.record(session);
  if (session.mode === 'classic' && settings().aimHelp !== 'high') online.played(session.score);
  const promoted = outcome.after.rank > outcome.before.rank;
  if (promoted) { stage.setFlame(outcome.after.rank <= FLAMES.length ? flameAt(outcome.after.rank) : flameOf(progress.data.flame)); stage.fire.goal = 1; stage.confetti.burst(60); } // show off the new flame
  ui.results(session, outcome, () => sound.tick(false));
  ui.show('results');
  stage.cover(ui.panel());
  if (outcome.unlocked.length || outcome.stars.length || outcome.isBest || session.won || promoted) sound.applause();
}

/** The horn that ends a round, once. */
function honk(): void {
  if (!honked) sound.horn();
  honked = true;
}

function pause(): void {
  if (state !== 'play' && state !== 'ready') return;
  resumeTo = state;
  state = 'paused';
  ui.pauseSheet(session?.mode === 'endless', recorder.state === 'full');
}

/** What the leaderboard shows of this player. */
const card = (): Card => {
  const { ball, best, totals: t } = progress.data;
  return { ball, emblem: progress.shown, rank: progress.standing.rank, accuracy: t.attempts ? Math.round((100 * t.baskets) / t.attempts) : 0, baskets: t.baskets, streak: t.bestStreak,
    power: best.power, tide: best.glass, smash: best.smash, moving: best.endless, precision: best.precision };
};
const online = new Leaderboard(storage, card);
const sendScores = (): void => { void online.send().catch(() => {}); };
addEventListener('online', sendScores);
setTimeout(sendScores, 6000);

const ui = new UI(document.getElementById('ui')!, progress, {
  online,
  card,
  tap() { sound.unlock(); sound.tap(); },
  play: (mode, challenge) => requestPlay(mode, challenge ?? null),
  pause,
  begin,
  resume() { if (state === 'paused') { state = resumeTo; sound.unlock(); void holdScreen(); } },
  restart() { if (session) requestPlay(session.mode, session.challenge); },
  skip: practised,
  finish() { if (session) { session.finish(); endRound(); } },
  menu: goMenu,
  chooseMotion,
  update: () => updates.apply(),
  record: () => recorder.arm(),
  recorded: () => recorder.state,
  sendRecording,
  level() {
    const { interpreter } = motion;
    const aim = interpreter.aim.clone();
    interpreter.calibrate();
    recorder.event(now(), 'level');
    if (world.pos.y > ROOM.floor + 0.6) interpreter.aim.copy(aim); // a shot in the air keeps its arc
    sound.tick(true);
  },
  measureFlick(onCount) {
    flickSamples = { values: [], onCount };
    return () => { flickSamples = null; };
  },
  settingsChanged() {
    applySettings();
    if (session && state !== 'menu') surround();
    if (settings().openAll) return;
    progress.takeOff();
    progress.save();
    dress();
  },
  wear(kind, id) { progress.data[kind] = id; progress.save(); dress(); },
  tryOn(kind, id) { const was = progress.data[kind]; progress.data[kind] = id; dress(); progress.data[kind] = was; },
  bought() { sound.prize('coin'); },
  counted() { sound.counted(); },
  portraits: (ids) => stage.portraits(ids),
  onPortrait: (then) => { stage.onPortrait = then; },
  burn: (on) => { stage.fire.goal = on ? 1 : 0; },
  locker(open) {
    if (open) for (const p of PLACES) if (progress.unlocked(p)) fetchPlace(p.id);
    if (!open) dress();
    showcase(open ? null : ui.mode);
    document.getElementById('menu')!.classList.toggle('on', !open);
    stage.cover(open ? canvas.clientHeight * 0.56 : ui.panel(), false, open);
  },
  showcase(mode) {
    progress.data.mode = mode;
    progress.save();
    showcase(mode);
    stage.cover(ui.panel());
  },
  stills: (kind, ids, pixels) => stage.stills(kind, ids, progress.data, pixels),
  toyPictures: (ids, sharp) => stage.toyPictures(ids, sharp),
  toyReady: (id) => stage.toys.ready(id),
  toy(id) {
    // iOS only starts the sensors from inside a tap. Without them, a finger still turns the toy.
    if (motion.status !== 'active') void chooseMotion().then((problem) => { if (problem) ui.toyNote(problem); });
    state = 'toy';
    levelIn = 0.7;
    stage.toys.open(id);
    stage.toys.resize(canvas.clientWidth / canvas.clientHeight);
    const at = progress.standing;
    ui.showToy(id, at);
    if (id === 'juice') { stage.toys.serve(at.part, at.rank); sound.pour(pouring(at.part)); }
    sound.music(false);
    void sound.ambience(id);
    void holdScreen();
  },
  toyReset: () => stage.toys.reset(),
  toyHold: (on) => stage.toys.hold(on),
  toyDrag: (dx, dy) => stage.toys.drag(dx, dy),
  toyTouch: (what, x, y) => stage.toys.touch(what, x, y),
  toyDone() {
    stage.toys.close();
    void sound.ambience(null);
    releaseScreen();
    goMenu();
  },
  resetProgress() {
    progress.reset();
    dress();
    if (state === 'menu') { ui.show('menu'); showcase(ui.mode); }
  },
});

const updates = new Updates((state) => ui.updates(state));

// ---- frame ---------------------------------------------------------------

const neutral = NEUTRAL_DOWN.clone().multiplyScalar(GRAVITY);
let clock = 0;

function readInput(dt: number): void {
  world.turning = 0;
  if (state === 'ready') { world.field.lerp(neutral, 1 - Math.exp(-dt * 8)); motion.sample(dt, scratch); return; }
  if (state === 'play' || (usingMotion && state === 'menu')) {
    motion.sample(dt, world.field);
    const { turn, twist, turning } = motion.interpreter;
    world.turn.copy(turn);
    world.twist.copy(twist);
    world.turning = turning;
    return;
  }
  // On the menu and results the room rocks gently and the ball shoots itself.
  scratch.copy(neutral);
  scratch.x += Math.sin(clock * 0.55) * 0.55;
  scratch.z += Math.sin(clock * 0.4) * 0.3;
  world.field.lerp(scratch, 1 - Math.exp(-dt * 3));
}
const scratch = new Vector3();

function wantsSlowMotion(): boolean {
  if (!settings().slowMotion || !session || world.frozen > 0 || !tracker.active || !tracker.flicked) return false;
  const { pos, vel } = world;
  const over = Math.hypot(pos.x - RIM.x, pos.z - RIM.z);
  if (vel.y > 0.4 || over > RIM_R * 0.95 || pos.y > RIM.y + 0.6 || pos.y < RIM.y - 0.5) return false;
  const c = session.challenge;
  // Only for a shot that decides something, or the end of a long run.
  return session.overtime
    || (session instanceof TideSession && session.water >= 1)
    || (session.streak > 0 && (session.streak + 1) % 10 === 0)
    || (session instanceof PowerSession && (session.toGo <= 2 || session.dare))
    || (c !== null && c.measure(session) === c.target - 1);
}

/** A phone that has come to rest in a very different position is level there, but never in the middle of a shot. */
function followHold(): void {
  if (state !== 'play' || !usingMotion || !settings().autoLevel) return;
  if (motion.interpreter.relevel(now(), tracker.active || world.launching || (!world.springy && !world.supported && world.pos.y > ROOM.floor + 0.6))) {
    recorder.event(now(), 'level');
    ui.hint('Tilt reset to how you hold it');
  }
}

function tick(real: number): number {
  clock += real;
  followHold();
  readInput(real);

  // The tap itself jolts the phone, so play waits a moment for the hand to settle.
  if (state === 'ready' && startIn > 0 && (startIn -= real) <= 0) {
    if (settings().autoLevel) motion.interpreter.calibrate(true);
    tracker.reset();
    state = 'play';
    sound.whistle();
  }

  if (state === 'paused') return 0;

  if (state === 'play') {
    slowHold = Math.max(0, slowHold - real);
    const target = wantsSlowMotion() || slowHold > 0 ? 0.36 : 1;
    timeScale += (target - timeScale) * (1 - Math.exp(-real * (target < timeScale ? 20 : 7)));
  } else timeScale = 1;

  if ((state === 'menu' && !usingMotion) || (state === 'results' && session?.mode !== 'glass' && session?.mode !== 'smash' && session?.mode !== 'practice')) {
    demoIn -= real;
    // A ball on the sea is never at rest.
    if (demoIn <= 0 && (world.springy ? world.pos.y < RIM.y - 0.45 : world.pos.y < ROOM.floor + 0.6)) {
      demoIn = 3.4 + Math.random() * 1.6;
      tracker.launched();
      world.launch((from, moving) => flickVelocity(from, world.field, state === 'menu' && ui.mode === 'precision' ? 1 : 0.75 + Math.random() * 0.5, 0, 'high', moving));
    }
  }

  const dt = real * timeScale;
  if (state === 'play' && session && endingIn < 0) {
    const water = session instanceof TideSession ? session : null;
    const before = water ? water.left : session.timeLeft;
    session.tick(dt);
    praised(dt);
    if (session instanceof PracticeSession) { const { step } = session; session.watch(world.pos.x); if (session.step !== step) sound.tick(true); ui.coach(session); }
    if (session instanceof PowerSession && session.saved) { session.saved = false; sound.tick(true); ui.lastChance(); }
    if (session instanceof PowerSession && session.struck) { session.struck = false; stage.weather.strike(); sound.thunder(); ui.charged(); }
    // The ball drops out of sight first, and the horn comes with the results.
    if (water) { if (!water.over && water.left > 0 && water.left < 5 && Math.ceil(before!) > Math.ceil(water.left)) sound.tick(false); }
    else if (session.timeLeft === 0 || session.over || session.resting) { if (!session.resting) honk(); }
    else if (before !== null && session.timeLeft! < 5 && Math.ceil(before) !== Math.ceil(session.timeLeft!)) sound.tick(false);
  }
  narrowRing(dt);
  followToss();
  tellFate();
  raiseWater(dt);
  changeWeather(dt);
  changeWind(dt);
  changeIce();
  const alpha = world.advance(dt);

  if (state === 'play' && session) {
    if (recorder.state === 'armed') startRecording();
    ui.updateHud(session, false);
    ui.recording(recorder.state === 'on' ? recorder.left : null);
    if (recorder.frame(now(), real, world.pos, world.field)) { ui.recording(null); pause(); return 0; }
    if ((session.over || session.resting) && endingIn < 0) { if (session.resting) sound.won(); endingIn = session.mode === 'glass' || session.mode === 'smash' ? 1.9 : 1; }
    if (endingIn >= 0) { endingIn -= real; if (endingIn < 0) { endingIn = -1; if (session instanceof PowerSession && session.resting) openShop(session); else if (session instanceof PowerSession && session.rescues.length) offerRescue(session); else endRound(); } }
  }
  return alpha;
}

let previous = performance.now();
/** The first picture waits until it is complete. The menu is there already. */
let shown = false;
let alpha = 1;
/** Seconds until the way the phone is held counts as upright for a toy. */
let levelIn = 0;
/** A toy in the hand: the game stands still behind it. */
function playToy(dt: number): void {
  if (levelIn > 0 && (levelIn -= dt) <= 0) motion.interpreter.calibrate(true);
  if (usingMotion && levelIn <= 0) motion.sample(dt, scratch); else { motion.sample(dt, scratch); scratch.copy(neutral); }
  const { toys } = stage;
  toys.update(dt, scratch);
  if (toys.toy === null) return;
  const { id, stirred } = toys;
  if (id === 'bottle') sound.swell(stirred);
  else if (toys.toy instanceof Hourglass) sound.trickle(Math.min(1, (toys.toy.runs ? 0.45 : 0) + toys.toy.slides));
  else if (toys.toy instanceof Marbles) { const hit = toys.toy.knock(); if (hit) sound.marble(hit); }
  else if (toys.toy instanceof Cradle) { const hit = toys.toy.knock(); if (hit) sound.cradle(hit); }
  else if (toys.toy instanceof Toxic) { if (toys.toy.clicks()) sound.click(); if (stirred > 0.12) sound.slosh(stirred * 0.6); }
  else if (id === 'eight') { if (stirred > 0.12) sound.slosh(stirred); ui.toySays(toys.toy.says ?? ''); }
  else if (toys.toy instanceof Balloon) { for (let c = toys.toy.heard(); c; c = toys.toy.heard()) sound[c](); }
  else if (toys.toy instanceof Fuji) { sound.stir('fuji', Math.min(1, toys.toy.heat * 1.1)); if (toys.toy.boom()) sound.erupt(); }
  else if (toys.toy instanceof MagicLamp) { sound.stir('lamp', toys.toy.rubbing); if (toys.toy.genie()) sound.genie(); }
  else if (toys.toy instanceof LondonEye) { for (let n = Math.min(2, toys.toy.bangs()); n > 0; n--) sound.firework(); }
  else if (toys.toy instanceof Tower) { sound.stir('tower', toys.toy.sparkle); if (toys.toy.shimmer()) sound.shimmer(); }
  else if (toys.toy instanceof Crown) { sound.stir('crown', toys.toy.sparkle); if (toys.toy.shimmer()) sound.shimmer(); }
  else if (toys.toy instanceof Drift) { sound.stir('drift', toys.toy.slide); sound.drive(toys.toy.motor); }
  else if (toys.toy instanceof Trophy) { if (toys.toy.cheer()) sound.cheer(); if (stirred > 0.2) sound.ruffle(stirred); }
  else if (toys.toy instanceof Chain) { const loose = toys.toy.rattle(), hit = toys.toy.knock(); if (loose) sound.link(loose); if (hit || stirred > 0.35) sound.rattle(Math.max(hit * 0.5, stirred)); }
  else if (toys.toy instanceof Pumpkin) { if (toys.toy.laugh()) sound.laugh(); }
  else if (toys.toy instanceof Pufferfish) { for (let c = toys.toy.heard(); c; c = toys.toy.heard()) sound[c](); }
  else if (toys.toy instanceof TinFrog) { for (let c = toys.toy.heard(); c; c = toys.toy.heard()) sound[c](); }
  else if (toys.toy instanceof FrozenPenguin) { for (let c = toys.toy.heard(); c; c = toys.toy.heard()) if (c === 'crack') sound.crack(1); else if (c === 'burst') sound.shatter(); else if (c === 'freeze') sound.freeze(); else sound.squawk(); }
  else if (id === 'earth') sound.gust(stirred);
  else if (id !== 'lava' && stirred > 0.12) { if (id === 'globe') sound.bells(stirred); else if (id === 'jungle') sound.rustle(stirred); else sound.fizz(stirred); }
  toys.render();
}

function frame(now: number): void {
  requestAnimationFrame(frame);
  const real = Math.min(0.1, Math.max(0, (now - previous) / 1000));
  previous = now;
  if (document.hidden) return;
  // Before anything is drawn: a change of sharpness wipes the canvas, and an empty one would be shown for a frame.
  if (!query.has('dpr') && (state === 'toy' || shown)) stage.adapt(real, state !== 'play');
  if (state === 'toy') { playToy(real); return; }
  if (!shown) return;
  const a = tick(real);
  if (state !== 'paused') alpha = a;
  const run = state === 'play' || state === 'ready' || state === 'paused' ? session : null;
  stage.gild(run instanceof PowerSession && run.golden > 0);
  stage.showPrizes(run instanceof PowerSession ? run.prizes.all : [], state === 'paused' ? 0 : real);
  stage.render(state === 'paused' ? 0 : real * (state === 'play' ? Math.max(timeScale, 0.36) : 1), alpha);
  if (state === 'play') ui.passing(...stage.seen(world.pos), 0.1);
}

// ---- device --------------------------------------------------------------

let lock: WakeLockSentinel | null = null;
/** Motion play involves no touches, so iOS would dim the screen mid-round. */
async function holdScreen(): Promise<void> {
  try { lock ??= (await navigator.wakeLock?.request('screen')) ?? null; } catch { /* low power mode or unsupported */ }
}
function releaseScreen(): void { void lock?.release().catch(() => {}); lock = null; }

const resize = () => {
  stage.clear = ui.clear;
  stage.resize(canvas.clientWidth, canvas.clientHeight);
  if (state === 'menu' || state === 'results') stage.cover(ui.panel(), true);
};
// Fingers wipe the fog off the glass, and do nothing else during play.
const fingers = new Map<number, { x: number; y: number; far: number }>();
const onGlass = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width, y: 1 - (e.clientY - r.top) / r.height }; };
document.addEventListener('pointerdown', (e) => {
  const { fog } = stage.weather;
  if (!fog.any || (state !== 'play' && state !== 'ready') || (e.target as Element).closest?.('button, dialog')) return;
  const p = onGlass(e);
  fingers.set(e.pointerId, { ...p, far: 0 });
  fog.shape = canvas.clientHeight / canvas.clientWidth;
  fog.wipe(p.x, p.y, p.x, p.y);
});
document.addEventListener('pointermove', (e) => {
  const from = fingers.get(e.pointerId);
  if (!from || state === 'paused') return;
  const { fog } = stage.weather, to = onGlass(e);
  // Only wet glass makes a sound.
  if (fog.wipe(from.x, from.y, to.x, to.y)) from.far += Math.hypot(to.x - from.x, to.y - from.y);
  if (from.far > 0.12) { from.far = 0; sound.wipe(); }
  from.x = to.x; from.y = to.y;
});
for (const type of ['pointerup', 'pointercancel'] as const) document.addEventListener(type, (e) => {
  const from = fingers.get(e.pointerId);
  if (from && fingers.delete(e.pointerId) && stage.weather.fog.any) stage.weather.fog.drip(from.x, from.y);
});

// In front of the fortune cookie a finger is a blade. It is the only one that counts, until it is lifted.
let blade: number | null = null;
function slice(e: PointerEvent, fresh: boolean): void {
  for (const q of fresh ? [e] : e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) {
    const p = onGlass(q), cut = stage.swipe(p.x, p.y, q.timeStamp / 1000, fresh);
    if (cut !== null) { tapRescue(cut); return; }
  }
}
document.addEventListener('pointerdown', (e) => {
  if (state !== 'rescue' || chosen !== 'balloon' || fate) return;
  const p = onGlass(e);
  if (stage.pick(p.x, p.y)) tapRescue();
});
document.addEventListener('pointerdown', (e) => {
  if (state !== 'rescue' || chosen !== 'cookie' || blade !== null) return;
  blade = e.pointerId;
  slice(e, true);
});
document.addEventListener('pointermove', (e) => { if (e.pointerId === blade && state === 'rescue') slice(e, false); });
for (const type of ['pointerup', 'pointercancel'] as const) document.addEventListener(type, (e) => { if (e.pointerId === blade) blade = null; });

// Browsers allow sound only from a first tap, wherever that is.
sound.music(MUSIC);
for (const type of ['touchend', 'pointerup', 'click'] as const) document.addEventListener(type, () => { if (state === 'menu') sound.unlock(); });

document.addEventListener('visibilitychange', () => {
  if (document.hidden) { lock = null; pause(); sound.suspend(); } else { previous = performance.now(); sound.resume(); }
});
document.addEventListener('gesturestart', (e) => e.preventDefault());
canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());
canvas.addEventListener('webglcontextrestored', () => location.reload());

const viewport = new Viewport(document.getElementById('app')!, resize);
applySettings();
dress();
ui.show('menu');
resize();
world.pos.set(0, ROOM.floor + 0.6, ROOM.homeZ);
showcase(ui.mode);
void document.fonts?.ready.then(resize);
world.field.copy(neutral);
requestAnimationFrame(frame);
setTimeout(openGame, 15000); // whatever happens, the menu can be reached
void stage.ready().then(() => {
  shown = true;
  previous = performance.now();
  canvas.classList.add('on');
  openGame(query.has('debug'));
  void stage.warmUp(() => state === 'menu' && !document.hidden);
});

if (import.meta.env.PROD && window.self === window.top && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => void updates.start('./sw.js'));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) void updates.check(); });
}
if (query.has('debug')) {
  Object.assign(window, { hoops: { world, stage, sound, viewport, room: ROOM, bounce: BOUNCE, motion, recorder, shoot, tracker, progress, ui, tick, state: () => state, session: () => session } });
}
