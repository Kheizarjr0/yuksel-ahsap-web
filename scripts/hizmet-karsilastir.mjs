// Hizmet sayfalarının 1440 px ve 390 px tam sayfa görüntülerini yan yana tek bir görselde birleştirir.
// Önce görüntüleri alın:
//   npm run ekran -- /hizmetler/bungalov-ev/ /hizmetler/anahtar-teslim/ /hizmetler/cati/ \
//     /hizmetler/cati-ve-teras-kapatma/ /hizmetler/teras-kaplama/
// (Git Bash'te yolların Windows yoluna çevrilmemesi için başına MSYS_NO_PATHCONV=1 ekleyin.)
//
// Kullanım: npm run karsilastir:hizmet [-- sayfa-adı ...]   (varsayılan: bungalov hariç dört sayfa)
// Çıktı: ekran/hizmet-sayfalari.jpg. Her sayfa için iki sütun: 1440 (720 px'e ölçekli) | 390 (gerçek boyut).

import sharp from 'sharp';
import fs from 'node:fs/promises';

const adlar = process.argv.slice(2).filter((a) => !a.startsWith('-'));
const sayfalar = adlar.length ? adlar : ['anahtar-teslim', 'cati', 'cati-ve-teras-kapatma', 'teras-kaplama'];

const KENAR = 32;
const ARA = 16; // aynı sayfanın 1440 ve 390 sütunu arası
const SAYFA_ARA = 64; // sayfalar arası
const BASLIK = 64;
const ZEMIN = '#e4e4e4';

const sutunlar = [];
for (const ad of sayfalar) {
  for (const [g, genislik] of [
    ['1440', 720],
    ['390', 390],
  ]) {
    const dosya = `ekran/hizmetler-${ad}-${g}-tam.png`;
    try {
      await fs.access(dosya);
    } catch {
      console.error(`Bulunamadı: ${dosya}. Önce "npm run ekran -- /hizmetler/${ad}/" çalıştırın.`);
      process.exit(1);
    }
    const tampon = await sharp(dosya).resize({ width: genislik }).png().toBuffer();
    sutunlar.push({ baslik: `${ad} · ${g} px`, dosya, genislik, tampon, yukseklik: (await sharp(tampon).metadata()).height });
  }
}

let x = KENAR;
sutunlar.forEach((s, i) => {
  if (i > 0) x += i % 2 === 0 ? SAYFA_ARA : ARA;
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

await sharp({ create: { width: W, height: H, channels: 3, background: ZEMIN } })
  .composite([
    { input: Buffer.from(etiketler), left: 0, top: 0 },
    ...sutunlar.map((s) => ({ input: s.tampon, left: s.x, top: KENAR + BASLIK })),
  ])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('ekran/hizmet-sayfalari.jpg');

console.log(`ekran/hizmet-sayfalari.jpg (${W}×${H})`);
