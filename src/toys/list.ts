export type ToyId = 'globe' | 'bottle';
/** Prizes to play with, won with awards from any mode. */
export const TOYS: { id: ToyId; name: string; needs: string; hint: string }[] = [
  { id: 'globe', name: 'Snow Globe', needs: 'flurry', hint: 'Shake your phone to make it snow. Spin it with a finger.' },
  { id: 'bottle', name: 'Ship in a Bottle', needs: 'voyage', hint: 'Tilt your phone to make waves. Spin it with a finger.' },
];
