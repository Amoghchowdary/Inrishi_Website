import { useEffect, useState } from "react";
import { loadPortalStore, portalStoreEventName } from "@/lib/portal-store";
import { siteHref } from "@/lib/site-path";

const office = "Plot No. 76, Road No. 9, Sumashaila Township, Isnapur, Patancheru, Hyderabad, Telangana 502307, India";

export function SiteFooter() {
  const [showLogin, setShowLogin] = useState(true);
  useEffect(() => {
    const sync = () => setShowLogin(loadPortalStore().websiteControls.customerLoginVisible);
    sync();
    const event = portalStoreEventName();
    window.addEventListener(event, sync);
    return () => window.removeEventListener(event, sync);
  }, []);

  return (
    <footer className="v87-premium-footer">
      <div className="v87-footer-glow" aria-hidden="true" />
      <div className="v87-footer-wrap">
        <div className="v87-footer-lead">
          <a href={siteHref("/")} className="v87-brand-lockup" aria-label="INRISHI home">
            <span className="v87-brand-mark" aria-hidden="true">IR</span>
            <span className="v87-brand-copy"><strong>INRISHI</strong><small>Intelligence inside.</small></span>
          </a>
          <h2>Digital systems built around real business work.</h2>
          <p>Websites, CRM, employee management and practical AI automation—designed, implemented and refined as one connected digital layer.</p>
          <a href={siteHref("/contact")} className="v87-glow-button">Start a conversation</a>
        </div>
        <div className="v87-footer-columns">
          <section><h3>Solutions</h3><a href={siteHref("/services/website-design")}>Business Websites</a><a href={siteHref("/services/crm")}>CRM</a><a href={siteHref("/services/employee-management")}>Employee Management</a><a href={siteHref("/services/ai-business-transformation")}>AI Automation</a></section>
          <section><h3>Explore</h3><a href={siteHref("/services")}>Products</a><a href={siteHref("/sample-work")}>Work</a><a href={siteHref("/about-inrishi")}>About INRISHI</a><a href="https://partner.inrishi.in/">Partner Network</a>{showLogin && <a href={siteHref("/customer-login")}>Customer Login</a>}</section>
          <section><h3>Contact</h3><a href="tel:+918341889762">+91 83418 89762</a><a href={siteHref("/contact")}>Send a requirement</a><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office)}`} target="_blank" rel="noreferrer">Hyderabad, Telangana</a></section>
          <section><h3>Legal</h3><a href={siteHref("/privacy.html")}>Privacy Policy</a><a href={siteHref("/terms.html")}>Terms of Use</a><a href={siteHref("/partner-terms.html")}>Partner Terms</a></section>
        </div>
      </div>
      <div className="v87-footer-bottom"><span>© {new Date().getFullYear()} INRISHI. All rights reserved.</span><span>AI software for Indian businesses.</span></div>
    </footer>
  );
}
