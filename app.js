const UPCOMING_PLACEMENTS = [
  {
    id: "up-hsk-2026",
    kurum: "Hakimler ve Savcılar Kurulu (HSK)",
    baslik: "7 Veri Hazırlama ve Kontrol İşletmeni (VHKİ)",
    durum: "open",
    durumLabel: "Başvurusu Açık",
    tarihLabel: "Son Gün: 18 Aralık 2026",
    hedefTarih: "2026-12-18",
    minPuan: 70,
    puanBandi: "KPSS P3 ≥ 70",
    nitelik: "Lisans + Bilgisayar Dersi (Transkript) / Klavye",
    aciklama: "Kariyer Kapısı üzerinden online başvuru. 3 dakikada en az 90 kelime klavye uygulaması ve sözlü sınav bulunur.",
    url: "https://kariyerkapisi.gov.tr/isealim"
  },
  {
    id: "up-osym-2026-2",
    kurum: "ÖSYM Merkezi Yerleştirme (KPSS-2026/2)",
    baslik: "Tüm Türkiye 4001 & 6225 Merkezi Kadrolar",
    durum: "soon",
    durumLabel: "Çok Yakında",
    tarihLabel: "Beklenen: Aralık 2026 Sonu – Ocak 2027",
    hedefTarih: "2026-12-28",
    minPuan: 88,
    puanBandi: "88 – 97+ P3 (Mülakatsız)",
    nitelik: "4001 (Herhangi bir lisans) & 6225 (Üni. Bilgisayar Dersi)",
    aciklama: "DHMİ, AFAD, Üniversiteler, İl Özel İdareleri ve Bakanlıkların mülakatsız doğrudan puan üstünlüklü merkezi atama dönemi.",
    url: "https://ais.osym.gov.tr/"
  },
  {
    id: "up-adalet-2027",
    kurum: "Adalet Bakanlığı & CTE (4/B Sözleşmeli)",
    baslik: "Zabıt Katibi, Mübaşir & İnfaz Koruma Memuru",
    durum: "soon",
    durumLabel: "Çok Yakında",
    tarihLabel: "Beklenen: 2027 1. Çeyrek",
    hedefTarih: "2027-02-15",
    minPuan: 70,
    puanBandi: "70 – 79 P3 (81 İl)",
    nitelik: "Lisans P3 ≥ 70 + Üniversite Bilgisayar Dersi Transkripti",
    aciklama: "Büyükşehirlerde (İstanbul, İzmir, Ankara, Bursa) taban puanlar 70–75 bandına kadar düşer. Zabıt Katipliğinde bilgisayar dersi geçerlidir.",
    url: "https://pgm.adalet.gov.tr/"
  },
  {
    id: "up-gsb-2027",
    kurum: "Gençlik ve Spor Bakanlığı (GSB)",
    baslik: "Yurt Yönetim & Büro Personeli (4/B)",
    durum: "planned",
    durumLabel: "Planlanan Dönem",
    tarihLabel: "Beklenen: 2027 1. Çeyrek",
    hedefTarih: "2027-03-01",
    minPuan: 76,
    puanBandi: "76 – 83 P3",
    nitelik: "4001 / Öğretmenlik Mezunları (KPSS P3)",
    aciklama: "Eğitim fakültesi ve lisans mezunlarının en çok tercih ettiği 4/B alımlarından biridir; il bazlı taban puanla yerleştirme yapılır.",
    url: "https://kariyerkapisi.gov.tr/isealim"
  },
  {
    id: "up-ashb-2027",
    kurum: "Aile ve Sosyal Hizmetler Bakanlığı (ASHB)",
    baslik: "Büro Personeli & Destek Kadroları (4/B)",
    durum: "planned",
    durumLabel: "Planlanan Dönem",
    tarihLabel: "Beklenen: 2027 1–2. Çeyrek",
    hedefTarih: "2027-04-01",
    minPuan: 78,
    puanBandi: "78 – 84 P3",
    nitelik: "4001 Lisans P3 (Mülakatsız Puan Sıralaması)",
    aciklama: "ÖSYM dışı en büyük mülakatsız 4/B büro personeli alımlarından biridir. Tercihler Kariyer Kapısı üzerinden alınır.",
    url: "https://kariyerkapisi.gov.tr/isealim"
  },
  {
    id: "up-belediye-2026",
    kurum: "Büyükşehir & İlçe Belediyeleri",
    baslik: "Zabıta Memuru, İtfaiye Eri & Düz Memur",
    durum: "open",
    durumLabel: "Sürekli Yayınlanıyor",
    tarihLabel: "Haftalık Yeni İlanlar (SBB / Memurlar)",
    hedefTarih: "2026-12-31",
    minPuan: 60,
    puanBandi: "60 – 75 P3",
    nitelik: "Lisans P3 ≥ 60–70 + (Bazılarında B Ehliyet / 6225)",
    aciklama: "Telegram botunuz (@Atamalik_bot) SBB ve Memurlar.net üzerinden yeni belediye ilanlarını açıldığı gün telefonunuza bildirir.",
    url: "https://kamuilan.sbb.gov.tr/"
  }
];

