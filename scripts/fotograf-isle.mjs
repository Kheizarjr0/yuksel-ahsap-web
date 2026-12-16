// Fotoğrafları web için işler: düzeltme (ayarlar fotograf-ayarlari.mjs'te) + 400/800/1600 px WebP.
//
// Kullanım:
//   npm run fotograf                      → ayarı hazır tüm fotoğraflar
//   npm run fotograf -- 5 12 15           → sadece bu numaralar
//   npm run fotograf -- 5 12 15 --karsilastir
//                                         → ayrıca karsilastirma/once-sonra.jpg üretir
//
// Orijinallere (kaynak/fotograflar) dokunulmaz; sadece okunur.
// Çıktı: src/assets/projeler/<klasor>/<no>-<genislik>.webp. EXIF/GPS dahil tüm meta veri silinir.

import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fotograflar, genislikler, webpKalite } from './fotograf-ayarlari.mjs';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KAYNAK = path.join(KOK, 'kaynak', 'fotograflar');
const CIKTI = path.join(KOK, 'src', 'assets', 'projeler');
const KARSILASTIRMA = path.join(KOK, 'karsilastirma');

// ---------------------------------------------------------------------------
// Ham piksel yardımcıları: görüntü { data: Buffer (RGB), width, height } olarak dolaşır.
// ---------------------------------------------------------------------------

