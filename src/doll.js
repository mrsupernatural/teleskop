/* A posable toy child or adult: two-part arms and legs, a small face, clothes that can be "unpainted".
   A = the hand on the viewer's left, B = the hand on the viewer's right. */
import * as T from 'three';
import {COL,TX,M,mesh,box,cyl,ball,lathe,cap,smooth,cloth,gloss,blob,tex,rnd,fuse,INCE} from './kit.js';
const PI=Math.PI,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export const SIZE={child:{hip:.5,sh:.9,neck:.955,hy:1.29,hr:.345,wd:1,sx:.205,a1:.21,a2:.205,ank:.055},adult:{hip:.74,sh:1.27,neck:1.31,hy:1.66,hr:.29,wd:1.06,sx:.335,a1:.335,a2:.36,ank:.055}};
/* hair shell: a sphere whose vertices dip under the skin below the hairline */
const shell=o=>{const g=new T.SphereGeometry(1,Math.round(120*INCE.k),Math.round(84*INCE.k)),p=g.attributes.position,v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();const a=Math.atan2(v.x,v.z),front=Math.max(0,Math.cos(a));
 const line=T.MathUtils.lerp(o.back??-.55,o.front??.42,Math.pow(front,.62))+(o.part?Math.sin(a*1.2+1.1)*.13*front:0)+(o.jag||0)*Math.sin(a*9)*.5*front;
 const over=T.MathUtils.smoothstep(v.y,line-.05,line+.04),strand=1+.014*Math.sin(a*(o.k||26)+v.y*5)*(1-Math.abs(v.y)*.6)+.02*Math.sin(a*5+v.y*3);
 const r=T.MathUtils.lerp(.9,(1.07+(o.vol||0)*(.35+.65*Math.max(0,v.y+.3)))*strand,over);p.setXYZ(i,v.x*r,v.y*r*(1+.03*over),v.z*r)}g.computeVertexNormals();return g};
