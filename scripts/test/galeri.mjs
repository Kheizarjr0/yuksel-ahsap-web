// Projeler galerisi (TASARIM.md "Galeri"): çipler ve sayıları, filtre ve adres, büyük görüntü (lightbox: klavye,
// butonlar, kaydırma, Esc, odak), 14'ün kırpımı, hareket azaltma; ızgara 1280 px ve üstünde 4 sütun.
import { ADRES, ok, baslik, bitir, tarayiciAc } from './ortak.mjs';

const b = await tarayiciAc();

for (const w of [390, 1440]) {
  baslik(`/projeler/ @ ${w}`);
  const p = await b.newPage({ viewport: { width: w, height: w < 1024 ? 844 : 900 }, isMobile: w < 1024, hasTouch: w < 1024 });
  const konsol = [];
  p.on('console', (m) => m.type() === 'error' && konsol.push(m.text()));
  p.on('pageerror', (e) => konsol.push(e.message));
  await p.goto(ADRES + '/projeler/', { waitUntil: 'load' });
  const gorunen = () => p.$$eval('[data-etiketler]', (l) => l.filter((x) => !x.hidden).length);

  ok((await gorunen()) === 20, 'Tümü: 20 kare');
  const cipler = await p.$$eval('[data-filtre]', (l) =>
    l.map((c) => ({ t: c.textContent.replace(/\s+/g, ' ').trim(), h: c.getBoundingClientRect().height })),
  );
  const cipMetni = cipler.map((c) => c.t).join(' | ');
  ok(
    cipMetni === 'Tümü 20 | Bungalov 9 | Anahtar teslim 8 | Çatı 3 | Çatı ve teras kapatma 2 | Teras kaplama 4 | İç mekân 3',
    'çipler ve sayılar: ' + cipMetni,
  );
  ok(cipler.every((c) => c.h >= 44), `çip yüksekliği ≥ 44 px (${cipler[0].h})`);
  const etiketler = await p.$$eval('figcaption', (l) => [...new Set(l.map((x) => x.textContent))]);
  const hizmetAdlari = ['Bungalov', 'Anahtar teslim', 'Çatı', 'Çatı ve teras kapatma', 'Teras kaplama', 'İç mekân'];
  ok(etiketler.every((e) => hizmetAdlari.includes(e)), 'kart etiketleri sadece hizmet adı: ' + etiketler.join(', '));

  await p.click('[data-filtre="cati"]');
  ok((await gorunen()) === 3 && p.url().endsWith('?hizmet=cati'), `Çatı filtresi: ${await gorunen()} kare, adres ${p.url().replace(ADRES, '')}`);
  ok(
    (await p.getAttribute('[data-filtre="cati"]', 'aria-pressed')) === 'true' &&
      (await p.getAttribute('[data-filtre="tumu"]', 'aria-pressed')) === 'false',
    'aria-pressed doğru',
  );
  ok((await p.textContent('[data-durum]')) === '3 fotoğraf', 'ekran okuyucuya duyuru: "3 fotoğraf"');

  // Büyük görüntü
  await p.locator('[data-etiketler]:not([hidden]) a[data-foto]').first().click();
  const durum = () =>
    p.evaluate(() => {
      const d = document.querySelector('[data-lightbox]');
      const i = d.querySelector('[data-buyuk]');
      const r = i.getBoundingClientRect();
      return {
        acik: d.open,
        etiket: d.querySelector('[data-etiket]').textContent,
        sayac: d.querySelector('[data-sayac]').textContent,
        yuklendi: i.complete && i.naturalWidth > 0,
        sigiyor: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight,
        oran: (r.width / r.height).toFixed(3),
        konum: i.style.objectPosition,
        html: document.documentElement.style.overflow,
        src: i.currentSrc.split('/').pop(),
      };
    });
  await p.waitForFunction(() => document.querySelector('[data-buyuk]').complete);
  let d = await durum();
  ok(d.acik && d.etiket === 'Çatı' && d.sayac === '1 / 3', `açıldı: "${d.etiket}" ${d.sayac}`);
  ok(d.yuklendi && d.sigiyor, `büyük görsel yüklendi ve ekrana sığıyor (${d.src})`);
  ok(d.html === 'hidden', 'arka sayfa kaymıyor');
  await p.keyboard.press('ArrowRight');
  d = await durum();
  ok(d.sayac === '2 / 3', '→ : ' + d.sayac);
  await p.keyboard.press('ArrowRight');
  await p.keyboard.press('ArrowRight');
  d = await durum();
  ok(d.sayac === '1 / 3', 'sondan başa döner: ' + d.sayac);
  await p.keyboard.press('ArrowLeft');
  d = await durum();
  ok(d.sayac === '3 / 3', '← başta iken sona: ' + d.sayac);
  await p.click('[data-sonraki]');
  d = await durum();
  ok(d.sayac === '1 / 3', 'sonraki butonu: ' + d.sayac);
  await p.click('[data-onceki]');
  d = await durum();
  ok(d.sayac === '3 / 3', 'önceki butonu: ' + d.sayac);
  const btn = await p.$$eval('[data-lightbox] button', (l) =>
    l.map((x) => Math.round(x.getBoundingClientRect().width) + 'x' + Math.round(x.getBoundingClientRect().height)),
  );
  ok(btn.every((x) => x === '48x48'), 'lightbox butonları 48×48: ' + btn.join(', '));

  // Kaydırma (fareyle sürükleme; dokunmatikte de aynı pointer olayları)
  const sahne = await p.locator('[data-sahne]').boundingBox();
  const y = sahne.y + sahne.height / 2;
  await p.mouse.move(sahne.x + sahne.width * 0.8, y);
  await p.mouse.down();
  await p.mouse.move(sahne.x + sahne.width * 0.2, y, { steps: 5 });
  await p.mouse.up();
  d = await durum();
  ok(d.sayac === '1 / 3' && d.acik, 'sola kaydırma bir sonrakine geçer, pencere kapanmaz: ' + d.sayac);
  await p.mouse.move(sahne.x + sahne.width * 0.2, y);
  await p.mouse.down();
  await p.mouse.move(sahne.x + sahne.width * 0.8, y, { steps: 5 });
  await p.mouse.up();
  d = await durum();
  ok(d.sayac === '3 / 3', 'sağa kaydırma bir öncekine: ' + d.sayac);

  // Kapatma: dialog'un close olayı eşzamansız, kısa bekleme gerekir.
  await p.keyboard.press('Escape');
  await p.waitForTimeout(150);
  d = await durum();
  const odak = await p.evaluate(() =>
    [...document.querySelectorAll('[data-etiketler]:not([hidden]) a[data-foto]')].indexOf(document.activeElement),
  );
  ok(!d.acik && d.html === '', 'Esc kapatır, sayfa kayması geri gelir');
  ok(odak === 2, 'odak en son bakılan kareye döner (3. kare): sıra ' + odak);
  await p.keyboard.press('Enter');
  await p.waitForTimeout(100);
  d = await durum();
  ok(d.acik && d.sayac === '3 / 3', 'klavyeyle (Enter) açılır: ' + d.sayac);
  await p.mouse.click(sahne.x + 4, sahne.y + 4);
  d = await durum();
  ok(!d.acik, 'fotoğrafın dışına tıklamak kapatır');

  // 14: büyük görüntüde alttan kırpılmış (galeri.json buyukKirp)
  await p.goto(ADRES + '/projeler/?hizmet=anahtar-teslim', { waitUntil: 'load' });
  ok(
    (await gorunen()) === 8 && (await p.getAttribute('[data-filtre="anahtar-teslim"]', 'aria-pressed')) === 'true',
    'adresten filtre: ?hizmet=anahtar-teslim → 8 kare, çip seçili',
  );
  await p.locator('a[data-foto][href*="/14-"]').click();
  await p.waitForFunction(() => document.querySelector('[data-buyuk]').complete);
  d = await durum();
  ok(d.oran === '1.778' && d.konum === '50% 0%', `14 kırpımlı: oran ${d.oran}, konum ${d.konum}`);
  await p.keyboard.press('Escape');

  await p.emulateMedia({ reducedMotion: 'reduce' });
  const gecis = await p.$eval('[data-filtre]', (c) => getComputedStyle(c).transitionProperty);
  ok(gecis === 'none', 'hareket azaltmada çip geçişi yok: ' + gecis);
  ok(konsol.length === 0, 'konsol hatası yok' + (konsol.length ? ': ' + konsol.join(' | ') : ''));
  await p.close();
}

// Izgara sütunları: 1280 px ve üstü 4, 1024-1279 px 3, altı 2.
baslik('/projeler/ ızgara');
for (const [w, beklenen] of [[390, 2], [768, 2], [1024, 3], [1279, 3], [1280, 4], [1440, 4], [1920, 4]]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  await p.goto(ADRES + '/projeler/', { waitUntil: 'load' });
  const sutun = await p.$$eval('[data-galeri] ul > li', (l) => new Set(l.map((x) => Math.round(x.getBoundingClientRect().left))).size);
  ok(sutun === beklenen, `${w} px: ${sutun} sütun`);
  await p.close();
}

await b.close();
bitir('galeri');
