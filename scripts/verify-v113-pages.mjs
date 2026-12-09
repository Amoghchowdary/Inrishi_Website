import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {execFileSync} from 'node:child_process';
const role="main",read=p=>fs.readFileSync(p,'utf8'),h=read('dist/index.html');
assert(h.includes('data-cinematic-site="'+role+'"'));assert(h.includes('The Art of')&&h.includes('./cinematic/scene.js'));assert(!h.includes('<div id="root"')&&!h.includes('legal-zone')&&!h.includes('noindex,nofollow'));
execFileSync(process.execPath,['scripts/verify-gtm.mjs','dist/index.html'],{stdio:'inherit'});
for(const m of h.matchAll(/(?:src|href)="(\.\/[^"#?]+)"/g))assert(fs.existsSync(path.join('dist',m[1])),m[1]);
for(const p of (role==='main'?['admin','customer-login','customer-portal']:['login','register','portal'])){const s=read('dist/'+p+'/index.html');assert(s.includes('id="root"')&&s.includes('noindex,nofollow'));}
for(const p of ['terms.html','privacy.html','partner-terms.html'])assert(read('dist/'+p).includes('href="./"'));
assert(fs.statSync('dist/cinematic/models/vehicle-91.glb').size>40e6);assert(read('dist/inrishi-config.js').includes('113.0.0'));assert(!read('dist/sitemap.xml').includes('/portal'));assert(fs.existsSync('dist/.nojekyll'));assert(fs.existsSync('dist/404.html'));
console.log('V113 final Pages artifact passed: cinematic root, tracking, legal files, private route shells and relative assets.');
