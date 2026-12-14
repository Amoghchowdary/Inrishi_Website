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
 browser=await chromium.launch({headless:true,...(process.env.INRISHI_CHROMIUM?{executablePath:process.env.INRISHI_CHROMIUM}:{}),args:['--use-gl=angle','--use-angle=swiftshader-webgl','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required','--disable-dev-shm-usage']});
 for(const [width,height] of [[1440,900],[820,1180],[390,844]]){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'no-preference'});const page=await context.newPage();const failures=[],states={};let stage='startup';
  page.on('pageerror',e=>failures.push(e.message));page.on('console',m=>{if(m.type()==='error'&&/shader|GL_INVALID|Vehicle initialization|WebGL|compil(?:e|ation)|link program/i.test(m.text()))failures.push(m.text());});
  // Do not transmit real analytics or enquiry data during automated checks.
  await page.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
  const state=()=>page.evaluate(()=>window.__v118);const wait=async expression=>{stage=expression;console.log(`[${width}x${height}] WAIT ${stage}`);try{await page.waitForFunction(`(${expression}) || !!window.__v118?.error`,null,{timeout:90000,polling:100});}catch(e){const last=await state().catch(()=>null);throw Error(`${stage}: ${e.message}; state=${JSON.stringify(last)}`);}const s=await state();assert(!s?.error,s?.error);return s;};
  const snap=async name=>{states[name]=await state();await page.screenshot({path:path.join(out,`${width}x${height}-${name}.png`),timeout:90000});};
  const go=async id=>{await page.evaluate(id=>{const el=document.querySelector(id);if(!el)throw Error('Missing '+id);const target=scrollY+el.getBoundingClientRect().top+el.getBoundingClientRect().height/2-innerHeight*.5;window.scrollTo({top:target,behavior:'instant'});},id);};
  try{
   await page.goto(origin+'/?cinematic-qa=1',{waitUntil:'domcontentloaded',timeout:90000});assert(await page.locator('.hero-copy h1').isVisible());await page.waitForFunction(()=>document.querySelector('.hero-brand img')?.naturalWidth>0,{},{timeout:30000});assert.equal(await page.locator('#vehicle-loader,#sound-preference,#audio-unlock').count(),0);await page.waitForFunction(()=>document.documentElement.classList.contains('cinematic-proximity')&&getComputedStyle(document.querySelector('#chapter-about .road-card')).opacity==='0',null,{timeout:30000});assert(await page.locator('.road').isVisible());assert(await page.locator('[data-project] img').count()>=3,'Required actual portfolio images missing from final homepage');await wait('window.__v118?.ready && window.__v118.frameCount >= 3 && window.__v118.activeMeshes > 0');assert(await page.locator('#vehicle-layer.vehicle-revealed').isVisible());assert.equal((await state()).modelSource,'compressed-runtime','CI must exercise the optimized model path');assert((await state()).firstRenderMs>0);assert.equal((await state()).paintMode,'original-red');
   await wait('window.__v118?.effects?.smokeParticles > 0 && window.__v118.rearRpm > 650');await snap('hero');
   await wait('window.__v118?.effectHistory?.flameFrames > 0 && window.__cinematicEvidence?.flame?.litPixels > 0');const flame=await page.evaluate(()=>window.__cinematicEvidence.flame);fs.writeFileSync(path.join(out,`${width}x${height}-exhaust-layer.png`),Buffer.from(flame.png.split(',')[1],'base64'));states.exhaustEvidence={litPixels:flame.litPixels,frame:flame.frame,heat:flame.heat,flames:flame.flames};await snap('exhaust-scene');
   await page.mouse.click(5,5);await wait('window.__v118?.audio?.started && window.__v118.audio.openingConsumed');
   await page.evaluate(()=>window.scrollTo({top:document.querySelector('.hero').offsetHeight*.5,behavior:'instant'}));await wait('window.__v118?.renderProgress > .1 && window.__v118.renderProgress < .9 && window.__v118.steering?.cabin > .05');await snap('steering');
   await go('#chapter-about');await wait('window.__v118?.renderProgress > .95 && window.__v118.lightIntensity > .05');await snap('night');
   await go('.daylight-zone');await wait('window.__v118?.renderDaylight > .99 && window.__v118.paintMaterials > 0');assert((await state()).lightIntensity>=0);assert.equal((await state()).paintMode,'original-red');assert(await page.evaluate(()=>getComputedStyle(document.querySelector('.journey')).backgroundColor==='rgb(255, 246, 244)'));await snap('experience-red');
   const tile=page.locator('.project-tile').first();if(await tile.count()){await go('.day-project');await wait('window.__v118?.lightLevel > .25 && document.querySelector(".day-project").classList.contains("car-near")');await tile.hover();await page.waitForFunction(()=>{const i=document.querySelector('[data-project="kathanika"] img');return i&&i.complete&&i.naturalWidth>=1440;},{},{timeout:30000});await page.waitForFunction(()=>{const t=document.querySelector('.project-tile:hover');return t&&getComputedStyle(t).transform!=='none';},{},{timeout:15000});await snap('portfolio-hover');}
   await page.evaluate(()=>{const d=document.querySelector('.daylight-zone').getBoundingClientRect();scrollTo({top:scrollY+d.bottom-window.__v118.carY+Math.min(280,innerHeight*.36)/2,behavior:'instant'});});await wait('window.__v118?.renderDaylight > .05 && window.__v118.renderDaylight < .95');assert.equal((await state()).paintMode,'original-red');await snap('chapter-boundary');
   await go('#chapter-crm');await wait('window.__v118?.renderDaylight < .01 && window.__v118.lightIntensity > .05');await snap('return-night');
   const card=page.locator('#chapter-crm .road-card');if(await card.count()){await card.hover();await page.waitForFunction(()=>{const t=document.querySelector('#chapter-crm .road-card:hover');return t&&getComputedStyle(t).transform!=='none';},{},{timeout:15000});await snap('product-hover');}
   // Scroll in one direction and acknowledge delivered motion AND a real GPU frame
   // before the next step. Fast reversing timers can cancel on software-rendered CI.
   await go('#chapter-about');await wait('window.__v118?.renderProgress > .95');
   const baseline=await state();stage='monotonic driving input';
   const drive=await page.evaluate(async()=>{
    const baseline=window.__v118, deadline=performance.now()+90000;
    const initialY=scrollY;let steps=0,previousY=scrollY;
    const limit=Math.min(scrollY+document.querySelector('#chapter-contact').getBoundingClientRect().top-200,initialY+Math.max(2200,innerHeight*2.5));
    while(performance.now()<deadline&&scrollY+2<limit&&steps<28){
     const frame=window.__v118.frameCount, events=window.__v118.motionSample.events;
     scrollTo({top:Math.min(limit,scrollY+Math.max(100,Math.round(innerHeight*.15))),behavior:'instant'});
     await new Promise((resolve,reject)=>{const check=()=>{const s=window.__v118;if(s.error)return reject(Error(s.error));if(s.frameCount>frame&&s.motionSample.events>events)return resolve();if(performance.now()>deadline)return reject(Error('Scroll/render acknowledgement timeout'));requestAnimationFrame(check);};requestAnimationFrame(check);});
     if(scrollY<=previousY)throw Error('Forward scroll did not advance');previousY=scrollY;steps++;
     const s=window.__v118;
     if(s.audio.drivingFrames>baseline.audio.drivingFrames&&s.audio.drivingSamples>baseline.audio.drivingSamples&&s.rollingFrames>baseline.rollingFrames&&s.rollingDistance>baseline.rollingDistance)return {steps,initialY,endY:scrollY};
    }
    return {steps,initialY,endY:scrollY};
   });states.drivingInput=drive;assert(drive.steps>0&&drive.endY>drive.initialY,'Actual forward travel required');
   await wait(`window.__v118?.audio?.contextState === 'running' && window.__v118.audio.drivingFrames > ${baseline.audio.drivingFrames} && window.__v118.audio.drivingSamples > ${baseline.audio.drivingSamples}`);
   await wait(`window.__v118?.rollingFrames > ${baseline.rollingFrames} && window.__v118.rollingDistance > ${baseline.rollingDistance}`);await snap('driving');
   await wait('window.__v118?.rearRpm === 0 && window.__v118.audio?.tracks?.driving?.volume === 0');assert((await state()).audio.openingConsumed);assert(!(await state()).audio.openingPlaying);await snap('stopped');
   await go('.daylight-zone');await wait('window.__v118?.daylight > .99');await go('#chapter-about');await wait('window.__v118?.daylight < .01');await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await wait('window.__v118?.progress === 0 && window.__v118.ready');await snap('reverse');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);for(const legal of ['terms.html','privacy.html']){const r=await context.request.get(origin+'/'+legal);assert(r.ok());}
   assert.deepEqual(failures,[]);results.push({width,height,status:'PASS',states});
  }catch(e){await page.screenshot({path:path.join(out,`${width}x${height}-failure.png`),timeout:15000}).catch(()=>{});results.push({width,height,status:'FAIL',stage,error:String(e),failures,states,lastState:await state().catch(()=>null)});throw e;}finally{await context.close();fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(results,null,2));}
 }
 console.log('PASS: final production artifact live WebGL, smoke, flame, steering, chapter lighting and original red paint, audio, reverse scroll and responsive layout at all three viewports. Screenshots retained.');
}finally{await browser?.close();await new Promise(r=>server.close(r));}
