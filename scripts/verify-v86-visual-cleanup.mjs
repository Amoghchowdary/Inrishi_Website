import fs from "node:fs";
import path from "node:path";

const errors=[];
const forbidden=/\b(?:galaxy|cosmic)\b/i;
function walk(dir){
  for(const ent of fs.readdirSync(dir,{withFileTypes:true})){
    const full=path.join(dir,ent.name);
    if(ent.isDirectory()) walk(full);
    else if(/\.(?:css|ts|tsx)$/i.test(ent.name)){
      const text=fs.readFileSync(full,"utf8");
      if(forbidden.test(text)) errors.push(`${full} still contains retired galaxy/cosmic source definitions.`);
    }
  }
}
walk("src");
for(const rel of ["src/components/cosmic-environment.tsx","src/assets/v38-cosmic-reference.jpg","src/assets/real-galaxy.png"]){
  if(fs.existsSync(rel)) errors.push(`${rel} must not exist in V86.`);
}
if(errors.length){console.error(errors.map(e=>`ERROR: ${e}`).join("\n"));process.exit(1)}
console.log("V86 visual cleanup gate passed: retired galaxy/cosmic source definitions are absent.");
