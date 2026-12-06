import { createFileRoute } from "@tanstack/react-router";
import { ProductVisual } from "@/components/visual-previews";
import { PublicHeader } from "@/components/public-header";
import { SiteFooter } from "@/components/site-footer";
import { SeoServiceSections } from "@/components/seo-service-sections";
import { siteHref } from "@/lib/site-path";

const faqs = [
  {q:"I need to make a website. What can INRISHI handle?",a:"INRISHI can handle the website from structure and visual design through responsive development, domain and hosting connection, technical SEO, sitemap and robots configuration, analytics, indexing readiness and post-launch refinement."},
  {q:"Is INRISHI a website development company in Hyderabad?",a:"Yes. INRISHI operates from Hyderabad, Telangana and builds business websites for local and wider Indian business requirements."},
  {q:"Is a website-making company the same as a website development company?",a:"Usually, yes. People may search for a website-making company, website design company or website development company when they need a business website. INRISHI covers planning, UI/UX, development, deployment, search foundations, analytics and post-launch refinement rather than only assembling a template."},
  {q:"How do I choose the best website development company in Hyderabad?",a:"Compare real delivered work, responsive quality, technical SEO foundations, ownership and deployment clarity, analytics, post-launch support and whether the team understands the business before designing. INRISHI publishes its work and scope so buyers can evaluate those points directly."},
  {q:"How much does a business website cost at INRISHI?",a:"The standard public website package is ₹25,000 + GST. Larger, multi-site, ecommerce or unusually complex requirements are scoped separately."},
  {q:"Can INRISHI help a website appear in Google and AI search?",a:"Yes. INRISHI can implement the technical and content foundation for search discovery, including crawlability, metadata, structured data, internal linking, image context, sitemap and robots controls. Search engines and AI systems decide rankings and citations, so no fixed position can be guaranteed."},
  {q:"Does INRISHI build only template websites?",a:"No. The design and information architecture are shaped around the business, its audience and conversion path. The objective is a distinctive, maintainable website rather than a generic template-first result."},
  {q:"Will the website work properly on mobile and tablet?",a:"Yes. Website delivery includes responsive hardening across desktop, tablet and mobile layouts, with attention to readable typography, image behaviour, interactions and enquiry paths."},
];

export const Route = createFileRoute("/website-development-company-hyderabad")({
  head: () => ({meta:[
    {title:"Website Development Company in Hyderabad | INRISHI"},
    {name:"description",content:"Need to make a website? INRISHI is a Hyderabad website development company building premium business websites with responsive design, SEO foundations, analytics, domain, hosting and post-launch optimisation."},
    {name:"robots",content:"index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"},
    {property:"og:title",content:"Website Development Company in Hyderabad | INRISHI"},
    {property:"og:description",content:"Premium business websites from Hyderabad: design, development, search foundations, analytics, domain, hosting and post-launch refinement."},
    {property:"og:type",content:"website"},
    {property:"og:url",content:"https://www.inrishi.in/website-development-company-hyderabad"},
    {name:"twitter:card",content:"summary_large_image"},
  ]}),
  component: HyderabadWebsitePage,
});

