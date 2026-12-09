// Procedural atmospheric effects; no car photographs or external VFX textures.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const rand=(a,b)=>a+Math.random()*(b-a);
function cloudSprite(dark){
 const n=128,c=document.createElement('canvas');c.width=c.height=n;const ctx=c.getContext('2d'),im=ctx.createImageData(n,n);
 // Multi-octave value noise creates soft, irregular smoke edges rather than flat circles.
 const grid=Array.from({length:17*17},()=>Math.random());
 const sample=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),tx=x-i,ty=y-j,s=tx*tx*(3-2*tx),t=ty*ty*(3-2*ty);const a=grid[(j%16)*17+i%16],b=grid[(j%16)*17+(i+1)%16],c=grid[((j+1)%16)*17+i%16],d=grid[((j+1)%16)*17+(i+1)%16];return (a+(b-a)*s)*(1-t)+(c+(d-c)*s)*t;};
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/(n-1),v=y/(n-1),r=Math.hypot((u-.5)*2,(v-.5)*2);const noise=.55*sample(u*4,v*4)+.30*sample(u*8,v*8)+.15*sample(u*15,v*15);const edge=clamp((1-r)*1.7);const a=clamp(edge*edge*(.18+noise*1.15));const i=(y*n+x)*4;const k=dark?24+noise*65:147+noise*103;im.data[i]=k;im.data[i+1]=k;im.data[i+2]=k+(dark?2:0);im.data[i+3]=Math.round(a*255);}
 ctx.putImageData(im,0,0);return c;
}
export function createVFX(back,front){
 const bc=back.getContext('2d'),fc=front.getContext('2d'),white=cloudSprite(false),black=cloudSprite(true);let w=0,h=0,dpr=1,particles=[],acc=0,flameAcc=0;
 const emit=(x,y,z,dark)=>particles.push({x,y,z,vx:rand(-.20,.20),vy:rand(.035,.16),vz:rand(-1.65,-.78),age:0,life:rand(.9,2.4),size:rand(.10,.18),dark,rot:rand(0,6.28)});
 function resize(W,H){w=W;h=H;dpr=Math.min(1.5,devicePixelRatio||1);for(const [c,ctx] of [[back,bc],[front,fc]]){c.width=Math.max(1,Math.round(w*dpr));c.height=Math.max(1,Math.round(h*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);}}
 function frame({dt,progress,heat,smokeStrength=0,project,visible}){
  bc.clearRect(0,0,w,h);fc.clearRect(0,0,w,h);if(!visible){particles=[];return {smokeParticles:0,flames:0};}
  const ground=project(0,.01,0),tip=project(0,.01,2.2),edge=project(1.0,.01,0);if(ground&&tip&&edge){const dx=tip.x-ground.x,dy=tip.y-ground.y,rx=Math.max(2,Math.hypot(dx,dy)),ry=Math.max(2,Math.hypot(edge.x-ground.x,edge.y-ground.y)*.48);bc.save();bc.translate(ground.x,ground.y);bc.rotate(Math.atan2(dy,dx));bc.scale(rx*1.12,ry);const shadow=bc.createRadialGradient(0,0,.12,0,0,1);shadow.addColorStop(0,'rgba(0,0,0,.68)');shadow.addColorStop(.58,'rgba(0,0,0,.36)');shadow.addColorStop(1,'rgba(0,0,0,0)');bc.fillStyle=shadow;bc.fillRect(-1,-1,2,2);bc.restore();}
  if(progress>.9){particles=[];return {smokeParticles:0,flames:0};}
  const strength=clamp(smokeStrength);acc+=dt*64*strength;while(acc>=1){acc--;for(const x of [-.79,.79])emit(x,.035,-1.20,false);}
  flameAcc+=dt*(2+heat*12)*(1-progress);while(flameAcc>=1){flameAcc--;emit(rand(-.07,.07),.21,-2.27,true);}
  particles=particles.filter(p=>p.age<p.life).slice(-300);for(const p of particles){p.age+=dt;p.x+=p.vx*dt+Math.sin(p.age*5+p.rot)*.025*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;const q=project(p.x,p.y,p.z),e=project(p.x,p.y+.25,p.z);if(!q||!e)continue;const age=p.age/p.life,sz=Math.max(2,Math.hypot(q.x-e.x,q.y-e.y)*(p.size+age*.58)*4);bc.save();bc.translate(q.x,q.y);bc.rotate(p.rot+p.age*.2);bc.globalAlpha=Math.sin(Math.PI*age)*strength*(p.dark?.20:.38);bc.drawImage(p.dark?black:white,-sz/2,-sz/2,sz,sz);bc.restore();}
  if(heat<.015)return {smokeParticles:particles.length,flames:0};let flames=0;for(const x of [-.065,.065]){const a=project(x,.22,-2.30),b=project(x+rand(-.018,.018),.24,-2.30-(.13+heat*.55));if(!a||!b)continue;const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);if(len<1||Math.max(a.x,b.x)<-16||Math.min(a.x,b.x)>w+16||Math.max(a.y,b.y)<-16||Math.min(a.y,b.y)>h+16)continue;fc.save();fc.translate(a.x,a.y);fc.rotate(Math.atan2(dy,dx));fc.globalCompositeOperation='lighter';const wide=clamp(len*.18,2,16),g=fc.createLinearGradient(0,0,len,0);g.addColorStop(0,`rgba(104,157,255,${.82*heat})`);g.addColorStop(.23,`rgba(255,250,219,${heat})`);g.addColorStop(.48,`rgba(255,155,37,${.90*heat})`);g.addColorStop(1,'rgba(255,35,0,0)');fc.fillStyle=g;fc.beginPath();fc.moveTo(0,-wide*.34);fc.bezierCurveTo(len*.25,-wide,len*.7,-wide*.55,len,0);fc.bezierCurveTo(len*.62,wide*.78,len*.22,wide*.54,0,wide*.34);fc.closePath();fc.fill();fc.restore();flames++;}return {smokeParticles:particles.length,flames};
 }
 return{resize,frame};
}
