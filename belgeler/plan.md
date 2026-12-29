# Plan

Amaç: Herhangi bir okul öncesi öğretmeni kendi notunu girsin, an canlansın, etkileşimli pano hazır olsun.

## Kararlar

- Merkez canlandırma. Kaynağı öğretmenin notu.
- Pano görünümü kalıyor. Asıl okuru yetişkinler. Çocuklarla paylaşım sahneyi birlikte izleyerek olur.
- Destekleyici malzeme isteğe bağlı. Öğretmen gerekli görürse ekler.
- Web uygulaması. Telefonda ve sınıf bilgisayarında tarayıcıdan açılır.

## 1. Aşama

### Canlandırma
- [x] 15-20 saniyelik sahne. Tekrarlar hızlı, asıl an yavaş.
- [x] Kamera önemli anda yaklaşır.
- [x] Notta yeri belli olmayan öğretmen sahnede durmaz.
- [x] Yanlış hareket bir cümleyle düzeltilir, yalnızca o hareket değişir. Gerçek Claude cevabıyla denenmedi.

### Pano
- [x] Fotoğraf yerinde canlanır, büyüdü. Panoda anın sonucu görünür.
- [x] "Sence ne yaptı?" kartları kalktı. Çocuğun nedeni "Sence neden?" kâğıdının altında.
- [x] Yorumun yanında ikinci bir olası açıklama.
- [x] Anlar, öğretmene sorularak bir soru altında birleşir. Gelişim yoksa başarı hikâyesi yazılmaz.
- [x] "Çocuklarla izle": yalnızca sahne, cevabı veren yazı yok.
- [x] Kart kaldırma, taşıma, iki boy, yazıyı değiştirme, geri alma.
- [x] Çizim ya da ürün fotoğrafı ekleme. Yüz ve ad çıkartmayla kapatılır.
- [x] "Sade" ve "Ayrıntılı" hazır başlangıç.
- [x] A4 çıktı portfolyo sayfası oldu.

### Not
- [x] Öğretmen TYMM kodu ekler: arama, alan seçme ya da elle yazma. Eklediği kodu bir gözleme bağlar.
- [x] Notta yoksa "Siz ne yaptınız?" sorulur. Gerçek Claude cevabıyla denenmedi.
- [x] Kod listesi MEB'in 2026 programından kuruldu: 239 yerine 719 kod.
- [x] Claude'a yalnızca notun alanlarındaki kodlar ayrıntılı gider.

### Sınıf, not ve ay
- [x] Kendi sınıf: takma ad, simge, yaş grubu, öğretmen figürü (iki tane), pano zemini. En çok 25 çocuk.
- [x] Notlar tarayıcıda saklanır. Yedek indirme, yedekten açma, hepsini silme.
- [x] Hızlı not: tarih, dokuz merkez ve rutinler, etkinlik adı, "desteğe ihtiyacı vardı".
- [x] Bu ay ekranı: çocuğa ve etkinliğe göre. Seçilen anlar panoya gider.
- [x] Etkinlik panosu: bir etkinlik, en çok üç çocuk. Çocuklar karşılaştırılmaz.
- [x] Ay sonu metni ve dönemlik rapor taslağı.
- [x] Üç yaş grubunun kodları. Kodlar örnek planlardaki düzeyde görünür.
- [x] İndirilen panoda takma ad ve iç kimlik yok.
- [ ] Bakanlığın aylık planına aktarma biçimi öğretmenlere sorulacak.
- [ ] Tekerlekli sandalyeli figür: bütün yürüme hareketleri değişmeli.

### Yapay zekâsız yol (29 Aralık)
- [x] Notu sayfanın içindeki kurallar okur. Hiçbir şey dışarı gitmez, internetsiz çalışır, not başına ücret yoktur.
- [x] Öğretmen kayıttan önce bütün hareketleri görür: değiştirir, gizler, eksik olanı ekler. Emin olunmayan hareket sorulur.
- [x] Öğretmenin seçimi aynı fiil için hatırlanır.
- [x] Yorumu, sonraki adımı ve pano başlığını öğretmen yazar. Kodlar sözcüklere göre önerilir, işaretsiz gelir.
- [x] Claude isteğe bağlı.

Ölçüm, kuralların daha önce görmediği uydurma notlarla, her biri bir kez:

