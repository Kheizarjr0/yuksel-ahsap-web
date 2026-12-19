# VS Code'da Claude Code'a yazılacak prompt'lar

Her fazı sırayla yap. Bir faz bitip sonucu beğenince terminalde commit at:
`git add -A && git commit -m "Faz X tamam"`

---

## Faz 1: Proje iskeleti
```
CLAUDE.md'yi ve kaynak/fotograf-envanteri.md'yi oku. kaynak/skill/frontend-design
klasörünü .claude/skills/frontend-design altına taşı. Bu klasörde git'i başlat
(.gitignore'a node_modules, dist ve .astro ekle). Astro + Tailwind ile projeyi kur.
Tüm sayfaları ve 5 hizmet alt sayfasını boş iskelet olarak oluştur,
src/data/firma.json içine iletişim alanlarını yer tutucu olarak koy.
Henüz tasarım yapma. Bitince klasör yapısını ve dev sunucusunu nasıl açacağımı anlat.
```
Kontrol: `npm run dev` → tarayıcıda http://localhost:4321 açılıyor mu?

## Faz 2: Fotoğraf işleme
```
kaynak/fotograf-envanteri.md'deki notlara göre fotoğrafları işleyen bir script yaz
(sharp veya Python Pillow). Orijinallere dokunma. Envanterde "düzeltme gereken"
diye geçenlere sadece kırpma, düzleştirme, ışık ve renk düzeltmesi uygula.
kontrol-edilecek klasörüne dokunma. 400/800/1600 px WebP sürümlerini
src/assets/projeler/<hizmet>/ altına üret. Önce 5, 12 ve 15 numarada dene,
önce/sonra karşılaştırmasını yan yana tek görselde göster.
```
İkinci görüş istersen:
```
agy ile Gemini'ye işlenmiş 5, 12 ve 15 numaralı fotoğrafları gösterip doğal görünüp
görünmediğini, aşırı düzenleme olup olmadığını sor; cevabını bana özetle.
```

## Faz 3: Tasarım yönü ve ana sayfa
```
frontend-design skill'ini oku. CLAUDE.md'deki "Tasarım beklentisi" ve "Mobil"
bölümlerine göre 2 farklı tasarım yönü öner. Her biri için: renk paleti (hex),
yazı tipleri, imza öğesi, ana sayfanın mobil (390 px) ve masaüstü ASCII
wireframe'i. Sonra her iki planı jenerik bir ahşap/inşaat sitesine benzeyip
benzemediğine göre eleştir ve revize et. Henüz kod yazma, ben seçeyim.
```
Seçince:
```
[A/B] yönüyle ana sayfayı yap. Bitince 390 px ve 1440 px genişlikte ekran
görüntüsü alıp kendin incele, gördüğün sorunları düzelt, sonra bana göster.
```
Kontrol: telefondan da bak → `npm run dev -- --host` yaz, terminalde çıkan
"Network" adresini aynı Wi-Fi'daki telefonda aç.

## Faz 3b: Yeni tasarıma geçiş (Yön B, prototipten)
```
CLAUDE.md'yi ve TASARIM.md'yi baştan oku; eski tasarım kararları geçersiz.
kaynak/prototip/ana-sayfa.html dosyası onaylanmış ana sayfa prototipi; ekran görüntüleri
kaynak/prototip/ekran-1440.jpg ve ekran-390.jpg.

1. .claude/skills/frontend-design klasörünü kaynak/skill-arsiv/ altına taşı (bu projede kullanmıyoruz).
2. Ana sayfayı ve kabuğu (Header, Footer, MobilBar, BaseLayout, global.css) prototipe BİREBİR uyacak
   şekilde Astro + Tailwind'e çevir. Renk, boşluk, ızgara, oranlar TASARIM.md'deki değerler.
   Fotoğraflar mevcut Foto bileşeniyle responsive kalsın ama filtre ve outline kaldırılsın.
3. Omurga.astro, Surec.astro, SacakFoto.astro ve kullanılmayan stilleri sil ya da prototipe göre yeniden yaz.
   Derz deseni, levha, vida, kaydırılmış/taşan öğe kalmasın.
4. Prototipte olmayan hiçbir süs veya "yaratıcı" ekleme yapma. Bir şey prototipte yanlış görünüyorsa
   önce bana söyle, kendin değiştirme.
5. Bitince npm run ekran ile 1440 ve 390 px görüntü al, prototip görüntüleriyle yan yana tek bir
   karşılaştırma görseli üret (ekran/karsilastirma.jpg), farkları listele ve düzelt. TASARIM.md'deki
   kontrol listesini tek tek işaretle. Sonra bana göster, commit'i onayımdan sonra at.
```

