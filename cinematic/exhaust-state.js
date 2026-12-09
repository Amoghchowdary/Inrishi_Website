// Frame-synchronized exhaust pulse; preserves the original V112 burst shape.
export function exhaustHeat(clock,progress,velocity,reduced=false){
 if(reduced||(progress>=.04&&Math.abs(velocity)<8))return 0;
 const c=clock%4.6;
 return Math.max(0,Math.min(1,(Math.exp(-Math.pow((c-.75)/.12,2))+.75*Math.exp(-Math.pow((c-1.03)/.09,2)))*(1-progress)));
}