const stripe=(base,bands,dots)=>tex(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);(bands||[]).forEach(([a,b,c])=>{g.fillStyle=c;g.fillRect(0,h-b*h,w,(b-a)*h)});if(dots){g.fillStyle=dots;for(let y=0;y<6;y++)for(let x=0;x<8;x++){g.beginPath();g.arc(x*32+(y%2)*16+8,y*40+26,5.5,0,7);g.fill()}}});
const knit=(c,o={})=>M(c,{roughness:.96,bumpMap:TX.knit,bumpScale:2.2,...o});
const EYE='#231a1c',WHITE=new T.MeshBasicMaterial({color:'#fff'});
/* every painted material of one figure listens to one paint level: 0 = blank, 1 = fully coloured */
const paintable=(mat,u)=>{const m=mat.clone();m.onBeforeCompile=s=>{s.uniforms.uPaint=u;
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aB;varying vec3 vB;').replace('#include <begin_vertex>','#include <begin_vertex>\nvB=aB;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uPaint;varying vec3 vB;').replace('#include <color_fragment>','#include <color_fragment>\nfloat pe=vB.y+.022*sin(vB.x*21.+vB.z*9.)+.014*sin(vB.z*27.-vB.x*13.+1.3);float pk=smoothstep(uPaint+.012,uPaint-.012,pe);diffuseColor.rgb=mix(vec3(.80,.815,.845),diffuseColor.rgb,pk);')};m.customProgramCacheKey=()=>'paint';return m};
const shoe=(c,p)=>{mesh(new T.SphereGeometry(.105,22,16),gloss(c,{roughness:.5,clearcoat:.25}),[0,.085,.045],p,{sc:[.88,.78,1.5]});mesh(new T.SphereGeometry(.108,22,12),M('#f4f1ea'),[0,.035,.045],p,{sc:[.92,.36,1.53]});box(.13,.035,.045,M('#f4f1ea'),[0,.135,.07],p,.015,{r:[-.35,0,0]})};
/* symbols the class uses in place of names and photos */
const SYM={dalga:g=>{g.strokeStyle='#1f57c3';g.lineWidth=11;g.lineCap='round';[46,68,90].forEach(y=>{g.beginPath();for(let x=24;x<=104;x+=2)g.lineTo(x,y+Math.sin(x/9)*7);g.stroke()})},
 bulut:g=>{g.fillStyle='#8fa6c4';[[46,72,20],[66,56,24],[86,72,19]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()});g.fillRect(44,72,44,20)},
 balik:g=>{g.fillStyle='#ee5a1c';g.beginPath();g.ellipse(58,64,32,20,0,0,7);g.fill();g.beginPath();g.moveTo(82,64);g.lineTo(108,44);g.lineTo(108,84);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(44,58,5,0,7);g.fill()},
 gunes:g=>{g.fillStyle='#f2a71d';g.strokeStyle='#f2a71d';g.lineWidth=9;g.lineCap='round';g.beginPath();g.arc(64,64,20,0,7);g.fill();for(let i=0;i<8;i++){const a=i*PI/4;g.beginPath();g.moveTo(64+Math.cos(a)*31,64+Math.sin(a)*31);g.lineTo(64+Math.cos(a)*43,64+Math.sin(a)*43);g.stroke()}},
 filiz:g=>{g.strokeStyle='#1b7d49';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(64,102);g.lineTo(64,56);g.stroke();g.fillStyle='#4aa23c';[[-1,.5],[1,-.5]].forEach(([s,r])=>{g.beginPath();g.ellipse(64+s*21,48,23,12,s*.45,0,7);g.fill()})},
 damla:g=>{g.fillStyle='#2f86d6';g.beginPath();g.moveTo(64,22);g.bezierCurveTo(84,52,94,66,94,78);g.arc(64,78,30,0,PI);g.bezierCurveTo(34,66,44,52,64,22);g.fill();g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.ellipse(52,80,6,12,.3,0,7);g.fill()},
 yaprak:g=>{g.fillStyle='#4f8f3a';g.beginPath();g.moveTo(26,102);g.quadraticCurveTo(26,40,102,26);g.quadraticCurveTo(98,100,26,102);g.fill();g.strokeStyle='#dff0cf';g.lineWidth=6;g.beginPath();g.moveTo(32,96);g.lineTo(82,46);g.stroke()},
 pervane:g=>{['#d53f2e','#f2b91d','#1f57c3','#1b7d49'].forEach((c,i)=>{g.save();g.translate(64,64);g.rotate(i*PI/2);g.fillStyle=c;g.beginPath();g.moveTo(0,0);g.lineTo(0,-42);g.quadraticCurveTo(30,-38,30,-14);g.closePath();g.fill();g.restore()});g.fillStyle='#1b2442';g.beginPath();g.arc(64,64,7,0,7);g.fill()}};
const yay=(g,L)=>{g.beginPath();L.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()},yuv=(g,c,x,y,r,r2=r,a=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,r2,a,0,7);g.fill()},ciz1=(g,c,w,f)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();f();g.stroke()};
Object.assign(SYM,{
 yildiz:g=>{g.fillStyle='#f2a71d';yay(g,[...Array(10)].map((_,i)=>{const a=-PI/2+i*PI/5,r=i%2?18:44;return[64+Math.cos(a)*r,66+Math.sin(a)*r]}))},
 ay:g=>{g.fillStyle='#6a5bd0';g.beginPath();g.arc(60,64,40,PI*.32,PI*1.68);g.arc(82,64,34,PI*1.45,PI*.55,true);g.fill()},
 elma:g=>{yuv(g,'#d53f2e',50,74,24,29);yuv(g,'#d53f2e',78,74,24,29);ciz1(g,'#6a4327',7,()=>{g.moveTo(64,52);g.lineTo(68,28)});yuv(g,'#4aa23c',84,32,15,8,-.4)},
 kelebek:g=>{yuv(g,'#ec5a24',42,48,22,19,.5);yuv(g,'#ec5a24',86,48,22,19,-.5);yuv(g,'#f2b91d',46,82,16,17);yuv(g,'#f2b91d',82,82,16,17);ciz1(g,'#1b2442',9,()=>{g.moveTo(64,38);g.lineTo(64,96)})},
 mantar:g=>{g.fillStyle='#f3e3c8';g.fillRect(50,64,28,40);g.fillStyle='#d53f2e';g.beginPath();g.arc(64,66,42,PI,0);g.fill();for(const[x,y,r]of[[46,50,7],[68,38,8],[86,54,6]])yuv(g,'#fff',x,y,r)},
 cicek:g=>{for(let i=0;i<6;i++){const a=i*PI/3;yuv(g,'#ee8fa8',64+Math.cos(a)*25,64+Math.sin(a)*25,16)}yuv(g,'#f2b91d',64,64,16)},
 semsiye:g=>{g.fillStyle='#7b5ea7';g.beginPath();g.arc(64,64,44,PI,0);g.fill();ciz1(g,'#1b2442',7,()=>{g.moveTo(64,22);g.lineTo(64,96);g.arc(54,96,10,0,PI*.9)})},
 top:g=>{yuv(g,'#1f8fc3',64,64,40);ciz1(g,'#fff',8,()=>{g.moveTo(26,58);g.quadraticCurveTo(64,82,102,58);g.moveTo(64,24);g.quadraticCurveTo(44,64,64,104)})},
 kayik:g=>{g.fillStyle='#8a5530';yay(g,[[22,78],[106,78],[90,102],[38,102]]);g.fillStyle='#ee5a1c';yay(g,[[68,24],[68,70],[102,70]]);g.fillStyle='#f2b91d';yay(g,[[60,34],[60,70],[34,70]])},
 ucurtma:g=>{g.fillStyle='#d53f2e';yay(g,[[70,18],[104,48],[62,84],[42,44]]);g.fillStyle='#f2b91d';yay(g,[[70,18],[42,44],[74,52]]);ciz1(g,'#1f57c3',6,()=>{g.moveTo(62,84);g.quadraticCurveTo(40,88,46,100);g.quadraticCurveTo(50,112,28,108)})},
 kiraz:g=>{ciz1(g,'#1b7d49',7,()=>{g.moveTo(44,78);g.quadraticCurveTo(52,44,78,26);g.quadraticCurveTo(84,52,84,82)});yuv(g,'#c92a3a',42,86,19);yuv(g,'#c92a3a',86,90,19);yuv(g,'#4aa23c',92,30,16,9,.3)},
 ugur:g=>{yuv(g,'#d53f2e',64,70,36,32);g.fillStyle='#1b2442';g.beginPath();g.arc(64,44,19,PI,0);g.fill();ciz1(g,'#1b2442',6,()=>{g.moveTo(64,42);g.lineTo(64,100)});for(const[x,y]of[[46,62],[82,62],[48,84],[80,84]])yuv(g,'#1b2442',x,y,6)},
 kalem:g=>{g.save();g.translate(64,64);g.rotate(PI/4);g.fillStyle='#f2b91d';g.fillRect(-12,-40,24,62);g.fillStyle='#ee8fa8';g.fillRect(-12,-52,24,13);g.fillStyle='#f3d9b8';yay(g,[[-12,22],[12,22],[0,48]]);g.fillStyle='#1b2442';yay(g,[[-5,38],[5,38],[0,49]]);g.restore()},
 anahtar:g=>{ciz1(g,'#c98a1a',11,()=>{g.arc(44,50,18,0,7)});ciz1(g,'#c98a1a',11,()=>{g.moveTo(57,63);g.lineTo(98,102);g.moveTo(82,87);g.lineTo(94,75)})},
 kedi:g=>{g.fillStyle='#e08a3a';yay(g,[[30,26],[54,42],[32,62]]);yay(g,[[98,26],[74,42],[96,62]]);yuv(g,'#e08a3a',64,68,36,31);yuv(g,'#1b2442',51,64,5);yuv(g,'#1b2442',77,64,5);yuv(g,'#7a3420',64,77,5,4)},
 kus:g=>{yuv(g,'#2f86d6',60,70,32,26);yuv(g,'#2f86d6',82,46,18);g.fillStyle='#f2a71d';yay(g,[[98,40],[114,48],[97,54]]);yuv(g,'#1b57a3',50,68,17,12,.4);yuv(g,'#fff',86,43,5)},
 armut:g=>{yuv(g,'#9ab82b',64,80,32,27);yuv(g,'#9ab82b',64,54,18,23);ciz1(g,'#6a4327',7,()=>{g.moveTo(64,34);g.lineTo(68,16)})},
 ev:g=>{g.fillStyle='#f3d39a';g.fillRect(34,58,60,44);g.fillStyle='#d53f2e';yay(g,[[22,60],[64,22],[106,60]]);g.fillStyle='#7a4c2e';g.fillRect(56,74,17,28)},
 balon:g=>{yuv(g,'#e0529a',64,50,30,34);g.fillStyle='#e0529a';yay(g,[[58,82],[70,82],[64,92]].map(p=>p));ciz1(g,'#1b2442',4,()=>{g.moveTo(64,92);g.quadraticCurveTo(54,102,66,114)})},
 tren:g=>{g.fillStyle='#1b7d49';g.fillRect(26,52,62,34);g.fillRect(70,30,30,56);g.fillStyle='#d53f2e';g.fillRect(34,32,13,22);g.fillStyle='#cfe6f5';g.fillRect(77,38,16,15);for(const x of[42,66,90])yuv(g,'#1b2442',x,92,11)},
 havuc:g=>{g.fillStyle='#ec7a24';yay(g,[[38,46],[74,50],[92,108],[60,88]]);for(const[x,a]of[[44,-.7],[56,-.1],[68,.5]])yuv(g,'#4aa23c',x,32,6,17,a)},
 kar:g=>{ciz1(g,'#3f9fd8',8,()=>{for(let i=0;i<3;i++){const a=i*PI/3+PI/6,c=Math.cos(a),q=Math.sin(a);g.moveTo(64-c*42,64-q*42);g.lineTo(64+c*42,64+q*42);for(const s of[-1,1])for(const e of[-.55,.55]){g.moveTo(64+s*c*26,64+s*q*26);g.lineTo(64+s*Math.cos(a+e)*40,64+s*Math.sin(a+e)*40)}}})}});
