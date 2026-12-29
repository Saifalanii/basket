/**
 * The toy's geometry, in units of the chamber's inner radius.
 * +y is up, +z points out of the screen towards the player.
 * Shared by the physics and the renderer so what you see is what you hit.
 */
export const CHAMBER_R = 1;
export const SHELL_R = 1.055;

export const BALL_R = 0.12;

export const RIM = { x: 0, y: 0.02, z: -0.48 };
export const RIM_R = 0.21;
export const RIM_TUBE = 0.013;

export const BOARD = {
  center: { x: 0, y: 0.2, z: -0.7525 },
  half: { x: 0.29, y: 0.195, z: 0.0175 },
};
/** The bracket joining rim to board. */
export const NECK = {
  center: { x: 0, y: 0.014, z: -0.71 },
  half: { x: 0.05, y: 0.014, z: 0.03 },
};

export const NET_ROWS = 7;
export const NET_COLS = 12;
export const NET_LENGTH = 0.25;

export const GRAVITY = 9;
export const PHYSICS_DT = 1 / 240;

/** Forward lean of the ideal playing pose: gravity's angle from straight down. */
export const NEUTRAL_LEAN = 0.08;
