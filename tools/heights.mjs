// The ground of a place, as the game makes it, for tools/reef.py and the others: node tools/heights.mjs reef out.json
import { writeFileSync } from 'node:fs';
import { sand } from '../src/render/beach.ts';
import { earth } from '../src/render/forest.ts';
import { TRIPS } from '../src/render/travels.ts';
const [, , id, out] = process.argv, rows = [], height = id === 'forest' ? earth : id === 'beach' ? sand : TRIPS[id].height;
for (let z = -4.8; z <= -1.99; z += 0.02) { const row = []; for (let x = -2.4; x <= 2.401; x += 0.02) row.push(+height(x, z).toFixed(4)); rows.push(row); }
writeFileSync(out, JSON.stringify(rows));
