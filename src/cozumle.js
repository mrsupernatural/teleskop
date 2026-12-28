/* reads a teacher's note without any AI: verbs become movements, endings tell who, to whom and in what order.
   When a sentence is not clear the step comes back with yap '?', so the page asks instead of guessing */
/* everything is read without the Turkish dots and tails (ı ğ ş ç ö ü), because many notes are typed that way. That is why the words below are written so too */
const DUZ={'\u0131':'i','\u011f':'g','\u015f':'s','\u00e7':'c','\u00f6':'o','\u00fc':'u','\u00e2':'a','\u00ee':'i','\u00fb':'u'};
export const ku=s=>String(s||'').toLocaleLowerCase('tr').replace(/[\u0131\u011f\u015f\u00e7\u00f6\u00fc\u00e2\u00ee\u00fb]/g,c=>DUZ[c]);
const SAYI={bir:1,iki:2,uc:3,dort:4,bes:5,alti:6,yedi:7,sekiz:8,dokuz:9,on:10};
const YUMUSAK={k:'g',p:'b',c:'c',t:'d'};
/* a name with its ending: yalın, e (to), i (object), in (of), le (with), de */
export const adKur=L=>L.map(({id,ad})=>{const a=ku(ad).split(' ')[0],s=YUMUSAK[a.at(-1)]?`(?:${a}|${a.slice(0,-1)}${YUMUSAK[a.at(-1)]})`:a;return{id,ad:a,ham:String(ad).toLocaleLowerCase('tr').split(' ')[0],re:new RegExp(`^${s}(?:[’'](?=\\p{L}))?(?:(l[ae]r)?(?:(n?[iu]n)|(y?l[ae])|([dt][ae]n?)|(y[ae]|[ae])|((?:y|n)?[iu]))?)$`,'u')}});
/* ham: the word as typed. A letter with a Turkish mark must really be that letter of the name: \u00e7an is not Can */
export const adBul=(w,A,ham)=>{for(const a of A){const m=a.re.exec(w);if(m&&ham&&[...a.ham].some((c,i)=>/[^\x00-\x7f]/.test(ham[i]||'')&&ham[i]!=c&&!(ham[i]=='\u011f'&&(c=='g'||i==a.ham.length-1))))continue;if(m)return{id:a.id,hal:m[2]?'in':m[3]?'le':m[4]?'den':m[5]?'e':m[6]?'i':''}}return null};
/* ---- verbs ---- */
const Y='[iu]',EKLER=[
 ['ken',`(?:[ae]r|${Y}r|r|${Y}yor)ken`],['meden','m[ae]d[ae]n'],['dikten',`[dt]${Y}kt[ae]n`],['ince',`y?${Y}nc[ae]`],['arak',`y?[ae]r[ae]k`],['ip',`y?${Y}p`],['maya','m[ae]y[ae]'],['makta','m[ae]kt[ae]'],['mayi',`m[ae]y${Y}`],['mak','m[ae]k'],
 ['ben',`(?:[dt]${Y}|m${Y}st${Y}|${Y}yord${Y})(?:m|k)`],['bitti',`(?:(?:y?${Y}yor|m${Y}s|[ae]r|${Y}r|r)(?:[dt]${Y})?|[dt]${Y})(?:l[ae]r)?`]];
