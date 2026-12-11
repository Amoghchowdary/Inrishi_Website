// V116: genuine homepage screenshots. Never substitute mockups for completed client work.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url)),out=path.join(root,'assets','portfolio');
const entries=JSON.parse(fs.readFileSync(path.join(root,'portfolio.json'),'utf8'));fs.mkdirSync(out,{recursive:true});
const manifestPath=path.join(out,'manifest.json');let manifest={};try{manifest=JSON.parse(fs.readFileSync(manifestPath,'utf8'))}catch{}
const isPNG=b=>b.length>16000&&b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))&&b.readUInt32BE(16)>=1440&&b.readUInt32BE(20)>=900;
for(const [id,x] of Object.entries(manifest)){try{if(!entries.some(e=>e.id===id&&new URL(e.url).hostname.replace(/^www\./,'')===new URL(x.url).hostname.replace(/^www\./,''))||x.file!==id+'.png'||!isPNG(fs.readFileSync(path.join(out,x.file))))delete manifest[id]}catch{delete manifest[id]}}
const reports=[];let browser;
try{
 const mod=process.env.INRISHI_PLAYWRIGHT;if(!mod)throw Error('Browser tooling path not configured; run with INRISHI_PLAYWRIGHT.');
 const {chromium}=await import(pathToFileURL(mod).href);browser=await chromium.launch({headless:true,args:['--disable-dev-shm-usage','--no-sandbox']});
 const capture=async entry=>{let ctx;try{
 ctx=await browser.newContext({viewport:{width:1440,height:900},deviceScaleFactor:1.5,ignoreHTTPSErrors:false});const page=await ctx.newPage();
 const response=await page.goto(entry.url,{waitUntil:'domcontentloaded',timeout:25000});if(!response?.ok())throw Error('HTTP '+response?.status());
 await page.waitForFunction(()=>document.body?.innerText?.trim().length>100&&document.readyState!=='loading',{},{timeout:12000});
 await page.evaluate(async()=>{await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2000))]);await Promise.race([Promise.allSettled([...document.images].filter(i=>i.getBoundingClientRect().top<innerHeight).map(i=>i.decode())),new Promise(r=>setTimeout(r,3000))]);});await page.waitForTimeout(1000);
 const host=x=>new URL(x).hostname.replace(/^www\./,'');if(host(page.url())!==host(entry.url))throw Error('Unexpected redirect: '+page.url());
 const title=await page.title(),body=(await page.locator('body').innerText()).slice(0,2500);if(/ERR_|Access denied|Verify you are human|Just a moment|404 Not Found|domain (?:is )?for sale|Forbidden|Bad Gateway|This site can.t be reached/i.test(title+' '+body))throw Error('Unavailable or challenge page');
 const bytes=await page.screenshot({type:'png',animations:'disabled',timeout:15000});if(!isPNG(bytes))throw Error('Invalid screenshot');
 const file=entry.id+'.png';fs.writeFileSync(path.join(out,file),bytes);manifest[entry.id]={file,url:page.url(),title,capturedAt:new Date().toISOString(),width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20),method:'Playwright Chromium'};reports.push({id:entry.id,status:'captured'});
 }catch(e){reports.push({id:entry.id,status:manifest[entry.id]?'cached':'unavailable',reason:String(e.message).slice(0,300)});}finally{await ctx?.close().catch(()=>{});}};
 const todo=entries.filter(e=>!manifest[e.id]||process.argv.includes('--refresh'));for(let i=0;i<todo.length;i+=3)await Promise.all(todo.slice(i,i+3).map(capture));
}catch(e){reports.push({status:'capture-tool-unavailable',reason:String(e.message)});}finally{await browser?.close().catch(()=>{});fs.writeFileSync(manifestPath,JSON.stringify(manifest,null,2)+'\n');fs.writeFileSync(path.join(out,'capture-report.json'),JSON.stringify({expected:entries.length,available:Object.keys(manifest).length,reports},null,2)+'\n');console.log(`Portfolio: ${Object.keys(manifest).length}/${entries.length} genuine screenshots available.`);for(const r of reports)if(!['captured','cached'].includes(r.status))console.log('::warning::Portfolio '+(r.id||'capture')+': '+r.reason.replace(/[\r\n]/g,' '));}
