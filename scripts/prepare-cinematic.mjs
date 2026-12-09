import fs from 'node:fs';import path from 'node:path';
const role="main",dist=path.resolve('dist');
const read=p=>fs.readFileSync(p,'utf8');const origin=role==='main'?'https://www.inrishi.in':'https://partner.inrishi.in';
const previous=read('dist/index.html');const template=read('cinematic/home.html');
const head=previous.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1];if(!head)throw Error('Prepared production head missing');
const moduleTags=[...previous.matchAll(/<script\b[^>]*type=["']module["'][^>]*>[\s\S]*?<\/script>/gi)].map(m=>m[0]);if(!moduleTags.length)throw Error('Compiled portal bridge missing');
let metadata=head.replace(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi,'').replace(/<script\b[^>]*type=["']module["'][^>]*>[\s\S]*?<\/script>/gi,'');
const fallback=previous.match(/<noscript>\s*<iframe[^>]*googletagmanager[\s\S]*?<\/noscript>/i)?.[0];if(!fallback)throw Error('GTM fallback missing');
let home=template.replace(/<head>/i,'<head>'+metadata).replace(/<body([^>]*)>/i,'<body$1>'+fallback).replace('</body>',moduleTags.join('\n')+'</body>');
// Public journey is static and crawlable. Legacy routes retain working entry URLs, not another public design.
fs.cpSync('cinematic',path.join(dist,'cinematic'),{recursive:true,filter:p=>!/(?:home\.html|capture-portfolio\.mjs|portfolio\.json|AUDIO_EDITS\.json|MODEL_CHANGES\.json)$/.test(p)});
fs.writeFileSync(path.join(dist,'index.html'),home);
const aliases=role==='main'?{'about-inrishi':'chapter-about','services':'products','services/ai-business-transformation':'chapter-ai','services/crm':'chapter-crm','services/employee-management':'chapter-ems','services/website-design':'chapter-website','website-development-company-hyderabad':'chapter-local','sample-work':'chapter-work','partner-program':'chapter-contact','contact':'chapter-contact'}:{};
for(const [route,anchor] of Object.entries(aliases)){const dir=path.join(dist,route),prefix='../'.repeat(route.split('/').length);fs.mkdirSync(dir,{recursive:true});const target=prefix+'#'+anchor;fs.writeFileSync(path.join(dir,'index.html'),`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><link rel="canonical" href="${origin}/"><meta http-equiv="refresh" content="0;url=${target}"><title>INRISHI | Continue to the journey</title></head><body><main><h1>INRISHI</h1><a href="${target}">Continue to the journey</a></main></body></html>`);}
// The canonical sitemap now describes only the single public journey and standalone legal documents.
const routes=['/','/terms.html','/privacy.html',...(role==='partner'?['/partner-terms.html']:[])];
fs.writeFileSync(path.join(dist,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+routes.map(p=>'  <url><loc>'+origin+p+'</loc></url>').join('\n')+'\n</urlset>\n');
fs.writeFileSync(path.join(dist,'llms.txt'),`# INRISHI${role==='partner'?' Partner Network':''}\n\n${origin}/ — public overview, ${role==='main'?'website development in Hyderabad, CRM, employee management, AI automation, previous work and enquiries':'partner opportunities, services and registration access'}.\n${origin}/terms.html — Terms of Use.\n${origin}/privacy.html — Privacy Policy.\n`);
console.log('V112 cinematic public root installed; protected app routes retained.');
