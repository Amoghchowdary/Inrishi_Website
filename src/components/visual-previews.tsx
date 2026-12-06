import type { ReactNode } from "react";
import websiteVisual from "@/assets/v90-product-website.webp";
import crmVisual from "@/assets/v90-product-crm.webp";
import emsVisual from "@/assets/v90-product-ems.webp";
import aiVisual from "@/assets/v90-product-ai.webp";

export type ProductVisualKind = "system" | "website" | "crm" | "ems" | "ai";

function Bars(){return <div className="v88-bars" aria-hidden="true"><i/><i/><i/><i/><i/></div>}
function Lines(){return <div className="v88-lines" aria-hidden="true"><i/><i/><i/></div>}

export function ProductVisual({ kind, label }: { kind: ProductVisualKind; label?: string }) {
  if(kind === "system") return <div className="v88-system-visual" role="img" aria-label={label || "Connected INRISHI business software visualisation"}>
    <div className="v88-system-glow"/>
    <div className="v88-system-building v88-system-building-a"/>
    <div className="v88-system-building v88-system-building-b"/>
    <div className="v88-system-core"><span/><span/><span/></div>
    <div className="v88-system-panel v88-system-panel-a"><Bars/></div>
    <div className="v88-system-panel v88-system-panel-b"><Lines/></div>
    <div className="v88-system-floor"/>
  </div>;

  const productImages = { website: websiteVisual, crm: crmVisual, ems: emsVisual, ai: aiVisual } as const;
  const productAlt = {
    website: "Premium business website development workspace by INRISHI in Hyderabad",
    crm: "CRM sales and customer pipeline system dashboard by INRISHI",
    ems: "Employee management system dashboard for attendance records and approvals by INRISHI",
    ai: "Connected AI automation workflow system linking business tools and data by INRISHI",
  } as const;
  return <div className={`v90-product-photo v90-product-photo-${kind}`}>
    <img src={productImages[kind]} alt={label || productAlt[kind]} loading="lazy" decoding="async"/>
    <span className="v90-product-photo-shade" aria-hidden="true"/>
    <span className="v90-product-photo-glow" aria-hidden="true"/>
  </div>;
}

export function LiveProjectPreview({url,domain,name}:{url:string;domain:string;name:string}){
  return <div className="v89-live-project-preview" aria-label={`${name} live website preview`}>
    <div className="v89-live-browser"><span/><span/><span/><small>{domain}</small><b>LIVE</b></div>
    <div className="v89-live-fallback"><strong>{name}</strong><span>{domain}</span></div>
    <div className="v89-live-frame-wrap">
      <iframe src={url} title={`${name} live website`} loading="lazy" tabIndex={-1} aria-hidden="true" sandbox="allow-scripts allow-same-origin"/>
    </div>
    <div className="v89-live-shade"/>
  </div>;
}

export function PageVisual({children}:{children?:ReactNode}){
  return <div className="v88-page-visual" aria-hidden={children?undefined:true}>
    <ProductVisual kind="system" />{children}
  </div>
}
