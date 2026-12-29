import { Vector3 } from 'three';
import { RIM } from '../physics/dimensions.ts';
import { AIR_DRAG } from '../physics/world.ts';

export type AimHelp = 'low' | 'medium' | 'high';

const HELP: Record<AimHelp | 'magnet', { side: number; power: number }> = {
  low: { side: 0.3, power: 0 },
  medium: { side: 0.55, power: 0.15 },
  high: { side: 0.88, power: 0.55 },
  /** Won in Power Play. */
  magnet: { side: 1, power: 0.8 },
};

/** Height of the ball's centre at the top of an ideal arc. */
const IDEAL_APEX = RIM.y + 1.6;
/** A launch builds up over this long, so the ball has already moved when it is let go. */
const PUSH = 0.06;
/** How much further a shot carries as it gets harder, and how much less as it gets softer. */
const DEEPER = 1.5;
const SHORTER = 1.5;

/** Fly a ball under gravity and air drag until it falls back to `to`. Returns time, or null if it never got there. */
function fly(p: Vector3, v: Vector3, field: Vector3, to: number): number | null {
  const dt = 1 / 120;
  for (let t = 0; t < 2.5; t += dt) {
    const k = 1 - AIR_DRAG * v.length() * dt;
    v.addScaledVector(field, dt).multiplyScalar(k);
    p.addScaledVector(v, dt);
    if (v.y < 0 && p.y <= to) return t;
  }
  return null;
}

const STILL = new Vector3();

/**
 * Turn a flick into a launch velocity. Strength 1 is the player's own nominal flick,
 * and flies the arc that drops through the middle of the hoop. Harder goes higher and
 * deeper, softer falls short. Part of the sideways aim is help, because a phone's
 * sensors cannot resolve a flick finely enough alone. After launch it is all physics.
 * The help knows where the hoop is, not where it will be: a sliding hoop is for the player to time.
 */
export function flickVelocity(
  pos: Vector3, field: Vector3, strength: number, side: number, help: AimHelp | 'magnet', moving = STILL,
): Vector3 {
  const h = HELP[help];
  const g = Math.max(7, -field.y);
  let power = Math.pow(Math.max(0.15, strength * 0.9), 0.38);
  if (power > 1) power = 1 + (power - 1) * 1.2;
  power = Math.min(1.4, 1 + (power - 1) * (1 - h.power));

  // Found by flying it: correct what drag, lean, the push and the ball's own movement do.
  const v0 = new Vector3(0, Math.sqrt(2 * g * Math.max(0.12, IDEAL_APEX - pos.y)), 0);
  const p = new Vector3(), v = new Vector3();
  const start = () => p.copy(pos).addScaledVector(v.copy(moving).add(v0), PUSH / 2) && v.copy(v0);
  for (let i = 0; i < 3; i++) {
    start();
    fly(p, v, field, Infinity); // to the top of the arc
    v0.y = Math.max(2, v0.y + ((IDEAL_APEX - p.y) * g) / v0.y);
  }
  v0.y *= power;
  const carry = 1 + (power - 1) * (power > 1 ? DEEPER : SHORTER);
  const land = pos.z + (RIM.z - pos.z) * carry;
  for (let i = 0; i < 3; i++) {
    start();
    const time = fly(p, v, field, RIM.y) ?? 0.9 * power;
    v0.x += (RIM.x - p.x) / (time + PUSH / 2);
    v0.z += (land - p.z) / (time + PUSH / 2);
  }
  v0.x = v0.x * h.side + side * 2.2;
  return v0;
}
