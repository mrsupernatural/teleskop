export const T1={
yagmur:{yer:'masa',kisiler:[{id:'yagmur',at:[-1.7,0]}],esyalar:[{ad:'tabak',n:5}],adimlar:[
 {kim:'yagmur',yap:'dagit',nesne:'peçete',n:4,toplam:5,alinti:'masaya peçete koydu'},
 {kim:'yagmur',yap:'say',n:4,alinti:'saydı',dur:1},
 {kim:'yagmur',yap:'soyle',soz:'Bir tane eksik.',alinti:'bir tane eksik dedi'},
 {kim:'yagmur',yap:'getir',nesne:'peçete',alinti:'gidip getirdi'},
 {kim:'yagmur',yap:'koy',nesne:'getirilen',alinti:'getirdi'}]},
deniz:{yer:'hali',kisiler:['deniz'],esyalar:['bloklar'],adimlar:[
 {kim:'deniz',yap:'kule_yap',n:4,alinti:'kule yaptı'},{kim:'deniz',yap:'yikilir',n:3,alinti:'3 kere yıkıldı'},{kim:'deniz',yap:'it',nesne:'bloklar',alinti:'blokları itti'},{kim:'deniz',yap:'kol_bagla',alinti:'kollarını bağladı'},
 {kim:'deniz',yap:'alta_koy',nesne:'geniş blok',alinti:'alta geniş blok koydu',dur:1},{kim:'deniz',yap:'soyle',soz:'Altı büyük olsun.',alinti:'altı büyük olsun'},{kim:'deniz',yap:'kule_yap',n:5,alinti:'oldu'},{kim:'deniz',yap:'ayakta_kalir',alinti:'oldu'}]},
nehir:{yer:'bahce',kisiler:[{id:'poyraz',at:[-1.9,.2]},{id:'nehir',at:[1.5,-.2]},{id:'ogretmen',at:[2.5,-1.3]}],adimlar:[
 {kim:'poyraz',yap:'kos',alinti:'koşarken'},{kim:'poyraz',yap:'dus',alinti:'poyraz düştü'},{kim:'poyraz',yap:'agla',alinti:'ağladı'},{kim:'nehir',yap:'kos',kime:'poyraz',alinti:'nehir koştu',dur:1},{kim:'nehir',yap:'el_tut',kime:'poyraz',alinti:'elini tuttu'},{kim:'nehir',yap:'cagir',kime:'ogretmen',soz:'Öğretmenim, Poyraz düştü!',alinti:'beni çağırdı'},{kim:'nehir',yap:'yardim',kime:'poyraz',alinti:'kalktılar'}]},
gunes:{yer:'resim',kisiler:[{id:'gunes',at:[-.6,-.1]}],esyalar:['resim','boya kabı'],adimlar:[
 {kim:'gunes',yap:'boya',resim:'agac',bas:.001,son:.72,sure:2600,alinti:'ağaç boyuyordu'},{kim:'gunes',yap:'bitti',alinti:'yeşil bitti'},{kim:'gunes',yap:'karistir',renkler:['sarı','mavi'],sonuc:'yeşil',alinti:'sarıyla maviyi karıştırdı',dur:1},{kim:'gunes',yap:'boya',resim:'agac',bas:.72,son:1,sure:1800,alinti:'yeşil oldu'},{kim:'gunes',yap:'alkisla',alinti:'ellerini çırptı'},{kim:'gunes',yap:'soyle',soz:'Yeşili ben yaptım!',alinti:'yeşili ben yaptım'}]},
defne:{yer:'kitap',kisiler:[{id:'defne',at:[-.35,0]}],esyalar:['kitap',{ad:'ayıcık',x:.62}],adimlar:[
 {kim:'defne',yap:'oku',nesne:'kitap',n:2,alinti:'ayıcığa kitap okudu'},{kim:'defne',yap:'soyle',soz:'Kurt kapıyı çaldı ama kimse açmadı.',nasil:'kalın',alinti:'uydurdu'},{kim:'defne',yap:'soyle',soz:'Kim o?',nasil:'ince',alinti:'sesini değiştirdi'}]},
bulut:{yer:'bahce',kisiler:[{id:'bulut',at:[-1.3,0]},{id:'poyraz',at:[.7,0]}],esyalar:[{ad:'top',kimde:'poyraz'}],adimlar:[
 {kim:'bulut',yap:'iste',kime:'poyraz',alinti:'topu istedi'},{kim:'poyraz',yap:'vermez',kime:'bulut',alinti:'vermedi'},{kim:'bulut',yap:'cek',nesne:'top',kime:'poyraz',alinti:'çekti'},{kim:'poyraz',yap:'it',kime:'bulut',alinti:'itti'},{kim:'bulut',yap:'soyle',kime:'poyraz',soz:'Beş sen, beş ben.',alinti:'beş sen beş ben',dur:1},{kim:'poyraz',yap:'sirayla',kime:'bulut',n:5,alinti:'beşer atış yaptılar'}]},
toprak:{yer:'bahce',kisiler:['toprak'],adimlar:[
 {kim:'toprak',yap:'diz',nesne:'yaprak',n:9,nasil:'büyükten küçüğe',alinti:'büyükten küçüğe dizdi'},{kim:'toprak',yap:'say',nesne:'yaprak',sayilar:[1,2,3,4,5,6,7,9],alinti:'7 ye kadar saydı'}]}};
