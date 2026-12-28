/* renderer, light, camera and the places where a scene can happen */
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/examples/jsm/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
import {COL,TX,M,mesh,box,cyl,ball,lathe,smooth,cloth,gloss,wood,blob,tex,rnd,bake} from './kit.js';
import {buildRoom} from './room.js';
import {buildGarden} from './garden.js';
const PI=Math.PI,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export const calm=typeof matchMedia!='undefined'&&matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---- one clock for everything that moves ---- */
export const clock={t:0,rate:1,paused:false,skip:false};
const live=new Set();const io=t=>t<.5?2*t*t:1-(-2*t+2)**2/2;
export const ease={io,out:t=>1-(1-t)**3,in:t=>t*t,lin:t=>t,back:t=>{const c=1.4;return 1+(c+1)*(t-1)**3+c*(t-1)**2}};
export const tween=(ms,fn,e=io)=>{if(clock.skip||ms<=0){fn(1);return Promise.resolve()}return new Promise((ok,no)=>live.add({t:0,ms:calm?Math.min(ms,260):ms,fn,e,ok,no}))};
export const wait=ms=>tween(ms,()=>{},ease.lin);
export const stopAll=()=>{for(const w of[...live]){live.delete(w);w.no('stop')}};
export const busy=()=>live.size;
const each=new Set();export const onFrame=f=>{each.add(f);return()=>each.delete(f)};
export const tick=dt=>{const d=clock.paused?0:dt*clock.rate;clock.t+=d;for(const w of[...live]){w.t+=d;const k=Math.min(1,w.t/w.ms);w.fn(w.e(k));if(k>=1){live.delete(w);w.ok()}}each.forEach(f=>f(clock.t,d))};

/* ---- renderer ---- */
export const S=new T.Scene(),cam=new T.PerspectiveCamera(24,1,1,160),stg=new T.Group();S.add(stg);
export const G={R:null,q:0,dirty:3,host:null,comp:null,ready:false};
const roomG=new T.Group(),gardenG=new T.Group();
const sky=(a,b,c)=>tex(16,512,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,a);l.addColorStop(.55,b);l.addColorStop(1,c);g.fillStyle=l;g.fillRect(0,0,w,h)});
let bgRoom,bgSky;const sun=new T.DirectionalLight('#fff0dc',2.6),fill=new T.DirectionalLight('#cfe0ff',.55),hemi=new T.HemisphereLight('#f6f5fa','#a08a74',.8);
export const init=(canvas,host,q=0)=>{const R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});G.R=R;G.q=q;G.host=host;R.outputColorSpace=T.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1.06;
 bgRoom=sky('#eef1f6','#dbe1ec','#b9c2d4');bgSky=sky('#6fb0e4','#b9dcf2','#eef4ea');S.background=bgRoom;
 {const p=new T.PMREMGenerator(R);S.environment=p.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.42}
 sun.castShadow=true;sun.shadow.mapSize.set(q>1?1024:2048,q>1?1024:2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.024;sun.shadow.radius=4;S.add(sun,sun.target,fill,fill.target,hemi);
 buildRoom(roomG);S.add(roomG);S.add(gardenG);gardenG.position.set(90,0,0);gardenG.visible=false;
 const comp=new EffectComposer(R,new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4}));comp.addPass(new RenderPass(S,cam));const ao=new GTAOPass(S,cam,4,4);ao.output=GTAOPass.OUTPUT.Default;ao.blendIntensity=.9;ao.updateGtaoMaterial({radius:.42,distanceExponent:1.4,thickness:1.1,scale:1.1,samples:16,distanceFallOff:1,screenSpaceRadius:false});ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:16});comp.addPass(ao);comp.addPass(new OutputPass());G.comp=comp;
 G.size=()=>{const r={width:host.clientWidth,height:host.clientHeight};if(!r.width||!r.height)return;const d=ratio();R.setPixelRatio(d);R.setSize(r.width,r.height,false);comp.setPixelRatio(d);comp.setSize(r.width,r.height);cam.aspect=r.width/r.height;cam.updateProjectionMatrix();setCam();G.dirty=3};
 if(typeof ResizeObserver!='undefined')new ResizeObserver(()=>G.size()).observe(host);G.size();G.ready=true};
