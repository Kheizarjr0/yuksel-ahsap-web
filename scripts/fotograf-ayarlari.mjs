// Fotoğraf başına işlem ayarları. Kaynak: kaynak/fotograf-envanteri.md
//
// İzin verilen düzenlemeler (CLAUDE.md): kırpma, düzleştirme, ışık, kontrast, renk dengesi,
// boyutlandırma. İşçiliği değiştiren hiçbir şey (rötuş, nesne silme, keskinleştirme) yapılmaz.
//
// `islem` alanları (hepsi isteğe bağlı, bu sırayla uygulanır):
//   perspektif   : 0–0.3   Alta doğru daralan dikeyleri açar (aşağı eğik çekim). Alt kenarı yatayda büyütür.
//   aci          : derece  Döndürme. Pozitif = saat yönü. Boş köşeler otomatik kırpılır (en-boy oranı korunur).
//   kirp         : { ust, alt, sol, sag } kenarlardan kesilecek oran (0–1).
//   golge        : >1 koyu tonları açar (gama eğrisi; açık tonlar az etkilenir).
//   beyazDengesi : [r, g, b] doğrusal ışıkta kanal çarpanları (renk sapmasını düzeltir).
//   tonAyarlari  : [{ merkez, genislik, doygunluk, parlaklik }]  Sadece belirli bir ton aralığını
//                  (derece: 188 turkuaz, 225 gök mavisi) etkiler; kenarlara doğru yumuşakça azalır.
//   doygunluk    : genel doygunluk çarpanı (1 = değişmez).
//   parlaklik    : genel parlaklık çarpanı (1 = değişmez).
//   kontrast     : 1 = değişmez, >1 artırır.
//
// `bekliyor`: ayarı henüz yapılmamış fotoğraf. Script bunları atlar.
// `kaynakKlasor`: kaynak, çıktı klasöründen farklıysa (6.jpeg kontrol-edilecek/ altında duruyor).

export const fotograflar = [
  // --- Bungalov ---
  {
    no: 2,
    klasor: 'bungalov',
    // Ultra geniş açı. Ölçüm: kapı kenarları 0,1° ve -0,5° → dikeyler düz, döndürme gereksiz.
    // Bozulma en çok öndeki çimende hissediliyor: alttan hafif kırpma.
    islem: { kirp: { alt: 0.1 } },
  },
  { no: 4, klasor: 'bungalov', islem: {} },
  {
    no: 5,
    klasor: 'bungalov',
    // Gökyüzü yapay doygun mavi (R1 G63 B210). Sadece mavi tonlar sakinleştirilir;
    // havuzun turkuazı ve LED'lerin amberi gerçek ışık, korunur.
    // Gemini ikinci görüşü: havuzun turkuazı hâlâ neon, gökyüzü hafif mat → ikisi de az miktar ayarlandı.
    islem: {
      tonAyarlari: [
        { merkez: 225, genislik: 28, doygunluk: 0.62, parlaklik: 0.94 }, // gökyüzü
        { merkez: 188, genislik: 16, doygunluk: 0.88 }, // havuz turkuazı
      ],
      doygunluk: 0.94,
    },
  },
  { no: 10, klasor: 'bungalov', islem: {} },
  {
    no: 16,
    klasor: 'bungalov',
    // Deck'in alt kenarı ~1120 px, kereste yığını 1135 px'ten başlıyor: hemen altından kesilir.
    islem: { kirp: { alt: 0.058 } },
  },

  // --- Anahtar teslim ---
  { no: 3, klasor: 'anahtar-teslim', islem: {} },
  { no: 11, klasor: 'anahtar-teslim', islem: {} },
  {
    no: 12,
    klasor: 'anahtar-teslim',
    // Turuncu sapma: antrasit kapı çerçevesi R46 G26 B14 ölçüldü (nötr olmalıydı).
    // Tam nötrleme çam lambriyi soldurur; kısmi düzeltme yapılır, ahşap sıcak kalır.
    islem: {
      beyazDengesi: [0.9, 1.04, 1.38],
      doygunluk: 0.95,
    },
  },
  {
    no: 13,
    klasor: 'anahtar-teslim',
    // 12 ile aynı oda tipi ve aynı turuncu sapma (ortalama R171 G103 B45): 12'nin onaylanan ayarı.
    islem: { beyazDengesi: [0.9, 1.04, 1.38], doygunluk: 0.95 },
  },
  {
    no: 14,
    klasor: 'anahtar-teslim',
    // Sağ alttaki artık (rulo, kova, karton) evin tabanıyla aynı hizada: tamamen temizlemek ayakları
    // ve merdiveni keser. Dengeli kırpma: rulo ve dağınık parçalar gider, ayaklar kalır.
    islem: { kirp: { alt: 0.12 } },
  },
  { no: 17, klasor: 'anahtar-teslim', islem: {} },
  {
    no: 18,
    klasor: 'anahtar-teslim',
    // Zemindeki dağınıklık ve sağdaki boru/hortum yığını: alttan ve sağdan kırpma.
    islem: { kirp: { alt: 0.14, sag: 0.09 } },
  },
  { no: 19, klasor: 'anahtar-teslim', islem: {} },
  // 6: Mahir onayladı, tek başına iç mekân görseli olarak kullanılacak. 9 ile önce/sonra çifti YAPILMAZ.
  // Düzenleme yok, sadece boyutlandırma.
  { no: 6, kaynakKlasor: 'kontrol-edilecek', klasor: 'anahtar-teslim', islem: {} },

  // --- Teras kaplama ---
  {
    no: 15,
    klasor: 'teras-kaplama',
    // Aşağı doğru, geniş açıyla çekilmiş: dikeyler alta doğru daralıyor (kapı çerçevesi 4,2° yatık).
    // Kısmi perspektif + hafif döndürme. Tam düzeltme ön plandaki dikmeyi aşırı gerer.
    // (0.12 denendi; Gemini ön planda hafif gerilme gördü → 0.10.)
    islem: {
      perspektif: 0.1,
      aci: -1.5,
    },
  },

  // --- Çatı ve teras kapatma ---
  { no: 1, klasor: 'cati-teras-kapatma', islem: {} },

  // --- Çatı ---
  { no: 8, klasor: 'cati', islem: {} },
  { no: 23, klasor: 'cati', islem: {} },

  // --- Yapım süreci ---
  {
    no: 7,
    klasor: 'yapim-sureci',
    // Gece çekimi, çok karanlık (ortalama R83 G68 B39). Gölgeler açılır; yerdeki aletler
    // yapım sürecinin gerçek parçası, kırpılmaz.
    islem: { golge: 1.35, parlaklik: 1.04 },
  },
  { no: 9, klasor: 'yapim-sureci', islem: {} },
  { no: 20, klasor: 'yapim-sureci', islem: {} },
  { no: 21, klasor: 'yapim-sureci', islem: {} },
  { no: 22, klasor: 'yapim-sureci', islem: {} },
];

/** Üretilecek WebP genişlikleri. Orijinalden geniş olanlar üretilmez (büyütme yok). */
export const genislikler = [400, 800, 1600];
export const webpKalite = 80;
