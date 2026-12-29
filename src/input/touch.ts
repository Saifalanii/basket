import { Vector3 } from 'three';
import { GRAVITY } from '../physics/dimensions.ts';
import { NEUTRAL_DOWN } from './interpreter.ts';

const MAX_LEAN = 0.55;

/**
 * Touch and keyboard controls, offered as an openly different mode when motion
 * is unavailable: drag to lean the toy, swipe up to shoot.
 */
export class TouchInput {
  enabled = false;
  onFlick: ((strength: number, side: number) => void) | null = null;
  /** 0–1 while the space bar is charging a shot. */
  charge = 0;

  private lean = { x: 0, z: 0 };
  private target = { x: 0, z: 0 };
  private pointer: { id: number; x: number; y: number; trail: { x: number; y: number; t: number }[] } | null = null;
  private keys = new Set<string>();
  readonly aim = new Vector3().copy(NEUTRAL_DOWN).multiplyScalar(GRAVITY);

  constructor(surface: HTMLElement, point: (e: PointerEvent) => { x: number; y: number }) {
    surface.addEventListener('pointerdown', (e) => {
      if (!this.enabled || this.pointer) return;
      const at = point(e);
      this.pointer = { id: e.pointerId, ...at, trail: [{ ...at, t: e.timeStamp }] };
      surface.setPointerCapture(e.pointerId);
    });
    surface.addEventListener('pointermove', (e) => {
      const p = this.pointer;
      if (!p || p.id !== e.pointerId) return;
      const at = point(e);
      p.trail.push({ ...at, t: e.timeStamp });
      while (p.trail.length > 2 && e.timeStamp - p.trail[0].t > 110) p.trail.shift();
      const span = Math.min(surface.clientWidth, 460);
      this.target.x = Math.max(-1, Math.min(1, (at.x - p.x) / (span * 0.42)));
      this.target.z = Math.max(-0.5, Math.min(0.5, (at.y - p.y) / (span * 0.9)));
    });
    const end = (e: PointerEvent) => {
      const p = this.pointer;
      if (!p || p.id !== e.pointerId) return;
      this.pointer = null;
      this.target.x = this.target.z = 0;
      const first = p.trail[0];
      const last = p.trail[p.trail.length - 1];
      const dt = Math.max(16, last.t - first.t) / 1000;
      const rise = first.y - last.y;
      const speed = rise / dt / Math.min(surface.clientHeight, 900);
      if (e.type === 'pointerup' && e.timeStamp - last.t < 90 && rise > 22 && speed > 0.45) {
        const slant = (last.x - first.x) / rise;
        const side = Math.abs(slant) < 0.1 ? 0 : Math.max(-0.8, Math.min(0.8, slant * 0.6));
        this.onFlick?.(Math.pow(speed / 1.7, 0.7), side);
      }
    };
    surface.addEventListener('pointerup', end);
    surface.addEventListener('pointercancel', end);

    window.addEventListener('keydown', (e) => {
      if (!this.enabled || !/^(Arrow|Space)/.test(e.code)) return;
      if (e.target instanceof HTMLElement && e.target.closest('dialog,button,input')) return;
      e.preventDefault();
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => {
      if (e.code === 'Space' && this.keys.has('Space') && this.enabled) {
        this.onFlick?.(0.35 + this.charge * 1.3, 0);
        this.charge = 0;
      }
      this.keys.delete(e.code);
    });
    window.addEventListener('blur', () => { this.keys.clear(); this.charge = 0; });
  }

  sample(dt: number, out: Vector3): Vector3 {
    const key = (c: string) => (this.keys.has(c) ? 1 : 0);
    if (this.keys.has('Space')) this.charge = Math.min(1, this.charge + dt / 0.9);
    const x = Math.max(-1, Math.min(1, this.target.x + (key('ArrowRight') - key('ArrowLeft')) * 0.7));
    const z = Math.max(-0.5, Math.min(0.5, this.target.z + (key('ArrowDown') - key('ArrowUp')) * 0.5));
    const k = 1 - Math.exp(-dt / 0.07);
    this.lean.x += (x - this.lean.x) * k;
    this.lean.z += (z - this.lean.z) * k;
    const rx = this.lean.x * MAX_LEAN;
    const rz = this.lean.z * MAX_LEAN;
    out.set(Math.sin(rx), NEUTRAL_DOWN.y * Math.cos(rx) * Math.cos(rz), NEUTRAL_DOWN.z + Math.sin(rz))
      .normalize().multiplyScalar(GRAVITY);
    this.aim.copy(out);
    return out;
  }
}
