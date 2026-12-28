/* the invented class: earlier notes and seven worked examples. Nothing here comes from a real child */
import TAM from './kodlar.json';import YASKOD from './kodlaryas.json';
/* the list of codes for the age group of the class. The list keeps its place, its content changes */
export const KOD=[...TAM];export const YAS=[['36','36-48 ay'],['48','48-60 ay'],['60','60-72 ay']];let yas='60';export const yasAd=()=>YAS.find(y=>y[0]==yas)[1];
export const kurYas=y=>{yas=YAS.some(q=>q[0]==y)?y:'60';KOD.splice(0,KOD.length,...(yas=='60'?TAM:[...YASKOD[yas],...TAM.filter(k=>['sd','e','d','ob'].includes(k[2]))]))};
/* the sample plans of the programme write SDB2.1, D4.1 and OB4. The finer indicator stays behind it as the evidence */
export const ustKod=c=>(/^SDB\d\.\d(?=\.)|^D\d+\.\d+(?=\.\d)|^OB\d(?=\.)/.exec(c)||[c])[0];
export const YERLER=[['blok','Blok merkezi'],['kitap','Kitap merkezi'],['okur','Erken okuryazarlık merkezi'],['mat','Matematik merkezi'],['fen','Fen merkezi'],['sanat','Sanat merkezi'],['muzik','Müzik merkezi'],['drama','Dramatik oyun merkezi'],['acik','Açık hava'],['buyuk','Büyük grup etkinliği'],['kucuk','Küçük grup etkinliği'],['gune','Güne başlama'],['beslenme','Beslenme'],['toplanma','Toplanma ve temizlik']];
export const yerAd=y=>(YERLER.find(q=>q[0]==y)||[])[1]||'';
export const ALAN=[['tr','Türkçe'],['mat','Matematik'],['fen','Fen'],['sos','Sosyal'],['san','Sanat'],['muz','Müzik'],['har','Hareket ve sağlık'],['sd','Sosyal-duygusal']];
export const alanAd=k=>(ALAN.find(a=>a[0]==k)||[])[1]||({e:'Eğilim',d:'Değer',ob:'Okuryazarlık'})[k]||'';
export const kod=c=>KOD.find(k=>k[0]==c);
/* a teacher may also write a code that is not in the list: [code, basis, on, 'o', wording] */
export const kodYazi=k=>kod(k[0])?.[1]||k[4]||'';
export const KODALAN=[...ALAN.slice(0,7),['sd','Sosyal-duygusal'],['e','Eğilimler'],['d','Değerler'],['ob','Okuryazarlık']];
export const SINIF='Kırlangıçlar Sınıfı';
export const GECMIS=[
 ['deniz',3,'tr','kitap','Hikâyenin sonunu kendi cümlesiyle anlattı.'],['deniz',9,'mat','mat','Yapbozun son parçası uymayınca parçayı çevirip yeniden denedi.'],['deniz',15,'har','buyuk','Çizgiden çıkınca başa döndü, sonuna kadar yürüdü.'],['deniz',22,'sd','buyuk','Sırası gelene kadar elini kaldırıp bekledi.'],
 ['nehir',1,'tr','okur','“Dal” sözcüğüne uyaklı “bal” dedi.'],['nehir',4,'sos','buyuk','Kroki üzerinde sınıfın kapısını gösterdi.'],['nehir',8,'san','sanat','Kestiği kâğıtlardan balık yaptı.'],['nehir',10,'muz','muzik','Şarkı yavaşlayınca adımlarını yavaşlattı.'],['nehir',17,'sd','mat','Yapbozu bitirince arkadaşına yer açtı.'],['nehir',23,'har','acik','Topu iki eliyle tutup sepete attı.'],
 ['gunes',2,'san','sanat','Kilden yaptığı kediye kuyruk ekledi.'],['gunes',11,'san','sanat','Resmine üç kez dönüp yeni renk ekledi.'],['gunes',16,'muz','muzik','Davula önce yavaş, sonra hızlı vurdu.'],['gunes',24,'tr','kitap','Resimdeki çocuğun neden ağladığını anlattı.'],
 ['toprak',4,'fen','fen','Kestanenin suda battığını söyledi.'],['toprak',14,'mat','mat','Yedi kaşığı yedi tabakla eşledi.'],['toprak',21,'har','gune','Montunun fermuarını kendi çekti.'],
 ['bulut',7,'tr','kitap','Kitabın kapağına bakıp konusunu tahmin etti.'],['bulut',11,'har','buyuk','Tek ayak üstünde beşe kadar durdu.'],['bulut',16,'sd','blok','Arkadaşına “Önce sen seç.” dedi.'],
 ['defne',9,'tr','okur','Adının ilk sesini söyledi.'],['defne',18,'san','sanat','İki parça kumaşı kendi seçip yapıştırdı.'],
 ['poyraz',3,'har','acik','Engellerin üzerinden atlayarak geçti.'],['poyraz',10,'har','acik','Yokuşta koşarken hızını ayarladı.'],['poyraz',22,'muz','muzik','Ritmi arkadaşının ardından tekrar etti.']].map(([k,d,a,y,s],i)=>({id:'g'+i,k,g:`2026-12-${String(d).padStart(2,'0')}`,yer:y,a:[a],m:s,s}));
