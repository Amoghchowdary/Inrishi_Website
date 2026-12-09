import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';import {execFileSync} from 'node:child_process';
const read=p=>fs.readFileSync(p,'utf8');const role="main";const model='cinematic/models/vehicle-91.glb';const sha=b=>createHash('sha256').update(b).digest('hex');
assert.equal(JSON.parse(read('package.json')).version,'113.0.0');assert.equal(JSON.parse(read('backend-contract.json')).version,'65.0.0');
assert.equal(sha(fs.readFileSync(model)),"04d29fc1b80662f0091581e8edd59bc231171f00e2d5b81c8bbf1ceb4e6d340b");
const h=read('cinematic/home.html');assert(h.includes('data-cinematic-site="'+role+'"'));assert(h.includes('./privacy.html')&&h.includes('./terms.html'));assert(!h.includes('legal-zone')&&!h.includes('noindex,nofollow')&&!h.includes('Local preview:'));
for(const p of ['terms.html','privacy.html','partner-terms.html']){const s=read('public/'+p);assert(s.includes('href="./"')&&s.includes('canonical'));}
for(const m of h.matchAll(/(?:src|href)="\.\/cinematic\/([^"#]+)"/g))assert(fs.existsSync('cinematic/'+m[1]),m[1]);
for(const f of fs.readdirSync('cinematic').filter(x=>x.endsWith('.js')))execFileSync(process.execPath,['--check','cinematic/'+f]);
assert(read('src/main.tsx').includes('initCinematic()'));assert(read('src/cinematic-bridge.ts').includes(role==='main'?'submitWebsiteInquiry':'data-partner-register'));
const workflow=read('.github/workflows/deploy-pages.yml');assert(workflow.includes('npm run verify:v113-pages'));assert(workflow.includes('run: node scripts/verify-animation-browser.mjs'));assert(workflow.indexOf('run: node scripts/verify-animation-browser.mjs')<workflow.indexOf('actions/upload-pages-artifact'));assert(!/Required cinematic browser acceptance[^]*?continue-on-error: true[^]*?run: node scripts\/verify-animation-browser/.test(workflow));execFileSync(process.execPath,['--check','scripts/verify-animation-browser.mjs']);
for(const [file,digest] of Object.entries(JSON.parse(read('cinematic/vendor-integrity.json'))))assert.equal(sha(fs.readFileSync(file)),digest,file);
console.log('V113 '+role+' source, legal navigation, approved model hash, JS syntax, portal bridge and asset paths passed.');
