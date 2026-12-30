import { Vector3 } from 'three';
import { BALL_R, RIM, RIM_R } from '../physics/dimensions.ts';
import type { Impact, World } from '../physics/world.ts';

export type ShotKind = 'swish' | 'rim' | 'bank' | 'lucky';

export interface Basket {
  kind: ShotKind;
  rimHits: number;
  boardHits: number;
  /** Touched the ceiling on the way. */
  ceiling: boolean;
  /** Launched by a flick rather than a shake or a roll. */
  flicked: boolean;
}

export interface Miss {
  /** Hit the rim or passed within a whisker of it. */
  near: boolean;
  /** What to tell the player: where the ball crossed relative to the hoop. */
  hint: 'soft' | 'hot' | 'left' | 'right' | null;
}

export interface ShotEvents {
  /** `flicked` is false when a shake threw the ball up; that costs nothing. */
  attempt: (flicked: boolean) => void;
  basket: (b: Basket) => void;
  miss: (m: Miss) => void;
}

const hoopReach = () => RIM_R + BALL_R;

/**
 * Watches the ball and decides what counts. It only observes: it never moves
 * the ball. A basket needs the centre to cross the rim plane downwards, inside
 * the ring, having arrived from above, and then to leave through the net.
 */
export class ShotTracker {
  active = false;
  inHoop = false;
  rimHits = 0;
  boardHits = 0;
  private ceiling = false;
  flicked = false;
  private invalid = false;
  private apex = -1;
  private closest = 9;
  private crossing = new Vector3();
  private crossed = false;
  private age = 0;
  private prevY = -1;
  private events: ShotEvents;

  constructor(events: ShotEvents) { this.events = events; }

  reset(): void {
    this.active = this.inHoop = this.invalid = false;
    this.prevY = -1;
  }

  /** A deliberate launch: always an attempt, even a feeble one. */
  launched(): void {
    if (this.active && this.flicked && !this.inHoop && this.age < 0.25) return;
    if (this.active && !this.inHoop) this.finishMiss();
    this.begin(true);
  }

  /** A shake has begun. If its first jerk was taken for a flick, that was no shot. */
  shaken(): boolean {
    if (!this.active || !this.flicked || this.inHoop || this.age > 0.8) return false;
    this.flicked = false;
    return true;
  }

  private begin(flicked: boolean): void {
    this.active = true;
    this.flicked = flicked;
    this.rimHits = this.boardHits = 0;
    this.ceiling = this.crossed = false;
    this.apex = -1;
    this.closest = 9;
    this.age = 0;
    this.events.attempt(flicked);
  }

  impact(hit: Impact): void {
    if (!this.active) return;
    if (hit.surface === 'rim') this.rimHits++;
    else if (hit.surface === 'board') this.boardHits++;
    else if (hit.normal.y < -0.6) this.ceiling = true;
  }

  step(world: World, dt: number): void {
    const { pos, vel } = world;
    const dx = pos.x - RIM.x;
    const dz = pos.z - RIM.z;
    const radial = Math.hypot(dx, dz);
    const wasAbove = this.prevY > RIM.y;
    const above = pos.y > RIM.y;
    const inside = radial < RIM_R;

    // Shaken up past the rim: it can drop in, but it is not a shot and cannot be a miss.
    if (!this.active && above && !wasAbove && !(inside && !this.invalid && this.inHoop)) this.begin(false);

    if (above && !wasAbove && inside) this.invalid = true; // came up through the net
    if (this.invalid && !inside && above) this.invalid = false;
    if (this.invalid && pos.y < RIM.y - 0.8) this.invalid = false;

    if (this.active) {
      this.age += dt;
      this.apex = Math.max(this.apex, pos.y);
      if (above) this.closest = Math.min(this.closest, Math.hypot(radial, (pos.y - RIM.y) * 0.5));
      if (wasAbove && !above) {
        this.crossed = true;
        this.crossing.set(dx, 0, dz);
        if (inside && !this.invalid) this.inHoop = true;
      }
      if (this.inHoop) {
        if (above) this.inHoop = false; // popped back out
        else if (pos.y < RIM.y - BALL_R * 0.95) {
          this.inHoop = false;
          if (radial < RIM_R * 1.15) this.finishBasket();
        }
      } else if (
        (world.grounded && pos.y < RIM.y - 0.8 && this.age > 0.3 && vel.y < 1.4)
        || (!above && pos.y < RIM.y - 1 && vel.y < 0 && this.age > 0.3)
        || (world.sunk > 0 && this.age > 0.3) // back on the diving board
        || this.age > 6
      ) this.finishMiss();
    }
    this.prevY = pos.y;
  }

  private finishBasket(): void {
    this.active = false;
    const kind: ShotKind =
      this.rimHits >= 4 || (this.ceiling && this.rimHits + this.boardHits > 0) ? 'lucky'
        : this.boardHits > 0 ? 'bank'
          : this.rimHits > 0 ? 'rim' : 'swish';
    this.events.basket({
      kind, rimHits: this.rimHits, boardHits: this.boardHits, ceiling: this.ceiling, flicked: this.flicked,
    });
  }

  private finishMiss(): void {
    this.active = false;
    if (!this.flicked) return;
    let hint: Miss['hint'] = null;
    if (this.apex < RIM.y + 0.4) hint = 'soft';
    else if (this.ceiling) hint = 'hot';
    else if (this.crossed) {
      const { x, z } = this.crossing;
      if (Math.abs(x) > RIM_R * 0.6 && Math.abs(x) > Math.abs(z)) hint = x < 0 ? 'left' : 'right';
      else if (z > RIM_R * 0.5) hint = 'soft';
    }
    this.events.miss({ near: this.rimHits > 0 || this.closest < hoopReach(), hint });
  }
}