/* soru: one question, tip = sec (tap one or more) or yaz (write) */
export const ORNEK=[
{id:'yagmur',cocuk:'yagmur',ad:'Peçete',not:'yağmur bugün çok yardımseverdi masaya peçete koydu saydı bir tane eksik dedi',yorum:['çok yardımseverdi'],
 sorular:[{s:'“Çok yardımseverdi” bir yorum. Ne gördünüz?',y:1,sec:['Kimse istemeden başladı','Ben rica ettim','Arkadaşı çağırdı'],c:['Kimse istemeden başladı']},{s:'Masada kaç tabak, kaç peçete vardı?',yaz:'beş tabak dört peçete'},{s:'Sonra ne yaptı?',sec:['Gidip bir tane getirdi','Bana söyledi','Kendi peçetesini verdi'],c:['Gidip bir tane getirdi']}],
 gorulen:['Yağmur kimse istemeden masaya peçete koymaya başladı.','Beş tabaktan dördünün yanına birer peçete koydu.','Peçeteleri saydı ve “Bir tane eksik.” dedi.','Gidip bir peçete daha getirdi.'],soz:['Bir tane eksik.'],
 olabilir:'Yağmur her tabağa bir peçete gerektiğini düşünüp eksiği sayarak bulmuş olabilir.',sonra:'Başka bir gün bardakları da ona bırakıp ne yaptığını izleyin.',
 kodlar:[['MAB.1.ç','Peçeteleri saydı.'],['E2.2','Eksik olanı kendisi getirdi.'],['D3.4.2','Kimse istemeden başladı.']],
 tahmin:'Beşinci tabağın peçetesi yok. Sence şimdi ne yaptı?',
 pg:'Kimse istemeden masaya peçete koymaya başladı. Beş tabaktan dördünün yanına birer peçete koydu, saydı ve “Bir tane eksik.” dedi. Gidip bir peçete daha getirdi.',po:'Her tabağa bir peçete gerektiğini düşünüp eksiği sayarak bulmuş olabilir.',
 pano:'Beşinci tabağın peçetesi nerede?',
 aile:'Merhaba, bugün Yağmur masayı hazırlarken kimse istemeden peçeteleri dağıttı. Saydı, “Bir tane eksik.” dedi ve gidip bir tane daha getirdi. Evde sofrayı kurarken kaşıkları ona bırakabilirsiniz: “Kaç kişiyiz, kaç kaşık gerekiyor?”',
 eba:'Masaya peçete koydu, saydı ve “Bir tane eksik.” dedi. Gidip eksik olanı getirdi. Bu işe kimse istemeden başladı. (MAB.1.ç)',
 rapor:['mat','Nesneleri sayarak eksik olanı buluyor.','masa hazırlığı'],kareler:[0,1,2,4],
 sahne:{yer:'masa',kisiler:[{id:'yagmur',at:[-1.75,0]}],esyalar:[{ad:'tabak',n:5}],adimlar:[
  {kim:'yagmur',yap:'dagit',nesne:'peçete',n:4,toplam:5,alinti:'masaya peçete koydu',satir:1},{kim:'yagmur',yap:'say',n:4,alinti:'saydı',satir:2,dur:1},{kim:'yagmur',yap:'soyle',soz:'Bir tane eksik.',alinti:'bir tane eksik dedi',satir:2},{kim:'yagmur',yap:'getir',nesne:'peçete',alinti:'Gidip bir tane getirdi',satir:3},{kim:'yagmur',yap:'koy',nesne:'getirilen',alinti:'Gidip bir tane getirdi',satir:3}]}},
{id:'deniz',cocuk:'deniz',ad:'Kule',not:'deniz kule yaptı 3 kere yıkıldı sinirlendi sonra alta geniş blok koydu oldu',yorum:['sinirlendi'],
 sorular:[{s:'“Sinirlendi” bir yorum. Ne gördünüz?',y:1,sec:['Blokları itti','Kollarını bağladı','Kaşlarını çattı','Ağladı'],c:['Blokları itti','Kollarını bağladı']},{s:'Geniş bloğu koyarken bir şey söyledi mi?',yaz:'altı büyük olsun'},{s:'Bu fikir nereden geldi?',sec:['Kendi denedi','Arkadaşına baktı','Ben ipucu verdim'],c:['Kendi denedi']}],
 gorulen:['Deniz bloklarla kule yaptı.','Kule üç kez yıkıldı.','Blokları itti ve kollarını bağladı.','En alta geniş bir blok koydu ve “Altı büyük olsun.” dedi. Bunu kendi denedi.','Kule bu kez ayakta kaldı.'],soz:['Altı büyük olsun.'],
 olabilir:'Deniz yıkılan kulelerden, tabanın geniş olması gerektiği sonucunu çıkarmış olabilir.',sonra:'Kutularla ya da kitaplarla kule yaparken de aynı yolu kullanıyor mu, izleyin.',
 kodlar:[['MAB.7.c','Üç kuleden sonra tabanı değiştirdi.'],['E1.3','Kule yıkılınca yeniden denedi.'],['D12.2.2','Üç kez yıkıldıktan sonra yeniden kurdu.']],
 tahmin:'Kule üç kez yıkıldı. Sence şimdi ne yaptı?',pg:'Bloklarla yaptığı kule üç kez yıkıldı. En alta geniş bir blok koydu ve “Altı büyük olsun.” dedi. Kule bu kez ayakta kaldı.',po:'Yıkılan kulelerden, tabanın geniş olması gerektiği sonucunu çıkarmış olabilir.',
 pano:'Kule bu kez neden yıkılmadı?',
 aile:'Merhaba, bugün Deniz bloklarla kule yaptı. Kule üç kez yıkıldı. Sonra en alta geniş bir blok koydu ve “Altı büyük olsun.” dedi, kule ayakta kaldı. Evde farklı boyda kutularla kule yaparken “En alta hangisini koyalım?” diye sorabilirsiniz.',
 eba:'Kulesi üç kez yıkılınca en alta geniş bir blok koydu ve “Altı büyük olsun.” dedi. Kule ayakta kaldı. (MAB.7.c)',
 rapor:['mat','Bir yol işe yaramayınca başka bir yol deniyor.','blok kulesi'],kareler:[0,1,4,7],
 sahne:{yer:'hali',kisiler:['deniz'],esyalar:['bloklar'],adimlar:[
  {kim:'deniz',yap:'kule_yap',n:4,alinti:'kule yaptı',satir:0},{kim:'deniz',yap:'yikilir',n:3,alinti:'3 kere yıkıldı',satir:1},{kim:'deniz',yap:'it',nesne:'bloklar',alinti:'Blokları itti',satir:2},{kim:'deniz',yap:'kol_bagla',alinti:'Kollarını bağladı',satir:2},{kim:'deniz',yap:'alta_koy',nesne:'geniş blok',alinti:'alta geniş blok koydu',satir:3,dur:1},{kim:'deniz',yap:'soyle',soz:'Altı büyük olsun.',alinti:'altı büyük olsun',satir:3},{kim:'deniz',yap:'kule_yap',n:4,alinti:'oldu',satir:4},{kim:'deniz',yap:'ayakta_kalir',alinti:'oldu',satir:4}]}},
{id:'nehir',cocuk:'nehir',ad:'Bahçe',not:'bahçede poyraz düştü ağladı nehir hemen koştu elini tuttu çok iyi kalplidir',yorum:['çok iyi kalplidir'],
 sorular:[{s:'“Çok iyi kalplidir” bir yargı. Bunu size ne düşündürdü?',y:1,sec:['Beni çağırdı','Kalkmasına yardım etti','Elini bırakmadan bekledi'],c:['Beni çağırdı','Kalkmasına yardım etti']},{s:'Nehir bir şey söyledi mi?',yaz:'öğretmenim poyraz düştü'},{s:'Poyraz nasıl düştü?',sec:['Koşarken','Kaydıraktan inerken','İtilince'],c:['Koşarken']}],
 gorulen:['Poyraz bahçede koşarken düştü ve ağladı.','Nehir hemen koştu ve elini tuttu.','“Öğretmenim, Poyraz düştü!” diye beni çağırdı.','Poyraz’ın kalkmasına yardım etti.'],soz:['Öğretmenim, Poyraz düştü!'],
 olabilir:'Nehir, arkadaşının yardıma ihtiyacı olduğunu ağlamasından anlamış olabilir.',sonra:'Ağlamayan ama yalnız kalan bir arkadaşını da fark ediyor mu, izleyin.',
 kodlar:[['E2.1','Ağlayan arkadaşının yanına koştu.'],['SDB2.1.SB3.G3','Öğretmenini çağırdı.'],['D4.1.2','Kalkmasına yardım etti.']],
 tahmin:'Arkadaşı düştü ve ağlıyor. Sence şimdi ne yaptı?',pg:'Bahçede bir arkadaşımız düştü. Başka bir arkadaşımız hemen koştu, elini tuttu, öğretmenini çağırdı ve kalkmasına yardım etti.',po:'Arkadaşının yardıma ihtiyacı olduğunu fark etmiş olabilir.',
 pano:'Arkadaşımız düşünce ne yaptık?',
 aile:'Merhaba, bugün bahçede bir arkadaşı düşüp ağlayınca Nehir hemen yanına koştu, elini tuttu ve beni çağırdı. Sonra kalkmasına yardım etti. Evde “Arkadaşın ağlayınca ne yapıyorsun?” diye sorabilirsiniz.',
 eba:'Bahçede arkadaşı düşüp ağlayınca yanına koştu, elini tuttu, öğretmenini çağırdı ve kalkmasına yardım etti. (SDB2.1.SB3.G3)',
 rapor:['sd','Arkadaşı zorlanınca yanına gidiyor ve yetişkinden yardım istiyor.','bahçe'],kareler:[3,4,5,6],
 sahne:{yer:'bahce',kisiler:[{id:'poyraz',at:[-1.9,.2]},{id:'nehir',at:[1.55,-.2]},{id:'ogretmen',at:[2.6,-1.35]}],adimlar:[
  {kim:'poyraz',yap:'kos',alinti:'Koşarken',satir:0},{kim:'poyraz',yap:'dus',alinti:'poyraz düştü',satir:0},{kim:'poyraz',yap:'agla',alinti:'ağladı',satir:0},{kim:'nehir',yap:'kos',kime:'poyraz',alinti:'nehir hemen koştu',satir:1,dur:1},{kim:'nehir',yap:'el_tut',kime:'poyraz',alinti:'elini tuttu',satir:1},{kim:'nehir',yap:'cagir',kime:'ogretmen',soz:'Öğretmenim, Poyraz düştü!',alinti:'Beni çağırdı',satir:2},{kim:'nehir',yap:'yardim',kime:'poyraz',alinti:'Kalkmasına yardım etti',satir:3}]}},
{id:'gunes',cocuk:'gunes',ad:'Renk',not:'güneş ağaç boyuyordu yeşil bitti sarıyla maviyi karıştırdı yeşil oldu çok sevindi',yorum:['çok sevindi'],
 sorular:[{s:'“Çok sevindi” bir yorum. Ne gördünüz?',y:1,sec:['Ellerini çırptı','Güldü','Zıpladı'],c:['Ellerini çırptı']},{s:'Bir şey söyledi mi?',yaz:'yeşili ben yaptım'},{s:'Yaptığı yeşille ne yaptı?',sec:['Ağacı bitirdi','Arkadaşına gösterdi','Başka renk denedi'],c:['Ağacı bitirdi']}],
 gorulen:['Güneş ağaç boyarken yeşil boya bitti.','Sarıyla maviyi karıştırdı, yeşil oldu.','Bu yeşille ağacı bitirdi.','Ellerini çırptı ve “Yeşili ben yaptım!” dedi.'],soz:['Yeşili ben yaptım!'],
 olabilir:'Güneş, iki rengi karıştırınca yeni bir renk çıktığını denemesinden öğrenmiş olabilir. Bunu daha önce görüp görmediği bilinmiyor.',sonra:'Sarı ve kırmızıyı verin, karıştırmadan önce ne çıkacağını sorun.',
 kodlar:[['FAB.7.b','İki rengi karıştırıp ne olduğuna baktı.'],['FAB.7.c','“Yeşili ben yaptım!” dedi.'],['SNAB.4.c','Yaptığı boyayla ağacı bitirdi.']],
 tahmin:'Yeşil boya bitti, ağaç yarım kaldı. Sence şimdi ne yaptı?',pg:'Ağaç boyarken yeşil boya bitti. Sarıyla maviyi karıştırdı, yeşil oldu. Bu yeşille ağacı bitirdi ve “Yeşili ben yaptım!” dedi.',po:'İki rengi karıştırınca yeni bir renk çıktığını denemesinden öğrenmiş olabilir.',
 pano:'Yeşil boya bitince ne yaptık?',
 aile:'Merhaba, bugün Güneş ağaç boyarken yeşil boya bitti. Sarıyla maviyi karıştırdı, yeşil oldu ve “Yeşili ben yaptım!” dedi. Evde sarı ve kırmızıyı karıştırmadan önce “Sence hangi renk çıkar?” diye sorabilirsiniz.',
 eba:'Ağaç boyarken yeşil bitti. Sarıyla maviyi karıştırıp yeşil yaptı ve ağacı bitirdi. “Yeşili ben yaptım!” dedi. (FAB.7.b)',
 rapor:['fen','Merak ettiğini deneyerek buluyor ve sonucunu söylüyor.','boya karıştırma'],kareler:[0,1,2,5],
 sahne:{yer:'resim',kisiler:[{id:'gunes',at:[-.55,.05]}],esyalar:['resim','boya kabı'],adimlar:[
  {kim:'gunes',yap:'boya',resim:'agac',bas:.001,son:.66,sure:2800,alinti:'ağaç boyuyordu',satir:0},{kim:'gunes',yap:'bitti',alinti:'yeşil bitti',satir:0},{kim:'gunes',yap:'karistir',renkler:['sarı','mavi'],sonuc:'yeşil',alinti:'sarıyla maviyi karıştırdı',satir:1,dur:1},{kim:'gunes',yap:'boya',resim:'agac',bas:.66,son:1,sure:2200,alinti:'Ağacı bitirdi',satir:2},{kim:'gunes',yap:'alkisla',alinti:'Ellerini çırptı',satir:3},{kim:'gunes',yap:'soyle',soz:'Yeşili ben yaptım!',alinti:'yeşili ben yaptım',satir:3}]}},
{id:'bulut',cocuk:'bulut',ad:'Top',not:'bulut topu istedi poyraz vermedi itişme oldu sonra beşer atış yaptılar',yorum:['itişme oldu'],
 sorular:[{s:'“İtişme oldu” kimin ne yaptığını söylemiyor. Ne gördünüz?',y:1,sec:['Bulut topu çekti','Poyraz Bulut’u itti','Bulut Poyraz’ı itti'],c:['Bulut topu çekti','Poyraz Bulut’u itti']},{s:'Beşer atış fikrini kim, nasıl söyledi?',yaz:'bulut söyledi beş sen beş ben'}],
 gorulen:['Bulut topu istedi, Poyraz vermedi.','Bulut topu çekti, Poyraz onu itti.','Bulut “Beş sen, beş ben.” dedi.','Sırayla beşer atış yaptılar.'],soz:['Beş sen, beş ben.'],
 olabilir:'Bulut, topu paylaşmak için sayıyı bir kural olarak kullanmış olabilir.',sonra:'Üç kişi oynarken nasıl bir kural kurduklarını izleyin.',
 kodlar:[['SDB2.2.SB1.G2','İki tarafın da oynayacağı bir yol önerdi.'],['D1.2.4','Atış sayısını eşit tuttu.'],['HSAB.1.c','Topu sepete attı.']],
 tahmin:'İkisi de topu istiyor. Sence nasıl çözdüler?',pg:'İki arkadaşımız aynı topu istedi. Biri “Beş sen, beş ben.” dedi. Sırayla beşer atış yaptılar.',po:'Topu paylaşmak için sayıyı bir kural olarak kullanmış olabilir.',
 pano:'İki kişi, bir top. Nasıl çözdük?',
 aile:'Merhaba, bugün Bulut ile bir arkadaşı aynı topu istedi ve kısa bir anlaşmazlık yaşadılar. Bulut “Beş sen, beş ben.” dedi, sırayla beşer atış yaptılar. Evde ortak bir oyunda sırayı nasıl ayarlayacağınızı ona sorabilirsiniz.',
 eba:'Aynı topu istediklerinde “Beş sen, beş ben.” dedi. Arkadaşıyla sırayla beşer atış yaptılar. (D1.2.4)',
 rapor:['sd','Anlaşmazlıkta iki taraf için de geçerli bir kural öneriyor.','top oyunu'],kareler:[0,4,5],
 sahne:{yer:'bahce',kisiler:[{id:'bulut',at:[-1.3,0]},{id:'poyraz',at:[.7,0]}],esyalar:[{ad:'top',kimde:'poyraz'}],adimlar:[
  {kim:'bulut',yap:'iste',kime:'poyraz',alinti:'bulut topu istedi',satir:0},{kim:'poyraz',yap:'vermez',kime:'bulut',alinti:'poyraz vermedi',satir:0},{kim:'bulut',yap:'cek',nesne:'top',kime:'poyraz',alinti:'Bulut topu çekti',satir:1},{kim:'poyraz',yap:'it',kime:'bulut',alinti:'Poyraz Bulut’u itti',satir:1},{kim:'bulut',yap:'soyle',kime:'poyraz',soz:'Beş sen, beş ben.',alinti:'beş sen beş ben',satir:2,dur:1},{kim:'poyraz',yap:'sirayla',kime:'bulut',n:5,alinti:'beşer atış yaptılar',satir:3}]}},
{id:'defne',cocuk:'defne',ad:'Kitap',not:'defne ayıcığa kitap okudu okuma bilmiyor ama resimlere bakıp uydurdu çok tatlıydı',yorum:['çok tatlıydı'],
 sorular:[{s:'“Çok tatlıydı” bir yorum. Ne gördünüz?',y:1,sec:['Sayfaları tek tek çevirdi','Sesini kalınlaştırdı','Resimleri ayıcığa gösterdi'],c:['Sayfaları tek tek çevirdi','Sesini kalınlaştırdı']},{s:'Duyduğunuz bir cümle var mı?',yaz:'kurt kapıyı çaldı ama kimse açmadı'}],
 gorulen:['Defne ayıcığa kitap okudu, sayfaları tek tek çevirdi.','Okuma bilmiyor, resimlere bakarak kendi hikâyesini anlattı.','Sesini kalınlaştırıp “Kurt kapıyı çaldı ama kimse açmadı.” dedi.'],soz:['Kurt kapıyı çaldı ama kimse açmadı.'],
 olabilir:'Defne resimlerden olayların sırasını çıkarıp anlatmış olabilir.',sonra:'Aynı kitabı bir hafta sonra yeniden verin, hikâye aynı mı kalıyor, izleyin.',
 kodlar:[['TAOB.2.c','Resimlerden bir hikâye çıkardı.'],['TAOB.1.a','Sayfaları tek tek çevirip baktı.'],['E3.3','Kendi hikâyesini kurdu.']],
 tahmin:'Harfleri okumayı bilmiyor. Sence hikâyeyi nereden buldu?',pg:'Ayıcığa kitap okudu, sayfaları tek tek çevirdi. Harfleri okumadan, resimlere bakarak kendi hikâyesini anlattı.',po:'Resimlerden olayların sırasını çıkarıp anlatmış olabilir.',
 pano:'Harfleri bilmeden kitap okunur mu?',
 aile:'Merhaba, bugün Defne ayıcığa kitap okudu. Resimlere bakıp kendi hikâyesini anlattı: “Kurt kapıyı çaldı ama kimse açmadı.” Evde bir kitabı yazısını okumadan açıp “Burada ne oluyor?” diye sorabilirsiniz.',
 eba:'Ayıcığa kitap okudu. Resimlere bakıp kendi hikâyesini anlattı: “Kurt kapıyı çaldı ama kimse açmadı.” (TAOB.2.c)',
 rapor:['tr','Resimlerden çıkarım yaparak hikâye anlatıyor.','kitap köşesi'],kareler:[0,1,2],
 sahne:{yer:'kitap',kisiler:[{id:'defne',at:[-.35,.05]}],esyalar:['kitap',{ad:'ayıcık',x:.66}],adimlar:[
  {kim:'defne',yap:'oku',nesne:'kitap',n:2,alinti:'ayıcığa kitap okudu',satir:0},{kim:'defne',yap:'sayfa',alinti:'Sayfaları tek tek çevirdi',satir:0},{kim:'defne',yap:'soyle',soz:'Kurt kapıyı çaldı ama kimse açmadı.',nasil:'kalın',alinti:'resimlere bakıp uydurdu',satir:2,dur:1}]}},
{id:'toprak',cocuk:'toprak',ad:'Yaprak',not:'toprak yaprakları büyükten küçüğe dizdi 7 ye kadar saydı sonra karıştırdı ama zeki çocuk',yorum:['zeki çocuk'],
 sorular:[{s:'“Zeki çocuk” bir yargı, rapora giremez. Ne gördünüz?',y:1,sec:['Yardım almadan dizdi','İki yaprağı yan yana tuttu','Arkadaşına anlattı'],c:['Yardım almadan dizdi']},{s:'“Karıştırdı” derken ne oldu?',sec:['Sekizi atlayıp dokuz dedi','Baştan başladı','Yaprakları dağıttı'],c:['Sekizi atlayıp dokuz dedi']},{s:'Kaç yaprak vardı?',yaz:'sekiz'}],
 gorulen:['Toprak sekiz yaprağı büyükten küçüğe dizdi. Bunu yardım almadan yaptı.','Yaprakları yediye kadar doğru saydı.','Sekizi atlayıp dokuz dedi.'],soz:[],
 olabilir:'Toprak büyüklük sırasını kolay kuruyor, yediden sonraki sayıların sırasını ise henüz öğreniyor olabilir.',sonra:'On kapağı birlikte sayın, yediden sonra ne dediğini not edin.',
 kodlar:[['MAB.1.ç','Sekiz yaprağı sayarken yediden dokuza geçti.'],['MAB.1.a','Yediye kadar birer birer saydı.'],['E1.2','Yardım almadan dizdi.']],
 tahmin:'Sekiz yaprak var. Sence kaç diye saydı?',pg:'Sekiz yaprağı yardım almadan büyükten küçüğe dizdi, sonra tek tek saydı.',po:'Yaprakların boyunu birbiriyle karşılaştırarak sıraya koymuş olabilir.',
 pano:'Büyükten küçüğe kaç yaprak?',
 aile:'Merhaba, bugün Toprak bahçede sekiz yaprağı büyükten küçüğe dizdi ve saydı. Evde çorapları ya da kaşıkları boylarına göre dizip birlikte sayabilirsiniz.',
 eba:'Bahçede sekiz yaprağı yardım almadan büyükten küçüğe dizdi. Sayarken yediden sonra dokuz dedi. (MAB.1.ç)',
 rapor:['mat','Nesneleri büyüklüğüne göre sıralıyor, yediye kadar doğru sayıyor.','yapraklar'],kareler:[0,1],
 sahne:{yer:'bahce',kisiler:['toprak'],adimlar:[
  {kim:'toprak',yap:'diz',nesne:'yaprak',n:8,nasil:'büyükten küçüğe',alinti:'yaprakları büyükten küçüğe dizdi',satir:0},{kim:'toprak',yap:'say',nesne:'yaprak',sayilar:[1,2,3,4,5,6,7,9],alinti:'7 ye kadar saydı',satir:1,dur:1}]}}];
