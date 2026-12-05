import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { PublicHeader } from "@/components/public-header";
import { ProjectPreview } from "@/components/visual-previews";
import { siteHref } from "@/lib/site-path";

export const Route=createFileRoute("/sample-work")({head:()=>({meta:[
  {title:"Experience & Selected Work | INRISHI"},
  {name:"description",content:"Explore selected INRISHI website and digital-product work across media, FinTech, business software and professional services."},
  {name:"robots",content:"index,follow,max-image-preview:large,max-snippet:-1"},
]}),component:Page});

const projects=[
  {theme:"kathanika" as const,name:"Kathanika Media",sector:"Media",url:"https://www.kathanika.in/",summary:"A media website designed around original IPs, audience discovery, work, services and business enquiries.",scope:["Editorial information architecture","Responsive public website","Business-enquiry journeys"]},
  {theme:"sarksh" as const,name:"SARKSH GROW",sector:"FinTech",url:"https://www.sarksh.in/",summary:"A finance-first product website structured around market-access products, clarity, compliance boundaries and customer context.",scope:["Product-led website architecture","FinTech information hierarchy","Responsive product experience"]},
  {theme:"incentify" as const,name:"Incentify",sector:"Business Software",url:"https://incentify.in/",summary:"A business-software experience spanning ERP positioning, operational workflows and customer-facing product journeys.",scope:["Business software presentation","Product and portal UX","Operational workflow design"]},
  {theme:"surya" as const,name:"Surya Survey Solutions",sector:"Engineering Services",url:"https://suryasurveysolutions.in/",summary:"A professional surveying-services website built around service discovery, project credibility and direct business enquiries.",scope:["Professional services website","Project-led content structure","Search-ready public pages"]},
];

function Page(){return <div className="v88-site-shell"><PublicHeader active="experience"/><main className="v88-page-main">
  <section className="v88-page-hero"><p className="v88-eyebrow">EXPERIENCE</p><h1>Work we have already put into production.</h1><p>Experience is not a concept image. It is the websites, product journeys and operating systems we have designed and shipped for real businesses.</p></section>
  <section className="v88-work-list">{projects.map((project,index)=><article className="v88-work-row" key={project.name}><a className="v88-work-preview" href={project.url} target="_blank" rel="noreferrer"><ProjectPreview theme={project.theme}/></a><div className="v88-work-copy"><span>{String(index+1).padStart(2,"0")} / {project.sector}</span><h2>{project.name}</h2><p>{project.summary}</p><ul>{project.scope.map(item=><li key={item}>{item}</li>)}</ul><a href={project.url} target="_blank" rel="noreferrer">Open live site ↗</a></div></article>)}</section>
  <section className="v88-work-cta"><div><p className="v88-eyebrow">YOUR REQUIREMENT</p><h2>The next project should look like your business—not somebody else’s template.</h2></div><a href={siteHref("/contact")} className="v88-glow-button">Discuss a project</a></section>
</main><SiteFooter/></div>}