const ratio=()=>G.q==0?Math.min(devicePixelRatio||1,1.5):G.q==1?Math.min(devicePixelRatio||1,1.25):Math.min(devicePixelRatio||1,1);
export const draw=()=>{if(G.q==0)G.comp.render();else G.R.render(S,cam)};
export const quality=q=>{G.q=q;sun.shadow.mapSize.set(q>1?1024:2048,q>1?1024:2048);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}G.size()};
/* a still picture at a fixed size, for the printed sheet */
export const still=(w,h,view,pts=[])=>{const R=G.R,keepV=cur,a=cam.aspect,pr=R.getPixelRatio(),sz=R.getSize(new T.Vector2());R.setPixelRatio(1);R.setSize(w,h,false);G.comp.setPixelRatio(1);G.comp.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();const o=[orb.a,orb.e,orb.z];orb.a=orb.e=0;orb.z=1;cur=view||cur;setCam();if(G.q<2)G.comp.render();else R.render(S,cam);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(R.domElement,0,0,w,h);c.pts=pts.map(p=>{const q=stg.localToWorld(p.clone()).project(cam);return[(q.x+1)/2,(1-q.y)/2]});cur=keepV;[orb.a,orb.e,orb.z]=o;R.setPixelRatio(pr);R.setSize(sz.x,sz.y,false);G.comp.setPixelRatio(pr);G.comp.setSize(sz.x,sz.y);cam.aspect=a;cam.updateProjectionMatrix();setCam();G.dirty=3;return c};

/* ---- camera, always given in the coordinates of the current place ---- */
export let cur={t:[0,.9,0],az:0,el:.2,w:6,h:3.6};export const orb={a:0,e:0,z:1};
const _v=new T.Vector3(),_w=new T.Vector3();
export const setCam=()=>{const a=cam.aspect,tan=Math.tan(cam.fov*PI/360),D=Math.max(cur.h/(2*tan),cur.w*(place?.startsWith('foto')?1:a<1?.8:a<1.45?.93:1)/(2*tan*a))*orb.z,az=cur.az+orb.a,el=clamp(cur.el+orb.e,.03,1.3);_v.set(cur.t[0]+Math.sin(az)*Math.cos(el)*D,cur.t[1]+Math.sin(el)*D,cur.t[2]+Math.cos(az)*Math.cos(el)*D);_w.set(...cur.t);stg.updateMatrixWorld(true);cam.position.copy(stg.localToWorld(_v));cam.lookAt(stg.localToWorld(_w));G.dirty=Math.max(G.dirty,1)};
/* the director moves the camera a little every frame */
export const camTo=v=>{run++;cur=v;setCam()};export const halfWidth=()=>{const tan=Math.tan(cam.fov*PI/360);return cam.position.distanceTo(stg.localToWorld(_w.set(...cur.t)))*tan*cam.aspect};
let run=0;export const cut=v=>{run++;cur={...v,t:[...v.t]};orb.a=orb.e=0;orb.z=1;setCam()};
export const fly=(v,ms=1100)=>{const me=++run,a={...cur,t:[...cur.t]},o=[orb.a,orb.e,orb.z];if(clock.skip||calm){cut(v);return Promise.resolve()}return tween(ms,k=>{if(me!=run)return;const l=(p,q)=>p+(q-p)*k;cur={t:a.t.map((x,i)=>l(x,v.t[i])),az:l(a.az,v.az),el:l(a.el,v.el),w:l(a.w,v.w),h:l(a.h,v.h)};orb.a=o[0]*(1-k);orb.e=o[1]*(1-k);orb.z=l(o[2],1);setCam()})};

