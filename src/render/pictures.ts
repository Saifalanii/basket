import { RepeatWrapping, SRGBColorSpace, Texture } from 'three';
import { FILES } from './files.ts';

/** On their way or here already: the page itself starts with those of the chosen place. */
const got: Record<string, HTMLImageElement> = (globalThis as { early?: Record<string, HTMLImageElement> }).early ?? {};
const ask = (name: string): HTMLImageElement => {
  if (!got[name]) { got[name] = new Image(); got[name].src = `./places/${name}`; }
  return got[name];
};

/** Fetch what a place needs, so that it is there when it is chosen. */
export function fetchPlace(id: string): void { FILES[id]?.forEach(ask); }

/** A picture as a texture, unpacked beforehand so that the game does not stop for it. */
export async function picture(name: string, colour = true): Promise<Texture> {
  const image = ask(name);
  try { await image.decode(); } catch (e) { delete got[name]; throw e; }
  const t = new Texture(image);
  if (colour) t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}
