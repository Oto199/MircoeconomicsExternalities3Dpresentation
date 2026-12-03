// Bundles src/app.js (Three.js + OrbitControls + GSAP) and inlines it into src/page.html,
// producing one self-contained index.html that runs offline and from file://.
import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';

const out = await build({
  entryPoints: ['src/app.js'], bundle: true, minify: true, format: 'iife',
  target: 'es2020', write: false, legalComments: 'none',
});
const js = out.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const html = readFileSync('src/page.html', 'utf8').replace('<script>/*__APP__*/</script>', () => `<script>${js}</script>`);
writeFileSync('index.html', html);
console.log(`index.html written (${(html.length / 1024).toFixed(0)} KB)`);
