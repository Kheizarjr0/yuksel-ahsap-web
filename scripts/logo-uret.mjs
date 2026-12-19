// Logo işaretinden favicon, apple-touch ikonu ve Instagram profil görselini üretir.
// Kaynak: kaynak/logo/isaret-*.svg (geometri DEĞİŞTİRİLMEZ; sadece ölçeklenir ve zemine oturtulur).
// Ölçüler kaynak/logo/logo-secenekleri.html'deki önizlemeden:
//   favicon 32 px: köşe 7, işaret 22 px · 16 px: köşe 3, işaret 12 px
//   uygulama ikonu 96 px'te işaret 62 px (oran 0,646) · Instagram 96 px dairede işaret 58 px (oran 0,604)
//
// Kullanım: npm run logo
// Çıktı: public/favicon.svg, public/favicon-32.png, public/apple-touch-icon.png (180),
//        kaynak/logo/instagram-profil-1080.png

import sharp from 'sharp';
import fs from 'node:fs/promises';

const ANTRASIT = '#1d2226';
const KIREC = '#f4f2ee';

// Favicon için ince sürüm 16 px'te okunuyor mu? Okunmuyorsa yalnız favicon için kalın kullanılır.
const FAVICON_SURUMU = process.env.FAVICON_SURUMU ?? 'kalin';

async function isaretIci(dosya, onEk) {
  const svg = await fs.readFile(`kaynak/logo/${dosya}`, 'utf8');
  return svg
    .replace(/<metadata>[\s\S]*?<\/metadata>/g, '') // C2PA meta verisi siteye girmesin
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .replaceAll('id="', `id="${onEk}`)
    .replaceAll('url(#', `url(#${onEk}`)
    .trim();
}

// Kare zemin üzerine ortalanmış işaret. kenar: tuval, isaret: işaret kutusu (viewBox 100), kose: köşe yarıçapı.
const kompozisyon = (ic, { kenar, isaret, kose, zemin }) => {
  const k = (kenar - isaret) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${kenar} ${kenar}" width="${kenar}" height="${kenar}">
<rect width="${kenar}" height="${kenar}" rx="${kose}" fill="${zemin}"/>
<g transform="translate(${k} ${k}) scale(${isaret / 100})">${ic}</g>
</svg>`;
};

const png = (svg, boyut) =>
  // SVG zaten hedef boyutta (width/height); 2x çizilip küçültülür, kenarlar daha temiz olur.
  sharp(Buffer.from(svg), { density: 144 })
    .resize(boyut, boyut)
    .png({ compressionLevel: 9 });

const favIc = await isaretIci(`isaret-${FAVICON_SURUMU}-koyu-zemin.svg`, 'f-');
const inceKoyu = await isaretIci('isaret-ince-koyu-zemin.svg', 'a-');
const inceAcik = await isaretIci('isaret-ince.svg', 'i-');

// 1. favicon.svg (32 tabanlı; tarayıcı 16'ya küçültür)
const favicon = kompozisyon(favIc, { kenar: 32, isaret: 22, kose: 7, zemin: ANTRASIT });
await fs.writeFile('public/favicon.svg', favicon + '\n');

// 2. favicon-32.png
await png(favicon, 32).toFile('public/favicon-32.png');

// 3. apple-touch-icon.png (180): iOS köşeleri kendisi yuvarlar, bu yüzden tam kare zemin.
await png(kompozisyon(inceKoyu, { kenar: 180, isaret: 116, kose: 0, zemin: ANTRASIT }), 180).toFile(
  'public/apple-touch-icon.png',
);

// 4. Instagram profil fotoğrafı (1080): açık zemin, koyu işaret, ortada. Instagram daireye kırpar.
await png(kompozisyon(inceAcik, { kenar: 1080, isaret: 652, kose: 0, zemin: KIREC }), 1080).toFile(
  'kaynak/logo/instagram-profil-1080.png',
);

console.log(`favicon: ${FAVICON_SURUMU} sürüm`);
console.log('public/favicon.svg, public/favicon-32.png, public/apple-touch-icon.png, kaynak/logo/instagram-profil-1080.png');