/* ---- set pieces ---- */
const sets={};
const kidChair=(x,z,r,c,P)=>{const k=new T.Group();k.position.set(x,0,z);k.rotation.y=r;P.add(k);const m=gloss(c,{roughness:.45,clearcoat:.3});box(.56,.07,.5,m,[0,.3,0],k,.03);const bk=box(.54,.34,.06,m,[0,.62,-.25],k,.028,{r:[-.12,0,0]});[[-.21,-.19],[.21,-.19],[-.21,.19],[.21,.19]].forEach(([a,b])=>cyl(.03,.024,.3,wood('#c99258'),[a,.15,b],k,12,{r:[b>0?-.08:.08,0,a>0?.08:-.08]}));[-.18,.18].forEach(a=>cyl(.022,.022,.28,wood('#c99258'),[a,.42,-.235],k,10));blob(.9,.9,[x,.012,z],P)};
const build={
 fotob(P){const w=wood('#c98f55');for(const[U,z,y,h]of[[9.6,-.35,.275,.24],[9.6,-1.2,.62,.58]]){box(U,.085,.62,w,[-.3,y,z],P,.03);[-U/2+.3,-U/6,U/6,U/2-.3].forEach(x=>box(.09,h,.5,w,[x-.3,h/2,z],P,.02));blob(U+.6,1.3,[-.3,.012,z],P)}},
 foto(P){const w=wood('#c98f55');box(4.95,.085,.62,w,[-.28,.275,-.95],P,.03);[-2.35,-.28,1.8].forEach(x=>box(.09,.24,.5,w,[x,.12,-.95],P,.02));box(4.4,.07,.06,w,[-.28,.12,-.95],P,.02);blob(5.6,1.3,[-.28,.012,-.95],P)},
 hali(P){const B=new T.Group();B.position.set(-.1,0,-2.75);P.add(B);const w='#dcbf95';box(5.2,.09,.72,wood(w),[0,.07,0],B,.03);box(5.2,.09,.72,wood(w),[0,.56,0],B,.03);box(5.3,.1,.78,wood(w),[0,1.05,0],B,.03);mesh(new T.BoxGeometry(5.1,1,.05),wood('#cfa066'),[0,.55,-.32],B);[-2.58,-.86,.86,2.58].forEach(x=>box(.09,1.05,.72,wood(w),[x,.55,0],B,.03));
  [[-2.2,.61,.3,COL.red],[-1.85,.61,.3,COL.yellow],[-2.02,.91,.0,COL.blue],[-1.35,.61,.26,COL.green],[-.4,.12,.3,COL.orange],[-.02,.12,.3,COL.purple],[.4,.12,.26,COL.lime],[-.2,.42,.0,COL.pink]].forEach(([x,y,s,c])=>{if(s)box(s,s,s,wood(c),[x,y+s/2,.04],B,.035,{r:[0,rnd()*.4-.2,0]})});
  const bc=['#c4473a','#2f62b5','#e2ac2c','#3c8a57','#7a5aa8','#e27f3c','#478fa3'];let x=1.02;while(x<2.4){const bw=.05+rnd()*.07,h=.3+rnd()*.1;box(bw,h,.34,M(bc[rnd()*7|0],{roughness:.6}),[x+bw/2,.61+h/2,.05],B,.01);x+=bw+.008}
  [[-2.15,.5],[-1.4,.42],[1.3,.46],[2.1,.42]].forEach(([a,s],i)=>{lathe(smooth([[0,0],[s*.5,0],[s*.55,.03],[s*.62,.3],[s*.64,.34],[s*.57,.34],[s*.5,.06],[0,.05]]),M(['#c9995a','#b98a52'][i%2],{roughness:.9,bumpMap:TX.weave,bumpScale:4}),[a,.115,.05],B);for(let k=0;k<5;k++)ball(.075,cloth([COL.red,COL.yellow,COL.blue,COL.green,COL.pink][k]),[a+Math.sin(k*2.5)*s*.3,.4+k%2*.05,.05+Math.cos(k*2.5)*s*.28],B)});
  /* a jar of pencils, a globe and a plant on top */
  lathe(smooth([[0,0],[.13,0],[.14,.02],[.135,.26],[.115,.26],[.115,.04],[0,.04]]),gloss('#8fb7c9'),[-2.1,1.1,0],B);[COL.red,COL.yellow,COL.blue,COL.green,COL.orange].forEach((c,i)=>cyl(.018,.018,.42,M(c,{roughness:.45}),[-2.1+Math.cos(i*1.3)*.06,1.34,Math.sin(i*1.3)*.06],B,8,{r:[Math.sin(i*1.3)*.2,0,-Math.cos(i*1.3)*.2]}));
  cyl(.13,.17,.05,wood('#8a5a30'),[2.05,1.12,0],B,24);ball(.24,M('#ffffff',{roughness:.3,map:tex(256,128,(g,w,h)=>{g.fillStyle='#4f8fc4';g.fillRect(0,0,w,h);g.fillStyle='#6fae62';[[40,40,26,17],[62,84,14,24],[128,46,18,22],[140,80,15,20],[186,40,38,20],[218,88,15,10]].forEach(([x,y,a,b])=>{g.beginPath();g.ellipse(x,y,a,b,.4,0,7);g.fill()});g.fillStyle='#fff';g.fillRect(0,0,w,8);g.fillRect(0,h-9,w,9)})}),[2.05,1.43,0],B,{r:[0,0,.38]});
  blob(6.4,1.7,[-.1,.012,-2.75],P)},
 masa(P){const A=new T.Group();P.add(A);const w='#e3c79d';box(4.2,.09,.98,wood(w),[0,.655,0],A,.045);box(3.9,.1,.76,wood('#c99258'),[0,.575,0],A,.03);[[-1.85,-.33],[1.85,-.33],[-1.85,.33],[1.85,.33]].forEach(([x,z])=>cyl(.06,.045,.58,wood('#c99258'),[x,.29,z],A,16));kidChair(-2.6,0,PI/2-.1,COL.yellow,P);kidChair(2.6,.05,-PI/2+.1,COL.blue,P);
  /* serving cupboard and a line of drawings behind the table */
  const C=new T.Group();C.position.set(-.35,0,-2.55);P.add(C);const m=M('#7fb0a8',{roughness:.55}),d=M('#92c2ba',{roughness:.5});box(4.4,.98,.74,m,[0,.52,0],C,.04);box(4.56,.09,.84,wood('#dcbf95'),[0,1.05,0],C,.035);[-1.62,-.54,.54,1.62].forEach((x,i)=>{box(.96,.72,.05,d,[x,.52,.375],C,.03);ball(.032,M('#e0b75a',{roughness:.3,metalness:.7}),[x+(i%2?-.36:.36),.58,.42],C)});
  lathe(smooth([[0,0],[.15,0],[.17,.03],[.18,.2],[.12,.4],[.105,.46],[.12,.52],[.1,.52],[.09,.46],[0,.44]]),gloss('#8fc1dc',{roughness:.2}),[-1.75,1.095,0],C);mesh(new T.TorusGeometry(.12,.02,10,24,PI),gloss('#8fc1dc',{roughness:.2}),[-1.57,1.36,0],C,{r:[0,0,-PI/2]});
  [COL.red,COL.yellow,COL.green,COL.blue].forEach((c,i)=>lathe(smooth([[0,0],[.07,0],[.08,.01],[.095,.19],[.087,.19],[.07,.02],[0,.02]]),gloss(c,{roughness:.35}),[-1.25+i*.22,1.095,.05-(i%2)*.12],C));
  lathe(smooth([[0,0],[.14,0],[.17,.02],[.3,.13],[.35,.2],[.32,.2],[.2,.07],[0,.05]]),wood('#c98f55'),[.35,1.095,0],C);[[.27,.06,COL.red],[.44,.04,'#e9b23a'],[.35,-.09,'#7fae3e'],[.36,.03,'#d9502e']].forEach(([x,z,c],i)=>ball(.095,M(c,{roughness:.4}),[x,1.25+(i==3?.08:0),z],C));
  for(let i=0;i<4;i++)lathe(smooth([[0,0],[.13,0],[.23,.04],[.22,.05],[.12,.015],[0,.012]]),gloss('#fff',{roughness:.25}),[1.15,1.095+i*.03,0],C);cyl(.09,.075,.18,M('#d8775a',{roughness:.6}),[1.78,1.19,0],C,20);for(let i=0;i<9;i++){const a=i*2.4;mesh(new T.SphereGeometry(1,12,8),M(['#4f8f4a','#66a653'][i%2],{roughness:.6}),[1.78+Math.cos(a)*.09,1.38+(i%3)*.05,Math.sin(a)*.08],C,{sc:[.075,.1,.05],r:[0,a,.5]})}
  const line=[];for(let i=0;i<=24;i++){const x=-3+i*.25;line.push(new T.Vector3(x,1.98-Math.sin(PI*i/24)*.13,-4.5))}mesh(new T.TubeGeometry(new T.CatmullRomCurve3(line),48,.009,6),M('#8a6a4a'),[0,0,0],P);
  const pic=(k)=>tex(192,240,(g,w,h)=>{g.fillStyle='#fffdf6';g.fillRect(0,0,w,h);g.lineWidth=9;g.lineCap='round';const c=[COL.red,COL.blue,COL.green,COL.orange,COL.purple,COL.yellow];g.strokeStyle=c[k%6];g.fillStyle=c[(k+2)%6];if(k%3==0){g.beginPath();g.arc(96,96,34,0,7);g.fill();for(let i=0;i<8;i++){const a=i*PI/4;g.beginPath();g.moveTo(96+Math.cos(a)*46,96+Math.sin(a)*46);g.lineTo(96+Math.cos(a)*66,96+Math.sin(a)*66);g.stroke()}g.strokeStyle=COL.green;g.beginPath();g.moveTo(20,206);g.quadraticCurveTo(96,186,172,206);g.stroke()}else if(k%3==1){g.strokeRect(50,110,92,84);g.beginPath();g.moveTo(38,112);g.lineTo(96,58);g.lineTo(154,112);g.stroke();g.fillRect(84,146,26,48)}else{g.beginPath();g.moveTo(96,206);g.lineTo(96,116);g.stroke();for(let i=0;i<6;i++){const a=i*PI/3;g.beginPath();g.arc(96+Math.cos(a)*28,92+Math.sin(a)*28,17,0,7);g.fill()}g.fillStyle=COL.yellow;g.beginPath();g.arc(96,92,14,0,7);g.fill()}});
  for(let i=0;i<7;i++){const x=-2.55+i*.85,y=1.98-Math.sin(PI*(x+3)/6)*.13;mesh(new T.BoxGeometry(.46,.58,.01),M('#ffffff',{map:pic(i),roughness:.9}),[x,y-.3,-4.47],P,{r:[0,0,Math.sin(i*2)*.04]});box(.045,.1,.04,wood('#d9a566'),[x,y-.02,-4.45],P,.01)}},
 resim(P){const E=new T.Group();E.position.set(.62,0,-.25);E.rotation.y=-.2;P.add(E);const w=wood('#c98f55');[[-.55,.12,.09],[.55,.12,-.09]].forEach(([x,z,r])=>box(.07,1.78,.055,w,[x,.88,z],E,.02,{r:[-.13,0,r]}));box(.065,1.66,.055,w,[0,.82,-.42],E,.02,{r:[.26,0,0]});box(1.36,.065,.18,w,[0,.5,.21],E,.02);box(1.22,1.24,.045,wood('#e3c79d'),[0,1.12,.09],E,.03,{r:[-.13,0,0]});box(.36,.045,.08,M('#8b8f9c',{metalness:.6,roughness:.35}),[0,1.74,.03],E,.02);
  const t=new T.Group();t.position.set(-1.32,0,.5);P.add(t);cyl(.52,.52,.06,wood('#e3c79d'),[0,.56,0],t,40);[0,1,2].forEach(i=>{const a=i*2.1+.4;cyl(.035,.028,.54,wood('#c99258'),[Math.cos(a)*.34,.27,Math.sin(a)*.34],t,12)})},
 kitap(P){const r=mesh(new T.CylinderGeometry(2.05,2.05,.05,64),M('#e8a08a',{roughness:1,bumpMap:TX.rugB,bumpScale:2}),[0,.03,.1],P);[1.72,1.22,.72].forEach((q,i)=>mesh(new T.CylinderGeometry(q,q,.052+i*.002,64),M(['#f6e6cf','#7fa9a2','#f6e6cf'][i],{roughness:1,bumpMap:TX.rugB,bumpScale:2}),[0,.031,.1],P));box(1.02,.11,.92,cloth('#4a6da3'),[-.35,.09,.05],P,.054,{r:[0,.15,0]});box(.8,.15,.74,cloth('#e5ae3c'),[1.35,.11,.2],P,.072,{r:[0,-.35,0]});
  lathe(smooth([[0,0],[.34,0],[.38,.03],[.44,.38],[.46,.42],[.41,.42],[.35,.07],[0,.05]]),M('#c9995a',{roughness:.9,bumpMap:TX.weave,bumpScale:4}),[-1.75,.03,-.5],P);[[-1.85,-.55,.3,'#2f62b5'],[-1.7,-.45,-.2,'#c4473a'],[-1.6,-.6,.1,'#3c8a57']].forEach(([x,z,q,c])=>box(.05,.5,.36,M(c,{roughness:.6}),[x,.38,z],P,.012,{r:[.1,q,q*.5]}));blob(4.6,4.4,[0,.011,.1],P)}};
