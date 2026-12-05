import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { siteHref } from "@/lib/site-path";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import inrishiLogo from "@/assets/inrishi-public-logo.webp";
import heroVisual from "@/assets/v86-hero.webp";
import experienceVisual from "@/assets/v86-experience.webp";
import websiteVisual from "@/assets/v86-product-website.webp";
import crmVisual from "@/assets/v86-product-crm.webp";
import emsVisual from "@/assets/v86-product-ems.webp";
import aiVisual from "@/assets/v86-product-ai.webp";
import { loadPortalStore, portalStoreEventName, type PortalStore } from "@/lib/portal-store";
import { submitWebsiteInquiry } from "@/lib/business-api";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "INRISHI | AI Automation, CRM & Business Software India" },
    { name: "description", content: "INRISHI PRIVATE LIMITED helps Indian businesses become digital and AI-ready with CRM, employee management software, business websites and practical AI automation." },
    { property: "og:title", content: "INRISHI | AI Automation, CRM & Business Software India" },
    { property: "og:description", content: "AI automation, CRM, employee management and business websites built around the way your business already works." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ]}), component: Home,
});

const products = [
  { id:"website", title:"Business Websites", text:"Premium, responsive websites built for credibility, discovery and enquiries.", price:"₹25,000 + GST", route:"/services/website-design", visual:websiteVisual },
  { id:"crm", title:"CRM", text:"Keep leads, conversations and follow-ups together in one clear operating system.", price:"From ₹15,000 + GST", route:"/services/crm", visual:crmVisual },
  { id:"ems", title:"Employee Management", text:"Bring employee records, attendance, leave and approvals into one structured workflow.", price:"From ₹15,000 + GST", route:"/services/employee-management", visual:emsVisual },
  { id:"ai", title:"AI Automation", text:"Automate repetitive work, support, documents and internal business workflows.", price:"Custom quotation", route:"/services/ai-business-transformation", visual:aiVisual },
];

const industries = ["Startups","SMEs","CA firms","Manufacturers","Retailers","Colleges","Medical institutions","Traditional businesses"];

