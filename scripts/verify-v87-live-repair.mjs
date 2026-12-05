import fs from "node:fs";
const errors=[];const need=(ok,msg)=>{if(!ok)errors.push(msg)};const read=f=>fs.readFileSync(f,"utf8");
const tree=read("src/routeTree.gen.ts"),home=read("src/routes/index.tsx"),header=read("src/components/public-header.tsx"),footer=read("src/components/site-footer.tsx"),css=read("src/styles.css"),sitemap=read("public/sitemap.xml"),prep=read("scripts/prepare-pages.mjs");
need(!fs.existsSync("src/routes/industries.tsx"),"Unauthorized Industries route file still exists.");
need(!tree.includes("'/industries'"),"Unauthorized Industries route remains in route tree.");
need(!sitemap.includes("/industries"),"Unauthorized Industries route remains in sitemap.");
need(!prep.includes('{r:"/industries"'),"Unauthorized Industries static page remains in prerender pipeline.");
need(!home.includes('siteHref("/industries")'),"Homepage still links to Industries.");
for(const route of ["src/routes/about-inrishi.tsx","src/routes/contact.tsx","src/routes/sample-work.tsx","src/routes/services.tsx","src/routes/partner-program.tsx","src/routes/service-ai-business-transformation.tsx","src/routes/service-crm.tsx","src/routes/service-employee-management.tsx","src/routes/service-website-design.tsx"]){const src=read(route);need(src.includes("<PublicHeader"),`Shared production navbar missing from ${route}`);need(!src.includes('<header className="site-header"'),`Page-specific legacy navbar remains in ${route}`)}
for(const token of ["Products","Experience","Work","About","Partner","Contact","Login"])need(header.includes(token),`Global navbar item missing: ${token}`);
need(footer.includes("Business Websites")&&footer.includes("CRM")&&footer.includes("Employee Management")&&footer.includes("AI Automation"),"Premium footer solution links are incomplete.");
need(footer.includes("Privacy Policy")&&footer.includes("Terms of Use")&&footer.includes("Partner Terms"),"Premium footer legal links are incomplete.");
need(css.includes(".v87-premium-footer")&&css.includes(".v87-brand-lockup")&&css.includes(".v87-header::after"),"V87 repaired navbar/footer styling missing.");
need(css.includes("linear-gradient(rgba(104,188,255,.045) 1px")&&css.includes(".v87-glow-button::before"),"V87 background detail/glow system missing.");
need(css.includes("filter:blur(3px)")&&css.includes("prefers-reduced-motion"),"V87 refined/reduced-motion animation system missing.");
if(errors.length){console.error(errors.map(e=>`ERROR: ${e}`).join("\n"));process.exit(1)}console.log("V87 live-production repair gate passed: single global navbar, no Industries route, premium footer, backlinking, glow and refined motion are locked.");