const CURATED_JOBS = [
  {
    id: "hsk-vhki-2026",
    kurum: "Hakimler ve Savcılar Kurulu (HSK)",
    pozisyon: "7 Veri Hazırlama ve Kontrol İşletmeni (VHKİ)",
    minPuan: 70,
    kpssLabel: "2026 KPSS P3 ≥ 70",
    bitis: "2026-12-18",
    yontem: "Online (Kariyer Kapısı)",
    url: "https://kariyerkapisi.gov.tr/isealim",
    notlar: [
      "Üniversitede bilgisayar dersi almış olmak transkript ile sertifika yerine geçebilir (kurumdan teyit önerilir).",
      "3 dakikada yanlışsız en az 90 kelime klavye uygulama sınavı ve sözlü sınav vardır."
    ]
  },
  {
    id: "ytb-alan-uzmani-2026",
    kurum: "Yurtdışı Türkler ve Akraba Topluluklar Bşk. (YTB)",
    pozisyon: "11 Sözleşmeli Alan Uzmanı (Ankara)",
    minPuan: 0,
    kpssLabel: "KPSS Şartsız (YDS B + Tecrübe)",
    bitis: "2026-12-25",
    yontem: "Online (Kariyer Kapısı)",
    url: "https://kariyerkapisi.gov.tr/IlanDetay?i=69b5a525-b69a-4bc9-ae9e-a92c05fc3e9c",
    notlar: [
      "Herhangi bir lisans mezunu başvurabilir, KPSS istenmiyor.",
      "YDS en az B düzeyi yabancı dil ve ilgili alanlarda 2–3 yıl tecrübe şartı var."
    ]
  }
];

const COORDS = {
  "Çanakkale": [72, 128], "İstanbul": [146, 86], "Kocaeli": [182, 98], "Sakarya": [206, 98],
  "Bursa": [155, 118], "İzmir": [84, 188], "Eskişehir": [214, 144], "Kütahya": [172, 152],
  "Muğla": [132, 252], "Antalya": [232, 268], "Konya": [298, 214], "Bolu": [242, 102],
  "Kastamonu": [332, 74], "Ankara": [288, 140], "Kayseri": [396, 188], "Samsun": [422, 68],
  "Amasya": [406, 98], "Adana": [392, 262], "Mersin": [348, 272], "Hatay": [426, 286],
  "Gaziantep": [468, 262], "Kahramanmaraş": [460, 226], "Sivas": [468, 144],
  "Malatya": [504, 196], "Şanlıurfa": [534, 252], "Diyarbakır": [584, 218],
  "Trabzon": [548, 88], "Rize": [584, 82], "Erzincan": [556, 146], "Erzurum": [612, 130],
  "Mardin": [602, 244], "Siirt": [648, 222], "Şırnak": [674, 236],
  "Kars": [678, 102], "Ağrı": [696, 142], "Iğdır": [724, 124],
  "Van": [714, 186], "Hakkari": [726, 236], "Sinop": [380, 62]
};

const ZOOM_BOXES = {
  all: "0 0 800 380",
  west: "25 45 330 280",
  mid: "240 35 340 280",
  east: "460 45 330 260"
};

