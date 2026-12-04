# Proje: Elif Hanım için tek sayfa site

Hackathon. Toplam süre 50 dakika, ekip 3 kişi. Basit ve çalışan çözüm, mükemmel çözümden önemli.

## Müşteri
"Ben Elif, iç mimarım. Evleri baştan sona, anahtar teslim yeniliyoruz. İnsanlar işimizi görmeden bize güvenmiyor. Sitede önceki işlerimizi görsünler, keşif randevusu alabilsinler. Şık dursun ama lüks mağaza gibi değil, ulaşılabilir."

## Amaç
İşi göster → güven ver → keşif randevusu aldır.

## Teknik kurallar
- Sadece HTML, CSS, JavaScript. Framework, kurulum, sunucu, veritabanı yok.
- `index.html` çift tıklayınca çalışmalı.
- Önce telefon ekranına göre tasarla.
- Dil Türkçe. Kod sade olsun.

## Bölümler (sırayla, parantez içi id)
1. Giriş (`#giris`): büyük fotoğraf, "Evinizi baştan sona, anahtar teslim yeniliyoruz", "Keşif Randevusu Al" butonu
2. Önce / Sonra (`#once-sonra`): kaydırmalı karşılaştırma. En önemli özellik.
3. Projeler (`#projeler`): 3 kart (oda tipi, m², süre)
4. Süreç (`#surec`): Keşif → Tasarım → Uygulama → Anahtar teslim
5. Hakkımızda (`#hakkimizda`): Elif Hanım'ın kısa tanıtımı
6. Randevu (`#randevu`): ad, semt, ev tipi, uygun gün. "Gönder" hazır WhatsApp mesajı açar (`https://wa.me/<numara>?text=...`)

## Tasarım
- Krem zemin (#F7F3EC), koyu gri yazı (#2B2B2B), vurgu kiremit (#B5543A)
- Sade, sıcak, samimi. Bol boşluk, büyük fotoğraf, az animasyon.

## İçerik kuralları
- Sahte müşteri yorumu, ödül veya sayı ("500+ müşteri") yazma.
- Proje bilgileri ve fotoğraflar örnektir, sitede "temsili" yaz.
- Gerçek numara yok: `script.js` başında `const TELEFON = "905XXXXXXXXX";` olsun.
- Fotoğraflar Unsplash veya Pexels'tan.

## Dosyalar ve görev paylaşımı
| Kişi | Sadece bu dosyalar | İş |
|---|---|---|
| 1 | `index.html`, `style.css` | Sayfa ve tasarım |
| 2 | `script.js`, `gorseller/` | Önce/sonra kaydırıcı, form, fotoğraflar |
| 3 | `metinler.md` | Tüm metinler, test, sunum notu |

Görsel adları: `giris.jpg`, `once.jpg`, `sonra.jpg`, `proje1.jpg`, `proje2.jpg`, `proje3.jpg`, `elif.jpg`

Ortak id'ler: kaydırıcı `#kaydirici`, form `#randevu-formu`, alanlar `#ad`, `#semt`, `#ev-tipi`, `#gun`

## GitHub kuralları
- İlk iskeleti 1. kişi kurar ve gönderir, diğerleri sonra çeker.
- Herkes yalnızca kendi dosyasını değiştirir.
- Küçük ve sık commit. Göndermeden önce `git pull --rebase`.
- Çakışma olursa durup ekibe sor. `--force` kullanma.

## Claude için
- Başlamadan önce kullanıcının kaçıncı kişi olduğunu sor.
- Sadece o kişinin dosyalarında çalış.
- Her adımdan sonra ne yaptığını 1-2 cümleyle, sade dille anlat.
- Yukarıda olmayan özellik ekleme.
- 38. dakikadan sonra yeni özellik yok, sadece hata düzeltme.
