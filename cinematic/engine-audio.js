// Separate user-recorded opening cue (once), burnout, road and idle layers.
import {audioMix} from './audio-state.js';
export function createEngineAudio({status,unlock,preference}={}){
 const names=['opening','burnout','driving','idle'];
 const tracks=Object.fromEntries(names.map(name=>{const t=new Audio(new URL(`./assets/audio/${name}.wav`,import.meta.url).href);t.preload=name==='burnout'?'none':'metadata';t.loop=name!=='opening';t.playsInline=true;t.volume=0;return [name,t];}));
 let pending=false,started=false,openingConsumed=false,openingPlaying=false,muted=false,failure='',last={progress:0,velocity:0,heat:0,visible:true},mix={opening:0,burnout:0,driving:0,idle:0},lastFrame=performance.now();
 const ui=()=>{if(unlock){unlock.hidden=started&&!failure;unlock.textContent=failure==='media'?'Retry engine sound':'Tap to start engine sound';}if(status)status.textContent=started?(muted?'Engine sound off':'Engine sound playing'):failure==='media'?'Audio could not start. Retry.':'Browser sound permission requires a click or tap.';if(preference){preference.setAttribute('aria-pressed',String(muted));preference.textContent=muted?'Sound off · M':'Sound on · M';}};
 function apply(dt){const target=audioMix({...last,openingPlaying,muted:muted||document.hidden});const k=1-Math.exp(-Math.max(0,dt)*7);for(const name of names){mix[name]+=(target[name]-mix[name])*k;if(target[name]===0&&mix[name]<.002)mix[name]=0;tracks[name].volume=Math.max(0,Math.min(1,mix[name]));}tracks.driving.playbackRate=1+Math.min(.15,Math.abs(last.velocity||0)/8000);tracks.burnout.playbackRate=1+Math.min(.06,(last.heat||0)*.06);}
 async function start(){if(pending||started||muted)return;pending=true;failure='';const shouldOpen=!openingConsumed&&last.progress<.12;try{
  const active=['driving','idle'];if(shouldOpen){tracks.opening.currentTime=0;active.push('opening');}
  // Issue every play call synchronously inside the trusted gesture; do not await between calls.
  const outcomes=await Promise.allSettled(active.map(name=>tracks[name].play()));
  const ok=outcomes.every(r=>r.status==='fulfilled');if(!ok){for(const t of Object.values(tracks))t.pause();failure=outcomes.some(r=>r.status==='rejected'&&r.reason?.name==='NotAllowedError')?'gesture':'media';return;}
  started=true;openingConsumed=true;openingPlaying=shouldOpen&&!tracks.opening.ended;lastFrame=performance.now();apply(.15);
 }catch(e){failure='media';for(const t of Object.values(tracks))t.pause();}finally{pending=false;ui();}}
 tracks.opening.addEventListener('ended',()=>{openingPlaying=false;});
 for(const t of Object.values(tracks))t.addEventListener('error',()=>{failure='media';started=false;for(const a of Object.values(tracks))a.pause();ui();});
 const gesture=()=>{if(!muted)void start();};
 for(const ev of ['pointerdown','click','touchend','keydown'])window.addEventListener(ev,gesture,{passive:true});
 unlock?.addEventListener('click',gesture);
 function toggle(){muted=!muted;if(!muted)void start();ui();}
 preference?.addEventListener('click',toggle);
 document.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='m'&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName||''))toggle();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){for(const t of Object.values(tracks))t.volume=0;mix={opening:0,burnout:0,driving:0,idle:0};}lastFrame=performance.now();});
 ui();void start();
 return {update(state){last={...last,...state};const now=performance.now(),dt=Math.min(.1,(now-lastFrame)/1000);lastFrame=now;if(openingPlaying&&last.progress>.12){openingPlaying=false;/* one-shot continues silently to its end, never restarts */}if(started)apply(dt);},start,get started(){return started;},get state(){return{started,openingConsumed,openingPlaying,muted,error:failure,phase:openingPlaying?'opening':last.progress<.04?'burnout':Math.abs(last.velocity)>8?'driving':'stopped',tracks:Object.fromEntries(names.map(n=>[n,{loop:tracks[n].loop,paused:tracks[n].paused,time:tracks[n].currentTime,volume:tracks[n].volume}]))};}};
}
