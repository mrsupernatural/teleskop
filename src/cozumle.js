/* reads a teacher's note without any AI: verbs become movements, endings tell who, to whom and in what order.
   When a sentence is not clear the step comes back with yap '?', so the page asks instead of guessing */
const ku=s=>String(s||'').toLocaleLowerCase('tr');
const SAYI={bir:1,iki:2,üç:3,dört:4,beş:5,altı:6,yedi:7,sekiz:8,dokuz:9,on:10};
const YUMUSAK={k:'ğ',p:'b',ç:'c',t:'d'};
/* a name with its ending: yalın, e (to), i (object), in (of), le (with), de */
const adKur=L=>L.map(({id,ad})=>{const a=ku(ad).split(' ')[0],s=YUMUSAK[a.at(-1)]?`(?:${a}|${a.slice(0,-1)}${YUMUSAK[a.at(-1)]})`:a;return{id,ad:a,re:new RegExp(`^${s}(?:[’'](?=\\p{L}))?(?:(l[ae]r)?(?:(n?[ıiuü]n)|(y?l[ae])|([dt][ae]n?)|(y[ae]|[ae])|((?:y|n)?[ıiuü]))?)$`,'u')}});
const adBul=(w,A)=>{for(const a of A){const m=a.re.exec(w);if(m)return{id:a.id,hal:m[2]?'in':m[3]?'le':m[4]?'den':m[5]?'e':m[6]?'i':''}}return null};
/* ---- verbs ---- */
const Y='[ıiuü]',EKLER=[
 ['ken',`(?:[ae]r|${Y}r|r|${Y}yor)ken`],['meden','m[ae]d[ae]n'],['dikten',`[dt]${Y}kt[ae]n`],['ince',`y?${Y}nc[ae]`],['arak',`y?[ae]r[ae]k`],['ip',`y?${Y}p`],['maya','m[ae]y[ae]'],['makta','m[ae]kt[ae]'],['mayi',`m[ae]y${Y}`],['mak','m[ae]k'],
 ['ben',`(?:[dt]${Y}|m${Y}şt${Y}|${Y}yord${Y})(?:m|k)`],['bitti',`(?:(?:y?${Y}yor|m${Y}ş|[ae]r|${Y}r|r)(?:[dt]${Y})?|[dt]${Y})(?:l[ae]r)?`]];
const EKRE=EKLER.map(([t,e])=>[t,new RegExp(`^((?:y?[ae])?m(?:[ae]|(?=${Y}yor)))?${e}$`,'u')]);
const kokler=k=>{const L=[k];if(/[ae]$/.test(k))L.push(k.slice(0,-1));if(/t$/.test(k)&&/^(git|et|ayırt et|tat|güt)$/.test(k))L.push(k.slice(0,-1)+'d');return L};
/* words that look like verbs and are not */
const DEGIL=new Set('kedi kendi şimdi hadi haydi yedi altı adı tadı cadı ördek ekmek yemek çakmak kaymak parmak yanak yatak kapı kitap dolap çorap kulübe top ip dip tip sap kap bir var yok yeni kısa sonra önce arkasından altında üstünde diye gibi kadar artık çok değil ilk defa birlikte beraber erkek yürek böcek çiçek yüksek gerçek tek bebek köpek inek yelek kelebek biberon neden mutlaka iken derken karşı dışarı içeri yukarı ayırt doktor başka aynı bütün'.split(' '));
let KOK=null;
const cek=w=>{/* longest known stem wins */if(DEGIL.has(w)&&w!='yedi')return null;for(let n=w.length;n>0;n--){const b=w.slice(0,n),K=KOK.get(b);if(!K)continue;const son=w.slice(n);for(const k of K){for(const[t,re]of EKRE){const m=re.exec(son);if(m){if(k.length!=n&&!/yor/.test(son)&&/[ae]$/.test(k))continue;return{kok:k,tur:t,yok:!!m[1]&&t!='maya'&&t!='mayi'&&t!='mak'&&t!='makta'||t=='meden',cok:/l[ae]r$/.test(son)}}}}}
 /* an unknown verb: only clear narrative endings count */
 let m;if((m=/^(\p{L}{2,}?)(m[ae])?(?:[dt][ıiuü](l[ae]r)?|m[ıiuü]şt[ıiuü]|[ıiuü]yord[ıiuü])$/u.exec(w))&&!/^(kedi|kendi|şimdi)/.test(w))return{kok:null,tur:'bitti',yok:!!m[2],cok:!!m[3]};
 if(/^\p{L}{2,}?([dt][ıiuü]m|[ıiuü]yor[ıiuü]?(?:d[ıiuü])?m)$/u.test(w)&&!/^(yardım|ritim|adım|katım|tatım|sevdim|bitim)$/.test(w))return{kok:null,tur:'ben',yok:false};
 if(/^\p{L}{3,}(y?[ıiuü]nc[ae]|r?ken|y?[ae]r[ae]k|[^aeıioöuü][ıiuü]p)$/u.test(w))return{kok:null,tur:/nc[ae]$/.test(w)?'ince':/ken$/.test(w)?'ken':/k$/.test(w)?'arak':'ip',yok:false};return null};
