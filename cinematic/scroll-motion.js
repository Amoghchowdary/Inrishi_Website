// Monotonic clock; input sampling is independent of Babylon rendering.
export function createScrollMotion(y=0, now=0){
 let previous=y, moved=now, lastEvent=now, speed=0, distance=0, events=0;
 return {sample(position,time){
  const delta=position-previous;
  if(Math.abs(delta)>.01){
   const interval=Math.max(.016,Math.min(.25,(time-lastEvent)/1000));
   speed=Math.max(-2400,Math.min(2400,delta/interval));
   previous=position; moved=time; lastEvent=time; distance+=Math.abs(delta);events++;
  }
  const age=Math.max(0,time-moved);
  const velocity=age>=550?0:speed*(age<=160?1:Math.exp(-(age-160)/115));
  return {velocity,distance,events,position:previous,age};
 }};
}
