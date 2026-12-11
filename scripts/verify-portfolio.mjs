import fs from 'node:fs';import assert from 'node:assert/strict';
const dir='cinematic/assets/portfolio/',manifest=JSON.parse(fs.readFileSync(dir+'manifest.json','utf8'));
for(const id of ['kathanika','sarksh','incentify']){const x=manifest[id];assert(x?.file===id+'.png',`Required homepage capture missing: ${id}. See capture-report.json; no fake portfolio screenshot will be published.`);const b=fs.readFileSync(dir+x.file);assert(b.length>16000&&b.readUInt32BE(16)>=1440&&b.readUInt32BE(20)>=900,`Invalid screenshot: ${id}`);}
console.log('PASS: Kathanika, SARKSH GROW and Incentify genuine homepage captures available.');
