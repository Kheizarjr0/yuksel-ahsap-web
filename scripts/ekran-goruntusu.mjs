// Sayfaların 390 px ve 1440 px ekran görüntülerini alır ve temel kontrolleri yapar.
// Dev sunucusu açık olmalı (npm run dev).
//
// Kullanım:
//   npm run ekran                 → ana sayfa
//   npm run ekran -- / /iletisim/ → verilen sayfalar
//   npm run ekran -- --genislik=390,768,1440 /hizmetler/bungalov-ev/ → 768 px de
//
// Çıktı: ekran/<sayfa>-<genişlik>-ilk.png (ilk ekran) ve -tam.png (tüm sayfa).
// Bilgisayardaki Chrome kullanılır (ayrı tarayıcı indirilmez).

import { chromium } from 'playwright-core';
import fs from 'node:fs/promises';

const ADRES = process.env.ADRES ?? 'http://localhost:4321';
const sayfalar = process.argv.slice(2).filter((a) => a.startsWith('/'));
if (!sayfalar.length) sayfalar.push('/');

const tumEkranlar = [
  { ad: '390', width: 390, height: 844, mobil: true },
  { ad: '768', width: 768, height: 1024, mobil: true },
  { ad: '1440', width: 1440, height: 900, mobil: false },
];
// Varsayılan 390 ve 1440; başka genişlik için: npm run ekran -- --genislik=390,768,1440 /sayfa/
const genislikArg = process.argv.find((a) => a.startsWith('--genislik='));
const istenen = genislikArg ? genislikArg.split('=')[1].split(',') : ['390', '1440'];
const ekranlar = tumEkranlar.filter((e) => istenen.includes(e.ad));

await fs.mkdir('ekran', { recursive: true });
const tarayici = await chromium.launch({ channel: 'chrome', headless: true });

for (const yol of sayfalar) {
  const dosyaAdi = yol === '/' ? 'ana-sayfa' : yol.replace(/^\/|\/$/g, '').replaceAll('/', '-');
  for (const e of ekranlar) {
    const sayfa = await tarayici.newPage({
      viewport: { width: e.width, height: e.height },
      deviceScaleFactor: 1,
      isMobile: e.mobil,
      hasTouch: e.mobil,
    });
    const hatalar = [];
    sayfa.on('console', (m) => m.type() === 'error' && hatalar.push(m.text()));
    sayfa.on('pageerror', (h) => hatalar.push(h.message));

    // 'networkidle' dev sunucusunun canlı yenileme bağlantısı yüzünden takılabiliyor: 'load' + yazı tipleri.
    await sayfa.goto(ADRES + yol, { waitUntil: 'load', timeout: 30000 });
    await sayfa.evaluate(() => document.fonts.ready);
    await sayfa.waitForTimeout(2200); // imza animasyonu bitsin

    await sayfa.screenshot({ path: `ekran/${dosyaAdi}-${e.ad}-ilk.png` });

    // Tam sayfa için: sayfayı baştan sona kaydırıp tembel yüklenen görsellerin gelmesini bekle
    const yukseklik = await sayfa.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < yukseklik; y += e.height / 2) {
      await sayfa.evaluate((yy) => window.scrollTo(0, yy), y);
      await sayfa.waitForTimeout(120);
    }
    // (img.decode() bu Chrome sürümünde sayfayı çökertiyor; complete bayrağı beklenir.)
    await sayfa
      .waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 })
      .catch(() => console.log('  uyarı: bazı görseller 15 sn içinde yüklenmedi'));
    // Tam sayfa, pencere sayfa boyuna büyütülerek alınır: yapışkan üst bar en üstte, sabit mobil çubuk
    // en altta görünür (kaynak/prototip görüntüleri gibi). Kaydırılmış hâlde alınırsa üst bar ortada kalır.
    await sayfa.evaluate(() => window.scrollTo(0, 0));
    const tamBoy = await sayfa.evaluate(() => document.documentElement.scrollHeight);
    await sayfa.setViewportSize({ width: e.width, height: tamBoy });
    await sayfa.waitForTimeout(500);
    await sayfa.screenshot({ path: `ekran/${dosyaAdi}-${e.ad}-tam.png`, fullPage: true });
    await sayfa.setViewportSize({ width: e.width, height: e.height });

    const kontrol = await sayfa.evaluate(async () => {
      await document.fonts.ready;
      const kucukDokunma = [...document.querySelectorAll('a, button')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          const gorunur = r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
          const ekranDisi = el.classList.contains('sr-only'); // "İçeriğe geç" gibi, sadece odakta görünür
          return gorunur && !ekranDisi && (r.height < 44 || r.width < 44) && !el.closest('footer');
        })
        .map((el) => `${el.textContent.trim().slice(0, 30) || el.getAttribute('aria-label') || el.tagName} (${Math.round(el.getBoundingClientRect().width)}×${Math.round(el.getBoundingClientRect().height)})`);
      return {
        yatayTasma: document.documentElement.scrollWidth - window.innerWidth,
        fontYuklu: document.fonts.check('16px "Familjen Grotesk Variable"', 'ğĞşŞıİçÇöÖüÜ'),
        kucukDokunma,
      };
    });

    console.log(`\n${yol} @ ${e.ad}px`);
    console.log(`  yatay taşma: ${kontrol.yatayTasma > 0 ? `VAR (${kontrol.yatayTasma}px)` : 'yok'}`);
    console.log(`  yazı tipi (Türkçe karakterler): ${kontrol.fontYuklu ? 'yüklü' : 'YÜKLENMEDİ'}`);
    if (e.mobil && kontrol.kucukDokunma.length)
      console.log(`  44 px'ten küçük dokunma alanı: ${kontrol.kucukDokunma.join(', ')}`);
    if (hatalar.length) console.log(`  konsol hataları: ${hatalar.join(' | ')}`);
    await sayfa.close();
  }
}

await tarayici.close();