| Notlar | Doğru | Sordu | Kaçırdı | Gösterilenlerde yanlış |
| --- | --- | --- | --- | --- |
| 100 kısa not | %97,3 | %0,9 | %1,8 | %4,4 |
| 60 uzun not | %87,1 | %5,9 | %6,9 | %12,0 |
| 40 uzun not (düzeltmelerden sonra) | %86,9 | %6,6 | %6,6 | %8,6 |
| Yayımlanmış araştırmalardan 44 gözlem cümlesi | %79,2 | %7,5 | %13,2 | %32,3 |
| Başka iki araştırmadan 32 cümle (düzeltmelerden sonra) | %89,6 | %0 | %8,3 | %6,5 |

Uzun notlarda yüz hareketten 87'si doğru okunuyor. Yanlışlar kayıttan önceki listede görünür, öğretmen orada düzeltir.

İlk üç satır uydurma nottur, son iki satır araştırmalarda geçen gözlem cümleleridir (repoda yok). Gerçek yazıda kurallar önce çok daha kötü çalıştı: adı yazılmayan kişilerin ("arkadaşı", "bir çocuk", "öğretmenimiz") yaptığı işler çocuğa yazılıyordu. Düzeltildikten sonra hiç görülmemiş 32 cümlede yanlış %6,5'e indi. Cümle sayısı az, gerçek öğretmen notlarıyla ölçüm hâlâ gerekli.

Gerçek yazıdan çıkan düzeltmeler:

- [x] Notta adı yazmayan çocuk sahnede beyaz ve simgesiz durur, sınıftan kimse sanılmaz. Çoğul kişiler ("herkes", "çocuklar") ve ana baba sahneye girmez.
- [x] Yazım önerisi: "cocuk", "yanlıs", "yerıne" gibi sözler için düzeltme önerilir, öğretmen isterse uygular. Tırnak içindeki söz değişmez.
- [x] Pano resmi en son hareketi değil, çocuğun sözünü ya da arkadaşıyla olan anı seçer.
- [x] "Yan yana" kartında notun tamamı tekrar etmez: nasıl başladı, sonunda ne yaptı.
- [x] Figürler iç içe geçmez (`python3 testler/mesafe.py`), koşma ve zıplama hareket hâlinde görünür.

### Baştan değerlendirme (29 Aralık)
- [x] Örnek sınıfta yazılanın saklanmadığı not kutusunun üstünde yazar.
- [x] Yazarken yorum sözü ve sınıf listesinde olmayan ad haber verilir.
- [x] Onaylanan kayıt yeniden açılıp düzeltilir, pano ve metinler de değişir.
- [x] Bir önceki kayıtta yazılan "bundan sonra" adımı aynı çocuk için yeni not yazarken görünür.
- [x] Sekiz nottan sonra ve ayda bir yedek hatırlatılır. Yarım kalan not kapanınca kaybolmaz.
- [x] Başka çocuğun notunda geçen çocuk Bu ay ekranında kesik çizgili görünür.
- [x] Aile notu ve EBA metni düzeltilebilir.
- [x] Bütün ekranlar erişilebilirlik denetiminden geçti (axe).
- [ ] Bütün sınıf hakkında not: şimdilik her not bir çocuğa bağlı.
- [ ] Nota ürün fotoğrafı ekleme: şimdilik yalnızca panoda.

## 2. Aşama

- Yapay zekâ gerekirse kendi sunucumuzdan. Önce gerçek notlarla kuralların yetip yetmediğine bakılır.
- Ses.
- Birkaç oyun kalıbı.
- Notların birden çok cihazda görünmesi. Okul izni, KVKK ve Bakanlığın onay koşulları netleşmeden başlanmaz.
- Çocukların verisi ve ürünleri ticari amaçla kullanılamaz (program s. 108). Girişim için hukukçuya sorulacak.

## 28 Aralık değerlendirmesinden çıkanlar

- [x] Ana ekran ne işe yaradığını söylesin: not yaz, panon hazır olsun.
- [x] Harita, A4, video, EBA ve rapor "Detaylı çıktılar" bölümünde. İlk yol tek: not, sahne, pano.
- [ ] Not yazmaktan panoya kadar geçen süre ölçülsün.


## Bilmediklerimiz

- Gerçek öğretmen notlarını kurallar ne kadar doğru okuyor?
- Gerçek Claude cevabıyla notlar doğru canlanıyor mu?
- Başka bir öğretmen bunu kullanmak ister mi?
- Notu yazıp onaylamak kaç dakika sürüyor?
