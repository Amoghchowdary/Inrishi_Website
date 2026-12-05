import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { PublicHeader } from "@/components/public-header";
import { LiveProjectPreview } from "@/components/visual-previews";
import { siteHref } from "@/lib/site-path";

export const Route=createFileRoute("/sample-work")({head:()=>({meta:[
  {title:"Experience | INRISHI"},
  {name:"description",content:"Explore selected live INRISHI work across media, FinTech, business software and professional services."},
  {name:"robots",content:"index,follow,max-image-preview:large,max-snippet:-1"},
]}),component:Page});

const projects=[
  {name:"Kathanika Media",sector:"Media",url:"https://www.kathanika.in/",domain:"kathanika.in",summary:"A story-led media website where content, community, distribution, services and business enquiries live in one editorial system.",scope:["Editorial information architecture","Responsive public website","Business-enquiry journeys"]},
  {name:"SARKSH GROW",sector:"FinTech",url:"https://www.sarksh.in/",domain:"sarksh.in",summary:"A finance-first product website that makes education, product pathways, risk boundaries and customer next steps easier to understand.",scope:["Product-led website architecture","FinTech information hierarchy","Education-first customer journey"]},
  {name:"Incentify",sector:"Business Software",url:"https://www.incentify.in/",domain:"incentify.in",summary:"A connected ERP experience that turns accounting, operations, workflows and management visibility into one product story.",scope:["ERP product presentation","Product and portal UX","Operational workflow design"]},
  {name:"Surya Survey Solutions",sector:"Engineering Services",url:"https://suryasurveysolutions.in/",domain:"suryasurveysolutions.in",summary:"A professional surveying-services website built around capability, project credibility, service discovery and direct enquiries.",scope:["Professional services website","Project-led content structure","Search-ready public pages"]},
];

function Page(){return <div className="v88-site-shell v89-story-site"><PublicHeader active="experience"/><main className="v89-page-main">
  <section className="v89-page-hero"><p>EXPERIENCE</p><h1>Every business tells a different story.</h1><span>So every website should feel different too. These are selected live projects we have already put into production.</span></section>
  <section className="v89-work-list">{projects.map((project,index)=><article className="v89-work-row" key={project.name}><a className="v89-work-preview" href={project.url} target="_blank" rel="noreferrer"><LiveProjectPreview url={project.url} domain={project.domain} name={project.name}/></a><div className="v89-work-copy"><small>{String(index+1).padStart(2,"0")} / {project.sector}</small><h2>{project.name}</h2><p>{project.summary}</p><ul>{project.scope.map(item=><li key={item}>{item}</li>)}</ul><a href={project.url} target="_blank" rel="noreferrer">Open live site ↗</a></div></article>)}</section>
  <section className="v89-final"><div><p>THE NEXT STORY</p><h2>Your business should not look like somebody else’s template.</h2><span>Bring us the requirement. We will build the digital experience around it.</span></div><a href={siteHref("/contact")} className="v88-glow-button">Discuss a project</a></section>
</main><SiteFooter/></div>}
