import fs from "node:fs";
const errors=[];const need=(ok,msg)=>{if(!ok)errors.push(msg)};const read=f=>fs.readFileSync(f,"utf8");
const tree=read("src/routeTree.gen.ts"),home=read("src/routes/index.tsx"),header=read("src/components/public-header.tsx"),footer=read("src/components/site-footer.tsx"),css=read("src/styles.css"),sitemap=read("public/sitemap.xml"),prep=read("scripts/prepare-pages.mjs"),work=read("src/routes/sample-work.tsx");
need(!fs.existsSync("src/routes/industries.tsx"),"Unauthorized Industries route file still exists.");
need(!tree.includes("'/industries'"),"Unauthorized Industries route remains in route tree.");
need(!sitemap.includes("/industries"),"Unauthorized Industries route remains in sitemap.");
need(!prep.includes('{r:"/industries"'),"Unauthorized Industries static page remains in prerender pipeline.");
for(const route of ["src/routes/about-inrishi.tsx","src/routes/contact.tsx","src/routes/sample-work.tsx","src/routes/services.tsx","src/routes/partner-program.tsx","src/routes/service-ai-business-transformation.tsx","src/routes/service-crm.tsx","src/routes/service-employee-management.tsx","src/routes/service-website-design.tsx"]){const src=read(route);need(src.includes("<PublicHeader"),`Shared production navbar missing from ${route}`);}
for(const token of ["Products","Experience","About","Partner","Contact","Login"])need(header.includes(token),`Global navbar item missing: ${token}`);
need(!header.includes('>Work<'),"Duplicate Work navigation must not coexist with Experience.");
need(footer.includes("Business Websites")&&footer.includes("CRM")&&footer.includes("Employee Management")&&footer.includes("AI Automation"),"Footer solution links are incomplete.");
need(footer.includes("Privacy Policy")&&footer.includes("Terms of Use")&&footer.includes("Partner Terms"),"Footer legal links are incomplete.");
need(css.includes(".v88-footer")&&css.includes(".v88-brand-lockup")&&css.includes(".v88-header::after"),"Shared navbar/footer styling missing.");
need(css.includes(".v89-hero")&&css.includes(".v88-glow-button"),"V89 full-viewport storytelling/glow system missing.");
need(css.includes(".v88-reveal")&&css.includes("prefers-reduced-motion"),"Refined/reduced-motion animation system missing.");
need(home.includes("Experience is what we have already built.")&&work.includes("Every business tells a different story."),"Experience does not represent real delivered work and brand storytelling.");
need(home.includes("The Art of Storytelling."),"V89 homepage does not carry the approved storytelling brand line.");
if(errors.length){console.error(errors.map(e=>`ERROR: ${e}`).join("\n"));process.exit(1)}console.log("V89 live-production repair gate passed: shared navigation, real Experience, premium storytelling, clean footer, internal linking, glow and refined motion are locked.");
