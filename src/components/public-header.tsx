import { useEffect, useState } from "react";
import { siteHref } from "@/lib/site-path";
import { loadPortalStore, portalStoreEventName } from "@/lib/portal-store";

type PublicHeaderProps = {
  active?: "home" | "products" | "experience" | "work" | "about" | "contact";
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
    <button type="button" className="v87-glow-button v87-nav-cta" onClick={onPrimaryAction}>{primaryLabel}</button>
  ) : (
    <a className="v87-glow-button v87-nav-cta" href={siteHref("/contact")}>{primaryLabel}</a>
  );

  return (
    <header className="v87-header">
      <div className="v87-nav-wrap">
        <a href={siteHref("/")} className="v87-brand-lockup" aria-label="INRISHI home">
          <span className="v87-brand-mark" aria-hidden="true">IR</span>
          <span className="v87-brand-copy"><strong>INRISHI</strong><small>Intelligence inside.</small></span>
        </a>
        <nav className="v87-desktop-nav" aria-label="Main navigation">
          <a className={active === "products" ? "is-active" : undefined} href={siteHref("/#products")}>Products</a>
          <a className={active === "experience" ? "is-active" : undefined} href={siteHref("/#experience")}>Experience</a>
          <a className={active === "work" ? "is-active" : undefined} href={siteHref("/sample-work")}>Work</a>
          <a className={active === "about" ? "is-active" : undefined} href={siteHref("/about-inrishi")}>About</a>
          <a href="https://partner.inrishi.in/">Partner</a>
          <a className={active === "contact" ? "is-active" : undefined} href={siteHref("/contact")}>Contact</a>
          {showLogin && <a href={siteHref("/customer-login")}>Login</a>}
        </nav>
        {cta}
        <button type="button" className="v87-menu-button" aria-expanded={menuOpen} aria-controls="v87-mobile-menu" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? "Close" : "Menu"}</button>
      </div>
      {menuOpen && (
        <nav id="v87-mobile-menu" className="v87-mobile-nav" aria-label="Mobile navigation">
          <a href={siteHref("/#products")} onClick={close}>Products</a>
          <a href={siteHref("/#experience")} onClick={close}>Experience</a>
          <a href={siteHref("/sample-work")} onClick={close}>Work</a>
          <a href={siteHref("/about-inrishi")} onClick={close}>About</a>
          <a href="https://partner.inrishi.in/" onClick={close}>Partner</a>
          <a href={siteHref("/contact")} onClick={close}>Contact</a>
          {showLogin && <a href={siteHref("/customer-login")} onClick={close}>Login</a>}
          <a href={siteHref("/contact")} className="v87-mobile-cta" onClick={close}>{primaryLabel}</a>
        </nav>
      )}
    </header>
  );
}
