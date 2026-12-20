// Hakkımızda ve İletişim: başlık yapısı, firma bilgileri (Faz 7) ve iletişim listesi.
import firma from '../../src/data/firma.json' with { type: 'json' };
import { ADRES, ok, baslik, bitir, tarayiciAc } from './ortak.mjs';

const b = await tarayiciAc();
const KESIF_UCRETSIZ = "Türkiye'nin neresinde olursanız olun keşif ücretsizdir";

for (const yol of ['/hakkimizda/', '/iletisim/']) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(ADRES + yol, { waitUntil: 'load' });
  const r = await p.evaluate(() => {
    const madde = (ad) =>
      [...document.querySelectorAll('main li')].find((li) => li.querySelector('h3')?.textContent === ad)?.querySelector('p')?.textContent ?? '';
    return {
      h1: document.querySelectorAll('h1').length,
      h1t: document.querySelector('h1').textContent,
      sayfaYolu: !!document.querySelector('nav[aria-label="Sayfa yolu"]'),
      kesif: document.querySelector('header a[href*="kesif"]').getAttribute('href'),
      kesifVar: !!document.querySelector('#kesif'),
      kesifGiris: document.querySelector('#kesif h1 + p, #kesif h2 + p')?.textContent ?? '',
      tekElden: madde('Tek elden'),
      kesifMaddesi: madde('Keşif yerinde ve ücretsiz'),
      d: document.querySelector('meta[name=description]').content,
      firma: document.querySelector('main dl dd')?.textContent ?? '',
      insta: document.querySelector('main dl a')?.getAttribute('href') ?? '',
      instaYazi: document.querySelector('main dl a')?.textContent ?? '',
      harita: !!document.querySelector('iframe'),
      yolTarifi: [...document.querySelectorAll('a')].some((a) => a.textContent.includes('Yol tarifi')),
      satirlar: [...document.querySelectorAll('[aria-label="İletişim bilgileri"] li')].map((li) => ({
        h: Math.round(li.getBoundingClientRect().height),
        href: li.querySelector('a')?.getAttribute('href') ?? '',
        etiket: li.querySelector('.text-14')?.textContent,
        deger: li.querySelector('.text-18')?.textContent,
      })),
    };
  });
  baslik(yol);
  ok(r.h1 === 1 && !r.sayfaYolu, `tek h1 ("${r.h1t}"), sayfa yolu yok`);
  ok(r.kesifVar && r.kesif === '#kesif', 'üst bar "Ücretsiz keşif" → #kesif');
  ok(r.kesifGiris.includes(KESIF_UCRETSIZ), 'keşif metni: 81 ilde ücretsiz');

  if (yol === '/hakkimizda/') {
    ok(
      r.d.includes('her işin başında firmanın sahibi bizzat bulunur') &&
        r.tekElden.startsWith('Her işin başında firmanın sahibi bizzat bulunur.'),
      '"Tek elden" maddesi ve description firma sahibine dayanıyor',
    );
    ok(r.kesifMaddesi.startsWith('81 ilin hepsinde'), '01 "Keşif yerinde ve ücretsiz": 81 ilin hepsinde');
    ok(r.firma === firma.resmiAd, 'künyede resmi ad: ' + r.firma);
    ok(r.insta === firma.instagram.link && r.instaYazi === '@' + firma.instagram.kullaniciAdi, 'künyede Instagram linki: ' + r.instaYazi);
  }

  if (yol === '/iletisim/') {
    ok(!r.harita && !r.yolTarifi, 'adres ve harita linki yokken harita bölümü ve "Yol tarifi" basılmıyor');
    const bekle = [
      ['Telefon', firma.telefon.goruntu, `tel:${firma.telefon.link}`],
      ['WhatsApp', "WhatsApp'tan yazın", `https://wa.me/${firma.whatsapp.numara}?`],
      ['Instagram', '@' + firma.instagram.kullaniciAdi, firma.instagram.link],
      ['Hizmet bölgesi', firma.hizmetBolgesi, ''],
      ['Çalışma saatleri', firma.calismaSaatleri, ''],
    ];
    const uyar =
      r.satirlar.length === bekle.length &&
      r.satirlar.every(
        (s, i) => s.h >= 44 && s.etiket === bekle[i][0] && s.deger === bekle[i][1] && (bekle[i][2] ? s.href.startsWith(bekle[i][2]) : !s.href),
      );
    ok(uyar, 'iletişim listesi: ' + r.satirlar.map((s) => `${s.etiket}=${s.deger} (${s.h} px${s.href ? ', link' : ''})`).join(' | '));
  }
  await p.close();
}

await b.close();
bitir('içerik');
