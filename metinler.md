# Mini Görev Panosu – Metinler, Test, Sunum

## Ekrandaki metinler

| Yer | Metin |
|---|---|
| Giriş başlığı | Görev Panosu |
| Giriş açıklaması | İşlerin, sakin bir düzende. |
| Giriş notu | İlk girişte hesabın otomatik oluşur. Bilgiler yalnızca bu tarayıcıda saklanır. |
| Yanlış şifre | Şifre yanlış. Tekrar dene. |
| Pano başlığı | Merhaba, *kullanıcı adı* |
| Görev kutusu | Ne yapman gerekiyor? |
| Boş "Yapılacak" | Yukarıdan ilk işini ekle. |
| Boş diğer sütunlar | Henüz iş yok. |
| Kart butonları | ← Geri · Sil · İleri → |

## Test listesi

Sonuç: ✅ geçti, ❌ kaldı. Son test: 4 Aralık 2026, Chrome tabanlı tarayıcı (telefon boyutu 375 px dahil). 18/18 geçti.

| # | Adım | Beklenen | Sonuç |
|---|---|---|---|
| 1 | Sayfayı aç | Giriş ekranı görünür, pano gizli | ✅ |
| 2 | Yeni ad + şifre ile giriş | Hesap oluşur, pano açılır, "Merhaba, ad" yazar | ✅ |
| 3 | Panoyu ilk açış | Üç sütun boş, boş-sütun yazıları görünür, sayaçlar 0 | ✅ |
| 4 | Görev ekle | "Yapılacak"a düşer, kutu temizlenir, sayaç 1 olur | ✅ |
| 5 | Sadece boşluk yazıp Ekle | Görev eklenmez | ✅ |
| 6 | `<b>deneme</b>` yaz, ekle | Kalın olmaz, metin olduğu gibi görünür | ✅ |
| 7 | "Yapılacak"taki kart | Geri butonu yok; Sil ve İleri var | ✅ |
| 8 | İleri | Kart "Yapılıyor"a geçer; Geri, Sil, İleri var | ✅ |
| 9 | Tekrar İleri | Kart "Bitti"ye geçer; İleri butonu yok | ✅ |
| 10 | Geri | Kart bir önceki sütuna döner | ✅ |
| 11 | Sil | Kart kaybolur, sayaç azalır | ✅ |
| 12 | Sayfayı yenile | Hâlâ girişli, görevler yerinde, sayaçlar doğru | ✅ |
| 13 | Çıkış | Giriş ekranına döner, kutular boş | ✅ |
| 14 | Aynı ad + yanlış şifre | "Şifre yanlış. Tekrar dene." yazar, pano açılmaz | ✅ |
| 15 | Aynı ad + doğru şifre | Eski görevler yerinde | ✅ |
| 16 | Başka kullanıcıyla giriş | Pano boş, ilk kullanıcının görevleri görünmez | ✅ |
| 17 | Telefon ekranı (375 px) | Sütunlar alt alta, butonlar taşmıyor | ✅ |
| 18 | Uzun görev metni | Kartın dışına taşmaz, satır kayar | ✅ |

## Sunum notu (yaklaşık 2 dakika)

1. **Sorun:** Öğrencinin ödevleri ve işleri her yere dağılmış.
2. **Çözüm:** Telefonda açılan tek sayfalık bir görev panosu. Üç sütun var: Yapılacak, Yapılıyor, Bitti.
3. **Canlı gösterim:**
   - Sunumda `demo.html`'i aç: uygulama telefon ve bilgisayar çerçevesinde yan yana görünür. Üstteki **Mobil / Web / İkisi** butonlarıyla görünüm değişir; birinde yapılan değişiklik diğerine de yansır.
   - Ad ve şifreyle giriş yap (ilk girişte hesap kendiliğinden açılır).
   - "Matematik ödevi" ekle, İleri ile "Yapılıyor"a, sonra "Bitti"ye taşı.
   - Sayfayı yenile: her şey yerinde. Çıkış yap, tekrar gir: yine yerinde.
   - Başka bir adla gir: pano boş, herkesin panosu ayrı.
4. **Teknik:** Sadece HTML, CSS ve JavaScript. Kurulum, sunucu ve veritabanı yok; `index.html`'e çift tıklamak yeterli. Veriler tarayıcının `localStorage`'ında duruyor.
5. **Dürüst not:** Giriş bir **demo giriştir, gerçek güvenlik değildir.** Şifreler tarayıcıda düz metin saklanıyor ve veriler yalnızca o tarayıcıda duruyor; başka cihazda görünmüyor.
6. **Ekip:** 1. kişi sayfa ve tasarım, 2. kişi `script.js`, 3. kişi metinler, test ve sunum.
