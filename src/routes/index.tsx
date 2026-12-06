import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { siteHref } from "@/lib/site-path";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { loadPortalStore, portalStoreEventName, type PortalStore } from "@/lib/portal-store";
import { submitWebsiteInquiry } from "@/lib/business-api";
import { PublicHeader } from "@/components/public-header";
import { SiteFooter } from "@/components/site-footer";
import { LiveProjectPreview } from "@/components/visual-previews";
import heroImage from "@/assets/v89-story-hero.webp";
import websiteImage from "@/assets/v90-product-website.webp";
import crmImage from "@/assets/v90-product-crm.webp";
import emsImage from "@/assets/v90-product-ems.webp";
import aiImage from "@/assets/v90-product-ai.webp";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Website Development Company in Hyderabad | INRISHI" },
    { name: "description", content: "INRISHI is a website development company in Hyderabad building premium business websites, CRM, employee management systems and practical AI automation with strong responsive and search foundations." },
    { property: "og:title", content: "INRISHI | Website Development Company in Hyderabad" },
    { property: "og:description", content: "Premium website development in Hyderabad, backed by CRM, employee systems, AI automation and measurable search foundations." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ]}), component: Home,
});

const products = [
  { id:"website", title:"Websites", text:"Premium business websites built for attention, trust, enquiries and search discovery.", price:"₹25,000 + GST", route:"/services/website-design", image:websiteImage, alt:"Premium website development workspace by INRISHI in Hyderabad" },
  { id:"crm", title:"CRM", text:"Keep leads, follow-ups and customer context in one clear flow.", price:"From ₹15,000 + GST", route:"/services/crm", image:crmImage, alt:"CRM sales pipeline and customer dashboard by INRISHI" },
  { id:"ems", title:"Employee Management", text:"Bring attendance, leave, records and approvals into one working system.", price:"From ₹15,000 + GST", route:"/services/employee-management", image:emsImage, alt:"Employee management system dashboard by INRISHI" },
  { id:"ai", title:"AI Automation", text:"Turn repeated business work into dependable automated workflows.", price:"Custom quotation", route:"/services/ai-business-transformation", image:aiImage, alt:"AI automation workflow system by INRISHI" },
];

const projects = [
  {name:"Kathanika Media",sector:"Media",url:"https://www.kathanika.in/",domain:"kathanika.in",text:"A story-led media experience built around IPs, audiences, work and business enquiries."},
  {name:"SARKSH GROW",sector:"FinTech",url:"https://www.sarksh.in/",domain:"sarksh.in",text:"A finance-first website shaped around clarity, education, product pathways and responsible communication."},
  {name:"Incentify",sector:"Business Software",url:"https://www.incentify.in/",domain:"incentify.in",text:"A connected ERP product experience that turns operations, accounting and workflows into one understandable system."},
  {name:"Surya Survey Solutions",sector:"Engineering Services",url:"https://suryasurveysolutions.in/",domain:"suryasurveysolutions.in",text:"A professional services website built around capability, projects, credibility and direct business enquiries."},
];

