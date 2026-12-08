import fs from "node:fs";
const e=[];const need=(ok,msg)=>{if(!ok)e.push(msg)};
const admin=fs.readFileSync("src/components/admin-workspace.tsx","utf8");
const control=fs.readFileSync("src/services/admin-control.ts","utf8");
const store=fs.readFileSync("src/lib/portal-store.ts","utf8");
const styles=fs.readFileSync("src/styles.css","utf8");
need(admin.includes("normalizeAdminSnapshot"),"Admin snapshot normalizer missing.");
need(admin.includes("normalizePortalStore"),"Admin store normalizer missing.");
need(admin.includes("AdminSectionBoundary"),"Admin per-section error boundary missing.");
need(admin.includes("getAdminControlSnapshotFn(tab)"),"Admin section-scoped snapshot loading missing.");
need(admin.includes("(snapshot.store.partners??[]).filter"),"Admin Partners must tolerate missing partner arrays.");
need(admin.includes("(snapshot.partnerServiceAccess??[]).filter"),"Admin Partner service access must tolerate missing data.");
need(control.includes("{section}"),"Admin control service must send section scope.");
need(store.includes("export function normalizePortalStore"),"Portal store normalizer export missing.");
need(styles.includes(".v87-section-heading{")&&styles.includes(".v87-workspace .workspace-panel{overflow-wrap:anywhere;}"),"V90 portal refinish styles missing.");
if(e.length){console.error(e.map(x=>`ERROR: ${x}`).join("\n"));process.exit(1)}
console.log("V90 Main/Admin portal production gate passed.");
