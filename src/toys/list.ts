export type ToyId = 'globe' | 'bottle' | 'juice' | 'jungle' | 'hourglass' | 'eight' | 'marbles' | 'lava' | 'earth' | 'balloon' | 'cradle' | 'toxic' | 'fuji' | 'eye' | 'lamp' | 'penguin' | 'tower' | 'pumpkin' | 'puffer' | 'frog' | 'crown' | 'drift' | 'chain' | 'trophy';
/** Prizes to play with, won with awards from any mode. */
export const TOYS: { id: ToyId; name: string; needs: string; hint: string; /** The place it is won in, which has to be open first. */ place?: string }[] = [
  { id: 'juice', name: 'Juice Bottle', needs: 'thirst', hint: 'It fills up as you get closer to your next rank.' },
  { id: 'globe', name: 'Snow Globe', needs: 'flurry', hint: 'Shake your phone to make it snow. Spin it with a finger.' },
  { id: 'bottle', name: 'Ship in a Bottle', needs: 'voyage', place: 'beach', hint: 'Tilt your phone to make waves. Spin it with a finger.' },
  { id: 'marbles', name: 'Marble Bottle', needs: 'lost', hint: 'Tilt your phone to roll them, or turn the bottle with a finger.' },
  { id: 'hourglass', name: 'Hourglass', needs: 'time', hint: 'The sand runs for one minute. Turn it over to start again.' },
  { id: 'lava', name: 'Lava Lamp', needs: 'heat', place: 'roof', hint: 'Watch the wax rise and sink. Shake it to break it up.' },
  { id: 'eight', name: 'Mystery 8 Ball', needs: 'lucky', hint: 'Ask it a question, then shake your phone for the answer.' },
  { id: 'jungle', name: 'Jungle Globe', needs: 'expedition', place: 'forest', hint: 'Shake your phone to make the leaves fly. Spin it with a finger.' },
  { id: 'earth', name: 'The Earth', needs: 'homesick', place: 'moon', hint: 'Shake your phone to blow the clouds away. Spin it with a finger.' },
  { id: 'toxic', name: 'Toxic Canister', needs: 'fallout', place: 'ruins', hint: 'Shake your phone to wake it up. Left alone, it goes dark again.' },
  { id: 'fuji', name: 'Mount Fuji', needs: 'rumble', place: 'tokyo', hint: 'Shake your phone to wake the volcano. Spin it with a finger.' },
  { id: 'eye', name: 'London Eye', needs: 'fullcircle', place: 'london', hint: 'Turn the wheel with a finger. Shake your phone for fireworks.' },
  { id: 'lamp', name: 'Magic Lamp', needs: 'wishes', place: 'sahara', hint: 'Rub the lamp with a finger until the smoke comes out.' },
  { id: 'penguin', name: 'Frozen Penguin', needs: 'breaker', place: 'antarctica', hint: 'Shake your phone to break the ice. Spin it with a finger.' },
  { id: 'tower', name: 'Eiffel Tower', needs: 'encore', place: 'paris', hint: 'Shake your phone to light it up. Spin it with a finger.' },
  { id: 'pumpkin', name: 'Pumpkin', needs: 'spooked', place: 'graveyard', hint: 'Shake your phone and see what comes out. Spin it with a finger.' },
  { id: 'puffer', name: 'Pufferfish', needs: 'deepend', place: 'reef', hint: 'Shake your phone to make it puff up. Spin it with a finger.' },
  { id: 'frog', name: 'Tin Frog', needs: 'raincheck', place: 'window', hint: 'Shake your phone to wind it up, then hold still and watch it hop.' },
  { id: 'crown', name: 'Royal Crown', needs: 'coronation', place: 'palace', hint: 'Shake your phone to make the jewels sparkle. Spin it with a finger.' },
  { id: 'drift', name: 'Drift Car', needs: 'sideways', place: 'playroom', hint: 'Tilt your phone left or right to drive. Tilt more to drift. Shake it to spin.' },
  { id: 'chain', name: 'Ball and Chain', needs: 'jailbreak', place: 'cell', hint: 'Shake your phone to rattle the chain. Tilt to swing it, or pull the ball.' },
  { id: 'trophy', name: 'Champion Cup', needs: 'champion', place: 'summit', hint: 'Shake your phone and confetti flies out. Spin it with a finger.' },
  { id: 'balloon', name: 'Balloon', needs: 'popper', hint: 'Pull the thread, tilt your phone to make it drift, or tap the balloon to pop it.' },
  { id: 'cradle', name: 'Swinging Balls', needs: 'click', hint: 'Pull one ball aside, or two, and let go. Tilting your phone moves them too.' },
];

export interface Flavour { name: string; light: string; deep: string }
/** What is in the juice bottle: another one with every rank. */
export const FLAVOURS: Flavour[] = [
  { name: 'Orange', light: '#ff9a1a', deep: '#ee5200' },
  { name: 'Strawberry', light: '#ff5678', deep: '#c50d34' },
  { name: 'Lime', light: '#b4ec2f', deep: '#4c9a10' },
  { name: 'Blueberry', light: '#5f86ff', deep: '#2430b4' },
  { name: 'Pineapple', light: '#ffe23a', deep: '#e0a400' },
  { name: 'Watermelon', light: '#ff7a6b', deep: '#dd2440' },
  { name: 'Kiwi', light: '#7fd64a', deep: '#2f7a1c' },
  { name: 'Peach', light: '#ffb98a', deep: '#f0703c' },
  { name: 'Grape', light: '#c07bff', deep: '#6a1fb8' },
];
export const flavourAt = (rank: number): Flavour => FLAVOURS[(rank - 1) % FLAVOURS.length];
