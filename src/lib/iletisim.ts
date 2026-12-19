// Telefon ve WhatsApp linkleri tek yerden (bilgiler src/data/firma.json'da).
// Bir bilgi hâlâ yer tutucuysa kırık link üretilmez: linkler İletişim sayfasına gider,
// sayfada da prototipteki gibi kısa bir etiket görünür ("[Telefon]").
import firma from '../data/firma.json';

/** Değer firma.json'da hâlâ "[YER TUTUCU: ...]" mı? */
export const yerTutucuMu = (deger: string) => deger.includes('[YER TUTUCU');

/** Bilgi geldiyse kendisini, gelmediyse "[etiket]" döndürür. */
export const goster = (deger: string, etiket: string) => (yerTutucuMu(deger) ? `[${etiket}]` : deger);

/** wa.me için sadece rakamlar; numara henüz yoksa boş. */
export function whatsappNumarasi(): string {
  const numara = firma.whatsapp.numara;
  return yerTutucuMu(numara) ? '' : numara.replace(/\D/g, '');
}

export function whatsappLinki(mesaj: string = firma.whatsapp.hazirMesaj): string {
  const numara = whatsappNumarasi();
  if (!numara) return '/iletisim/';
  return `https://wa.me/${numara}?text=${encodeURIComponent(mesaj)}`;
}

export function telefonLinki(): string {
  const numara = firma.telefon.link;
  if (yerTutucuMu(numara)) return '/iletisim/';
  return `tel:${numara.replace(/[^\d+]/g, '')}`;
}
