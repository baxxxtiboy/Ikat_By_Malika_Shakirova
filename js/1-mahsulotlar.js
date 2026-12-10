/* =====================================================================
   1-MAHSULOTLAR.JS  —  SIZ ENG KO‘P O‘ZGARTIRADIGAN FAYL
   ---------------------------------------------------------------------
   Yangi ko‘ylak qo‘shish:
     1) Rasmni "rasmlar" papkasiga tashlang.
     2) Pastdagi MAHSULOTLAR ro‘yxatidan bitta { ... } blokni nusxalang.
     3) Ichidagi yozuvlarni almashtiring. Tamom, sayt o‘zi chiqaradi.

   Tarjima:  nomi: { uz: "Yashil bahor", ru: "Зелёная весна", en: "Green Spring" }
   Bitta til yetarli bo‘lsa, oddiy yozsa ham bo‘ladi:  nomi: "Yashil bahor"
   ===================================================================== */

/* --- Do‘kon haqida (logodan olingan) --- */
const DOKON = {
  nomi:      "Ikat by Malika Shakirova",
  telefon:   "+998 97 750 50 00",
  telegram:  "ikat_by_Malika_Shakirova",   // t.me/ dan keyingi nom

  // ANIMATSIYA KUCHI:
  // "sodda"  — sokin, nafis (hozirgi)
  // "kuchli" — oltin eshik, portlash, parchalanish va boshqalar
  animatsiya: "sodda",

  // true  — animatsiyalar hammada ishlaydi
  // false — qurilmasida "animatsiya kam bo‘lsin" deb sozlaganlarda o‘chadi
  animatsiyaDoim: true,
};

/* --- To‘plamlar (katalogdagi bo‘limlar) ---
   detallar — mahsulot ochilganda "yaqindan ko‘rish" tugmalari
   x, y     — rasmning qaysi joyi (foizda: 0 = chap/tepa, 100 = o‘ng/past)
   zoom     — necha barobar kattalashsin
   Yangi to‘plam: shu yerga yangi blok qo‘shing, ko‘ylakda toplam: "uning-nomi"  */
const TOPLAMLAR = {
  gulzor: {
    nomi: { uz: "Gulzor", ru: "Цветущий сад", en: "Flower Garden" },
    tavsif: {
      uz: "Keng yengli, belbog‘li uzun ikat ko‘ylaklar.",
      ru: "Длинные платья из иката с широкими рукавами и поясом.",
      en: "Long ikat dresses with wide sleeves and a tie belt.",
    },
    detallar: [
      { nomi: { uz: "Yoqa",    ru: "Вырез", en: "Neckline" }, x: 51, y: 38, zoom: 3.0 },
      { nomi: { uz: "Belbog‘", ru: "Пояс",  en: "Belt" },     x: 51, y: 45, zoom: 2.8 },
      { nomi: { uz: "Yeng",    ru: "Рукав", en: "Sleeve" },   x: 40, y: 54, zoom: 2.6 },
      { nomi: { uz: "Etak",    ru: "Юбка",  en: "Skirt" },    x: 51, y: 80, zoom: 2.0 },
    ],
  },
};

/* --- Mahsulotlar ---
   id         — takrorlanmas nom (faqat lotin harf va chiziqcha)
   toplam     — yuqoridagi TOPLAMLAR dan biri
   rasm       — rasm manzili
   narx       — raqam yozing (masalan 1500000). 0 bo‘lsa "Narxi so‘rov bo‘yicha"
   olchamlar  — masalan ["S", "M", "L"]. Bo‘sh bo‘lsa ko‘rinmaydi
   rang       — rang nomi va uning ikki tusi (tugmacha uchun)
   animatsiya — faqat "kuchli" rejimda ishlaydigan ochilish effekti:
                "iplar"  "olmos"  "parda"  "zina"  "yulduz"  "gavhar"       */