const v=(re)=>new RegExp('^(?:'+re+')','u');
const RENK=v('renk|boya|sarı|mavi|kırmızı|yeşil|turuncu|mor|pembe|beyaz|siyah|sulubo'),PARCA=v('parça|yapboz|puzzle'),KULE=v('kule|blok'),TOP=v('top(?:u|a|la|un|unu|larını|lar)?$|balon'),CALGI=v('davul|zil(?:i|le)?$|tef|ritim|marakas|ksilofon|çalgı|flüt|piyano|gitar|müzik alet'),EL=v('el(?:i|ini|lerini|leri|inden|iyle|ini)?$'),YERINE=v('yer(?:ine|lerine)$|raf|dolab|dolap|sepet|kutu');
/* what each verb means depends on the words before it. h(re) looks among them. null: nothing to show, '?': ask */
const DIL={
 yıka:h=>h(v('el|yüz|sabun'))?'yika':'?',sil:h=>h(v('burn|göz|ağz|yazı'))?'?':'sil',koş:()=>'kos',kaç:h=>h(v('top$|balon$|kedi$|köpek$|kuş$'))?null:'kos',düş:h=>h.son(v('kalem$|top$|bardak$|kaşık$|blok$|tabak$|elma$|kitap$|yaprak$'))?null:'dus',ağla:()=>'agla',
 al:h=>h(v('nefes$|söz$|izin$|soluk$|ceza'))?'?':'al',seç:()=>'al',otur:(h,s)=>h.not(PARCA)&&(h(PARCA)||h(v('sefer|kez'))||s.onceki=='uymaz'||s.cevirdi)&&!h(v('sandalye|yer|halı|minder|masa|köşe'))?'tak':'otur',çömel:()=>'egil',eğil:()=>'egil',kalk:()=>'kalk',
 çevir:(h,s)=>{if(h(v('sayfa')))return'sayfa';if(h.not(PARCA)){s.cevirdi=1;return s.onceki=='uymaz'?null:'?'}return'?'},
 at:h=>h(v('takla|adım|kahkaha|göz$|kol|imza|çığlık|omz|omu|bak$'))?'?':'at',fırlat:()=>'at',sok:h=>h(TOP)||h(v('basket|pota'))?'at':'?',uçur:h=>h(v('uçurtma|balon'))?'?':'at',
 tut:h=>h(v('elinden$|elini$|elinin$'))?'el_tut':h(v('ritim'))?'cal':h(v('nefes|not$|söz'))?'?':'tut',tutuş:h=>h(EL)||h(v('ele$'))?'el_tut':'?',yakala:()=>'tut',
 dağıt:h=>h(v('ortalı|oyuncak|oda'))&&!h(v('herkes|arkadaş'))?'?':'dagit',say:h=>h(v('sabır'))?'?':'say',çiz:()=>'ciz',göster:()=>'goster',
 sür:h=>h(v('araba|kamyon|tren|otobüs|uçağ|traktör|oyuncak'))?'sur':'?',ver:(h,s)=>s.yok?'vermez':h(v('cevap|karşılık|selam|haber|bilgi'))?'soyle':h(v('önem|değer|zarar'))?null:h(v('söz$|mola|karar|ara$'))?'?':'ver',uzat:h=>h(v('elini$|kolunu|ayağını|dilini|bacağını'))?'?':'ver',
 gir:h=>h(v('sıraya|kuyruğa'))?'siraya':h.tur=='ince'?null:h(v('sınıf|içeri|oda|kapıdan'))?'yuru':'?',geç:h=>h(v('sıraya|sıranın|kuyruğa'))?'siraya':h.tur=='ken'?null:'?',git:h=>h(v('sıranın|sıraya|kuyru'))?'siraya':h.son(GELEN)?null:'yuru',gel:h=>h(v('dokuza|kadar$|sonuna'))||h.son(GELEN)?null:'yuru',yaklaş:()=>'yuru',yanaş:()=>'yuru',yürü:h=>h(v('çizgi|denge|kalas|ip$|ipin'))?'denge':'yuru',ilerle:h=>h(v('çizgi|denge'))?'denge':'yuru',çık:h=>h(v('dışarı|bahçe|sınıftan|kapıdan|odadan'))?'yuru':'?',
 bekle:()=>'bekle',söyle:h=>h(v('şarkı|türkü|ninni|tekerleme'))?'sarki':'soyle',çırp:h=>h(EL)?'alkisla':'?',alkışla:()=>'alkisla',kes:h=>h(v('ses|konuş'))?'?':'kes',yapıştır:()=>'yapistir',kay:h=>h(v('ayağı$|gözü$'))?'?':'kay',
 sarıl:()=>'sarilmak',kucakla:()=>'sarilmak',dök:h=>h(v('saksı|çiçe|fidan|bitki'))&&!h(v('toprak$'))?'sula':'dok',boşalt:()=>'dok',aktar:()=>'dok',sula:()=>'sula',giy:()=>'giy',giyin:()=>'giy',yuvarla:()=>'yuvarla',aç:(h,s)=>s.yok?null:h(v('konu|televizyon|ışığı|musluğ'))?'?':'ac',
 salla:h=>h(v('baş|kafa'))?h(v('yana|hayır|olumsuz'))?'hayir':'evet':h(EL)&&!h(v('dal|sopa|bez|bayrak|kutu|havada'))?'el_salla':h(v('marakas|tef$|zil$|zili|şişe'))?'cal':h.tur=='arak'||h.tur=='ken'?null:'?',
 düşün:()=>'dusun',kaldır:h=>h(v('parmak|parmağ|söz'))||h(EL)&&!h(v('elindeki'))?'el_kaldir':h(YERINE)?'koy':'?',uyu:()=>'uyu',uzan:h=>h.tur=='ip'?null:'?',ört:()=>'ort',
 iste:(h,s)=>h.mak?h.mak=='paylaş'&&s.yok||h.mak=='ver'&&s.yok?'vermez':null:h(v('anne|baba|ev(?:i|e)'))?'?':s.yok?null:'iste',çal:h=>h.tur=='ince'&&!h(CALGI)||h.son(v('zil$|müzik$|kapı$|telefon$'))?null:h(v('kapı'))?'?':'cal',
 taşı:()=>'tasi',götür:h=>h(v('parmağ|ağz'))?'?':h(v('elinden'))||h.kime?'yuru':'tasi',getir:()=>'getir',topla:h=>h(v('saç'))?'?':'topla',koy:h=>h(v('yanağ|başını|elini$|ellerini$|kural|adını'))?null:h(v('tabak|peçete|bardak|kaşık|çatal'))&&h.sayi>1?'dagit':'koy',yerleştir:()=>'koy',bırak:(h,s)=>h.ma||s.yok?null:'birak',
 tak:(h,s)=>h(PARCA)||h.not(PARCA)?s.yok?'uymaz':'tak':'?',uy:(h,s)=>s.yok?'uymaz':h.not(PARCA)?'tak':null,otura:()=>null,dön:h=>h.son(v('baş$|başı$'))?null:h(v('yerine|geri|sınıfa|oyuna|masaya'))?'yuru':'don',
 sek:()=>'sek',zıpla:h=>h(v('ayak$|ayağ'))?'sek':'zipla',hopla:h=>'zipla',atla:(h,s)=>h(v('ip$|iple$'))?'ip_atla':h(v('ayak$'))?'sek':s.onceki=='say'?null:'zipla',diz:()=>'diz',sırala:()=>'diz',karıştır:h=>h(RENK)?'karistir':'?',oku:()=>'oku',
 dinle:()=>'dinle',izle:()=>'bak',bak:h=>h(v('tadına|falına'))?'?':'bak',seyret:()=>'bak',incele:()=>'incele',fısılda:()=>'fisilda',fısıldaş:()=>'fisilda',konuş:(h,s)=>s.yok?null:h(v('telefon|ayıcığ|bebeğ|oyuncağ|bebek|oyuncak|kukla|peluş'))?'konus_oyuncak':h.tur!='bitti'?null:'soyle',
 saklan:()=>'saklan',gizlen:()=>'saklan',emekle:()=>'emekle',çat:h=>h(v('kaş'))?'kas_cat':'?',bağla:h=>h(v('kol'))?'kol_bagla':h(EL)?null:'?',kapat:h=>h(v('kula'))?'kulak_kapat':h(v('ağz'))?null:h(v('yüz|göz'))?'yuz_kapat':'?',
 çek:h=>h(v('fermuar|mont|çorab'))?'giy':h(v('fotoğraf|resmini|dikkat|burn'))?'?':'cek',it:()=>'it',itele:()=>'it',vur:h=>h(v('ayağını|ayaklarını'))&&h(v('yere'))?'ayak_vur':h(TOP)?'tekmele':h(CALGI)||h(v('ritim|birbirine|çubuğ'))?'cal':h.tur!='bitti'?null:'?',tekmele:()=>'tekmele',
 paylaş:(h,s)=>s.yok?'vermez':'paylas',gül:()=>'gul',gülümse:()=>'gul',kıkırda:()=>'gul',çağır:()=>'cagir',bağır:()=>'cagir',seslen:()=>'cagir',sor:()=>'soyle',anlat:()=>'soyle',cevapla:()=>'soyle',açıkla:()=>'soyle',isimlendir:()=>'soyle',
 boya:()=>'boya',yap:(h,s)=>h.gibi?null:h(v('kule'))?'kule_yap':h(v('hamur'))?'yuvarla':h(v('resim|resmi'))?'ciz':h(v('boya'))||h(RENK)?'boya':h(v('yapboz|puzzle'))?'tak':h(v('çak$|beşlik'))?'cak':h(v('kahvaltı|yemek'))?'ye':h(v('örüntü|şaka|kavga|yaramazlık|taklit'))?null:'?',kur:h=>h(v('kule|kat$'))?'kule_yap':h(v('masa|sofra'))?'?':'?',
 yıkıl:h=>h.not(KULE)?'yikilir':'?',devril:h=>h.not(KULE)?'yikilir':'?',yık:h=>h(v('kule'))?'yikilir':'?',devir:h=>h(v('kule'))?'yikilir':'?',ye:()=>'ye',iç:()=>'ic',bitir:(h,s)=>s.yok?null:h(v('yeme|çorba|elma|süt'))?'ye':h(PARCA)?'tak':h(v('kitap|kitab'))?'oku':'?',sıyır:h=>h(v('tabağ'))?'ye':'?',
 çak:()=>'cak',öğret:()=>'?',
 et:(h,s)=>{const o=h.once;return s.yok?null:o=='dans'?'dans':o=='yardım'?'yardim':/^(teşekkür|rica|tekrar)$/.test(o)?o=='tekrar'?'?':'soyle':/^(devam|ayırt|fark|merak|kavga|tercih)$/.test(o)?null:'?'},
 ol:(h,s)=>s.onceki=='uymaz'||h.not(PARCA)&&h.bos?'tak':h.not(KULE)&&h.bos&&/koy|kule/.test(s.onceki)?'ayakta_kalir':null,kal:h=>h(v('ayakta'))&&h.not(KULE)&&!h.kisi?'ayakta_kalir':null,
 dur:h=>null,başla:()=>null,çalış:()=>null,uğraş:()=>null,gör:()=>null,duy:()=>null,bil:()=>null,öğren:()=>null,hisset:()=>null,hatırla:()=>null,söylen:()=>'?',yağ:()=>null,ötür:()=>null,bit:h=>h(v('boya|yeşil|mavi|kırmızı|sarı'))?'bitti':null,dökül:()=>null,sus:()=>null,katıl:()=>null,dolu:()=>null,dol:()=>null,çözül:()=>null,birleş:()=>'?',in:h=>'?',dene:h=>null,iyileş:()=>null,bat:()=>null,kaybol:()=>null,uyan:()=>'kalk',büyü:()=>null,
 /* somebody makes it happen: another picture, so it is asked */
 ...Object.fromEntries('düşür içir kaçır geçir yatır doyur yedir giydir güldür ağlat oturt koştur uyut bindir indir çıkar gezdir durdur döndür yürüt konuştur büyüt dolaştır sıkıştır kaydır tuttur söylet yaptır ettir baktır saydır attır kestir boyat zıplat dinlet okut korkut şaşırt kızdır bulaştır değiştir eşleştir birleştir çalıştır yıkat sildir düzelt ıslat kurut katla doldur kır'.split(' ').map(k=>[k,()=>'?'])),
 /* words that judge rather than describe */
 sinirlen:'y',üzül:'y',sevin:'y',kız:'y',kork:'y',sıkıl:'y',heyecanlan:'y',utan:'y',küs:'y',zorlan:'y',başar:'y',şaşır:'y',özle:'y',yorul:'y',beğen:'y',sev:h=>h(v('elini|saç|kedi|köpe'))?'?':'y',kıskan:'y',inat:'y',görün:'y'};
