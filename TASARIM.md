# Tasarım kuralları (Yön B: "Antrasit ve kireç")

Bu dosya tasarımın tek kaynağıdır. CLAUDE.md'deki eski "Yön A / Mavi saat" kararları geçersizdir.
Görsel referans: `kaynak/prototip/ana-sayfa.html` (tarayıcıda aç). Ana sayfa bu prototipe birebir uymalı.
Prototipin ekran görüntüleri: `kaynak/prototip/ekran-1440.jpg`, `kaynak/prototip/ekran-390.jpg`.

## Neden değişti
Önceki tasarımda yaratıcılık hizayı bozarak arandı: kaydırılmış sütunlar, üst üste binen fotoğraflar,
eşit olmayan ızgara, sayfa boyunca omurga çizgisi, derz deseni. Sonuç dağınık ve boş göründü.
Yeni ilke: **Düzen kusursuz, karakter tek yerde.** Karakter = hero'daki ev silueti ve amber saçak çizgisi.
Ev silueti SADECE hero'da kullanılır, başka hiçbir yerde tekrar edilmez (Mahir istemedi).

## Renkler
| Ad | Hex | Kullanım |
|---|---|---|
| antrasit | #1d2226 | Üst bar, hero, süreç, teklif bölümleri; açık zeminde metin |
| antrasit-2 | #272d32 | Koyu bölüm içinde yüzey |
| kireç | #f4f2ee | Sayfa zemini |
| taş | #e9e5de | İkinci açık zemin (Projeler bölümü) |
| led | #e8a33d | Tek vurgu: ana buton, saçak çizgisi, ok ikonları, odak halkası |
| metin-2 | #5b6167 | Açık zeminde ikincil metin |
| sis | #a9afb5 | Koyu zeminde ikincil metin |
| alt bilgi | #171b1e | Footer zemini |

