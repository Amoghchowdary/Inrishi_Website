// Adjust the light sources, not the imported car materials. Preserve the studio look at entry.
const clamp=x=>Math.max(0,Math.min(1,x));
const mix=(a,b,t)=>a+(b-a)*t;
export function lightingProfile({roadBlend=0,daylight=0}={}){
 const r=clamp(roadBlend),d=clamp(daylight);
 return {environment:mix(mix(1.12,.075,r),.34,d),studio:mix(mix(1,.085,r),.83,d),specular:mix(mix(1,.28,r),.32,d)};
}
export function applyStudioLighting(lights,profile){
 for(const {light,intensity,specular} of lights){
  light.intensity=intensity*profile.studio;
  if(specular&&light.specular)light.specular.set(...specular.map(v=>v*profile.specular));
 }
}
