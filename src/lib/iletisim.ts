// Telefon ve WhatsApp linkleri tek yerden (bilgiler src/data/firma.json'da; telefon ve WhatsApp aynı numara).
import firma from '../data/firma.json';

/** wa.me için sadece rakamlar (905438659866). */
export const whatsappNumarasi = () => firma.whatsapp.numara.replace(/\D/g, '');

export const whatsappLinki = (mesaj: string = firma.whatsapp.hazirMesaj) =>
  `https://wa.me/${whatsappNumarasi()}?text=${encodeURIComponent(mesaj)}`;

/** tel:+905438659866 */
export const telefonLinki = () => `tel:${firma.telefon.link.replace(/[^\d+]/g, '')}`;

/** "@yukselahsapbungalov" */
export const instagramAdi = () => `@${firma.instagram.kullaniciAdi}`;
