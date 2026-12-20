// Bütün testler: `npm run test`
// 1) Siteyi derler (astro build).
// 2) dist/ üzerinde tarayıcısız kontroller (scripts/test/statik.mjs).
// 3) Boş bir portta önizleme sunucusu açar (astro preview), tarayıcı testlerini sırayla ona karşı çalıştırır:
//    linkler (bütün iç linkler, # hedefleri, 404), düzen (bütün sayfalar, 360-1440 px), galeri (Projeler),
//    içerik (Hakkımızda, İletişim, Hizmetler).
// 4) Sunucuyu kapatır. Bir test bile başarısızsa çıkış kodu 1.
// Tek bir testi açık dev sunucusuna karşı çalıştırmak için: `node scripts/test/galeri.mjs`.
import { spawn, spawnSync } from 'node:child_process';
import net from 'node:net';

const NODE = process.execPath;
const ASTRO = 'node_modules/astro/bin/astro.mjs';
const TARAYICI_TESTLERI = ['linkler', 'duzen', 'galeri', 'icerik'];

function calistir(ad, env = {}) {
  console.log(`\n━━━━━━━━ ${ad} ━━━━━━━━`);
  const r = spawnSync(NODE, [`scripts/test/${ad}.mjs`], { stdio: 'inherit', env: { ...process.env, ...env } });
  return r.status === 0;
}

const bosPort = () =>
  new Promise((coz) => {
    const s = net.createServer().listen(0, '127.0.0.1', () => {
      const { port } = s.address();
      s.close(() => coz(port));
    });
  });

async function hazirBekle(adres, sunucu, sure = 30000) {
  const bitis = Date.now() + sure;
  while (Date.now() < bitis && sunucu.exitCode === null) {
    try {
      if ((await fetch(adres)).ok) return;
    } catch {}
    await new Promise((c) => setTimeout(c, 250));
  }
  // Astro aynı projede ikinci bir önizleme sunucusu açmaz ("Another astro preview server is already running").
  throw new Error(`Önizleme sunucusu açılmadı (${adres}):\n${sunucu.hata.trim()}`);
}

console.log('Derleniyor...');
const derleme = spawnSync(NODE, [ASTRO, 'build'], { encoding: 'utf8' });
if (derleme.status !== 0) {
  console.log(derleme.stdout, derleme.stderr);
  console.log('\nDERLEME BAŞARISIZ');
  process.exit(1);
}

const sonuc = { statik: calistir('statik') };

const port = await bosPort();
const adres = `http://127.0.0.1:${port}`;
// npx yerine node doğrudan: kill() sunucunun kendisini kapatır (arkada süreç kalmaz).
const sunucu = spawn(NODE, [ASTRO, 'preview', '--port', String(port), '--host', '127.0.0.1'], { stdio: ['ignore', 'pipe', 'pipe'] });
sunucu.hata = '';
sunucu.stdout.on('data', (d) => (sunucu.hata += d));
sunucu.stderr.on('data', (d) => (sunucu.hata += d));
try {
  await hazirBekle(adres + '/', sunucu);
  for (const ad of TARAYICI_TESTLERI) sonuc[ad] = calistir(ad, { ADRES: adres });
} finally {
  sunucu.kill();
}

console.log('\n━━━━━━━━ ÖZET ━━━━━━━━');
for (const [ad, gecti] of Object.entries(sonuc)) console.log(`  ${gecti ? '✓' : '✗'} ${ad}`);
const hepsi = Object.values(sonuc).every(Boolean);
console.log(hepsi ? '\nBütün testler geçti.' : '\nBAŞARISIZ TEST VAR.');
process.exit(hepsi ? 0 : 1);
