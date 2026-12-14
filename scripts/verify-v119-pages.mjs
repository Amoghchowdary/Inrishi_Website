import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {execFileSync} from 'node:child_process';
const role="main",read=p=>fs.readFileSync(p,'utf8'),h=read('dist/index.html');
assert(h.includes('data-cinematic-site="'+role+'"'));assert(h.includes('The Art of')&&h.includes('./cinematic/scene.js'));assert(!h.includes('<div id="root"')&&!h.includes('legal-zone')&&!h.includes('noindex,nofollow'));
execFileSync(process.execPath,['scripts/verify-gtm.mjs','dist/index.html'],{stdio:'inherit'});
for(const m of h.matchAll(/(?:src|href)="(\.\/[^"#?]+)"/g))assert(fs.existsSync(path.join('dist',m[1])),m[1]);
for(const p of (role==='main'?['admin','customer-login','customer-portal']:['login','register','portal'])){const s=read('dist/'+p+'/index.html');assert(s.includes('id="root"')&&s.includes('noindex,nofollow'));}
for(const p of ['terms.html','privacy.html','partner-terms.html'])assert(read('dist/'+p).includes('href="./"'));
assert(fs.statSync('dist/cinematic/models/vehicle-91.glb').size>40e6);assert(read('dist/inrishi-config.js').includes('119.0.0'));assert(!read('dist/sitemap.xml').includes('/portal'));assert(fs.existsSync('dist/.nojekyll'));assert(fs.existsSync('dist/404.html'));
console.log('V119 final Pages artifact passed: cinematic root, tracking, legal files, private route shells and relative assets.');

const sitemap=read('dist/sitemap.xml');const origin=role==='main'?'https://www.inrishi.in':'https://partner.inrishi.in';
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);for(const url of urls){assert(url.startsWith(origin+'/'));const u=new URL(url);const f=path.join('dist',u.pathname);const file=fs.statSync(f).isDirectory()?path.join(f,'index.html'):f;const page=read(file);assert(!/<meta[^>]+(?:content=["']noindex|name=["']robots["'][^>]+content=["']noindex)/i.test(page),'Indexed URL must not be noindex: '+url);}
for(const match of sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)){const u=new URL(match[1]);assert.equal(u.origin,origin);assert(fs.existsSync(path.join('dist',u.pathname)),'Sitemap image missing '+u.pathname);}
if(role==='main'){const buyer=read('dist/website-development-company-hyderabad/index.html');assert(buyer.includes('I need to make a website')&&buyer.includes('How much does a business website cost')&&buyer.includes('FAQPage'));assert(!buyer.includes('http-equiv="refresh"'));assert(urls.includes(origin+'/website-development-company-hyderabad'));assert(h.includes('./website-development-company-hyderabad/'));}
const captures=JSON.parse(read('dist/cinematic/assets/portfolio/manifest.json'));for(const [id,x] of Object.entries(captures)){assert(x.file===id+'.png');assert(fs.existsSync('dist/cinematic/assets/portfolio/'+x.file));assert(h.includes('./cinematic/assets/portfolio/'+x.file),'Capture missing from crawlable home HTML');}
assert(fs.existsSync('dist/favicon.png'));assert(h.includes('logo-small.webp')&&h.includes('service-photo'));console.log('V119 final sitemap, service content, branding and portfolio image references passed.');

for(const f of ["robots.txt","llms.txt","seo.txt","sitemap.xml","404.html"])assert(fs.existsSync("dist/"+f));assert(read("dist/llms.txt").includes("Product references and delivery"));assert.equal((h.match(/class="chapter-checkpoint"/g)||[]).length,3);assert.equal((h.match(/class="specialities"/g)||[]).length,5);

assert(fs.existsSync("dist/cinematic/models/vehicle-runtime-v118.pack.gz"));assert(!h.includes('id="vehicle-loader"'));

assert(!/id="(?:sound-preference|audio-unlock)"/.test(h));assert(fs.existsSync("dist/cinematic/runtime-worker.js"));

const footer=h.match(/<footer class="seo-footer"[\s\S]*?<\/footer>/)?.[0];assert(footer);for(const m of footer.matchAll(/href="(\.\/[^"#]+)"/g)){const target=path.join('dist',m[1]);assert(fs.existsSync(target),'Footer link missing: '+m[1]);if(fs.statSync(target).isDirectory())assert(fs.existsSync(path.join(target,'index.html')),'Footer route missing index: '+m[1]);}if(role==='main'){for(const url of urls){const u=new URL(url);const target=path.join('dist',u.pathname);if(u.pathname!=='/'&&fs.statSync(target).isDirectory())assert(read(path.join(target,'index.html')).includes('class="seo-footer"'),'Shared SEO footer missing on '+url);}}console.log('V119 final footer routes and shared public navigation passed.');
