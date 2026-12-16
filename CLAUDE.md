# Proje: Yüksel Ahşap & Bungalov tanıtım sitesi

Bu dosyayı her oturumun başında oku. Projeyi yürüten: Mahir (bilgisayar mühendisliği öğrencisi, siteyi bir yakını için yapıyor).

## Firma
- Kısa ad: **Yüksel Ahşap**. Tam ad: **Yüksel Ahşap & Bungalov**. Logo ve başlıkta tam adı, metin içinde yerine göre kısa adı kullan.
- Instagram'daki adı: "Yüksel ahşap&bungalov çatı kapatma ve teras işlemleri" (link sonra gelecek)
- Logo yok: şimdilik yazı (wordmark) logo kullan.
- Hizmet bölgesi: Marmara Bölgesi
- Tecrübe: 20 yıl. Tamamlanan proje: 100'ün üzerinde ("100+ proje").
- Garanti veriyorlar (süre ve kapsam henüz belli değil, [YER TUTUCU] bırak).
- Fiyat sitede yazmayacak: her yerde "Teklif alın / Ücretsiz keşif" yönlendirmesi.
- Standart paket veya hazır model listesi yok: projeler kişiye özel.
- Google yorumu yok: müşteri yorumu bölümü KOYMA, uydurma yorum yazma.

## Hizmetler
1. **Bungalov ev** (A-çerçeve / üçgen bungalovlar ağırlıkta)
2. **Teras kaplama** (ahşap deck, korkuluk)
3. **Çatı** (çatı iskeleti, kaplama, metal/kiremit çatı)
4. **Çatı ve teras kapatma** (pergola, teras üstü kapatma)
5. **Anahtar teslim projeler**: baştan sona her şey. Proje ve çizimden üretime, montajdan iç mekân işçiliğine kadar tek elden; müşteri anahtarı alıp taşınır.
   - Havuz ve peyzaj: şimdilik anahtar teslim kapsamında "havuz ve peyzaj düzenlemesi" olarak yaz ama
     `[DOĞRULANACAK]` ile işaretle (fotoğraflarda çok havuz var; firmanın kendisi mi yaptığı sorulacak).
   - Elektrik/tesisat gibi işleri yazma.

## Malzeme bilgisi
Gerçek bilgi henüz yok. Şimdilik sektörde yaygın olanları ÖRNEK olarak yaz ve her birini kodda ve metinde
`[ÖRNEK - DOĞRULANACAK]` ile işaretle (ör. emprenyeli çam, sarıçam, thermowood, kompozit deck, sandviç panel/trapez çatı, shingle).
Bunlar firmadan gelecek bilgiyle değiştirilecek.

## Hedef ve kitle
- Amaç: telefon ve WhatsApp ile teklif talebi toplamak. Satış/e-ticaret sitesi değil.
- Kitle: arsa/yazlık sahipleri, bahçeli ev sahipleri, bungalov kiraya vermek isteyen küçük turizm işletmeleri.
- Ziyaretçilerin çoğu Instagram'dan telefonla gelecek: **mobil öncelikli** tasarla.

## Teknik
- Astro + Tailwind, statik site, Türkçe (lang="tr").
- Sayfalar: Ana sayfa, Hizmetler (5 alt sayfa), Projeler/Galeri, Hakkımızda, İletişim.
- Görseller: kaynak/fotograflar → işlenmiş halleri src/assets altına; WebP, 400/800/1600 px, EXIF silinmiş.
- İletişim bilgileri tek yerde: src/data/firma.json (şimdilik yer tutucu).
- Yayın: Cloudflare Pages veya Netlify (ücretsiz). Alan adı sonra seçilecek.
- Tasarım için .claude/skills/frontend-design skill'ini kullan.
- Gemini CLI bu bilgisayarda kurulu (`agy` ile erişiliyor): fotoğraf değerlendirmesinde ikinci görüş için kullanılabilir.

## Fotoğraflar
- Ayrıntılı değerlendirme: kaynak/fotograf-envanteri.md
- Elimizdeki fotoğraflar bunlar, yenisi gelmeyecek. Az olan hizmetlerde (teras kaplama, çatı-teras kapatma)
  fotoğrafı tekrar kullan veya tipografi/düzenle boşluğu doldur; stok fotoğraf kullanma.
- 6, 11 ve 19 kullanılabilir (Mahir onayladı). Ancak 6 ile 9'u "önce/sonra" çifti olarak SUNMA:
  6'da zemin ve aydınlatma 9'daki gerçek hâlden farklı. 6'yı tek başına iç mekân görseli olarak kullan.
- Fotoğraflarda işçiliği değiştiren düzenleme yapma. İzin verilenler: kırpma, düzleştirme, ışık, kontrast, renk dengesi, boyutlandırma.

## Tasarım beklentisi (Mahir'in sözleriyle özet)
"Estetik ve yaratıcı bir tasarım istiyorum. Fazla yaratıcılık estetikten ödün vermesin,
estetik dursun diye de yaratıcılıktan yoksun olmasın." Sayfa sayısı az: her sayfa özenli olsun.

Bunu şöyle uygula:
- frontend-design skill'ini oku ve iki aşamalı süreci izle (önce token planı + ASCII wireframe, sonra kod).
- **Cesaret tek yerde:** Sitenin akılda kalan tek bir imza öğesi olsun, geri kalanı sakin ve disiplinli.
  Konuya dayanan aday fikirler (birini seç veya daha iyisini öner):
  - A-çerçeve bungalovun üçgen silueti (hero'da fotoğraf maskesi veya bölüm geçişlerinde yapısal motif)
  - Atölyeden teslime süreç şeridi (21 → 22 → 20 → bitmiş ev): kaydırdıkça yapının "inşa olması"
  - Ahşap kaplamanın yatay derz ritmi (tipografi/ızgara ritmine yansıtılmış)
- Renkleri fotoğraflardan türet: antrasit çatı, sıcak ahşap/vernik, akşam LED amberi, çimen yeşili, gece mavisi.
- **Kaçın:** krem zemin + terakota vurgu (ahşap konusu bunu çağırır, ama jenerik), her bölüme aynı
  fade-in animasyonu, birbirinin aynısı yuvarlak kartlar, büyük harfli küçük etiketler, 01/02/03 numaralar
  (sadece gerçekten sıralı olan süreç bölümünde kullanılabilir).
- Fotoğraflar kahraman: tasarım fotoğrafları boğmasın, çerçevelesin.

## Mobil (zorunlu, masaüstü kadar önemli)
- Önce 360-390 px genişlikte tasarla, sonra büyüt. Ziyaretçilerin çoğu Instagram'dan telefonla gelecek.
- Mobilde ekranın altında sabit, başparmakla ulaşılan "WhatsApp" ve "Ara" butonları.
- Mobil hero: 4.jpeg (dikey). Masaüstü hero: 16.jpeg veya 11.jpeg (yatay).
- Galeri mobilde kaydırılabilir; dokunma alanları en az 44 px; yatay taşma olmasın.
- İmza öğesi mobilde de çalışmalı: masaüstüne özel bir efekt mobilde sadeleşebilir ama kaybolmamalı.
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
