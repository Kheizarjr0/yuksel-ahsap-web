// Bütün sayfalar, 360-1440 px: yatay taşma, kırık görsel, konsol hatası, yazı tipi (Türkçe karakterler).
// Mobilde (≤ 390 px) başlıklar en fazla 3 satır; mobil ve tablette dokunma alanları en az 44 px
// (alt bilgi hariç: linkleri 44 px yüksek, kısa kelimelerde genişlik doğal olarak dar).
import { ADRES, SAYFALAR, ok, baslik, bitir, tarayiciAc } from './ortak.mjs';

const GENISLIKLER = [360, 390, 768, 1024, 1280, 1440];
const b = await tarayiciAc();

for (const yol of SAYFALAR) {
  baslik(yol);
  for (const w of GENISLIKLER) {
    const mobil = w < 1024;
    const p = await b.newPage({ viewport: { width: w, height: 900 }, isMobile: mobil, hasTouch: mobil });
    const hatalar = [];
    p.on('console', (m) => m.type() === 'error' && hatalar.push(m.text()));
    p.on('pageerror', (e) => hatalar.push(e.message));
    await p.goto(ADRES + yol, { waitUntil: 'load' });
    const r = await p.evaluate(async () => {
      await document.fonts.ready;
      const satir = (el) => {
        const lh = parseFloat(getComputedStyle(el).lineHeight) || parseFloat(getComputedStyle(el).fontSize) * 1.2;
        return Math.round(el.getBoundingClientRect().height / lh);
      };
      const basliklar = [...document.querySelectorAll('main h1, main h2, main h3')].filter((e) => e.offsetParent);
      return {
        tasma: document.documentElement.scrollWidth - innerWidth,
        kirik: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.getAttribute('src')).length,
        font: document.fonts.check('16px "Familjen Grotesk Variable"', 'ğĞşŞıİçÇöÖüÜ'),
        uzun: basliklar.filter((e) => satir(e) > 3).map((e) => `${e.tagName} ${satir(e)} satır: ${e.textContent.trim().slice(0, 40)}`),
        kucuk: [...document.querySelectorAll('a, button')]
          .filter((el) => {
            const r = el.getBoundingClientRect();
            const gorunur = r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
            return gorunur && !el.classList.contains('sr-only') && !el.closest('footer') && (r.height < 44 || r.width < 44);
          })
          .map((el) => `${el.textContent.trim().slice(0, 30) || el.getAttribute('aria-label')} (${Math.round(el.getBoundingClientRect().width)}×${Math.round(el.getBoundingClientRect().height)})`),
      };
    });
    const sorunlar = [];
    if (r.tasma > 0) sorunlar.push(`taşma ${r.tasma} px`);
    if (r.kirik) sorunlar.push(`${r.kirik} kırık görsel`);
    if (!r.font) sorunlar.push('yazı tipi yüklenmedi');
    if (hatalar.length) sorunlar.push('konsol: ' + hatalar.join(' | '));
    if (w <= 390 && r.uzun.length) sorunlar.push('3 satırdan uzun başlık: ' + r.uzun.join(' / '));
    if (mobil && r.kucuk.length) sorunlar.push('44 px\'ten küçük dokunma alanı: ' + r.kucuk.join(', '));
    ok(sorunlar.length === 0, `${w} px` + (sorunlar.length ? ': ' + sorunlar.join('; ') : ''));
    await p.close();
  }
}

await b.close();
bitir('düzen');
