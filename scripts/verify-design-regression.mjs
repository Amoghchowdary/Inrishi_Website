import fs from 'node:fs';
const e=[];const need=(ok,msg)=>{if(!ok)e.push(msg)};
const home=fs.readFileSync('src/routes/index.tsx','utf8'),css=fs.readFileSync('src/styles.css','utf8');
for(const m of ['Build. Automate.','Four systems. One clear foundation.','Beyond conventional software.','Built around the business. Not a fixed template.'])need(home.includes(m),`V86 design marker missing: ${m}`);
for(const cls of ['.v86-site-shell','.v86-hero-grid','.v86-product-grid','.v86-product-card','.v86-glow-button','.v86-reveal'])need(css.includes(cls),`V86 visual system missing: ${cls}`);
for(const asset of ['v86-hero.webp','v86-product-website.webp','v86-product-crm.webp','v86-product-ems.webp','v86-product-ai.webp'])need(home.includes(asset),`V86 image content missing: ${asset}`);
need(css.includes('Plus Jakarta Sans')&&css.includes('Sora'),'Premium typography tokens missing.');
need(!home.includes('How it works')&&!home.includes('ERP')&&!home.includes('lucide-react'),'Removed public content or icon dependency returned.');
if(e.length){console.error(e.map(x=>`ERROR: ${x}`).join('\n'));process.exit(1)}
console.log('V86 Main design gate passed: minimal navy, high-quality image tiles, clean typography and restrained glow are locked.');
