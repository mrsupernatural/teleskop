/* dates are kept as 2026-12-09 and shown as 9 Aralık */
const iki=n=>String(n).padStart(2,'0');
export const iso=(d=new Date())=>`${d.getFullYear()}-${iki(d.getMonth()+1)}-${iki(d.getDate())}`;
const tar=g=>{const[y,a,d]=g.split('-').map(Number);return new Date(y,a-1,d||1)};
export const gunAy=g=>tar(g).toLocaleDateString('tr-TR',{day:'numeric',month:'long'});
export const gunAyYil=g=>tar(g).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
export const ayAd=a=>tar(a).toLocaleDateString('tr-TR',{month:'long',year:'numeric'});
export const ayKisa=a=>tar(a).toLocaleDateString('tr-TR',{month:'long'});
export const ayGun=a=>{const[y,m]=a.split('-').map(Number);return new Date(y,m,0).getDate()};
export const ayKay=(a,k)=>{const[y,m]=a.split('-').map(Number),d=new Date(y,m-1+k,1);return`${d.getFullYear()}-${iki(d.getMonth()+1)}`};
export const haftaSonu=g=>[0,6].includes(tar(g).getDay());
/* the first of two terms runs to the end of January */
export const donem=g=>{const[y,m]=g.split('-').map(Number),b=m>=9||m==1;return{ad:b?'1. dönem':'2. dönem',bas:b?`${m==1?y-1:y}-09-01`:`${y}-02-01`,son:b?`${m==1?y:y+1}-01-31`:`${y}-08-31`}};
