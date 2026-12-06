import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { PublicHeader } from "@/components/public-header";
import { ProductVisual } from "@/components/visual-previews";
import { SeoServiceSections } from "@/components/seo-service-sections";
import { siteHref } from "@/lib/site-path";

export const Route=createFileRoute("/services/ai-business-transformation")({head:()=>({meta:[
  {title:"AI Automation Company in India | Business Workflow Automation | INRISHI"},
  {name:"description",content:"INRISHI builds practical AI automation for Indian businesses: customer support automation, document generation, internal workflows, approvals, notifications and business assistants."},
  {name:"robots",content:"index,follow,max-image-preview:large,max-snippet:-1"},
]}),component:Page});

function Page(){
  const includes=["Process and workflow study","Customer support automation","Document generation","Approval and notification flows","AI assistants and internal workflows","Testing, handover and improvement support"];
  return <div className="v88-site-shell v90-service-page v90-service-ai"><PublicHeader active="products"/><main className="v88-service-main"><section className="v88-service-hero"><div><p className="v88-eyebrow">INRISHI / AI AUTOMATION</p><h1>Automate the repeated work—not the judgment that matters</h1><p>INRISHI studies the current process first, then applies AI and workflow automation to support, documents, routing, notifications and repeatable internal work while people retain control of decisions.</p></div><ProductVisual kind="ai" label="Automate the repeated work—not the judgment that matters visualisation"/></section><section className="v88-service-panel"><h2 className="v88-service-panel-title">What AI automation can include</h2><div className="v88-service-includes">{includes.map(x=><div key={x} className="v88-service-include"><span className="v87-list-marker" aria-hidden="true">—</span><span>{x}</span></div>)}</div><p className="v88-service-note">Automation is scoped after INRISHI studies the current process, data, approvals, exception handling and human decision points. We do not automate a process simply because AI can be added to it.</p></section>
  <SeoServiceSections
    audience={["Businesses with repetitive customer-support questions","Teams preparing the same documents repeatedly","Operations with approval and notification bottlenecks","Traditional businesses moving from manual coordination to digital workflows","Companies that need AI integrated into an existing CRM, website or internal process"]}
    replaces={["Repeated copy-paste and document preparation","Manual routing of routine requests","Repeated status updates and notifications","Basic repetitive support work","Disconnected process handoffs"]}
    outcomes={["Lower repetitive workload","Faster response and document turnaround","More consistent internal workflows","Clearer escalation to people when judgment is required","Practical AI adoption tied to measurable operating work"]}
    questions={[
      {q:"What is AI automation for a business?",a:"It is the use of AI and workflow logic to handle repeatable tasks such as support responses, document preparation, routing, notifications and structured internal processes while preserving human control where judgment is needed."},
      {q:"Does INRISHI build AI agents?",a:"Yes, when an agent is appropriate to the workflow. The implementation can include business assistants, tool-connected agents and controlled automated actions based on the approved scope."},
      {q:"Can AI automation work with an existing CRM or website?",a:"Yes. INRISHI can design automation around existing systems when suitable integrations and data access are available."},
      {q:"How is AI automation priced?",a:"AI automation is quoted after process study because complexity depends on workflow steps, integrations, data, controls, testing and support requirements."},
    ]}
    related={[{href:"/services/crm",label:"CRM software"},{href:"/services/employee-management",label:"Employee management"}]}
  /></main><SiteFooter/></div>;
}