export const drawSymbol=(g,k,s=128)=>{g.save();g.scale(s/128,s/128);SYM[k]&&SYM[k](g);g.restore()};
export const symbolURL=(k,s=96)=>{const c=document.createElement('canvas');c.width=c.height=s;drawSymbol(c.getContext('2d'),k,s);return c.toDataURL()};

export const REST={hx:0,hy:0,hz:0,lean:0,tw:0,sd:0,nx:0,ny:0,nz:0,Ax:.2,Ay:-.93,Az:.12,Bx:.2,By:-.93,Bz:.12,aX:0,aY:0,aZ:0,aP:0,bX:0,bY:0,bZ:0,bP:0,kn:.12,el:.45,ez:-.55,sq:1};
const J=['x','y','z'];
export const doll=(id,o)=>{const A=!!o.adult,D=SIZE[A?'adult':'child'],{hip,sh,neck,hy,hr,wd}=D,up={value:9};
 const root=new T.Group(),pel=new T.Group(),sp=new T.Group(),bd=new T.Group();root.add(pel);pel.add(sp);sp.add(bd);pel.position.y=hip;bd.position.y=-hip;
 const S=M(o.skin,{roughness:o.muscle?.42:.58}),H=M(o.hair,{roughness:.5}),L=(hip-D.ank)/2,l1=L+.004,l2=L+.004,legs=cloth(o.legs),ORD=new Map([[S,.06],[H,.17]]),mu=o.muscle?1.22:1;
 const limb=(par,g)=>{const m=new T.Group();g.add(m);g.userData.m=m;par.add(g);return m};
 const N={};
 for(const k of['A','B']){
  /* legs hang from the root so that feet can stay where they are put */
  const th=new T.Group(),sn=new T.Group(),ft=new T.Group(),tm=limb(root,th),sm=limb(th,sn);sn.add(ft);sn.userData.end=ft;
  cap(.09*wd*mu,l1-.02,legs,[0,-l1/2,0],tm);ball(.082*wd*mu,legs,[0,0,0],sm);cap(.08*wd*mu,l2-.07,legs,[0,-l2/2+.02,0],sm);cyl(.088*wd*mu,.092*wd*mu,.05,legs,[0,-l2+.07,0],sm,20);
  if(o.sock)cyl(.074,.074,.1,knit(o.sock),[0,-l2+.02,0],sm,18);const f=new T.Group();f.position.y=-D.ank;ft.add(f);if(A)f.scale.setScalar(1.12);shoe(o.shoe,f);N['th'+k]=th;N['sn'+k]=sn;N['ft'+k]=ft}
 /* torso */
 const y0=hip-.12,prof=o.tunic?smooth([[0,y0-.05],[.3*wd,y0-.05],[.315*wd,y0],[.262*wd,hip+.13],[.24*wd,hip+.24],[.225*wd,sh-.1],[.16,sh+.02],[.085,sh+.07],[0,sh+.07]]):smooth([[0,y0],[.24*wd,y0],[.268*wd,y0+.05],[.262*wd,hip+.12],[.245*wd,sh-.16],[.2*wd,sh-.02],[.12,sh+.055],[.07,sh+.08],[0,sh+.08]]);
 if(o.muscle){const tm=M(o.top,{roughness:.86,bumpMap:TX.weave,bumpScale:.5});lathe(smooth([[0,y0+.02],[.235,y0+.02],[.25,y0+.08],[.238,hip+.1],[.262,hip+.24],[.318,sh-.17],[.33,sh-.06],[.27,sh+.035],[.15,sh+.1],[.1,sh+.12],[0,sh+.12]]),tm,[0,0,0],bd,{n:48,sc:[1.06,1,.74]});
  [-1,1].forEach(k=>{mesh(new T.SphereGeometry(.15,30,22),tm,[k*.118,sh-.085,.135],bd,{r:[-.1,k*.3,k*.1],sc:[1.06,.84,.5]});mesh(new T.SphereGeometry(.12,24,16),tm,[k*.17,sh+.04,-.01],bd,{r:[0,0,k*-.5],sc:[1.25,.6,.85]});mesh(new T.SphereGeometry(.13,24,16),tm,[k*.24,sh-.3,-.01],bd,{r:[0,0,k*.18],sc:[.62,1.35,.9]})});
  lathe(smooth([[.236,y0+.0],[.262,y0+.01],[.262,y0+.075],[.24,y0+.085]]),M('#4a3022',{roughness:.45}),[0,0,0],bd,{sc:[1.06,1,.78]});box(.085,.075,.03,M('#d8b25a',{metalness:.75,roughness:.28}),[0,y0+.043,.205],bd,.012);
  ball(.235,legs,[0,y0+.04,0],bd,{sc:[1.02,.62,.76]});mesh(new T.TorusGeometry(.128,.02,12,34),M(o.trim||o.top,{roughness:.8}),[0,sh+.1,.012],bd,{r:[PI/2-.1,0,0],sc:[1,.9,1]})}
 else{lathe(prof,knit('#ffffff',{map:stripe(o.top,o.bands,o.dots)}),[0,0,0],bd,{sc:[1,1,.86],n:40});if(!o.tunic)mesh(new T.TorusGeometry(.252*wd,.03,12,40),knit(o.trim||o.top),[0,y0+.035,0],bd,{r:[PI/2,0,0],sc:[1,.87,1]});
  ball(.225*wd,legs,[0,y0+.03,0],bd,{sc:[1,.6,.86]});mesh(new T.TorusGeometry(.105,.036,12,30),knit(o.trim||o.top),[0,sh+.055,0],bd,{r:[PI/2,0,0],sc:[1,.92,1]})}
 if(o.bib){const bm=cloth(o.bib);lathe(smooth([[.0,y0-.01],[.262,y0-.01],[.285,y0+.05],[.279,hip+.1],[.268,hip+.15],[.255,hip+.155]]),bm,[0,0,0],bd,{sc:[1,1,.88]});box(.27,.24,.05,bm,[0,hip+.22,.205],bd,.03,{r:[-.09,0,0]});[-1,1].forEach(s=>{mesh(new T.TorusGeometry(.22,.021,8,24,PI*.95),bm,[s*.105,sh-.16,0],bd,{r:[0,PI/2,0]});ball(.022,M('#f2d27a',{roughness:.3,metalness:.4}),[s*.105,hip+.32,.236],bd)})}
 /* arms */
 const slv=knit(o.sleeve||o.top),cuff=knit(o.trim||o.sleeve||o.top);
 for(const k of['A','B']){const s=k=='A'?-1:1,ua=new T.Group(),fa=new T.Group(),hn=new T.Group(),um=limb(bd,ua),fm=limb(ua,fa);fa.add(hn);fa.userData.end=hn;
  if(o.muscle){const tm=M(o.top,{roughness:.86,bumpMap:TX.weave,bumpScale:.5});mesh(new T.SphereGeometry(.15,28,20),tm,[s*.012,-.015,0],um,{sc:[.95,1.08,1]});cyl(.142,.134,.13,tm,[s*.012,-.13,0],um,30);mesh(new T.TorusGeometry(.129,.014,10,30),M(o.trim||o.top,{roughness:.8}),[s*.012,-.195,0],um,{r:[PI/2,0,0]});
   mesh(new T.SphereGeometry(.122,28,20),S,[s*.014,-.225,.02],um,{sc:[.98,1.28,1.08]});mesh(new T.SphereGeometry(.105,24,18),S,[s*.006,-.235,-.04],um,{sc:[.95,1.3,.9]});ball(.082,S,[0,0,0],fm);lathe(smooth([[0,-.335],[.05,-.33],[.062,-.28],[.09,-.15],[.098,-.09],[.088,-.03],[.07,.02],[0,.04]]),S,[0,0,.005],fm,{n:28});mesh(new T.SphereGeometry(.082,24,18),S,[0,0,.01],hn,{sc:[.85,1.08,.98]});mesh(new T.SphereGeometry(.03,14,10),S,[-s*.052,.025,.05],hn)}
  else{ball(.09,slv,[0,0,0],um);cap(.075,D.a1-.02,slv,[0,-D.a1/2,0],um);ball(.073,slv,[0,0,0],fm);cap(.068,D.a2-.1,slv,[0,-D.a2/2+.03,0],fm);mesh(new T.TorusGeometry(.061,.02,10,22),cuff,[0,-D.a2+.065,0],fm,{r:[PI/2,0,0]});ball(.071,S,[0,0,.005],hn,{sc:[.86,1.05,.95]});ball(.026,S,[-s*.05,.02,.035],hn)}
  N['ua'+k]=ua;N['fa'+k]=fa;N['hn'+k]=hn}
 /* head, pivoting at the neck */
 const hd=new T.Group(),h=new T.Group();hd.position.y=neck;h.position.y=hy-neck;hd.add(h);bd.add(hd);N.hd=hd;
 if(o.muscle)lathe(smooth([[0,-.2],[.2,-.2],[.15,-.13],[.128,-.07],[.125,.02],[0,.02]]),S,[0,-hr*.86,-.01],h,{n:30});else cyl(.075,.085,.16,S,[0,-hr*1.0,0],h,20);
 const hg=new T.SphereGeometry(hr,44,34),q=hg.attributes.position,v=V();for(let i=0;i<q.count;i++){v.fromBufferAttribute(q,i);const n=v.y/hr,ch=n<0?1-.1*n*n+(v.z>0?.045*Math.exp(-Math.pow((n+.3)/.3,2)):0):1;q.setXYZ(i,v.x*ch,v.y*.97,v.z*(n<0?1-.05*n*n:1)*.96)}hg.computeVertexNormals();mesh(hg,S,[0,0,0],h);
 const F={eyes:[],brows:[],m:{}},eyeM=M(EYE,{roughness:.16}),lid=new T.Group();h.add(lid);
 [-1,1].forEach(s=>{ball(hr*.2,S,[s*hr*.97,-hr*.1,-.01],h,{sc:[.5,1,.8]});const e=new T.Group();e.position.set(s*hr*.36,-hr*.06,hr*.885);lid.add(e);ball(hr*.105,eyeM,[0,0,0],e,{sc:[.82,1.22,.5],cast:false});ball(hr*.03,WHITE,[hr*.035,hr*.05,hr*.05],e,{cast:false,recv:false});F.eyes.push(e);
  const cl=mesh(new T.TorusGeometry(hr*.095,hr*.018,8,18,PI),eyeM,[s*hr*.36,-hr*.075,hr*.935],lid,{r:[0,s*.3,PI],cast:false,sc:[1,.55,1]});cl.visible=false;(F.shut??=[]).push(cl);
  const b=new T.Group();b.position.set(s*hr*.36,hr*.12,hr*.87);lid.add(b);mesh(new T.TorusGeometry(hr*.1,hr*.019,8,16,PI*.7),H,[0,0,0],b,{r:[-.18,s*.3,PI*.15],sc:[1.1,.55,1],cast:false});F.brows.push(b);
  mesh(new T.CircleGeometry(hr*.17,24),new T.MeshBasicMaterial({color:'#e8604c',transparent:true,opacity:.2,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}),[s*hr*.6,-hr*.34,hr*.735],lid,{r:[.26,s*.68,0],cast:false,recv:false})});
 ball(hr*.075,S,[0,-hr*.2,hr*.94],h,{sc:[1.1,.8,.9],cast:false});
 const lip=M('#8d3a34'),arc=(w,sy,flip,y)=>mesh(new T.TorusGeometry(hr*.14*w,hr*.02,8,20,PI*.8),lip,[0,-hr*y,hr*.868],lid,{r:[.22,0,PI*(flip?.1:1.1)],sc:[1,sy,1],cast:false});
 F.m.n=arc(.86,.42,0,.35);F.m.smile=arc(1.15,1,0,.32);F.m.sad=arc(.95,.7,1,.44);
 {const g=new T.Group();g.position.set(0,-hr*.42,hr*.845);g.rotation.x=.22;lid.add(g);ball(hr*.13,M('#6d2526',{roughness:.6}),[0,0,0],g,{sc:[1,.8,.42],cast:false});ball(hr*.085,M('#dd6f66',{roughness:.6}),[0,-hr*.045,hr*.022],g,{sc:[1,.55,.42],cast:false});F.m.open=g}
 F.tears=[-1,1].map(s=>{const t=ball(hr*.055,M('#8cc8f5',{roughness:.1,transparent:true,opacity:.92}),[s*hr*.4,-hr*.25,hr*.86],lid,{sc:[.8,1.25,.6],cast:false});t.visible=false;return t});
 /* hair */
 const st=o.style,hs=p=>{const m=mesh(shell(p),H,[0,hr*.02,-hr*.015],h);m.scale.setScalar(hr);return m};
 if(st=='short')hs({front:.42,back:-.42,part:1,vol:.07,k:30});
 if(st=='tousled'){hs({front:.4,back:-.5,vol:.09,k:22,jag:.12});for(let i=0;i<9;i++){const a=-1.15+i*.29;mesh(new T.SphereGeometry(hr*.23,16,12),H,[Math.sin(a)*hr*.86,hr*(.5+.06*Math.sin(i*2.3)),Math.cos(a)*hr*.83],h,{r:[.55,a,.35*Math.sin(i*1.7)],sc:[.62,1.12,.42]})}for(let i=0;i<6;i++)mesh(new T.SphereGeometry(hr*.2,14,10),H,[(rnd()-.5)*hr*.9,hr*1.04,(rnd()-.6)*hr*.8],h,{r:[rnd()-.5,rnd()*3,rnd()-.5],sc:[.7,.6,1.3]})}
 if(st=='buns'||st=='bun'||st=='pony'||st=='braids')hs({front:.5,back:-.35,vol:.03,k:40,part:st=='buns'||st=='braids'?0:1});
 if(st=='buns')[-1,1].forEach(s=>{ball(hr*.36,H,[s*hr*.78,hr*.86,-hr*.1],h);mesh(new T.TorusGeometry(hr*.2,hr*.06,10,20),knit(o.tie||COL.yellow),[s*hr*.6,hr*.66,-hr*.08],h,{r:[.3,s*1.1,0]})});
 if(st=='bun'){ball(hr*.42,H,[0,hr*1.02,-hr*.42],h);mesh(new T.TorusGeometry(hr*.27,hr*.055,10,22),knit(o.tie||COL.red),[0,hr*.82,-hr*.36],h,{r:[1.1,0,0]})}
 if(st=='braids')[-1,1].forEach(s=>{for(let i=0;i<4;i++)ball(hr*(.2-i*.022),H,[s*hr*(.98+i*.05),-hr*(.12+i*.27),-hr*.12+i*hr*.03],h,{sc:[.95,1,.9]});mesh(new T.TorusGeometry(hr*.1,hr*.05,10,18),knit(o.tie||COL.red),[s*hr*1.13,-hr*.98,-hr*.03],h,{r:[PI/2,0,0]});mesh(new T.ConeGeometry(hr*.12,hr*.24,12),H,[s*hr*1.14,-hr*1.12,-hr*.02],h,{r:[PI,0,0]})});
 if(st=='pony'){mesh(new T.TorusGeometry(hr*.16,hr*.06,10,20),knit(o.tie||COL.red),[0,hr*.42,-hr*1.0],h,{r:[-.5,0,0]});mesh(new T.SphereGeometry(hr*.34,20,16),H,[0,hr*.1,-hr*1.28],h,{r:[.45,0,0],sc:[.8,1.75,.72]})}
 if(st=='bob'){hs({front:.34,back:-.86,vol:.1,k:34});[-1,1].forEach(s=>mesh(new T.SphereGeometry(hr*.4,20,16),H,[s*hr*.88,-hr*.36,-hr*.05],h,{sc:[.52,1.35,1]}))}
 if(st=='long'){hs({front:.4,back:-.95,vol:.08,k:34,part:1});[-1,1].forEach(s=>mesh(new T.SphereGeometry(hr*.4,20,16),H,[s*hr*.86,-hr*.62,-hr*.2],h,{sc:[.55,1.75,.95]}));mesh(new T.SphereGeometry(hr*.8,24,18),H,[0,-hr*.62,-hr*.55],h,{sc:[1.02,1.1,.55]});mesh(new T.TorusGeometry(hr*1.05,hr*.06,10,40,PI),knit(o.tie||COL.red),[0,hr*.12,hr*.02],h,{r:[-.16,0,0]})}
 if(st=='curly'){hs({front:.46,back:-.4,vol:.02,k:20});for(let i=0;i<78;i+=INCE.k<1?2:1){const y=1-i/77*1.32,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.399,z=Math.cos(a)*r;if(z>.35&&y<.5||y<-.25&&z>-.1)continue;ball(hr*(.17+rnd()*.07),H,[Math.sin(a)*r*hr*1.04,y*hr*1.06,z*hr*1.02],h)}}
 if(o.glasses){const gm=M('#3a3f55',{roughness:.3,metalness:.3});[-1,1].forEach(s=>mesh(new T.TorusGeometry(hr*.2,hr*.022,10,30),gm,[s*hr*.36,-hr*.06,hr*.99],h,{r:[0,s*.16,0],cast:false}));box(hr*.2,hr*.03,hr*.03,gm,[0,-hr*.04,hr*1.03],h,.004)}
 /* scarf for the garden */
 const sc=new T.Group();bd.add(sc);sc.visible=false;{const c=knit(o.scarf||COL.red);mesh(new T.TorusGeometry(.155*(A?1.25:1),.062,14,34),c,[0,sh+.06,.01],sc,{r:[PI/2-.08,0,0],sc:[1,.95,1]});box(.12,.3,.05,c,[.09,sh-.12,(o.muscle?.27:.235)],sc,.025,{r:[-.08,0,-.12]})}
 /* the child's symbol on the chest */
 let badge=null;if(o.sym){const t=tex(128,128,g=>{g.fillStyle='#fffdf6';g.beginPath();g.arc(64,64,62,0,7);g.fill();g.save();g.translate(12,12);g.scale(.8125,.8125);drawSymbol(g,o.sym);g.restore()});badge=mesh(new T.CircleGeometry(.082,36),new T.MeshStandardMaterial({map:t,roughness:.8,transparent:true,polygonOffset:true,polygonOffsetFactor:-4}),[.085,o.bib?.71:.735,o.bib?.236:.216],bd,{r:[-.1,.3,0],cast:false})}
 /* join still parts, remember where each vertex sat, then hand every material its own paint level */
 for(const[c,q]of[[knit(o.sleeve||o.top),.33],[M(o.top,{roughness:.86,bumpMap:TX.weave,bumpScale:.5}),.33],[knit(o.trim||o.top),.44],[legs,.56],[gloss(o.shoe,{roughness:.5,clearcoat:.25}),.7],[M('#f4f1ea'),.7]])ORD.has(c)||ORD.set(c,q);if(o.bib)ORD.set(cloth(o.bib),.4);
 const stay=new Set([pel,sp,bd,hd,lid,sc,...Object.values(N),...['A','B'].flatMap(k=>[N['ua'+k].userData.m,N['fa'+k].userData.m,N['th'+k].userData.m,N['sn'+k].userData.m])]);
 root.updateMatrixWorld(true);
 [bd,h,sc,...['A','B'].flatMap(k=>[N['ua'+k].userData.m,N['fa'+k].userData.m,N['hn'+k],N['th'+k].userData.m,N['sn'+k].userData.m,N['ft'+k]])].forEach(n=>fuse(n,[...stay].filter(x=>x!=n).concat(badge?[badge]:[],n==bd?[hd]:[])));
 root.updateMatrixWorld(true);const mine=new Map(),keep=new Set([eyeM,WHITE,lip]);
 root.traverse(m=>{if(!m.isMesh||m==badge||keep.has(m.material)||m.material.isMeshBasicMaterial||F.tears.includes(m))return;let p=m.parent,open=false;while(p){if(p==F.m.open)open=true;p=p.parent}if(open)return;
  const q0=ORD.get(m.material)??(m.material.map?.33:.85),g=m.geometry.clone(),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){v.fromBufferAttribute(g.attributes.position,i).applyMatrix4(m.matrixWorld);a[i*3]=v.x;a[i*3+1]=q0+.09*v.y/(hy+hr*1.25);a[i*3+2]=v.z}g.setAttribute('aB',new T.BufferAttribute(a,3));m.geometry=g;if(!mine.has(m.material))mine.set(m.material,paintable(m.material,up));m.material=mine.get(m.material)});
 const sh1=blob(.95*(A?1.15:1),.8*(A?1.15:1),[0,.012,0],root);root.scale.setScalar(o.s||1);
 const d={id,o,root,pel,sp,bd,hd,N,F,D,l1,l2,A,s:o.s||1,P:{...REST},paint:up,blob:sh1,scarf:sc,sym:o.sym,
  ik:{A:{w:0,p:V()},B:{w:0,p:V()}},look:{w:0,p:V()},face:{mouth:'n',talk:0,brow:0,shut:0,cry:0},busy:0,ph:rnd()*9,seat:'stand',held:null};root.userData.d=d;return d};

