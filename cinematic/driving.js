// Cinematic motion parameters, in SI units where applicable. Not a vehicle dynamics simulation.
export const TIRE_RADIUS_M=.346;
export const BURNOUT_RPM=780;
export const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const mix=(a,b,t)=>a+(b-a)*t;
export function driveState({progress,velocity,clock=0}){
 const p=clamp(progress),departure=1-p;
 // Rear-only burnout; a rolling wheel follows the signed scroll-induced travel rate.
 const rpm=BURNOUT_RPM*(.87+.13*Math.sin(clock*2.1)**2);
 const rollingOmega=Math.abs(velocity)<8?0:clamp(velocity*.018,-38,38);
 const stationary=p>=.04&&Math.abs(velocity)<8;
 if(stationary)return {rearOmega:0,frontOmega:0,slipMps:0,smoke:0,rpm:0};
 const rearOmega=p===1?rollingOmega:mix(rpm*Math.PI/30,rollingOmega,p),frontOmega=rollingOmega*p;
 const slipMps=Math.max(0,Math.abs(rearOmega-frontOmega)*TIRE_RADIUS_M);
 const smoke=clamp(slipMps/22)*departure;
 return {rearOmega,frontOmega,slipMps,smoke,rpm:Math.abs(rearOmega)*30/Math.PI};
}
