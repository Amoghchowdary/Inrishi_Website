import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const read=p=>fs.readFileSync(p,'utf8');
const pkg=JSON.parse(read('package.json'));
const main=pkg.name==='inrishi-website-v116-main-production';
const role=main?'main':'partner';
const origin=main?'https://www.inrishi.in':'https://partner.inrishi.in';
const need=(ok,msg)=>{if(!ok)throw Error(msg)};
need(pkg.version==='116.0.0'&&(main||pkg.name==='inrishi-partner-v116-production'),'Invalid package identity');
need(JSON.parse(read('backend-contract.json')).version==='65.0.0','Backend contract changed');
for(const f of ['public/inrishi-config.js','src/lib/runtime-config.ts']){const s=read(f);need(/APP_VERSION\s*:\s*"116\.0\.0"/.test(s)&&new RegExp(`SITE_ID\\s*:\\s*"${role}"`).test(s),`Runtime mismatch: ${f}`)}
const robots=read('public/robots.txt'), sitemap=read('public/sitemap.xml');
const priv=main?['/admin','/customer-login','/customer-portal','/r/']:['/login','/register','/portal'];
for(const agent of ['*','OAI-SearchBot']){const group=robots.split(/\r?\n\s*\r?\n/).find(s=>s.split(/\r?\n/).includes('User-agent: '+agent));need(group&&/^Allow: \/\s*$/m.test(group)&&!/^Disallow: \/\s*$/m.test(group),`Public crawling blocked: ${agent}`);for(const r of priv)need(group.includes('Disallow: '+r),`Private robots boundary missing: ${agent} ${r}`)}
need(robots.includes('Sitemap: '+origin+'/sitemap.xml'),'Wrong sitemap origin');
const routes=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const expected=main?['/','/about-inrishi','/services','/services/ai-business-transformation','/services/crm','/services/employee-management','/services/website-design','/website-development-company-hyderabad','/sample-work','/partner-program','/contact']:['/'];
need(routes.length===expected.length&&new Set(routes).size===routes.length&&expected.every(r=>routes.includes(origin+r)),'Unexpected sitemap route set');
for(const m of sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)){const u=new URL(m[1]);need(u.origin===origin,'Cross-site sitemap image');const b=fs.readFileSync('public'+u.pathname);need(b.length>1000&&b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP','Invalid sitemap WebP: '+u.pathname)}
const four=read('public/404.html');need(four.includes('noindex')&&/404 \/ INRISHI/.test(four)&&!/location\.replace|\/\?\/|~and~/i.test(four),'Invalid terminal 404');
const html=read('index.html');for(const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))JSON.parse(m[1]);
for(const f of ['src/assets/inrishi-public-logo.webp','src/assets/v90-product-website.webp','src/assets/v90-product-crm.webp','src/assets/v90-product-ems.webp','src/assets/v90-product-ai.webp']){const b=fs.readFileSync(f);need(b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP',`Invalid visual asset: ${f}`)}
execFileSync(process.execPath,['scripts/verify-gtm.mjs'],{stdio:'inherit'});
// Check only deployable text, not negative-control verifier strings.
const wrong=main?'GTM-NH8FPTZF':'GTM-WSCMN3T2';
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory())walk(f);else if(/\.(?:tsx?|jsx?|html|css|json)$/.test(f))need(!read(f).includes(wrong),`Wrong container in ${f}`)}}
walk('src');walk('public');
need(read('.github/workflows/deploy-pages.yml').includes('npm run verify:v92-pages'),'Prepared Pages gate not wired into CI');
console.log(`V116 ${role}: source identity, crawl boundaries, sitemap route/image set, JSON-LD, GTM isolation, terminal 404 and visual signatures passed.`);
