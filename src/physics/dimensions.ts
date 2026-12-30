/**
 * The toy's geometry. One unit is half the screen's width, so x = -1 and x = 1 are
 * the edges of the phone. +y is up, +z points out of the screen, and z = 0 is the glass.
 * Shared by the physics and the renderer so what you see is what you hit.
 */
export const ROOM = {
  top: 2.17,
  /** Lowest point of the floor. Set from the screen's shape; everything else stays put. */
  floor: -2.17,
  depth: 2.12,
  /** How much each side wall opens out per unit of depth, so the far end is not cramped. */
  flare: 0.04,
  /** Radius of the soft corners between walls. */
  corner: 0.26,
  /**
   * The floor is flat. A ball on it is drawn gently home, as strongly as a bowl of this
   * radius would, so a level phone brings it back to the middle.
   */
  home: 2.78,
  homeZ: -0.4,
};
/** Distance from the middle to a side wall at depth z. */
export const sideAt = (z: number): number => 1 - ROOM.flare * Math.min(0, z);
export function setAspect(heightOverWidth: number): void {
  ROOM.floor = ROOM.top - 2 * Math.max(1.55, Math.min(2.3, heightOverWidth));
}

export const BALL_R = 0.22;
/** How far in front of the glass plane nothing may go. */
export const FRONT_Z = 0;

/** The ring's middle and radius. Only `setRim` changes them, and `World` moves `x` while the hoop slides. */
export const RIM = { x: 0, y: 0.12, z: -1.48 };
export const USUAL_RIM_R = 0.35;
export let RIM_R = USUAL_RIM_R;
/**
 * The prize in Power Play. Any wider, and its front would be in the way of the ball going up.
 */
export const BIG_RIM_R = 0.4;
export const SMALL_RIM_R = 0.31;
export function setRim(radius: number): void {
  RIM.z = -1.48 + (radius - USUAL_RIM_R) * 0.4; // just clear of the board
  RIM_R = radius;
}
export const RIM_TUBE = 0.045;

/** A fan-shaped backboard: domed top, straight sides, tapered bottom. */
export const BOARD = { x: 0, z: -1.96, halfDepth: 0.045 };
/** Its convex outline seen from the front, anticlockwise, in world x and y. */
export const BOARD_OUTLINE: readonly (readonly [number, number])[] = [
  [-0.24, -0.15], [0.24, -0.15], [0.68, 0.03], [0.72, 0.1],
  ...Array.from({ length: 25 }, (_, i): [number, number] => {
    const a = (i / 24) * Math.PI;
    return [0.72 * Math.cos(a), 0.5 + 0.55 * Math.sin(a)];
  }),
  [-0.72, 0.1], [-0.68, 0.03],
];
/** The bracket joining rim to board. */
export const NECK = {
  center: { x: 0, y: 0.12, z: -1.88 },
  half: { x: 0.09, y: 0.04, z: 0.06 },
};

export const NET_ROWS = 6;
export const NET_COLS = 8;
export const NET_LENGTH = 0.42;

/**
 * The diving board in High Tide. It is fixed to the left wall and rests on a roller at `root`; from
 * there to its `tip` it bends. `z` is half its width, `mid` its middle, `stand` its height over the
 * court, and `home` where along its width the ball is drawn to. Straight under the hoop is x = 0.
 */
export const PLANK = { tip: 0.42, root: -0.72, z: 0.45, mid: -0.86, stand: 0.3, home: -0.6 };
/** Its shape under a ball at `at`: 1 there, 0 at the roller, and straight on from the ball to the tip. */
export function bend(x: number, at: number): number {
  const u = Math.max(0, x - PLANK.root), a = Math.max(0.5, at - PLANK.root);
  return u < a ? (u * u * (3 * a - u)) / (2 * a ** 3) : (3 * u - a) / (2 * a);
}

/**
 * The case, where it is seen from outside. `foot` is how far the table lies below the court now: `deep`
 * in High Tide, where there is water under it, and `shallow` in Shatter.
 */
export const CASE = { foot: 0.54, deep: 0.54, shallow: 0.16 };

/** The hole that the cat cuts into the left wall. The ball is a little too large for it. */
export const HOLE = { y: -0.55, z: -1.5, r: 0.2 };

/** Where the water starts, measured from the court, and where it is when it reaches the board. */
export const WATER = { low: -0.3, high: 0.2, over: 0.36 };

/** Metres in one unit, from a size 7 basketball's 0.12 m radius. */
export const METRES = 0.12 / BALL_R;
/** Real gravity at that scale. */
export const GRAVITY = 9.81 / METRES;
/**
 * Turning the phone flings the ball by its distance from the phone's middle. That distance
 * is the real one, half a screen's width (0.035 m) a unit, so the fling keeps its true
 * share of gravity.
 */
export const TURN_SCALE = 0.035 / METRES;
export const PHYSICS_DT = 1 / 240;

/** Lean of the resting pose. Zero, so tilting either way pulls the ball equally hard. */
export const NEUTRAL_LEAN = 0;

/** How far a lid of ice on the hoop bulges, and the radius of the ball it is cut from. */
export const LID = 0.085;
export const lidCurve = (): number => (RIM_R * RIM_R + LID * LID) / (2 * LID);
