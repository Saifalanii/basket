import { Vector3 } from 'three';
import { MotionInterpreter, type InterpreterEvents } from './interpreter.ts';

export type MotionStatus = 'idle' | 'active' | 'denied' | 'unsupported' | 'insecure' | 'embedded' | 'silent';

type Permissioned = { requestPermission?: () => Promise<'granted' | 'denied'> };

const RAD = Math.PI / 180;
const NONE = { x: null, y: null, z: null };
export const now = () => performance.now() / 1000;

/** Browser side of motion control: permission, events, liveness. */
export class MotionInput {
  readonly interpreter: MotionInterpreter;
  status: MotionStatus = 'idle';
  /** Sees every sensor event as it came, before anything is done with it. */
  onReading: ((t: number, kind: 0 | 1, values: (number | null)[]) => void) | null = null;
  private lastSample = 0;
  private inverted = /iP(hone|ad|od)/.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  constructor(events: InterpreterEvents) { this.interpreter = new MotionInterpreter(events); }

  static get available(): boolean {
    return window.isSecureContext && 'DeviceMotionEvent' in window && 'DeviceOrientationEvent' in window;
  }

  /**
   * Must be called directly from a tap: iOS only shows its prompt inside a user
   * gesture, so both requests are made synchronously, before any await.
   */
  async enable(): Promise<MotionStatus> {
    if (this.status === 'active') return this.status;
    if (!window.isSecureContext) return (this.status = 'insecure');
    if (window.self !== window.top) return (this.status = 'embedded');
    if (!MotionInput.available) return (this.status = 'unsupported');
    const asks = [DeviceMotionEvent, DeviceOrientationEvent].map((e) => {
      const ask = (e as unknown as Permissioned).requestPermission;
      return ask ? ask.call(e) : Promise.resolve('granted' as const);
    });
    try {
      const answers = await Promise.all(asks);
      if (answers.some((a) => a !== 'granted')) return (this.status = 'denied');
    } catch {
      return (this.status = 'denied');
    }
    window.addEventListener('devicemotion', this.onMotion);
    window.addEventListener('deviceorientation', this.onOrientation);

    // Desktops grant permission but never deliver a reading.
    const start = now();
    while (now() - start < 1.2) {
      if (this.lastSample) return (this.status = 'active');
      await new Promise((r) => setTimeout(r, 40));
    }
    this.disable();
    return (this.status = 'silent');
  }

  disable(): void {
    window.removeEventListener('devicemotion', this.onMotion);
    window.removeEventListener('deviceorientation', this.onOrientation);
    this.status = 'idle';
    this.lastSample = 0;
  }

  sample(dt: number, out: Vector3): Vector3 {
    if (now() - this.lastSample > 0.25) this.interpreter.still();
    return this.interpreter.sample(now(), dt, out);
  }

  private onOrientation = (e: DeviceOrientationEvent): void => {
    if (e.beta === null || e.gamma === null) return;
    this.onReading?.(now(), 0, [e.beta, e.gamma, e.alpha]);
    this.interpreter.orientation(e.beta, e.gamma, e.alpha ?? 0);
  };

  private onMotion = (e: DeviceMotionEvent): void => {
    const vec = (v: DeviceMotionEventAcceleration | null) =>
      v && v.x !== null && v.y !== null && v.z !== null ? { x: v.x, y: v.y, z: v.z } : null;
    const acc = vec(e.acceleration);
    const withGravity = vec(e.accelerationIncludingGravity);
    if (!acc && !withGravity) return;
    const t = now();
    const dt = this.lastSample ? Math.min(0.05, t - this.lastSample) : 1 / 60;
    this.lastSample = t;
    const r = e.rotationRate;
    const { x, y, z } = acc ?? NONE, g = withGravity ?? NONE;
    this.onReading?.(t, 1, [x, y, z, g.x, g.y, g.z, r?.alpha ?? null, r?.beta ?? null, r?.gamma ?? null]);
    this.interpreter.motion(t, dt, acc, withGravity, this.inverted,
      // Only Apple's order and signs of these are known from real recordings.
      this.inverted && r && r.alpha !== null && r.beta !== null && r.gamma !== null ? { x: r.alpha * RAD, y: r.beta * RAD, z: r.gamma * RAD } : null);
  };
}
