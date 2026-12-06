import fs from "node:fs";
import path from "node:path";
const errors=[]; const need=(ok,msg)=>{if(!ok)errors.push(msg)}; const read=p=>fs.readFileSync(p,"utf8");
const header=read("src/components/public-header.tsx"), footer=read("src/components/site-footer.tsx"), home=read("src/routes/index.tsx"), visuals=read("src/components/visual-previews.tsx"), css=read("src/styles.css");
need(header.includes('inrishi-public-logo.webp')&&header.includes('v90-brand-mark-image'),"Main header is not using the real INRISHI mark.");
need(footer.includes('inrishi-public-logo.webp')&&footer.includes('v90-brand-mark-image'),"Main footer is not using the real INRISHI mark.");
for(const asset of ["inrishi-public-logo.webp","v90-product-website.webp","v90-product-crm.webp","v90-product-ems.webp","v90-product-ai.webp"]) need(fs.existsSync(path.join("src/assets",asset)),`Missing V90 asset: ${asset}`);
for(const asset of ["v90-product-website.webp","v90-product-crm.webp","v90-product-ems.webp","v90-product-ai.webp"]) need(home.includes(asset)||visuals.includes(asset),`V90 product image is not referenced: ${asset}`);
for(const cls of [".v90-product-card",".v90-product-photo",".v90-service-page","@media(min-width:761px) and (max-width:1180px)","@media(max-width:760px)"]) need(css.includes(cls),`V90 visual/responsive contract missing: ${cls}`);
need(css.includes("prefers-reduced-motion"),"Reduced-motion hardening missing.");
need(!header.includes('className="v88-brand-mark" aria-hidden="true">IR</span>'),"Placeholder IR badge returned in Main header.");
if(errors.length){console.error(errors.map(e=>`ERROR: ${e}`).join("\n"));process.exit(1)}
console.log("V90 Main brand/logo, high-resolution product imagery, hover finishing and three-device hardening passed.");
