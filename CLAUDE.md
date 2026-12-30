# Teleskop için çalışma kuralları

- Kullanıcıya Türkçe, kısa ve sade yaz. Kod içi yorumlar İngilizce kalabilir.
- Repoya gerçek çocuk bilgisi, fotoğrafı, çizimi, notu, okul adı, şifre ya da anahtar koyma. Bütün örnekler uydurma sınıftan gelir.
- Notta ya da öğretmenin cevabında olmayan hiçbir şey sahneye, panoya ya da metinlere girmez. Her adımın `alinti` alanı notta geçmeli.
- Tırnak içinde yalnızca öğretmenin yazdığı söz görünür.
- Panoda çocuk adı görünmez, simgesi görünür.
- Program kodlarının ifadeleri özgün hâliyle kalır. Liste `araclar/kodlar.py` ile kurulur, elle değiştirilmez. Program PDF'i repoya girmez.
- Anlar kendiliğinden birleşmez, öğretmene sorulur.
- "Canlandırma, fotoğraf değil" yazısı kaldırılmaz.
- Değişiklikten sonra `npm run build` ve `npm run kontrol` çalıştır. Görsel değişiklikte ekran görüntüsüne bak.
- Kararlar ve sıra `belgeler/plan.md` içinde.
- Öğretmenden çocuğun görünüşü istenmez. Figür rastgele dağıtılır, gözlük ve işitme cihazı gibi özellikler rastgele figürlere konmaz.
- "Desteğe ihtiyacı vardı" bilgisi panoya, indirilen dosyaya ve aile metinlerine girmez.
- Kodlar ekranda kısa hâliyle görünür (SDB2.1, D4.1, OB4), ayrıntı altında durur.
- Notu varsayılan olarak sayfanın içindeki kurallar okur, Claude isteğe bağlıdır. Kural değişirse `node testler/kural_olc.mjs calisma` ile ölç. Sınav notlarında (`notlar_sinav*.json`) ilk ölçümden sonra çıkan sayı gerçek başarı sayılmaz.
- Kuralların okuyamadığı hareket uydurulmaz, öğretmene sorulur. Notta adı geçmeyen nesne sahneye konmaz.
- Kendi sınıfın verisi yalnızca tarayıcıda durur. Saklama değişirse `python3 testler/sinifim.py` çalıştır.
