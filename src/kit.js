import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export const COL={blue:'#1f57c3',yellow:'#f2b91d',pink:'#ee8fa8',red:'#d53f2e',green:'#1b7d49',lime:'#85c02d',orange:'#ee5a1c',purple:'#4a37a8',ink:'#1b2442'};
let seed=11;export const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
export const tex=(w,h,fn,o={})=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(!o.data)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(o.rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...o.rep)}t.userData={again(){fn(c.getContext('2d'),w,h);t.needsUpdate=true}};return t};
const speck=(g,w,h,n,a,s=1.5)=>{for(let i=0;i<n;i++){g.fillStyle=rnd()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a})`;g.fillRect(rnd()*w,rnd()*h,s,s)}};
/* wood grain, drawn once and tinted by each material */
const grain=(g,x,y,w,h,base,dark,n)=>{g.fillStyle=base;g.fillRect(x,y,w,h);g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const ph=rnd()*9;for(let i=0;i<n;i++){const yy=y+(i+rnd()*.8)/n*h;g.globalAlpha=.07+rnd()*.16;g.strokeStyle=dark;g.lineWidth=.6+rnd()*1.7;g.beginPath();g.moveTo(x,yy);for(let k=0;k<=8;k++){const xx=x+w*k/8;g.lineTo(xx,yy+Math.sin(k*.9+ph+i*.05)*h*.035)}g.stroke()}if(rnd()>.62){const kx=x+w*(.2+rnd()*.6),ky=y+h*(.3+rnd()*.4);for(let r=5;r>0;r--){g.globalAlpha=.13;g.strokeStyle=dark;g.lineWidth=1.4;g.beginPath();g.ellipse(kx,ky,r*3.6,r*1.7,0,0,7);g.stroke()}}g.restore();g.globalAlpha=1};
const plankPlan=(()=>{const r=[];for(let y=0;y<14;y++){let x=-rnd()*340;while(x<2048){const l=420+rnd()*420;r.push([x,y,l,rnd()]);x+=l}}return r})();
export const TX={
 planks:tex(2048,2044,(g,w,h)=>{const H=h/14;plankPlan.forEach(([x,y,l,q])=>{const L=54+q*13|0;grain(g,x,y*H,l,H,`hsl(${31+q*4|0} ${30+q*7|0}% ${L+6}%)`,'#6a4a2c',30);const a=g.createLinearGradient(0,y*H,0,y*H+H);a.addColorStop(0,'rgba(255,240,215,.18)');a.addColorStop(.12,'rgba(255,240,215,0)');a.addColorStop(.88,'rgba(60,30,10,0)');a.addColorStop(1,'rgba(60,30,10,.22)');g.fillStyle=a;g.fillRect(x,y*H,l,H);g.fillStyle='rgba(70,42,20,.6)';g.fillRect(x,y*H,2.4,H);g.fillRect(x,y*H,l,2.2)})},{rep:[2.3,1.66]}),
 planksB:tex(1024,1022,(g,w,h)=>{const H=h/14;g.fillStyle='#b5b5b5';g.fillRect(0,0,w,h);speck(g,w,h,16000,.05,2);plankPlan.forEach(([x,y,l])=>{g.fillStyle='#1d1d1d';g.fillRect(x/2,y*H,2.6,H);g.fillRect(x/2,y*H,l/2,2.6)})},{rep:[2.3,1.66],data:1}),
 wood:tex(1024,512,(g,w,h)=>grain(g,0,0,w,h,'#ffffff','#7d5734',95),{rep:[1,1]}),
 rug:tex(1024,1024,(g,w,h)=>{g.fillStyle='#76859b';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=8)for(let x=-8;x<w;x+=8){const o=(y/8%2)*4,v=rnd();g.fillStyle=`rgba(${v>.5?'255,255,255':'12,22,48'},${.05+rnd()*.13})`;g.beginPath();g.ellipse(x+o+4,y+4,3.6,2.7,.5,0,7);g.fill()}},{rep:[5,3.2]}),
 rugB:tex(512,512,(g,w,h)=>{g.fillStyle='#222';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=8)for(let x=-8;x<w;x+=8){const o=(y/8%2)*4,a=g.createRadialGradient(x+o+4,y+4,0,x+o+4,y+4,4.4);a.addColorStop(0,'#fff');a.addColorStop(1,'#222');g.fillStyle=a;g.fillRect(x+o,y,8,8)}},{rep:[10,6.4],data:1}),
 plaster:tex(512,512,(g,w,h)=>{g.fillStyle='#888';g.fillRect(0,0,w,h);for(let i=0;i<1500;i++){g.fillStyle=`rgba(${rnd()>.5?255:0},${0},${0},0)`;g.fillStyle=rnd()>.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.05)';g.beginPath();g.ellipse(rnd()*w,rnd()*h,4+rnd()*22,2+rnd()*9,rnd()*3,0,7);g.fill()}speck(g,w,h,9000,.06)},{rep:[5,2],data:1}),
 bead:tex(512,512,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=64){const a=g.createLinearGradient(x,0,x+64,0);a.addColorStop(0,'#c9b497');a.addColorStop(.05,'#8f7a5e');a.addColorStop(.1,'#e9dcc6');a.addColorStop(.2,'#ffffff');a.addColorStop(.9,'#ffffff');a.addColorStop(1,'#dccbb0');g.fillStyle=a;g.fillRect(x,0,64,h)}speck(g,w,h,2600,.03,2)},{rep:[1,1]}),
 beadB:tex(512,64,(g,w,h)=>{for(let x=0;x<w;x+=64){const a=g.createLinearGradient(x,0,x+64,0);a.addColorStop(0,'#555');a.addColorStop(.05,'#000');a.addColorStop(.12,'#aaa');a.addColorStop(.25,'#fff');a.addColorStop(.88,'#fff');a.addColorStop(1,'#555');g.fillStyle=a;g.fillRect(x,0,64,h)}},{rep:[1,1],data:1}),
 knit:tex(128,128,(g,w,h)=>{g.fillStyle='#161616';g.fillRect(0,0,w,h);for(let y=-16;y<h+16;y+=16)for(let x=0;x<w;x+=32)[-1,1].forEach(s=>{g.save();g.translate(x+16+s*7,y+8);g.rotate(s*-.62);const a=g.createLinearGradient(-6,0,6,0);a.addColorStop(0,'#444');a.addColorStop(.5,'#fff');a.addColorStop(1,'#444');g.fillStyle=a;g.beginPath();g.ellipse(0,0,6,12.5,0,0,7);g.fill();g.restore()})},{rep:[11,7],data:1}),
 weave:tex(64,64,(g,w,h)=>{g.fillStyle='#777';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8){g.fillStyle=(x+y)/8%2?'#ddd':'#333';g.fillRect(x+1,y+1,6,6)}},{rep:[14,14],data:1}),
 blob:tex(128,128,(g,w,h)=>{const a=g.createRadialGradient(64,64,4,64,64,62);a.addColorStop(0,'rgba(30,14,6,.72)');a.addColorStop(.45,'rgba(30,14,6,.34)');a.addColorStop(1,'rgba(30,14,6,0)');g.fillStyle=a;g.fillRect(0,0,w,h)}),
 edge:tex(8,128,(g,w,h)=>{const a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'rgba(40,18,8,.5)');a.addColorStop(.3,'rgba(40,18,8,.2)');a.addColorStop(1,'rgba(40,18,8,0)');g.fillStyle=a;g.fillRect(0,0,w,h)})
};
const cache=new Map();
export const M=(c,o={},kind)=>{const k=c+JSON.stringify(o,(k,v)=>v&&v.isTexture?v.uuid:v)+(kind||'');if(!cache.has(k))cache.set(k,new (kind=='phys'?T.MeshPhysicalMaterial:T.MeshStandardMaterial)({color:c,roughness:.72,metalness:0,...o}));return cache.get(k)};
export const wood=(c='#d9a566',o={})=>M(c,{map:TX.wood,roughness:.55,bumpMap:TX.wood,bumpScale:.6,...o});
export const gloss=(c,o={})=>M(c,{roughness:.32,clearcoat:.7,clearcoatRoughness:.18,...o},'phys');
export const cloth=(c,o={})=>M(c,{roughness:.95,bumpMap:TX.weave,bumpScale:.8,...o});
export const mesh=(g,m,p,parent,o={})=>{const x=new T.Mesh(g,typeof m=='string'?M(m):m);if(p)x.position.set(...p);if(o.r)x.rotation.set(...o.r);if(o.sc)x.scale.set(...o.sc);x.castShadow=o.cast!==false;x.receiveShadow=o.recv!==false;parent.add(x);return x};
export const box=(w,h,d,m,p,parent,r=.05,o)=>mesh(new RoundedBoxGeometry(w,h,d,Math.max(w,h,d)<.6?1:Math.max(w,h,d)>3?3:2,Math.min(r,w/2.05,h/2.05,d/2.05)),m,p,parent,o);
export const cyl=(a,b,h,m,p,parent,n=24,o)=>mesh(new T.CylinderGeometry(a,b,h,n),m,p,parent,o);
/* how finely round things are cut: a class of twenty five is drawn a little coarser */
export const INCE={k:1};
export const ball=(r,m,p,parent,o)=>mesh(new T.SphereGeometry(r,Math.round(28*INCE.k),Math.round(20*INCE.k)),m,p,parent,o);
export const lathe=(pts,m,p,parent,o={})=>mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(...q)),o.n||40),m,p,parent,o);
export const cap=(r,l,m,p,parent,o)=>mesh(new T.CapsuleGeometry(r,l,INCE.k<1?5:8,INCE.k<1?12:18),m,p,parent,o);
export const extr=(pts,d,bev=.05,seg=5)=>{const s=new T.Shape();pts(s);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:bev,bevelThickness:bev,bevelSegments:seg,curveSegments:20});g.translate(0,0,-d/2);return g};
export const smooth=pts=>new T.SplineCurve(pts.map(p=>new T.Vector2(...p))).getPoints(pts.length*7).map(v=>[Math.max(0,v.x),v.y]);
/* merge everything that never moves, one mesh per material */
export const bake=(group,scene)=>{group.updateMatrixWorld(true);const by=new Map();group.traverse(m=>{if(!m.isMesh)return;const k=m.material.uuid+m.castShadow+m.receiveShadow;if(!by.has(k))by.set(k,{m,g:[]});let g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrixWorld);Object.keys(g.attributes).forEach(a=>['position','normal','uv'].includes(a)||g.deleteAttribute(a));g.morphAttributes={};by.get(k).g.push(g)});by.forEach(({m,g})=>{const x=new T.Mesh(mergeGeometries(g),m.material);x.castShadow=m.castShadow;x.receiveShadow=m.receiveShadow;scene.add(x)})};
const blobM=new T.MeshBasicMaterial({map:TX.blob,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),blobG=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
export const blob=(w,d,p,parent)=>{const b=new T.Mesh(blobG,blobM);b.scale.set(w,1,d);b.position.set(...p);b.renderOrder=1;parent.add(b);return b};

/* join the still parts of a figure so it costs few draw calls; animated groups stay separate */
export const fuse=(root,keep)=>{root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),by=new Map(),dead=[];const go=n=>{[...n.children].forEach(c=>{if(keep.includes(c))return;if(c.isMesh){const id=c.material.uuid+c.castShadow+c.receiveShadow;if(!by.has(id))by.set(id,{c,g:[]});const g=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,c.matrixWorld));Object.keys(g.attributes).forEach(a=>['position','normal','uv'].includes(a)||g.deleteAttribute(a));by.get(id).g.push(g);dead.push(c)}go(c)})};go(root);dead.forEach(d=>d.parent.remove(d));by.forEach(({c,g})=>{const m=new T.Mesh(g.length>1?mergeGeometries(g):g[0],c.material);m.castShadow=c.castShadow;m.receiveShadow=c.receiveShadow;root.add(m)})};
