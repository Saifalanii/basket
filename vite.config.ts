import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import { FILES } from './src/render/files.ts';

/** Writes sw.js with the exact list of built files, so the whole game works offline. */
function offline(): Plugin {
  return {
    name: 'offline',
    apply: 'build',
    generateBundle(_, bundle) {
      const pub = readdirSync('public', { recursive: true, withFileTypes: true })
        .filter((f) => f.isFile())
        .map((f) => `${f.parentPath}/${f.name}`.replace(/^public\//, ''));
      const built = Object.keys(bundle).filter((f) => !f.endsWith('.map') && f !== 'index.html');
      const hash = createHash('sha256').update(readFileSync('src/sw.js'));
      for (const f of pub) hash.update(f).update(readFileSync(`public/${f}`));
      for (const f of Object.values(bundle)) hash.update(f.fileName).update(f.type === 'chunk' ? f.code : f.source);
      const source = readFileSync('src/sw.js', 'utf8')
        .replace('__VERSION__', hash.digest('hex').slice(0, 12))
        .replace('[/* files */]', JSON.stringify(['./', ...new Set([...built, ...pub])]));
      this.emitFile({ type: 'asset', fileName: 'sw.js', source });
    },
  };
}

/** Lets the page fetch the pictures of the chosen environment at once, rather than after the game has loaded and set itself up. */
function early(): Plugin {
  return {
    name: 'early',
    transformIndexHtml: () => [{ tag: 'script', injectTo: 'head', children:
      `window.early={};try{(${JSON.stringify(FILES)}[JSON.parse(localStorage.getItem('pocket-hoops:v1')).place]||[]).forEach(function(f){(early[f]=new Image).src='./places/'+f})}catch(e){}` }],
  };
}

/** Counted up by `npm run pages`, so every published build has its own: 1.4.0 is shown as 1.4. */
const version = (JSON.parse(readFileSync('package.json', 'utf8')) as { version: string }).version.replace(/\.0$/, '');

export default defineConfig({
  define: { __APP_VERSION__: JSON.stringify(version) },
  base: './',
  plugins: [offline(), early()],
  build: { target: 'es2022', chunkSizeWarningLimit: 900 },
});