function Home(){
  const [inquiryOpen,setInquiryOpen]=useState(false);
  const [menuOpen,setMenuOpen]=useState(false);
  const [inquiryStatus,setInquiryStatus]=useState<"idle"|"sending"|"sent"|"error">("idle");
  const [inquiryMessage,setInquiryMessage]=useState("");
  const [form,setForm]=useState({name:"",email:"",phone:"",company:"",message:""});
  const [portalConfig,setPortalConfig]=useState<PortalStore|null>(null);
  useEffect(()=>{const sync=()=>setPortalConfig(loadPortalStore());sync();const event=portalStoreEventName();window.addEventListener(event,sync);return()=>window.removeEventListener(event,sync)},[]);
  useEffect(()=>{const items=Array.from(document.querySelectorAll<HTMLElement>(".v86-reveal"));if(!("IntersectionObserver" in window)){items.forEach(x=>x.classList.add("is-visible"));return}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){(entry.target as HTMLElement).classList.add("is-visible");observer.unobserve(entry.target)}}),{threshold:.14,rootMargin:"0px 0px -8% 0px"});items.forEach(x=>observer.observe(x));return()=>observer.disconnect()},[]);
  const controls=portalConfig?.websiteControls;
  const showCustomerLogin=controls?.customerLoginVisible??true;
  function openInquiry(message=""){setForm(current=>({...current,message:message||current.message}));setInquiryStatus("idle");setInquiryMessage("");setInquiryOpen(true)}
  async function sendInquiry(event:FormEvent<HTMLFormElement>){event.preventDefault();setInquiryStatus("sending");setInquiryMessage("");try{const requirement=[form.company?`Company: ${form.company}`:"",form.message].filter(Boolean).join("\n\n");const result=await submitWebsiteInquiry({name:form.name,phone:form.phone,email:form.email,requirement,source:"Main website V86"});setInquiryStatus("sent");setInquiryMessage(result.message||"Thank you. The INRISHI team will contact you.");setForm({name:"",email:"",phone:"",company:"",message:""})}catch(cause){setInquiryStatus("error");setInquiryMessage(cause instanceof Error?cause.message:"We could not send your request. Please try again.")}}

  return <div className="v86-site-shell">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    {controls?.announcementEnabled&&controls.announcementText&&<div className="v86-announcement">{controls.announcementText}</div>}
    <header className="v86-header"><div className="v86-nav-wrap">
      <a href="#top" className="v86-brand" aria-label="INRISHI home"><img src={inrishiLogo} alt="INRISHI" decoding="async"/></a>
      <nav className="v86-desktop-nav" aria-label="Main navigation"><a href="#products">Products</a><a href="#experience">Experience</a><a href={siteHref("/about-inrishi")}>About</a><a href={siteHref("/industries")}>Industries</a><a href="https://partner.inrishi.in/">Partner</a><a href={siteHref("/contact")}>Contact</a>{showCustomerLogin&&<a href={siteHref("/customer-login")}>Login</a>}</nav>
      <button className="v86-glow-button v86-nav-cta" onClick={()=>openInquiry("I would like a demo and quotation.")}>Book a demo</button>
      <button className="v86-menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?"Close":"Menu"}</button>
    </div>{menuOpen&&<nav className="v86-mobile-nav"><a href="#products" onClick={()=>setMenuOpen(false)}>Products</a><a href="#experience" onClick={()=>setMenuOpen(false)}>Experience</a><a href={siteHref("/about-inrishi")}>About</a><a href={siteHref("/industries")}>Industries</a><a href="https://partner.inrishi.in/">Partner</a><a href={siteHref("/contact")}>Contact</a>{showCustomerLogin&&<a href={siteHref("/customer-login")}>Login</a>}</nav>}</header>

    <main id="main-content" tabIndex={-1}>
      <section id="top" className="v86-hero v86-reveal"><div className="v86-container v86-hero-grid"><div className="v86-hero-copy"><p className="v86-eyebrow">INTELLIGENCE INSIDE.</p><h1>Build. Automate.<br/>Transform.</h1><p className="v86-lead">Websites, CRM, employee systems and AI automation built for businesses moving into the next digital era.</p><div className="v86-actions"><button className="v86-glow-button" onClick={()=>openInquiry("I want to explore INRISHI solutions for my business.")}>Explore solutions</button><a className="v86-quiet-button" href="#products">View products</a></div></div><div className="v86-hero-media"><img src={heroVisual} alt="Futuristic INRISHI digital business architecture" fetchPriority="high" decoding="async"/></div></div></section>

      <section id="products" className="v86-section v86-reveal"><div className="v86-container"><div className="v86-section-intro"><div><p className="v86-eyebrow">01 / PRODUCTS</p><h2>Four systems. One clear foundation.</h2></div><p>Start with what the business needs now. Add the next layer only when it creates real value.</p></div><div className="v86-product-grid">{products.map(product=><a key={product.id} href={siteHref(product.route)} className="v86-product-card"><div className="v86-product-image"><img src={product.visual} alt={`${product.title} visualisation`} loading="lazy" decoding="async"/></div><div className="v86-product-copy"><div><h3>{product.title}</h3><p>{product.text}</p></div><small>{product.price}</small></div></a>)}</div></div></section>

      <section className="v86-section v86-reveal"><div className="v86-container"><div className="v86-section-intro"><div><p className="v86-eyebrow">02 / TRANSFORMATION</p><h2>From scattered work to connected operations.</h2></div><p>INRISHI builds the digital foundation first, then adds automation where it improves speed, clarity and control.</p></div><div className="v86-transform"><div><span>01</span><h3>Traditional</h3><p>Manual follow-up, disconnected information and repeated work.</p></div><div><span>02</span><h3>Digital</h3><p>Website, CRM and employee systems bring the operation into one structured layer.</p></div><div><span>03</span><h3>AI-native</h3><p>Automation and AI support the repetitive work while the business stays in control.</p></div></div></div></section>

      <section id="experience" className="v86-section v86-experience v86-reveal"><div className="v86-container v86-experience-grid"><div className="v86-experience-copy"><p className="v86-eyebrow">03 / EXPERIENCE</p><h2>Beyond conventional software.</h2><p>From premium digital interfaces to immersive and metaverse-grade experiences, the visual layer can grow with the ambition of the business.</p><button className="v86-quiet-button" onClick={()=>openInquiry("I want to discuss an immersive or advanced digital experience.")}>Start a conversation</button></div><div className="v86-experience-media"><img src={experienceVisual} alt="Immersive metaverse-grade digital environment" loading="lazy" decoding="async"/></div></div></section>

      <section className="v86-section v86-reveal"><div className="v86-container"><div className="v86-section-intro"><div><p className="v86-eyebrow">04 / WHY INRISHI</p><h2>Built around the business. Not a fixed template.</h2></div><p>We keep the product simple to use while the engineering underneath can be deeply customised.</p></div><div className="v86-principles"><article><strong>01</strong><h3>Bespoke</h3><p>Design and workflows shaped around the actual requirement.</p></article><article><strong>02</strong><h3>Connected</h3><p>Customer, team and automation systems designed to work together.</p></article><article><strong>03</strong><h3>Measurable</h3><p>SEO, analytics and behaviour insights remain part of the operating loop.</p></article><article><strong>04</strong><h3>Future-ready</h3><p>From practical automation today to advanced digital experiences tomorrow.</p></article></div></div></section>

      <section className="v86-section v86-reveal"><div className="v86-container"><div className="v86-section-intro"><div><p className="v86-eyebrow">05 / BUILT FOR INDIA</p><h2>Technology for businesses that need practical outcomes.</h2></div><p>INRISHI works across growing companies, professional firms, manufacturers, retailers and institutions.</p></div><div className="v86-industry-row">{industries.map(industry=><span key={industry}>{industry}</span>)}</div></div></section>

      <section className="v86-final v86-reveal"><div className="v86-container v86-final-inner"><div><p className="v86-eyebrow">READY WHEN YOU ARE</p><h2>Build the next digital layer of your business.</h2></div><button className="v86-glow-button" onClick={()=>openInquiry("I want to discuss my business requirement with INRISHI.")}>Talk to INRISHI</button></div></section>
    </main>

    <footer className="v86-footer"><div className="v86-container v86-footer-inner"><div><img src={inrishiLogo} alt="INRISHI"/><p>Intelligence inside.</p></div><nav><a href={siteHref("/privacy.html")}>Privacy</a><a href={siteHref("/terms.html")}>Terms</a><a href={siteHref("/partner-terms.html")}>Partner Terms</a><a href={siteHref("/contact")}>Contact</a></nav><small>© {new Date().getFullYear()} INRISHI. All rights reserved.</small></div></footer>

    <Dialog open={inquiryOpen} onOpenChange={setInquiryOpen}><DialogContent className="v86-dialog"><DialogHeader><DialogTitle>Tell us what you want to improve.</DialogTitle><DialogDescription>Share the business requirement. INRISHI will respond with the right product or implementation path.</DialogDescription></DialogHeader><form className="v86-inquiry-form" onSubmit={sendInquiry}><label>Name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Phone<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label><label>Company<input value={form.company} onChange={e=>setForm({...form,company:e.target.value})}/></label><label className="v86-form-wide">Requirement<textarea required rows={5} value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></label><div className="v86-form-wide"><button type="submit" className="v86-glow-button" disabled={inquiryStatus==="sending"}>{inquiryStatus==="sending"?"Sending…":"Send requirement"}</button>{inquiryMessage&&<p className={`v86-form-message ${inquiryStatus}`}>{inquiryMessage}</p>}</div></form></DialogContent></Dialog>
  </div>
}