/* where each place sits in the room or the garden */
export const PLACES={
 hali:{o:[-1.2,.13,4.5],az:.05,g:'room',cam:{t:[0,.92,.1],az:0,el:.2,w:5.6,h:3.15}},
 masa:{o:[3.1,0,-5.3],az:0,g:'room',cam:{t:[0,.99,-.1],az:0,el:.27,w:5.1,h:2.87}},
 resim:{o:[3.1,0,-5.6],az:0,g:'room',cam:{t:[-.12,.96,0],az:0,el:.15,w:4.3,h:2.42}},
 kitap:{o:[-10.6,0,4.2],az:1.12,g:'room',cam:{t:[.1,.82,0],az:0,el:.17,w:5,h:2.85}},
 kapi:{o:[-7.3,0,-6.9],az:.1,g:'room',cam:{t:[0,.95,0],az:0,el:.2,w:6.2,h:3.4}},
 bahce:{o:[90,0,0],az:0,g:'garden',cam:{t:[0,.95,0],az:0,el:.17,w:5.8,h:3.25}},
 foto:{o:[-1.2,.13,4.2],az:.05,g:'room',cam:{t:[.08,1.02,-.1],az:0,el:.12,w:7,h:3.55}},
 fotob:{o:[-1.2,.13,4.2],az:.05,g:'room',cam:{t:[.18,1.16,-.2],az:0,el:.13,w:11,h:4.4}}};
