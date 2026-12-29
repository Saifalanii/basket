import { Vector3 } from 'three';
import { RIM } from '../physics/dimensions.ts';

export type AimHelp = 'low' | 'medium' | 'high';

const HELP: Record<AimHelp, { side: number; power: number }> = {
  low: { side: 0.3, power: 0 },
  medium: { side: 0.55, power: 0.15 },
  high: { side: 0.88, power: 0.55 },
};

/** Height of the ball's centre at the top of an ideal arc. */
const IDEAL_APEX = RIM.y + 1.45;

/**
 * Turn a flick into a launch velocity. Strength 1 is the player's own nominal
 * flick. Strength sets the height of the arc; the depth and part of the sideways
 * component are aimed at the hoop, because a phone's sensors cannot resolve a
 * flick's direction finely enough to do that alone. After launch it is all physics.
 */
export function flickVelocity(
  pos: Vector3, field: Vector3, strength: number, side: number, help: AimHelp,
): Vector3 {
  const h = HELP[help];
  const g = Math.max(7, -field.y);
  let power = Math.pow(Math.max(0.15, strength * 0.85), 0.38);
  if (power > 1) power = 1 + (power - 1) * 1.2; // too hard meets the ceiling and drops short
  power = Math.min(1.4, 1 + (power - 1) * (1 - h.power));

  const rise = Math.max(0.12, IDEAL_APEX - pos.y);
  const vyIdeal = Math.sqrt(2 * g * rise);
  const flight = vyIdeal / g + Math.sqrt((2 * Math.max(0.05, IDEAL_APEX - RIM.y)) / g);
  // Lean is allowed for over the time this shot really takes: up to its own peak and
  // back down to the rim. A weak shot still falls short in depth.
  const vy = vyIdeal * power;
  const drop = (vy * vy) / (2 * g) - (RIM.y - pos.y);
  const real = drop > 0 ? vy / g + Math.sqrt((2 * drop) / g) : flight;
  const vz = ((RIM.z - pos.z) / flight) * Math.min(1, 0.5 + 0.5 * power) - 0.5 * field.z * real;
  const vx = (RIM.x - pos.x - 0.5 * field.x * flight * flight) / flight;

  return new Vector3(vx * h.side + side * 2.2, vy, vz);
}
