// Required acceptance against the FINAL Pages artifact, not source-only or a mocked model.
import fs from 'node:fs';import path from 'node:path';import http from 'node:http';import assert from 'node:assert/strict';import {pathToFileURL} from 'node:url';
const dir=path.resolve('dist'),out=path.resolve('animation-evidence');fs.mkdirSync(out,{recursive:true});
const mod=process.env.INRISHI_PLAYWRIGHT;if(!mod)throw Error('Set INRISHI_PLAYWRIGHT to installed playwright/index.mjs');
const {chromium}=await import(pathToFileURL(mod).href);
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.glb':'model/gltf-binary','.wav':'audio/wav','.mp3':'audio/mpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.env':'application/octet-stream','.wasm':'application/wasm','.ico':'image/x-icon'};
const server=http.createServer((req,res)=>{try{let p=path.resolve(dir,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(p!==dir&&!p.startsWith(dir+path.sep)){res.writeHead(403).end();return;}if(fs.existsSync(p)&&fs.statSync(p).isDirectory())p=path.join(p,'index.html');if(!fs.existsSync(p)){res.writeHead(404).end();return;}const size=fs.statSync(p).size;res.setHeader('Content-Type',mime[path.extname(p)]||'application/octet-stream');res.setHeader('Accept-Ranges','bytes');const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'');if(range){const a=Number(range[1]),b=Math.min(size-1,range[2]?Number(range[2]):size-1);if(a>b){res.writeHead(416,{'Content-Range':`bytes */${size}`}).end();return;}res.writeHead(206,{'Content-Range':`bytes ${a}-${b}/${size}`,'Content-Length':b-a+1});if(req.method==='HEAD')res.end();else fs.createReadStream(p,{start:a,end:b}).pipe(res);}else{res.writeHead(200,{'Content-Length':size});if(req.method==='HEAD')res.end();else fs.createReadStream(p).pipe(res);}}catch(e){res.writeHead(500).end(String(e));}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin=`http://127.0.0.1:${server.address().port}`;
let browser;const results=[];
try{
 browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader-webgl','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required','--disable-dev-shm-usage']});
 for(const [width,height] of [[1440,900],[820,1180],[390,844]]){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'no-preference'});const page=await context.newPage();const failures=[],states={};
  page.on('pageerror',e=>failures.push(e.message));page.on('console',m=>{if(m.type()==='error'&&/shader|GL_INVALID|Vehicle initialization|WebGL|compil(?:e|ation)|link program/i.test(m.text()))failures.push(m.text());});
  // Do not transmit real analytics or enquiry data during automated checks.
  await page.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
  const state=()=>page.evaluate(()=>window.__v112);const wait=async expression=>{await page.waitForFunction(`(${expression}) || !!window.__v112?.error`,null,{timeout:90000});const s=await state();assert(!s?.error,s?.error);return s;};
  const snap=async name=>{states[name]=await state();await page.screenshot({path:path.join(out,`${width}x${height}-${name}.png`),timeout:90000});};
  const go=async id=>{await page.evaluate(id=>{const el=document.querySelector(id);if(!el)throw Error('Missing '+id);const target=scrollY+el.getBoundingClientRect().top+el.getBoundingClientRect().height/2-innerHeight*.5;window.scrollTo({top:target,behavior:'instant'});},id);};
  try{
   await page.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});await wait('window.__v112?.ready && window.__v112.frameCount >= 3 && window.__v112.activeMeshes > 0');await page.waitForFunction(()=>document.querySelector('#vehicle-loader').hidden,{timeout:90000});assert.equal(await page.locator('#load-percent').textContent(),'100%');
   await wait('window.__v112?.effects?.smokeParticles > 0 && window.__v112.rearRpm > 650');await snap('hero');
   await wait('window.__v112?.effects?.flames > 0');await snap('exhaust');
   await page.locator('body').click({position:{x:5,y:5}});await wait('window.__v112?.audio?.started && window.__v112.audio.openingConsumed');
   await page.evaluate(()=>window.scrollTo({top:document.querySelector('.hero').offsetHeight*.5,behavior:'instant'}));await wait('window.__v112?.progress > .1 && window.__v112.progress < .9 && window.__v112.steering?.cabin > .05');await snap('steering');
   await go('#chapter-about');await wait('window.__v112?.progress > .95 && window.__v112.lightIntensity > .05');await snap('night');
   await go('.daylight-zone');await wait('window.__v112?.daylight > .99 && window.__v112.paintMaterials > 0');await snap('ivory');
   const tile=page.locator('.project-tile').first();if(await tile.count()){await tile.hover();await page.waitForFunction(()=>{const t=document.querySelector('.project-tile:hover');return t&&getComputedStyle(t).transform!=='none';},{},{timeout:15000});await snap('portfolio-hover');}
   await page.evaluate(()=>{const d=document.querySelector('.daylight-zone').getBoundingClientRect();scrollTo({top:scrollY+d.bottom-window.__v112.carY+Math.min(280,innerHeight*.36)/2,behavior:'instant'});});await wait('window.__v112?.daylight > .05 && window.__v112.daylight < .95');await snap('paint-boundary');
   await go('#chapter-crm');await wait('window.__v112?.daylight < .01 && window.__v112.lightIntensity > .05');await snap('return-night');
   const card=page.locator('#chapter-crm .road-card');if(await card.count()){await card.hover();await page.waitForFunction(()=>{const t=document.querySelector('#chapter-crm .road-card:hover');return t&&getComputedStyle(t).transform!=='none';},{},{timeout:15000});await snap('product-hover');}
   // Continuous scroll input while actual playback advances. Then verify full stop and no ignition replay.
   await page.evaluate(()=>{let i=0;window.__qaScroll=setInterval(()=>{scrollBy({top:12,behavior:'instant'});if(++i>=160)clearInterval(window.__qaScroll);},40);});
   await wait('window.__v112?.audio?.tracks?.driving?.volume > .05 && window.__v112.audio.tracks.driving.time > 0 && Math.abs(window.__v112.steering.frontSpin) > .001');await snap('driving');
   await page.evaluate(()=>clearInterval(window.__qaScroll));await wait('window.__v112?.rearRpm === 0 && window.__v112.audio?.tracks?.driving?.volume === 0');assert((await state()).audio.openingConsumed);assert(!(await state()).audio.openingPlaying);await snap('stopped');
   await go('.daylight-zone');await wait('window.__v112?.daylight > .99');await go('#chapter-about');await wait('window.__v112?.daylight < .01');await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await wait('window.__v112?.progress === 0 && window.__v112.ready');await snap('reverse');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);for(const legal of ['terms.html','privacy.html']){const r=await context.request.get(origin+'/'+legal);assert(r.ok());}
   assert.deepEqual(failures,[]);results.push({width,height,status:'PASS',states});
  }catch(e){await page.screenshot({path:path.join(out,`${width}x${height}-failure.png`),timeout:15000}).catch(()=>{});results.push({width,height,status:'FAIL',error:String(e),failures,states,lastState:await state().catch(()=>null)});throw e;}finally{await context.close();fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(results,null,2));}
 }
 console.log('PASS: final production artifact live WebGL, smoke, flame, steering, night/day paint, audio, reverse scroll and responsive layout at all three viewports. Screenshots retained.');
}finally{await browser?.close();await new Promise(r=>server.close(r));}
