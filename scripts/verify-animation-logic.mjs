import assert from 'node:assert/strict';
import fs from 'node:fs';
import {motionFrame} from '../cinematic/motion.js';
import {driveState} from '../cinematic/driving.js';
import {steeringState} from '../cinematic/steering.js';
import {daylightAt} from '../cinematic/day-state.js';
import {lightState,lampPhotometry} from '../cinematic/night-state.js';
import {paintMask,IVORY_SRGB} from '../cinematic/paint-wipe.js';
import {audioMix} from '../cinematic/audio-state.js';
import {lightingProfile} from '../cinematic/lighting.js';
assert.match(fs.readFileSync('src/main.tsx','utf8'),/dataset\["cinematicSite"\]/);
assert.equal(JSON.parse(fs.readFileSync('tsconfig.json')).compilerOptions.noPropertyAccessFromIndexSignature,true);
for(const [width,vh] of [[1440,900],[820,1180],[390,844]]){
 const at=y=>motionFrame({y,heroTop:0,heroHeight:vh,stage:{left:width*.45,top:-y,width:width*.55,height:vh},road:{left:width*.4,width:width*.25},journey:{top:vh-y,bottom:vh+6000-y,height:6000},vh});
 assert.equal(at(0).p,0);assert.equal(at(vh).p,1);assert(at(vh*.5).p>0&&at(vh*.5).p<1);assert.deepEqual(at(vh*.5),at(vh*.5));assert(at(vh).w<=width*.25);assert.equal(at(vh+7000).fade,0);
}
const burn=driveState({progress:0,velocity:0,clock:1});assert(burn.rpm>650&&burn.frontOmega===0&&burn.smoke>0);
const moving=driveState({progress:1,velocity:400});assert(moving.frontOmega===moving.rearOmega&&moving.smoke===0);assert(driveState({progress:1,velocity:-400}).rearOmega<0);assert.equal(driveState({progress:1,velocity:0}).rearOmega,0);
const steer=steeringState(.5);assert(steer.left>steer.right&&steer.right>0&&steer.cabin>0);assert.equal(steeringState(0).cabin,0);assert.equal(steeringState(1).cabin,0);
assert.equal(daylightAt({carY:0,dayTop:300,dayBottom:900}),0);assert.equal(daylightAt({carY:500,dayTop:300,dayBottom:900}),1);assert.equal(daylightAt({carY:1180,dayTop:300,dayBottom:900}),0);
assert.equal(IVORY_SRGB,'#F5F1E4');assert.equal(paintMask(0,0),0);assert.equal(paintMask(0,1),1);assert.equal(paintMask(-1,.5),0);assert.equal(paintMask(1,.5),1);
assert.equal(lightState({carY:0,centers:[0,500],progress:0}).level,0);assert.equal(lightState({carY:500,centers:[0,500],progress:1}).index,1);assert(lampPhotometry({level:1,offsetPx:0}).intensity>lampPhotometry({level:1,offsetPx:500}).intensity);
assert(lightingProfile({roadBlend:1,daylight:0}).environment<lightingProfile({roadBlend:1,daylight:1}).environment);
assert(audioMix({openingPlaying:true}).opening>0);assert.equal(audioMix({progress:1,velocity:0}).driving,0);assert(audioMix({progress:1,velocity:500}).driving>0);assert.equal(audioMix({progress:1,velocity:500}).opening,0);assert(Object.values(audioMix({muted:true})).every(x=>x===0));
console.log('PASS: strict TypeScript access marker; three viewport motion cases; forward/reverse rolling; steering; smoke/slip; proximity lighting; day/night and ivory boundary; audio phase and silence logic.');

// Simulate slow and fast renderer cadence; the first pulse must be reached without relying on polling.
const {exhaustHeat}=await import('../cinematic/exhaust-state.js');
for(const dt of [.016,.033,.05]){let t=0,peaks=0;for(let i=0;i<Math.ceil(9.2/dt);i++){t+=dt;if(exhaustHeat(t,0,0)>.5)peaks++;}assert(peaks>0);}
assert(exhaustHeat(.75,0,0)>.9);assert.equal(exhaustHeat(.75,1,0),0);assert.equal(exhaustHeat(.75,0,0,true),0);assert.equal(exhaustHeat(.75,.5,0),0);
console.log('PASS: render-clock exhaust cycles, stopped and reduced-motion suppression.');

const {createScrollMotion}=await import('../cinematic/scroll-motion.js');
const sampler=createScrollMotion(0,0);assert.equal(sampler.sample(0,100).velocity,0);
for(const now of [1200,2400,3600]){const next=sampler.sample(now/10,now);assert(next.velocity>200);assert(sampler.sample(next.position,now+50).velocity>200);}
assert.equal(sampler.sample(360,4150).velocity,0);assert(sampler.sample(240,4200).velocity<0);assert.equal(sampler.sample(240,4800).velocity,0);
const school=JSON.parse(fs.readFileSync('cinematic/portfolio.json')).find(x=>x.id==='school');assert.equal(school.url,'https://www.srivasishtavidyalay.in/');assert(fs.readFileSync('cinematic/home.html','utf8').includes(school.url));
console.log('PASS: slow-frame scroll sampling, direction, stop, and corrected school URL.');

const {roadTravelRadians}=await import('../cinematic/steering.js');assert.equal(roadTravelRadians(0),0);assert(Math.abs(roadTravelRadians(100)-1.8)<1e-9);assert.equal(roadTravelRadians(-100),-roadTravelRadians(100));assert(Math.abs(roadTravelRadians(50)+roadTravelRadians(50)-roadTravelRadians(100))<1e-9);assert(!fs.readFileSync('cinematic/home.html','utf8').includes('srivasistavidyalaya.in'));console.log('PASS: road angular travel is independent of GPU cadence; school display label and destination are consistent.');
