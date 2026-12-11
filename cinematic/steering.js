// Front steering and wheel spin use different axes. Angles in radians.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export function steeringState(progress){
 const p=clamp(progress),t=clamp((p-.045)/.91);
 const curvature=Math.sin(Math.PI*t)**2;
 const wheelbase=2.457,track=1.604,center=.43*curvature;
 if(center<1e-7)return {left:0,right:0,cabin:0};
 const radius=wheelbase/Math.tan(center);
 return {left:Math.atan(wheelbase/(radius-track/2)),right:Math.atan(wheelbase/(radius+track/2)),cabin:center*12.4};
}
// Compose relative to imported bind pose, rather than adding yaw to the spinning local axis.
export const roadTravelRadians=delta=>Number.isFinite(delta)?delta*.018:0;
export function createVehicleRig(scene,{Vector3,Quaternion}){
 const get=name=>{const n=scene.getTransformNodeByName(name)||scene.getNodeByName(name);if(!n)throw Error('Missing rig node '+name);return n;};
 const bind=name=>{const n=get(name);return {n,q:n.rotationQuaternion?.clone()||Quaternion.FromEulerVector(n.rotation)};};
 const rear=['WHEEL_LR_169','WHEEL_RR_180','DISC_LR_195','DISC_RR_191'].map(bind);
 const left=['WHEEL_LF_160','DISC_LF_197'].map(bind),right=['WHEEL_RF_189','DISC_RF_193'].map(bind);
 const lf=bind('SUSP_LF_173'),rf=bind('SUSP_RF_171'),steering=bind('STEER_HR_143');
 const x=new Vector3(1,0,0),y=new Vector3(0,1,0);let rearSpin=0,frontSpin=0;
 const compose=(entry,yaw,spin,axis=x)=>{entry.n.rotationQuaternion=Quaternion.RotationAxis(y,yaw).multiply(entry.q).multiply(Quaternion.RotationAxis(axis,spin));};
 return {update({drive,progress,dt,roadDelta=null,reduced=false}){
  const a=reduced?steeringState(0):steeringState(progress);if(!reduced){const roll=Number.isFinite(roadDelta)?roadTravelRadians(roadDelta):null;rearSpin=(rearSpin+(roll??drive.rearOmega*dt))%(Math.PI*2);frontSpin=(frontSpin+(roll??drive.frontOmega*dt))%(Math.PI*2);}
  for(const e of rear)compose(e,0,rearSpin);for(const e of left)compose(e,a.left,frontSpin);for(const e of right)compose(e,a.right,frontSpin);
  compose(lf,a.left,0);compose(rf,a.right,0);compose(steering,0,a.cabin,y);
  return {...a,rearSpin,frontSpin};
 },nodeCount:11};
}
