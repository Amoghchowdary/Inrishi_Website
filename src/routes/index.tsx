import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { siteHref } from "@/lib/site-path";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { loadPortalStore, portalStoreEventName, type PortalStore } from "@/lib/portal-store";
import { submitWebsiteInquiry } from "@/lib/business-api";
import { PublicHeader } from "@/components/public-header";
import { SiteFooter } from "@/components/site-footer";
import { ProductVisual, ProjectPreview } from "@/components/visual-previews";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "INRISHI | Business Software, CRM, Websites & AI Automation India" },
    { name: "description", content: "INRISHI builds business websites, CRM, employee-management systems and practical AI automation around real operating workflows for Indian businesses." },
    { property: "og:title", content: "INRISHI | Business Software & AI Automation" },
    { property: "og:description", content: "Business software designed around the way your team actually works." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ]}), component: Home,
});

const products = [
  { id:"website", title:"Business Websites", text:"A premium digital presence built for trust, discovery and enquiries.", price:"₹25,000 + GST", route:"/services/website-design", kind:"website" as const },
  { id:"crm", title:"CRM", text:"One place for leads, customer conversations, follow-ups and sales visibility.", price:"From ₹15,000 + GST", route:"/services/crm", kind:"crm" as const },
  { id:"ems", title:"Employee Management", text:"Attendance, leave, employee records and approvals in a cleaner operating flow.", price:"From ₹15,000 + GST", route:"/services/employee-management", kind:"ems" as const },
  { id:"ai", title:"AI Automation", text:"Remove repetitive work from support, documents and internal business processes.", price:"Custom quotation", route:"/services/ai-business-transformation", kind:"ai" as const },
];

const projects = [
  {theme:"kathanika" as const,name:"Kathanika Media",sector:"Media",url:"https://www.kathanika.in/",text:"A content-led media website structured around IPs, audiences, work and business enquiries."},
  {theme:"sarksh" as const,name:"SARKSH GROW",sector:"FinTech",url:"https://www.sarksh.in/",text:"A product-focused financial technology website built around clarity, product boundaries and market context."},
  {theme:"incentify" as const,name:"Incentify",sector:"Business Software",url:"https://incentify.in/",text:"A business-software experience spanning product presentation, operational workflows and customer-facing journeys."},
  {theme:"surya" as const,name:"Surya Survey Solutions",sector:"Engineering Services",url:"https://suryasurveysolutions.in/",text:"A professional surveying website designed around services, project visibility and business enquiries."},
];

