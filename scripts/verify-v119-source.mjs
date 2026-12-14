import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';import {execFileSync} from 'node:child_process';
const read=p=>fs.readFileSync(p,'utf8');const role="main";const model='cinematic/models/vehicle-91.glb';const sha=b=>createHash('sha256').update(b).digest('hex');
assert.equal(JSON.parse(read('package.json')).version,'119.0.0');assert.equal(JSON.parse(read('backend-contract.json')).version,'65.0.0');
assert.equal(sha(fs.readFileSync(model)),"04d29fc1b80662f0091581e8edd59bc231171f00e2d5b81c8bbf1ceb4e6d340b");
const h=read('cinematic/home.html');assert(h.includes('data-cinematic-site="'+role+'"'));assert(h.includes('./privacy.html')&&h.includes('./terms.html'));assert(!h.includes('legal-zone')&&!h.includes('noindex,nofollow')&&!h.includes('Local preview:'));
for(const p of ['terms.html','privacy.html','partner-terms.html']){const s=read('public/'+p);assert(s.includes('href="./"')&&s.includes('canonical'));}
for(const m of h.matchAll(/(?:src|href)="\.\/cinematic\/([^"#]+)"/g))assert(fs.existsSync('cinematic/'+m[1]),m[1]);
for(const f of fs.readdirSync('cinematic').filter(x=>x.endsWith('.js')))execFileSync(process.execPath,['--check','cinematic/'+f]);
assert(read('src/main.tsx').includes('initCinematic()'));assert(read('src/cinematic-bridge.ts').includes(role==='main'?'submitWebsiteInquiry':'data-partner-register'));
const workflow=read('.github/workflows/deploy-pages.yml');assert(workflow.includes('npm run verify:v119-pages'));assert(workflow.includes('run: node scripts/verify-animation-browser.mjs'));assert(workflow.indexOf('run: node scripts/verify-animation-browser.mjs')<workflow.indexOf('actions/upload-pages-artifact'));assert(!/Required cinematic browser acceptance[^]*?continue-on-error: true[^]*?run: node scripts\/verify-animation-browser/.test(workflow));execFileSync(process.execPath,['--check','scripts/verify-animation-browser.mjs']);
for(const [file,digest] of Object.entries(JSON.parse(read('cinematic/vendor-integrity.json'))))assert.equal(sha(fs.readFileSync(file)),digest,file);
console.log('V119 '+role+' source, legal navigation, approved model hash, JS syntax, portal bridge and asset paths passed.');

assert.equal(sha(fs.readFileSync('public/inrishi-public-logo.png')),'00bfc849ad5aaea1e232471ce81e1bae7f2ded03c40de291c2122e6ac9795828','Supplied logo master mismatch');
assert.equal(sha(fs.readFileSync('public/inrishi-logo.png')),'00bfc849ad5aaea1e232471ce81e1bae7f2ded03c40de291c2122e6ac9795828','Public brand aliases must match');
assert(h.includes('logo-small.webp')&&h.includes('srcset=')&&h.includes('service-photo')&&h.includes('Illustrative solution concept'));
assert(!h.includes('id="vehicle-loader"'),'No loader in public markup');assert(h.includes('id="vehicle-layer"'));assert(!read('cinematic/scene.js').includes('createPaintWipe'));assert(read('cinematic/scene.js').includes('paintMode:"original-red"'));assert(read('cinematic/style.css').includes('.journey .road{z-index:0!important'));execFileSync(process.execPath,['scripts/verify-runtime-model.mjs'],{stdio:'inherit'});
assert(workflow.indexOf('Install isolated browser acceptance tooling')<workflow.indexOf('Capture public portfolio screenshots'));
assert(workflow.indexOf('Required portfolio image acceptance')<workflow.indexOf('actions/upload-pages-artifact'));
assert(!read('scripts/prepare-cinematic.mjs').includes('noindex,follow'),'Do not deindex public service URLs');
console.log('V119 original logo, no loading overlay, portfolio ordering and search-preservation source gates passed.');
for(const [f,digest] of Object.entries(JSON.parse(read('cinematic/brand-integrity.json'))))assert.equal(sha(fs.readFileSync(f)),digest,'Brand/image integrity '+f);

for(const id of ["about","website","crm","ems","ai"])assert(h.includes(`id="chapter-${id}"`));assert.equal((h.match(/class="chapter-checkpoint"/g)||[]).length,3);assert.equal((h.match(/class="specialities"/g)||[]).length,5);assert(read("cinematic/style.css").includes(".journey .daylight-zone,.journey .scene-transition,.journey .product-zone{background:transparent!important"));for(const f of ["robots.txt","llms.txt","seo.txt","sitemap.xml","404.html"])assert(fs.existsSync("public/"+f));assert(read("cinematic/engine-audio.js").includes("getFloatTimeDomainData"));
console.log("V119 contrast journey, product specifications, checkpoints and search files passed.");

assert(!/id="(?:sound-preference|audio-unlock)"/.test(h));assert(h.includes("story-title"));assert(read("cinematic/scene.js").includes("car-near"));assert(read("cinematic/style.css").includes("opacity:0!important;pointer-events:none!important"));console.log("V119 hidden roadside cards, clickable headlines and sound control removal passed.");
assert(h.includes("vehicle-runtime-v118.pack.gz"));assert(fs.existsSync("cinematic/runtime-worker.js"));

const footer=h.match(/<footer class="seo-footer"[\s\S]*?<\/footer>/)?.[0];assert(footer,'SEO footer missing');assert(footer.includes('Hyderabad, Telangana, India'));assert(footer.includes('aria-label="Explore INRISHI"'));assert.equal((footer.match(/class="seo-footer-group"/g)||[]).length,5);for(const route of ['website-development-company-hyderabad/','services/website-design/','services/crm/','services/employee-management/','services/ai-business-transformation/','about-inrishi/','sample-work/','contact/','partner-program/'])assert(footer.includes(route),route);assert(footer.includes('./sitemap.xml'));for(const m of footer.matchAll(/href="#([^"]+)"/g))assert(h.includes('id="'+m[1]+'"'),'Footer fragment missing '+m[1]);assert(!read('cinematic/style.css').includes('#ff9b9c'),'Pink hero gradient must be removed');console.log('V119 crimson theme and semantic SEO footer passed.');