const EKRE=EKLER.map(([t,e])=>[t,new RegExp(`^((?:y?[ae])?m(?:[ae]|(?=${Y}yor)))?${e}$`,'u')]);
const kokler=k=>{const L=[k];if(/[ae]$/.test(k))L.push(k.slice(0,-1));if(/t$/.test(k)&&/^(git|et|ayirt et|tat|gut)$/.test(k))L.push(k.slice(0,-1)+'d');return L};
/* words that look like verbs and are not */
const DEGIL=new Set('kedi kendi simdi hadi haydi yedi alti adi tadi cadi ordek ekmek yemek cakmak kaymak parmak yanak yatak kapi kitap dolap corap kulube top ip dip tip sap kap bir var yok yeni kisa sonra once arkasindan altinda ustunde diye gibi kadar artik cok degil ilk defa birlikte beraber erkek yurek bocek cicek yuksek gercek tek bebek kopek inek yelek kelebek biberon neden mutlaka iken derken karsi disari iceri yukari ayirt doktor baska ayni butun'.split(' '));
let KOK=null;
const cek=w=>{/* longest known stem wins */if(DEGIL.has(w)&&w!='yedi')return null;for(let n=w.length;n>0;n--){const b=w.slice(0,n),K=KOK.get(b);if(!K)continue;const son=w.slice(n);for(const k of K){for(const[t,re]of EKRE){const m=re.exec(son);if(m){if(k.length!=n&&!/yor/.test(son)&&/[ae]$/.test(k))continue;return{kok:k,tur:t,yok:!!m[1]&&t!='maya'&&t!='mayi'&&t!='mak'&&t!='makta'||t=='meden',cok:/l[ae]r$/.test(son)}}}}}
 /* an unknown verb: only clear narrative endings count */
 let m;if((m=/^(\p{L}{2,}?)(m[ae])?(?:[dt][iu](l[ae]r)?|m[iu]st[iu]|[iu]yord[iu])$/u.exec(w))&&!/^(kedi|kendi|simdi|kagidi|yogurdu|armudu|kanadi|kilidi)/.test(w)&&!/[^bcdfghjklmnpqrstvwxyz]t[iu]$|[rlnmzy]t[iu]$|[aeiou]y[dt][iu]$/.test(w))return{kok:null,tur:'bitti',yok:!!m[2],cok:!!m[3]};
 if(/^\p{L}{2,}?([dt][iu]m|[iu]yor[iu]?(?:d[iu])?m)$/u.test(w)&&!/^(yardim|ritim|adim|katim|tatim|sevdim|bitim)$/.test(w))return{kok:null,tur:'ben',yok:false};
 if(/^\p{L}{3,}(y?[iu]nc[ae]|r?ken|y?[ae]r[ae]k|[^aeiioouu][iu]p)$/u.test(w))return{kok:null,tur:/nc[ae]$/.test(w)?'ince':/ken$/.test(w)?'ken':/k$/.test(w)?'arak':'ip',yok:false};return null};
