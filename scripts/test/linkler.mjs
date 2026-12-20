// İç linkler: ana sayfadan başlayıp menü, alt bilgi ve sayfa içindeki bütün iç linkleri izler.
// Her sayfa: 200 döner, tek h1 var, işaret ([YER TUTUCU] vb.) yok ve tasarımlı (main koyu bir giriş bölümüyle
// başlar; eski /hizmetler/ gibi düz başlık + liste sayfası bu testte kalır). # ile verilen hedef sayfada var.
// Bilinmeyen adres: 404 kodu + tasarımlı 404 sayfası (başlık, ana sayfa ve "Ücretsiz keşif" butonları, ≥44 px).
import { ADRES, ok, baslik, bitir, tarayiciAc } from './ortak.mjs';

const ziyaret = new Map(); // yol → { durum, html }
const hedefler = []; // { kaynak, yol, parca }
const kuyruk = ['/'];

const icLinkler = (html) =>
  [...html.matchAll(/<a\s[^>]*href="([^"]+)"/g)]
    .map((m) => m[1].replace(/&amp;/g, '&'))
    .filter((h) => h.startsWith('/') || h.startsWith('#'));

while (kuyruk.length) {
  const yol = kuyruk.shift();
  if (ziyaret.has(yol)) continue;
  const yanit = await fetch(ADRES + yol);
  const html = await yanit.text();
  ziyaret.set(yol, { durum: yanit.status, html });
  for (const h of icLinkler(html)) {
    const [y, parca] = h.split('#');
    const hedef = y || yol;
    if (parca) hedefler.push({ kaynak: yol, yol: hedef, parca });
    if (!/\.(webp|png|jpe?g|svg)$/.test(hedef) && !ziyaret.has(hedef)) kuyruk.push(hedef);
  }
}

baslik(`İç sayfalar (${ziyaret.size})`);
for (const [yol, { durum, html }] of [...ziyaret].sort()) {
  const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1] ?? '';
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  const isaret = /YER TUTUCU|DOĞRULANACAK|ÖRNEK - /.test(html);
  const tasarimli = /^<section class="[^"]*bg-antrasit/.test(main.replace(/<!--[\s\S]*?-->/g, '').trim());
  const sorun = [durum !== 200 && `durum ${durum}`, h1 !== 1 && `${h1} h1`, isaret && 'işaret var', !tasarimli && 'tasarımsız (koyu girişle başlamıyor)'].filter(Boolean);
  ok(sorun.length === 0, yol + (sorun.length ? ': ' + sorun.join(', ') : ''));
}

baslik(`# hedefleri (${new Set(hedefler.map((h) => h.yol + '#' + h.parca)).size} farklı)`);
for (const h of [...new Map(hedefler.map((h) => [h.yol + '#' + h.parca, h])).values()]) {
  const html = ziyaret.get(h.yol)?.html ?? '';
  ok(html.includes(`id="${h.parca}"`), `${h.yol}#${h.parca} (ilk görüldüğü: ${h.kaynak})`);
}

baslik('Menü ve alt bilgi');
const ana = ziyaret.get('/').html;
ok(/<header[\s\S]*href="\/hizmetler\/"[\s\S]*<\/header>/.test(ana), 'üst bar: Hizmetler → /hizmetler/');
ok(/<footer[\s\S]*href="\/hizmetler\/"[\s\S]*<\/footer>/.test(ana), 'alt bilgi: Hizmetler → /hizmetler/');
const aktif = (yol) => ziyaret.get(yol).html.match(/<a href="\/hizmetler\/"(?: aria-current="([a-z]+)")?/)?.[1] ?? 'yok';
ok(aktif('/hizmetler/') === 'page', `/hizmetler/'de "Hizmetler" aktif (aria-current=${aktif('/hizmetler/')})`);
ok(aktif('/hizmetler/cati/') === 'true', `/hizmetler/cati/'de "Hizmetler" üst sayfa (aria-current=${aktif('/hizmetler/cati/')})`);
ok(aktif('/projeler/') === 'yok', '/projeler/\'de "Hizmetler" aktif değil');

baslik('404');
const yok = await fetch(ADRES + '/boyle-bir-sayfa-yok/');
const yokHtml = await yok.text();
ok(yok.status === 404, `bilinmeyen adres 404 döner (${yok.status})`);
ok(yokHtml.includes('<h1>Bu sayfa yok.</h1>') && yokHtml.includes('name="robots" content="noindex"'), 'tasarımlı 404 sayfası, arama motorlarına kapalı');
const b = await tarayiciAc();
for (const w of [360, 1440]) {
  const p = await b.newPage({ viewport: { width: w, height: 800 }, isMobile: w < 1024, hasTouch: w < 1024 });
  await p.goto(ADRES + '/boyle-bir-sayfa-yok/', { waitUntil: 'load' });
  const r = await p.evaluate(() => ({
    tasma: document.documentElement.scrollWidth - innerWidth,
    butonlar: [...document.querySelectorAll('main a.btn')].map((a) => {
      const k = a.getBoundingClientRect();
      return { href: a.getAttribute('href'), metin: a.textContent.trim(), h: Math.round(k.height), gorunur: k.width > 0 };
    }),
  }));
  const beklenen = r.butonlar.map((x) => x.href).join(' ') === '/iletisim/#kesif /';
  ok(
    beklenen && r.butonlar.every((x) => x.gorunur && x.h >= 44) && r.tasma <= 0,
    `${w} px: ${r.butonlar.map((x) => `"${x.metin}" (${x.h} px)`).join(', ')}, taşma ${r.tasma}`,
  );
  await p.close();
}
await b.close();

bitir('linkler');
