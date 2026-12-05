import { siteHref } from "@/lib/site-path";
import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { PublicHeader } from "@/components/public-header";
import websiteVisual from "@/assets/v87-product-website.webp";
import crmVisual from "@/assets/v87-product-crm.webp";
import emsVisual from "@/assets/v87-product-ems.webp";
import aiVisual from "@/assets/v87-product-ai.webp";
export const Route=createFileRoute("/sample-work")({head:()=>({meta:[{title:"Sample Work | INRISHI"},{name:"description",content:"Examples of business systems INRISHI can build around real operating work."}]}),component:Page});
const work=[
  {n:"01",visual:aiVisual,type:"AI Automation",title:"Automated operations",text:"Customer support, documents, approvals and repeated workflows handled through practical automation."},
  {n:"02",visual:crmVisual,type:"CRM",title:"Sales pipeline",text:"Lead capture, follow-ups, customer history and conversion tracking."},
  {n:"03",visual:emsVisual,type:"Employee Management",title:"Employee operations",text:"Attendance, leave, employee records and approvals."},
  {n:"04",visual:crmVisual,type:"Analytics",title:"Management visibility",text:"Dashboards built around the decisions your team needs to make."},
  {n:"05",visual:websiteVisual,type:"Website",title:"Business website",text:"Responsive customer journeys connected to enquiry and search-readiness workflows."},
  {n:"06",visual:aiVisual,type:"Automation",title:"Custom workflow",text:"Purpose-built flows for approvals, documents, notifications and business rules."},
];
function Page(){return <div className="site-shell v73-public v87-public-page min-h-screen"><div className="relative z-10"><PublicHeader active="work" /><main><section className="mx-auto max-w-[1320px] px-5 py-16 md:px-10"><p className="section-kicker">INRISHI / SAMPLE WORK</p><h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold sm:text-6xl">Systems shaped around real work.</h1><p className="mt-6 max-w-2xl text-white/70">Examples of business systems INRISHI can build around your process and requirements.</p></section><section className="mx-auto max-w-[1320px] px-5 pb-20 md:px-10"><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{work.map(item=><article key={item.n} className="v38-panel overflow-hidden"><img src={item.visual} alt={`${item.type} visualisation`} className="w-full" style={{aspectRatio:"1.6/1",objectFit:"cover"}} loading="lazy" decoding="async"/><div className="p-7"><span className="font-mono text-xs text-white/45">/{item.n}</span><p className="mt-6 font-mono text-[10px] uppercase tracking-[.18em] text-white/60">{item.type}</p><h2 className="mt-3 font-display text-2xl font-semibold">{item.title}</h2><p className="mt-4 text-sm text-white/65">{item.text}</p></div></article>)}</div></section><section className="mx-auto max-w-[1320px] px-5 pb-24 md:px-10"><div className="v38-panel grid gap-6 p-8 lg:grid-cols-[1fr_auto] lg:items-center"><div><p className="section-kicker">START WITH YOUR BUSINESS NEED</p><h2 className="mt-4 font-display text-3xl font-semibold">Tell us what needs to improve. We’ll show you a practical way to build it.</h2></div><a href={siteHref("/contact")} className="v87-glow-button">Start a conversation</a></div></section></main><SiteFooter/></div></div>}
