const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
export function audioMix({progress=0,velocity=0,heat=0,openingPlaying=false,muted=false,visible=true}={}){
 if(muted||!visible)return{opening:0,burnout:0,driving:0,idle:0};
 const road=smooth((progress-.04)/.8),speed=smooth((Math.abs(velocity)-8)/200),entry=openingPlaying?1:0;
 const stationaryHero=progress<.04;
 // Opening is a one-shot. Quiet exhaust bed replaces the repeated full-throttle rev loop.
 return {opening:.84*entry*(1-road),burnout:0,driving:road*.74*speed,idle:stationaryHero&&!entry?.24+.035*clamp(heat):0};
}