/* ---- solving a pose ---- */
const _d=V(),_p=V(),_e=V(),_n=V(),_x=V(),_y=V(),_z=V(),_u=V(),_f=V(),_s=V(),_t=V(),_m=new T.Matrix4(),_q=new T.Quaternion(),_e1=new T.Euler();
const aim=(dir,n,q)=>{_y.copy(dir).negate();_z.crossVectors(n,_y).normalize();_x.crossVectors(_y,_z);_m.makeBasis(_x,_y,_z);return q.setFromRotationMatrix(_m)};
const bend=(up,lo,S,Tg,pole,l1,l2,side,most)=>{_d.subVectors(Tg,S);let L=_d.length();if(L<1e-4){_d.set(0,-1,0);L=1e-4}const full=(l1+l2)*.998,st=L>full?Math.min(most,L/full):1,a=l1*st,b=l2*st;L=clamp(L,Math.abs(a-b)+1e-3,a+b-1e-4);_d.normalize();
 const k=(a*a-b*b+L*L)/(2*L),h=Math.sqrt(Math.max(0,a*a-k*k));_p.copy(pole).addScaledVector(_d,-pole.dot(_d));if(_p.lengthSq()<1e-5)_p.set(0,0,-1).addScaledVector(_d,_d.z);_p.normalize();_n.crossVectors(_d,_p).normalize().multiplyScalar(side);
 _e.copy(_d).multiplyScalar(k).addScaledVector(_p,h);_u.copy(_e).normalize();_f.copy(_d).multiplyScalar(L).sub(_e).normalize();up.position.copy(S);aim(_u,_n,up.quaternion);aim(_f,_n,_q);lo.quaternion.copy(up.quaternion).invert().multiply(_q);
 up.userData.m.scale.y=st;lo.position.y=-a;lo.userData.m.scale.y=st;lo.userData.end.position.y=-b};
