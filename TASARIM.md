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
| bar | #2a3136 | Yüzen üst barın yüzeyi |
| kireç | #f4f2ee | Sayfa zemini |
| taş | #e9e5de | İkinci açık zemin (Projeler bölümü) |
| led | #e8a33d | Tek vurgu: ana buton, saçak çizgisi, ok ikonları, odak halkası |
| led-açık | #f2b558 | Amber butonun hover rengi |
| metin-2 | #5b6167 | Açık zeminde ikincil metin |
| sis | #a9afb5 | Koyu zeminde ikincil metin |
| açık | #d9dde0 | Koyu zeminde menü ve alt bilgi metni |
| alt bilgi | #171b1e | Footer zemini |
| alan | #f7f6f3 | Form alanı zemini (odakta beyaz) |
| alan-kenar | #d8d4cc | Form alanı kenarı (odakta amber) |

Bölüm sırası ve zeminleri: bar (antrasit) → hero (antrasit) → hizmetler (kireç) → süreç (antrasit) →
ekip (kireç) → projeler (taş) → teklif (antrasit) → footer (#171b1e). Açık-koyu sırası korunmalı.

Hizmet sayfası bölüm sırası ve zeminleri: giriş (antrasit) → neler dahil (kireç) → süreç (antrasit) →
malzemeler (kireç) → diğer hizmetler (taş) → keşif (antrasit) → footer. Örnek: /hizmetler/bungalov-ev/.
Süreç şeridi her sayfada zorunlu değil (o hizmete ait dört adımlık fotoğraf yoksa çıkar, nedeni sayfanın
başındaki yorumda yazar). Yerine:
- "Bu işten örnekler" (taş) gelirse zeminler aynen sürer: … neler dahil (kireç) → örnekler (taş) → malzemeler
  (kireç) → diğer hizmetler (taş) … Örnek: /hizmetler/teras-kaplama/.
- Hiçbir şey gelmezse iki kireç bölüm yan yana gelmesin diye malzemeler taş, diğer hizmetler kireç olur:
  giriş → neler dahil (kireç) → malzemeler (taş) → diğer hizmetler (kireç) → keşif. Örnek: /hizmetler/cati/.

Ana menüdeki sayfalar (sayfa yolu yok; hepsi keşif bölümüyle biter, "Ücretsiz keşif" → #kesif):
- Hizmetler (/hizmetler/): hizmet sayfası girişi (antrasit; h1 "İşimiz ahşap.", foto mobil 5 / geniş 19) →
  hizmet kartları (kireç; ana sayfadaki "Yaptığımız işler" bileşeni, HizmetKartlari.astro, aynı kartlar ve dizilim)
  → keşif (antrasit).
- Projeler: sayfa başlığı (antrasit) → galeri (kireç) → keşif (antrasit).
- Hakkımızda: giriş + rakam şeridi (antrasit) → nasıl çalışıyoruz (kireç) → atölye (taş) → keşif (antrasit).
- İletişim: keşif bölümü sayfanın ana içeriği (antrasit, h1) → atölye ve harita (kireç; sadece açık adres ve harita
  linki firma.json'a girilince basılır; şu an ikisi de boş, bölüm yok).

404 (src/pages/404.astro): sayfa başlığı (antrasit; h1 "Bu sayfa yok." + giriş + "Ücretsiz keşif isteyin" (amber,
/iletisim/#kesif) ve "Ana sayfaya dönün" (çizgili) butonları; butonlar mobilde de görünür) → footer. Keşif bölümü
yok; arama motorlarına kapalı (noindex).

## Tipografi
- Tek aile: Familjen Grotesk (zaten kurulu). Başlıklar 600, metin 400.
- h1: clamp(44px, 7.2vw, 80px), satır 1.04. h2: clamp(34px, 4.4vw, 52px). h3: 22px (büyük kartta 26px).
- Gövde 17px / 1.6. Giriş paragrafı 19px / 1.5, ikincil renkte.
- Başlık harf aralığı -0.022em. Başlıklarda `text-wrap: balance` (tek kelime alt satıra düşmesin).
- Satır uzunluğu en fazla 40-44 karakter (giriş paragrafları).

## Izgara ve boşluk (kesin kurallar)
- İçerik genişliği 1240 px, kenar boşluğu mobilde 20 px, masaüstünde 40 px.
- 12 sütun, sütun arası masaüstünde 32 px, mobilde 24 px. **Her öğe sütun çizgisine oturur.**
  İstisnalar (prototipte böyle, onaylı): hero altındaki rakam şeridi 4 eşit parçadır (12 sütun çizgisine bağlı
  değil; mobilde 2x2). Mobilde süreç kaydırma şeridinde kartlar arası ve projeler ızgarasında yatay aralık 16 px
  (projelerde dikey aralık 24 px). Mobil süreç şeridi kaydırılabilsin diye ekranın iki kenarına kadar uzanır
  (kenar boşluğu kadar negatif margin + aynı iç boşluk); sayfada yatay taşma yaratmaz.
- Bölüm iç boşluğu: mobil 72 px, masaüstü 128 px (üst ve alt eşit).
- Bölüm başlığı kalıbı her bölümde aynı ve sola hizalı, tek blok halinde: 40x3 px amber çizgi, 22 px boşluk,
  h2, 16 px boşluk, altında giriş paragrafı (en fazla 52 karakter satır). Başlığın SAĞINA metin veya link konmaz.
  Blok en fazla 760 px geniş. Başlık ile içerik arası mobil 40 px, masaüstü 56 px.
  "Tümünü gör" gibi linkler içeriğin altında, ortalanmış ikincil buton olarak durur.
  İstisnalar (prototipte böyle, onaylı): Ekip bölümünde bu kalıp yok (amber çizgi yok; h2 doğrudan metin
  sütununun başında). Teklif bölümünde başlık bloğu ile 3 adım arası 32 px.
- Yasak: negatif margin ile taşma, `position:absolute` ile fotoğraf bindirme, kaydırılmış sütun (bir kartın
  diğerinden aşağı başlaması), aynı satırda farklı yükseklikte fotoğraf.

## Fotoğraflar
- Köşe yarıçapı: kart, form ve tek başına duran fotoğraf 12 px; kart içindeki fotoğraf 0 (kartın köşesini kullanır).
- Kullanılan oranlar sadece: 4:3 (küçük hizmet kartı, süreç, diğer hizmetler), 16:10 (büyük hizmet kartı, tablette
  hero ve hizmet girişi), 3:2 (mobil hizmet kartı), 4:5 (projeler, ekip ve neler dahil (tablette 16:10), mobil hero ve hizmet girişi),
  7:5 (masaüstü hero ve hizmet girişi).
  Ev silueti maskesi sadece hero'da.
- Aynı satırdaki fotoğraflar aynı oranda ve aynı yükseklikte. `object-fit: cover`, gerekirse `object-position`.
- **Yakınlaştırarak kırpma:** başka hizmetin fotoğrafından bir ayrıntı (deck, saçak) gösterilecekse fotoğraf kutu
  içinde büyütülür (`scale` + aynı `transform-origin`/`object-position`; ör. teras sayfasında 4 → havuz kenarındaki
  deck). Sadece kırpmadır, işçiliği değiştirmez. `sizes` aynı katsayıyla büyütülür (`olcekliBoyut`) ki görüntü
  bulanıklaşmasın. Tablet kırpımı farklıysa `md:max-lg:` ile ayrı verilir.
- **Bir sayfada bir fotoğraf bir kez.** "Diğer hizmetler" kartlarının kapakları da sayılır (aşağıya bakın).
- Filtre ve iç çerçeve (outline) yok.
- **Gölge:** Hero'dan sonraki bütün görseller gölge üstünde durur. Açık zeminde:
  `0 1px 2px rgb(29 34 38/.06), 0 12px 28px -12px rgb(29 34 38/.24), 0 32px 64px -32px rgb(29 34 38/.30)`.
  Kartta hover: biraz daha güçlü gölge ve 3 px yukarı kalkma. Koyu zeminde kart yüzeyi #272d32, 1 px açık kenar
  ve `0 1px 2px rgb(0 0 0/.35), 0 20px 44px -18px rgb(0 0 0/.7)`. Hero görseline gölge verilmez.

## Bileşenler
- **Üst bar (yüzen bar):** bar, sayfa kenarlarından içeride ayrı bir yüzeydir.
  Dış katman: tamamen şeffaf ve tıklamayı geçirir (`pointer-events: none`; barın kendisinde `auto`).
  Üstte 14 px (mobilde 10 px) boşluk, yanlarda sayfa kenar boşluğu (40 / 20 px). Sadece yuvarlak bar görünür.
  Bar yüzeyi: zemin #2a3136, 1 px rgb(255 255 255 / .10) kenar, 16 px köşe (mobilde 14 px),
  gölge `0 10px 30px -12px rgb(0 0 0 / .7)`, genişlik içerik genişliği (1240 px), iç yatay boşluk 24 px (mobilde 16 px).
  Bar yüksekliği masaüstü 72 px, mobil 60 px. Bar alanı (üst boşlukla) 86 / 70 px.
  Bar sayfa akışında yer kaplamaz (`position: fixed`). Sayfanın en üstünde ana sayfa hero'sunun içinde durur;
  hero'nun üst boşluğu bar alanını da kapsar (137 / 93 px). Hero'su olmayan sayfalarda içerik 86 / 70 px aşağıdan başlar.
  Kaydırma davranışı:
  - 40 px'ten sonra `kaydirildi`: yüzey rgb(42 49 54 / .88) + `backdrop-filter: blur(12px)`, gölge
    `0 14px 34px -12px rgb(0 0 0 / .75)`, masaüstünde yükseklik 72 → 64 px (mobilde 60 px kalır). Geçiş 0.25 s.
  - Aşağı kaydırınca bar yukarı kayıp gizlenir (gölgesiyle birlikte ekran dışına), yukarı kaydırınca geri gelir:
    `translate`, 0.3 s. Sayfanın ilk 200 px'inde, mobil menü açıkken, bar içinde klavye odağı varken ve bağlantıyla
    bir bölüme atlayınca (#kesif gibi) gizlenmez. 6 px'ten küçük hareketler yön değiştirmez (titreme olmasın).
  - `prefers-reduced-motion`'da geçiş yok (durumlar anında değişir).
  - Bağlantıyla gidilen bölümün başlığı barın altında kalmaz: html `scroll-padding-top` 100 px (mobilde 84 px).
  Mobil menü: tam ekran koyu panel, bar onun üstünde kalır; alttaki WhatsApp/Arayın çubuğu görünür.
  Solda logo işareti + "Yüksel Ahşap" +
  altında küçük "Bungalov, çatı ve teras" ("Yüksel Ahşap" 18 px / 600, alt satır 12 px / 400, sis rengi;
  bkz. kaynak/logo/logo-secenekleri.jpg). Sağda menü ve amber "Ücretsiz keşif" butonu. Telefon bar'da YOK
  (İletişim sayfasında, keşif bölümünde, footer'da ve mobil alt çubukta var). Mobilde hamburger.
  Bulunulan sayfanın menü linki beyaz (`aria-current="page"`); hizmet alt sayfalarında "Hizmetler" de beyaz
  (`aria-current="true"`).
- **Hero:** solda (sütun 1-5) h1, giriş, iki buton (masaüstü). Sağda (sütun 6-12) ev silueti maskeli foto
  (masaüstü 11, oran 7:5, saçak %34; mobil 4, oran 4:5, saçak %44). Tablette (768-1023 px) düzen tek sütun
  kalır ama foto ilk ekranı doldurmaz, başlık ilk ekranda görünür: 11 numara, oran 16:10, masaüstüyle aynı
  saçak eğimi (saçak %38,857), kadraj `50% 10%` (baca tepeye değmesin). Saçak çizgisi SVG, viewBox oranı kutu
  oranıyla aynı (`preserveAspectRatio="none"` ve `vector-effect` KULLANMA, kesik çizgi hatası yapıyor).
  Altında 4'lü rakam şeridi: 20 yıl / 100+ / 81 il / Ücretsiz keşif (Hakkımızda'da sonuncusu "Garantili / her işte"). 4 eşit parça, arada ince dikey çizgiler.
- **Hizmet kartı:** beyaz kart (12 px köşe, gölge), üstte foto (büyük kart 16:10, küçük 4:3, mobil 3:2), altında
  28 px iç boşlukla h3 + tek cümle + "İncele" linki. Link her zaman kartın altına hizalı (`margin-top:auto`).
  Masaüstü: üstte 2 büyük (6+6), altta 3 küçük (4+4+4). Mobil: alt alta, aralarında 24 px.
  Bölüm tek bileşen (HizmetKartlari.astro): ana sayfada "Yaptığımız işler", /hizmetler/'de "Her iş ölçüye göre."
- **Süreç:** koyu kartlar (yüzey #272d32, gölge), üstte 4:3 foto, altında numara 01-04 + başlık + cümle.
  4 eşit kolon (masaüstü), mobilde yatay kaydırma (kart genişliği %78; tablette %46, iki kart görünür).
- **Ekip:** solda 4:5 foto (sütun 1-5), sağda metin (sütun 7-12), dikey ortalı. 2x2 özellik listesi, ince çizgilerle.
  Tablette (768-1023 px, tek sütun) foto 16:10 (ilk ekranı doldurmasın). Hizmet sayfalarındaki "Neler dahil" de aynı.
- **Neler dahil (NelerDahil.astro):** ekip bölümünün ızgarası (foto 1-5, metin 7-12), kireç zemin, başlık bloğu +
  2x2 özellik listesi.
- **Bu işten örnekler (Ornekler.astro):** süreç şeridi kurulamayan hizmet sayfalarında, süreç yerine. Taş zemin,
  proje ızgarasının stili (4:5, gölgeli, altında 14 px etiket). Masaüstünde 3 eşit sütun: başlık bloğu ilk
  sütunda, iki fotoğraf diğer ikisinde (proje kartıyla aynı genişlik). Mobil ve tablette başlık üstte, fotoğraflar
  2 sütun. Sadece o işi gerçekten gösteren fotoğraf konur; yoksa bölüm eklenmez.
- **Hizmet sayfası girişi (HizmetGiris.astro):** ana sayfa hero'sunun ızgarası, ev silueti ve saçak YOK.
  Koyu bölüm, üst bar içinde durur (üst boşluk 137 / 93 px, alt boşluk bölüm boşluğu 128 / 72 px).
  Solda (sütun 1-5) sayfa yolu + h1 + giriş + iki buton (masaüstü; mobilde butonlar alt çubukta).
  Sağda (sütun 6-12) 12 px köşeli, gölgesiz fotoğraf: mobil 4:5, tablet 16:10, masaüstü 7:5 (mobilde ayrı,
  dikey bir fotoğraf seçilebilir). Mobilde fotoğraf üstte, metin altta.
  Sayfa yolu h1'in üstünde: "Hizmetler / <hizmet>", 14 px, ikincil renk (sis), "Hizmetler" linkli (dokunma
  alanı 44 px), ayırıcı "/". schema.org BreadcrumbList ile işaretli (microdata; alan adı gerekmez).
- **Malzeme kartları (MalzemeKartlari.astro):** kireç zemin (süreçsiz sayfada taş), başlık bloğu, fotoğrafsız 4 kart. Kart stili hizmet
  kartı gibi (beyaz, 12 px köşe, gölge; link olmadığı için hover yok): başlık (h3) + seçenekler. Masaüstünde 4 sütun,
  mobilde 2x2 (aralık 16 px). Altında garanti satırı ("Garanti:" + firma.json). Yalnızca firmanın verdiği
  malzemeler (CLAUDE.md "Malzeme bilgisi").
- **Diğer hizmetler (DigerHizmetler.astro):** taş zemin (süreçsiz sayfada kireç), başlık bloğu, bulunulan hizmet hariç 4 küçük kart
  (hizmet kartı stili: foto 4:3 + başlık + "İncele", hover'da kalkış ve yakınlaşma). Masaüstünde 4 sütun,
  mobilde yatay kaydırma (kart genişliği %78, tablette %46; süreç gibi). Bulunulan hizmeti adresten kendisi bulur.
  Mobilde kart gölgesi kaydırma alanında kesilmesin diye bölümün alt boşluğunun 40 px'i şeridin içindedir.
  Kapağı sayfanın başka yerinde kullanılan hizmet, hizmetler.json'daki `yedekKapak` listesinden boştaki ilk
  fotoğrafı alır (sayfa kullandığı fotoğrafları `kullanilan` ile bildirir; uygun kapak yoksa derleme hata verir).
- **Projeler:** 3 sütun eşit ızgara, hepsi 4:5, gölgeli, altında küçük etiket. Mobilde 2 sütun.
  Altta ortalanmış "Tüm projeleri görün" ikincil butonu.
- **Keşif talebi (id="kesif"):** koyu bölüm. Solda (sütun 1-5) başlık bloğu + "ne olacak" 3 adımı
  (01 Formu gönderin / 02 Sizi arayalım / 03 Yerinde keşif ve teklif) + "Hemen konuşmak isterseniz: telefon".
  Sağda (sütun 7-12) beyaz form kartı (başlığı "Ücretsiz keşif talebi", 24 px): Adınız, Arsanın konumu, Ne yaptırmak istiyorsunuz (seçim), Kısa not
  (isteğe bağlı), amber "WhatsApp ile gönder" butonu. Mobilde form metnin altında, görünür.
  Form için sunucu yok: gönderince bilgiler hazır bir WhatsApp mesajına dönüştürülüp wa.me linki açılır
  (numara firma.json'dan). Bu yüzden KVKK/veritabanı gerekmez; ziyaretçi mesajı WhatsApp'ta görüp gönderir.
  Bileşen tek olsun (KesifFormu.astro, bölüm KesifBolumu.astro); hizmet sayfalarında ve İletişim sayfasında da
  aynısı kullanılır. Hizmet sayfasında formda o hizmet baştan seçili gelir. İletişim sayfasında sayfanın ilk
  bölümüdür: başlık h1 ("Ücretsiz keşif isteyin.", hero tipografisi, saçak çizgisi yok), 3 adım yerine iletişim listesi.
- **Sayfa başlığı (SayfaBasligi.astro):** fotoğrafsız koyu bölüm, üst bar içinde; hero'nun metin sütunu (1-7):
  h1 + giriş (+ isteğe bağlı butonlar, 404'teki gibi). Sayfanın asıl görseli altındaki içerik olduğunda (Projeler, 404).
- **Galeri (Galeri.astro, veri src/data/galeri.json):** filtre çipleri + proje ızgarası (4:5, gölgeli, 14 px etiket;
  1280 px ve üstü 4, 1024-1279 px 3, mobil ve tablet 2 sütun; hover'da %3 yakınlaşma) + büyük görüntü.
  Çip: 44 px yükseklik, tam yuvarlak, beyaz zemin + ince çizgi; seçili çip antrasit zemin, beyaz yazı. Her çipte
  fotoğraf sayısı. Mobil ve tablette yatay kaydırılır (kenara taşar), masaüstünde sığmazsa alt satıra geçer.
  Seçili filtre adreste (?hizmet=<slug>). Bir fotoğraf birden fazla filtrede olabilir.
  Kart altındaki ve büyük görüntüdeki açıklama SADECE hizmet adı (yer, yıl, ölçü, müşteri adı yazılmaz).
  Büyük görüntü: tam ekran antrasit <dialog>; fotoğraf ekrana sığar (kendi boyutundan büyümez), 12 px köşe;
  altta önceki / hizmet adı + "3 / 9" / sonraki, sağ üstte kapat (48 px yuvarlak butonlar). Sadece seçili
  filtredeki kareler arasında ←/→, parmakla kaydırma ve butonlarla gezilir, sondan başa döner. Esc, kapat ya da
  fotoğrafın dışına dokunmak kapatır; odak en son bakılan kareye döner. Geçiş animasyonu yok.
  Gerekirse büyük görüntüde kırpma (galeri.json buyukKirp; 14: alttaki inşaat artığı dışarıda, 16:9).
- **Rakam şeridi (RakamSeridi.astro):** ana sayfa hero'su ve Hakkımızda girişi (HizmetGiris rakamlar ile).
- **İletişim listesi (IletisimListesi.astro):** İletişim sayfasında keşif bölümünün solunda (form sağda; mobilde
  başlık → form → liste). Telefon, WhatsApp, Instagram (linkli), hizmet bölgesi, çalışma saatleri; 14 px etiket +
  18 px değer, ince çizgilerle ayrılmış satırlar (≥44 px). E-posta ve adres yok.
- **Mobil alt çubuk:** WhatsApp (amber) + Arayın, ekranın altında sabit.
- **Alt bilgi:** #171b1e zemin. Masaüstünde marka (sütun 1-5) + Hizmetler (2) + Sayfalar (2) + İletişim (3) = 12;
  mobilde marka tam genişlik, kolonlar 6+6. En altta ince çizgiyle ayrılmış © satırı (resmi ad: Yüksel Ahşap Bungalov).
  Linklerin dokunma alanı 44 px (24 px satır + üstte/altta 10 px); başlık altı ve sütun sonu boşlukları değişmedi.
  "Hizmetler" sütun başlığı /hizmetler/'e linktir: görünüm başlıkla aynı (hover'da alt çizgi), dokunma alanı 44 px.
- **Yer tutucu etiketi:** Faz 7'de bütün bilgiler geldi; etiket, `.yer-tutucu` sınıfı ve renkleri kaldırıldı.
  Yeniden gerekirse: metnin içinde küçük satır içi etiket (zemin #fbe9c8, metin #7a4b0a, 0.9em, 0 4px iç boşluk,
  3 px köşe); dar sütunda `inline-block`.

## "Ücretsiz keşif" butonlarının gittiği yer
- Sayfada keşif bölümü (`id="kesif"`) varsa: aynı sayfadaki `#kesif` bölümüne kaydırır (ana sayfa, hizmet sayfaları).
- Yoksa: `/iletisim/#kesif`. (Kodda: BaseLayout'a `kesifBolumu` verilir, üst bar buna göre seçer.)
- "WhatsApp'tan yazın" butonları formsuz, doğrudan hazır mesajlı wa.me linkidir (hizmet sayfası girişinde mesaj
  o hizmete göre); "Arayın" ise tel: linki.

## Hareket
- Sadece hero'daki saçak çizgisi açılışta bir kez çizilir (1.3 s). Kart fotoğrafına hover'da %3 yakınlaşma.
- Kaydırmayla beliren animasyon yok (tek istisna: üst barın gizlenme / kaydırıldı geçişleri, bkz. "Üst bar").
  `prefers-reduced-motion`'a uy.

## Kontrol listesi (her sayfa bitince)
1. 1440 ve 390 px'te ekran görüntüsü al, prototip görüntüleriyle yan yana karşılaştır.
2. Yatay taşma yok (`scrollWidth` = pencere genişliği).
3. Aynı satırdaki kartların başlıkları ve linkleri aynı hizada.
4. Hiçbir bölümde yarısı boş kalan alan yok.
5. Yeni süs öğesi eklenmedi (bu dosyada olmayan hiçbir dekor yok).
