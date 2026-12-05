import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { PublicHeader } from "@/components/public-header";
import { ProductVisual } from "@/components/visual-previews";
import { siteHref } from "@/lib/site-path";

export const Route=createFileRoute("/services")({head:()=>({meta:[{title:"Business Software, CRM, Employee Systems & AI | INRISHI"},{name:"description",content:"Explore INRISHI business websites, CRM, employee management software and practical AI automation configured around real operating workflows."},{name:"robots",content:"index,follow,max-image-preview:large,max-snippet:-1"}]}),component:ServicesPage});

const items=[
 {name:"Business Websites",slug:"website-design",body:"A premium public presence built for trust, discovery, enquiries and measurable improvement.",kind:"website" as const},
 {name:"CRM",slug:"crm",body:"A clear operating layer for leads, customer conversations, follow-ups and sales visibility.",kind:"crm" as const},
 {name:"Employee Management",slug:"employee-management",body:"Employee records, attendance, leave and approvals in one structured workflow.",kind:"ems" as const},
 {name:"AI Automation",slug:"ai-business-transformation",body:"Practical automation for support, documents and repeated internal business work.",kind:"ai" as const},
];

function ServicesPage(){return <div className="v88-site-shell"><PublicHeader active="products"/><main className="v88-page-main"><section className="v88-page-hero"><p className="v88-eyebrow">PRODUCTS</p><h1>Choose the system that fixes the current business problem.</h1><p>Start focused. Connect products only when the next layer creates a clear operational advantage.</p></section><section className="v88-services-grid">{items.map(item=><a href={siteHref(`/services/${item.slug}`)} className="v88-service-card" key={item.slug}><ProductVisual kind={item.kind} label={`${item.name} visualisation`}/><div><h2>{item.name}</h2><p>{item.body}</p><span>Explore product ↗</span></div></a>)}</section></main><SiteFooter/></div>}