const s1=(yap,x={},yer='hali',kisiler=['deniz','nehir'],esyalar=[])=>({yer,kisiler,esyalar,adimlar:[{kim:'deniz',yap,...x}]});
export const HEP=[s1('zipla',{n:1}),s1('sek',{n:1}),s1('denge',{},'hali',['deniz']),s1('dans',{n:2}),s1('goster',{kime:'nehir'}),s1('dinle',{kime:'nehir'}),s1('dusun'),s1('bekle'),s1('gul'),s1('kas_cat'),s1('kol_bagla'),s1('yuz_kapat'),s1('kulak_kapat'),s1('fisilda',{kime:'nehir',soz:'…'}),s1('el_kaldir'),s1('sevin'),
 s1('ver',{nesne:'kitap',kime:'nehir'},'hali',['deniz','nehir'],[{ad:'kitap',kimde:'deniz'}]),s1('sarilmak',{kime:'nehir'}),s1('el_tut',{kime:'nehir'}),s1('cak',{kime:'nehir'}),s1('at',{nesne:'top',kime:'nehir'}),s1('tekmele',{nesne:'top'}),s1('yuvarla',{nesne:'top',kime:'nehir'}),s1('cal',{nesne:'davul',nasil:'yavaş',n:4}),s1('ye',{},'masa'),s1('ic',{nesne:'bardak'},'masa'),s1('sula',{nesne:'saksı'}),s1('giy',{nesne:'mont'}),s1('ac',{nesne:'kutu'}),s1('tak',{nesne:'yapboz',n:2}),s1('sur',{nesne:'araba'}),s1('ciz',{resim:'aile',sure:1500},'resim',['deniz']),s1('kes',{nesne:'makas'}),s1('topla',{nesne:'bloklar'}),s1('incele',{nesne:'mikroskop'}),s1('siraya',{},'kapi',['deniz','nehir','bulut','defne','poyraz'])];
export const YENI=[s1('ort',{nesne:'mont',neyi:'bebek'},'hali',['deniz','nehir'],['bebek','mont']),s1('ort',{nesne:'örtü',neyi:'bebek'},'hali',['deniz'],['bebek']),s1('ort',{nesne:'mont',kime:'nehir'}),s1('ort',{nesne:'örtü',kime:'nehir'}),s1('ip_atla',{n:3},'bahce',['deniz']),s1('ip_atla',{n:3,kime:'nehir'},'bahce'),s1('sarki'),s1('yika',{},'hali',['deniz']),s1('yika',{},'masa',['deniz']),s1('sil',{nesne:'masa'},'masa',['deniz']),s1('kay',{},'bahce',['deniz','nehir']),s1('uyu',{},'hali',['deniz']),s1('emekle',{},'hali',['deniz']),
 ...['ip','örtü','elma','ayakkabı','çanta','şapka','sandalye','kova','dal','resim','kalem'].map(n=>s1('ver',{nesne:n,kime:'nehir'}))];

import {HAZIR} from './anlar.js';T1.yapboz=HAZIR[0].sahne;T1.cizgi=HAZIR[1].sahne;
