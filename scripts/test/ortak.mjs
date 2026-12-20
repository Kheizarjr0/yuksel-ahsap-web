// Testlerin ortak parçaları: sunucu adresi, sayfa listesi, sonuç sayacı.
// Testler tek tek de çalışır: `node scripts/test/galeri.mjs` (varsayılan adres: açık dev sunucusu).
// Hepsi birden (derleme + önizleme sunucusu dahil): `npm run test`.

export const ADRES = process.env.ADRES ?? 'http://localhost:4321';

export const SAYFALAR = [
  '/',
  '/hizmetler/',
  '/hizmetler/bungalov-ev/',
  '/hizmetler/anahtar-teslim/',
  '/hizmetler/cati/',
  '/hizmetler/cati-ve-teras-kapatma/',
  '/hizmetler/teras-kaplama/',
  '/projeler/',
  '/hakkimizda/',
  '/iletisim/',
];

let hata = 0;
let gecen = 0;

/** Koşulu yazdırır ve sayar. */
export function ok(kosul, mesaj) {
  console.log((kosul ? '  ✓ ' : '  ✗ ') + mesaj);
  if (kosul) gecen++;
  else hata++;
}

export const baslik = (metin) => console.log(`\n${metin}`);

/** Sonucu yazdırır; hata varsa çıkış kodu 1. */
export function bitir(ad) {
  console.log(hata ? `\n${ad}: ${hata} HATA (${gecen} geçti)` : `\n${ad}: hepsi geçti (${gecen})`);
  process.exitCode = hata ? 1 : 0;
}

/** Sistemdeki Chrome (ayrı tarayıcı indirilmez). */
export async function tarayiciAc() {
  const { chromium } = await import('playwright-core');
  return chromium.launch({ channel: 'chrome', headless: true });
}