const pole=V();
export const solve=(d,t=0)=>{const{P,D,N}=d,al=(D.a1+D.a2),ll=d.l1+d.l2,br=Math.sin(t*.0021+d.ph)*.5+.5;
 d.pel.position.set(P.hx*D.hip,D.hip*(1+P.hy)*P.sq,P.hz*D.hip);d.sp.rotation.set(P.lean,P.tw,P.sd,'YXZ');d.bd.scale.set(1+(1-P.sq)*.5,P.sq*(1+br*.006),1+(1-P.sq)*.5);
 d.root.updateMatrixWorld(true);
 /* head: pose plus look-at */
 let nx=P.nx+Math.sin(t*.0013+d.ph*2)*.012,ny=P.ny+Math.sin(t*.0009+d.ph)*.03,nz=P.nz;if(d.look.w>0){_t.copy(d.look.p);d.bd.worldToLocal(_t);const dy=_t.y-D.hy,yaw=Math.atan2(_t.x,_t.z),pit=-Math.atan2(dy,Math.hypot(_t.x,_t.z));const ry=d.root.rotation.y,far=d.free?1.6:.8;ny=T.MathUtils.lerp(ny,clamp(clamp(ry+yaw,-far,far)-ry,-1.05,1.05),d.look.w);nx=T.MathUtils.lerp(nx,clamp(pit,-.4,Math.max(.12,.56-Math.max(0,P.lean)))-(P.lean>.3?(P.lean-.3)*.5:0),d.look.w)}
 d.hd.rotation.set(nx,ny,nz,'YXZ');
 for(const k of['A','B']){const s=k=='A'?-1:1;
  /* arm */
  _s.set(s*D.sx,D.sh-.045,0);_t.set(_s.x+s*P[k+'x']*al,_s.y+P[k+'y']*al,_s.z+P[k+'z']*al);const ik=d.ik[k];if(ik.w>0){const w=ik.w;_e.copy(ik.p);d.bd.worldToLocal(_e);_t.lerp(_e,w)}
  pole.set(s*P.el,-1,P.ez);bend(N['ua'+k],N['fa'+k],_s,_t,pole,D.a1,D.a2,s,1.32);
  /* leg */
  const x=k=='A'?'a':'b';_s.set(s*.115*D.wd*(d.o.muscle?1.12:1),0,0).applyEuler(_e1.set(0,P.tw*.4,P.sd*.5)).add(d.pel.position);_t.set(s*.115*D.wd*(d.o.muscle?1.12:1)+s*P[x+'X']*ll,D.ank+P[x+'Y']*ll,P[x+'Z']*ll);
  pole.set(s*P.kn,.12,1);bend(N['th'+k],N['sn'+k],_s,_t,pole,d.l1,d.l2,s,1.06);
  _q.copy(N['th'+k].quaternion).multiply(N['sn'+k].quaternion).invert();N['ft'+k].quaternion.setFromEuler(_e1.set(P[x+'P'],s*(.12+P.kn*.25),0)).premultiply(_q)}
 /* face */
 const F=d.F,f=d.face,talk=f.talk?Math.abs(Math.sin(t*.017+d.ph))*.75+.25:0,open=f.mouth=='open'||f.mouth=='cry'||talk>0;for(const k in F.m)F.m[k].visible=k=='open'?open:!open&&(k==f.mouth);
 if(open)F.m.open.scale.set(f.mouth=='cry'?1.25:f.mouth=='open'?1.2:.8,(talk||1)*(f.mouth=='cry'?.95:1),1);
 const bl=(t*.001+d.ph*1.7)%3.7,shut=f.shut||f.mouth=='cry'?1:bl<.13?Math.sin(bl/.13*PI):0;F.eyes.forEach(e=>{e.scale.y=Math.max(.06,1-shut);e.visible=shut<.93});F.shut.forEach(e=>e.visible=shut>=.93);
 F.brows.forEach((b,i)=>{b.rotation.z=(i?1:-1)*f.brow*.42;b.position.y=D.hr*(.12-(f.brow>0?.06*f.brow:-.05*f.brow))});
 F.tears.forEach((e,i)=>{e.visible=f.cry>0;if(f.cry){const c=(t*.0009+i*.45)%1;e.position.y=-D.hr*(.2+c*.42);e.position.x=(i?1:-1)*D.hr*(.4+.05*c);e.position.z=D.hr*(.9-.14*c*c);e.scale.setScalar(.6+.5*Math.sin(PI*Math.min(1,c*1.4)));e.scale.y*=1.3}});
 d.blob.position.set(P.hx*D.hip*.6,.012,P.hz*D.hip*.6+(P.aZ+P.bZ)*.1)};
