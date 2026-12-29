import type { Vector3 } from 'three';

const round = (v: number, digits: number): number => Number(v.toFixed(digits));

/** What the player has set or the game has learnt, needed to play a recording back. */
export type Setup = Record<string, unknown>;

/**
 * Keeps the phone's raw readings and the ball's path for half a minute of play, so the
 * controls can be tuned to a real hand. It stays in memory until the player shares it.
 */
export class Recorder {
  static readonly SECONDS = 30;
  /** `armed`: starts with the next play. `full`: ready to send. */
  state: 'off' | 'armed' | 'on' | 'full' = 'off';
  private start = 0;
  private played = 0;
  private setup: Setup = {};
  private readings: (number | null)[][] = [];
  private ball: number[][] = [];
  private events: (string | number)[][] = [];

  arm(): void { this.state = 'armed'; }

  begin(now: number, setup: Setup): void {
    this.state = 'on';
    this.start = now;
    this.played = 0;
    this.setup = setup;
    this.readings = [];
    this.ball = [];
    this.events = [];
  }

  get left(): number { return Math.max(0, Math.ceil(Recorder.SECONDS - this.played)); }

  /** One sensor event, untouched: `kind` 0 is orientation, 1 is motion. */
  reading(now: number, kind: 0 | 1, values: (number | null)[]): void {
    if (this.state === 'on') this.readings.push([round(now - this.start, 4), kind, ...values.map((v) => (v === null ? null : round(v, 3)))]);
  }

  event(now: number, name: string, ...values: (string | number)[]): void {
    if (this.state === 'on') this.events.push([round(now - this.start, 3), name, ...values.map((v) => (typeof v === 'number' ? round(v, 3) : v))]);
  }

  /** One frame of play. Returns true when the recording has just been filled. */
  frame(now: number, dt: number, pos: Vector3, field: Vector3): boolean {
    if (this.state !== 'on') return false;
    this.ball.push([round(now - this.start, 3), round(pos.x, 3), round(pos.y, 3), round(pos.z, 3), round(field.x, 2), round(field.y, 2), round(field.z, 2)]);
    this.played += dt;
    if (this.played < Recorder.SECONDS) return false;
    this.state = 'full';
    return true;
  }

  toFile(): File {
    const { setup, readings, ball, events } = this;
    const text = JSON.stringify({
      about: 'Pocket Hoops recording: phone movement and ball path only',
      columns: {
        readings: 'time, 0, beta, gamma, alpha | time, 1, acceleration xyz, with gravity xyz, turn rate abc',
        ball: 'time, x, y, z, pull x, y, z', events: 'time, name, values',
      },
      setup, events, readings, ball,
    });
    return new File([text], 'pocket-hoops-recording.txt', { type: 'text/plain' });
  }
}
