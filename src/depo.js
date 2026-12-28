/* the teacher's own class stays in this browser. The whole of it goes to IndexedDB, which answers a little later;
   so every change is also written at once to localStorage without the pictures, and a page closed in a hurry loses nothing */
const AD='gorunur',TB='d',K='sinif',HIZ=AD+'-son';let bellek=null,yol='';
const db=()=>new Promise((ok,no)=>{let q;try{q=indexedDB.open(AD,1)}catch(e){return no(e)}q.onupgradeneeded=()=>q.result.createObjectStore(TB);q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error);q.onblocked=()=>no(new Error('blocked'));setTimeout(()=>no(new Error('gec')),4000)});
const is=async(tur,f)=>{const d=await db();try{return await new Promise((ok,no)=>{const t=d.transaction(TB,tur),r=f(t.objectStore(TB));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})}finally{d.close()}};
const resimsiz=v=>({...v,panolar:(v.panolar||[]).map(p=>({...p,mz:Object.fromEntries(Object.entries(p.mz||{}).map(([k,m])=>[k,m.url?{...m,url:''}:m]))}))});
/* pictures come back from the slower copy; one that was never written there is taken off its board */
const resimli=(h,v)=>{const R={};for(const p of v?.panolar||[])for(const[k,m]of Object.entries(p.mz||{}))if(m.url)R[k]=m.url;for(const p of h.panolar||[])for(const k in p.mz||{}){const m=p.mz[k];if(m.tur!='resim'||m.url)continue;if(R[k])m.url=R[k];else{delete p.mz[k];p.alt=(p.alt||[]).filter(a=>a.t!=k)}}return h};
export const hizli=v=>{bellek=v;try{localStorage.setItem(HIZ,JSON.stringify(resimsiz(v)));yol||='ls';return true}catch{return false}};
export const oku=async()=>{let v=null,h=null;try{v=await is('readonly',s=>s.get(K));yol='db'}catch{}try{h=JSON.parse(localStorage.getItem(HIZ));if(!yol)yol='ls'}catch{}yol||='bellek';if(h&&(!v||(h.z||0)>(v.z||0)))return resimli(h,v);return v||bellek};
export const yaz=async v=>{const a=hizli(v);try{await is('readwrite',s=>s.put(v,K));yol='db';return true}catch{}yol=a?'ls':'bellek';return a};
export const sil=async()=>{bellek=null;try{localStorage.removeItem(HIZ)}catch{}try{await is('readwrite',s=>s.delete(K))}catch{}};
export const kalici=()=>yol!='bellek';
