// One reversible day envelope, derived from the vehicle's screen-space position.
const clamp=x=>Math.min(1,Math.max(0,x));const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
export function daylightAt({carY,dayTop,dayBottom,transition=240,progress=1}){
 if(progress<.95)return 0;
 const span=Math.max(1,transition);
 return smooth((carY-dayTop+span)/span)*smooth((dayBottom+span-carY)/span);
}
