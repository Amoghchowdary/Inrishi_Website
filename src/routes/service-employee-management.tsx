import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { PublicHeader } from "@/components/public-header";
import { ProductVisual } from "@/components/visual-previews";
import { SeoServiceSections } from "@/components/seo-service-sections";
import { siteHref } from "@/lib/site-path";

export const Route=createFileRoute("/services/employee-management")({head:()=>({meta:[
  {title:"Employee Management Software for Indian Businesses | INRISHI"},
  {name:"description",content:"INRISHI employee management software helps Indian businesses organise employee records, attendance, leave, onboarding, documents, requests, approvals and role-based access."},
  {name:"robots",content:"index,follow,max-image-preview:large,max-snippet:-1"},
]}),component:Page});

function Page(){
  const includes=["Employee profiles and records","Attendance and leave","Onboarding and documents","Requests and approvals","Payroll-support information","Employee and manager access"];
  return <div className="v88-site-shell v90-service-page v90-service-ems"><PublicHeader active="products"/><main className="v88-service-main"><section className="v88-service-hero"><div><p className="v88-eyebrow">INRISHI / EMPLOYEE MANAGEMENT</p><h1>Give growing teams one clear employee operating system</h1><p>Organise employee records, attendance, leave, onboarding, documents and approvals in one controlled system instead of scattered sheets, registers and messages.</p></div><ProductVisual kind="ems" label="Give growing teams one clear employee operating system visualisation"/></section><section className="v88-service-panel"><h2 className="v88-service-panel-title">What the employee system can include</h2><div className="v88-service-includes">{includes.map(x=><div key={x} className="v88-service-include"><span className="v87-list-marker" aria-hidden="true">—</span><span>{x}</span></div>)}</div><p className="v88-service-note">The final EMS workflow is configured around employee roles, attendance rules, approvals, reporting needs and the operating structure of the organisation.</p></section>
  <SeoServiceSections
    audience={["Startups building formal people operations","SMEs with attendance and leave complexity","Manufacturers with shift-based employee records","Retail or multi-team businesses","Colleges, institutions and traditional businesses moving away from manual registers"]}
    replaces={["Attendance registers and separate spreadsheets","Leave requests through calls or chat","Scattered employee documents","Manual approval chains","Repeated HR status questions"]}
    outcomes={["One source of truth for employee records","Faster leave and approval handling","Clear role-based access","Less manual reconciliation","Better operational visibility for management"]}
    questions={[
      {q:"Is this an HRMS or employee management system?",a:"INRISHI configures the system around the required employee operations. It can include records, attendance, leave, documents, approvals, employee access and reporting without forcing unnecessary modules."},
      {q:"Can attendance and leave rules be customised?",a:"Yes. Rules, roles, approval flows and reporting can be configured around the organisation's working model and policies."},
      {q:"Can employees get their own access?",a:"Employee and manager access can be included with role-based visibility depending on the project scope."},
      {q:"What is the starting price?",a:"Employee Management starts from ₹15,000 + GST. Final pricing depends on modules, users, rules, integrations and customisation."},
    ]}
    related={[{href:"/services/crm",label:"CRM software"},{href:"/services/ai-business-transformation",label:"AI automation"}]}
  /></main><SiteFooter/></div>;
}
