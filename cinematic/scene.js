import {decodeRuntime} from './runtime-decode.js';
import {createScrollMotion} from './scroll-motion.js';
import {lightingProfile,applyStudioLighting} from "./lighting.js";
import {daylightAt} from "./day-state.js";
import "./portfolio-ui.js";
import {buildRoadside} from './roadside.js';
import {lightState,lampPhotometry} from './night-state.js';
import {createVehicleRig} from './steering.js';
import {motionFrame,clamp,mix} from './motion.js';
import {createEngineAudio} from './engine-audio.js';
import {driveState} from './driving.js';
import {exhaustHeat} from "./exhaust-state.js";
import {createVFX} from './vfx.js';
const $=s=>document.querySelector(s);
// Compressed static asset works on GitHub Pages without custom Content-Encoding.
// A named File lets Babylon detect the glTF binary; old browsers retain the original URL.
async function runtimeModel(){
 const original=new URL('./models/vehicle-91.glb',import.meta.url).href;
 if(typeof DecompressionStream!=='function'||typeof File!=='function')return original;
 try{
  const response=await fetch(new URL('./models/vehicle-runtime-v118.pack.gz',import.meta.url),{priority:'high'});if(!response.ok)throw Error('Runtime model HTTP '+response.status);
  const packed=await response.arrayBuffer();let buffer;
  if(typeof Worker==='function'){
   const worker=new Worker(new URL('./runtime-worker.js',import.meta.url),{type:'module'});
   try{buffer=await new Promise((resolve,reject)=>{worker.onmessage=({data})=>data.error?reject(Error(data.error)):resolve(data.buffer);worker.onerror=e=>reject(Error(e.message||'Runtime worker failed'));worker.postMessage(packed);});}catch(e){buffer=await decodeRuntime(packed);}finally{worker.terminate();}
  }else buffer=await decodeRuntime(packed);
  if(buffer.byteLength<10000000)throw Error('Incomplete runtime model');return new File([buffer],'vehicle-runtime.glb',{type:'model/gltf-binary'});
 }catch(e){console.warn('Compressed model unavailable; using original model.',e);return original;}
}
buildRoadside();
const audio=createEngineAudio({status:$('#audio-status')});
const hero=$('.hero'),stage=$('.hero-stage'),journey=$('.journey'),road=$('.road'),chapters=[...document.querySelectorAll('.road-chapter,.day-project')];
const motion=()=>motionFrame({y:scrollY,heroTop:hero.offsetTop,heroHeight:hero.offsetHeight,stage:stage.getBoundingClientRect(),road:road.getBoundingClientRect(),journey:journey.getBoundingClientRect(),vh:innerHeight,navHeight:0});
let current=motion(),night={values:[],level:0,index:-1},daylight=0,velocity=0,clock=0,last=performance.now(),heat=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const syncReveal=()=>document.documentElement.classList.toggle('cinematic-proximity',!reduced.matches&&!window.__v119?.error);syncReveal();reduced.addEventListener('change',syncReveal);
// Scroll, roadside lighting and audio must work even when the GPU is unavailable.
const scrollMotion=createScrollMotion(scrollY,performance.now());
let motionSample=scrollMotion.sample(scrollY,performance.now());
function sampleInput(now=performance.now()){
 motionSample=scrollMotion.sample(scrollY,now);velocity=motionSample.velocity;current=motion();
 audio.update({progress:current.p,velocity,heat,visible:current.fade>.12});
}
// Scroll delivery and audio fade are not gated by the 3D renderer's frame cadence.
window.addEventListener('scroll',()=>sampleInput(),{passive:true});
const inputTimer=setInterval(()=>sampleInput(),80);
window.addEventListener('pagehide',()=>clearInterval(inputTimer),{once:true});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
function experience(now){const rawDt=Math.max(0,(now-last)/1000),dt=Math.min(.05,rawDt);last=now;clock+=dt;sampleInput(performance.now());const carY=current.y+current.h*.5;const d=$(".daylight-zone").getBoundingClientRect();daylight=daylightAt({carY,dayTop:d.top,dayBottom:d.bottom,transition:Math.min(280,innerHeight*.36),progress:current.p});document.documentElement.style.setProperty("--daylight",daylight.toFixed(4));
 night=lightState({carY,centers:chapters.map(c=>{const r=c.getBoundingClientRect();return r.top+r.height/2;}),progress:current.p,range:Math.min(580,Math.max(340,innerHeight*.58))});
 chapters.forEach((c,i)=>{c.style.setProperty('--lit',night.values[i].toFixed(4));c.classList.toggle('car-near',night.values[i]>.06);});
 // Exhaust heat is updated by the render loop, not by this independent UI RAF.
 $('#progress').textContent=String(Math.round(current.chapter*100)).padStart(2,'0')+'%';
 window.__v119={...(window.__v119||{}),progress:current.p,lightIndex:night.index,lightLevel:night.level,levels:night.values,daylight,audio:audio.state,motionSample,carY,plate:'91'};requestAnimationFrame(experience);
}requestAnimationFrame(experience);
init().catch(showFailure);
function showFailure(e){document.documentElement.classList.remove('cinematic-proximity');console.error('Vehicle initialization:',e);const status=$('#render-status');status.hidden=true;$('#vehicle-layer').style.visibility='hidden';window.__v119={...window.__v119,ready:false,error:String(e?.message||e)};}
async function init(){
 const canvas=$('#vehicle'),layer=$('#vehicle-layer'),status=$('#render-status');
 const place=m=>{layer.style.width=`${Math.round(m.w)}px`;layer.style.height=`${Math.round(m.h)}px`;layer.style.transform=`translate3d(${m.x}px,${m.y}px,0)`;layer.style.opacity=m.fade;layer.style.visibility=m.fade>.005?'visible':'hidden';};
 place(motion());
 // Audio is initialized above, before loading the model.
 // Avoid a second GL context probe; the locally bundled viewer owns the actual canvas context.
 const modelPromise=runtimeModel();const {cx:BabylonViewer,V:Vector3,M:Matrix,bl:DirectionalLight,ao:Quaternion}=await import('./vendor/index-3iDVoJzw.js');

 let details;const viewer=await BabylonViewer.CreateViewerForCanvas(canvas,{engine:'WebGL',antialias:true,adaptToDeviceRatio:false,autoSuspendRendering:false,useRightHandedSystem:true,clearColor:[0,0,0,0],environmentLighting:'auto',environmentSkybox:'',environmentConfig:{intensity:.82,rotation:.5},cameraAutoOrbit:{enabled:false},shadowConfig:{quality:'none'},postProcessing:{toneMapping:'neutral',exposure:1.0,contrast:1.02,ssao:'disabled'},onInitialized:v=>{details=v}});
 const model=await modelPromise;const modelSource=typeof model==='string'?'original-url':'compressed-runtime';await viewer.loadModel(model,{pluginExtension:'.glb'});
 const {scene,camera}=details,engine=scene.getEngine();const drawable=scene.meshes.filter(m=>m.getTotalVertices?.()>0);if(!drawable.length)throw Error('Model loaded without drawable geometry');
 // A real directional key light illuminates the PBR materials from the active lamp side.
 const studioLights=scene.lights.map(light=>({light,intensity:light.intensity,specular:light.specular?.asArray()}));
 if(DirectionalLight.prototype.getClassName?.()!=='DirectionalLight'||typeof Quaternion.RotationAxis!=='function')throw Error('Renderer API mismatch: light or quaternion export');
 const streetKey=new DirectionalLight('Roadside warm key',new Vector3(-.55,-1,.12),scene);streetKey.diffuse.set(1,.91,.79);streetKey.specular.set(.24,.22,.20);streetKey.intensity=0;
 camera.detachControl();camera.lowerBetaLimit=.001;camera.upperBetaLimit=Math.PI-.001;camera.lowerRadiusLimit=.01;camera.upperRadiusLimit=100;camera.fov=.64;camera.minZ=.05;camera.maxZ=100;
 const rig=createVehicleRig(scene,{Vector3,Quaternion});
 const paints=scene.materials.filter(m=>m.name==='CarPaint_flake'&&m.albedoColor);if(!paints.length)throw Error('Body paint material not found');
 // Preserve all imported PBR properties, including carbon clearcoat, glass and the red paint.
 // Original red paint is retained for every chapter.

 const center=new Vector3(0,.635,0);const corners=[];for(const x of [-1.02,1.02])for(const y of [-.015,1.30])for(const z of [-2.32,2.32])corners.push([x,y-.635,z]);
 const fitRadius=(m)=>{const a=m.alpha,b=m.beta,eye=[Math.cos(a)*Math.sin(b),Math.cos(b),Math.sin(a)*Math.sin(b)],right=[Math.sin(a),0,-Math.cos(a)],up=[-Math.cos(a)*Math.cos(b),Math.sin(b),-Math.sin(a)*Math.cos(b)];const dot=(x,y)=>x.reduce((t,v,i)=>t+v*y[i],0),tan=Math.tan(camera.fov/2),aspect=m.w/m.h;let r=0;for(const q of corners){const d=dot(q,eye);r=Math.max(r,d+Math.abs(dot(q,right))/(tan*aspect*.88),d+Math.abs(dot(q,up))/(tan*.88));}return Math.max(3,r);};
 const fx=createVFX($('#smoke'),$('#vfx'));let W=0,H=0,pixelScale=0,renderLast=performance.now(),frame,dt=0,smokeStrength=0,firstRendered=false,frameCount=0,effectClock=0,flameFrames=0,smokeFrames=0;
 const qa=new URLSearchParams(location.search).get("cinematic-qa")==="1";
 // Real-time wheel/disc rig and scroll camera. One loaded model, no swapping scenes.
 function update(){const now=performance.now();dt=Math.min(.05,Math.max(0,(now-renderLast)/1000));renderLast=now;sampleInput(now);frame=current;effectClock+=firstRendered?Math.max(.016,dt):0;heat=exhaustHeat(effectClock,frame.p,velocity,reduced.matches);place(frame);const w=Math.round(frame.w),h=Math.round(frame.h);if(w!==W||h!==H){W=w;H=h;const quality=Math.max(.5,Math.min(1.5,devicePixelRatio||1,Math.sqrt(2200000/Math.max(1,w*h))));if(Math.abs(quality-pixelScale)>.10&&typeof engine.setHardwareScalingLevel==='function'){engine.setHardwareScalingLevel(1/quality);pixelScale=quality;}engine.resize();fx.resize(w,h);}
  camera.setTarget(center);camera.alpha=frame.alpha;camera.beta=frame.beta;camera.radius=fitRadius(frame);camera.getViewMatrix(true);
  const drive=driveState({progress:frame.p,velocity,clock});smokeStrength=drive.smoke;const roadDelta=frame.p>.95&&lastRenderProgress>.95?scrollY-lastRenderY:null;lastRenderY=scrollY;lastRenderProgress=frame.p;const pose=rig.update({drive,progress:frame.p,dt,roadDelta,reduced:reduced.matches});if(lastFrontSpin!==null&&frame.p>.95&&!reduced.matches){const delta=Math.abs(Math.atan2(Math.sin(pose.frontSpin-lastFrontSpin),Math.cos(pose.frontSpin-lastFrontSpin)));if(delta>.0001){rollingFrames++;rollingDistance+=delta;}}lastFrontSpin=pose.frontSpin;
  const roadBlend=clamp((frame.p-.12)/.88),illum=night.level;
  // Night ambient drops before road entry; the warm source increases only at an active chapter.
  const lightProfile=lightingProfile({roadBlend,daylight:1});
  scene.environmentIntensity=lightProfile.environment;
  applyStudioLighting(studioLights,lightProfile);
  const lampOnRight=innerWidth>760&&(night.index<0||chapters[night.index].classList.contains('left'));
  const lampRect=chapters[night.index]?.getBoundingClientRect();const offset=lampRect?lampRect.top+lampRect.height*.5-(frame.y+frame.h*.5):0;const lighting=lampPhotometry({level:illum*roadBlend,offsetPx:offset,roadWidthPx:road.getBoundingClientRect().width,lampRight:lampOnRight});
  streetKey.direction.set(...lighting.direction);streetKey.intensity=lighting.intensity;
  details.markSceneMutated();window.__v119={...window.__v119,ready:firstRendered,error:null,meshes:drawable.length,riggedNodes:rig.nodeCount,steering:pose,lampDistance:lighting.distance,rearRpm:drive.rpm,slipMps:drive.slipMps,smokeStrength,lightIntensity:streetKey.intensity,environmentIntensity:scene.environmentIntensity,paintMaterials:paints.length,paintMode:"original-red",modelSource,originalMaterialProperties:true,daylight,renderProgress:frame.p,renderDaylight:daylight,rollingFrames,rollingDistance};
 }
 let frameFailed=false;let rollingFrames=0,rollingDistance=0,lastFrontSpin=null,lastRenderY=scrollY,lastRenderProgress=current.p;
 scene.onBeforeRenderObservable.add(()=>{if(frameFailed)return;try{update();}catch(e){frameFailed=true;showFailure(e);}});
 scene.onAfterRenderObservable.add(()=>{if(frameFailed||!frame)return;frameCount++;window.__v119.frameCount=frameCount;window.__v119.activeMeshes=scene.getActiveMeshes().length;window.__v119.heat=heat;if(!firstRendered&&scene.isReady()){firstRendered=true;window.__v119.firstRenderMs=Math.round(performance.now());layer.classList.add("vehicle-revealed");}window.__v119.ready=firstRendered;if(reduced.matches)return;const viewport=camera.viewport.toGlobal(W,H),matrix=scene.getTransformMatrix();const project=(x,y,z)=>{const q=Vector3.Project(new Vector3(x,y,z),Matrix.Identity(),matrix,viewport);return Number.isFinite(q.x)&&Number.isFinite(q.y)&&q.z>=0&&q.z<=1?q:null;};try{const effects=fx.frame({dt,progress:frame.p,heat,smokeStrength,project,visible:frame.fade>.01});
 const state=window.__v119;state.effects=effects;
 if(effects.smokeParticles>0)smokeFrames++;
 if(effects.flames>0){flameFrames++;if(qa&&!window.__cinematicEvidence?.flame){const c=$('#vfx'),pixels=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let lit=0;for(let i=3;i<pixels.length;i+=4)if(pixels[i]>8)lit++;if(lit>0){window.__cinematicEvidence={flame:{png:c.toDataURL('image/png'),litPixels:lit,frame:frameCount,heat,flames:effects.flames}};}}}
 state.effectHistory={flameFrames,smokeFrames,effectClock};
 }catch(e){frameFailed=true;showFailure(e);}});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();showFailure(Error('Graphics context lost'));});
 update();status.hidden=true;
}
