// V93-style single vehicle transition, reversible by scroll position.
export const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const mix=(a,b,t)=>a+(b-a)*t;
export const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
export function motionFrame({y,heroTop,heroHeight,stage,road,journey,vh,navHeight=0}){
 const end=heroTop+heroHeight-navHeight-vh*.24;
 const start=Math.max(40,heroTop+heroHeight-vh*.72);
 const p=smooth((y-start)/Math.max(120,end-start));
 const rw=Math.max(20,Math.min(road.width*.78,300)),rh=rw*2.30;
 const rx=road.left+(road.width-rw)/2;
 const ry=Math.min(Math.max(navHeight+6,vh*.50-rh*.48),journey.bottom-rh*.82);
 const fade=clamp((journey.bottom-navHeight)/(rh*.65));
 return {p,x:mix(stage.left,rx,p),y:mix(stage.top,ry,p),w:Math.max(1,mix(stage.width,rw,p)),h:Math.max(1,mix(stage.height,rh,p)),fade,chapter:clamp((vh*.5-journey.top)/Math.max(1,journey.height)),alpha:mix(-Math.PI*.055,Math.PI/2,p),beta:mix(1.43,.045,p)};
}