const MAHSULOTLAR = [
  {
    id: "yashil-bahor",
    toplam: "gulzor",
    nomi: { uz: "Yashil bahor", ru: "Зелёная весна", en: "Green Spring" },
    rasm: "rasmlar/gulzor-yashil.jpg",
    tavsif: {
      uz: "To‘q yashil fonda limon rangli ikat naqshi. Keng osilib turuvchi yenglar va belda bog‘lanadigan belbog‘.",
      ru: "Лимонный узор икат на тёмно-зелёном фоне. Широкие ниспадающие рукава и завязывающийся пояс.",
      en: "Lime ikat pattern on deep green. Wide flowing sleeves and a tie belt at the waist.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Yashil", ru: "Зелёный", en: "Green" }, tus1: "#3d5a22", tus2: "#c5d84a" },
    animatsiya: "iplar",
  },
  {
    id: "moviy-bog",
    toplam: "gulzor",
    nomi: { uz: "Moviy bog‘", ru: "Синий сад", en: "Blue Garden" },
    rasm: "rasmlar/gulzor-kok.jpg",
    tavsif: {
      uz: "Yorqin ko‘k fonda havorang ikat naqshi. V shaklidagi yoqa, keng yeng va yerga tushgan etak.",
      ru: "Голубой узор икат на ярко-синем фоне. V-образный вырез, широкие рукава и юбка в пол.",
      en: "Sky-blue ikat pattern on bright blue. V-neckline, wide sleeves and a floor-length skirt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Ko‘k", ru: "Синий", en: "Blue" }, tus1: "#1f4fb0", tus2: "#86b6f2" },
    animatsiya: "gavhar",
  },
  {
    id: "oltin-kuz",
    toplam: "gulzor",
    nomi: { uz: "Oltin kuz", ru: "Золотая осень", en: "Golden Autumn" },
    rasm: "rasmlar/gulzor-jigarrang.jpg",
    tavsif: {
      uz: "Jigarrang fonda oltin-to‘q sariq ikat naqshi. Keng yenglar, belbog‘ va uzun etak.",
      ru: "Золотисто-оранжевый узор икат на коричневом фоне. Широкие рукава, пояс и длинная юбка.",
      en: "Golden amber ikat pattern on brown. Wide sleeves, a tie belt and a long skirt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Jigarrang", ru: "Коричневый", en: "Brown" }, tus1: "#3a2a1c", tus2: "#e0a060" },
    animatsiya: "parda",
  },
  {
    id: "pushti-pion",
    toplam: "gulzor",
    nomi: { uz: "Pushti pion", ru: "Розовый пион", en: "Pink Peony" },
    rasm: "rasmlar/gulzor-pushti.jpg",
    tavsif: {
      uz: "Pushti fonda qizil ikat naqshi. Keng osilib turuvchi yenglar va belda bog‘lanadigan belbog‘.",
      ru: "Красный узор икат на розовом фоне. Широкие ниспадающие рукава и завязывающийся пояс.",
      en: "Red ikat pattern on pink. Wide flowing sleeves and a tie belt at the waist.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Pushti", ru: "Розовый", en: "Pink" }, tus1: "#d8327a", tus2: "#f59ad6" },
    animatsiya: "olmos",
  },
  {
    id: "binafsha-tun",
    toplam: "gulzor",
    nomi: { uz: "Binafsha tun", ru: "Фиолетовая ночь", en: "Violet Night" },
    rasm: "rasmlar/gulzor-binafsha.jpg",
    tavsif: {
      uz: "To‘q binafsha fonda pushti-binafsha ikat naqshi. V shaklidagi yoqa, keng yeng va uzun etak.",
      ru: "Розово-сиреневый узор икат на тёмно-фиолетовом фоне. V-образный вырез, широкие рукава и длинная юбка.",
      en: "Orchid ikat pattern on deep violet. V-neckline, wide sleeves and a long skirt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Binafsha", ru: "Фиолетовый", en: "Violet" }, tus1: "#4a1f55", tus2: "#d070d0" },
    animatsiya: "yulduz",
  },
];
