import fs from "node:fs";
const errors=[];const need=(ok,msg)=>{if(!ok)errors.push(msg)};const read=p=>fs.readFileSync(p,"utf8");
const home=read("src/routes/index.tsx"),css=read("src/styles.css"),root=read("src/routes/__root.tsx");
need(home.includes("Build. Automate.")&&home.includes("Transform."),"V86 minimal hero headline is missing.");
for(const asset of ["v86-hero.webp","v86-experience.webp","v86-product-website.webp","v86-product-crm.webp","v86-product-ems.webp","v86-product-ai.webp","v86-background-pattern.webp"])need(fs.existsSync(`src/assets/${asset}`),`Missing V86 visual asset: ${asset}`);
need(home.includes("v86-product-grid")&&home.includes("v86-transform")&&home.includes("v86-experience-grid"),"V86 image-led sections are incomplete.");
need(!home.includes("lucide-react")&&!home.includes("images.unsplash.com"),"V86 public homepage must be image-led with no icon library or human stock photography.");
need(!root.includes("CosmicEnvironment")&&!fs.existsSync("src/components/cosmic-environment.tsx"),"Galaxy/cosmic runtime must be removed from V86.");
need(css.includes("--v86-navy")&&css.includes("v86-background-pattern.webp")&&css.includes(".v86-glow-button"),"V86 navy pattern/glow visual system is missing.");
need(css.includes(".v86-reveal")&&css.includes("prefers-reduced-motion"),"V86 motion/reduced-motion system is missing.");
need(home.includes("Business Websites")&&home.includes("CRM")&&home.includes("Employee Management")&&home.includes("AI Automation"),"V86 product story is incomplete.");
need(!home.includes("ERP"),"ERP is exposed on the V86 homepage.");
if(errors.length){console.error(errors.map(e=>`ERROR: ${e}`).join("\n"));process.exit(1)}
console.log("V86 MAIN storytelling gate passed: minimal navy, no-human image-led design, restrained motion and current products are locked.");