function HyderabadWebsitePage(){
  const serviceSchema={
    "@context":"https://schema.org",
    "@type":"Service",
    name:"Website Development in Hyderabad",
    serviceType:"Business website design, development and SEO-ready deployment",
    url:"https://www.inrishi.in/website-development-company-hyderabad",
    provider:{"@id":"https://www.inrishi.in/#organization"},
    areaServed:[{"@type":"City",name:"Hyderabad"},{"@type":"State",name:"Telangana"},{"@type":"Country",name:"India"}],
    audience:{"@type":"BusinessAudience",audienceType:"Startups, SMEs, professional services, manufacturers, retailers and traditional businesses"},
    offers:{"@type":"Offer",priceCurrency:"INR",price:"25000",url:"https://www.inrishi.in/website-development-company-hyderabad",priceSpecification:{"@type":"PriceSpecification",priceCurrency:"INR",price:"25000",valueAddedTaxIncluded:false}}
  };
  const faqSchema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(({q,a})=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))};
  const breadcrumb={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[
    {"@type":"ListItem",position:1,name:"INRISHI",item:"https://www.inrishi.in/"},
    {"@type":"ListItem",position:2,name:"Website Development Company in Hyderabad",item:"https://www.inrishi.in/website-development-company-hyderabad"}
  ]};

  return <div className="v88-site-shell v90-service-page v90-service-website v91-hyd-web-page">
    <PublicHeader active="products" primaryLabel="Make my website" />
    <main className="v88-service-main">
      <section className="v88-service-hero v91-local-hero">
        <div>
          <p className="v88-eyebrow">WEBSITE DEVELOPMENT / HYDERABAD</p>
          <h1>Website development company in Hyderabad for businesses that need more than a template.</h1>
          <p>If your search is simply “I need to make a website,” start here. INRISHI designs and builds premium business websites from Hyderabad with the visual quality, responsive engineering, search foundations and measurement layer needed after launch.</p>
          <div className="v91-local-actions"><a className="v88-glow-button" href={siteHref("/contact")}>Discuss my website</a><a className="v88-quiet-button" href={siteHref("/sample-work")}>See live work</a></div>
        </div>
        <ProductVisual kind="website" label="Realistic premium website development workspace with a business website displayed on a laptop" />
      </section>

      <section className="v91-local-proof" aria-label="Website development value proposition">
        <article><span>DESIGN</span><h2>Built around your business.</h2><p>Information architecture, visual identity and page flow begin with what customers need to understand—not with a preselected template.</p></article>
        <article><span>DISCOVERY</span><h2>Built to be found.</h2><p>Technical SEO, crawl paths, metadata, schema, sitemap, robots controls, internal linking and image context are handled as part of the website foundation.</p></article>
        <article><span>MEASUREMENT</span><h2>Built to improve.</h2><p>Analytics and behavioural measurement make the post-launch conversation measurable instead of relying only on appearance.</p></article>
      </section>

      <section className="v88-service-panel v91-local-package">
        <div><p className="v88-eyebrow">STANDARD BUSINESS WEBSITE</p><h2 className="v88-service-panel-title">A complete website-making engagement, not just a set of pages.</h2></div>
        <div className="v91-package-grid">
          {["Business-first page planning","Premium responsive UI/UX","Domain, hosting and deployment","Technical and on-page SEO foundation","Structured data and crawl controls","Analytics and behaviour measurement","Search indexing readiness","Post-launch refinement"].map(item=><div className="v88-service-include" key={item}><span className="v87-list-marker" aria-hidden="true">—</span><span>{item}</span></div>)}
        </div>
        <div className="v91-price-row"><strong>₹25,000 + GST</strong><span>Standard public website package. Complex requirements are scoped separately.</span><a href={siteHref("/contact")}>Start a website conversation →</a></div>
      </section>

      <section className="v91-local-answer" aria-labelledby="why-inrishi-hyderabad">
        <p className="section-kicker">WHY INRISHI / HYDERABAD</p>
        <h2 id="why-inrishi-hyderabad">A website should explain the business before it tries to impress the algorithm.</h2>
        <p>INRISHI operates from Hyderabad and works across India. The search strategy is deliberately tied to useful content, technical clarity and real proof. We do not create hundreds of near-duplicate city pages or repeat the same phrase until the page becomes unreadable. The aim is to give Google, AI search systems and—most importantly—your customer a clear answer about what the business does, where it operates and why the website deserves attention.</p>
        <div className="v91-local-links"><a href={siteHref("/services/website-design")}>Website development service</a><a href={siteHref("/sample-work")}>Live INRISHI work</a><a href={siteHref("/about-inrishi")}>About INRISHI</a><a href={siteHref("/contact")}>Contact Hyderabad team</a></div>
      </section>

      <SeoServiceSections
        audience={["Hyderabad startups building their first serious business website","SMEs replacing an outdated or non-responsive site","Professional services that need stronger trust and enquiries","Manufacturers and retailers that need clear service or product discovery","Traditional businesses moving from referrals and social media to owned digital presence"]}
        replaces={["Generic template-only websites","Social-media-only business presence","Slow or broken mobile experiences","Pages with no search structure or crawl strategy","Unmeasured websites with no analytics or enquiry path"]}
        outcomes={["Stronger local and national business credibility","Clearer Google and AI-search understanding of the business","Better mobile and tablet experience","More measurable enquiry paths","A maintainable foundation for future SEO and content growth"]}
        questions={faqs}
        related={[{href:"/services/website-design",label:"Website development service"},{href:"/sample-work",label:"Live website work"},{href:"/services/ai-business-transformation",label:"AI automation"}]}
      />
    </main>
    <SiteFooter/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(serviceSchema)}} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumb)}} />
  </div>;
}
