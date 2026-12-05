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

export type ProjectTheme = "kathanika" | "sarksh" | "incentify" | "surya";

const previewData: Record<ProjectTheme,{brand:string,kicker:string,headline:string,footer:string}> = {
  kathanika:{brand:"Kathanika Media",kicker:"MEDIA · CONTENT · DISTRIBUTION",headline:"Building the next generation of media.",footer:"Editorial website · Hyderabad"},
  sarksh:{brand:"SARKSH GROW",kicker:"FINTECH · PRODUCT EXPERIENCE",headline:"Markets move. Build with clarity.",footer:"Financial product website · Hyderabad"},
  incentify:{brand:"Incentify",kicker:"ERP · BUSINESS SYSTEMS",headline:"Operations, brought into one system.",footer:"Business software product experience"},
  surya:{brand:"Surya Survey Solutions",kicker:"SURVEYING · ENGINEERING",headline:"Precision in every measurement.",footer:"Professional services website"},
};

export function ProjectPreview({theme}:{theme:ProjectTheme}){
  const x=previewData[theme];
  return <div className={`v88-project-preview theme-${theme}`} aria-label={`${x.brand} website preview`}>
    <div className="v88-preview-browser"><span/><span/><span/><small>{theme === "kathanika" ? "kathanika.in" : theme === "sarksh" ? "sarksh.in" : theme === "incentify" ? "incentify.in" : "suryasurveysolutions.in"}</small></div>
    <div className="v88-preview-body">
      <p>{x.kicker}</p><h3>{x.headline}</h3>
      <div className="v88-preview-lines"><i/><i/><i/></div>
      <div className="v88-preview-ui">
        <span/><span/><span/>
      </div>
      <footer>{x.brand}<small>{x.footer}</small></footer>
    </div>
  </div>
}

export function PageVisual({children}:{children?:ReactNode}){
  return <div className="v88-page-visual" aria-hidden={children?undefined:true}>
    <ProductVisual kind="system" />{children}
  </div>
}
