import fs from 'node:fs';
const e=[];const need=(ok,msg)=>{if(!ok)e.push(msg)};const read=f=>fs.readFileSync(f,'utf8');
const home=read('src/routes/index.tsx'),css=read('src/styles.css'),header=read('src/components/public-header.tsx'),work=read('src/routes/sample-work.tsx');
for(const m of ['Build the digital system your business actually needs.','Start with one problem. Build only what solves it.','Work that has already gone into production.','Custom where it matters. Simple where it should be.'])need(home.includes(m),`V88 design marker missing: ${m}`);
for(const cls of ['.v88-site-shell','.v88-hero-grid','.v88-product-grid','.v88-product-card','.v88-glow-button','.v88-reveal','.v88-project-preview'])need(css.includes(cls),`V88 visual system missing: ${cls}`);
for(const project of ['Kathanika Media','SARKSH GROW','Incentify','Surya Survey Solutions'])need(home.includes(project)&&work.includes(project),`V88 production experience missing: ${project}`);
need(home.includes('ProductVisual')&&home.includes('ProjectPreview'),'V88 high-quality local visualisation components missing.');
need(css.includes('min-height:calc(100svh - 78px)')&&css.includes('padding:0 clamp(22px,3vw,64px)'),'V88 full-viewport 16:9 desktop layout is not locked.');
need(!header.includes('>Work<'),'Duplicate Work navigation returned; Experience must be the production-work destination.');
need(!home.includes('Beyond conventional software.')&&!home.includes('metaverse-grade experiences'),'Generic Experience filler returned.');
need(!home.includes('How it works')&&!home.includes('lucide-react')&&!home.includes('images.unsplash.com'),'Removed public content or icon/human-stock dependency returned.');
if(e.length){console.error(e.map(x=>`ERROR: ${x}`).join('\n'));process.exit(1)}
console.log('V88 Main design gate passed: full-viewport homepage, clean product visualisations, real production experience and restrained motion are locked.');
