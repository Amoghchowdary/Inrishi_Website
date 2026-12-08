// Capture genuine public homepages with a local Chromium/Edge browser. No third-party screenshot service.
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {spawn} from 'node:child_process';import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url)),out=path.join(root,'assets','portfolio');
const entries=JSON.parse(fs.readFileSync(path.join(root,'portfolio.json'),'utf8'));
const candidates=[process.env.INRISHI_BROWSER,...['PROGRAMFILES(X86)','PROGRAMFILES','LOCALAPPDATA'].flatMap(k=>process.env[k]?[path.join(process.env[k],'Microsoft','Edge','Application','msedge.exe'),path.join(process.env[k],'Google','Chrome','Application','chrome.exe')]:[]),'/usr/bin/chromium','/usr/bin/google-chrome','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean);
const executable=candidates.find(p=>fs.existsSync(p));
if(!executable){console.log('Portfolio capture skipped: install Edge/Chrome or set INRISHI_BROWSER to the browser executable.');process.exit(1);}
fs.mkdirSync(out,{recursive:true});const manifestPath=path.join(out,'manifest.json');let manifest={};try{manifest=JSON.parse(fs.readFileSync(manifestPath,'utf8'))}catch{}
const todo=entries.filter(p=>!manifest[p.id]?.file||!fs.existsSync(path.join(out,manifest[p.id].file))||process.argv.includes('--refresh'));
if(!todo.length){console.log('Portfolio captures already present.');process.exit(0);}
// On older Node versions use a fresh Chromium process for each site, not a missing WebSocket API.
if(typeof WebSocket!=='function'){
 const {spawnSync}=await import('node:child_process');let failures=0;
 for(const p of todo){const profile=fs.mkdtempSync(path.join(os.tmpdir(),'inrishi-capture-')),file=p.id+'.png',tmp=path.join(profile,'capture.png');try{
  const r=spawnSync(executable,['--headless=new','--disable-gpu','--disable-dev-shm-usage',...(process.platform==='linux'?['--no-sandbox']:[]),'--no-first-run','--no-default-browser-check',`--user-data-dir=${profile}`,'--window-size=1440,900','--virtual-time-budget=12000','--dump-dom',`--screenshot=${tmp}`,p.url],{encoding:'utf8',timeout:45000,maxBuffer:8*1024*1024,windowsHide:true});
  const dom=r.stdout||'';if(r.error||r.status!==0||dom.length<1500||/ERR_|chrome-error:\/\/|This site can.t be reached|Access denied|Verify you are human|Just a moment|404 Not Found|domain (?:is )?for sale|Bad Gateway/i.test(dom)||!fs.existsSync(tmp)||fs.statSync(tmp).size<12000)throw Error('Homepage unavailable or blocked');
  fs.copyFileSync(tmp,path.join(out,file));manifest[p.id]={file,url:p.url,capturedAt:new Date().toISOString(),method:'Chromium CLI'};fs.writeFileSync(manifestPath,JSON.stringify(manifest,null,2));console.log('Captured '+file);
 }catch(e){failures++;console.log('Skipped '+p.name+': '+e.message);}finally{try{fs.rmSync(profile,{recursive:true,force:true})}catch{}}}
 console.log(`Portfolio: ${Object.keys(manifest).length}/${entries.length} saved screenshots.`);process.exit(failures?1:0);
}
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'inrishi-capture-'));
const child=spawn(executable,['--headless=new','--disable-gpu','--disable-dev-shm-usage',...(process.platform==='linux'?['--no-sandbox']:[]),'--no-first-run','--no-default-browser-check','--remote-debugging-address=127.0.0.1','--remote-debugging-port=0',`--user-data-dir=${profile}`,'--window-size=1440,900','about:blank'],{stdio:'ignore',windowsHide:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let socket;let launchError;child.on('error',e=>{launchError=e;});
function cleanup(){try{socket?.close()}catch{}try{child.kill()}catch{}try{fs.rmSync(profile,{recursive:true,force:true})}catch{}}
process.on('SIGTERM',()=>{cleanup();process.exit(0)});process.on('SIGINT',()=>{cleanup();process.exit(0)});
try{
 const portFile=path.join(profile,'DevToolsActivePort');for(let i=0;i<80&&!fs.existsSync(portFile)&&!launchError;i++)await sleep(150);if(launchError)throw launchError;if(!fs.existsSync(portFile))throw Error('Browser debug endpoint unavailable');
 const port=Number(fs.readFileSync(portFile,'utf8').split(/\r?\n/)[0]);const tabs=await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();const tab=tabs.find(x=>x.type==='page');if(!tab)throw Error('No browser page');
 socket=new WebSocket(tab.webSocketDebuggerUrl);await new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('Browser connection timeout')),5000);socket.addEventListener('open',()=>{clearTimeout(t);resolve()},{once:true});socket.addEventListener('error',()=>{clearTimeout(t);reject(Error('Browser connection failed'))},{once:true});});
 let seq=0;const pending=new Map();socket.addEventListener('message',e=>{let m;try{m=JSON.parse(e.data)}catch{return}const p=pending.get(m.id);if(!p)return;pending.delete(m.id);clearTimeout(p.timeout);m.error?p.reject(Error(m.error.message)):p.resolve(m.result);});
 const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;const timeout=setTimeout(()=>{pending.delete(id);reject(Error(method+' timeout'))},25000);pending.set(id,{resolve,reject,timeout});socket.send(JSON.stringify({id,method,params}));});
 await call('Page.enable');await call('Runtime.enable');await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
 for(const p of todo){try{
  console.log('Capturing '+p.name+' ...');const result=await call('Page.navigate',{url:p.url});if(result.errorText)throw Error(result.errorText);
  let page;for(let i=0;i<22;i++){await sleep(650);const x=await call('Runtime.evaluate',{expression:`JSON.stringify({url:location.href,title:document.title,state:document.readyState,text:(document.body?.innerText||'').slice(0,1600),height:document.body?.scrollHeight||0})`,returnByValue:true});try{page=JSON.parse(x.result.value)}catch{continue}if(page.state==='complete'&&page.text.trim().length>100&&page.height>200&&/^https?:\/\//.test(page.url)&&new URL(page.url).hostname.replace(/^www\./,'')===new URL(p.url).hostname.replace(/^www\./,''))break;}
  if(!page||!/^https?:\/\//.test(page.url)||page.text.trim().length<100||/ERR_|This site can.t be reached|Access denied|Verify you are human|Just a moment|404 Not Found|domain (?:is )?for sale|Forbidden|Bad Gateway/i.test(page.title+' '+page.text))throw Error('Homepage unavailable or blocked');
  const expected=new URL(p.url).hostname.replace(/^www\./,'');const actual=new URL(page.url).hostname.replace(/^www\./,'');if(actual!==expected)throw Error('Unexpected redirected domain: '+actual);
  await sleep(1200);const shot=await call('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:false});const bytes=Buffer.from(shot.data,'base64');if(bytes.length<12000)throw Error('Screenshot is too small');const file=p.id+'.png';fs.writeFileSync(path.join(out,file),bytes);manifest[p.id]={file,url:page.url,title:page.title,capturedAt:new Date().toISOString()};fs.writeFileSync(manifestPath,JSON.stringify(manifest,null,2));console.log('Captured '+file);
 }catch(e){console.log('Skipped '+p.name+': '+e.message);}}
}catch(e){console.log('Portfolio capture unavailable: '+e.message);process.exitCode=1;}finally{cleanup();console.log(`Portfolio: ${Object.keys(manifest).length}/${entries.length} saved screenshots.`);if(Object.keys(manifest).length<entries.length)process.exitCode=1;}