## Faz 3c: Logo (SVG hazır, claude.ai'de çizildi)
```
Logo hazır, Mahir İNCE sürümü seçti: kaynak/logo/isaret-ince.svg (açık zemin) ve isaret-ince-koyu-zemin.svg
(koyu zemin). Önizleme: kaynak/logo/logo-secenekleri.jpg. İşaretin geometrisini DEĞİŞTİRME.
1. Geçici logo işaretini üst barda, footer'da ve mobil menüde bu işaretle değiştir (koyu zemin sürümü).
   Yazı kısmı SVG değil, sitenin fontuyla metin: "Yüksel Ahşap" (600) ve altında
   "Bungalov, çatı ve teras" (400, küçük, ikincil renk). İşaret yüksekliği iki satırın toplam yüksekliği kadar.
2. Favicon: koyu antrasit yuvarlak kare içinde açık işaret (ince sürüm; 16 px'te okunmuyorsa yalnız favicon için isaret-kalin-koyu-zemin.svg kullan); favicon.svg + 32 px ve 180 px (apple-touch) PNG üret.
3. Instagram profil fotoğrafı için 1080x1080 PNG üret: açık zemin (#f4f2ee) üzerinde koyu işaret, ortalanmış.
4. 390 ve 1440 px ekran görüntüsü al, logo-secenekleri.jpg'deki üst bar görünümüyle karşılaştır.
```

## Faz 4: Hizmet sayfaları (her seferinde bir tane)
```
Ana sayfanın tasarım dilini koruyarak "Bungalov Ev" hizmet sayfasını yap.
src/assets/projeler/bungalov altındaki fotoğrafları kullan.
Bilmediğin bilgileri [YER TUTUCU: ...] olarak bırak, malzemeleri
[ÖRNEK - DOĞRULANACAK] ile işaretle.
```
Sırayla tekrarla: Teras Kaplama → Çatı → Çatı ve Teras Kapatma → Anahtar Teslim.

Anahtar teslim için ek:
```
Anahtar teslim sayfasında süreci adım adım anlat: keşif → proje/çizim → atölyede
üretim → montaj → iç mekân → teslim. 3.jpeg ana görsel olsun.
```

## Faz 5: Projeler/Galeri, Hakkımızda, İletişim
```
Projeler sayfasını yap: hizmete göre filtrelenebilen galeri, fotoğrafa tıklayınca
büyük açılsın (lightbox). Sonra Hakkımızda (20 yıl, 100+ proje, garanti,
Marmara Bölgesi) ve İletişim sayfalarını yap. İletişim sayfasında WhatsApp butonu,
telefon, harita alanı ve kısa teklif formu olsun; bilgiler firma.json'dan gelsin.
```

## Faz 6: Videolar (videolar kaynak/videolar'a konunca)
```
kaynak/videolar altındaki videoları incele. ffmpeg ile web için sıkıştır
(720p, sessiz, en fazla 15 saniyelik döngü), her biri için kapak görseli üret,
uygun sayfalara yerleştir. Uzun videolar için YouTube gömme önerisi yap.
```

## Faz 7: İletişim bilgileri
```
src/data/firma.json'u şu bilgilerle doldur: [telefon, WhatsApp, e-posta, adres,
çalışma saatleri, Instagram linki]. Sitede kalan tüm [YER TUTUCU] ve
[ÖRNEK - DOĞRULANACAK] ifadelerini dosya ve satır numarasıyla listele.
```

## Faz 8: Test ve yayın
```
Siteyi yayına hazırlık için kontrol et: mobil görünüm, kırık link, görsel
boyutları, her sayfanın title ve description'ı, Lighthouse puanı.
Sorunları düzelt. Sonra GitHub + Cloudflare Pages ile yayınlamamı adım adım anlat.
```

## Faz 9: SEO ve reklam
claude.ai sohbetinde birlikte yapacağız (Google İşletme Profili, Search Console,
LocalBusiness şeması, Google Ads).

---

## Geri bildirim ipuçları
- Somut ol: "Hero'daki başlık fotoğrafın üstünde okunmuyor, koyu bir katman ekle."
- Ekran görüntüsü at: sohbet kutusuna sürükle bırak.
- Büyük değişiklikleri tek tek iste.
- Beğenmezsen: "Son değişikliği geri al" (commit attıysan temiz döner).
- Sohbet uzarsa yeni oturum aç: CLAUDE.md sayesinde bağlam kaybolmaz.
