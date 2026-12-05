import fs from 'node:fs';
const e=[];const need=(ok,msg)=>{if(!ok)e.push(msg)};const read=f=>fs.readFileSync(f,'utf8');
const home=read('src/routes/index.tsx'),css=read('src/styles.css'),header=read('src/components/public-header.tsx'),work=read('src/routes/sample-work.tsx'),visuals=read('src/components/visual-previews.tsx');
for(const m of ['The Art of Storytelling.','Four useful layers. One business story.','Experience is what we have already built.','Tell us what the business needs to become.'])need(home.includes(m),`V89 design marker missing: ${m}`);
for(const cls of ['.v89-hero','.v89-product-grid','.v89-product-card','.v89-story-band','.v89-live-project-preview','.v88-glow-button','.v88-reveal'])need(css.includes(cls),`V89 visual system missing: ${cls}`);
for(const project of ['Kathanika Media','SARKSH GROW','Incentify','Surya Survey Solutions'])need(home.includes(project)&&work.includes(project),`V89 production experience missing: ${project}`);
need(home.includes('v89-story-hero.webp')&&home.includes('v87-product-website.webp')&&home.includes('LiveProjectPreview'),'V89 high-quality image/live visualisation system missing.');
need(visuals.includes('<iframe')&&visuals.includes('loading="lazy"'),'V89 live project visual preview missing.');
need(css.includes('min-height:calc(100svh - 78px)')&&css.includes('.v89-hero-image{width:100%;height:100%;object-fit:cover'),'V89 full-viewport 16:9 desktop layout is not locked.');
need(!header.includes('>Work<'),'Duplicate Work navigation returned; Experience must be the production-work destination.');
need(!home.includes('Beyond conventional software.')&&!home.includes('metaverse-grade experiences'),'Generic Experience filler returned.');
need(!home.includes('BUSINESS SOFTWARE · AUTOMATION · AI'),'Old homepage kicker returned.');
need(!home.includes('How it works')&&!home.includes('lucide-react')&&!home.includes('images.unsplash.com'),'Removed public content or icon/human-stock dependency returned.');
if(e.length){console.error(e.map(x=>`ERROR: ${x}`).join('\n'));process.exit(1)}
console.log('V89 Main design gate passed: minimal storytelling hero, full-viewport image, image-led products, live production experience and restrained motion are locked.');
