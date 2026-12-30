/* rules that are checked by code, whoever wrote the text */
import {KOD,kod,yasAd} from './veri.js';import {KIDS,ORNEKSINIF} from './cast.js';import {adKur,adBul,ku} from './cozumle.js';
export const kucuk=s=>String(s||'').toLocaleLowerCase('tr');
export const nz=s=>kucuk(s).replace(/[^\p{L}\p{N}\s]/gu,'').replace(/\s+/g,' ').trim();
const kac=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
/* where a phrase stands in a text, whatever the capitals and commas */
export const bul=(metin,parca)=>{const w=nz(parca).split(' ').filter(Boolean);if(!w.length)return null;const m=new RegExp(w.map(x=>[...x].map(kac).join('[’\'´`]?')).join('[^\\p{L}\\p{N}]+'),'u').exec(kucuk(metin));return m?[m.index,m.index+m[0].length]:null};
export const cevap=q=>q.c?q.c.join(', '):q.yaz||'';
export const tumu=o=>[o.not,...o.sorular.map(cevap)].join(' | ');
export const tirnak=s=>[...String(s||'').matchAll(/“([^”]+)”/g)].map(m=>m[1]);
/* a name never leaves the page: it is swapped for another one that takes the same endings, and swapped back in the answer */
const TAKMA={yagmur:['Onur','Uğur'],deniz:['Filiz','Cengiz'],nehir:['Emir','Demir'],gunes:['Dilek','Melek'],toprak:['Burak','Berrak'],bulut:['Umut','Mesut'],defne:['Ece','Emine'],poyraz:['Ayaz','Niyaz']};
const HAVUZ={a0:['Arda','Seda','Tuna'],a1:['Barış','Aras','Berat'],a2:['Kaan','Baran','Tarkan'],e0:['Ece','Emine','Ali'],e1:['Mert','Elif','Melis'],e2:['Emir','Filiz','Selin'],o0:['Banu','Ebru','Duru'],o1:['Umut','Mesut','Doruk'],o2:['Onur','Uğur','Harun'],u0:['Öykü','Ülkü','Türkü'],u1:['Ertürk','Göktürk','Özgüç'],u2:['Özgür','Gündüz','Nilgün']};
/* another name that takes the same endings: same last vowel, same kind of last letter */
const benzer=ad=>{const k=kucuk(ad),v=[...k].filter(c=>'aıeioöuü'.includes(c)).at(-1)||'e',s=k.at(-1);return HAVUZ[('aı'.includes(v)?'a':'ei'.includes(v)?'e':'ou'.includes(v)?'o':'u')+('aıeioöuü'.includes(s)?0:'fstkçşhp'.includes(s)?1:2)]};
const SONEK="(?:[’']?(?:y?l[ae]|n?[dt][ae]n?|n?[ıiuü]n|[yn]?[ıiuüae]|s[ıiuü]n?[ıiuüae]?|l[ae]r\\p{L}{0,4}|c[ae]|g?il\\p{L}{0,4}))?(?!\\p{L})";
const buyut=s=>s.charAt(0).toLocaleUpperCase('tr')+s.slice(1);
const TAKASI=Object.fromEntries(ORNEKSINIF.map(k=>[k.id,k.ad]));
/* who the note names, in the order of the note: the first one is the child the record belongs to */
/* a name is found with its endings, softened (toprağa) or typed without Turkish letters (gunes) */
const KEL=/\p{L}+(?:[’']\p{L}+)?/gu,adi=(w,ids)=>adBul(ku(w),adKur(ids?KIDS.filter(k=>ids.includes(k.id)):KIDS),w.toLocaleLowerCase('tr'));
export const kimler=t=>[...new Set([...String(t).matchAll(KEL)].map(m=>adi(m[0])?.id).filter(Boolean))];
export const maske=(ids,t)=>{const m={},var_=new Set(KIDS.map(k=>kucuk(k.ad)));for(const id of ids){const ad=KIDS.find(k=>k.id==id)?.ad;if(!ad)continue;const L=TAKMA[id]&&buyut(kucuk(ad))==TAKASI[id]?TAKMA[id]:[...benzer(ad),...Object.values(HAVUZ).flat()];m[id]=L.find(x=>!kucuk(t).includes(kucuk(x))&&!var_.has(kucuk(x))&&!Object.values(m).includes(x))||L[0]}return m};
const degis=(s,a,b)=>[[a,b],[kucuk(a),kucuk(b)],[a.toLocaleUpperCase('tr'),b.toLocaleUpperCase('tr')]].reduce((t,[x,y])=>t.replace(new RegExp('(?<!\\p{L})'+x,'gu'),y),s);
export const gizle=(s,m)=>{const ids=Object.keys(m);return String(s).replace(KEL,w=>{const a=adi(w,ids);if(!a)return w;const u=KIDS.find(k=>k.id==a.id).ad.split(' ')[0].length,y=m[a.id];return(/^\p{Lu}/u.test(w)?y:kucuk(y))+w.slice(u)})};
export const ac=(v,m)=>typeof v=='string'?Object.entries(m).reduce((t,[id,y])=>degis(t,y,KIDS.find(k=>k.id==id).ad),v):Array.isArray(v)?v.map(x=>ac(x,m)):v&&typeof v=='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,ac(x,m)])):v;
/* the wall sheet carries no names: words that are a child's name are left out of the captions */
export const adVar=s=>[...String(s).matchAll(KEL)].some(m=>adi(m[0]));
export const adsiz=s=>{const w=String(s).split(/\s+/).filter(x=>!adVar(x));return w.join(' ')||String(s)};
/* a child's words when they hold a name: the name becomes three dots */
export const noktali=s=>String(s||'').replace(KEL,w=>adi(w)?'…':w);
/* a phrase from the note as a caption: no name, a capital, an apostrophe after a number */
export const altyazi=s=>buyut(adsiz(s)).replace(/(\d) (y?[ea]|[dt][ea]n?|[ıiuü]|n[ıiuü]n)(?!\p{L})/gu,'$1’$2');
/* the same sentence without names, with the Turkish endings kept: "Deniz’in kulesi" becomes "bir arkadaşımızın kulesi".
   yer: 'pano' (the wall), 'eba' (the child's own file) or 'aile' (the child's name stays, friends lose theirs) */
const EK=[[/^n?[ıiuü]n$/,1],[/^[yn]?[ıiuü]$/,2],[/^[yn]?[ae]$/,3],[/^n?[dt][ae]n$/,4],[/^n?[dt][ae]$/,5],[/^y?l[ae]$/,6]],
 BIZ=['bir arkadaşımız','bir arkadaşımızın','bir arkadaşımızı','bir arkadaşımıza','bir arkadaşımızdan','bir arkadaşımızda','bir arkadaşımızla'],O=['','onun','onu','ona','ondan','onda','onunla'],ARK=['bir arkadaşı','bir arkadaşının','bir arkadaşını','bir arkadaşına','bir arkadaşından','bir arkadaşında','bir arkadaşıyla'];
export const adsizla=(s,ana,yer='pano')=>{const gor=[];let t=String(s||'').replace(KEL,m=>{const A=/^\p{Lu}/u.test(m)&&adi(m);if(!A)return m;const id=A.id,ek=m.slice(KIDS.find(k=>k.id==id).ad.split(' ')[0].length).replace(/^[’']/,''),j=ek?(EK.find(([r])=>r.test(ek))||[0,0])[1]:0;if(yer=='aile')return id==ana?m:ARK[j];if(yer=='eba')return id==ana?O[j]:ARK[j];const i=gor.indexOf(id);if(i>=0)return gor.length>1?BIZ[j].replace('bir',i?'öbür':'ilk'):O[j];gor.push(id);return(gor.length>1?'başka ':'')+BIZ[j]});
 t=t.replace(/(^|[.!?…] +)(?:ile|ve) bir arkadaşı(?!\p{L})/gu,'$1bir arkadaşıyla');return t.replace(/\s+/g,' ').replace(/ ([.,!?…])/g,'$1').trim().replace(/(^|[.!?…] +)(\p{Ll})/gu,(m,a,b)=>a+b.toLocaleUpperCase('tr'))};
/* a record read in one breath: the same child is not named again at the head of the next sentence */
export const akici=L=>{let once=null;return L.map(x=>{const w=/^\p{L}+/u.exec(x)?.[0],a=w&&KIDS.find(k=>k.ad.split(' ')[0]==w&&!/^[’']/.test(x.slice(w.length)))?.id;if(!a){once=/^[“\p{L}]/u.test(x)?once:null;return x}const ayni=a==once;once=a;const k=x.slice(w.length+1);return ayni?k.charAt(0).toLocaleUpperCase('tr')+k.slice(1):x})};
/* a name that is not on the class list may be a real one. Names that are also everyday words are left out of the list */
const GERCEK='ahmet mehmet mustafa ali hasan hüseyin ibrahim ismail yusuf ömer osman murat emre burak kerem eymen miraç alparslan göktuğ hamza emir berat kaan arda mert doruk çağan yiğit batuhan furkan enes talha ayşe fatma emine hatice zeynep elif zehra meryem azra ecrin miray asel asya defne lina beren buse selin melis ceren irem esra büşra merve kübra betül hira hiranur ebrar ecem alya'.split(' '),GA=adKur(GERCEK.filter(a=>a.length>4).map(ad=>({id:ad,ad}))),GK=new Set(GERCEK),BUYUK=/^(Ata|Türk|Cumhuriyet|Allah|Bayram|Ramazan|Kurban|Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi|Pazar|Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık|Ankara|İstanbul|İzmir|Öğretmen|Ben|Bana|Sonra|EBA|TYMM|MEB)/u;
export const yabanciAd=t=>{const m=String(t),R=[...m.matchAll(KEL)].filter(x=>{if(adi(x[0]))return false;const kok=kucuk(x[0]).split(/[’']/)[0],bas=!x.index||/[.!?:“"”|\n]\s*$/.test(m.slice(0,x.index)),ek=/[’']/.test(x[0]);if(BUYUK.test(x[0]))return false;const on=/^\p{Lu}\p{Ll}/u.test(x[0]);return on&&(!bas||ek)||GK.has(kok)||!!adBul(ku(x[0]),GA,kucuk(x[0]))});return R[0]?R[0][0].split(/[’']/)[0]:''};
/* ğ never starts a word or follows a consonant in Turkish: "ğeçti" and "ilğili" are a slip of the keyboard, so they are put right without asking */
export const duzYazi=s=>String(s).replace(/(^|[^\p{L}])([ğĞ])/gu,(m,a,b)=>a+(b=='ğ'?'g':'G')).replace(/([bcçdfghjklmnprsştvyz])ğ/giu,'$1g');
/* typed in a hurry: "cocuk", "yanlıs", "yerıne". The page only offers the repair, the teacher decides. Words inside quotation marks stay as the child said them */
const KOKLER='çocuk çocuğ arkadaş öğretmen öğrenc yanlış çiçek çiçeğ görev gördü götür göster söyle geçti geçiy geçir geçme çizdi çiziy çizgi çizim çizme çizer çıktı çıkar çıkıy çalış çağır yapıştır karıştı yarıştı koştu koşar koşuy koşma koşup düştü düşür düşün sıra sınıf kapı bırak değil ağla ağlıy güldü gülüm büyük küçük küçüğ ısrar başka başla paylaş yardım oyuncağ kâğıt kâğıd bahçe köprü boncuğ önüne önünde yanına yanınd arkasın üstün altına altınd içine içind kaldır yıkıl topladı bugün hazırla anlattı sakladı fırça fırlat açtı açıy uçak yürüd yürüy şarkı'.split(' ').map(k=>[ku(k),k]).sort((a,b)=>b[0].length-a[0].length),
 TAM={icin:'için',cunku:'çünkü',simdi:'şimdi',once:'önce',cok:'çok',hic:'hiç',dort:'dört',gun:'gün',ogle:'öğle',sorna:'sonra',herkez:'herkes',yanliz:'yalnız',yalnis:'yanlış',birsey:'bir şey',hicbirsey:'hiçbir şey',hersey:'her şey'},UN={a:'ı',ı:'ı',e:'i',i:'i',o:'u',u:'u',ö:'ü',ü:'ü',â:'ı'};
/* the letters after a known beginning follow vowel harmony; "-ki" never changes */
const kuyrukla=(bas,son)=>{let v=[...bas].reverse().find(c=>UN[c])||'a',s='';for(let i=0;i<son.length;i++){const c=son[i];if(/[ıiuü]/.test(c)&&!(son[i-1]=='k'&&/[dt][ae]$/.test(son.slice(0,i-1)))){s+=UN[v];v=UN[v]}else{s+=c;if(UN[c])v=c}}return s.replace(/([dt][ıiuü])g(?=[ıiuüae])/g,'$1ğ').replace(/m([ıiuü])s(?!\p{L}*[ıiuü]n)/gu,'m$1ş')};
export const yazimOner=m=>{const L=[],t=String(m).replace(/[“"”][^“"”]*[“"”]/g,x=>' '.repeat(x.length));for(const[w]of t.matchAll(/\p{L}+/gu)){if(adi(w)||L.some(x=>x[0]==w))continue;const k=kucuk(w),f=ku(k);let d=k;if(TAM[f])d=TAM[f];else{const b=KOKLER.find(q=>f.startsWith(q[0]));if(b)d=b[1]+kuyrukla(b[1],k.slice(b[1].length));else while(d!=(d=d.replace(/([ei][^aıoueiöü]*)ı/g,'$1i')));}if(d!=k&&!/â|^kağı/.test(k))L.push([w,/^\p{Lu}/u.test(w)?d.charAt(0).toLocaleUpperCase('tr')+d.slice(1):d])}return L};
export const yazimUygula=(m,L)=>String(m).split(/([“"”][^“"”]*[“"”])/).map((p,i)=>i%2?p:p.replace(/\p{L}+/gu,w=>L.find(x=>x[0]==w)?.[1]??w)).join('');
const YARGI=/yaramaz|şımar|tembel|hiperaktif|dikkat eksikli|otizm|otistik|saldırgan|problemli|zeki|çok başarılı|geri kal|gelişim geri|normal değil|uslu|akıllı|tatlıydı|kalplidir|yardımsever/;
export const denetle=o=>{const t=tumu(o),n=nz(t),L=[],ek=(ok,m)=>L.push([ok,m]);const q=o.gorulen.flatMap(tirnak);
 ek(q.every(x=>n.includes(nz(x))),q.length?'Tırnak içindeki söz sizin yazdığınız söz.':'Kayıtta tırnaklı söz yok, çünkü siz yazmadınız.');
 ek(o.sahne.adimlar.every(a=>bul(t,a.alinti)),'Sahnedeki her hareketin notunuzda karşılığı var.');
 ek(!o.gorulen.some(x=>YARGI.test(kucuk(x))),'Yorum ve yargı sözleri kayda girmedi.');
 {const siz=o.kodlar.filter(k=>k[3]=='o'&&k[2]!==0).length;ek(o.kodlar.every(k=>kod(k[0])||k[3]=='o'),siz?`${siz} kodu siz eklediniz, öbürleri ${yasAd()} listesinden.`:`Kodlar ${yasAd()} listesinden.`)}
 if(o.atilan)ek(true,`Notta karşılığı bulunmayan ${o.atilan} parça çıkarıldı.`);return L};
export {KOD};
/* finding a code by its number, its area or a word in any form: "sayma" also finds "sayar" */
const sade=s=>nz(String(s).replace(/[./]/g,' ')).replace(/ı/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ç/g,'c').replace(/ö/g,'o').replace(/ü/g,'u').replace(/[âî]/g,m=>m=='â'?'a':'i');
export const kodAra=(q,alan,adlar)=>{const L=alan?KOD.filter(k=>k[2]==alan):KOD,w=sade(q).split(' ').filter(Boolean),c=sade(q).replace(/ /g,'');if(!w.length)return alan?L:[];
 const ara=hep=>L.map(k=>{const ks=sade(k[0]).replace(/ /g,'');if(/\d/.test(c)&&ks.startsWith(c)||/^[a-z]{2,5}$/.test(c)&&ks.replace(/\d.*/,'')==c)return[100-ks.length,k];const T=sade(k[1]+' '+(adlar[k[2]]||'')+' '+(k[4]||'')).split(' ');let p=k[3]?.12:0;for(const x of w){const en=Math.max(0,...T.map(t=>{let n=0;while(n<x.length&&n<t.length&&x[n]==t[n])n++;return n}));if(en<Math.min(x.length,Math.max(3,x.length-2))){if(hep)return null;continue}p+=en/x.length+(T.includes(x)?.5:0)}return p>.2?[p,k]:null}).filter(Boolean).sort((a,b)=>b[0]-a[0]).map(x=>x[1]),r=ara(1);return r.length?r:ara(0)};