Bölüm sırası ve zeminleri: bar (antrasit) → hero (antrasit) → hizmetler (kireç) → süreç (antrasit) →
ekip (kireç) → projeler (taş) → teklif (antrasit) → footer (#171b1e). Açık-koyu sırası korunmalı.

## Tipografi
- Tek aile: Familjen Grotesk (zaten kurulu). Başlıklar 600, metin 400.
- h1: clamp(44px, 7.2vw, 80px), satır 1.04. h2: clamp(34px, 4.4vw, 52px). h3: 22px (büyük kartta 26px).
- Gövde 17px / 1.6. Giriş paragrafı 19px / 1.5, ikincil renkte.
- Başlık harf aralığı -0.022em. Başlıklarda `text-wrap: balance` (tek kelime alt satıra düşmesin).
- Satır uzunluğu en fazla 40-44 karakter (giriş paragrafları).

## Izgara ve boşluk (kesin kurallar)
- İçerik genişliği 1240 px, kenar boşluğu mobilde 20 px, masaüstünde 40 px.
- 12 sütun, sütun arası masaüstünde 32 px, mobilde 24 px. **Her öğe sütun çizgisine oturur.**
- Bölüm iç boşluğu: mobil 72 px, masaüstü 128 px (üst ve alt eşit).
- Bölüm başlığı kalıbı her bölümde aynı ve sola hizalı, tek blok halinde: 40x3 px amber çizgi, 22 px boşluk,
  h2, 16 px boşluk, altında giriş paragrafı (en fazla 52 karakter satır). Başlığın SAĞINA metin veya link konmaz.
  Blok en fazla 760 px geniş. Başlık ile içerik arası mobil 40 px, masaüstü 56 px.
  "Tümünü gör" gibi linkler içeriğin altında, ortalanmış ikincil buton olarak durur.
- Yasak: negatif margin ile taşma, `position:absolute` ile fotoğraf bindirme, kaydırılmış sütun (bir kartın
  diğerinden aşağı başlaması), aynı satırda farklı yükseklikte fotoğraf.

## Fotoğraflar
- Köşe yarıçapı: kart, form ve tek başına duran fotoğraf 12 px; kart içindeki fotoğraf 0 (kartın köşesini kullanır).
- Kullanılan oranlar sadece: 4:3 (hizmet ve süreç), 3:2 (mobil hizmet kartı), 4:5 (projeler, ekip).
  Hero ve teklif: ev silueti maskesi.
- Aynı satırdaki fotoğraflar aynı oranda ve aynı yükseklikte. `object-fit: cover`, gerekirse `object-position`.
- Filtre ve iç çerçeve (outline) yok.
- **Gölge:** Hero'dan sonraki bütün görseller gölge üstünde durur. Açık zeminde:
  `0 1px 2px rgb(29 34 38/.06), 0 12px 28px -12px rgb(29 34 38/.24), 0 32px 64px -32px rgb(29 34 38/.30)`.
  Kartta hover: biraz daha güçlü gölge ve 3 px yukarı kalkma. Koyu zeminde kart yüzeyi #272d32, 1 px açık kenar
  ve `0 1px 2px rgb(0 0 0/.35), 0 20px 44px -18px rgb(0 0 0/.7)`. Hero görseline gölge verilmez.

## Bileşenler
- **Üst bar:** antrasit, sabit (sticky), mobil 64 px, masaüstü 80 px. Solda logo işareti + "Yüksel Ahşap" +
  altında küçük "Bungalov, çatı ve teras". Sağda menü ve amber "Ücretsiz keşif" butonu. Telefon bar'da YOK
  (İletişim sayfasında, keşif bölümünde, footer'da ve mobil alt çubukta var). Mobilde hamburger.
- **Hero:** solda (sütun 1-5) h1, giriş, iki buton (masaüstü). Sağda (sütun 6-12) ev silueti maskeli foto
  (masaüstü 11, oran 7:5, saçak %34; mobil 4, oran 4:5, saçak %44). Saçak çizgisi SVG, viewBox oranı kutu
  oranıyla aynı (`preserveAspectRatio="none"` ve `vector-effect` KULLANMA, kesik çizgi hatası yapıyor).
  Altında 4'lü rakam şeridi: 20 yıl / 100+ / Marmara / Ücretsiz keşif. Arada ince dikey çizgiler.
- **Hizmet kartı:** beyaz kart (12 px köşe, gölge), üstte foto (büyük kart 16:10, küçük 4:3, mobil 3:2), altında
  28 px iç boşlukla h3 + tek cümle + "İncele" linki. Link her zaman kartın altına hizalı (`margin-top:auto`).
  Masaüstü: üstte 2 büyük (6+6), altta 3 küçük (4+4+4). Mobil: alt alta, aralarında 24 px.
- **Süreç:** koyu kartlar (yüzey #272d32, gölge), üstte 4:3 foto, altında numara 01-04 + başlık + cümle.
  4 eşit kolon (masaüstü), mobilde yatay kaydırma (kart genişliği %78).
- **Ekip:** solda 4:5 foto (sütun 1-5), sağda metin (sütun 7-12), dikey ortalı. 2x2 özellik listesi, ince çizgilerle.
- **Projeler:** 3 sütun eşit ızgara, hepsi 4:5, gölgeli, altında küçük etiket. Mobilde 2 sütun.
  Altta ortalanmış "Tüm projeleri görün" ikincil butonu.
- **Keşif talebi (id="kesif"):** koyu bölüm. Solda (sütun 1-5) başlık bloğu + "ne olacak" 3 adımı
  (01 Formu gönderin / 02 Sizi arayalım / 03 Yerinde keşif ve teklif) + "Hemen konuşmak isterseniz: telefon".
  Sağda (sütun 7-12) beyaz form kartı: Adınız, Arsanın konumu, Ne yaptırmak istiyorsunuz (seçim), Kısa not
  (isteğe bağlı), amber "WhatsApp ile gönder" butonu. Mobilde form metnin altında, görünür.
  Form için sunucu yok: gönderince bilgiler hazır bir WhatsApp mesajına dönüştürülüp wa.me linki açılır
  (numara firma.json'dan). Bu yüzden KVKK/veritabanı gerekmez; ziyaretçi mesajı WhatsApp'ta görüp gönderir.
  Bileşen tek olsun (KesifFormu.astro); İletişim sayfasında da aynısı kullanılır.
- **Mobil alt çubuk:** WhatsApp (amber) + Arayın, ekranın altında sabit.

## "Ücretsiz keşif" butonlarının gittiği yer
- Ana sayfada: aynı sayfadaki `#kesif` bölümüne kaydırır.
- Diğer bütün sayfalarda: `/iletisim/#kesif`.
- "WhatsApp'tan yazın" butonları formsuz, doğrudan hazır mesajlı wa.me linkidir; "Arayın" ise tel: linki.

## Hareket
- Sadece hero'daki saçak çizgisi açılışta bir kez çizilir (1.3 s). Kart fotoğrafına hover'da %3 yakınlaşma.
- Kaydırmayla beliren animasyon yok. `prefers-reduced-motion`'a uy.

## Kontrol listesi (her sayfa bitince)
1. 1440 ve 390 px'te ekran görüntüsü al, prototip görüntüleriyle yan yana karşılaştır.
2. Yatay taşma yok (`scrollWidth` = pencere genişliği).
3. Aynı satırdaki kartların başlıkları ve linkleri aynı hizada.
4. Hiçbir bölümde yarısı boş kalan alan yok.
5. Yeni süs öğesi eklenmedi (bu dosyada olmayan hiçbir dekor yok).
