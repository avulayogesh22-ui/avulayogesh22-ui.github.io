import {build} from 'esbuild';
import {cpSync,copyFileSync} from 'node:fs';
cpSync('public','dist',{recursive:true,filter:path=>!path.endsWith('-logic.png')});
copyFileSync('style.css','dist/style.css');
const common={bundle:true,jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'}};
await build({...common,entryPoints:['client.tsx'],outfile:'dist/site.js',minify:true});
await build({...common,entryPoints:['render.tsx'],outfile:'render.cjs',platform:'node',packages:'external'});
await import('./render.cjs');

if (process.env.GITHUB_ACTIONS === 'true') await import('./check-layout.mjs');
