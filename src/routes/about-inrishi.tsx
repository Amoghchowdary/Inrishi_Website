import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { PublicHeader } from "@/components/public-header";
import { ProductVisual } from "@/components/visual-previews";
import { siteHref } from "@/lib/site-path";

export const Route=createFileRoute("/about-inrishi")({head:()=>({meta:[
  {title:"About INRISHI PRIVATE LIMITED | Business Software & AI"},
  {name:"description",content:"INRISHI PRIVATE LIMITED builds business websites, CRM, employee-management systems and practical AI automation around real operating workflows."},
  {name:"robots",content:"index,follow,max-image-preview:large,max-snippet:-1"},
]}),component:Page});

function Page(){return <div className="v88-site-shell"><PublicHeader active="about"/><main className="v88-page-main">
  <section className="v88-page-split"><div><p className="v88-eyebrow">ABOUT INRISHI</p><h1>We build the digital operating layer around the business.</h1><p>INRISHI PRIVATE LIMITED is an India-based software company focused on practical business systems: websites, CRM, employee management and AI automation.</p><p>We begin with the workflow, the people using it and the business objective. The technology comes after that.</p><div className="v88-actions"><a href={siteHref("/sample-work")} className="v88-glow-button">See our experience</a><a href={siteHref("/contact")} className="v88-quiet-button">Discuss a requirement</a></div></div><ProductVisual kind="system" label="INRISHI connected business system visualisation"/></section>
  <section className="v88-about-grid"><article><span>01</span><h2>Business-first</h2><p>We study the current work before deciding what should be digitised, connected or automated.</p></article><article><span>02</span><h2>Custom where needed</h2><p>Fields, roles, workflows, interfaces and integrations can be shaped around the actual operating model.</p></article><article><span>03</span><h2>Built to improve</h2><p>Launch is not the finish line. Analytics, search behaviour and real usage inform the next iteration.</p></article></section>
  <section className="v88-about-statement"><p className="v88-eyebrow">WHAT WE BUILD</p><h2>Clearer systems for customers, teams and everyday operations.</h2><div><a href={siteHref("/services/website-design")}>Business Websites</a><a href={siteHref("/services/crm")}>CRM</a><a href={siteHref("/services/employee-management")}>Employee Management</a><a href={siteHref("/services/ai-business-transformation")}>AI Automation</a></div></section>

  <section className="v88-about-contact"><div><p className="v88-eyebrow">REGISTERED OFFICE</p><h2>Hyderabad, Telangana.</h2><p>Plot No. 76, Road No. 9, Sumashaila Township, Isnapur, Patancheru, Hyderabad, Telangana 502307, India.</p></div><a href="tel:+918341889762" className="v88-quiet-button">+91 83418 89762</a></section></main><SiteFooter/></div>}
