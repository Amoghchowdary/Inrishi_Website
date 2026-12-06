import { useEffect, useState } from "react";
import { siteHref } from "@/lib/site-path";
import { loadPortalStore, portalStoreEventName } from "@/lib/portal-store";
import inrishiMark from "@/assets/inrishi-public-logo.webp";

type PublicHeaderProps = {
  active?: "home" | "products" | "experience" | "about" | "contact";
  onPrimaryAction?: () => void;
  primaryLabel?: string;
};

export function PublicHeader({ active = "home", onPrimaryAction, primaryLabel = "Book a demo" }: PublicHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(true);

  useEffect(() => {
    const sync = () => setShowLogin(loadPortalStore().websiteControls.customerLoginVisible);
    sync();
    const event = portalStoreEventName();
    window.addEventListener(event, sync);
    return () => window.removeEventListener(event, sync);
  }, []);

  const close = () => setMenuOpen(false);
  const cta = onPrimaryAction ? (
    <button type="button" className="v88-glow-button v88-nav-cta" onClick={onPrimaryAction}>{primaryLabel}</button>
  ) : (
    <a className="v88-glow-button v88-nav-cta" href={siteHref("/contact")}>{primaryLabel}</a>
  );

  const nav = <>
    <a className={active === "products" ? "is-active" : undefined} href={siteHref("/services")}>Products</a>
    <a className={active === "experience" ? "is-active" : undefined} href={siteHref("/sample-work")}>Experience</a>
    <a className={active === "about" ? "is-active" : undefined} href={siteHref("/about-inrishi")}>About</a>
    <a href="https://partner.inrishi.in/">Partner</a>
    <a className={active === "contact" ? "is-active" : undefined} href={siteHref("/contact")}>Contact</a>
    {showLogin && <a href={siteHref("/customer-login")}>Login</a>}
  </>;

  return <header className="v88-header">
    <div className="v88-nav-wrap">
      <a href={siteHref("/")} className="v88-brand-lockup" aria-label="INRISHI home">
        <img className="v90-brand-mark-image" src={inrishiMark} alt="" aria-hidden="true"/>
        <span className="v88-brand-copy"><strong>INRISHI</strong><small>Intelligence inside.</small></span>
      </a>
      <nav className="v88-desktop-nav" aria-label="Main navigation">{nav}</nav>
      {cta}
      <button type="button" className="v88-menu-button" aria-expanded={menuOpen} aria-controls="v88-mobile-menu" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? "Close" : "Menu"}</button>
    </div>
    {menuOpen && <nav id="v88-mobile-menu" className="v88-mobile-nav" aria-label="Mobile navigation" onClick={close}>{nav}<a href={siteHref("/contact")} className="v88-mobile-cta">{primaryLabel}</a></nav>}
  </header>;
}
