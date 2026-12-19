// Ana sayfanın prototip görüntüleriyle sitenin ekran görüntülerini yan yana tek bir görselde birleştirir.
// Önce `npm run ekran` ile güncel görüntüleri alın.
//
// Kullanım: npm run karsilastir
// Çıktı: ekran/karsilastirma.jpg (Prototip 1440 | Site 1440 | Prototip 390 | Site 390)
//
// 1440 px sayfalar 720 px'e, 390 px sayfalar 390 px'e ölçeklenir; sütunlar üstten hizalıdır.

import sharp from 'sharp';
import fs from 'node:fs/promises';

const sutunlar = [
  { baslik: 'PROTOTİP · 1440 px', dosya: 'kaynak/prototip/ekran-1440.jpg', genislik: 720 },
  { baslik: 'SİTE · 1440 px', dosya: 'ekran/ana-sayfa-1440-tam.png', genislik: 720 },
  { baslik: 'PROTOTİP · 390 px', dosya: 'kaynak/prototip/ekran-390.jpg', genislik: 390 },
  { baslik: 'SİTE · 390 px', dosya: 'ekran/ana-sayfa-390-tam.png', genislik: 390 },
];

const KENAR = 32; // dış boşluk
const ARA = 16; // aynı genişlikteki iki sütun arası
const GRUP_ARA = 56; // 1440 ve 390 grupları arası
const BASLIK = 64; // etiket satırı yüksekliği
const ZEMIN = '#e4e4e4';

for (const s of sutunlar) {
  try {
    await fs.access(s.dosya);
  } catch {
    console.error(`Bulunamadı: ${s.dosya}. Önce "npm run ekran" çalıştırın.`);
    process.exit(1);
  }
  s.tampon = await sharp(s.dosya).resize({ width: s.genislik }).png().toBuffer();
  s.yukseklik = (await sharp(s.tampon).metadata()).height;
}

// Sütunların x konumları
let x = KENAR;
sutunlar.forEach((s, i) => {
  if (i > 0) x += i === 2 ? GRUP_ARA : ARA;
  s.x = x;
  x += s.genislik;
});
const W = x + KENAR;
const H = KENAR + BASLIK + Math.max(...sutunlar.map((s) => s.yukseklik)) + KENAR;

const kacis = (t) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const etiketler = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${KENAR + BASLIK}">
  ${sutunlar
    .map(
      (s) => `
  <text x="${s.x}" y="${KENAR + 22}" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" fill="#1d2226">${kacis(s.baslik)}</text>
  <text x="${s.x}" y="${KENAR + 44}" font-family="Segoe UI, Arial, sans-serif" font-size="13" fill="#5b6167">${kacis(s.dosya)}</text>`,
    )
    .join('')}
</svg>`;

await fs.mkdir('ekran', { recursive: true });
await sharp({ create: { width: W, height: H, channels: 3, background: ZEMIN } })
  .composite([
    { input: Buffer.from(etiketler), left: 0, top: 0 },
    ...sutunlar.map((s) => ({ input: s.tampon, left: s.x, top: KENAR + BASLIK })),
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile('ekran/karsilastirma.jpg');

console.log(`ekran/karsilastirma.jpg (${W}×${H} px)`);
for (const s of sutunlar) console.log(`  ${s.baslik.padEnd(20)} ${s.dosya} → ${s.genislik}×${s.yukseklik}`);
