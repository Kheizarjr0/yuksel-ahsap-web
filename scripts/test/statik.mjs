// Derlenmiş site (dist/) üzerinde, tarayıcısız kontroller. Önce `npm run build`.
// - Her sayfa: title ≤ 60, description ≤ 150 karakter, tek h1, LocalBusiness schema.
// - İşaret kalmamış: [YER TUTUCU], [DOĞRULANACAK], [ÖRNEK - DOĞRULANACAK].
// - İletişim: telefon ve WhatsApp linkleri firma.json'daki numaraya gidiyor; e-posta (mailto) yok.
// - Firma kuralları (CLAUDE.md): teslim süresi yalnızca bungalov ve anahtar teslimde; "sarı çam iskelet" yalnızca
//   bungalovla ilgili yerde; harita bölümü adres gelene kadar yok.
import fs from 'node:fs';
import path from 'node:path';
import firma from '../../src/data/firma.json' with { type: 'json' };
import { SAYFALAR, ok, baslik, bitir } from './ortak.mjs';

const coz = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const oku = (yol) => fs.readFileSync(path.join('dist', yol, 'index.html'), 'utf8');

const tel = `tel:${firma.telefon.link}`;
const wa = `https://wa.me/${firma.whatsapp.numara}`;
const SURELI = ['/hizmetler/bungalov-ev/', '/hizmetler/anahtar-teslim/'];

for (const yol of SAYFALAR) {
  const h = oku(yol);
  baslik(yol);
  const title = coz(h.match(/<title>(.*?)<\/title>/)?.[1] ?? '');
  const desc = coz(h.match(/<meta name="description" content="(.*?)"/)?.[1] ?? '');
  ok(title.length > 0 && title.length <= 60, `title (${title.length}): ${title}`);
  ok(desc.length > 0 && desc.length <= 150, `description (${desc.length})`);
  ok((h.match(/<h1[\s>]/g) ?? []).length === 1, 'tek h1');

  const ld = h.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1];
  const j = ld ? JSON.parse(ld) : {};
  ok(
    j['@type'] === 'LocalBusiness' &&
      j.name === firma.resmiAd &&
      j.telephone === firma.telefon.link &&
      j.areaServed?.name === 'Türkiye' &&
      j.openingHours === 'Mo-Su' &&
      j.sameAs?.includes(firma.instagram.link) &&
      !('email' in j),
    'LocalBusiness schema (ad, telefon, Türkiye, Mo-Su, Instagram; e-posta yok)',
  );

  const isaret = h.match(/YER TUTUCU|DOĞRULANACAK|ÖRNEK - /g) ?? [];
  ok(isaret.length === 0, 'işaret yok' + (isaret.length ? ': ' + isaret.join(', ') : ''));

  const telLinkleri = [...h.matchAll(/href="(tel:[^"]*)"/g)].map((m) => m[1]);
  const waLinkleri = [...h.matchAll(/href="(https:\/\/wa\.me\/[^"?]*)/g)].map((m) => m[1]);
  ok(
    telLinkleri.length > 0 && telLinkleri.every((l) => l === tel) && waLinkleri.length > 0 && waLinkleri.every((l) => l === wa),
    `telefon (${telLinkleri.length}) ve WhatsApp (${waLinkleri.length}) linkleri doğru numaraya`,
  );
  ok(!h.includes('mailto:'), 'e-posta linki yok');

  const sure = h.includes(firma.teslimSuresi);
  ok(sure === SURELI.includes(yol), `teslim süresi ${SURELI.includes(yol) ? 'yazıyor' : 'yazmıyor'}`);
}

baslik('Firma kuralları');
// Bungalov kartı (link) dışında "sarı çam iskelet / karkas" yok: anahtar teslimde iskelet müşteriye göre.
for (const yol of ['/', '/hizmetler/', '/hizmetler/anahtar-teslim/', '/hakkimizda/']) {
  const metin = oku(yol).replace(/<a href="\/hizmetler\/bungalov-ev\/"[\s\S]*?<\/a>/g, '');
  const bulunan = metin.match(/sarı çam (iskelet|karkas)|iskeleti sarı çam/gi) ?? [];
  ok(bulunan.length === 0, `${yol}: bungalov dışında "sarı çam iskelet" yok` + (bulunan.length ? ': ' + bulunan.join(', ') : ''));
}
const anahtarMalzeme = oku('/hizmetler/anahtar-teslim/').match(/id="malzemeler"[\s\S]*?<\/section>/)?.[0] ?? '';
ok(anahtarMalzeme.includes('Ahşap cinsi isteğinize göre seçilir.') && !/sarı çam/i.test(anahtarMalzeme), 'anahtar teslim: iskelet ahşabı isteğe göre');
const iletisim = oku('/iletisim/');
const haritaBekleniyor = Boolean(firma.adres.acikAdres && firma.adres.haritaLinki);
ok(
  iletisim.includes('id="atolye"') === haritaBekleniyor && iletisim.includes('Yol tarifi') === haritaBekleniyor,
  `harita bölümü ve "Yol tarifi" ${haritaBekleniyor ? 'var' : 'yok (adres girilmedi)'}`,
);

bitir('statik');
