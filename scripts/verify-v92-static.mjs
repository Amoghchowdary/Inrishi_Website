import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));
const names=[...pkg.scripts.preflight.matchAll(/npm run ([\w:-]+)/g)].map(m=>m[1]);
const excluded=new Set(['typecheck','audit:all','audit:prod','build','verify:dist','verify:release']);
let count=0;for(const name of names){if(excluded.has(name))continue;const args=pkg.scripts[name].split(/\s+/);if(args.shift()!=='node')throw Error('Unsupported static gate '+name);execFileSync(process.execPath,args,{stdio:'inherit'});count++}console.log(`V112 static preflight: ${count} checks passed. Full dependency-backed acceptance runs in CI.`);
