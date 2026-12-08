import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const read=p=>fs.readFileSync(p,'utf8');
const main=JSON.parse(read('package.json')).name.includes('-main-');
const origin=main?'https://www.inrishi.in':'https://partner.inrishi.in';
const need=(ok,msg)=>{if(!ok)throw Error(msg)};
const dist=path.resolve('dist');
const sitemap=read('dist/sitemap.xml');
const expected=main?['/','/about-inrishi','/services','/services/ai-business-transformation','/services/crm','/services/employee-management','/services/website-design','/website-development-company-hyderabad','/sample-work','/partner-program','/contact']:['/'];
const routes=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
need(routes.length===expected.length&&expected.every(r=>routes.includes(origin+r)),'Prepared sitemap route mismatch');
const privateRoutes=main?['/admin','/customer-login','/customer-portal']:['/login','/register','/portal'];
for(const r of [...expected,...privateRoutes]){
 const f=path.join(dist,r,'index.html');const h=read(f);const priv=privateRoutes.includes(r);
 need(!/%BASE_URL%/.test(h),`Unexpanded base placeholder: ${r}`);
 const canon=[...h.matchAll(/<link\s+rel=["']canonical["'][^>]*href=["']([^"']+)["']/gi)].map(m=>m[1]);
 need(canon.length===1&&canon[0].replace(/\/$/,'')===(origin+r).replace(/\/$/,''),`Canonical mismatch ${r}`);
 need(priv?/<meta name="robots" content="noindex/.test(h):!/<meta name="robots" content="noindex/.test(h),`Robots metadata mismatch ${r}`);
 if(!priv)need(h.includes('id="seo-prerender"'),`Missing crawlable body ${r}`);
 for(const m of h.matchAll(/(?:src|href)=["']((?:\.\/|\.\.\/)[^"'#?]+)["']/g)){const full=path.resolve(path.dirname(f),m[1]);need(full.startsWith(dist+path.sep)&&fs.existsSync(full),`Broken relative asset at ${r}: ${m[1]}`)}
 const runtime=[...h.matchAll(/<script[^>]+src=["']([^"']*inrishi-config\.js)["']/gi)];
 need(runtime.length===1&&path.resolve(path.dirname(f),runtime[0][1])===path.join(dist,'inrishi-config.js'),`Runtime config path wrong ${r}`);
 need(/<script[^>]+type="module"[^>]+src="[^" ]+\.js"/.test(h)||/<script[^>]+src="[^" ]+\.js"[^>]+type="module"/.test(h),`Missing app entry ${r}`);
 execFileSync(process.execPath,['scripts/verify-gtm.mjs',f],{stdio:'pipe'});
 for(const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))JSON.parse(m[1]);
}
for(const m of sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)){const u=new URL(m[1]);need(u.origin===origin&&fs.existsSync(path.join(dist,u.pathname)),`Missing sitemap image: ${u.href}`)}
const four=read('dist/404.html');need(four.includes('noindex')&&!/location\.replace|\/\?\/|~and~/.test(four),'Invalid prepared custom 404');
need(read('dist/robots.txt').includes('Sitemap: '+origin+'/sitemap.xml'),'Prepared robots mismatch');
need(fs.existsSync('dist/.nojekyll'),'Missing .nojekyll');
console.log(`V111 ${main?'Main':'Partner'} prepared Pages gate passed: ${expected.length} public + ${privateRoutes.length} private routes, canonical, tags, images, relative runtime assets, robots and terminal 404.`);