function Home(){
  const [inquiryOpen,setInquiryOpen]=useState(false);
  const [inquiryStatus,setInquiryStatus]=useState<"idle"|"sending"|"sent"|"error">("idle");
  const [inquiryMessage,setInquiryMessage]=useState("");
  const [form,setForm]=useState({name:"",email:"",phone:"",company:"",message:""});
  const [portalConfig,setPortalConfig]=useState<PortalStore|null>(null);
  useEffect(()=>{const sync=()=>setPortalConfig(loadPortalStore());sync();const event=portalStoreEventName();window.addEventListener(event,sync);return()=>window.removeEventListener(event,sync)},[]);
  useEffect(()=>{const items=Array.from(document.querySelectorAll<HTMLElement>(".v88-reveal"));if(!("IntersectionObserver" in window)){items.forEach(x=>x.classList.add("is-visible"));return}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){(entry.target as HTMLElement).classList.add("is-visible");observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});items.forEach(x=>observer.observe(x));return()=>observer.disconnect()},[]);
  const controls=portalConfig?.websiteControls;
  function openInquiry(message=""){setForm(current=>({...current,message:message||current.message}));setInquiryStatus("idle");setInquiryMessage("");setInquiryOpen(true)}
  async function sendInquiry(event:FormEvent<HTMLFormElement>){event.preventDefault();setInquiryStatus("sending");setInquiryMessage("");try{const requirement=[form.company?`Company: ${form.company}`:"",form.message].filter(Boolean).join("\n\n");const result=await submitWebsiteInquiry({name:form.name,phone:form.phone,email:form.email,requirement,source:"Main website V88"});setInquiryStatus("sent");setInquiryMessage(result.message||"Thank you. The INRISHI team will contact you.");setForm({name:"",email:"",phone:"",company:"",message:""})}catch(cause){setInquiryStatus("error");setInquiryMessage(cause instanceof Error?cause.message:"We could not send your request. Please try again.")}}

  return <div className="v88-site-shell">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    {controls?.announcementEnabled&&controls.announcementText&&<div className="v87-announcement">{controls.announcementText}</div>}
    <PublicHeader active="home" onPrimaryAction={()=>openInquiry("I would like to discuss a business-software requirement.")} primaryLabel="Book a demo" />

    <main id="main-content" tabIndex={-1}>
      <section id="top" className="v88-hero v88-reveal">
        <div className="v88-hero-grid">
          <div className="v88-hero-copy">
            <p className="v88-eyebrow">BUSINESS SOFTWARE · AUTOMATION · AI</p>
            <h1>Build the digital system your business actually needs.</h1>
            <p className="v88-lead">INRISHI designs websites, CRM, employee systems and practical AI automation around the way your business already works.</p>
            <div className="v88-actions"><button className="v88-glow-button" onClick={()=>openInquiry("I want to discuss my business requirement with INRISHI.")}>Discuss your requirement</button><a className="v88-quiet-button" href={siteHref("/sample-work")}>See our experience</a></div>
          </div>
          <div className="v88-hero-visual"><ProductVisual kind="system" label="INRISHI connected business software environment"/></div>
        </div>
        <div className="v88-hero-strip">{products.map(product=><a key={product.id} href={siteHref(product.route)}><strong>{product.title}</strong><span>{product.text}</span></a>)}</div>
      </section>

      <section id="products" className="v88-section v88-reveal">
        <div className="v88-section-head"><div><p className="v88-eyebrow">01 / PRODUCTS</p><h2>Start with one problem. Build only what solves it.</h2></div><p>Each INRISHI product can stand alone or connect into a wider operating system as the business grows.</p></div>
        <div className="v88-product-grid">{products.map(product=><a key={product.id} href={siteHref(product.route)} className="v88-product-card"><ProductVisual kind={product.kind} label={`${product.title} product visualisation`}/><div className="v88-product-copy"><div><h3>{product.title}</h3><p>{product.text}</p></div><small>{product.price}</small></div></a>)}</div>
      </section>

      <section className="v88-section v88-reveal">
        <div className="v88-section-head"><div><p className="v88-eyebrow">02 / HOW WE BUILD</p><h2>Understand the work before adding the software.</h2></div><p>We map the current process first, then design the smallest useful system and extend it only when the next layer has a clear purpose.</p></div>
        <div className="v88-process"><article><span>01</span><h3>Understand</h3><p>Current workflow, users, friction and business objective.</p></article><article><span>02</span><h3>Design</h3><p>Clear screens, roles, flows and the minimum software needed.</p></article><article><span>03</span><h3>Connect</h3><p>Website, CRM, employee operations and automation where they belong.</p></article><article><span>04</span><h3>Improve</h3><p>Use analytics, feedback and operating data to refine the system after launch.</p></article></div>
      </section>

      <section id="experience" className="v88-section v88-reveal">
        <div className="v88-section-head"><div><p className="v88-eyebrow">03 / EXPERIENCE</p><h2>Work that has already gone into production.</h2></div><p>Different businesses need different digital systems. These are selected examples of websites and product experiences INRISHI has worked on.</p></div>
        <div className="v88-project-grid">{projects.map(project=><a key={project.name} className="v88-project-card" href={project.url} target="_blank" rel="noreferrer"><ProjectPreview theme={project.theme}/><div className="v88-project-copy"><div><small>{project.sector}</small><h3>{project.name}</h3><p>{project.text}</p></div><span>Open live site ↗</span></div></a>)}</div>
        <div className="v88-experience-action"><a href={siteHref("/sample-work")} className="v88-quiet-button">View selected experience</a></div>
      </section>

      <section className="v88-section v88-reveal">
        <div className="v88-section-head"><div><p className="v88-eyebrow">04 / WHY INRISHI</p><h2>Custom where it matters. Simple where it should be.</h2></div><p>Our job is not to add more software. It is to make the operating layer clearer, easier to manage and ready to evolve.</p></div>
        <div className="v88-principles"><article><strong>Built around the workflow</strong><p>Scope starts with how the business operates, not a fixed module list.</p></article><article><strong>Designed to evolve</strong><p>Start focused and add capability when the next requirement is real.</p></article><article><strong>Measured after launch</strong><p>Analytics, search performance and user behaviour feed the next improvement cycle.</p></article></div>
      </section>

      <section className="v88-final v88-reveal"><div><p className="v88-eyebrow">READY WHEN YOU ARE</p><h2>Tell us what is slowing the business down.</h2><p>We will identify the right digital layer, the right scope and the right next step.</p></div><button className="v88-glow-button" onClick={()=>openInquiry("I want to discuss a business problem and the right software approach.")}>Talk to INRISHI</button></section>
    </main>

    <SiteFooter />

    <Dialog open={inquiryOpen} onOpenChange={setInquiryOpen}><DialogContent className="v87-dialog"><DialogHeader><DialogTitle>Tell us what you want to improve.</DialogTitle><DialogDescription>Share the business requirement. INRISHI will respond with the right product or implementation path.</DialogDescription></DialogHeader><form className="v87-inquiry-form" onSubmit={sendInquiry}><label>Name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Phone<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label><label>Company<input value={form.company} onChange={e=>setForm({...form,company:e.target.value})}/></label><label className="v87-form-wide">Requirement<textarea required rows={5} value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></label><div className="v87-form-wide"><button type="submit" className="v88-glow-button" disabled={inquiryStatus==="sending"}>{inquiryStatus==="sending"?"Sending…":"Send requirement"}</button>{inquiryMessage&&<p className={`v87-form-message ${inquiryStatus}`}>{inquiryMessage}</p>}</div></form></DialogContent></Dialog>
  </div>
}
