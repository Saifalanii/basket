import { Group, Mesh, MeshBasicMaterial } from 'three';
import { ROOM } from '../physics/dimensions.ts';
import { mirrored, picture, wider } from './pictures.ts';

/** The case stands on the floor of a room. All of the room is one picture, made in Blender for the eye of the game (tools/indoors.py), so that everything in it stands on its floor and throws its shadow there. */
export class IndoorsView {
  readonly group = new Group();
  readonly loaded: Promise<void>;

  constructor(id: string) {
    const far = new MeshBasicMaterial({ toneMapped: false, depthWrite: false }), vista = new Mesh(wider(5.2, 12.3), far);
    vista.position.set(0, 0.828, -6); vista.renderOrder = -10;
    this.group.add(vista);
    this.loaded = picture(`${id}.jpg`).then((t) => { far.map = mirrored(t); far.needsUpdate = true; });
  }

  update(_dt: number, foot: number): void { this.group.position.y = ROOM.floor - foot; }
}
