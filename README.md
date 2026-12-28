# Teleskop

Okul öncesi öğretmeninin kısa gözlem notunu canlandıran ve etkileşimli bir sınıf panosuna çeviren uygulama. Adı geçici, uygulamanın içinde şimdilik "Görünür" yazıyor.

## Nasıl çalışıyor

1. Öğretmen notunu yazar.
2. Araç yorum sözlerini ayırır, en çok üç kısa soru sorar.
3. Öğretmen kaydı okur ve onaylar.
4. An, 3D figürlerle canlanır. Her hareket nottaki bir söze bağlıdır.
5. Aynı çocuğun anları bir soru altında panoda buluşur.

## Çalıştırma

Node 20 ya da üstü gerekir.

```
npm install
npm run build
```

`dist/index.html` tek başına açılan tam sayfadır. İnternet istemez, hazır örneklerle çalışır. Kendi notunu yazma kısmı şimdilik yalnızca Claude içindeki sürümde açık.

## Klasörler

| Yer | İçinde ne var |
|---|---|
| `src/app.js` | Ekranlar ve akış |
| `src/director.js`, `src/act.js` | Sahneyi kuran yönetmen ve hareketler |
| `src/doll.js`, `src/room.js`, `src/garden.js`, `src/props.js` | Figürler, sınıf, bahçe, eşyalar |
| `src/duvar.js`, `src/pano.css` | Etkileşimli pano |
| `src/zeka.js` | Yapay zekâya giden istekler |
| `src/kural.js` | Ad gizleme, alıntı denetimi |
| `src/kodlar.json` | Program kodları |
| `src/veri.js`, `src/anlar.js` | Uydurma sınıf ve örnek notlar |
| `testler/` | Denetim ve ekran görüntüsü betikleri |
| `belgeler/plan.md` | Kararlar ve sıra |

## Denetim

```
npm run kontrol
```

Örneklerdeki her sözün notta geçtiğini, her kodun listede olduğunu denetler.

## Gizlilik

Bu repoya gerçek çocuk bilgisi, fotoğrafı, çizimi ya da notu konmaz. Sınıf ve notların hepsi uydurmadır. Şifre ve anahtarlar da konmaz.
