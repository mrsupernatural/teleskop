# Teleskop

Okul öncesi öğretmeninin kısa gözlem notunu canlandıran ve etkileşimli bir sınıf panosuna çeviren uygulama. Adı geçici, uygulamanın içinde şimdilik "Görünür" yazıyor.

## Nasıl çalışıyor

1. **Sınıfım.** Öğretmen takma adları ve simgeleri girer. Figürler rastgele dağıtılır, çocuğun görünüşü sorulmaz.
2. **Not yaz.** Gün içinde kısa not: kim, nerede, hangi etkinlik, desteğe ihtiyacı var mıydı. Kaydet ve geç.
3. **Bu ay.** Notlar günlere dizili durur, kimin için not olmadığı görünür. Öğretmen en çok üç an seçer.
4. Araç nottan okuduğu hareketleri gösterir, yorum sözlerini ayırır, emin olmadığını sorar. Öğretmen düzeltir, yorumunu yazar ve onaylar.
5. **Panolar.** Seçilen anlar pano olur: bir çocuğun birkaç anı ya da bir etkinlikte birkaç çocuk. Fotoğrafa dokununca sahne fotoğrafın içinde oynar. Her hareket nottaki bir söze bağlıdır.
6. **Detaylı çıktılar.** Ay sonu metni, aile notu, EBA açıklaması, kodlar, rapor taslağı, portfolyo sayfası, video ve sınıf haritası.

## Çalıştırma

Node 20 ya da üstü gerekir.

```
npm install
npm run build
```

`dist/index.html` tek başına açılan tam sayfadır. İnternet istemez. Öğretmenin notunu sayfanın içindeki kurallar okur (`src/cozumle.js`, `src/yerel.js`), yapay zekâ gerekmez. Claude içinde açılınca bir not isteğe bağlı olarak Claude ile de hazırlanabilir.

## Klasörler

| Yer | İçinde ne var |
|---|---|
| `src/app.js` | Ekranlar ve akış |
| `src/director.js`, `src/act.js` | Sahneyi kuran yönetmen ve hareketler |
| `src/doll.js`, `src/room.js`, `src/garden.js`, `src/props.js` | Figürler, sınıf, bahçe, eşyalar |
| `src/duvar.js`, `src/pano.css` | Etkileşimli pano |
| `src/cozumle.js`, `src/yerel.js` | Notu yapay zekâsız okuyan kurallar, sorular, kayıt ve metin taslakları |
| `src/zeka.js` | İsteğe bağlı: Claude'a giden istekler |
| `src/kural.js` | Ad gizleme, alıntı denetimi |
| `src/kodlar.json`, `src/kodlaryas.json` | MEB 2026 programının kodları: 60-72 ay ve ortak bileşenler, 36-48 ve 48-60 ay alan kodları |
| `src/cast.js` | Örnek sınıf, figürler, simgeler |
| `src/depo.js` | Kendi sınıfın yalnızca tarayıcıda saklanması |
| `araclar/kodlar.py` | Kod listesini program PDF'inden kurar. PDF repoda durmaz |
| `src/veri.js`, `src/anlar.js` | Uydurma sınıf ve örnek notlar |
| `testler/` | Denetim ve ekran görüntüsü betikleri |
| `belgeler/plan.md` | Kararlar ve sıra |

## Denetim

```
npm run kontrol
```

Örneklerdeki her sözün notta geçtiğini, her kodun listede olduğunu, 400 uydurma nottan çıkan kayıtlarda notta olmayan bir şey bulunmadığını denetler. Kuralların başarısını `node testler/kural_olc.mjs calisma`, figürlerin iç içe geçip geçmediğini `python3 testler/mesafe.py` ölçer.

## Gizlilik

Bu repoya gerçek çocuk bilgisi, fotoğrafı, çizimi ya da notu konmaz. Sınıf ve notların hepsi uydurmadır. Şifre ve anahtarlar da konmaz.
