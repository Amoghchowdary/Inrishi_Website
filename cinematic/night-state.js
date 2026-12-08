// Shared proximity light envelope. Lamp geometry in approximate real-world metres.
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
export function lampLevel(distance,range=230){return 1-smooth((Math.abs(distance)-range*.12)/(range*.88));}
export function lightState({carY,centers,progress,range=230}){
 const enter=smooth((progress-.48)/.42);
 const values=centers.map(y=>lampLevel(y-carY,range)*enter);
 let index=-1,level=0;values.forEach((v,i)=>{if(v>level){index=i;level=v;}});
 return {values,index,level};
}
// Direction and inverse-square attenuation of a nearby elevated source. Directional PBR light
// represents the lamp at the vehicle center; it is not a full ray-traced street environment.
export function lampPhotometry({level=0,offsetPx=0,roadWidthPx=200,lampRight=true}){
 const x=(lampRight?1:-1)*3.1,y=4.5,z=offsetPx/Math.max(1,roadWidthPx)*6.8;
 const distance=Math.hypot(x,y,z);const reference=3.1**2+4.5**2;
 return {direction:[-x/distance,-y/distance,-z/distance],intensity:level*3.1*reference/(distance*distance),distance};
}
