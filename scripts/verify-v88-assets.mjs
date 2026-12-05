import fs from "node:fs";
import path from "node:path";
const errors=[];
const roots=["src"];
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p);else if(/\.(?:ts|tsx|css)$/.test(e.name)){const s=fs.readFileSync(p,"utf8");for(const m of s.matchAll(/["']@\/assets\/([^"']+)["']/g)){const target=path.join("src","assets",m[1]);if(!fs.existsSync(target))errors.push(`${p}: missing ${target}`)}}}}
for(const r of roots)if(fs.existsSync(r))walk(r);
if(errors.length){console.error(errors.map(x=>`ERROR: ${x}`).join("\n"));process.exit(1)}
console.log("V88 Main asset-reference gate passed.");
