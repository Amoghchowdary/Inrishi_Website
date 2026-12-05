import fs from "node:fs";
const errors=[];const need=(ok,msg)=>{if(!ok)errors.push(msg)};const read=p=>fs.readFileSync(p,"utf8");
const home=read("src/routes/index.tsx"),css=read("src/styles.css"),root=read("src/routes/__root.tsx"),work=read("src/routes/sample-work.tsx");
need(home.includes("Build the digital system your business actually needs."),"V88 business-first hero headline is missing.");
need(home.includes("ProductVisual")&&home.includes("ProjectPreview"),"V88 visualisation components are incomplete.");
need(home.includes("v88-product-grid")&&home.includes("v88-process")&&home.includes("v88-project-grid"),"V88 public storytelling sections are incomplete.");
need(!home.includes("lucide-react")&&!home.includes("images.unsplash.com"),"V88 public homepage must not use icon-led or human stock photography.");
need(!root.includes("CosmicEnvironment")&&!fs.existsSync("src/components/cosmic-environment.tsx"),"Galaxy/cosmic runtime must remain removed.");
need(css.includes("--v88-bg")&&css.includes(".v88-system-visual")&&css.includes(".v88-glow-button"),"V88 navy/glow visual system is missing.");
need(css.includes(".v88-reveal")&&css.includes("prefers-reduced-motion"),"V88 motion/reduced-motion system is missing.");
for(const p of ["Business Websites","CRM","Employee Management","AI Automation"])need(home.includes(p),`V88 product story missing: ${p}`);
for(const p of ["Kathanika Media","SARKSH GROW","Incentify","Surya Survey Solutions"])need(home.includes(p)&&work.includes(p),`V88 production experience missing: ${p}`);
need(!home.includes("ERP"),"ERP is exposed as a Main V88 public offering.");
if(errors.length){console.error(errors.map(e=>`ERROR: ${e}`).join("\n"));process.exit(1)}
console.log("V88 MAIN storytelling gate passed: business-first copy, full-screen visualisation, real production experience and current products are locked.");
