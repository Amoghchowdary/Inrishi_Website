// Body-space paint wipe. The original geometry, carbon fibre, glass and decals remain intact.
// GLB front axle is positive world Z; rear axle is negative world Z.
// Ivory white sRGB #F5F1E4 converted to linear RGB for physically based shading.
export const IVORY_SRGB="#F5F1E4";
export const IVORY_LINEAR=Object.freeze([245,241,228].map(n=>((n/255+.055)/1.055)**2.4));
export const PAINT_MIN=-2.33,PAINT_MAX=2.33,FEATHER=.045;
const clamp=x=>Math.max(0,Math.min(1,x));
export function paintMask(z,progress){const p=clamp(progress);if(p===0)return 0;if(p===1)return 1;const edge=PAINT_MAX-(PAINT_MAX-PAINT_MIN)*p;const t=clamp((z-edge+FEATHER)/(2*FEATHER));return t*t*(3-2*t);}
export function createPaintWipe(material,MaterialPluginBase){
 class BodyWipe extends MaterialPluginBase{
  constructor(){super(material,'INRISHIBodyWipe',210,{INRISHI_BODY_WIPE:true},true,true);this.progress=0;}
  getClassName(){return 'INRISHIBodyWipe';}
  isCompatible(language){return language===0||language===1;}
  getUniforms(language=0){return {ubo:[{name:'inrishiPaintProgress',size:1,type:'float'}],...(language===0?{fragment:'uniform float inrishiPaintProgress;'}:{})};}
  bindForSubMesh(ubo){ubo.updateFloat('inrishiPaintProgress',this.progress);}
  getCustomCode(type,language=0){if(type!=='fragment')return null;const p=language===1?'uniforms.inrishiPaintProgress':'inrishiPaintProgress',z=language===1?'fragmentInputs.vPositionW.z':'vPositionW.z';const f=language===1?'var':'float',v=language===1?'vec3f':'vec3';return {CUSTOM_FRAGMENT_BEFORE_LIGHTS:`${f} inrishiEdge = mix(2.33,-2.33,${p});\n${f} inrishiMask = smoothstep(inrishiEdge-0.045,inrishiEdge+0.045,${z});\nif (${p} <= 0.0) { inrishiMask = 0.0; }\nif (${p} >= 1.0) { inrishiMask = 1.0; }\nsurfaceAlbedo = mix(surfaceAlbedo,${v}(${IVORY_LINEAR.map(n=>n.toFixed(8)).join(",")}),inrishiMask);`};}
 }
 return new BodyWipe();
}
