import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { PublicHeader } from "@/components/public-header";
import { ProductVisual } from "@/components/visual-previews";
import { SeoServiceSections } from "@/components/seo-service-sections";
import { siteHref } from "@/lib/site-path";

export const Route=createFileRoute("/services/crm")({head:()=>({meta:[
  {title:"CRM Software for SMEs & Indian Businesses | INRISHI"},
  {name:"description",content:"INRISHI CRM software helps SMEs and growing Indian businesses manage leads, calls, messages, follow-ups, customer history, sales stages and team visibility in one configurable workflow."},
  {name:"robots",content:"index,follow,max-image-preview:large,max-snippet:-1"},
]}),component:Page});

function Page(){
  const includes=["Lead capture and assignment","Custom sales stages","Follow-up reminders and tasks","Customer conversation history","Proposal and conversion flow","Sales dashboards and reporting"];
  return <div className="v88-site-shell v90-service-page v90-service-crm"><PublicHeader active="products"/><main className="v88-service-main"><section className="v88-service-hero"><div><p className="v88-eyebrow">INRISHI / CRM SOFTWARE</p><h1>Keep every lead, follow-up and customer conversation visible</h1><p>INRISHI CRM brings leads, calls, messages, follow-ups and customer history into one configurable workflow so the team knows what happened, who owns the next action and where the opportunity stands.</p></div><ProductVisual kind="crm" label="Keep every lead, follow-up and customer conversation visible visualisation"/></section><section className="v88-service-panel"><h2 className="v88-service-panel-title">What INRISHI CRM can include</h2><div className="v88-service-includes">{includes.map(x=><div key={x} className="v88-service-include"><span className="v87-list-marker" aria-hidden="true">—</span><span>{x}</span></div>)}</div><p className="v88-service-note">CRM scope, integrations, user roles and commercial terms are confirmed after INRISHI studies the actual sales and customer workflow.</p></section>
  <SeoServiceSections
    audience={["SMEs and growing sales teams","CA firms and professional-service businesses","Manufacturers and distributors managing B2B enquiries","Retail and service businesses with repeat follow-up","Teams moving away from spreadsheets and personal call notes"]}
    replaces={["Scattered lead spreadsheets","Untracked WhatsApp or phone follow-ups","Personal notebooks and reminder lists","Disconnected customer histories","Manual handover between salespeople"]}
    outcomes={["Clear ownership of every lead","Faster follow-up and fewer missed enquiries","Shared customer history across the team","More predictable sales-stage visibility","Cleaner reporting for management"]}
    questions={[
      {q:"Can INRISHI CRM be customised?",a:"Yes. Fields, sales stages, roles, dashboards and workflow rules can be configured around the business process rather than forcing a fixed template."},
      {q:"Does the CRM support calls and messages?",a:"The CRM can be configured around calling-agent workflows, incoming messages, replies, customer conversations and follow-up actions based on the implementation scope."},
      {q:"Is INRISHI CRM suitable for small businesses?",a:"Yes. The system can start with a focused lead and follow-up workflow and expand as the team and process become more complex."},
      {q:"What does CRM implementation cost?",a:"The public starting price is from ₹15,000 + GST. Final scope depends on users, workflows, integrations and customisation requirements."},
    ]}
    related={[{href:"/services/ai-business-transformation",label:"AI automation"},{href:"/services/website-design",label:"Business websites"}]}
  /></main><SiteFooter/></div>;
}