const GELEN=v('sıra$|sırası$|uyku|anne|baba|zaman|vakit|servis|kar$|yağmur$|top$');
KOK=new Map();for(const k in DIL)for(const b of kokler(k)){if(!KOK.has(b))KOK.set(b,[]);KOK.get(b).push(k)}KOK.set('de',['de']);KOK.set('di',['de']);DIL.de=()=>'soyle';
const YORUM=/^(yaramaz|tatlı|zeki|akıllı|mutlu|üzgün|neşeli|kalpli|yardımsever|uslu|sinirli|mutsuz|sevimli|inatçı|cesur|utangaç|tembel|çalışkan|başarılı|kıskanç|bencil|hırçın|uyumlu)/u;
/* ---- reading ---- */
export const cozumle=(not,adlar)=>{const A=adKur(adlar),T=[];for(const m of String(not).matchAll(/[“"][^”"]+[”"]|[\p{L}\p{N}]+(?:[’'][\p{L}]+)?|[.,;!?:]/gu)){const s=m[0];if(/^[.,;!?:]$/.test(s)){if(T.length)T.at(-1).nk=s;continue}T.push({w:ku(s),i:m.index,j:m.index+s.length,...(/^[“"]/.test(s)?{alinti:s.slice(1,-1)}:{})})}
 const N=T.length;T.forEach((t,i)=>{t.no=i;if(t.alinti)return;const a=adBul(t.w,A);if(a)t.ad=a;t.say=SAYI[t.w]||(/^\d+$/.test(t.w)?+t.w:0)||(/^(birer|ikişer|üçer|beşer|onar)$/.test(t.w)?1:0)});
 T.forEach((t,i)=>{if(!t.ad&&!t.alinti)t.f=cek(t.w.replace(/[’'].*/,''))});
 T.forEach((t,i)=>{const s=T[i+1],o=T[i-1];if(t.w=='yedi'&&s&&!s.ad&&!s.f&&!t.nk&&!/^(sonra|ve|ama|bir|suyunu)$/.test(s.w)&&!/[ıiuü]$/.test(o?.w||''))t.f=null;/* the same letters as a name, but the thing itself */
  if(t.ad){const f=s?.f?.kok,once=T.slice(Math.max(0,i-6),i).some(q=>q.ad&&q.ad.hal=='');if(t.ad.hal==''&&/^(yağ|aç|doğ|bat)$/.test(f||'')&&/yağmur|güneş|deniz|bulut|kar/.test(t.w)&&(f=='yağ'||!s.nk&&f!='aç'))t.ad=null;else if(/^(e|i|den)$/.test(t.ad.hal)&&/^(toprak|toprağ|deniz|güneş|bulut|yağmur)/.test(t.w)&&/^(göm|eşele|kaz|ek|dök|dik|karıştır|tekne)/.test(s?.w||''))t.ad=null;else if(t.ad.hal==''&&once&&/^(çiz|boya|yap)$/.test(f||'')&&!/^(sonra|ve)$/.test(o?.w||''))t.ad=null}});
 /* a verb that only describes a noun (düşen, verdiği) hides nobody: names with their own case stay out of the subject below */
 const adim=[],yorum=[];let kim=[],sonKime=null,bas=0;const S={onceki:'',cevirdi:0},NOT=re=>T.some(t=>re.test(t.w));
 const cum=(a,b)=>String(not).slice(T[a].i,T[b].j);
 /* speech: the words before "dedi", back to the last thing that was told */
 const soz=(k,a)=>{let q=k-1;if(q<a)return null;for(let i=k-1;i>=a;i--)if(T[i].alinti)return[i,i,T[i].alinti];let p=k-1;while(p>=a){const t=T[p];if(t.f&&t.f.kok!='de'&&/^(bitti|ip|arak|ince)$/.test(t.f.tur)&&/(?:[dt][ıiuü](?:l[ae]r)?|[ıiuü]p|[ae]r[ae]k|nc[ae])$/.test(t.w)&&!/yor/.test(t.w)&&!(t.f.kok&&!/r$/.test(t.f.kok)&&/rd[ıiuü]/.test(t.w))){if(p==k-1){p--;break}break}p--}let b=p+1;while(b<k&&(T[b].ad||/^(sonra|ve|o|de|da|bana|bize|herkese|ona|birden|önce)$/.test(T[b].w))&&!(T[b].ad&&b>a&&T[b-1]&&!T[b-1].ad&&b!=p+1&&!T[b-1].f&&!/^(sonra|ve|önce|arkadaşına)$/.test(T[b-1].w)))b++;for(let i=k-1;i>=a&&i>=b-6;i--){const f=T[i].f;if(f?.tur=='bitti'&&f.kok!='de'&&i<b-1&&/[dt][ıiuü]$/.test(T[i].w))break;if(i<b&&/^(ben|sen|biz|siz|hadi|haydi|öğretmenim|neden|niye|lütfen)$/.test(T[i].w))b=i}return b<k?[b,k-1,cum(b,k-1)]:null};
 const gor=new Set();for(let k=0;k<N;k++)if(T[k].f?.kok=='de'||T[k].w=='diye'){const q=soz(k,0);if(q){T[k].soz=q[2];T[k].sozA=q[0];for(let i=q[0];i<=q[1];i++){gor.add(i);T[i].f=null;T[i].ic=1;T[i].ad=null}}if(T[k].w=='diye'){const f=T[k+1]?.f;if(f&&T[k].soz){T[k+1].soz=T[k].soz;T[k+1].sozA=T[k].sozA}}}
 for(let k=0;k<N;k++){const t=T[k],f=t.f;if(YORUM.test(t.w)&&!t.ic)yorum.push(t.w);if(!f)continue;const s=T[k+1];
  /* helpers: "-maya başladı" is the verb before it, "-ıp durdu" too */
  if(/^(maya|makta|mak|mayi)$/.test(f.tur)){if(s?.f&&/^(başla|devam)$/.test(s.f.kok||s.w)&&f.tur=='maya'){f.tur='bitti';f.yok=false;s.f=null}else if(s?.f&&/^(çalış|uğraş)$/.test(s.f.kok)&&/^(giy|kes|çiz|boya|diz|topla|yapıştır)$/.test(f.kok)){f.tur='bitti';s.f=null}else if(s?.f?.kok=='bırak'){s.f=null;continue}else{if(s?.f)s.mak=f.kok;continue}}
  if(s?.w=='gibi'&&T[k+2]?.f?.kok=='yap'){T[k+2].f=null;f.yok=false;f.tur='bitti'}
  const L=T.slice(bas,k).filter(q=>!q.ic),O=T.slice(bas,k+1);let son=k;bas=k+1;
  if(f.tur=='ben')continue;
  /* who */
  const yal=L.filter(q=>q.ad&&q.ad.hal==''),bag=L.filter((q,i)=>q.ad&&q.ad.hal=='le'||q.ad&&/^(ile|ve)$/.test(L[i+1]?.w||'')),ile=L.some(q=>/^(ile|ve|birlikte|beraber)$/.test(q.w)),herkes=L.some(q=>/^(herkes|hepsi|çocuklar|arkadaşları|bazıları)$/.test(q.w));let ozne=yal.map(q=>q.ad.id);
  if(ozne.length>1&&!f.cok&&!ile)ozne=ozne.slice(0,1);if(ozne.length&&f.cok||/^(tutuş|fısıldaş)$/.test(f.kok||''))ozne.push(...bag.filter(q=>f.cok).map(q=>q.ad.id));ozne=[...new Set(ozne)];
  if(f.cok&&ozne.length==1&&kim.length==1&&L[0]?.ad?.hal=='')0;const benim=t.sozA!=null?T.slice(0,t.sozA).filter((q,i,a)=>q.ad&&q.ad.hal==''&&!a.slice(i).some(z=>z.f)).at(-1):null;if(!ozne.length&&benim)ozne=[benim.ad.id];
  if(!ozne.length&&f.cok&&sonKime&&sonKime!='ogretmen'&&kim.length==1&&L.some(q=>/^(birlikte|beraber)$/.test(q.w)))ozne=[...kim,sonKime];const eskiKim=kim;if(ozne.length)kim=ozne;
  /* to whom */
  let kime=null;for(const q of L){if(q.ad&&/^(e|i|den|in)$/.test(q.ad.hal)&&!kim.includes(q.ad.id)&&(q.ad.hal!='in'||L.some(z=>/^(yanına|elini|elinden|elindeki|peşinden|arkasından|yanından|üstüne)$/.test(z.w))))kime=q.ad.id;if(q.ad?.hal=='le'&&!kim.includes(q.ad.id))kime=q.ad.id;if(/^(bana|beni|benden|yanıma|kulağıma|bize|yanımıza|öğretmenine|öğretmene|elimi|elimden)$/.test(q.w))kime='ogretmen';if(/^(ona|onu|ondan|onun)$/.test(q.w)&&!(f.kok=='say'||T[q.no+1]?.w=='kadar'))kime=sonKime&&!kim.includes(sonKime)?sonKime:eskiKim.find(x=>!kim.includes(x))||null}
  /* what */
  const W=L.filter(q=>!q.ad),h=re=>W.some(q=>re.test(q.w));h.not=NOT;h.son=re=>{const z=W.filter(q=>!q.say&&!/^(da|de|çok|hemen|sonra)$/.test(q.w)).at(-1);return!!z&&re.test(z.w)};h.tur=f.tur;h.mak=t.mak;h.ma=W.some(q=>/m[ae]y[ıi]$/.test(q.w));h.once=T[k-1]?.w;h.bos=!W.filter(q=>!/^(bu|sefer|kez|sonra|bir|daha|ve)$/.test(q.w)).length;h.kisi=yal.length>0;h.kime=!!kime;h.sayi=Math.max(0,...W.map(q=>q.say||0));h.gibi=0;
  let yap;S.yok=f.yok;if(!f.kok)yap=f.yok?null:'?';else{const d=DIL[f.kok];yap=d=='y'?'y':d(h,S)}
  if(yap=='y'){if(!f.yok&&!t.ic)yorum.push(t.w);continue}
  if(f.yok&&yap!='vermez'&&yap!='uymaz')yap=null;
  if(yap=='?'&&/^(ken|ince|meden|dikten|arak)$/.test(f.tur))yap=f.tur=='ince'&&!f.kok?null:f.tur=='ince'||f.tur=='arak'?null:null;
  if(herkes&&(!yal.length||L.findLastIndex(q=>/^(herkes|hepsi|çocuklar|arkadaşları|bazıları)$/.test(q.w))>L.findLastIndex(q=>q.ad&&q.ad.hal=='')))yap=null;if(yap=='soyle'&&f.kok=='de'&&f.tur=='arak'&&/^(hayır|yok)$/.test(ku(t.soz)))yap='hayir';
  if(yap=='soyle'&&!t.soz&&f.kok=='de')yap=null;
  if(!yap)continue;
  /* help goes to the one just spoken of */
  if(!kime&&kim.length==1&&eskiKim.length==1&&eskiKim[0]!=kim[0]&&(/^(yardim|ver)$/.test(yap)||yap=='getir'&&/^(agla|dus)$/.test(S.onceki)))kime=eskiKim[0];if(yap=='goster'&&!kime&&/öğretmenim/.test(ku(adim.at(-1)?.soz)))kime='ogretmen';
  let n=0;for(const[i,q]of L.entries()){const z=L[i+1]?.w||'';if(q.say&&!(q.w=='bir'&&!/^(kez|kere|defa)$/.test(z)))n=q.say}if(f.kok=='say'){const q=L.find((q,i)=>/^(ona|yediye|dokuza|beşe|sekize|altıya|dörde|üçe)$/.test(q.w)&&L[i+1]?.w=='kadar');if(q)n={ona:10,yediye:7,dokuza:9,beşe:5,sekize:8,altıya:6,dörde:4,üçe:3}[q.w]}for(let i=k+1;i<Math.min(N,k+3);i++)if(!T[i-1].nk&&T[i].say&&/^(kere|kez|defa)$/.test(T[i+1]?.w||''))n=T[i].say;
  const ilk=O.filter(q=>!q.ic).slice(-4).find(q=>!q.ad||q.ad.hal)||t,sa=t.sozA!=null?Math.min(t.sozA,ilk.no):ilk.no;
  if(kime)sonKime=kime;adim.push({kim:yap=='yikilir'?[]:[...kim],yap,...(kime&&/^(ver|at|al|iste|el_tut|sarilmak|yardim|cak|goster|fisilda|cagir|kos|yuru|it|cek|bak|soyle|getir|paylas|el_salla|vermez|yuvarla|gul)$/.test(yap)?{kime}:{}),...(n?{n}:{}),...(t.soz&&/^(soyle|cagir|fisilda)$/.test(yap)?{soz:t.soz}:{}),alinti:cum(Math.max(sa,k-5),k),kok:f.kok||t.w});S.onceki=yap;if(yap!='?')S.cevirdi=0}
 return{adim,yorum}};
