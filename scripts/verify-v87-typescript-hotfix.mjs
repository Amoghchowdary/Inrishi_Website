import fs from "node:fs";
const src=fs.readFileSync("src/components/admin-workspace.tsx","utf8");
const fail=m=>{console.error("ERROR:",m);process.exit(1)};
if(!src.includes("override state={failed:false}"))fail("Admin error boundary override state modifier missing");
if(!src.includes("override componentDidUpdate"))fail("Admin error boundary componentDidUpdate override missing");
if(!src.includes("override render()"))fail("Admin error boundary render override missing");
if(!src.includes("function ServicesAdmin("))fail("ServicesAdmin implementation missing");
if(!src.includes("function ServiceCard("))fail("ServiceCard implementation missing");
console.log("V87 TypeScript hotfix gate passed.");
