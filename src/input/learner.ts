export interface Habit {
  /** Usual flick speed in m/s, or null before the first shot. */
  flickSpeed: number | null;
  /** Usual sideways slant of the stroke: wrists swing in an arc. */
  flickSlant: number;
  /** Shots learned from so far. */
  flickShots: number;
}

/**
 * Learns how this player flicks, so nobody has to calibrate. The usual flick becomes a
 * perfect-power, straight shot. It settles within a few shots, then follows slowly.
 */
export function learnFlick(h: Habit, speed: number, slant: number, start: number): void {
  const rate = Math.max(0.03, 1 / (h.flickShots + 3));
  const usual = h.flickSpeed ?? start;
  const ratio = Math.max(0.5, Math.min(2, speed / usual));
  h.flickSpeed = Math.max(0.4, Math.min(2.4, usual * Math.pow(ratio, rate)));
  h.flickSlant = Math.max(-0.45, Math.min(0.45, h.flickSlant + (Math.max(-0.8, Math.min(0.8, slant)) - h.flickSlant) * rate));
  h.flickShots++;
}
