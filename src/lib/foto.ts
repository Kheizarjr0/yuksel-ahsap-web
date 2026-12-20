// İşlenmiş fotoğraflara (src/assets/projeler/<klasor>/<no>-<genislik>.webp) numarayla erişim.
// WebP'ler `npm run fotograf` ile zaten boyutlandırıldı; burada yeniden işlenmez,
// sadece <img srcset> için URL'ler toplanır.
import type { ImageMetadata } from 'astro';
import aciklamalar from '../data/fotograf-aciklamalari.json';

const dosyalar = import.meta.glob<{ default: ImageMetadata }>('/src/assets/projeler/**/*.webp', {
  eager: true,
});

export interface Foto {
  no: number;
  src: string;
  srcset: string;
  width: number;
  height: number;
  alt: string;
}

const fotolar = new Map<number, { w: number; meta: ImageMetadata }[]>();
for (const [yol, mod] of Object.entries(dosyalar)) {
  const eslesme = yol.match(/\/(\d+)-(\d+)\.webp$/);
  if (!eslesme) continue;
  const no = Number(eslesme[1]);
  const liste = fotolar.get(no) ?? [];
  liste.push({ w: Number(eslesme[2]), meta: mod.default });
  fotolar.set(no, liste);
}

export function foto(no: number): Foto {
  const surumler = fotolar.get(no);
  if (!surumler) throw new Error(`${no} numaralı fotoğraf src/assets/projeler altında yok.`);
  surumler.sort((a, b) => a.w - b.w);
  const enBuyuk = surumler[surumler.length - 1].meta;
  const alt = (aciklamalar as Record<string, string>)[String(no)];
  if (!alt) throw new Error(`${no} numaralı fotoğrafın açıklaması (alt) yok.`);
  return {
    no,
    src: surumler.find((s) => s.w >= 800)?.meta.src ?? enBuyuk.src,
    srcset: surumler.map((s) => `${s.meta.src} ${s.w}w`).join(', '),
    width: enBuyuk.width,
    height: enBuyuk.height,
    alt,
  };
}

/**
 * Yakınlaştırılmış (kırpılmış) fotoğraf için `sizes`: ekrandaki her genişlik `olcek` katına çıkar, böylece
 * tarayıcı srcset'ten yeterince büyük sürümü seçer. Ör. ("(min-width: 1024px) 498px, 100vw", 1.5)
 * → "(min-width: 1024px) calc(498px * 1.5), calc(100vw * 1.5)".
 */
export function olcekliBoyut(sizes: string, olcek = 1): string {
  if (olcek === 1) return sizes;
  return sizes
    .split(/,\s*(?![^()]*\))/)
    .map((parca) => {
      const m = parca.trim().match(/^(\([^)]*\)\s+)?(.+)$/)!;
      return `${m[1] ?? ''}calc(${m[2]} * ${olcek})`;
    })
    .join(', ');
}