const v=(re)=>new RegExp('^(?:'+re+')','u');
const RENK=v('renk|boya|sari|mavi|kirmizi|yesil|turuncu|mor|pembe|beyaz|siyah|sulubo'),PARCA=v('parca|yapboz|puzzle'),KULE=v('kule|blok'),TOP=v('top(?:u|a|la|un|unu|larini|lar)?$|balon'),CALGI=v('davul|zil(?:i|le)?$|tef|ritim|marakas|ksilofon|calgi|flut|piyano|gitar|muzik alet'),EL=v('el(?:i|ini|lerini|leri|inden|iyle|ini)?$'),YERINE=v('yer(?:ine|lerine)$|raf|dolab|dolap|sepet|kutu');
/* what each verb means depends on the words before it. h(re) looks among them. null: nothing to show, '?': ask */
const DIL={
 yika:h=>h(v('el|yuz|sabun'))?'yika':'?',sil:h=>h(v('burn|goz|agz|yazi'))?'?':'sil',kos:()=>'kos',kac:h=>h(v('top$|balon$|kedi$|kopek$|kus$'))?null:'kos',dus:h=>h.son(v('kalem$|top$|bardak$|kasik$|blok$|tabak$|elma$|kitap$|yaprak$'))?null:'dus',agla:()=>'agla',
 al:h=>h(v('nefes$|soz$|izin$|soluk$|ceza'))?'?':'al',sec:()=>'al',otur:(h,s)=>h.not(PARCA)&&(h(PARCA)||h(v('sefer|kez'))||s.onceki=='uymaz'||s.cevirdi)&&!h(v('sandalye|yer|hali|minder|masa|kose'))?'tak':'otur',comel:()=>'egil',egil:()=>'egil',kalk:()=>'kalk',
 cevir:(h,s)=>{if(h(v('sayfa')))return'sayfa';if(h.not(PARCA)){s.cevirdi=1;return s.onceki=='uymaz'?null:'?'}return'?'},
 at:h=>h(v('takla|adim|kahkaha|goz$|kol|imza|ciglik|omz|omu|bak$'))?'?':'at',firlat:()=>'at',sok:h=>h(TOP)||h(v('basket|pota'))?'at':'?',ucur:h=>h(v('ucurtma|balon'))?'?':'at',
 tut:h=>h(v('elinden$|elini$|elinin$'))?'el_tut':h(v('ritim'))?'cal':h(v('nefes|not$|soz'))?'?':'tut',tutus:h=>h(EL)||h(v('ele$'))?'el_tut':'?',yakala:()=>'tut',
 dagit:h=>h(v('ortali|oyuncak|oda'))&&!h(v('herkes|arkadas'))?'?':'dagit',say:h=>h(v('sabir'))?'?':'say',ciz:()=>'ciz',goster:()=>'goster',
 sur:h=>h(v('araba|kamyon|tren|otobus|ucag|traktor|oyuncak'))?'sur':'?',ver:(h,s)=>s.yok?'vermez':h(v('cevap|karsilik|selam|haber|bilgi'))?'soyle':h(v('onem|deger|zarar'))?null:h(v('soz$|mola|karar|ara$|sirasi'))?'?':'ver',uzat:h=>h(v('elini$|kolunu|ayagini|dilini|bacagini'))?'?':'ver',
 gir:h=>h(v('siraya|kuyruga'))?'siraya':h.tur=='ince'?null:h(v('sinif|iceri|oda|kapidan'))?'yuru':'?',gec:h=>h(v('siraya|siranin|kuyruga'))?'siraya':h.tur=='ken'?null:'?',git:h=>h(v('siranin|siraya|kuyru'))?'siraya':h.son(GELEN)?null:'yuru',gel:h=>h(v('dokuza|kadar$|sonuna'))||h.son(GELEN)?null:'yuru',yaklas:()=>'yuru',yanas:()=>'yuru',yuru:h=>h(v('cizgi|denge|kalas|ip$|ipin'))?'denge':'yuru',ilerle:h=>h(v('cizgi|denge'))?'denge':'yuru',cik:h=>h(v('disari|bahce|siniftan|kapidan|odadan'))?'yuru':'?',
 bekle:()=>'bekle',soyle:h=>h(v('sarki|turku|ninni|tekerleme'))?'sarki':'soyle',cirp:h=>h(EL)?'alkisla':'?',alkisla:()=>'alkisla',kes:h=>h(v('ses|konus'))?'?':'kes',yapistir:()=>'yapistir',kay:h=>h(v('ayagi$|gozu$'))?'?':'kay',
 saril:()=>'sarilmak',kucakla:()=>'sarilmak',dok:h=>h(v('saksi|cice|fidan|bitki'))&&!h(v('toprak$'))?'sula':'dok',bosalt:()=>'dok',aktar:()=>'dok',sula:()=>'sula',giy:()=>'giy',giyin:()=>'giy',yuvarla:()=>'yuvarla',ac:(h,s)=>s.yok?null:h(v('konu|televizyon|isigi|muslug'))?'?':'ac',
 salla:h=>h(v('bas|kafa'))?h(v('yana|hayir|olumsuz'))?'hayir':'evet':h(EL)&&!h(v('dal|sopa|bez|bayrak|kutu|havada'))?'el_salla':h(v('marakas|tef$|zil$|zili|sise'))?'cal':h.tur=='arak'||h.tur=='ken'?null:'?',
 dusun:()=>'dusun',kaldir:h=>h(v('parmak|parmag|soz'))||h(EL)&&!h(v('elindeki'))?'el_kaldir':h(YERINE)?'koy':'?',uyu:()=>'uyu',uzan:h=>h.tur=='ip'?null:'?',ort:()=>'ort',
 iste:(h,s)=>h.mak?h.mak=='paylas'&&s.yok||h.mak=='ver'&&s.yok?'vermez':null:h(v('anne|baba|ev(?:i|e)'))?'?':s.yok?null:'iste',cal:h=>h.tur=='ince'&&!h(CALGI)||h.son(v('zil$|muzik$|kapi$|telefon$'))?null:h(v('kapi'))?'?':'cal',
 tasi:()=>'tasi',gotur:(h,s)=>h(v('parmag|agz'))?'?':h(v('elinden'))||h.kime||s.onceki=='el_tut'?'yuru':'tasi',getir:()=>'getir',topla:h=>h(v('sac'))?'?':'topla',koy:h=>h(v('yanag|basini|elini$|ellerini$|kural|adini'))?null:h(v('tabak|pecete|bardak|kasik|catal'))&&h.sayi>1?'dagit':'koy',yerlestir:()=>'koy',birak:(h,s)=>h.ma||s.yok?null:'birak',
 tak:(h,s)=>h(PARCA)||h.not(PARCA)?s.yok?'uymaz':'tak':'?',uy:(h,s)=>s.yok?'uymaz':h.not(PARCA)?'tak':null,otura:()=>null,don:h=>h.son(v('bas$|basi$'))?null:h(v('yerine|geri|sinifa|oyuna|masaya'))?'yuru':'don',
 sek:()=>'sek',zipla:h=>h(v('ayak$|ayag'))?'sek':'zipla',hopla:h=>'zipla',atla:(h,s)=>h(v('ip$|iple$'))?'ip_atla':h(v('ayak$'))?'sek':s.onceki=='say'?null:'zipla',diz:()=>'diz',sirala:()=>'diz',karistir:h=>h(RENK)?'karistir':'?',oku:()=>'oku',
 dinle:()=>'dinle',izle:()=>'bak',bak:h=>h(v('tadina|falina'))?'?':'bak',seyret:()=>'bak',incele:()=>'incele',fisilda:()=>'fisilda',fisildas:()=>'fisilda',konus:(h,s)=>s.yok?null:h(v('telefon|ayicig|bebeg|oyuncag|bebek|oyuncak|kukla|pelus'))?'konus_oyuncak':h.tur!='bitti'?null:'soyle',
 saklan:()=>'saklan',gizlen:()=>'saklan',emekle:()=>'emekle',cat:h=>h(v('kas'))?'kas_cat':'?',bagla:h=>h(v('kol'))?'kol_bagla':h(EL)?null:'?',kapat:h=>h(v('kula'))?'kulak_kapat':h(v('agz'))?null:h(v('yuz|goz'))?'yuz_kapat':'?',
 cek:h=>h(v('fermuar|mont|corab'))?'giy':h(v('fotograf|resmini|dikkat|burn'))?'?':'cek',it:()=>'it',itele:()=>'it',vur:h=>h(v('ayagini|ayaklarini'))&&h(v('yere'))?'ayak_vur':h(TOP)?'tekmele':h(CALGI)||h(v('ritim|birbirine|cubug'))?'cal':h.tur!='bitti'?null:'?',tekmele:()=>'tekmele',
 paylas:(h,s)=>s.yok?'vermez':'paylas',gul:()=>'gul',gulumse:()=>'gul',kikirda:()=>'gul',cagir:()=>'cagir',bagir:()=>'cagir',seslen:()=>'cagir',sor:()=>'soyle',anlat:()=>'soyle',cevapla:()=>'soyle',acikla:()=>'soyle',isimlendir:()=>'soyle',
 boya:()=>'boya',yap:(h,s)=>h.gibi?null:h(v('kule'))?'kule_yap':h(v('hamur'))?'yuvarla':h(v('resim|resmi'))?'ciz':h(v('boya'))||h(RENK)?'boya':h(v('yapboz|puzzle'))?'tak':h(v('cak$|beslik'))?'cak':h(v('kahvalti|yemek'))?'ye':h(v('oruntu|saka|kavga|yaramazlik|taklit'))?null:/^(yikilir|kule_yap)$/.test(s.onceki)&&h.bos?'kule_yap':'?',kur:(h,s)=>h(v('kule|kat$'))?'kule_yap':s.onceki=='yikilir'&&h.bos?'kule_yap':'?',
 yikil:h=>h.not(KULE)?'yikilir':'?',devril:h=>h.not(KULE)?'yikilir':'?',yik:h=>h(v('kule'))?'yikilir':'?',devir:h=>h(v('kule'))?'yikilir':'?',ye:()=>'ye',ic:()=>'ic',bitir:(h,s)=>s.yok?null:h(v('yeme|corba|elma|sut'))?'ye':h(PARCA)?'tak':h(v('kitap|kitab'))?'oku':'?',siyir:h=>h(v('tabag'))?'ye':'?',
 cak:()=>'cak',ogret:()=>'?',
 et:(h,s)=>{const o=h.once;return s.yok?null:o=='dans'?'dans':o=='yardim'?'yardim':/^(tesekkur|rica|tekrar)$/.test(o)?o=='tekrar'?'?':'soyle':/^(devam|ayirt|fark|merak|kavga|tercih)$/.test(o)?null:'?'},
 ol:(h,s)=>s.onceki=='uymaz'||h.not(PARCA)&&h.bos?'tak':h.not(KULE)&&h.bos&&/koy|kule/.test(s.onceki)?'ayakta_kalir':null,kal:h=>h(v('ayakta'))&&h.not(KULE)&&!h.kisi?'ayakta_kalir':null,
 dur:h=>null,basla:()=>null,calis:()=>null,ugras:()=>null,gor:()=>null,duy:()=>null,bil:()=>null,ogren:()=>null,hisset:()=>null,hatirla:()=>null,soylen:()=>'?',yag:()=>null,bit:h=>h(v('boya|yesil|mavi|kirmizi|sari'))?'bitti':null,dokul:()=>null,sus:()=>null,katil:()=>null,dolu:()=>null,dol:()=>null,cozul:()=>null,birles:()=>'?',in:h=>'?',dene:h=>null,iyiles:()=>null,bat:()=>null,kaybol:()=>null,uyan:()=>'kalk',buyu:()=>null,
 /* somebody makes it happen: another picture, so it is asked */
 ...Object.fromEntries('dusur icir kacir gecir yatir doyur yedir giydir guldur aglat oturt kostur uyut bindir indir cikar gezdir durdur dondur yurut konustur buyut dolastir sikistir kaydir tuttur soylet yaptir ettir baktir saydir attir kestir boyat ziplat dinlet okut korkut sasirt kizdir bulastir degistir eslestir birlestir calistir yikat sildir duzelt islat kurut katla doldur kir'.split(' ').map(k=>[k,()=>'?'])),
 /* words that judge rather than describe */
 sinirlen:'y',uzul:'y',sevin:'y',kiz:'y',kork:'y',sikil:'y',heyecanlan:'y',utan:'y',kus:'y',zorlan:'y',basar:'y',sasir:'y',ozle:'y',yorul:'y',begen:'y',sev:h=>h(v('elini|sac|kedi|kope'))?'?':'y',kiskan:'y',inat:'y',gorun:'y'};
