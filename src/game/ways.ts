import { JOURNEY } from './journey.ts';
import { ACHIEVEMENTS, type Terms } from './progress.ts';
import type { ModeId } from './rules.ts';

/** Where a locked thing is won: in one challenge, in any of them, at a place, or in a mode. With no mode, any will do. */
export type Way = { challenge: string } | { challenges: true } | { place: string } | { mode: ModeId | null };

/** Awards that are only won in one mode, or best there. */
const MODE_OF: Record<string, ModeId> = {
  quarter: 'classic', half: 'classic', silk: 'classic', buzzer: 'classic', ten: 'precision', sharp: 'precision',
  power3: 'power', power5: 'power', power8: 'power', neon: 'power', overtime: 'power', thunder: 'power', popper: 'power', nine: 'power', scratched: 'power', sweet: 'power', eyes: 'power',
  dry: 'glass', hands: 'glass', fragile: 'smash', target: 'endless',
};

export function wayTo(it: Terms): Way {
  if (it.win) return { challenge: it.win };
  const id = it.needs;
  if (id === 'setpieces' || id === 'slam') return { challenges: true };
  if (id === 'stars') return { place: 'moon' };
  // The third star of a place is won there, and so are the two that open the next.
  const own = JOURNEY.find((s) => s.last === id);
  if (own) return { place: own.place };
  if (id === 'topworld') return { place: 'summit' };
  const from = JOURNEY.find((s) => ACHIEVEMENTS.find((a) => a.id === id)?.how === `Earn 2 stars ${s.where}`);
  if (from) return { place: from.place };
  return { mode: (id && MODE_OF[id]) || null };
}
