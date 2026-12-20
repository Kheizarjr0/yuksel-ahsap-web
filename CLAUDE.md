# Proje: Yüksel Ahşap & Bungalov tanıtım sitesi

Bu dosyayı her oturumun başında oku. Projeyi yürüten: Mahir (bilgisayar mühendisliği öğrencisi, siteyi bir yakını için yapıyor).

## Firma
- Kısa ad: **Yüksel Ahşap**. Tam ad: **Yüksel Ahşap & Bungalov**. Logo ve başlıkta tam adı, metin içinde yerine göre kısa adı kullan.
  Resmi ad: **Yüksel Ahşap Bungalov** (yalnızca künye, schema ve alt bilgideki © satırında).
- Bilgiler firma sahibinden geldi (Faz 7); hepsi src/data/firma.json'da. Burada olmayanı uydurma.
- Telefon ve WhatsApp aynı: 0543 865 98 66 (tel:+905438659866, wa.me/905438659866).
- Instagram: @yukselahsapbungalov (https://www.instagram.com/yukselahsapbungalov).
- E-posta yok, açık adres yok: e-posta ve adres satırı koyma. Harita bölümü adres gelene kadar basılmaz.
- Çalışma: her gün açık ("Haftanın 7 günü", schema'da Mo-Su).
- Logo yok: şimdilik yazı (wordmark) logo kullan.
- Hizmet bölgesi: Marmara merkezli, Türkiye'nin her iline gidiyor ("81 il"; schema'da areaServed Türkiye).
- Keşif 81 ilin hepsinde ücretsiz (firma doğruladı): bunu öne çıkar.
- Tecrübe: 20 yıl. Tamamlanan proje: 100'ün üzerinde ("100+ proje").
- Garanti: her iş garantili, süre işin türüne göre belirleniyor. Sayı yazma.
- Teslim süresi: bungalov ve anahtar teslimde ortalama 40-60 gün. Başka hizmette süre yazma.
- Firma sahibi her işin başında bizzat bulunuyor ("aynı ekip" / "tek elden" cümleleri buna dayanır).
- Müşteri evlerinin fotoğrafları için izin var.
- Fiyat sitede yazmayacak: her yerde "Teklif alın / Ücretsiz keşif" yönlendirmesi.
- Standart paket veya hazır model listesi yok: projeler kişiye özel.
- Google yorumu yok: müşteri yorumu bölümü KOYMA, uydurma yorum yazma.

## Hizmetler
1. **Bungalov ev** (A-çerçeve / üçgen bungalovlar ağırlıkta)
2. **Teras kaplama** (lambri kaplama, korkuluk)
3. **Çatı** (çatı iskeleti, kaplama, trapez/kenet sac örtü)
4. **Çatı ve teras kapatma** (pergola, teras üstü kapatma)
5. **Anahtar teslim projeler**: baştan sona her şey. Proje ve çizimden üretime, montajdan iç mekân işçiliğine kadar tek elden; müşteri anahtarı alıp taşınır.
   - Havuz ve peyzaj: havuzu firma kendisi, peyzajı kendi ekibi yapıyor (Faz 7'de doğrulandı).
   - Elektrik/tesisat gibi işleri yazma.

## Malzeme bilgisi
Firmadan geldi (Faz 7). Yalnızca bunları yaz; başka malzeme (shingle, kiremit, thermowood, kompozit, polikarbonat...) ekleme.
- Bungalov iskeleti: sarı çam. Yalnızca bungalov için kesin: anahtar teslimde iskelet ahşabı müşteriye göre seçiliyor;
  bungalovdan bahsetmeyen genel metinlerde "ahşap iskelet" yaz.
- Dış kaplama: çam (müşterinin isteğine göre değişebilir).
- Çatı kaplaması: trapez sac veya kenet sac.
- Teras kaplama: ladin veya sarı çam lambri.
- Ahşap yüzeyler vernikle korunuyor (marka ya da kat sayısı yazma).

## Hedef ve kitle
- Amaç: telefon ve WhatsApp ile teklif talebi toplamak. Satış/e-ticaret sitesi değil.
- Kitle: arsa/yazlık sahipleri, bahçeli ev sahipleri, bungalov kiraya vermek isteyen küçük turizm işletmeleri.
- Ziyaretçilerin çoğu Instagram'dan telefonla gelecek: **mobil öncelikli** tasarla.

## Teknik
- Astro + Tailwind, statik site, Türkçe (lang="tr").
- Sayfalar: Ana sayfa, Hizmetler (5 alt sayfa), Projeler/Galeri, Hakkımızda, İletişim.
- Görseller: kaynak/fotograflar → işlenmiş halleri src/assets altına; WebP, 400/800/1600 px, EXIF silinmiş.
- Testler: `npm run test` (derler; dist üzerinde statik kontroller, sonra kendi açtığı önizleme sunucusunda tarayıcı
  testleri; dosyalar scripts/test/). Her değişiklikten sonra çalıştır; yeni kural gelince testine de ekle.
- İletişim bilgileri tek yerde: src/data/firma.json (şimdilik yer tutucu).
- Yayın: Cloudflare Pages veya Netlify (ücretsiz). Alan adı sonra seçilecek.
- Gemini CLI bu bilgisayarda kurulu (`agy` ile erişiliyor): fotoğraf değerlendirmesinde ikinci görüş için kullanılabilir.

## Fotoğraflar
- Ayrıntılı değerlendirme: kaynak/fotograf-envanteri.md
- Elimizdeki fotoğraflar bunlar, yenisi gelmeyecek. Az olan hizmetlerde (teras kaplama, çatı-teras kapatma)
  fotoğrafı tekrar kullan veya tipografi/düzenle boşluğu doldur; stok fotoğraf kullanma.
- 6, 11 ve 19 kullanılabilir (Mahir onayladı). Ancak 6 ile 9'u "önce/sonra" çifti olarak SUNMA:
  6'da zemin ve aydınlatma 9'daki gerçek hâlden farklı. 6'yı tek başına iç mekân görseli olarak kullan.
- Fotoğraflarda işçiliği değiştiren düzenleme yapma. İzin verilenler: kırpma, düzleştirme, ışık, kontrast, renk dengesi, boyutlandırma.

## Tasarım
**Tek kaynak: TASARIM.md.** Görsel referans: kaynak/prototip/ana-sayfa.html. Ana sayfa prototipe birebir uymalı.
Mahir'in beklentisi: "Estetik ve yaratıcı olsun; yaratıcılık estetikten ödün vermesin."
Bu projede bunun anlamı: düzen kusursuz (12 sütun, eşit oranlar, sabit boşluklar), karakter tek yerde
(ev silueti + amber saçak). Kendi başına yeni süs, asimetri, taşan veya üst üste binen öğe ekleme.
Önceki "Mavi saat" tasarımı reddedildi; Omurga, derz deseni, levha/vida, kaydırılmış ızgara kullanılmayacak.

## Mobil (zorunlu, masaüstü kadar önemli)
- Önce 360-390 px genişlikte tasarla, sonra büyüt. Ziyaretçilerin çoğu Instagram'dan telefonla gelecek.
- Mobilde ekranın altında sabit, başparmakla ulaşılan "WhatsApp" ve "Ara" butonları.
- Mobil hero: 4.jpeg (dikey). Masaüstü hero: 11.jpeg.
- Galeri mobilde kaydırılabilir; dokunma alanları en az 44 px; yatay taşma olmasın.
- Her sayfayı 390 px ve 1440 px genişlikte ekran görüntüsü alarak kontrol et.
- prefers-reduced-motion'a uy; klavye odağı görünür olsun.

## Kurallar
- Bilmediğin bilgiyi uydurma; `[YER TUTUCU: ...]` bırak.
- Her büyük adımdan sonra kısa özet ver, Mahir'in onayını bekle.
- Mahir'e Türkçe yaz.
- **Commit'leri sen at:** Her faz veya sayfa tamamlanıp Mahir onayladığında `git add -A` ve kısa, Türkçe bir mesajla (ör. "Faz 1: Astro iskeleti") commit at. Mahir'e sorma, sadece "commit attım" de. Her commit'ten sonra push et (`git push`; remote: GitHub'daki private `yuksel-ahsap-web` reposu).

## Tamamlanan fazlar
- [x] Faz 0: Klasör yapısı, CLAUDE.md, fotoğraf envanteri (claude.ai sohbetinde yapıldı)
- [x] Faz 1: Astro 7 + Tailwind 4 iskeleti, tüm sayfalar boş, src/data/firma.json yer tutucu
- [x] Faz 2: Fotoğraf işleme (`npm run fotograf`, ayarlar scripts/fotograf-ayarlari.mjs). 23 fotoğraf → src/assets/projeler/<klasor>/<no>-<genislik>.webp.
  Notlar: 14'teki inşaat artığı tam temizlenemedi (sadece galeride küçük kullan); 7 zayıf (süreçte küçük);
  15 hafif bulanık (büyük basma). 1600'den dar orijinaller büyütülmedi (en büyük sürüm = orijinal genişlik).
- [x] Faz 3b: Yön B prototipten ana sayfa ve kabuk (Header, Footer, MobilBar, BaseLayout, global.css).
  Karşılaştırma: `npm run ekran` + `npm run karsilastir` → ekran/karsilastirma.jpg.
- [x] Faz 3c: Logo (ince işaret, `npm run logo` ile favicon/apple-touch/Instagram görseli) ve yüzen üst bar
  (kaydırınca saydamlaşır, aşağı kaydırınca gizlenir; ayrıntı TASARIM.md "Üst bar").
- [x] Faz 4: Beş hizmet sayfası (ortak bileşenler: HizmetGiris, NelerDahil, SurecSeridi, Ornekler, MalzemeKartlari,
  DigerHizmetler, KesifBolumu). Bir sayfada bir fotoğraf bir kez (DigerHizmetler yedek kapak seçer).
  Karşılaştırma: `npm run karsilastir:hizmet` → ekran/hizmet-sayfalari.jpg (Faz 7'den beri 5 sayfa).
- [x] Faz 5: Projeler (galeri: filtre çipleri + lightbox, veri src/data/galeri.json; 7, 9, 17 galeride yok),
  Hakkımızda, İletişim (harita bölümü adres ve harita linki gelene kadar basılmaz).
  Karşılaştırma: `npm run karsilastir:faz5` → ekran/faz5-sayfalari.jpg (390, 768, 1440).
- [x] Faz 7: Firma sahibinin cevapları. firma.json dolu; bütün [YER TUTUCU] / [ÖRNEK] / [DOĞRULANACAK] işaretleri
  ve yer tutucu mekanizması kaldırıldı; LocalBusiness schema (BaseLayout); metinler yeniden yazıldı.
  Projeler ızgarası 1280 px ve üstünde 4 sütun.
- [x] Hizmetler sayfası (/hizmetler/: hizmet girişi + ana sayfanın kart bileşeni HizmetKartlari + keşif), tasarımlı 404,
  üst barda alt sayfada "Hizmetler" aktif, alt bilgide "Hizmetler" başlığı linkli. İç link testi: scripts/test/linkler.mjs.
  Sitemap yok: alan adı seçilince @astrojs/sitemap eklenecek (astro.config'e `site` gerekiyor).
