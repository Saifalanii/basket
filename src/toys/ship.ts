import { BufferAttribute, DoubleSide, Group, MeshStandardMaterial, type BufferGeometry } from 'three';
import { painted, part, photo, shapes } from './parts.ts';

/** Length on the water. The bow points along +x, and y = 0 is the waterline. */
export const SHIP_LONG = 0.86;

/** The shade of each corner is kept in the length of its normal (tools/ship.py). */
function shaded(g: BufferGeometry): BufferGeometry {
  const n = g.attributes.normal as BufferAttribute, c = new Float32Array(n.count * 3);
  for (let i = 0; i < n.count; i++) c.fill(Math.min(1, Math.hypot(n.getX(i), n.getY(i), n.getZ(i))), i * 3, i * 3 + 3);
  g.setAttribute('color', new BufferAttribute(c, 3));
  g.normalizeNormals();
  return g;
}

/** An old three-master under full sail, with a basketball on the biggest one. Fills `into` when it has come. */
export async function ship(into: Group): Promise<void> {
  const [planks, cloth, [hull, sails], rig] = await Promise.all([photo('ship'), photo('ship-sails'), shapes('ship', 2), painted('ship-rig')]);
  into.add(
    part(shaded(hull.geometry), new MeshStandardMaterial({ map: planks, vertexColors: true, roughness: 0.8 })),
    part(shaded(sails.geometry), new MeshStandardMaterial({ map: cloth, vertexColors: true, roughness: 1, side: DoubleSide, emissive: '#ffd9a0', emissiveMap: cloth, emissiveIntensity: 0.16 })), // some light comes through
    part(rig, new MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: DoubleSide })),
  );
}