const PLACEMENTS = [
  { id: "r1", il: "Malatya", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2026/1", kontenjan: 1, taban: 97.00, kod: "4001, 7322" },
  { id: "r2", il: "Rize", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2026/1", kontenjan: 1, taban: 96.98, kod: "4001, 7322" },
  { id: "r3", il: "Çanakkale", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2026/1", kontenjan: 1, taban: 95.84, kod: "4001, 7322" },
  { id: "r4", il: "İstanbul", kurum: "Türkiye Yazma Eserler Kurumu Bşk.", grup: "Diğer", unvan: "Memur", donem: "KPSS-2026/1", kontenjan: 1, taban: 92.77, kod: "4001" },
  { id: "r5", il: "Siirt", kurum: "Afet ve Acil Durum Yönetimi Bşk. (AFAD)", grup: "AFAD", unvan: "Ambar Memuru", donem: "KPSS-2026/1", kontenjan: 1, taban: 92.63, kod: "4001" },
  { id: "r6", il: "Bolu", kurum: "Bolu Abant İzzet Baysal Üniversitesi", grup: "Üniversite", unvan: "Büro Personeli", donem: "KPSS-2026/1", kontenjan: 1, taban: 91.48, kod: "4001" },
  { id: "r7", il: "Amasya", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2025/2", kontenjan: 1, taban: 97.86, kod: "4001, 7322" },
  { id: "r8", il: "Mardin", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2025/2", kontenjan: 1, taban: 97.08, kod: "4001, 7322" },
  { id: "r9", il: "Malatya", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2025/2", kontenjan: 1, taban: 96.50, kod: "4001, 7322" },
  { id: "r10", il: "Rize", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2025/2", kontenjan: 1, taban: 95.86, kod: "4001, 7322" },
  { id: "r11", il: "Van", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2025/2", kontenjan: 1, taban: 95.57, kod: "4001, 7322" },
  { id: "r12", il: "Erzincan", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2025/2", kontenjan: 1, taban: 95.46, kod: "4001, 7322" },
  { id: "r13", il: "Şırnak", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2025/2", kontenjan: 1, taban: 95.25, kod: "4001, 7322" },
  { id: "r14", il: "Erzurum", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2025/2", kontenjan: 1, taban: 95.03, kod: "4001, 7322" },
  { id: "r15", il: "Kars", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2025/2", kontenjan: 1, taban: 94.48, kod: "4001, 7322" },
  { id: "r16", il: "Iğdır", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2025/2", kontenjan: 1, taban: 94.44, kod: "4001, 7322" },
  { id: "r17", il: "Hakkari", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2025/2", kontenjan: 1, taban: 94.30, kod: "4001, 7322" },
  { id: "r18", il: "İstanbul", kurum: "Mimar Sinan Güzel Sanatlar Üniversitesi", grup: "Üniversite", unvan: "Büro Personeli", donem: "KPSS-2025/2", kontenjan: 1, taban: 91.49, kod: "4001" },
  { id: "r19", il: "Şanlıurfa", kurum: "Şanlıurfa Su ve Kanalizasyon İdaresi (ŞUSKİ)", grup: "ŞUSKİ", unvan: "VHKİ (6225 Bilgisayar)", donem: "KPSS-2025/2", kontenjan: 6, taban: 90.86, kod: "4001, 6225" },
  { id: "r20", il: "Muğla", kurum: "Muğla Sıtkı Koçman Üniversitesi", grup: "Üniversite", unvan: "Koruma ve Güvenlik", donem: "KPSS-2025/2", kontenjan: 1, taban: 89.08, kod: "4001, 6551" },
  { id: "r21", il: "Amasya", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2025/1", kontenjan: 1, taban: 97.86, kod: "4001, 7322" },
  { id: "r22", il: "Malatya", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2025/1", kontenjan: 1, taban: 96.11, kod: "4001, 7322" },
  { id: "r23", il: "Ağrı", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2025/1", kontenjan: 1, taban: 95.68, kod: "4001, 7322" },
  { id: "r24", il: "Hakkari", kurum: "Devlet Hava Meydanları İşletmesi (DHMİ)", grup: "DHMİ", unvan: "Memur", donem: "KPSS-2025/1", kontenjan: 1, taban: 94.80, kod: "4001, 7322" },
  { id: "r25", il: "Hatay", kurum: "Afet ve Acil Durum Yönetimi Bşk. (AFAD)", grup: "AFAD", unvan: "Ambar Memuru", donem: "KPSS-2025/1", kontenjan: 1, taban: 92.57, kod: "4001" },
  { id: "r26", il: "Kars", kurum: "Afet ve Acil Durum Yönetimi Bşk. (AFAD)", grup: "AFAD", unvan: "VHKİ", donem: "KPSS-2025/1", kontenjan: 1, taban: 91.76, kod: "4001" },
  { id: "r27", il: "Siirt", kurum: "Afet ve Acil Durum Yönetimi Bşk. (AFAD)", grup: "AFAD", unvan: "Ambar Memuru", donem: "KPSS-2025/1", kontenjan: 1, taban: 91.59, kod: "4001" },
  { id: "r28", il: "Kastamonu", kurum: "Kastamonu İl Özel İdaresi", grup: "İl Özel İdaresi", unvan: "VHKİ", donem: "KPSS-2025/1", kontenjan: 5, taban: 91.57, kod: "4001, 6225" },
  { id: "r29", il: "Ankara", kurum: "Atatürk Kültür Merkezi Başkanlığı", grup: "Diğer", unvan: "Şoför", donem: "KPSS-2025/1", kontenjan: 1, taban: 91.20, kod: "4001, 6506" },
  { id: "r30", il: "Ağrı", kurum: "Ağrı İl Özel İdaresi", grup: "İl Özel İdaresi", unvan: "Memur", donem: "KPSS-2025/1", kontenjan: 5, taban: 91.16, kod: "4001" },
  { id: "r31", il: "Malatya", kurum: "İnönü Üniversitesi", grup: "Üniversite", unvan: "Büro Personeli", donem: "KPSS-2025/1", kontenjan: 6, taban: 90.85, kod: "4001" },
  { id: "r32", il: "Sivas", kurum: "Sivas İl Özel İdaresi", grup: "İl Özel İdaresi", unvan: "Memur / VHKİ", donem: "KPSS-2025/1", kontenjan: 9, taban: 90.90, kod: "4001, 6225" },
  { id: "r33", il: "Kahramanmaraş", kurum: "Kahramanmaraş İstiklal Üniversitesi", grup: "Üniversite", unvan: "Büro Personeli / Memur", donem: "KPSS-2025/1", kontenjan: 4, taban: 91.05, kod: "4001" },
  { id: "r34", il: "Sinop", kurum: "Sinop Üniversitesi", grup: "Üniversite", unvan: "Memur", donem: "KPSS-2025/1", kontenjan: 2, taban: 91.25, kod: "4001" },

  { id: "k1", il: "Ankara", kurum: "Adalet Bakanlığı (Ankara Adliyesi)", grup: "Adalet/4B", unvan: "Zabıt Katibi (Lisans P3 + Bilgisayar)", donem: "2026-Kurumsal", kontenjan: 120, taban: 74.50, kod: "Lisans P3 (70+)" },
  { id: "k2", il: "İstanbul", kurum: "Adalet Bakanlığı (İstanbul Adliyeleri)", grup: "Adalet/4B", unvan: "Zabıt Katibi (Lisans P3 + Bilgisayar)", donem: "2026-Kurumsal", kontenjan: 450, taban: 70.02, kod: "Lisans P3 (70+)" },
  { id: "k3", il: "Antalya", kurum: "Adalet Bakanlığı (Antalya BAM)", grup: "Adalet/4B", unvan: "Zabıt Katibi (Lisans P3 + Bilgisayar)", donem: "2026-Kurumsal", kontenjan: 45, taban: 76.00, kod: "Lisans P3 (70+)" },
  { id: "k4", il: "İzmir", kurum: "Adalet Bakanlığı (İzmir Adliyesi)", grup: "Adalet/4B", unvan: "Zabıt Katibi (Lisans P3 + Bilgisayar)", donem: "2026-Kurumsal", kontenjan: 110, taban: 73.80, kod: "Lisans P3 (70+)" },
  { id: "k5", il: "Kütahya", kurum: "Adalet Bakanlığı (Kütahya Adliyesi)", grup: "Adalet/4B", unvan: "Zabıt Katibi / Mübaşir (Lisans P3)", donem: "2026-Kurumsal", kontenjan: 18, taban: 75.20, kod: "Lisans P3 (70+)" },
  { id: "k6", il: "Bursa", kurum: "Adalet Bakanlığı (Bursa Adliyesi)", grup: "Adalet/4B", unvan: "Zabıt Katibi (Lisans P3 + Bilgisayar)", donem: "2026-Kurumsal", kontenjan: 85, taban: 74.10, kod: "Lisans P3 (70+)" },
  { id: "k7", il: "Konya", kurum: "Adalet Bakanlığı (Konya Adliyesi)", grup: "Adalet/4B", unvan: "Zabıt Katibi (Lisans P3 + Bilgisayar)", donem: "2026-Kurumsal", kontenjan: 60, taban: 77.40, kod: "Lisans P3 (70+)" },
  { id: "k8", il: "Ankara", kurum: "Hakimler ve Savcılar Kurulu (HSK)", grup: "Adalet/4B", unvan: "VHKİ (7 Kadro — Açık Başvuru)", donem: "2026-Kurumsal", kontenjan: 7, taban: 70.00, kod: "P3 ≥ 70 + Klavye" },
  { id: "k9", il: "Şanlıurfa", kurum: "Eyyübiye Belediyesi", grup: "Belediye", unvan: "Zabıta Memuru (Tüm Lisanslar)", donem: "2026-Kurumsal", kontenjan: 9, taban: 60.00, kod: "P3 ≥ 60" },
  { id: "k10", il: "Ağrı", kurum: "Eleşkirt Belediyesi", grup: "Belediye", unvan: "İtfaiye Eri (Tüm Lisanslar)", donem: "2026-Kurumsal", kontenjan: 1, taban: 70.00, kod: "P3 ≥ 70" },
  { id: "k11", il: "Ankara", kurum: "Yüksek Seçim Kurulu (YSK)", grup: "YSK", unvan: "Zabıt Katibi (135 Alım — P3 + Bilgisayar)", donem: "2026-Kurumsal", kontenjan: 40, taban: 73.50, kod: "P3 ≥ 70" },
  { id: "k12", il: "Samsun", kurum: "Gençlik ve Spor Bakanlığı (GSB)", grup: "GSB", unvan: "Yurt Yönetim / Büro Personeli (4/B)", donem: "2026-Kurumsal", kontenjan: 25, taban: 78.40, kod: "4001 / Lisans P3" },
  { id: "k13", il: "Trabzon", kurum: "Gençlik ve Spor Bakanlığı (GSB)", grup: "GSB", unvan: "Yurt Yönetim / Büro Personeli (4/B)", donem: "2026-Kurumsal", kontenjan: 18, taban: 80.10, kod: "4001 / Lisans P3" },
  { id: "k14", il: "Eskişehir", kurum: "Adalet Bakanlığı (Eskişehir Adliyesi)", grup: "Adalet/4B", unvan: "Zabıt Katibi (Lisans P3 + Bilgisayar)", donem: "2026-Kurumsal", kontenjan: 32, taban: 75.80, kod: "Lisans P3 (70+)" },
  { id: "k15", il: "Adana", kurum: "Adalet Bakanlığı (Adana Adliyesi)", grup: "Adalet/4B", unvan: "Zabıt Katibi / Mübaşir", donem: "2026-Kurumsal", kontenjan: 75, taban: 74.90, kod: "Lisans P3 (70+)" },
  { id: "k16", il: "Gaziantep", kurum: "Adalet Bakanlığı (Gaziantep Adliyesi)", grup: "Adalet/4B", unvan: "Zabıt Katibi / Mübaşir", donem: "2026-Kurumsal", kontenjan: 64, taban: 73.20, kod: "Lisans P3 (70+)" },
  { id: "k17", il: "Diyarbakır", kurum: "Adalet Bakanlığı (Diyarbakır Adliyesi)", grup: "Adalet/4B", unvan: "Zabıt Katibi (Lisans P3 + Bilgisayar)", donem: "2026-Kurumsal", kontenjan: 55, taban: 71.80, kod: "Lisans P3 (70+)" },
  { id: "k18", il: "Kocaeli", kurum: "Aile ve Sosyal Hizmetler Bakanlığı (ASHB)", grup: "ASHB", unvan: "Büro Personeli / Memur (4001)", donem: "2026-Kurumsal", kontenjan: 14, taban: 79.50, kod: "4001" },
  { id: "k19", il: "Kayseri", kurum: "Gençlik ve Spor Bakanlığı (GSB)", grup: "GSB", unvan: "Yurt Yönetim Personeli (4/B)", donem: "2026-Kurumsal", kontenjan: 22, taban: 77.90, kod: "4001 / Lisans P3" },
  { id: "k20", il: "Mersin", kurum: "Adalet Bakanlığı (Mersin Adliyesi)", grup: "Adalet/4B", unvan: "Zabıt Katibi (Lisans P3 + Bilgisayar)", donem: "2026-Kurumsal", kontenjan: 48, taban: 74.60, kod: "Lisans P3 (70+)" },
  { id: "k21", il: "Sakarya", kurum: "Adalet Bakanlığı (Sakarya Adliyesi)", grup: "Adalet/4B", unvan: "Zabıt Katibi (Lisans P3 + Bilgisayar)", donem: "2026-Kurumsal", kontenjan: 30, taban: 73.90, kod: "Lisans P3 (70+)" },
  { id: "k22", il: "İzmir", kurum: "Gençlik ve Spor Bakanlığı (GSB İzmir)", grup: "GSB", unvan: "Yurt Yönetim / Büro Personeli (4/B)", donem: "2026-Kurumsal", kontenjan: 28, taban: 79.20, kod: "4001 / Lisans P3" },
  { id: "k23", il: "İzmir", kurum: "Aile ve Sosyal Hizmetler Bakanlığı (ASHB İzmir)", grup: "ASHB", unvan: "Büro Personeli / Memur (4001)", donem: "2026-Kurumsal", kontenjan: 16, taban: 80.50, kod: "4001" },
  { id: "k24", il: "İzmir", kurum: "İzmir Büyükşehir / İlçe Belediyeleri", grup: "Belediye", unvan: "Zabıta / İtfaiye / Memur (Lisans P3)", donem: "2026-Kurumsal", kontenjan: 35, taban: 65.00, kod: "P3 ≥ 60–65" },
  { id: "k25", il: "İzmir", kurum: "Dokuz Eylül Üniversitesi (İzmir)", grup: "Üniversite", unvan: "Büro Personeli / Memur (4001)", donem: "KPSS-2025/2", kontenjan: 4, taban: 91.85, kod: "4001" }
];

let store = JSON.parse(localStorage.getItem("kpss_pro_v5") || '{"p3":"","onlyElig":false,"applied":[],"watched":[],"cart":[]}');
let activeTab = "harita";
let upcomingFilter = "all";
let selectedCity = "İzmir";
let liveBotItems = [];

const p3Input = document.getElementById("my-p3");
const p3Range = document.getElementById("my-p3-range");
const onlyEligBox = document.getElementById("only-eligible");

if (store.p3) { p3Input.value = store.p3; p3Range.value = store.p3; }
onlyEligBox.checked = !!store.onlyElig;

function saveStore() {
  localStorage.setItem("kpss_pro_v5", JSON.stringify(store));
}

function getScore() {
  const v = parseFloat(p3Input.value);
  return isNaN(v) ? null : v;
}

function daysUntil(dateStr) {
  const diff = Math.ceil((new Date(dateStr) - new Date()) / 86400000);
  return diff;
}

function updateScoreSummary() {
  const score = getScore();
  const el = document.getElementById("score-summary");
  if (!el) return;
  if (score === null) {
    el.textContent = "Puanını girerek uygun kadroları ve yaklaşan alımları filtrele.";
    return;
  }
  const eligCount = PLACEMENTS.filter((r) => r.taban <= score).length;
  el.innerHTML = `<strong>${score.toFixed(2)}</strong> puan ile <strong>${eligCount}</strong> geçmiş kadroya ve <strong>${UPCOMING_PLACEMENTS.filter((u) => score >= u.minPuan).length}</strong> yaklaşan döneme uygunsun.`;
}

function switchTab(tab) {
  activeTab = tab;
  document.querySelectorAll("[data-tab]").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tab);
  });
  ["harita", "yaklasan", "ilanlar", "bot"].forEach((id) => {
    document.getElementById(`view-${id}`).classList.toggle("hidden", id !== tab);
  });
  renderAll();
}

function getFilteredPlacements() {
  const city = document.getElementById("filter-city").value;
  const period = document.getElementById("filter-period").value;
  const title = document.getElementById("filter-title").value;
  const inst = document.getElementById("filter-inst").value;
  const q = document.getElementById("filter-search").value.trim().toLowerCase();
  const sortBy = document.getElementById("sort-by").value;
  const score = getScore();

  let list = PLACEMENTS.filter((r) => {
    if (city !== "all" && r.il !== city) return false;
    if (period !== "all" && r.donem !== period) return false;
    if (inst !== "all" && r.grup !== inst) return false;
    if (title !== "all" && !r.unvan.toLowerCase().includes(title.toLowerCase())) return false;
    if (onlyEligBox.checked && score !== null && r.taban > score) return false;
    if (q) {
      const hay = `${r.il} ${r.kurum} ${r.unvan} ${r.donem} ${r.kod} ${r.taban}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  list.sort((a, b) => {
    if (sortBy === "score-asc") return a.taban - b.taban;
    if (sortBy === "score-desc") return b.taban - a.taban;
    if (sortBy === "quota-desc") return b.kontenjan - a.kontenjan;
    if (sortBy === "city-asc") return a.il.localeCompare(b.il, "tr");
    return 0;
  });

  return list;
}

function pinColor(minScore, myScore) {
  if (myScore !== null) {
    if (minScore <= myScore) return "var(--green)";
    if (minScore <= myScore + 1.5) return "var(--orange)";
    return "var(--text-tertiary)";
  }
  if (minScore < 80) return "var(--green)";
  if (minScore < 91.5) return "var(--orange)";
  return "var(--blue)";
}

function renderMapAndAnalytics() {
  const cityFilter = document.getElementById("filter-city").value;
  const list = getFilteredPlacements();
  const score = getScore();
  const totalK = list.reduce((s, x) => s + x.kontenjan, 0);

  const tableCityBadge = document.getElementById("table-city-badge");
  tableCityBadge.innerHTML = cityFilter !== "all"
    ? `<span class="badge badge-blue">Sadece: ${cityFilter} <button onclick="filterOnlyCity('all')" style="background:none;border:none;color:inherit;font-weight:700;cursor:pointer;padding:0;margin-left:4px;">✕</button></span>`
    : "";

  document.getElementById("kpi-count").textContent = `${list.length} kadro / ${totalK} kişi`;
  if (list.length) {
    const minRec = list.reduce((m, x) => (x.taban < m.taban ? x : m), list[0]);
    const avg = (list.reduce((s, x) => s + x.taban, 0) / list.length).toFixed(2);
    document.getElementById("kpi-min").textContent = `${minRec.taban.toFixed(2)} (${minRec.il})`;
    document.getElementById("kpi-avg").textContent = avg;
    const elig = score !== null ? list.filter((x) => x.taban <= score).length : list.length;
    document.getElementById("kpi-match").textContent = score !== null ? `${elig} kadro uygun` : `${store.cart.length} / 30 tercih`;
  } else {
    document.getElementById("kpi-min").textContent = "—";
    document.getElementById("kpi-avg").textContent = "—";
    document.getElementById("kpi-match").textContent = "0";
  }

  const byCity = {};
  list.forEach((r) => {
    if (!byCity[r.il]) byCity[r.il] = [];
    byCity[r.il].push(r);
  });
  const cities = Object.keys(byCity).sort((a, b) => a.localeCompare(b, "tr"));
  if (!byCity[selectedCity] && cities.length) selectedCity = cities[0];

  document.getElementById("map-pins").innerHTML = cities.map((city) => {
    const pt = COORDS[city];
    if (!pt) return "";
    const recs = byCity[city];
    const k = recs.reduce((s, x) => s + x.kontenjan, 0);
    const minS = Math.min(...recs.map((x) => x.taban));
    const r = Math.min(17, Math.max(7, 6 + Math.sqrt(k) * 1.1));
    const sel = city === selectedCity;
    const fill = pinColor(minS, score);

    return `
      <g style="cursor:pointer" onclick="selectCity('${city}')" onmouseenter="showTip(event,'${city}',${k},${minS.toFixed(2)})" onmouseleave="hideTip()">
        ${sel ? `<circle cx="${pt[0]}" cy="${pt[1]}" r="${r + 5}" fill="none" stroke="var(--text)" stroke-width="2" stroke-dasharray="3 2" />` : ""}
        <circle cx="${pt[0]}" cy="${pt[1]}" r="${r}" fill="${fill}" opacity="0.92" stroke="#fff" stroke-width="1.5" />
        <text x="${pt[0]}" y="${pt[1] + 3}" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="700">${k}</text>
        <text x="${pt[0]}" y="${pt[1] + r + 10}" text-anchor="middle" fill="var(--text)" font-size="9.5" font-weight="${sel ? 700 : 500}">${city}</text>
      </g>`;
  }).join("");

  const cityRecs = byCity[selectedCity] || [];
  const detailEl = document.getElementById("city-detail");
  if (!cityRecs.length) {
    detailEl.innerHTML = `<p style="font-size:0.82rem;color:var(--text-secondary)">Filtreye uygun il bulunamadı.</p>`;
  } else {
    const cK = cityRecs.reduce((s, x) => s + x.kontenjan, 0);
    const minS = Math.min(...cityRecs.map((x) => x.taban)).toFixed(2);
    const maxS = Math.max(...cityRecs.map((x) => x.taban)).toFixed(2);
    const isLocked = cityFilter === selectedCity;
    detailEl.innerHTML = `
      <div class="section-title" style="margin-bottom:6px;">
        <div style="display:flex;align-items:center;gap:6px;">
          <span>${selectedCity}</span>
          <span class="badge badge-gray">${cK} kişi</span>
        </div>
        ${isLocked
          ? `<button class="btn" onclick="filterOnlyCity('all')">✕ Tüm İller</button>`
          : `<button class="btn btn-blue" onclick="filterOnlyCity('${selectedCity}')">Sadece ${selectedCity}'i Göster</button>`
        }
      </div>
      <div style="font-size:0.76rem;color:var(--text-secondary);margin-bottom:10px;">
        Taban Puan Aralığı: <strong class="num" style="color:var(--text)">${minS} – ${maxS}</strong>
      </div>
      <div class="inspector-list">
        ${cityRecs.map((item) => {
          const inCart = store.cart.includes(item.id);
          let diffBadge = "";
          if (score !== null) {
            const diff = (score - item.taban).toFixed(2);
            diffBadge = diff >= 0
              ? `<span class="badge badge-green">+${diff}</span>`
              : `<span class="badge badge-red">${diff}</span>`;
          }
          return `
            <div class="inspector-row">
              <div style="font-weight:700;">${item.kurum}</div>
              <div style="color:var(--blue);font-weight:600;margin-top:2px;">${item.unvan} • ${item.kontenjan} Kişi</div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;">
                <span style="color:var(--text-secondary)">${item.donem} • <strong class="num" style="color:var(--text)">${item.taban.toFixed(2)}</strong></span>
                ${diffBadge}
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
                <span style="font-size:0.72rem;color:var(--text-tertiary)">${item.kod}</span>
                <button class="btn" onclick="toggleCart('${item.id}')">${inCart ? "✓ Sepette" : "+ Tercih"}</button>
              </div>
            </div>`;
        }).join("")}
      </div>`;
  }

  document.getElementById("records-table").innerHTML = list.length ? `
    <table>
      <thead>
        <tr>
          <th>İl</th><th>Kurum</th><th>Kadro</th><th>Dönem</th><th>Kont.</th><th>Taban P3</th>
          ${score !== null ? "<th>Fark</th>" : ""}<th>İşlem</th>
        </tr>
      </thead>
      <tbody>
        ${list.map((r) => {
          const inCart = store.cart.includes(r.id);
          let diffCell = "";
          if (score !== null) {
            const diff = (score - r.taban).toFixed(2);
            diffCell = `<td class="num" style="font-weight:700;color:${diff >= 0 ? 'var(--green)' : 'var(--red)'}">${diff >= 0 ? "+" + diff : diff}</td>`;
          }
          return `
            <tr>
              <td style="font-weight:600;color:var(--blue);cursor:pointer" onclick="selectCity('${r.il}')">${r.il}</td>
              <td>${r.kurum}</td>
              <td>${r.unvan}</td>
              <td style="color:var(--text-secondary)">${r.donem}</td>
              <td class="num">${r.kontenjan}</td>
              <td class="num" style="font-weight:700">${r.taban.toFixed(2)}</td>
              ${diffCell}
              <td><button class="btn" onclick="toggleCart('${r.id}')">${inCart ? "✓" : "+ Ekle"}</button></td>
            </tr>`;
        }).join("")}
      </tbody>
    </table>` : `<p style="font-size:0.82rem;color:var(--text-secondary)">Eşleşen kayıt bulunamadı.</p>`;
}

function renderUpcoming() {
  const score = getScore();
  const grid = document.getElementById("upcoming-grid");
  const filtered = UPCOMING_PLACEMENTS.filter((item) => {
    if (upcomingFilter === "watch") return store.watched.includes(item.id);
    if (upcomingFilter !== "all" && item.durum !== upcomingFilter) return false;
    return true;
  });

  grid.innerHTML = filtered.length ? filtered.map((item) => {
    const watched = store.watched.includes(item.id);
    const d = daysUntil(item.hedefTarih);
    const countdown = d > 0 ? `${d} gün kaldı` : "Aktif dönem";
    const statusBadge = item.durum === "open"
      ? `<span class="badge badge-green">${item.durumLabel}</span>`
      : item.durum === "soon"
        ? `<span class="badge badge-orange">${item.durumLabel}</span>`
        : `<span class="badge badge-blue">${item.durumLabel}</span>`;
    const scoreBadge = score !== null
      ? (score >= item.minPuan
          ? `<span class="badge badge-green">Puanın Uygun</span>`
          : `<span class="badge badge-red">Min ${item.minPuan} P3</span>`)
      : "";

    return `
      <article class="upcoming-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${statusBadge}
            ${scoreBadge}
          </div>
          <span class="badge badge-gray num">${countdown}</span>
        </div>
        <div>
          <h3 style="margin:0;font-size:0.95rem;font-weight:700;">${item.kurum}</h3>
          <div style="font-size:0.82rem;color:var(--blue);font-weight:600;margin-top:2px;">${item.baslik}</div>
        </div>
        <div style="font-size:0.78rem;color:var(--text-secondary);display:flex;flex-direction:column;gap:4px;">
          <div><strong>Takvim:</strong> ${item.tarihLabel}</div>
          <div><strong>Puan Bandı:</strong> ${item.puanBandi}</div>
          <div><strong>Nitelik:</strong> ${item.nitelik}</div>
          <p style="margin:4px 0 0;line-height:1.45;">${item.aciklama}</p>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:6px;">
          <button class="btn ${watched ? 'btn-blue' : ''}" onclick="toggleWatch('${item.id}')">
            ${watched ? "✓ Takipte" : "Takip Et"}
          </button>
          <a class="btn" href="${item.url}" target="_blank" rel="noopener noreferrer">Kurum Sayfası →</a>
        </div>
      </article>`;
  }).join("") : `<div class="card" style="font-size:0.82rem;color:var(--text-secondary)">Bu filtrede yaklaşan alım yok.</div>`;
}

function renderJobs() {
  const score = getScore();
  const stack = document.getElementById("jobs-stack");

  const curatedHtml = CURATED_JOBS.map((job) => {
    const applied = store.applied.includes(job.id);
    let badge = "";
    if (score !== null && job.minPuan > 0) {
      badge = score >= job.minPuan
        ? `<span class="badge badge-green">Puanın Yeterli</span>`
        : `<span class="badge badge-red">Puan Altında</span>`;
    }
    return `
      <article class="card" style="display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
          <div>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:4px;">
              <span class="badge badge-gray">Son Gün: ${job.bitis}</span>
              ${badge}
            </div>
            <h3 style="margin:0;font-size:0.95rem;font-weight:700;">${job.kurum}</h3>
            <div style="font-size:0.82rem;color:var(--blue);font-weight:600;margin-top:2px;">${job.pozisyon}</div>
          </div>
          <button class="btn ${applied ? 'btn-blue' : ''}" onclick="toggleApplied('${job.id}')">
            ${applied ? "✓ Başvurdum" : "Başvurmadım"}
          </button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:12px;font-size:0.78rem;color:var(--text-secondary);">
          <span><strong>KPSS:</strong> ${job.kpssLabel}</span>
          <span><strong>Yöntem:</strong> ${job.yontem}</span>
        </div>
        <ul style="margin:0;padding-left:18px;font-size:0.78rem;color:var(--text-secondary);">
          ${job.notlar.map((n) => `<li>${n}</li>`).join("")}
        </ul>
        <div style="display:flex;justify-content:flex-end;">
          <a class="btn btn-blue" href="${job.url}" target="_blank" rel="noopener noreferrer">Başvuruya Git →</a>
        </div>
      </article>`;
  }).join("");

  const liveHtml = liveBotItems.length ? `
    <div class="card">
      <div class="section-title">
        <span>Telegram Botuyla Yakalanan Canlı İlanlar (${liveBotItems.length})</span>
      </div>
      <div class="ios-list">
        ${liveBotItems.slice(0, 14).map((item) => `
          <div class="ios-list-item">
            <div>
              <div style="font-weight:600;">${item.title}</div>
              <div style="color:var(--text-tertiary);font-size:0.72rem;margin-top:2px;">${item.source}</div>
            </div>
            <a class="btn" href="${item.url}" target="_blank" rel="noopener noreferrer">Aç</a>
          </div>
        `).join("")}
      </div>
    </div>` : "";

  stack.innerHTML = curatedHtml + liveHtml;
}

function renderBotAndCart() {
  document.getElementById("cart-count").textContent = store.cart.length;
  document.getElementById("cart-list").innerHTML = store.cart.length
    ? store.cart.map((id, i) => {
        const r = PLACEMENTS.find((x) => x.id === id);
        if (!r) return "";
        return `
          <div class="ios-list-item">
            <div>
              <strong>${i + 1}. ${r.il} — ${r.kurum}</strong>
              <div style="color:var(--text-secondary);font-size:0.75rem;">${r.unvan} • Taban: <strong class="num">${r.taban.toFixed(2)}</strong></div>
            </div>
            <button class="btn" style="color:var(--red);" onclick="toggleCart('${r.id}')">Kaldır</button>
          </div>`;
      }).join("")
    : `<div class="ios-list-item" style="color:var(--text-secondary)">Henüz tercih sepetine kadro eklenmedi. Harita sekmesinden "+ Tercih" diyebilirsin.</div>`;
}

window.selectCity = (city) => { selectedCity = city; renderMapAndAnalytics(); };
window.filterOnlyCity = (city) => {
  const sel = document.getElementById("filter-city");
  sel.value = city;
  if (city !== "all") selectedCity = city;
  renderMapAndAnalytics();
};
window.toggleCart = (id) => {
  const idx = store.cart.indexOf(id);
  if (idx === -1) { if (store.cart.length < 30) store.cart.push(id); }
  else store.cart.splice(idx, 1);
  saveStore();
  renderAll();
};
window.toggleApplied = (id) => {
  const idx = store.applied.indexOf(id);
  if (idx === -1) store.applied.push(id);
  else store.applied.splice(idx, 1);
  saveStore();
  renderJobs();
};
window.toggleWatch = (id) => {
  const idx = store.watched.indexOf(id);
  if (idx === -1) store.watched.push(id);
  else store.watched.splice(idx, 1);
  saveStore();
  renderUpcoming();
};
window.showTip = (evt, city, k, minS) => {
  const tip = document.getElementById("map-tooltip");
  tip.innerHTML = `<strong>${city}</strong> • ${k} kontenjan • En düşük: <strong class="num">${minS}</strong>`;
  tip.style.left = (evt.offsetX + 12) + "px";
  tip.style.top = Math.max(8, evt.offsetY - 28) + "px";
  tip.classList.remove("hidden");
};
window.hideTip = () => document.getElementById("map-tooltip").classList.add("hidden");

function renderAll() {
  updateScoreSummary();
  if (activeTab === "harita") renderMapAndAnalytics();
  if (activeTab === "yaklasan") renderUpcoming();
  if (activeTab === "ilanlar") renderJobs();
  if (activeTab === "bot") renderBotAndCart();
}

const citySelectEl = document.getElementById("filter-city");
[...new Set(PLACEMENTS.map((r) => r.il))].sort((a, b) => a.localeCompare(b, "tr")).forEach((c) => {
  const opt = document.createElement("option");
  opt.value = c;
  opt.textContent = c;
  citySelectEl.appendChild(opt);
});
citySelectEl.addEventListener("change", () => {
  if (citySelectEl.value !== "all") selectedCity = citySelectEl.value;
  renderMapAndAnalytics();
});

document.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
document.querySelectorAll("[data-ufilter]").forEach((b) => {
  b.addEventListener("click", () => {
    upcomingFilter = b.dataset.ufilter;
    document.querySelectorAll("[data-ufilter]").forEach((x) => x.classList.toggle("active", x === b));
    renderUpcoming();
  });
});

p3Input.addEventListener("input", () => { store.p3 = p3Input.value; p3Range.value = p3Input.value || 78; saveStore(); renderAll(); });
p3Range.addEventListener("input", () => { p3Input.value = p3Range.value; store.p3 = p3Range.value; saveStore(); renderAll(); });
onlyEligBox.addEventListener("change", () => { store.onlyElig = onlyEligBox.checked; saveStore(); renderAll(); });
document.getElementById("clear-p3").addEventListener("click", () => { p3Input.value = ""; store.p3 = ""; store.onlyElig = false; onlyEligBox.checked = false; saveStore(); renderAll(); });

["filter-period", "filter-title", "filter-inst", "sort-by"].forEach((id) =>
  document.getElementById(id).addEventListener("change", renderMapAndAnalytics)
);
document.getElementById("filter-search").addEventListener("input", renderMapAndAnalytics);

document.getElementById("clear-cart").addEventListener("click", () => { store.cart = []; saveStore(); renderBotAndCart(); });
document.querySelectorAll(".zoom-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById("turkey-map").setAttribute("viewBox", ZOOM_BOXES[btn.dataset.zoom]);
    document.querySelectorAll(".zoom-btn").forEach((b) => b.classList.toggle("active", b === btn));
  });
});

function downloadCsv(rows, filename) {
  const csv = ["Il,Kurum,Kadro,Donem,Kontenjan,TabanP3,Kod"]
    .concat(rows.map((r) => `"${r.il}","${r.kurum}","${r.unvan}","${r.donem}",${r.kontenjan},${r.taban},"${r.kod}"`))
    .join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

document.getElementById("export-csv").addEventListener("click", () => downloadCsv(getFilteredPlacements(), "kpss_atamalar.csv"));
document.getElementById("export-cart-csv").addEventListener("click", () => {
  const rows = store.cart.map((id) => PLACEMENTS.find((r) => r.id === id)).filter(Boolean);
  downloadCsv(rows, "tercih_sepetim.csv");
});

fetch("./seen_ilanlar.json")
  .then((r) => (r.ok ? r.json() : {}))
  .then((data) => {
    liveBotItems = Object.entries(data)
      .filter(([, v]) => v && v.title && !v.title.includes("ÖĞRETİM"))
      .map(([k, v]) => ({
        title: v.title,
        source: v.source || "kamu",
        url: k.replace(/^(mn:|sbb:|kk:)/, "")
      }))
      .reverse();
    if (activeTab === "ilanlar") renderJobs();
  })
  .catch(() => {});

switchTab("harita");