export let place=null;
export const go=name=>{const p=PLACES[name]||PLACES.hali;place=name;if(p.g=='garden'&&!gardenG.userData.done){buildGarden(gardenG);gardenG.userData.done=1}roomG.visible=p.g=='room';gardenG.visible=p.g=='garden';S.background=p.g=='garden'?bgSky:bgRoom;
 for(const k in sets)sets[k].visible=k==name;if(build[name]&&!sets[name]){const g=new T.Group(),b=new T.Group();build[name](g);g.traverse(()=>{});const blobs=[];g.children.slice().forEach(c=>{if(c.isMesh&&c.material.isMeshBasicMaterial){g.remove(c);blobs.push(c)}});bake(g,b);blobs.forEach(x=>b.add(x));sets[name]=b;stg.add(b)}
 stg.position.set(...p.o);stg.rotation.y=p.az;stg.updateMatrixWorld(true);
 const at=(l,x,y,z)=>{l.position.copy(stg.localToWorld(_v.set(x,y,z)));l.target.position.copy(stg.localToWorld(_v.set(0,.6,0)));l.target.updateMatrixWorld()};at(sun,-6.2,13.5,10.5);at(fill,9,6,7);
 const w=name=='bahce'?9:7;Object.assign(sun.shadow.camera,{left:-w,right:w,top:w*.8,bottom:-w*.8,near:2,far:40});sun.shadow.camera.updateProjectionMatrix();
 sun.color.set(p.g=='garden'?'#fff2d8':'#fff0dc');sun.intensity=p.g=='garden'?3.0:2.6;hemi.color.set(p.g=='garden'?'#dcecfb':'#f6f5fa');hemi.groundColor.set(p.g=='garden'?'#8a9a62':'#a08a74');G.dirty=3;return p};
