import type { ReactNode } from "react";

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

  return <div className={`v88-product-visual v88-product-${kind}`} role="img" aria-label={label || `${kind} software visualisation`}>
    <div className="v88-visual-grid"/>
    {kind === "website" && <>
      <div className="v88-device"><div className="v88-device-top"><i/><i/><i/></div><div className="v88-site-hero"/><div className="v88-site-copy"><b/><span/><span/></div><div className="v88-site-cards"><i/><i/><i/></div></div>
      <div className="v88-glass-sheet v88-sheet-1"/><div className="v88-glass-sheet v88-sheet-2"/>
    </>}
    {kind === "crm" && <>
      <div className="v88-dashboard"><div className="v88-dashboard-top"/><div className="v88-dashboard-grid"><div className="v88-chart"><Lines/><Bars/></div><div className="v88-pipeline"><i/><i/><i/><i/></div></div></div>
      <div className="v88-floating-metric"><strong>+</strong><span/></div>
    </>}
    {kind === "ems" && <>
      <div className="v88-dashboard v88-ems-board"><div className="v88-dashboard-top"/><div className="v88-ems-layout"><div className="v88-calendar">{Array.from({length:20}).map((_,i)=><i key={i} className={i===7||i===12||i===18?"is-on":""}/>)}</div><div className="v88-task-stack"><span/><span/><span/><span/></div></div></div>
    </>}
    {kind === "ai" && <>
      <div className="v88-ai-core"><i/><i/><i/></div>
      <div className="v88-ai-node n1"/><div className="v88-ai-node n2"/><div className="v88-ai-node n3"/><div className="v88-ai-node n4"/>
      <div className="v88-ai-link l1"/><div className="v88-ai-link l2"/><div className="v88-ai-link l3"/><div className="v88-ai-link l4"/>
    </>}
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
