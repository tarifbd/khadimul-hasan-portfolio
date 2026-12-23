/* One WebGL scene behind the whole page.
   Hero: a suited 3D figure turns to face the visitor as you scroll.
   After the hero it dissolves into a field of glowing particles that reshapes for each section. */
import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {MeshSurfaceSampler} from 'three/addons/math/MeshSurfaceSampler.js';

{
const D=document,root=D.documentElement;
const canvas=D.getElementById('gl'),wrap=D.getElementById('heroWrap');
const bar=D.getElementById('hbar'),htxt=D.getElementById('htxt'),photo=D.getElementById('photo');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lite=matchMedia('(max-width:900px), (pointer:coarse)').matches;
const ready=()=>{window.__glReady=true;dispatchEvent(new Event('gl-ready'))};

let renderer=null;
try{renderer=new THREE.WebGLRenderer({canvas,antialias:!lite,powerPreference:'high-performance'})}catch(e){renderer=null}
if(!renderer){root.classList.add('no3d');ready()}
else{
root.classList.add('gl');
if(photo.dataset.src){photo.src=photo.dataset.src;photo.hidden=false}
const PR=Math.min(devicePixelRatio,lite?1.3:1.6);
renderer.setPixelRatio(PR);
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
const scene=new THREE.Scene();
scene.fog=new THREE.Fog(0x05070c,13,30);
const cam=new THREE.PerspectiveCamera(34,1,.1,120);

/* ---------- living gradient background (full-screen shader) ---------- */
const bgU={uT:{value:0},uA:{value:new THREE.Color(0x1b2a55)},uB:{value:new THREE.Color(0x3a0f12)},uBase:{value:new THREE.Color(0x05070c)},uAr:{value:1}};
const bgMat=new THREE.ShaderMaterial({uniforms:bgU,depthWrite:false,depthTest:false,
 vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,.9999,1.);}`,
 fragmentShader:`uniform float uT,uAr;uniform vec3 uA,uB,uBase;varying vec2 vUv;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 void main(){vec2 q=vec2(vUv.x*uAr,vUv.y);
  vec2 c1=vec2(uAr*(.74+.07*sin(uT*.13)),.58+.1*cos(uT*.11));
  vec2 c2=vec2(uAr*(.18+.1*cos(uT*.09)),.18+.08*sin(uT*.15));
  vec2 c3=vec2(uAr*(.5+.25*sin(uT*.05)),1.05);
  float b1=exp(-dot(q-c1,q-c1)*2.),b2=exp(-dot(q-c2,q-c2)*2.6),b3=exp(-dot(q-c3,q-c3)*3.5);
  vec3 col=uBase+uA*b1*.55+uB*b2*.45+mix(uA,uB,.5)*b3*.25;
  col+=(h(gl_FragCoord.xy+fract(uT))-.5)*.012;
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`});
const bg=new THREE.Mesh(new THREE.PlaneGeometry(2,2),bgMat);bg.frustumCulled=false;bg.renderOrder=-10;scene.add(bg);

/* ---------- lights ---------- */
const hemi=new THREE.HemisphereLight(0xcfdcff,0x1a120c,1.2);scene.add(hemi);
const key=new THREE.DirectionalLight(0xffffff,2.6);key.position.set(3,6,6);scene.add(key);
const rim=new THREE.DirectionalLight(0x4d8bff,3.6);rim.position.set(-5,4,-5);scene.add(rim);
const rim2=new THREE.DirectionalLight(0xe6261f,2.6);rim2.position.set(5,2,-4);scene.add(rim2);

/* ---------- hero rig: figure, platform, orbits ---------- */
const rig=new THREE.Group();scene.add(rig);
const man=new THREE.Group();rig.add(man);
const fade=[];
const reg=(m,base=1)=>{m.transparent=true;m.userData.base=base;m.opacity=base;fade.push(m);return m};
const M=(c,r=.55,m=0)=>reg(new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m}));
const suit=M(0x1d2638,.45,.15),pants=M(0x141922,.6),skin=M(0xb98060,.5),hair=M(0x15110e,.85),shirt=M(0xf2f2ef,.45),tie=M(0xe6261f,.35,.1),shoe=M(0x0b0b0c,.25,.3),seam=M(0x111725,.7),eye=M(0x1a1410,.3),lip=M(0x8a4b3a,.5);
tie.emissive=new THREE.Color(0x5a0806);
const parts=[];
function part(geo,mat,x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.scale.set(sx,sy,sz);man.add(m);parts.push(m);return m}
const leg=new THREE.CapsuleGeometry(.17,1.2,6,16);
part(leg,pants,-.19,.92,0);part(leg,pants,.19,.92,0);
const sh=new THREE.CapsuleGeometry(.12,.28,4,12);
part(sh,shoe,-.19,.1,.08,Math.PI/2,0,0,1.05,1,.75);part(sh,shoe,.19,.1,.08,Math.PI/2,0,0,1.05,1,.75);
part(new THREE.CapsuleGeometry(.44,.72,8,24),suit,0,2.12,0,0,0,0,1,1,.6);
part(new THREE.CylinderGeometry(.46,.36,.34,24),suit,0,1.62,0,0,0,0,1,1,.6);
part(new THREE.ConeGeometry(.18,.52,3),shirt,0,2.52,.2,Math.PI,0,0,1,1,.35);
part(new THREE.BoxGeometry(.09,.06,.04),tie,0,2.66,.255);
part(new THREE.ConeGeometry(.07,.5,4),tie,0,2.4,.25,Math.PI,Math.PI/4,0,1,1,.45);
part(new THREE.BoxGeometry(.03,.95,.02),seam,0,2.1,-.265);
const arm=new THREE.CapsuleGeometry(.13,.98,6,16);
part(arm,suit,-.57,2.0,0,0,0,.13);part(arm,suit,.57,2.0,0,0,0,-.13);
const hand=new THREE.SphereGeometry(.11,16,12);
part(hand,skin,-.65,1.36,.02);part(hand,skin,.65,1.36,.02);
part(new THREE.CylinderGeometry(.11,.12,.22,16),skin,0,2.82,0);
part(new THREE.SphereGeometry(.29,32,24),skin,0,3.12,.01,0,0,0,.9,1.1,1);
part(new THREE.SphereGeometry(.3,32,24,0,Math.PI*2,0,Math.PI*.5),hair,0,3.18,-.02,-.18,0,0,.94,1,1);
part(new THREE.SphereGeometry(.29,32,24),hair,0,3.08,-.07,0,0,0,.9,1.02,.86);
const ey=new THREE.SphereGeometry(.028,10,8);
part(ey,eye,-.09,3.15,.255);part(ey,eye,.09,3.15,.255);
part(new THREE.BoxGeometry(.12,.02,.02),lip,0,3.0,.26);
const earG=new THREE.SphereGeometry(.06,12,10);
part(earG,skin,-.27,3.1,0,0,0,0,.5,1,.8);part(earG,skin,.27,3.1,0,0,0,0,.5,1,.8);

const plat=new THREE.Mesh(new THREE.CylinderGeometry(1.25,1.35,.14,64),M(0x141a26,.3,.6));plat.position.y=-.07;rig.add(plat);
const glowMat=reg(new THREE.MeshBasicMaterial({color:new THREE.Color(0xe6261f).multiplyScalar(2.2)}));
const glow=new THREE.Mesh(new THREE.TorusGeometry(1.3,.025,8,96),glowMat);glow.rotation.x=Math.PI/2;rig.add(glow);
const floorMat=M(0x0c111a,.22,.85);
const floor=new THREE.Mesh(new THREE.CircleGeometry(9,64),floorMat);floor.rotation.x=-Math.PI/2;floor.position.y=-.15;rig.add(floor);
const grid=new THREE.PolarGridHelper(8,16,10,64,0x1f2a40,0x1a2234);grid.position.y=-.14;reg(grid.material,1);rig.add(grid);
const globeMat=reg(new THREE.MeshBasicMaterial({color:0x4d8bff,wireframe:true}),.12);
const globe=new THREE.Mesh(new THREE.IcosahedronGeometry(3.2,2),globeMat);globe.position.set(0,2.2,-4.5);rig.add(globe);
const orbits=[];
[[0xe6261f,1.9,.35,0],[0x4d8bff,2.2,-.5,1],[0xffb400,2.5,.15,2]].forEach(([c,r,tilt,i])=>{
 const g=new THREE.Group();g.position.y=1.9;g.rotation.set(Math.PI/2+tilt,0,tilt*.6);
 g.add(new THREE.Mesh(new THREE.TorusGeometry(r,.02,8,160),reg(new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(2)}),.9)));
 for(let k=0;k<3;k++){const a=k*Math.PI*2/3+i;const s=new THREE.Mesh(new THREE.SphereGeometry(.07,16,12),reg(new THREE.MeshStandardMaterial({color:0xffffff,emissive:c,emissiveIntensity:2.2})));s.position.set(Math.cos(a)*r,Math.sin(a)*r,0);g.add(s)}
 rig.add(g);orbits.push(g);
});
const blocks=[];
const bcol=[0xe6261f,0xffb400,0x4d8bff,0x2fd184];
for(let i=0;i<10;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.22,.22,.22),reg(new THREE.MeshStandardMaterial({color:bcol[i%4],emissive:bcol[i%4],emissiveIntensity:.6,roughness:.3,metalness:.4})));const a=i/10*Math.PI*2;b.position.set(Math.cos(a)*(3.2+(i%3)*.5),.6+(i%5)*.7,Math.sin(a)*(3.2+(i%3)*.5));b.userData.s=.4+Math.random();rig.add(b);blocks.push(b)}

/* ---------- particle shapes ---------- */
const N=lite?6000:14000;
const rnd=Math.random,TAU=Math.PI*2,CY=1.9;
const shapes={};
const mk=f=>{const a=new Float32Array(N*3),v=new THREE.Vector3();for(let i=0;i<N;i++){f(v,i);a[i*3]=v.x;a[i*3+1]=v.y;a[i*3+2]=v.z}return a};
const onSphere=(v,r)=>{const u=rnd()*2-1,t=rnd()*TAU,s=Math.sqrt(1-u*u);return v.set(Math.cos(t)*s*r,u*r,Math.sin(t)*s*r)};
const jit=(v,a)=>v.set(v.x+(rnd()-.5)*a,v.y+(rnd()-.5)*a,v.z+(rnd()-.5)*a);

// figure: points on the figure's own surface, so the solid body can dissolve into them
{man.updateMatrixWorld(true);
 const samplers=parts.map(m=>{const s=new MeshSurfaceSampler(m).build();const d=s.distribution;const area=d?d[d.length-1]:1;const sc=m.scale;return{m,s,w:area*((sc.x+sc.y+sc.z)/3)**2}});
 const tot=samplers.reduce((a,b)=>a+b.w,0);
 const cum=[];let acc=0;samplers.forEach(x=>{acc+=x.w/tot;cum.push(acc)});
 const p=new THREE.Vector3();
 shapes.figure=mk((v,i)=>{
  if(i<N*.16){const a=rnd()*TAU,r=1.3+(rnd()-.5)*.08;return v.set(Math.cos(a)*r,0,Math.sin(a)*r)}
  const x=rnd();let k=cum.findIndex(c=>c>=x);if(k<0)k=cum.length-1;
  samplers[k].s.sample(p);p.applyMatrix4(samplers[k].m.matrix);return v.copy(p)});
}
shapes.globe=mk((v,i)=>{
 if(i<N*.72){onSphere(v,1.7);v.y+=CY;return v}
 const ring=i%3,a=rnd()*TAU,r=[2.15,2.45,2.75][ring]+(rnd()-.5)*.04,t=[.5,-.35,.15][ring];
 v.set(Math.cos(a)*r,0,Math.sin(a)*r);v.applyAxisAngle(new THREE.Vector3(1,0,0),t);v.applyAxisAngle(new THREE.Vector3(0,0,1),t*.7);v.y+=CY;return v});
shapes.four=mk((v,i)=>{ // four disciplines: four spheres on a tetrahedron, joined by beams
 const P=[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]].map(q=>new THREE.Vector3(...q).multiplyScalar(1.05));
 if(i<N*.7){const k=i%4;onSphere(v,.55+rnd()*.06);v.add(P[k]);v.y+=CY;return v}
 const e=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]][i%6],t=rnd();v.copy(P[e[0]]).lerp(P[e[1]],t);jit(v,.06);v.y+=CY;return v});
shapes.net=mk((v,i)=>{ // a small neural network: layers of nodes and the links between them
 const L=[4,7,7,5,2],X=[-2.2,-1.1,0,1.1,2.2];
 const node=(l,n)=>new THREE.Vector3(X[l],CY+(n-(L[l]-1)/2)*.55,0);
 if(i<N*.45){const l=i%5,n=Math.floor(rnd()*L[l]);onSphere(v,.11);v.add(node(l,n));return v}
 const l=Math.floor(rnd()*4),a=node(l,Math.floor(rnd()*L[l])),b=node(l+1,Math.floor(rnd()*L[l+1]));v.copy(a).lerp(b,rnd());v.z+=(rnd()-.5)*.03;return v});
shapes.knot=mk(v=>{const t=rnd()*TAU,p=2,q=3,r=Math.cos(q*t)+2;v.set(r*Math.cos(p*t),r*Math.sin(p*t),-Math.sin(q*t)).multiplyScalar(.62);
 const a=rnd()*TAU,rr=.26*Math.sqrt(rnd());v.x+=Math.cos(a)*rr;v.y+=Math.sin(a)*rr*.8;v.z+=Math.sin(a+1)*rr;v.y+=CY;return v});
shapes.helix=mk((v,i)=>{const t=rnd(),y=.1+t*3.6,a=t*TAU*3;
 if(i%5===0){const s=Math.round(t*24)/24,ys=.1+s*3.6,as=s*TAU*3,u=rnd();v.set(Math.cos(as)*.95*(1-2*u),ys,Math.sin(as)*.95*(1-2*u));return jit(v,.03)}
 const o=i%2?Math.PI:0;v.set(Math.cos(a+o)*.95,y,Math.sin(a+o)*.95);return jit(v,.09)});
shapes.bars=mk((v,i)=>{ // seven organisations as a rising 3D bar chart
 if(i<N*.14){return v.set((rnd()-.5)*5.2,.2,(rnd()-.5)*1.6)}
 const H=[.8,1.2,1.6,2.0,2.4,2.8,3.2],k=i%7,w=.42,x0=-2.1+k*.7,h=H[k];
 v.set(x0+(rnd()-.5)*w,.2+rnd()*h,(rnd()-.5)*w);
 const f=Math.floor(rnd()*3);if(f===0)v.x=x0+(rnd()<.5?-w/2:w/2);else if(f===1)v.z=rnd()<.5?-w/2:w/2;else v.y=.2+h;return v});
shapes.ring=mk((v,i)=>{const a=rnd()*TAU,big=i%4!==0,R=big?2.5:2.95,r=big?.16:.05;const b=rnd()*TAU;
 v.set((R+Math.cos(b)*r)*Math.cos(a),Math.sin(b)*r,(R+Math.cos(b)*r)*Math.sin(a));v.applyAxisAngle(new THREE.Vector3(1,0,0),.22);v.y+=CY;return v});
shapes.cube=mk(v=>{const g=[-1.2,-.4,.4,1.2],ax=Math.floor(rnd()*3),c=[g[Math.floor(rnd()*4)],g[Math.floor(rnd()*4)]],t=(rnd()*2-1)*1.2;
 if(ax===0)v.set(t,c[0],c[1]);else if(ax===1)v.set(c[0],t,c[1]);else v.set(c[0],c[1],t);jit(v,.03);
 v.applyAxisAngle(new THREE.Vector3(1,0,0),.55);v.applyAxisAngle(new THREE.Vector3(0,0,1),.35);v.y+=CY;return v});
{const ico=new THREE.IcosahedronGeometry(1.85,1),eg=new THREE.EdgesGeometry(ico),ep=eg.attributes.position.array,ne=ep.length/6,vp=ico.attributes.position.array,nv=vp.length/3;
 shapes.ico=mk((v,i)=>{if(i%6===0){const k=Math.floor(rnd()*nv);v.set(vp[k*3],vp[k*3+1],vp[k*3+2]);jit(v,.12)}else{const k=Math.floor(rnd()*ne),t=rnd();v.set(ep[k*6]+(ep[k*6+3]-ep[k*6])*t,ep[k*6+1]+(ep[k*6+4]-ep[k*6+1])*t,ep[k*6+2]+(ep[k*6+5]-ep[k*6+2])*t);jit(v,.025)}v.y+=CY;return v});}
shapes.brain=mk(v=>{onSphere(v,1);const d=1+.16*Math.sin(3*v.x+1)*Math.sin(4*v.y)*Math.sin(5*v.z+2)+.08*Math.sin(9*v.y);v.multiplyScalar(1.65*d*(.9+rnd()*.1));v.y+=CY;return v});
shapes.stack=mk(v=>{const k=Math.floor(rnd()*6),r=1.9-k*.26,a=rnd()*TAU,rr=r*Math.sqrt(.75+rnd()*.25);v.set(Math.cos(a)*rr,.5+k*.55+(rnd()-.5)*.06,Math.sin(a)*rr);return v});
shapes.seal=mk((v,i)=>{const a=rnd()*TAU;
 if(i%3===0){const sp=12,f=a*sp/TAU,m=Math.abs(f-Math.round(f)),r=1.55+.45*(1-m*2);v.set(Math.cos(a)*r,Math.sin(a)*r,(rnd()-.5)*.12)}
 else if(i%3===1){const r=1.2+(rnd()-.5)*.05;v.set(Math.cos(a)*r,Math.sin(a)*r,(rnd()-.5)*.1)}
 else{const r=1.05*Math.sqrt(rnd());v.set(Math.cos(a)*r,Math.sin(a)*r,(rnd()-.5)*.2)}
 v.y+=CY;return v});
{const c=D.createElement('canvas');c.width=400;c.height=200;const x=c.getContext('2d');x.fillStyle='#fff';x.font='900 170px Arial Black, Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('KH',200,104);
 const px=x.getImageData(0,0,400,200).data,pts=[];for(let yy=0;yy<200;yy+=2)for(let xx=0;xx<400;xx+=2)if(px[(yy*400+xx)*4+3]>128)pts.push([xx,yy]);
 shapes.kh=mk((v,i)=>{if(!pts.length)return onSphere(v,1.5).add(new THREE.Vector3(0,CY,0));const p=pts[Math.floor(rnd()*pts.length)];return v.set((p[0]-200)/200*1.8+(rnd()-.5)*.02,CY-(p[1]-100)/200*1.8+(rnd()-.5)*.02,(rnd()-.5)*.3)});}

/* ---------- particle system with a morph shader ---------- */
const geo=new THREE.BufferGeometry();
const aTo=new THREE.BufferAttribute(new Float32Array(shapes.figure),3),aFrom=new THREE.BufferAttribute(new Float32Array(shapes.figure),3);
const aR=new Float32Array(N),aDir=new Float32Array(N*3);
for(let i=0;i<N;i++){aR[i]=rnd();const v=onSphere(new THREE.Vector3(),1);aDir[i*3]=v.x;aDir[i*3+1]=v.y;aDir[i*3+2]=v.z}
geo.setAttribute('position',aTo);geo.setAttribute('aFrom',aFrom);geo.setAttribute('aR',new THREE.BufferAttribute(aR,1));geo.setAttribute('aDir',new THREE.BufferAttribute(aDir,3));
const U={uMix:{value:1},uT:{value:0},uSize:{value:lite?34:24},uPx:{value:PR},uAmp:{value:reduce?0:1},uAlpha:{value:0},uMouse:{value:new THREE.Vector3(99,99,99)},uMouseOn:{value:0},uC1:{value:new THREE.Color(0xe6261f)},uC2:{value:new THREE.Color(0x4d8bff)},uGain:{value:1},uLight:{value:0}};
const pMat=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
 vertexShader:`attribute vec3 aFrom,aDir;attribute float aR;uniform float uMix,uT,uSize,uPx,uAmp,uMouseOn,uLight;uniform vec3 uMouse;varying float vR,vA;
 void main(){float k=clamp(uMix*1.45-aR*.45,0.,1.);k=k*k*(3.-2.*k);
  vec3 p=mix(aFrom,position,k);
  p+=aDir*sin(k*3.14159)*(.6+aR*.9);
  p+=aDir*sin(uT*1.2+aR*40.)*.035*uAmp;
  vec4 w=modelMatrix*vec4(p,1.);
  vec3 d=w.xyz-uMouse;float dl=length(d)+1e-4;
  w.xyz+=d/dl*uMouseOn*(1.-smoothstep(0.,1.4,dl))*.6;
  vec4 mv=viewMatrix*w;gl_Position=projectionMatrix*mv;
  gl_PointSize=uSize*uPx*(.45+aR*.9)*(1.+uLight*.7)/-mv.z;
  vR=aR;vA=.6+.4*sin(uT*2.+aR*60.)*uAmp;}`,
 fragmentShader:`uniform vec3 uC1,uC2;uniform float uAlpha,uGain,uLight;varying float vR,vA;
 void main(){vec2 c=gl_PointCoord-.5;float d=length(c);if(d>.5)discard;float a=smoothstep(.5,0.,d);a=mix(a*a,min(1.,a*1.6),uLight);
  vec3 col=mix(uC1,uC2,vR)*uGain*(1.+(1.-d*2.)*.7);
  gl_FragColor=vec4(col,a*uAlpha*vA);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`});
const cloud=new THREE.Points(geo,pMat);cloud.frustumCulled=false;
const cg=new THREE.Group();cg.add(cloud);scene.add(cg);

// background dust
const DN=lite?260:700,dp=new Float32Array(DN*3);
for(let i=0;i<DN;i++){const r=5+rnd()*12,t=rnd()*TAU;dp[i*3]=Math.cos(t)*r;dp[i*3+1]=(rnd()-.3)*12;dp[i*3+2]=Math.sin(t)*r-4}
const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(dp,3));
const dust=new THREE.Points(dg,new THREE.PointsMaterial({color:0x9fb6ff,size:.035,transparent:true,opacity:.6,depthWrite:false}));scene.add(dust);

/* ---------- post-processing ---------- */
let composer=null,bloom=null;
if(!lite){try{composer=new EffectComposer(renderer);composer.setPixelRatio(PR);composer.addPass(new RenderPass(scene,cam));bloom=new UnrealBloomPass(new THREE.Vector2(512,512),.75,.5,.62);composer.addPass(bloom);composer.addPass(new OutputPass())}catch(e){composer=null}}

/* ---------- per-section look ---------- */
const CFG={
 hero:{s:'figure',c:[0xe6261f,0x4d8bff],b:[0x1b2a55,0x3a0f12],fx:.42,a:1},
 stats:{s:'globe',c:[0x4d8bff,0x2fd184],b:[0x123a4a,0x10204a],fx:0,a:.45},
 about:{s:'globe',c:[0x4d8bff,0x2fd184],b:[0x123a4a,0x10204a],fx:.58,a:.85},
 expertise:{s:'four',c:[0xffb400,0x4d8bff],b:[0x3a2a0a,0x10204a],fx:-.62,a:.5},
 aiml:{s:'net',c:[0x2fd184,0xc58bff],b:[0x0d3a2a,0x2a1450],fx:.55,a:.75},
 services:{s:'knot',c:[0xffb400,0xe6261f],b:[0x3a2a0a,0x3a0f12],fx:0,a:.5},
 experience:{s:'helix',c:[0x4d8bff,0xffb400],b:[0x10204a,0x3a2a0a],fx:-.6,a:.55},
 employers:{s:'bars',c:[0x2fd184,0x4d8bff],b:[0x0d3a2a,0x10204a],fx:.5,a:.55},
 clients:{s:'ring',c:[0x4d8bff,0x2fd184],b:[0x10204a,0x0d3a2a],fx:0,a:.8},
 projects:{s:'cube',c:[0xe6261f,0xffb400],b:[0x3a0f12,0x3a2a0a],fx:.6,a:.5},
 websites:{s:'ico',c:[0x4d8bff,0xe6261f],b:[0x10204a,0x3a0f12],fx:.55,a:.45},
 skills:{s:'brain',c:[0x2fd184,0x4d8bff],b:[0x0d3a2a,0x10204a],fx:-.5,a:.55},
 credentials:{s:'stack',c:[0xffb400,0xe6261f],b:[0x3a2a0a,0x3a0f12],fx:.55,a:.55},
 certificates:{s:'seal',c:[0x4d8bff,0xffb400],b:[0x10204a,0x3a2a0a],fx:.6,a:.55},
 contact:{s:'kh',c:[0xe6261f,0xffb400],b:[0x3a0f12,0x3a2a0a],fx:0,fy:1.35,a:1}
};
const secs=[...D.querySelectorAll('[data-gl]')];
let cur='hero',shape='figure',mixT=1;
const tC1=new THREE.Color(0xe6261f),tC2=new THREE.Color(0x4d8bff),tB1=new THREE.Color(0x1b2a55),tB2=new THREE.Color(0x3a0f12);
let tFx=CFG.hero.fx,tA=1,fx=tFx,alphaSec=1,tFy=0,fy=0;
function morphTo(name){
 if(name===shape)return;
 const from=aFrom.array,to=aTo.array,m=U.uMix.value;
 for(let i=0;i<N;i++){let k=Math.min(1,Math.max(0,m*1.45-aR[i]*.45));k=k*k*(3-2*k);const s=Math.sin(k*Math.PI)*(.6+aR[i]*.9);
  for(let j=0;j<3;j++){const q=i*3+j;from[q]=from[q]+(to[q]-from[q])*k+aDir[q]*s}}
 to.set(shapes[name]);aFrom.needsUpdate=true;aTo.needsUpdate=true;
 U.uMix.value=reduce?1:0;shape=name;
}
function setSection(k){
 if(k===cur)return;cur=k;const c=CFG[k];
 morphTo(c.s);
 const L=root.dataset.mode==='light';
 tC1.set(c.c[0]);tC2.set(c.c[1]);
 if(L){tC1.multiplyScalar(.6);tC2.multiplyScalar(.6)}
 tB1.set(c.b[0]);tB2.set(c.b[1]);
 tFx=lite?0:c.fx;tFy=c.fy||0;tA=c.a*(lite?.75:1);
}
function pickSection(){
 const y=innerHeight*.55;let k=cur;
 for(const s of secs){const r=s.getBoundingClientRect();if(r.top<=y&&r.bottom>y){k=s.dataset.gl;break}}
 setSection(k);
}

/* ---------- light / dark ---------- */
const bgDark=new THREE.Color(0x05070c),bgLight=new THREE.Color(0xf4f6fa);
function applyMode(){const L=root.dataset.mode==='light';
 bgU.uBase.value.copy(L?bgLight:bgDark);
 scene.fog.color.set(L?0xf4f6fa:0x05070c);
 floorMat.color.set(L?0xe2e7f0:0x0c111a);floorMat.metalness=L?.2:.85;
 plat.material.color.set(L?0xd0d7e3:0x141a26);
 dust.material.color.set(L?0x0a5cff:0x9fb6ff);dust.material.opacity=L?.35:.6;
 globeMat.color.set(L?0x0a5cff:0x4d8bff);globeMat.userData.base=L?.18:.12;
 grid.material.color&&grid.material.color.set(L?0xc5cdda:0x1f2a40);
 pMat.blending=L?THREE.NormalBlending:THREE.AdditiveBlending;pMat.needsUpdate=true;U.uGain.value=L?1:1;U.uLight.value=L?1:0;
 hemi.intensity=L?1.7:1.2;renderer.toneMappingExposure=L?1.05:1;
 if(bloom){bloom.strength=L?.18:.75;bloom.threshold=L?.9:.62}
 const c=CFG[cur];tC1.set(c.c[0]);tC2.set(c.c[1]);if(L){tC1.multiplyScalar(.6);tC2.multiplyScalar(.6)}
}
applyMode();addEventListener('modechange',applyMode);
new MutationObserver(applyMode).observe(root,{attributes:true,attributeFilter:['data-mode']});

/* ---------- sizing, pointer ---------- */
let W=1,H=1,mob=false,mx=0,my=0,cy=Math.PI,lastMove=-9,fitV=10,fitC=.3;
const tanH=Math.tan(THREE.MathUtils.degToRad(17));
const sticky=wrap.querySelector('.sticky'),htext=D.querySelector('.htext');
// upright phones: fit the figure into the space between the header and the hero words
function fit(){if(!mob)return;const top=htext.getBoundingClientRect().top-sticky.getBoundingClientRect().top+20;const a0=Math.min(84,H*.11),a1=Math.max(a0+140,Math.min(top,H*.72));fitV=Math.min(30,Math.max(6,3.95*H/(a1-a0)));fitC=((a0+a1)/2-H/2)/H}
function size(){W=innerWidth;H=innerHeight;renderer.setSize(W,H,false);if(composer)composer.setSize(W,H);cam.aspect=W/H;cam.updateProjectionMatrix();mob=(W<900&&H>=W)||W<600;bgU.uAr.value=W/H;fit()}
addEventListener('resize',size);size();addEventListener('load',fit);if(D.fonts)D.fonts.ready.then(fit);
const clock=new THREE.Clock();
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;lastMove=clock.elapsedTime},{passive:true});
const ray=new THREE.Raycaster(),plane=new THREE.Plane(new THREE.Vector3(0,0,1),0),hit=new THREE.Vector3(),ndc=new THREE.Vector2();
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const lines=['Scroll to meet me','Turning around…','Nice to meet you'];
const sstep=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const wrapA=a=>{a=(a+Math.PI)%TAU;if(a<0)a+=TAU;return a-Math.PI};
let spin=0,frameN=0,firstFrame=true;

function frame(){
 requestAnimationFrame(frame);
 const dt=Math.min(.05,clock.getDelta()),t=clock.elapsedTime;
 if(frameN++%4===0)pickSection();
 const r=wrap.getBoundingClientRect();
 const q=-r.top/Math.max(1,r.height-innerHeight);
 const p=Math.min(1,Math.max(0,q));
 const e=ease(Math.min(1,p/.85));
 const dis=sstep(.9,1.12,q); // figure dissolves into particles

 // hero figure turn
 const target=Math.PI*(1-e)+(reduce?0:mx*.35*(1-e*.5));
 cy+=(target-cy)*.08;man.rotation.y=cy;
 if(!reduce){
  man.position.y=Math.sin(t*1.4)*.03*(1-dis);
  orbits.forEach((o,i)=>o.rotation.z+=.0025*(i%2?-1:1)*(1+i*.4));
  globe.rotation.y=t*.06;globe.rotation.x=t*.03;
  blocks.forEach((b,i)=>{b.rotation.x=t*b.userData.s;b.rotation.y=t*b.userData.s*.7;b.position.y+=Math.sin(t*1.2+i)*.002});
  grid.rotation.y=-t*.03;dust.rotation.y=t*.015;
 }
 const vis=1-dis;
 rig.visible=vis>.002;
 if(rig.visible)for(const m of fade)m.opacity=m.userData.base*vis;

 // camera: hero dolly, then held with gentle parallax
 if(mob&&frameN%30===1)fit();
 let dist,lookY,camY;
 const cx=reduce?0:mx*.6;
 if(mob){const V=fitV*(1-e*.1);dist=V/(2*tanH);lookY=1.62+fitC*V;camY=lookY+.45}
 else{dist=10.2-e*2.4;lookY=1.75+e*.35;camY=1.75+.6+e*.25+(reduce?0:-my*.4)}
 const hw=dist*tanH*cam.aspect;
 rig.position.x=mob?0:10.2*tanH*cam.aspect*(cam.aspect>1.9?.5:.42); // fixed in the world, so the figure drifts right, away from the words, as the camera moves in
 cam.position.set(cx,camY,dist);
 cam.lookAt(cx,lookY,0);
 bar.style.width=(p*100).toFixed(1)+'%';
 htxt.textContent=lines[p<.3?0:p<.8?1:2];
 if(!photo.hidden){const o=Math.max(0,(p-.75)/.2);photo.style.opacity=Math.min(1,o);man.visible=o<.98}

 // section look eases toward its target
 const kk=1-Math.pow(.02,dt);
 if(U.uMix.value<1)U.uMix.value=Math.min(1,U.uMix.value+dt/1.7);
 U.uC1.value.lerp(tC1,kk);U.uC2.value.lerp(tC2,kk);
 bgU.uA.value.lerp(root.dataset.mode==='light'?tB1.clone().lerp(bgLight,.75):tB1,kk);
 bgU.uB.value.lerp(root.dataset.mode==='light'?tB2.clone().lerp(bgLight,.75):tB2,kk);
 const inHero=cur==='hero';
 fx+=(tFx-fx)*kk*.8;fy+=(tFy-fy)*kk*.8;cg.position.y=inHero?0:fy;alphaSec+=(tA-alphaSec)*kk;
 
 U.uAlpha.value=inHero?dis:alphaSec;
 const ax=inHero?rig.position.x:fx*hw;
 cg.position.x+=(ax-cg.position.x)*(inHero?1:kk*.7);
 const sway=shape==='kh'||shape==='seal'||shape==='net';
 const st=shape==='figure'?0:sway?Math.sin(t*.45)*.35:null;
 if(st===null){if(!reduce)spin+=dt*.14}else spin+=wrapA(st-spin)*kk*.8;
 spin=wrapA(spin);cg.rotation.y=spin;
 cg.rotation.x=reduce||shape==='figure'?0:Math.sin(t*.3)*.08-my*.15;

 // pointer pushes particles apart
 if(!lite&&!reduce){ndc.set(mx*2,-my*2);ray.setFromCamera(ndc,cam);if(ray.ray.intersectPlane(plane,hit))U.uMouse.value.copy(hit);
  const on=t-lastMove<1.5?1:0;U.uMouseOn.value+=(on-U.uMouseOn.value)*.06}
 U.uT.value=t;bgU.uT.value=reduce?0:t;

 if(composer)composer.render();else renderer.render(scene,cam);
 if(firstFrame){firstFrame=false;ready()}
}
frame();
}
}
