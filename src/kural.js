/* rules that are checked by code, whoever wrote the text */
import {KOD,kod} from './veri.js';import {KIDS} from './cast.js';
export const kucuk=s=>String(s||'').toLocaleLowerCase('tr');
export const nz=s=>kucuk(s).replace(/[^\p{L}\p{N}\s]/gu,'').replace(/\s+/g,' ').trim();
const kac=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
/* where a phrase stands in a text, whatever the capitals and commas */
export const bul=(metin,parca)=>{const w=nz(parca).split(' ').filter(Boolean);if(!w.length)return null;const m=new RegExp(w.map(kac).join('[^\\p{L}\\p{N}]+'),'u').exec(kucuk(metin));return m?[m.index,m.index+m[0].length]:null};
export const cevap=q=>q.c?q.c.join(', '):q.yaz||'';
export const tumu=o=>[o.not,...o.sorular.map(cevap)].join(' | ');
export const tirnak=s=>[...String(s||'').matchAll(/“([^”]+)”/g)].map(m=>m[1]);
/* a name never leaves the page: it is swapped for another one that takes the same endings, and swapped back in the answer */
const TAKMA={yagmur:['Onur','Uğur'],deniz:['Filiz','Cengiz'],nehir:['Emir','Demir'],gunes:['Dilek','Melek'],toprak:['Burak','Berrak'],bulut:['Umut','Mesut'],defne:['Ece','Emine'],poyraz:['Ayaz','Niyaz']};
const buyut=s=>s.charAt(0).toLocaleUpperCase('tr')+s.slice(1);
/* who the note names, in the order of the note: the first one is the child the record belongs to */
export const kimler=t=>KIDS.map(k=>[k.id,kucuk(t).search(new RegExp('(?<!\\p{L})'+kucuk(k.ad)+'(?!\\p{L}{4})','u'))]).filter(x=>x[1]>=0).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
export const maske=(ids,t)=>{const m={};for(const id of ids)m[id]=TAKMA[id].find(x=>!kucuk(t).includes(kucuk(x)))||TAKMA[id][0];return m};
const degis=(s,a,b)=>[[a,b],[kucuk(a),kucuk(b)],[a.toLocaleUpperCase('tr'),b.toLocaleUpperCase('tr')]].reduce((t,[x,y])=>t.replace(new RegExp('(?<!\\p{L})'+x,'gu'),y),s);
export const gizle=(s,m)=>Object.entries(m).reduce((t,[id,y])=>degis(t,KIDS.find(k=>k.id==id).ad,y),String(s));
export const ac=(v,m)=>typeof v=='string'?Object.entries(m).reduce((t,[id,y])=>degis(t,y,KIDS.find(k=>k.id==id).ad),v):Array.isArray(v)?v.map(x=>ac(x,m)):v&&typeof v=='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,ac(x,m)])):v;
/* the wall sheet carries no names: words that are a child's name are left out of the captions */
export const adVar=s=>KIDS.some(k=>new RegExp('(?<!\\p{L})'+kucuk(k.ad),'u').test(kucuk(s)));
export const adsiz=s=>{const w=String(s).split(/\s+/).filter(x=>!adVar(x));return w.join(' ')||String(s)};
/* a child's words when they hold a name: the name becomes three dots */
export const noktali=s=>String(s||'').replace(new RegExp('(?<!\\p{L})(?:'+KIDS.map(k=>k.ad+'|'+kucuk(k.ad)).join('|')+')(?:[’\']?\\p{L}{0,4})(?!\\p{L})','gu'),'…');
/* a phrase from the note as a caption: no name, a capital, an apostrophe after a number */
export const altyazi=s=>buyut(adsiz(s)).replace(/(\d) (y?[ea]|[dt][ea]n?|[ıiuü]|n[ıiuü]n)(?!\p{L})/gu,'$1’$2');
/* the same sentence without names, with the Turkish endings kept: "Deniz’in kulesi" becomes "bir arkadaşımızın kulesi".
   yer: 'pano' (the wall), 'eba' (the child's own file) or 'aile' (the child's name stays, friends lose theirs) */