async function oku(dosya) {
  const { data, info } = await sharp(dosya)
    .rotate() // EXIF yönünü uygula
    .toColourspace('srgb')
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

const sharpla = (g) => sharp(g.data, { raw: { width: g.width, height: g.height, channels: 3 } });

async function sharpIslem(g, fn) {
  const { data, info } = await fn(sharpla(g)).raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

// sRGB <-> doğrusal ışık tabloları (renk dengesi doğrusal ışıkta yapılır, daha doğal sonuç verir)
const SRGB_LIN = new Float64Array(256);
for (let i = 0; i < 256; i++) {
  const c = i / 255;
  SRGB_LIN[i] = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
const LIN_N = 4096;
const LIN_SRGB = new Uint8Array(LIN_N + 1);
for (let i = 0; i <= LIN_N; i++) {
  const l = i / LIN_N;
  const c = l <= 0.0031308 ? l * 12.92 : 1.055 * l ** (1 / 2.4) - 0.055;
  LIN_SRGB[i] = Math.round(Math.min(1, Math.max(0, c)) * 255);
}
const linToSrgb = (l) => LIN_SRGB[Math.round(Math.min(1, Math.max(0, l)) * LIN_N)];

// ---------------------------------------------------------------------------
// İşlemler
// ---------------------------------------------------------------------------

/** Alta doğru daralan dikeyleri açar: her satır merkezden yatayda ölçeklenir (alt satır en çok). */
function perspektif(g, miktar) {
  const { width: W, height: H, data } = g;
  const out = Buffer.alloc(data.length);
  const cx = (W - 1) / 2;
  for (let y = 0; y < H; y++) {
    const s = 1 - miktar * (y / (H - 1)); // kaynakta okunacak genişlik oranı
    for (let x = 0; x < W; x++) {
      const sx = cx + (x - cx) * s;
      const x0 = Math.floor(sx);
      const x1 = Math.min(W - 1, x0 + 1);
      const t = sx - x0;
      const o = (y * W + x) * 3;
      const a = (y * W + x0) * 3;
      const b = (y * W + x1) * 3;
      for (let k = 0; k < 3; k++) out[o + k] = Math.round(data[a + k] * (1 - t) + data[b + k] * t);
    }
  }
  return { ...g, data: out };
}

/** Döndürür ve boş köşeleri atacak şekilde, en-boy oranını koruyarak ortadan kırpar. */
async function dondur(g, aci) {
  const { width: w, height: h } = g;
  const r = (Math.abs(aci) * Math.PI) / 180;
  const cos = Math.cos(r);
  const sin = Math.sin(r);
  const olcek = Math.min(w / (w * cos + h * sin), h / (w * sin + h * cos));
  const dw = Math.floor(w * olcek);
  const dh = Math.floor(h * olcek);
  const donmus = await sharpIslem(g, (s) => s.rotate(aci, { background: '#000' }));
  return sharpIslem(donmus, (s) =>
    s.extract({
      left: Math.floor((donmus.width - dw) / 2),
      top: Math.floor((donmus.height - dh) / 2),
      width: dw,
      height: dh,
    }),
  );
}

function kirp(g, { ust = 0, alt = 0, sol = 0, sag = 0 }) {
  const left = Math.round(g.width * sol);
  const top = Math.round(g.height * ust);
  const width = Math.round(g.width * (1 - sol - sag));
  const height = Math.round(g.height * (1 - ust - alt));
  return sharpIslem(g, (s) => s.extract({ left, top, width, height }));
}

function beyazDengesi(g, [kr, kg, kb]) {
  const { data } = g;
  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 3) {
    out[i] = linToSrgb(SRGB_LIN[data[i]] * kr);
    out[i + 1] = linToSrgb(SRGB_LIN[data[i + 1]] * kg);
    out[i + 2] = linToSrgb(SRGB_LIN[data[i + 2]] * kb);
  }
  return { ...g, data: out };
}

/**
 * Belirli ton aralıklarındaki renklerin doygunluğunu (parlaklığı koruyarak) ve isteğe bağlı
 * parlaklığını değiştirir. Etki aralığın merkezinde tam, kenarlarına doğru yumuşakça sıfırlanır.
 */
function tonAyarla(g, ayarlar) {
  const { data } = g;
  const out = Buffer.alloc(data.length);
  const sinirla = (v) => Math.round(Math.min(255, Math.max(0, v)));
  for (let i = 0; i < data.length; i += 3) {
    const r = data[i];
    const gg = data[i + 1];
    const b = data[i + 2];
    const max = Math.max(r, gg, b);
    const d = max - Math.min(r, gg, b);
    let f = 1; // doygunluk çarpanı
    let p = 1; // parlaklık çarpanı
    if (d > 8) {
      let ton;
      if (max === r) ton = 60 * (((gg - b) / d) % 6);
      else if (max === gg) ton = 60 * ((b - r) / d + 2);
      else ton = 60 * ((r - gg) / d + 4);
      if (ton < 0) ton += 360;
      for (const { merkez, genislik, doygunluk = 1, parlaklik = 1 } of ayarlar) {
        let fark = Math.abs(ton - merkez);
        if (fark > 180) fark = 360 - fark;
        if (fark >= genislik) continue;
        const agirlik = 0.5 * (1 + Math.cos((Math.PI * fark) / genislik));
        f *= 1 - agirlik * (1 - doygunluk);
        p *= 1 - agirlik * (1 - parlaklik);
      }
    }
    const L = 0.2126 * r + 0.7152 * gg + 0.0722 * b;
    out[i] = sinirla((L + (r - L) * f) * p);
    out[i + 1] = sinirla((L + (gg - L) * f) * p);
    out[i + 2] = sinirla((L + (b - L) * f) * p);
  }
  return { ...g, data: out };
}

/** Gama eğrisiyle koyu tonları açar (g > 1). Siyah ve beyaz noktası değişmez. */
function golgeAc(g, gama) {
  const lut = new Uint8Array(256);
  for (let i = 0; i < 256; i++) lut[i] = Math.round(255 * (i / 255) ** (1 / gama));
  const out = Buffer.alloc(g.data.length);
  for (let i = 0; i < g.data.length; i++) out[i] = lut[g.data[i]];
  return { ...g, data: out };
}

async function isle(g, islem = {}) {
  if (islem.perspektif) g = perspektif(g, islem.perspektif);
  if (islem.aci) g = await dondur(g, islem.aci);
  if (islem.kirp) g = await kirp(g, islem.kirp);
  if (islem.beyazDengesi) g = beyazDengesi(g, islem.beyazDengesi);
  if (islem.tonAyarlari) g = tonAyarla(g, islem.tonAyarlari);
  if (islem.golge) g = golgeAc(g, islem.golge);
  if (islem.doygunluk || islem.parlaklik) {
    g = await sharpIslem(g, (s) =>
      s.modulate({ saturation: islem.doygunluk ?? 1, brightness: islem.parlaklik ?? 1 }),
    );
  }
  if (islem.kontrast && islem.kontrast !== 1) {
    const a = islem.kontrast;
    g = await sharpIslem(g, (s) => s.linear(a, 128 * (1 - a)));
  }
  return g;
}

// ---------------------------------------------------------------------------
// Çıktı
// ---------------------------------------------------------------------------

async function webpYaz(g, foto) {
  const klasor = path.join(CIKTI, foto.klasor);
  await fs.mkdir(klasor, { recursive: true });
  // Orijinal 1600'den darsa, en büyük sürüm orijinal genişlikte üretilir (büyütme yapılmaz).
  const hedefler = genislikler.filter((w) => w < g.width);
  if (g.width <= genislikler.at(-1)) hedefler.push(g.width);
  else hedefler.push(genislikler.at(-1));
  const yazilan = [];
  for (const w of [...new Set(hedefler)]) {
    const dosya = path.join(klasor, `${foto.no}-${w}.webp`);
    // sharp, withMetadata() çağrılmadıkça EXIF/GPS/ICC dahil tüm meta veriyi siler.
    await sharpla(g).resize({ width: w }).webp({ quality: webpKalite, effort: 6 }).toFile(dosya);
    yazilan.push(path.relative(KOK, dosya).replaceAll('\\', '/'));
  }
  return yazilan;
}

async function karsilastirmaYap(satirlar) {
  const H = 900; // her fotoğrafın karşılaştırmadaki yüksekliği
  const BOSLUK = 24;
  const BASLIK = 56;
  const parcalar = [];
  let y = BOSLUK;
  let genislik = 0;
  for (const { foto, once, sonra } of satirlar) {
    const a = await sharpla(once).resize({ height: H }).jpeg({ quality: 90 }).toBuffer({ resolveWithObject: true });
    const b = await sharpla(sonra).resize({ height: H }).jpeg({ quality: 90 }).toBuffer({ resolveWithObject: true });
    const satirGen = BOSLUK + a.info.width + BOSLUK + b.info.width + BOSLUK;
    genislik = Math.max(genislik, satirGen);
    const etiket = (metin, x) =>
      `<text x="${x}" y="${y + 38}" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#eee">${metin}</text>`;
    parcalar.push({ svg: etiket(`${foto.no}.jpeg · Önce`, BOSLUK) + etiket('Sonra', BOSLUK * 2 + a.info.width) });
    parcalar.push({ input: a.data, left: BOSLUK, top: y + BASLIK });
    parcalar.push({ input: b.data, left: BOSLUK * 2 + a.info.width, top: y + BASLIK });
    y += BASLIK + H + BOSLUK;
  }
  const svg = `<svg width="${genislik}" height="${y}" xmlns="http://www.w3.org/2000/svg">${parcalar
    .filter((p) => p.svg)
    .map((p) => p.svg)
    .join('')}</svg>`;
  await fs.mkdir(KARSILASTIRMA, { recursive: true });
  const dosya = path.join(KARSILASTIRMA, 'once-sonra.jpg');
  await sharp({ create: { width: genislik, height: y, channels: 3, background: '#1c1c1c' } })
    .composite([{ input: Buffer.from(svg), left: 0, top: 0 }, ...parcalar.filter((p) => p.input)])
    .jpeg({ quality: 88 })
    .toFile(dosya);
  return path.relative(KOK, dosya).replaceAll('\\', '/');
}

// ---------------------------------------------------------------------------

const argumanlar = process.argv.slice(2);
const karsilastir = argumanlar.includes('--karsilastir');
const secilen = argumanlar.filter((a) => /^\d+$/.test(a)).map(Number);

const liste = secilen.length ? fotograflar.filter((f) => secilen.includes(f.no)) : fotograflar;
const bilinmeyen = secilen.filter((n) => !fotograflar.some((f) => f.no === n));
if (bilinmeyen.length) console.warn(`Ayarlarda olmayan numara(lar) atlandı: ${bilinmeyen.join(', ')}`);

const satirlar = [];
for (const foto of liste) {
  if (foto.bekliyor) {
    console.log(`– ${foto.no}.jpeg atlandı (ayar bekliyor: ${foto.bekliyor})`);
    continue;
  }
  const once = await oku(path.join(KAYNAK, foto.kaynakKlasor ?? foto.klasor, `${foto.no}.jpeg`));
  const sonra = await isle(once, foto.islem);
  const yazilan = await webpYaz(sonra, foto);
  console.log(`✓ ${foto.no}.jpeg → ${yazilan.join(', ')}`);
  if (karsilastir) satirlar.push({ foto, once, sonra });
}

if (karsilastir && satirlar.length) {
  console.log(`\nKarşılaştırma: ${await karsilastirmaYap(satirlar)}`);
}