const GELEN=v('sira$|sirasi$|uyku|anne|baba|zaman|vakit|servis|kar$|yagmur$|top$');
KOK=new Map();for(const k in DIL)for(const b of kokler(k)){if(!KOK.has(b))KOK.set(b,[]);KOK.get(b).push(k)}KOK.set('de',['de']);KOK.set('di',['de']);DIL.de=()=>'soyle';
const YORUM=/^(yaramaz|tatli|zeki|akilli|mutlu|uzgun|neseli|kalpli|yardimsever|uslu|sinirli|mutsuz|sevimli|inatci|cesur|utangac|tembel|caliskan|basarili|kiskanc|bencil|hircin|uyumlu|yorgun|heyecanli|istekli|hevesli|saskin|kizgin|kirgin|ilgili|dikkatli|uykulu|sabirsiz|huzursuz)/u;
/* ---- reading ---- */
export const cozumle=(not,adlar)=>{const A=adKur(adlar),T=[];for(const m of String(not).matchAll(/[“"][^”"]+[”"]|[\p{L}\p{N}]+(?:[’'][\p{L}]+)?|[.,;!?:]/gu)){const s=m[0];if(/^[.,;!?:]$/.test(s)){if(T.length)T.at(-1).nk=s;continue}T.push({w:ku(s),ham:s.toLocaleLowerCase('tr'),i:m.index,j:m.index+s.length,...(/^[“"]/.test(s)?{alinti:s.slice(1,-1)}:{})})}
 const N=T.length;T.forEach((t,i)=>{t.no=i;if(t.alinti)return;const a=adBul(t.w,A,t.ham);if(a)t.ad=a;t.say=SAYI[t.w]||(/^\d+$/.test(t.w)?+t.w:0)||(/^(birer|ikiser|ucer|beser|onar)$/.test(t.w)?1:0)});
 /* mutluydu, sakindi: a state, not something done */const HAL=/^(sakin|sessiz|guzel|hasta|hazir|yalniz|iyi|kotu|buyuk|kucuk)(y?[dt][iu]|ti)/;T.forEach((t,i)=>{if(!t.ad&&!t.alinti&&!YORUM.test(t.w)&&!HAL.test(t.w))t.f=cek(t.w.replace(/[’'].*/,''))});
 T.forEach((t,i)=>{const s=T[i+1],o=T[i-1];if(t.w=='yedi'&&s&&!s.ad&&!s.f&&!t.nk&&!/^(sonra|ve|ama|bir|suyunu)$/.test(s.w)&&!/[iu]$/.test(o?.w||''))t.f=null;/* the same letters as a name, but the thing itself */
  if(t.ad){const f=s?.f?.kok,once=T.slice(Math.max(0,i-6),i).some(q=>q.ad&&q.ad.hal=='');if(t.ad.hal==''&&/^(yag|ac|dog|bat)$/.test(f||'')&&/yagmur|gunes|deniz|bulut|kar/.test(t.w)&&(f=='yag'||!s.nk&&f!='ac'))t.ad=null;else if(/^(e|i|den)$/.test(t.ad.hal)&&/^(toprak|toprag|deniz|gunes|bulut|yagmur)/.test(t.w)&&/^(gom|esele|kaz|ek|dok|dik|karistir|tekne)/.test(s?.w||''))t.ad=null;else if(t.ad.hal==''&&once&&/^(ciz|boya|yap)$/.test(f||'')&&!/^(sonra|ve)$/.test(o?.w||''))t.ad=null}});
 /* a verb that only describes a noun (düşen, verdiği) hides nobody: names with their own case stay out of the subject below */
 const adim=[],yorum=[],yorumEkle=k=>{T[k].yr=1;let i=k;while(i>0&&/^(cok|bugun|biraz|gercekten|surekli|hep|iyi)$/.test(T[i-1].w))T[--i].yr=1;yorum.push({w:T[k].w,y:cum(i,k).replace(/^bug\u00fcn /i,''),k})};let kim=[],sonKime=null,bas=0;const S={onceki:'',cevirdi:0},NOT=re=>T.some(t=>re.test(t.w));
 const cum=(a,b)=>String(not).slice(T[a].i,T[b].j);
 /* speech: the words before "dedi", back to the last thing that was told */
 const soz=(k,a)=>{let q=k-1;if(q<a)return null;for(let i=k-1;i>=a;i--)if(T[i].alinti)return[i,i,T[i].alinti];let p=k-1;while(p>=a){const t=T[p];if(t.f&&t.f.kok!='de'&&/^(bitti|ip|arak|ince)$/.test(t.f.tur)&&/(?:[dt][iu](?:l[ae]r)?|[iu]p|[ae]r[ae]k|nc[ae])$/.test(t.w)&&!/yor/.test(t.w)&&!(t.f.kok&&!/r$/.test(t.f.kok)&&/rd[iu]/.test(t.w))){if(p==k-1){p--;break}break}p--}let b=p+1;while(b<k&&(T[b].ad||/^(sonra|ve|o|de|da|bana|bize|herkese|ona|birden|once)$/.test(T[b].w))&&!(T[b].ad&&b>a&&T[b-1]&&!T[b-1].ad&&b!=p+1&&!T[b-1].f&&!/^(sonra|ve|once|arkadasina)$/.test(T[b-1].w)))b++;for(let i=k-1;i>=a&&i>=b-6;i--){const f=T[i].f;if(f?.tur=='bitti'&&f.kok!='de'&&i<b-1&&/[dt][iu]$/.test(T[i].w))break;if(i<b&&/^(ben|sen|biz|siz|hadi|haydi|ogretmenim|neden|niye|lutfen)$/.test(T[i].w))b=i}return b<k?[b,k-1,cum(b,k-1)]:null};
 const gor=new Set();for(let k=0;k<N;k++)if(T[k].f?.kok=='de'||T[k].w=='diye'){const q=soz(k,0);if(q&&!/^(hic ?)?(bir ?)?sey(ler)?$/.test(ku(q[2]))&&T[k].f?.tur!='meden'){T[k].soz=q[2];T[k].sozA=q[0];for(let i=q[0];i<=q[1];i++){gor.add(i);T[i].f=null;T[i].ic=1;T[i].ad=null}}if(T[k].w=='diye'){const f=T[k+1]?.f;if(f&&T[k].soz){T[k+1].soz=T[k].soz;T[k+1].sozA=T[k].sozA}}}
 for(let k=0;k<N;k++){const t=T[k],f=t.f;if(YORUM.test(t.w)&&!t.ic)yorumEkle(k);if(!f)continue;const s=T[k+1];
  /* helpers: "-maya başladı" is the verb before it, "-ıp durdu" too */
  if(/^(maya|makta|mak|mayi)$/.test(f.tur)){if(s?.f&&/^(basla|devam)$/.test(s.f.kok||s.w)&&f.tur=='maya'){f.tur='bitti';f.yok=false;s.f=null}else if(s?.f&&/^(calis|ugras)$/.test(s.f.kok)&&/^(giy|kes|ciz|boya|diz|topla|yapistir)$/.test(f.kok)){f.tur='bitti';s.f=null}else if(s?.f?.kok=='birak'){s.f=null;continue}else{if(s?.f)s.mak=f.kok;continue}}
  if(s?.w=='gibi'&&T[k+2]?.f?.kok=='yap'){T[k+2].f=null;f.yok=false;f.tur='bitti'}
  const a0=bas,L=T.slice(bas,k).filter(q=>!q.ic),O=T.slice(bas,k+1);let son=k;bas=k+1;
  if(f.tur=='ben')continue;
  /* who */
  const yal=L.filter(q=>q.ad&&q.ad.hal==''),bag=L.filter((q,i)=>q.ad&&q.ad.hal=='le'||q.ad&&/^(ile|ve)$/.test(L[i+1]?.w||'')),ile=L.some(q=>/^(ile|ve|birlikte|beraber)$/.test(q.w)),herkes=L.some(q=>/^(herkes|hepsi|cocuklar|arkadaslari|bazilari)$/.test(q.w));let ozne=yal.map(q=>q.ad.id);
  if(ozne.length>1&&!f.cok&&!ile)ozne=ozne.slice(0,1);if(ozne.length&&f.cok||/^(tutus|fisildas)$/.test(f.kok||''))ozne.push(...bag.filter(q=>f.cok).map(q=>q.ad.id));ozne=[...new Set(ozne)];
  if(f.cok&&ozne.length==1&&kim.length==1&&L[0]?.ad?.hal=='')0;const benim=t.sozA!=null?T.slice(0,t.sozA).filter((q,i,a)=>q.ad&&q.ad.hal==''&&!a.slice(i).some(z=>z.f)).at(-1):null;if(!ozne.length&&benim)ozne=[benim.ad.id];
  if(!ozne.length&&f.cok&&sonKime&&sonKime!='ogretmen'&&kim.length==1&&L.some(q=>/^(birlikte|beraber)$/.test(q.w)))ozne=[...kim,sonKime];const eskiKim=kim;if(ozne.length)kim=ozne;
  /* to whom */
  let kime=null;for(const q of L){if(q.ad&&/^(e|i|den|in)$/.test(q.ad.hal)&&!kim.includes(q.ad.id)&&(q.ad.hal!='in'||L.some(z=>/^(yanina|elini|elinden|elindeki|pesinden|arkasindan|yanindan|ustune)$/.test(z.w))))kime=q.ad.id;if(q.ad?.hal=='le'&&!kim.includes(q.ad.id))kime=q.ad.id;if(/^(bana|beni|benden|yanima|kulagima|bize|yanimiza|ogretmenine|ogretmene|elimi|elimden)$/.test(q.w))kime='ogretmen';if(/^(ona|onu|ondan|onun)$/.test(q.w)&&!(f.kok=='say'||T[q.no+1]?.w=='kadar'))kime=sonKime&&!kim.includes(sonKime)?sonKime:eskiKim.find(x=>!kim.includes(x))||null}
  /* what */
  const W=L.filter(q=>!q.ad),h=re=>W.some(q=>re.test(q.w));h.not=NOT;h.son=re=>{const z=W.filter(q=>!q.say&&!/^(da|de|cok|hemen|sonra)$/.test(q.w)).at(-1);return!!z&&re.test(z.w)};h.tur=f.tur;h.mak=t.mak;h.ma=W.some(q=>/m[ae]y[ii]$/.test(q.w));h.once=T[k-1]?.w;h.bos=!W.filter(q=>!/^(bu|sefer|kez|sonra|bir|daha|ve)$/.test(q.w)).length;h.kisi=yal.length>0;h.kime=!!kime;h.sayi=Math.max(0,...W.map(q=>q.say||0));h.gibi=0;
  let yap;S.yok=f.yok;if(!f.kok)yap=f.yok?null:'?';else{const d=DIL[f.kok];yap=d=='y'?'y':d(h,S)}
  if(yap=='y'){if(!f.yok&&!t.ic)yorumEkle(k);continue}
  if(f.yok&&yap!='vermez'&&yap!='uymaz')yap=null;
  if(yap=='?'&&/^(ken|ince|meden|dikten|arak)$/.test(f.tur))yap=f.tur=='ince'&&!f.kok?null:f.tur=='ince'||f.tur=='arak'?null:null;
  if(herkes&&(!yal.length||L.findLastIndex(q=>/^(herkes|hepsi|cocuklar|arkadaslari|bazilari)$/.test(q.w))>L.findLastIndex(q=>q.ad&&q.ad.hal=='')))yap=null;if(yap=='soyle'&&f.kok=='de'&&f.tur=='arak'&&/^(hayir|yok)$/.test(ku(t.soz)))yap='hayir';
  if(yap=='soyle'&&!t.soz&&f.kok=='de')yap=null;
  if(!yap)continue;
  /* help goes to the one just spoken of */
  if(!kime&&kim.length==1&&eskiKim.length==1&&eskiKim[0]!=kim[0]&&(/^(yardim|ver)$/.test(yap)||yap=='getir'&&/^(agla|dus)$/.test(S.onceki)))kime=eskiKim[0];if(yap=='goster'&&!kime&&/ogretmenim/.test(ku(adim.at(-1)?.soz)))kime='ogretmen';
  let n=0;for(const[i,q]of L.entries()){const z=L[i+1]?.w||'';if(q.say&&!(q.w=='bir'&&!/^(kez|kere|defa)$/.test(z)))n=q.say}if(f.kok=='say'){const q=L.find((q,i)=>/^(ona|yediye|dokuza|bese|sekize|altiya|dorde|uce)$/.test(q.w)&&L[i+1]?.w=='kadar');if(q)n={ona:10,yediye:7,dokuza:9,bese:5,sekize:8,altiya:6,dorde:4,uce:3}[q.w]}for(let i=k+1;i<Math.min(N,k+3);i++)if(!T[i-1].nk&&T[i].say&&/^(kere|kez|defa)$/.test(T[i+1]?.w||''))n=T[i].say;
  const ilk=O.filter(q=>!q.ic).slice(-4).find(q=>!q.ad||q.ad.hal)||t,sa=t.sozA!=null?Math.min(t.sozA,ilk.no):ilk.no;
  if(kime)sonKime=kime;adim.push({kim:yap=='yikilir'?[]:[...kim],yap,...(kime&&/^(ver|at|al|iste|el_tut|sarilmak|yardim|cak|goster|fisilda|cagir|kos|yuru|it|cek|bak|soyle|getir|paylas|el_salla|vermez|yuvarla|gul)$/.test(yap)?{kime}:{}),...(n?{n}:{}),...(t.soz&&/^(soyle|cagir|fisilda)$/.test(yap)?{soz:t.soz}:{}),alinti:cum(Math.max(sa,k-5),k),kok:f.kok||t.w,a:a0,k});S.onceki=yap;if(yap!='?')S.cevirdi=0}
 return{adim,yorum,T}};
