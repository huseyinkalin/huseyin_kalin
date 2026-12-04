# Proje: Mini görev panosu

Hackathon. Süre 1 saat, ekip 3 kişi. Basit ve çalışan çözüm, mükemmel çözümden önemli.

## Kullanıcı
Üniversite öğrencisi: "Ödevlerim, işlerim her yere dağılmış durumda. Giriş yapayım, işlerimi 'yapılacak, yapılıyor, bitti' diye ayırayım, bir işi tek hamlede taşıyayım. Çıkıp geri girdiğimde her şey yerinde olsun. Karmaşık olmasın; ilk açışta ne yapacağımı anlayayım."

## Teknik kurallar
- Sadece HTML, CSS, JavaScript. Framework, kurulum, sunucu, veritabanı yok.
- `index.html` çift tıklayınca çalışmalı.
- Önce telefon ekranına göre tasarla. Dil Türkçe. Kod sade olsun.
- Veriler `localStorage`'da. Giriş demo girişidir, gerçek güvenlik değildir; sunumda böyle söyle.

## Özellikler
1. Giriş: kullanıcı adı + şifre. İlk girişte hesap oluşur, sonra aynı şifre istenir. Her kullanıcının panosu ayrı.
2. Görev ekleme (yeni görev "Yapılacak"a düşer).
3. Üç sütun: Yapılacak, Yapılıyor, Bitti.
4. Tek dokunuşla ileri/geri taşıma, silme.
5. Çıkış. Sayfa yenilenince veya tekrar girince her şey yerinde.

## Dosyalar ve görev paylaşımı
| Kişi | Sadece bu dosyalar | İş |
|---|---|---|
| 1 | `index.html`, `style.css` | Sayfa ve tasarım |
| 2 | `script.js` | Giriş, görev ekleme/taşıma/silme, kaydetme |
| 3 | `metinler.md` | Metinler, test, sunum notu |

## Ortak id'ler (1 ve 2. kişi)
- Ekranlar: `#giris-ekrani`, `#pano-ekrani` (`hidden` özelliğiyle aç/kapat)
- Giriş: `#giris-formu`, `#kullanici`, `#sifre`, hata yazısı `#hata`
- Pano: `#kim` (kullanıcı adı), `#cikis`, `#gorev-formu`, `#gorev`
- Listeler (`ul`): `#yapilacak`, `#yapiliyor`, `#bitti`. Boşken içinde hiçbir şey (boşluk bile) olmasın.
- Kart yapısı (`script.js` üretir; görev metnini `textContent` ile yaz):

```html
<li>
  <span>Görev metni</span>
  <div class="islemler">
    <button data-islem="geri">← Geri</button>
    <button data-islem="sil">Sil</button>
    <button data-islem="ileri">İleri →</button>
  </div>
</li>
```
İlk sütunda "geri", son sütunda "ileri" butonu üretilmez.

## GitHub kuralları
- Herkes yalnızca kendi dosyasını değiştirir.
- Küçük ve sık commit. Göndermeden önce `git pull --rebase`.
- Çakışma olursa durup ekibe sor. `--force` kullanma.

## Claude için
- Başlamadan önce kullanıcının kaçıncı kişi olduğunu sor.
- Sadece o kişinin dosyalarında çalış.
- Her adımdan sonra ne yaptığını 1-2 cümleyle, sade dille anlat.
- Yukarıda olmayan özellik ekleme.
- Son 12 dakikada yeni özellik yok, sadece hata düzeltme.
