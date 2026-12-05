import fs from "node:fs";
const errors=[];const need=(ok,msg)=>{if(!ok)errors.push(msg)};const read=p=>fs.readFileSync(p,"utf8");
const home=read("src/routes/index.tsx"),css=read("src/styles.css"),root=read("src/routes/__root.tsx");
need(home.includes("Build. Automate.")&&home.includes("Transform."),"V87 minimal hero headline is missing.");
for(const asset of ["v87-hero.webp","v87-experience.webp","v87-product-website.webp","v87-product-crm.webp","v87-product-ems.webp","v87-product-ai.webp","v87-background-pattern.webp"])need(fs.existsSync(`src/assets/${asset}`),`Missing V87 visual asset: ${asset}`);
need(home.includes("v87-product-grid")&&home.includes("v87-transform")&&home.includes("v87-experience-grid"),"V87 image-led sections are incomplete.");
need(!home.includes("lucide-react")&&!home.includes("images.unsplash.com"),"V87 public homepage must be image-led with no icon library or human stock photography.");
need(!root.includes("CosmicEnvironment")&&!fs.existsSync("src/components/cosmic-environment.tsx"),"Galaxy/cosmic runtime must be removed from V87.");
need(css.includes("--v87-navy")&&css.includes("v87-background-pattern.webp")&&css.includes(".v87-glow-button"),"V87 navy pattern/glow visual system is missing.");
need(css.includes(".v87-reveal")&&css.includes("prefers-reduced-motion"),"V87 motion/reduced-motion system is missing.");
need(home.includes("Business Websites")&&home.includes("CRM")&&home.includes("Employee Management")&&home.includes("AI Automation"),"V87 product story is incomplete.");
need(!home.includes("ERP"),"ERP is exposed on the V87 homepage.");
if(errors.length){console.error(errors.map(e=>`ERROR: ${e}`).join("\n"));process.exit(1)}
console.log("V87 MAIN storytelling gate passed: minimal navy, no-human image-led design, restrained motion and current products are locked.");
