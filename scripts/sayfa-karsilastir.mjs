// Sayfaların tam sayfa ekran görüntülerini yan yana tek bir görselde birleştirir (her sayfa için seçilen genişlikler).
// Önce görüntüleri alın (Git Bash'te yolların Windows yoluna çevrilmemesi için başına MSYS_NO_PATHCONV=1 ekleyin):
//   npm run ekran -- --genislik=390,768,1440 /projeler/ /hakkimizda/ /iletisim/
//
// Kullanım: node scripts/sayfa-karsilastir.mjs --cikti=<ad> --genislik=1440,768,390 <dosya-adı> ...
//   dosya-adı: ekran/ altındaki görüntünün sayfa kısmı (ör. projeler, hizmetler-cati).
//   Hazır komutlar: npm run karsilastir:hizmet (dört hizmet sayfası), npm run karsilastir:faz5 (Faz 5 sayfaları).
// Çıktı: ekran/<ad>.jpg. Ölçek: 1440 → 720 px, 768 → 576 px, 390 → 390 px; sütunlar üstten hizalı.

import sharp from 'sharp';
import fs from 'node:fs/promises';

const arg = (ad, varsayilan) => process.argv.find((a) => a.startsWith(`--${ad}=`))?.split('=')[1] ?? varsayilan;
const sayfalar = process.argv.slice(2).filter((a) => !a.startsWith('-'));
const cikti = arg('cikti', 'sayfalar');
const genislikler = arg('genislik', '1440,390').split(',');
const OLCEK = { 1440: 720, 768: 576, 390: 390 };
if (!sayfalar.length) {
  console.error('Sayfa adı verin, ör.: node scripts/sayfa-karsilastir.mjs --cikti=faz5-sayfalari projeler hakkimizda');
  process.exit(1);
}

const KENAR = 32;
const ARA = 16; // aynı sayfanın sütunları arası
const SAYFA_ARA = 64; // sayfalar arası
const BASLIK = 64;
const ZEMIN = '#e4e4e4';

const sutunlar = [];
for (const ad of sayfalar) {
  for (const g of genislikler) {
    const genislik = OLCEK[g] ?? Number(g) / 2;
    const dosya = `ekran/${ad}-${g}-tam.png`;
    try {
      await fs.access(dosya);
    } catch {
      console.error(`Bulunamadı: ${dosya}. Önce "npm run ekran -- --genislik=${g} /${ad.replace(/^hizmetler-/, 'hizmetler/')}/" çalıştırın.`);
      process.exit(1);
    }
    const tampon = await sharp(dosya).resize({ width: genislik }).png().toBuffer();
    sutunlar.push({ baslik: `${ad} · ${g} px`, dosya, genislik, tampon, yukseklik: (await sharp(tampon).metadata()).height });
  }
}

let x = KENAR;
sutunlar.forEach((s, i) => {
  if (i > 0) x += i % genislikler.length === 0 ? SAYFA_ARA : ARA;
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
  .toFile(`ekran/${cikti}.jpg`);

console.log(`ekran/${cikti}.jpg (${W}×${H})`);
