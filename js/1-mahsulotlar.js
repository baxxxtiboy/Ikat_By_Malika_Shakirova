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
  shohona: {
    nomi: { uz: "Shohona", ru: "Царственные платья", en: "Regal Gowns" },
    tavsif: {
      uz: "Pastga kengayuvchi uzun ko‘ylaklar, keng yeng va popukli belbog‘.",
      ru: "Длинные платья, расширяющиеся книзу, с широкими рукавами и поясом с кистями.",
      en: "Long flared gowns with wide sleeves and a tasselled belt.",
    },
    detallar: [
      { nomi: { uz: "Yoqa",    ru: "Вырез", en: "Neckline" }, x: 51, y: 39, zoom: 3.0 },
      { nomi: { uz: "Belbog‘", ru: "Пояс",  en: "Belt" },     x: 52, y: 50, zoom: 2.6 },
      { nomi: { uz: "Yeng",    ru: "Рукав", en: "Sleeve" },   x: 40, y: 56, zoom: 2.6 },
      { nomi: { uz: "Etak",    ru: "Юбка",  en: "Skirt" },    x: 51, y: 84, zoom: 2.0 },
    ],
  },
  kostyum: {
    nomi: { uz: "Kostyumlar", ru: "Костюмы", en: "Two-piece Sets" },
    tavsif: {
      uz: "Keng yengli kamzul va pastga kengayuvchi uzun yubka.",
      ru: "Жакет-кимоно с широкими рукавами и длинная юбка-годе.",
      en: "A kimono-style top with wide sleeves and a long flared skirt.",
    },
    detallar: [
      { nomi: { uz: "Yoqa",    ru: "Вырез", en: "Neckline" }, x: 53, y: 41, zoom: 3.0 },
      { nomi: { uz: "Belbog‘", ru: "Пояс",  en: "Belt" },     x: 54, y: 51, zoom: 2.6 },
      { nomi: { uz: "Yeng",    ru: "Рукав", en: "Sleeve" },   x: 40, y: 58, zoom: 2.6 },
      { nomi: { uz: "Yubka",   ru: "Юбка",  en: "Skirt" },    x: 56, y: 82, zoom: 2.0 },
    ],
  },
  midi: {
    nomi: { uz: "Midi", ru: "Миди", en: "Midi" },
    tavsif: {
      uz: "Belbog‘li midi ko‘ylaklar, keng qo‘ng‘iroqsimon yeng.",
      ru: "Платья миди с поясом и широкими рукавами-колоколами.",
      en: "Belted midi dresses with wide bell sleeves.",
    },
    detallar: [
      { nomi: { uz: "Yoqa",    ru: "Вырез", en: "Neckline" }, x: 51, y: 39, zoom: 3.0 },
      { nomi: { uz: "Belbog‘", ru: "Пояс",  en: "Belt" },     x: 51, y: 44, zoom: 2.8 },
      { nomi: { uz: "Yeng",    ru: "Рукав", en: "Sleeve" },   x: 39, y: 52, zoom: 2.6 },
      { nomi: { uz: "Etak",    ru: "Юбка",  en: "Skirt" },    x: 50, y: 68, zoom: 2.2 },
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

  /* ---------- SHOHONA: uzun, pastga kengayuvchi ko‘ylak ---------- */
  {
    id: "shohona-yashil",
    toplam: "shohona",
    nomi: { uz: "Shohona ko‘ylak", ru: "Царственное платье", en: "Regal Gown" },
    rasm: "rasmlar/shohona-yashil.jpg",
    tavsif: {
      uz: "Yashil fonda limon rangli ikat naqshi. Pastga kengayuvchi etak, keng yenglar va popukli belbog‘.",
      ru: "Лимонный узор икат на зелёном фоне. Юбка, расширяющаяся книзу, широкие рукава и пояс с кистями.",
      en: "Lime ikat pattern on green. Flared skirt, wide sleeves and a tasselled belt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Yashil", ru: "Зелёный", en: "Green" }, tus1: "#3f5a1e", tus2: "#c8dc44" },
    animatsiya: "iplar",
  },
  {
    id: "shohona-kok",
    toplam: "shohona",
    nomi: { uz: "Shohona ko‘ylak", ru: "Царственное платье", en: "Regal Gown" },
    rasm: "rasmlar/shohona-kok.jpg",
    tavsif: {
      uz: "Ko‘k fonda havorang ikat naqshi. Pastga kengayuvchi etak, keng yenglar va popukli belbog‘.",
      ru: "Голубой узор икат на синем фоне. Юбка, расширяющаяся книзу, широкие рукава и пояс с кистями.",
      en: "Sky-blue ikat pattern on blue. Flared skirt, wide sleeves and a tasselled belt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Ko‘k", ru: "Синий", en: "Blue" }, tus1: "#24519e", tus2: "#8ebcf0" },
    animatsiya: "gavhar",
  },
  {
    id: "shohona-pushti",
    toplam: "shohona",
    nomi: { uz: "Shohona ko‘ylak", ru: "Царственное платье", en: "Regal Gown" },
    rasm: "rasmlar/shohona-pushti.jpg",
    tavsif: {
      uz: "Pushti fonda qizil ikat naqshi. Pastga kengayuvchi etak, keng yenglar va popukli belbog‘.",
      ru: "Красный узор икат на розовом фоне. Юбка, расширяющаяся книзу, широкие рукава и пояс с кистями.",
      en: "Red ikat pattern on pink. Flared skirt, wide sleeves and a tasselled belt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Pushti", ru: "Розовый", en: "Pink" }, tus1: "#d83a6e", tus2: "#f7a2c6" },
    animatsiya: "olmos",
  },
  {
    id: "shohona-jigarrang",
    toplam: "shohona",
    nomi: { uz: "Shohona ko‘ylak", ru: "Царственное платье", en: "Regal Gown" },
    rasm: "rasmlar/shohona-jigarrang.jpg",
    tavsif: {
      uz: "To‘q kulrang fonda oltin-jigarrang ikat naqshi. Pastga kengayuvchi etak, keng yenglar va popukli belbog‘.",
      ru: "Золотисто-коричневый узор икат на тёмно-сером фоне. Юбка, расширяющаяся книзу, широкие рукава и пояс с кистями.",
      en: "Golden-brown ikat pattern on charcoal. Flared skirt, wide sleeves and a tasselled belt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Jigarrang", ru: "Коричневый", en: "Brown" }, tus1: "#33302f", tus2: "#d99a5e" },
    animatsiya: "parda",
  },
  {
    id: "shohona-binafsha",
    toplam: "shohona",
    nomi: { uz: "Shohona ko‘ylak", ru: "Царственное платье", en: "Regal Gown" },
    rasm: "rasmlar/shohona-binafsha.jpg",
    tavsif: {
      uz: "To‘q binafsha fonda pushti ikat naqshi. Pastga kengayuvchi etak, keng yenglar va popukli belbog‘.",
      ru: "Розовый узор икат на тёмно-фиолетовом фоне. Юбка, расширяющаяся книзу, широкие рукава и пояс с кистями.",
      en: "Pink ikat pattern on deep violet. Flared skirt, wide sleeves and a tasselled belt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Binafsha", ru: "Фиолетовый", en: "Violet" }, tus1: "#4e1d5a", tus2: "#d872c8" },
    animatsiya: "yulduz",
  },

  /* ---------- KOSTYUM: kamzul va uzun yubka ---------- */
  {
    id: "kostyum-yashil",
    toplam: "kostyum",
    nomi: { uz: "Ikat kostyum", ru: "Костюм из иката", en: "Ikat Two-piece" },
    rasm: "rasmlar/kostyum-yashil.jpg",
    tavsif: {
      uz: "To‘q yashil fonda limon rangli ikat naqshi. Keng yengli kamzul, popukli belbog‘ va uzun yubka.",
      ru: "Лимонный узор икат на тёмно-зелёном фоне. Жакет с широкими рукавами, пояс с кистями и длинная юбка.",
      en: "Lime ikat pattern on deep green. Wide-sleeved top, tasselled belt and a long skirt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Yashil", ru: "Зелёный", en: "Green" }, tus1: "#2f4a1c", tus2: "#c2d24a" },
    animatsiya: "zina",
  },
  {
    id: "kostyum-kok",
    toplam: "kostyum",
    nomi: { uz: "Ikat kostyum", ru: "Костюм из иката", en: "Ikat Two-piece" },
    rasm: "rasmlar/kostyum-kok.jpg",
    tavsif: {
      uz: "Ko‘k fonda havorang ikat naqshi. Keng yengli kamzul, popukli belbog‘ va uzun yubka.",
      ru: "Голубой узор икат на синем фоне. Жакет с широкими рукавами, пояс с кистями и длинная юбка.",
      en: "Sky-blue ikat pattern on blue. Wide-sleeved top, tasselled belt and a long skirt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Ko‘k", ru: "Синий", en: "Blue" }, tus1: "#22508f", tus2: "#94c0ee" },
    animatsiya: "iplar",
  },
  {
    id: "kostyum-pushti",
    toplam: "kostyum",
    nomi: { uz: "Ikat kostyum", ru: "Костюм из иката", en: "Ikat Two-piece" },
    rasm: "rasmlar/kostyum-pushti.jpg",
    tavsif: {
      uz: "Pushti fonda qizil ikat naqshi. Keng yengli kamzul, popukli belbog‘ va uzun yubka.",
      ru: "Красный узор икат на розовом фоне. Жакет с широкими рукавами, пояс с кистями и длинная юбка.",
      en: "Red ikat pattern on pink. Wide-sleeved top, tasselled belt and a long skirt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Pushti", ru: "Розовый", en: "Pink" }, tus1: "#d33b6a", tus2: "#f4a0c0" },
    animatsiya: "olmos",
  },
  {
    id: "kostyum-jigarrang",
    toplam: "kostyum",
    nomi: { uz: "Ikat kostyum", ru: "Костюм из иката", en: "Ikat Two-piece" },
    rasm: "rasmlar/kostyum-jigarrang.jpg",
    tavsif: {
      uz: "To‘q kulrang fonda oltin-jigarrang ikat naqshi. Keng yengli kamzul, popukli belbog‘ va uzun yubka.",
      ru: "Золотисто-коричневый узор икат на тёмно-сером фоне. Жакет с широкими рукавами, пояс с кистями и длинная юбка.",
      en: "Golden-brown ikat pattern on charcoal. Wide-sleeved top, tasselled belt and a long skirt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Jigarrang", ru: "Коричневый", en: "Brown" }, tus1: "#35302c", tus2: "#d6985a" },
    animatsiya: "parda",
  },
  {
    id: "kostyum-binafsha",
    toplam: "kostyum",
    nomi: { uz: "Ikat kostyum", ru: "Костюм из иката", en: "Ikat Two-piece" },
    rasm: "rasmlar/kostyum-binafsha.jpg",
    tavsif: {
      uz: "Binafsha fonda pushti ikat naqshi. Keng yengli kamzul, popukli belbog‘ va uzun yubka.",
      ru: "Розовый узор икат на фиолетовом фоне. Жакет с широкими рукавами, пояс с кистями и длинная юбка.",
      en: "Pink ikat pattern on violet. Wide-sleeved top, tasselled belt and a long skirt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Binafsha", ru: "Фиолетовый", en: "Violet" }, tus1: "#5a2466", tus2: "#e07ad8" },
    animatsiya: "yulduz",
  },

  /* ---------- MIDI: belbog‘li midi ko‘ylak ---------- */
  {
    id: "midi-yashil",
    toplam: "midi",
    nomi: { uz: "Midi ko‘ylak", ru: "Платье миди", en: "Midi Dress" },
    rasm: "rasmlar/midi-yashil.jpg",
    tavsif: {
      uz: "Yashil fonda limon rangli ikat naqshi. V shaklidagi yoqa, keng yeng, belbog‘ va keng etak.",
      ru: "Лимонный узор икат на зелёном фоне. V-образный вырез, широкие рукава, пояс и пышная юбка.",
      en: "Lime ikat pattern on green. V-neckline, wide sleeves, a tie belt and a full skirt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Yashil", ru: "Зелёный", en: "Green" }, tus1: "#4c6a12", tus2: "#d8ec3c" },
    animatsiya: "gavhar",
  },
  {
    id: "midi-kok",
    toplam: "midi",
    nomi: { uz: "Midi ko‘ylak", ru: "Платье миди", en: "Midi Dress" },
    rasm: "rasmlar/midi-kok.jpg",
    tavsif: {
      uz: "Yorqin ko‘k fonda havorang ikat naqshi. V shaklidagi yoqa, keng yeng, belbog‘ va keng etak.",
      ru: "Голубой узор икат на ярко-синем фоне. V-образный вырез, широкие рукава, пояс и пышная юбка.",
      en: "Sky-blue ikat pattern on bright blue. V-neckline, wide sleeves, a tie belt and a full skirt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Ko‘k", ru: "Синий", en: "Blue" }, tus1: "#1f55c8", tus2: "#7fb2f4" },
    animatsiya: "iplar",
  },
  {
    id: "midi-pushti",
    toplam: "midi",
    nomi: { uz: "Midi ko‘ylak", ru: "Платье миди", en: "Midi Dress" },
    rasm: "rasmlar/midi-pushti.jpg",
    tavsif: {
      uz: "Pushti fonda qizil ikat naqshi. V shaklidagi yoqa, keng yeng, belbog‘ va keng etak.",
      ru: "Красный узор икат на розовом фоне. V-образный вырез, широкие рукава, пояс и пышная юбка.",
      en: "Red ikat pattern on pink. V-neckline, wide sleeves, a tie belt and a full skirt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Pushti", ru: "Розовый", en: "Pink" }, tus1: "#e0306e", tus2: "#f79ac0" },
    animatsiya: "olmos",
  },
  {
    id: "midi-sariq",
    toplam: "midi",
    nomi: { uz: "Midi ko‘ylak", ru: "Платье миди", en: "Midi Dress" },
    rasm: "rasmlar/midi-sariq.jpg",
    tavsif: {
      uz: "To‘q sariq fonda jigarrang ikat naqshi. V shaklidagi yoqa, keng yeng, belbog‘ va keng etak.",
      ru: "Коричневый узор икат на оранжевом фоне. V-образный вырез, широкие рукава, пояс и пышная юбка.",
      en: "Brown ikat pattern on amber. V-neckline, wide sleeves, a tie belt and a full skirt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "To‘q sariq", ru: "Оранжевый", en: "Amber" }, tus1: "#7a3c12", tus2: "#f0a048" },
    animatsiya: "parda",
  },
  {
    id: "midi-binafsha",
    toplam: "midi",
    nomi: { uz: "Midi ko‘ylak", ru: "Платье миди", en: "Midi Dress" },
    rasm: "rasmlar/midi-binafsha.jpg",
    tavsif: {
      uz: "Binafsha fonda pushti ikat naqshi. V shaklidagi yoqa, keng yeng, belbog‘ va keng etak.",
      ru: "Розовый узор икат на фиолетовом фоне. V-образный вырез, широкие рукава, пояс и пышная юбка.",
      en: "Pink ikat pattern on violet. V-neckline, wide sleeves, a tie belt and a full skirt.",
    },
    narx: 0,
    olchamlar: [],
    rang: { nomi: { uz: "Binafsha", ru: "Фиолетовый", en: "Violet" }, tus1: "#6a1e7a", tus2: "#e070e0" },
    animatsiya: "yulduz",
  },
];
