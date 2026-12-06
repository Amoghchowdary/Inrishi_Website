import { useEffect, useState } from "react";
import { loadPortalStore, portalStoreEventName } from "@/lib/portal-store";
import { siteHref } from "@/lib/site-path";
import inrishiMark from "@/assets/inrishi-public-logo.webp";

export function SiteFooter() {
  const [showLogin, setShowLogin] = useState(true);
  useEffect(() => {
    const sync = () => setShowLogin(loadPortalStore().websiteControls.customerLoginVisible);
    sync();
    const event = portalStoreEventName();
    window.addEventListener(event, sync);
    return () => window.removeEventListener(event, sync);
  }, []);

  return <footer className="v88-footer">
    <div className="v88-footer-cta"><div><p>Every business has a next chapter.</p><h2>Tell us where you are today. We will help shape what comes next.</h2></div><a className="v88-glow-button" href={siteHref("/contact")}>Tell us your story</a></div>
    <div className="v88-footer-main">
      <div className="v88-footer-brand"><a href={siteHref("/")} className="v88-brand-lockup"><img className="v90-brand-mark-image" src={inrishiMark} alt="" aria-hidden="true"/><span className="v88-brand-copy"><strong>INRISHI</strong><small>Intelligence inside.</small></span></a><p>The art of storytelling, translated into useful digital experiences and business systems.</p></div>
      <nav><h3>Products</h3><a href={siteHref("/website-development-company-hyderabad")}>Website Development Hyderabad</a><a href={siteHref("/services/website-design")}>Business Websites</a><a href={siteHref("/services/crm")}>CRM</a><a href={siteHref("/services/employee-management")}>Employee Management</a><a href={siteHref("/services/ai-business-transformation")}>AI Automation</a></nav>
      <nav><h3>Company</h3><a href={siteHref("/sample-work")}>Experience</a><a href={siteHref("/about-inrishi")}>About</a><a href="https://partner.inrishi.in/">Partner Network</a><a href={siteHref("/contact")}>Contact</a>{showLogin&&<a href={siteHref("/customer-login")}>Customer Login</a>}</nav>
      <nav><h3>Legal</h3><a href={siteHref("/privacy.html")}>Privacy Policy</a><a href={siteHref("/terms.html")}>Terms of Use</a><a href={siteHref("/partner-terms.html")}>Partner Terms</a><a href="tel:+918341889762">+91 83418 89762</a></nav>
    </div>
    <div className="v88-footer-bottom"><span>© {new Date().getFullYear()} INRISHI. All rights reserved.</span><span>Hyderabad · Telangana · India</span></div>
  </footer>;
}