const EK=[[/^n?[ıiuü]n$/,1],[/^[yn]?[ıiuü]$/,2],[/^[yn]?[ae]$/,3],[/^n?[dt][ae]n$/,4],[/^n?[dt][ae]$/,5],[/^y?l[ae]$/,6]],
 BIZ=['bir arkadaşımız','bir arkadaşımızın','bir arkadaşımızı','bir arkadaşımıza','bir arkadaşımızdan','bir arkadaşımızda','bir arkadaşımızla'],O=['','onun','onu','ona','ondan','onda','onunla'],ARK=['bir arkadaşı','bir arkadaşının','bir arkadaşını','bir arkadaşına','bir arkadaşından','bir arkadaşında','bir arkadaşıyla'];
export const adsizla=(s,ana,yer='pano')=>{const gor=[];let t=String(s||'').replace(new RegExp('(?<!\\p{L})('+KIDS.map(k=>k.ad).join('|')+')(?:[’\']([\\p{L}]+))?(?!\\p{L})','gu'),(m,ad,ek)=>{const id=KIDS.find(k=>k.ad==ad).id,j=ek?(EK.find(([r])=>r.test(ek))||[0,0])[1]:0;if(yer=='aile')return id==ana?m:ARK[j];if(yer=='eba')return id==ana?O[j]:ARK[j];const i=gor.indexOf(id);if(i>=0)return gor.length>1?BIZ[j].replace('bir',i?'öbür':'ilk'):O[j];gor.push(id);return(gor.length>1?'başka ':'')+BIZ[j]});
 return t.replace(/\s+/g,' ').replace(/ ([.,!?…])/g,'$1').trim().replace(/(^|[.!?…] +)(\p{Ll})/gu,(m,a,b)=>a+b.toLocaleUpperCase('tr'))};
const YARGI=/yaramaz|şımar|tembel|hiperaktif|dikkat eksikli|otizm|otistik|saldırgan|problemli|zeki|çok başarılı|geri kal|gelişim geri|normal değil|uslu|akıllı|tatlıydı|kalplidir|yardımsever/;
export const denetle=o=>{const t=tumu(o),n=nz(t),L=[],ek=(ok,m)=>L.push([ok,m]);const q=o.gorulen.flatMap(tirnak);
 ek(q.every(x=>n.includes(nz(x))),q.length?'Tırnak içindeki söz sizin yazdığınız söz.':'Kayıtta tırnaklı söz yok, çünkü siz yazmadınız.');
 ek(o.sahne.adimlar.every(a=>bul(t,a.alinti)),'Sahnedeki her hareketin notunuzda karşılığı var.');
 ek(!o.gorulen.some(x=>YARGI.test(kucuk(x))),'Yorum ve yargı sözleri kayda girmedi.');
 {const siz=o.kodlar.filter(k=>k[3]=='o'&&k[2]!==0).length;ek(o.kodlar.every(k=>kod(k[0])||k[3]=='o'),siz?`${siz} kodu siz eklediniz, öbürleri 60-72 ay listesinden.`:'Kodlar 60-72 ay listesinden.')}
 if(o.atilan)ek(true,`Notta karşılığı bulunmayan ${o.atilan} parça çıkarıldı.`);return L};
export {KOD};
/* finding a code by its number, its area or a word in any form: "sayma" also finds "sayar" */
const sade=s=>nz(String(s).replace(/[./]/g,' ')).replace(/ı/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ç/g,'c').replace(/ö/g,'o').replace(/ü/g,'u').replace(/[âî]/g,m=>m=='â'?'a':'i');
export const kodAra=(q,alan,adlar)=>{const L=alan?KOD.filter(k=>k[2]==alan):KOD,w=sade(q).split(' ').filter(Boolean),c=sade(q).replace(/ /g,'');if(!w.length)return alan?L:[];
 const ara=hep=>L.map(k=>{const ks=sade(k[0]).replace(/ /g,'');if(/\d/.test(c)&&ks.startsWith(c)||/^[a-z]{2,5}$/.test(c)&&ks.replace(/\d.*/,'')==c)return[100-ks.length,k];const T=sade(k[1]+' '+(adlar[k[2]]||'')).split(' ');let p=/\.[a-zçğıöşü]$/.test(k[0])?.12:0;for(const x of w){const en=Math.max(0,...T.map(t=>{let n=0;while(n<x.length&&n<t.length&&x[n]==t[n])n++;return n}));if(en<Math.min(x.length,Math.max(3,x.length-2))){if(hep)return null;continue}p+=en/x.length+(T.includes(x)?.5:0)}return p>.2?[p,k]:null}).filter(Boolean).sort((a,b)=>b[0]-a[0]).map(x=>x[1]),r=ara(1);return r.length?r:ara(0)};
