// Mini görev panosu – giriş, görevler, kaydetme.
// Not: Bu bir demo giriştir. Şifreler tarayıcıda düz metin saklanır, gerçek güvenlik yoktur.

var SUTUNLAR = ["yapilacak", "yapiliyor", "bitti"];

var girisEkrani = document.getElementById("giris-ekrani");
var panoEkrani = document.getElementById("pano-ekrani");
var girisFormu = document.getElementById("giris-formu");
var kullaniciKutusu = document.getElementById("kullanici");
var sifreKutusu = document.getElementById("sifre");
var hataYazisi = document.getElementById("hata");
var kimYazisi = document.getElementById("kim");
var cikisButonu = document.getElementById("cikis");
var gorevFormu = document.getElementById("gorev-formu");
var gorevKutusu = document.getElementById("gorev");

var aktifKullanici = null;
var gorevler = [];

// ---- localStorage yardımcıları ----

function oku(anahtar, varsayilan) {
  try {
    var veri = localStorage.getItem(anahtar);
    return veri ? JSON.parse(veri) : varsayilan;
  } catch (e) {
    return varsayilan;
  }
}

function yaz(anahtar, deger) {
  localStorage.setItem(anahtar, JSON.stringify(deger));
}

function gorevleriKaydet() {
  yaz("pano-gorevler-" + aktifKullanici, gorevler);
}

// ---- Ekranlar ----

function panoyuAc(ad) {
  aktifKullanici = ad;
  localStorage.setItem("pano-aktif", ad);
  gorevler = oku("pano-gorevler-" + ad, []);
  kimYazisi.textContent = ad;
  girisEkrani.hidden = true;
  panoEkrani.hidden = false;
  ciz();
  gorevKutusu.focus();
}

function girisiAc() {
  aktifKullanici = null;
  gorevler = [];
  localStorage.removeItem("pano-aktif");
  girisFormu.reset();
  hataYazisi.textContent = "";
  panoEkrani.hidden = true;
  girisEkrani.hidden = false;
}

// ---- Giriş ----

girisFormu.addEventListener("submit", function (olay) {
  olay.preventDefault();
  var ad = kullaniciKutusu.value.trim();
  var sifre = sifreKutusu.value;

  if (!ad || !sifre) {
    hataYazisi.textContent = "Kullanıcı adı ve şifre gerekli.";
    return;
  }

  var kullanicilar = oku("pano-kullanicilar", {});

  if (kullanicilar[ad] === undefined) {
    // İlk giriş: hesap oluştur
    kullanicilar[ad] = sifre;
    yaz("pano-kullanicilar", kullanicilar);
  } else if (kullanicilar[ad] !== sifre) {
    hataYazisi.textContent = "Şifre yanlış. Tekrar dene.";
    sifreKutusu.value = "";
    sifreKutusu.focus();
    return;
  }

  panoyuAc(ad);
});

cikisButonu.addEventListener("click", girisiAc);

// ---- Görev ekleme ----

gorevFormu.addEventListener("submit", function (olay) {
  olay.preventDefault();
  var metin = gorevKutusu.value.trim();
  if (!metin) return;

  gorevler.push({ id: Date.now(), metin: metin, durum: "yapilacak" });
  gorevleriKaydet();
  ciz();
  gorevKutusu.value = "";
  gorevKutusu.focus();
});

// ---- Listeleri çizme ----

function buton(islem, yazi) {
  var b = document.createElement("button");
  b.type = "button";
  b.dataset.islem = islem;
  b.textContent = yazi;
  return b;
}

function kartYap(gorev) {
  var li = document.createElement("li");
  li.dataset.id = gorev.id;

  var span = document.createElement("span");
  span.textContent = gorev.metin;
  li.appendChild(span);

  var islemler = document.createElement("div");
  islemler.className = "islemler";
  if (gorev.durum !== "yapilacak") islemler.appendChild(buton("geri", "← Geri"));
  islemler.appendChild(buton("sil", "Sil"));
  if (gorev.durum !== "bitti") islemler.appendChild(buton("ileri", "İleri →"));
  li.appendChild(islemler);

  return li;
}

function ciz() {
  SUTUNLAR.forEach(function (sutun) {
    var liste = document.getElementById(sutun);
    liste.replaceChildren(); // tamamen boşalt (boşluk bile kalmasın)
    gorevler.forEach(function (gorev) {
      if (gorev.durum === sutun) liste.appendChild(kartYap(gorev));
    });
  });
}

// ---- Taşıma ve silme (tek dinleyici) ----

panoEkrani.addEventListener("click", function (olay) {
  var b = olay.target.closest("button[data-islem]");
  if (!b) return;

  var id = Number(b.closest("li").dataset.id);
  var gorev = gorevler.find(function (g) { return g.id === id; });
  if (!gorev) return;

  var islem = b.dataset.islem;
  var sira = SUTUNLAR.indexOf(gorev.durum);

  if (islem === "ileri" && sira < SUTUNLAR.length - 1) {
    gorev.durum = SUTUNLAR[sira + 1];
  } else if (islem === "geri" && sira > 0) {
    gorev.durum = SUTUNLAR[sira - 1];
  } else if (islem === "sil") {
    gorevler = gorevler.filter(function (g) { return g.id !== id; });
  }

  gorevleriKaydet();
  ciz();
});

// ---- Açılış: önceki oturum varsa panoyu aç ----

var oncekiKullanici = localStorage.getItem("pano-aktif");
if (oncekiKullanici && oku("pano-kullanicilar", {})[oncekiKullanici] !== undefined) {
  panoyuAc(oncekiKullanici);
}
