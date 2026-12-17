veriler = [
  /* ---------------- ARAÇ ---------------- */
  {
    id: 1001, category: "otomotiv", status: "active", city: "Lefkoşa", daysAgo: 0, views: 214, hue: 205,
    title: "Toyota Aqua 1.5 Hibrit, düşük kilometre, muayeneli",
    price: 615000, currency: "TRY",
    details: { body: "Otomobil", brand: "Toyota", model: "Aqua", year: 2018, km: 64000, fuel: "hibrit", gear: "otomatik", steering: "sag", color: "Beyaz" },
    description: "Japonya'dan ithal, sağdan direksiyon. Bakımları yetkili serviste yapıldı, yakıt tüketimi çok düşük. Takas düşünülmez.",
    seller: { name: "Mehmet Arıkan", phone: "+90 533 812 44 10", since: "2023" }
  },
  {
    id: 1002, category: "otomotiv", status: "active", city: "Girne", daysAgo: 1, views: 391, hue: 220,
    title: "Mercedes-Benz C200 AMG paket, sunroof",
    price: 38500, currency: "GBP",
    details: { body: "Otomobil", brand: "Mercedes-Benz", model: "C200", year: 2020, km: 48000, fuel: "benzin", gear: "otomatik", steering: "sol", color: "Gri" },
    description: "AMG paket, panoramik cam tavan, geri görüş kamerası. Tek sahibinden, boyasız. Girne merkezde görülebilir.",
    seller: { name: "Kaya Oto Galeri", phone: "+90 542 860 21 77", since: "2021" }
  },
  {
    id: 1003, category: "otomotiv", status: "active", city: "Gazimağusa", daysAgo: 2, views: 128, hue: 195,
    title: "Honda Fit 1.3, öğrenciye uygun ekonomik araç",
    price: 9800, currency: "EUR",
    details: { body: "Otomobil", brand: "Honda", model: "Fit", year: 2015, km: 102000, fuel: "benzin", gear: "otomatik", steering: "sag", color: "Mavi" },
    description: "Mezuniyet nedeniyle satılık. Klima, multimedya ekran, yeni lastikler. Gazimağusa üniversite bölgesinde.",
    seller: { name: "Deniz Yıldız", phone: "+90 548 330 19 52", since: "2024" }
  },
  {
    id: 1004, category: "otomotiv", status: "active", city: "İskele", daysAgo: 4, views: 87, hue: 190,
    title: "Nissan Note e-Power, şarj derdi yok",
    price: 720000, currency: "TRY",
    details: { body: "Otomobil", brand: "Nissan", model: "Note e-Power", year: 2019, km: 57000, fuel: "hibrit", gear: "otomatik", steering: "sag", color: "Kırmızı" },
    description: "e-Power sistem, şehir içinde 4 litre civarı yakar. Hasar kaydı yok.",
    seller: { name: "Hasan Öztürk", phone: "+90 533 701 64 08", since: "2022" }
  },
  {
    id: 1005, category: "otomotiv", status: "active", city: "Lefkoşa", daysAgo: 6, views: 455, hue: 210,
    title: "Volkswagen Amarok 3.0 V6 4Motion",
    price: 46000, currency: "GBP",
    details: { body: "Arazi / SUV", brand: "Volkswagen", model: "Amarok", year: 2021, km: 39000, fuel: "dizel", gear: "otomatik", steering: "sol", color: "Siyah" },
    description: "Kasa kapama, çeki demiri, deri koltuk. İş ve arazi için ideal.",
    seller: { name: "Lefkoşa Motors", phone: "+90 542 515 90 33", since: "2020" }
  },
  {
    id: 1006, category: "otomotiv", status: "active", city: "Güzelyurt", daysAgo: 9, views: 63, hue: 200,
    title: "Mazda Demio 1.3 Skyactiv, manuel",
    price: 395000, currency: "TRY",
    details: { body: "Otomobil", brand: "Mazda", model: "Demio", year: 2014, km: 128000, fuel: "benzin", gear: "manuel", steering: "sag", color: "Gümüş" },
    description: "Az yakan, temiz araç. Triger bakımı yeni yapıldı.",
    seller: { name: "Ali Rıza Demir", phone: "+90 533 445 72 91", since: "2023" }
  },

  /* ---------------- EMLAK ---------------- */
  {
    id: 2001, category: "emlak", status: "active", city: "Girne", daysAgo: 0, views: 302, hue: 168,
    title: "Alsancak'ta deniz manzaralı 2+1 daire, ortak havuz",
    price: 92000, currency: "GBP",
    details: { deal: "satilik", type: "İş Yeri", rooms: "2+1", m2: 95, floor: 2, age: 3, deed: "esdeger", furnished: true },
    description: "Denize 600 m, site içinde ortak havuz ve otopark. Tam eşyalı, hemen taşınmaya hazır. KDV ve trafo ödenmiştir.",
    seller: { name: "Akdeniz Emlak", phone: "+90 542 888 14 60", since: "2019" }
  },
  {
    id: 2002, category: "emlak", status: "active", city: "İskele", daysAgo: 1, views: 512, hue: 175,
    title: "Long Beach'te 1+1 sıfır residence dairesi",
    price: 78500, currency: "GBP",
    details: { deal: "satilik", type: "Daire", rooms: "1+1", m2: 62, floor: 5, age: 0, deed: "turk_kocani", furnished: false },
    description: "Plaja yürüme mesafesinde, spa, fitness ve kapalı havuz. Kiralama garantili yatırım fırsatı.",
    seller: { name: "Karpaz Yapı", phone: "+90 548 120 70 05", since: "2022" }
  },
  {
    id: 2003, category: "emlak", status: "active", city: "Lefkoşa", daysAgo: 2, views: 176, hue: 160,
    title: "Gönyeli'de öğrenciye uygun eşyalı 2+1 kiralık",
    price: 650, currency: "GBP",
    details: { deal: "kiralik", type: "Daire", rooms: "2+1", m2: 90, floor: 1, age: 8, deed: "turk_kocani", furnished: true },
    description: "Üniversitelere servis güzergahında. 1 depozito, 6 aylık peşin ödeme. Aidat kiraya dahil.",
    seller: { name: "Selin Kotomotiva", phone: "+90 533 290 41 18", since: "2024" }
  },
  {
    id: 2004, category: "emlak", status: "active", city: "Gazimağusa", daysAgo: 3, views: 98, hue: 165,
    title: "Sakarya bölgesinde 3+1 kiralık daire",
    price: 28000, currency: "TRY",
    details: { deal: "kiralik", type: "Daire", rooms: "3+1", m2: 125, floor: 3, age: 12, deed: "turk_kocani", furnished: false },
    description: "Asansörlü binada geniş daire. Aileye uygun, okullara yakın.",
    seller: { name: "Mağusa Gayrimenkul", phone: "+90 542 610 33 27", since: "2018" }
  },
  {
    id: 2005, category: "emlak", status: "active", city: "Girne", daysAgo: 5, views: 640, hue: 155,
    title: "Çatalköy'de özel havuzlu 4+1 villa",
    price: 385000, currency: "GBP",
    details: { deal: "satilik", type: "Villa", rooms: "4+1", m2: 260, floor: null, age: 2, deed: "turk_kocani", furnished: false },
    description: "Dağ ve deniz manzarası, 700 m² arsa içinde. Yerden ısıtma, akıllı ev sistemi, kapalı garaj.",
    seller: { name: "Akdeniz Emlak", phone: "+90 542 888 14 60", since: "2019" }
  },
  {
    id: 2006, category: "emlak", status: "active", city: "Güzelyurt", daysAgo: 8, views: 74, hue: 150,
    title: "Narenciye bahçeli 2 dönüm arsa",
    price: 65000, currency: "EUR",
    details: { deal: "satilik", type: "Arsa", rooms: "-", m2: 2676, floor: null, age: null, deed: "tahsis", furnished: false },
    description: "Portakal bahçesi, sulama kuyusu mevcut. Ana yola cepheli.",
    seller: { name: "Hüseyin Tekin", phone: "+90 533 860 15 44", since: "2021" }
  },

  /* ---------------- 2. EL EŞYA ---------------- */
  {
    id: 3001, category: "ikinciel", status: "active", city: "Lefkoşa", daysAgo: 0, views: 143, hue: 24,
    title: "iPhone 15 128 GB, kutulu, pil sağlığı %94",
    price: 38500, currency: "TRY",
    details: { sub: "Elektronik", condition: "az_kullanilmis", brand: "Apple" },
    description: "Çiziksiz, ilk günden kılıf ve ekran koruyucu ile kullanıldı. Faturası mevcut.",
    seller: { name: "Ece Şahin", phone: "+90 548 712 90 63", since: "2024" }
  },
  {
    id: 3002, category: "ikinciel", status: "active", city: "Girne", daysAgo: 1, views: 66, hue: 32,
    title: "3+3+1 koltuk takımı, kumaşı yeni",
    price: 450, currency: "GBP",
    details: { sub: "Mobilya", condition: "kullanilmis", brand: "İstikbal" },
    description: "Taşınma nedeniyle satılık. Yataklı kanepe, gri kumaş. Nakliye alıcıya aittir.",
    seller: { name: "Sarah Mitchell", phone: "+90 533 902 18 35", since: "2023" }
  },
  {
    id: 3003, category: "ikinciel", status: "active", city: "Gazimağusa", daysAgo: 3, views: 211, hue: 18,
    title: "PlayStation 5 + 2 kol + 3 oyun",
    price: 21000, currency: "TRY",
    details: { sub: "Elektronik", condition: "az_kullanilmis", brand: "Sony" },
    description: "Diskli sürüm. FC 25, GTA V ve Spider-Man 2 dahil. Öğrenci evinden.",
    seller: { name: "Can Aydın", phone: "+90 542 340 66 12", since: "2025" }
  },
  {
    id: 3004, category: "ikinciel", status: "active", city: "İskele", daysAgo: 6, views: 39, hue: 36,
    title: "Bosch No-Frost buzdolabı, A++",
    price: 320, currency: "EUR",
    details: { sub: "Beyaz eşya", condition: "kullanilmis", brand: "Bosch" },
    description: "Sorunsuz çalışıyor, 4 yıllık. Ölçüler 186x60 cm.",
    seller: { name: "Olga Petrova", phone: "+90 548 211 47 80", since: "2024" }
  },
  {
    id: 3005, category: "ikinciel", status: "active", city: "Lefke", daysAgo: 10, views: 52, hue: 28,
    title: "Trek Marlin 7 dağ bisikleti, 29 jant",
    price: 14500, currency: "TRY",
    details: { sub: "Spor", condition: "az_kullanilmis", brand: "Trek" },
    description: "Hidrolik disk fren, M beden. Az kullanıldı, bakımları yapıldı.",
    seller: { name: "Murat Kılıç", phone: "+90 533 615 28 03", since: "2022" }
  }
];