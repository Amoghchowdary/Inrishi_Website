import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { PublicHeader } from "@/components/public-header";
import { ProductVisual } from "@/components/visual-previews";
import { SeoServiceSections } from "@/components/seo-service-sections";
import { siteHref } from "@/lib/site-path";

export const Route=createFileRoute("/services/website-design")({head:()=>({meta:[
  {title:"Website Development Company Hyderabad & India | INRISHI"},
  {name:"description",content:"INRISHI builds premium responsive business websites from Hyderabad for businesses across India, with domain, hosting, technical SEO, on-page SEO, structured data, analytics and indexing readiness."},
  {name:"robots",content:"index,follow,max-image-preview:large,max-snippet:-1"},
]}),component:Page});

function Page(){
  const includes=["Page planning and visual design","Responsive development","Domain, hosting and deployment connection","On-page and technical SEO setup","Sitemap, robots and indexing readiness","Analytics, performance and mobile checks"];
  return <div className="v88-site-shell v90-service-page v90-service-website"><PublicHeader active="products"/><main className="v88-service-main"><section className="v88-service-hero"><div><p className="v88-eyebrow">INRISHI / BUSINESS WEBSITE DEVELOPMENT</p><h1>Premium business websites built in Hyderabad for trust, enquiries and search discovery</h1><p>A responsive business website should do more than look polished. From Hyderabad, INRISHI plans structure, content, search foundations, analytics and enquiry paths as one connected experience for businesses that need a serious digital presence.</p></div><ProductVisual kind="website" label="Business websites built for trust, enquiries and search discovery visualisation"/></section><section className="v88-service-panel"><h2 className="v88-service-panel-title">What the website engagement can include</h2><div className="v88-service-includes">{includes.map(x=><div key={x} className="v88-service-include"><span className="v87-list-marker" aria-hidden="true">—</span><span>{x}</span></div>)}</div><p className="v88-service-note">Search visibility depends on competition, site quality, content, authority, crawl/indexing signals and time. INRISHI implements search-readiness and ongoing improvement; no fixed ranking is promised.</p></section>
  <SeoServiceSections
    audience={["Startups that need a credible public presence","SMEs whose current website does not generate trust or enquiries","Traditional businesses moving online","Professional services and CA firms","Manufacturers and retailers that need product/service discovery"]}
    replaces={["Outdated or non-responsive websites","Social-media-only business presence","Unclear service pages","Missing analytics and conversion tracking","Weak metadata, crawl paths and indexing signals"]}
    outcomes={["Stronger business credibility","Clearer service and product discovery","Better mobile usability","Cleaner search-engine crawlability","More measurable enquiry and acquisition paths"]}
    questions={[
      {q:"Does INRISHI include SEO with website development?",a:"Yes. The website package can include on-page SEO, technical search readiness, structured metadata, sitemap and robots configuration, indexing support, analytics and post-launch review."},
      {q:"Does INRISHI guarantee first-page rankings?",a:"No. Search rankings are controlled by search engines and depend on competition, authority, relevance, content and many external factors. INRISHI improves the technical and content foundation and monitors opportunities."},
      {q:"Is domain and hosting included?",a:"The standard website package can include domain, hosting, cloud server setup and deployment based on the agreed scope."},
      {q:"What is the public website package price?",a:"The standard public website package is ₹25,000 + GST, with ₹1,500 annual maintenance. Enterprise or multi-site requirements are quoted separately."},
    ]}
    related={[{href:"/website-development-company-hyderabad",label:"Website development in Hyderabad"},{href:"/services/ai-business-transformation",label:"AI automation"},{href:"/services/crm",label:"CRM software"}]}
  /></main><SiteFooter/></div>;
}