function Home(){
  const [inquiryOpen,setInquiryOpen]=useState(false);
  const [inquiryStatus,setInquiryStatus]=useState<"idle"|"sending"|"sent"|"error">("idle");
  const [inquiryMessage,setInquiryMessage]=useState("");
  const [form,setForm]=useState({name:"",email:"",phone:"",company:"",message:""});
  const [portalConfig,setPortalConfig]=useState<PortalStore|null>(null);
  useEffect(()=>{const sync=()=>setPortalConfig(loadPortalStore());sync();const event=portalStoreEventName();window.addEventListener(event,sync);return()=>window.removeEventListener(event,sync)},[]);
  useEffect(()=>{const items=Array.from(document.querySelectorAll<HTMLElement>(".v88-reveal"));if(!("IntersectionObserver" in window)){items.forEach(x=>x.classList.add("is-visible"));return}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){(entry.target as HTMLElement).classList.add("is-visible");observer.unobserve(entry.target)}}),{threshold:.1,rootMargin:"0px 0px -4% 0px"});items.forEach(x=>observer.observe(x));return()=>observer.disconnect()},[]);
  const controls=portalConfig?.websiteControls;
  function openInquiry(message=""){setForm(current=>({...current,message:message||current.message}));setInquiryStatus("idle");setInquiryMessage("");setInquiryOpen(true)}
  async function sendInquiry(event:FormEvent<HTMLFormElement>){event.preventDefault();setInquiryStatus("sending");setInquiryMessage("");try{const requirement=[form.company?`Company: ${form.company}`:"",form.message].filter(Boolean).join("\n\n");const result=await submitWebsiteInquiry({name:form.name,phone:form.phone,email:form.email,requirement,source:"Main website V91"});setInquiryStatus("sent");setInquiryMessage(result.message||"Thank you. The INRISHI team will contact you.");setForm({name:"",email:"",phone:"",company:"",message:""})}catch(cause){setInquiryStatus("error");setInquiryMessage(cause instanceof Error?cause.message:"We could not send your request. Please try again.")}}

  return <div className="v88-site-shell v89-story-site">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    {controls?.announcementEnabled&&controls.announcementText&&<div className="v87-announcement">{controls.announcementText}</div>}
    <PublicHeader active="home" onPrimaryAction={()=>openInquiry("I would like to discuss a business requirement with INRISHI.")} primaryLabel="Book a demo" />

    <main id="main-content" tabIndex={-1}>
      <section id="top" className="v89-hero v88-reveal">
        <div className="v89-hero-copy">
          <h1>The Art of Storytelling.</h1>
          <p className="v89-hero-line">We turn business ideas into digital experiences people can understand, trust and remember.</p>
          <div className="v88-actions"><button className="v88-glow-button" onClick={()=>openInquiry("I want INRISHI to understand my business and shape the right digital experience.")}>Start a conversation</button><a className="v88-quiet-button" href={siteHref("/sample-work")}>See our work</a></div>
        </div>
        <div className="v89-hero-image-wrap"><img src={heroImage} alt="A connected digital system evolving from scattered information into one clear business environment" className="v89-hero-image" fetchPriority="high"/></div>
      </section>

      <section id="products" className="v89-section v88-reveal">
        <div className="v89-section-intro"><p>WHAT WE BUILD</p><h2>Four useful layers. One business story.</h2><span>Start with the problem that matters now. Connect the next layer only when it earns its place.</span></div>
        <div className="v89-product-grid">{products.map(product=><a key={product.id} href={siteHref(product.route)} className={`v89-product-card v90-product-card v90-product-${product.id}`}><div className="v89-product-image v90-product-image"><img src={product.image} alt={product.alt} loading="lazy"/></div><div className="v89-product-copy"><div><h3>{product.title}</h3><p>{product.text}</p></div><small>{product.price}</small></div></a>)}</div>
      </section>

      <section className="v91-search-entry v88-reveal" aria-labelledby="v91-website-hyderabad-title">
        <div><p>WEBSITE DEVELOPMENT / HYDERABAD</p><h2 id="v91-website-hyderabad-title">Need to make a website?</h2><span>INRISHI builds premium business websites in Hyderabad with responsive UI/UX, technical SEO, analytics, domain, hosting and post-launch refinement.</span></div>
        <a className="v88-quiet-button" href={siteHref("/website-development-company-hyderabad")}>Website development in Hyderabad →</a>
      </section>

      <section className="v89-story-band v88-reveal">
        <p>We listen first.</p><h2>Then we turn the work into something people can see, understand and use.</h2><span>No template-first thinking. No unnecessary software. The story starts with the business.</span>
      </section>

      <section id="experience" className="v89-section v88-reveal">
        <div className="v89-section-intro"><p>EXPERIENCE</p><h2>Experience is what we have already built.</h2><span>These are live businesses—not concept screens. Open them, explore them and see how each digital story changes with the business behind it.</span></div>
        <div className="v89-project-grid">{projects.map(project=><a key={project.name} className="v89-project-card" href={project.url} target="_blank" rel="noreferrer"><LiveProjectPreview url={project.url} domain={project.domain} name={project.name}/><div className="v89-project-copy"><small>{project.sector}</small><h3>{project.name}</h3><p>{project.text}</p><span>Open live site ↗</span></div></a>)}</div>
        <div className="v88-experience-action"><a href={siteHref("/sample-work")} className="v88-quiet-button">Explore selected experience</a></div>
      </section>

      <section className="v89-final v88-reveal"><div><p>YOUR NEXT CHAPTER</p><h2>Tell us what the business needs to become.</h2><span>We will start with the story, then design the right digital layer around it.</span></div><button className="v88-glow-button" onClick={()=>openInquiry("I want to discuss the next digital chapter for my business.")}>Talk to INRISHI</button></section>
    </main>

    <SiteFooter />

    <Dialog open={inquiryOpen} onOpenChange={setInquiryOpen}><DialogContent className="v87-dialog"><DialogHeader><DialogTitle>Tell us what you want to improve.</DialogTitle><DialogDescription>Share the business requirement. INRISHI will respond with the right product or implementation path.</DialogDescription></DialogHeader><form className="v87-inquiry-form" onSubmit={sendInquiry}><label>Name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Phone<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label><label>Company<input value={form.company} onChange={e=>setForm({...form,company:e.target.value})}/></label><label className="v87-form-wide">Requirement<textarea required rows={5} value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></label><div className="v87-form-wide"><button type="submit" className="v88-glow-button" disabled={inquiryStatus==="sending"}>{inquiryStatus==="sending"?"Sending…":"Send requirement"}</button>{inquiryMessage&&<p className={`v87-form-message ${inquiryStatus}`}>{inquiryMessage}</p>}</div></form></DialogContent></Dialog>
  </div>
}
