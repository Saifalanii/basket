import { Group, Mesh, MeshBasicMaterial } from 'three';
import { ROOM } from '../physics/dimensions.ts';
import { aurora, drifting, type Drift } from './air.ts';
import { mirrored, picture, wider } from './pictures.ts';

/** What moves in the air there. */
const AIR: Record<string, { drift: Drift; aurora?: boolean }> = {
  tokyo: { drift: { many: 34, colours: ['#ffc4dc', '#ff8fc0'], size: [0.016, 0.014], pace: 0.055, fall: 1.7, petals: true, strength: 0.95 } },
  london: { drift: { many: 26, colours: ['#d8842c', '#a3441f'], size: [0.018, 0.016], pace: 0.06, fall: 1.9, petals: true, strength: 1 } },
  antarctica: { drift: { many: 90, colours: ['#ffffff', '#cfe9ff'], size: [0.006, 0.010], pace: 0.05, fall: 1.6, strength: 0.85 }, aurora: true },
  paris: { drift: { many: 30, colours: ['#ffd9e6', '#ff9fbe'], size: [0.016, 0.014], pace: 0.05, fall: 1.7, petals: true, strength: 0.95 } },
};

/** Places that are one picture, made in Blender for the eye of the game (tools/indoors.py, tools/street.py): the case stands on their floor, and everything in them throws its shadow there. */
export class IndoorsView {
  readonly group = new Group();
  readonly loaded: Promise<void>;
  private readonly clock = { value: 0 };

  constructor(id: string) {
    const far = new MeshBasicMaterial({ toneMapped: false, depthWrite: false }), vista = new Mesh(wider(5.2, 12.3), far), air = AIR[id];
    vista.position.set(0, 0.828, -6); vista.renderOrder = -10;
    this.group.add(vista);
    if (air?.aurora) this.group.add(aurora(this.clock));
    if (air) this.group.add(drifting(air.drift, this.clock));
    this.loaded = picture(`${id}.jpg`).then((t) => { far.map = mirrored(t); far.needsUpdate = true; });
  }

  update(dt: number, foot: number): void { this.group.position.y = ROOM.floor - foot; this.clock.value += dt; }
}
