/* =====================================================================
   1-MAHSULOTLAR.JS  —  SIZ ENG KO‘P O‘ZGARTIRADIGAN FAYL
   ---------------------------------------------------------------------
   Yangi ko‘ylak qo‘shish:
     1) Rasmni "rasmlar" papkasiga tashlang.
     2) Pastdagi MAHSULOTLAR ro‘yxatidan bitta { ... } blokni nusxalang.
     3) id, toplam, rang va rasm ni almashtiring. Tamom, sayt o‘zi chiqaradi.

   Tarjima:  nomi: { uz: "Monro", ru: "Монро", en: "Monroe" }
   Bitta til yetarli bo‘lsa, oddiy yozsa ham bo‘ladi:  nomi: "Monro"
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

/* --- RANGLAR ---
   Rang nomi shu yerda bir marta yoziladi, hamma ko‘ylak shu yerdan oladi.
   Nomni o‘zgartirsangiz, saytning hamma joyida o‘zgaradi.
   boshqa     — qidiruvda shu so‘zlar bilan ham topiladi
   tus1, tus2 — rang tugmachasidagi ikki tus                               */
const RANGLAR = {
  zumrad:  { nomi: { uz: "Zumrad",       ru: "Изумрудный",     en: "Emerald" },  tus1: "#2f5a1e", tus2: "#c8dc44", boshqa: "yashil зеленый green" },
  sapfir:  { nomi: { uz: "Sapfir",       ru: "Сапфировый",     en: "Sapphire" }, tus1: "#1f4fb0", tus2: "#8ebcf0", boshqa: "ko‘k moviy синий голубой blue" },
  grafit:  { nomi: { uz: "Grafit",       ru: "Графитовый",     en: "Graphite" }, tus1: "#2e2a27", tus2: "#d99a5e", boshqa: "qora kulrang черный серый коричневый black grey gray brown" },
  pushti:  { nomi: { uz: "Qizil-pushti", ru: "Красно-розовый", en: "Red-pink" }, tus1: "#d8325f", tus2: "#f6a0c6", boshqa: "qizil розовый красный pink red" },
  ametist: { nomi: { uz: "Ametist",      ru: "Аметистовый",    en: "Amethyst" }, tus1: "#53206a", tus2: "#d872d0", boshqa: "binafsha фиолетовый purple violet" },
  nefrit:  { nomi: { uz: "Nefrit",       ru: "Нефритовый",     en: "Jade" },      tus1: "#6f9a5e", tus2: "#d9cf9a", boshqa: "yashil зеленый green" },
  malaxit: { nomi: { uz: "Malaxit",      ru: "Малахитовый",    en: "Malachite" }, tus1: "#2c4434", tus2: "#cdb47e", boshqa: "yashil зеленый green" },
  firuza:  { nomi: { uz: "Firuza",       ru: "Бирюзовый",      en: "Turquoise" }, tus1: "#1d97a8", tus2: "#a6e3d6", boshqa: "moviy ko‘k голубой teal blue" },
  indigo:  { nomi: { uz: "Indigo",       ru: "Индиго",         en: "Indigo" },    tus1: "#2c4777", tus2: "#d8c7a6", boshqa: "ko‘k синий blue" },
  marjon:  { nomi: { uz: "Marjon",       ru: "Коралловый",     en: "Coral" },     tus1: "#c8402a", tus2: "#efc48e", boshqa: "qizil to‘q sariq оранжевый красный orange red" },
  granat:  { nomi: { uz: "Granat",       ru: "Гранатовый",     en: "Garnet" },    tus1: "#8a2140", tus2: "#ebcfb4", boshqa: "qizil бордовый красный burgundy red" },
};

/* --- BO‘LIMLAR (katalog tepasidagi tugmalar) ---
   Har bir to‘plam shulardan biriga tegishli (to‘plamdagi bolim: "...").
   Ichida kiyim bo‘lmagan bo‘limda "tez orada" degan yozuv chiqadi.        */
const BOLIMLAR = {
  koylak:  { nomi: { uz: "Ko‘ylak",      ru: "Платье",          en: "Dress" } },
  kostyum: { nomi: { uz: "Shim-kostyum", ru: "Брючный костюм",  en: "Trouser Suit" } },
  chapan:  { nomi: { uz: "Chopon",       ru: "Чапан",           en: "Chapan" } },
};

/* --- BELGILAR (kartochka ustidagi yozuv) ---
   Kiyimga qo‘yish:  belgi: "yangi"   yoki "xit", "yoq"                     */
const BELGILAR = {
  yangi: { uz: "Yangi",       ru: "Новинка",        en: "New" },
  xit:   { uz: "Ommabop",     ru: "Хит продаж",     en: "Bestseller" },
  yoq:   { uz: "Sotuvda yo‘q", ru: "Нет в наличии", en: "Sold out" },
};

/* --- To‘plamlar (katalogdagi bo‘limlar) ---
   bolim       — yuqoridagi BOLIMLAR dan biri
   nomi        — bo‘lim nomi
   koylakNomi  — shu bo‘limdagi kiyimlar nomi (rangi alohida yoziladi)
   tavsif      — bo‘lim va undagi kiyimlar tavsifi
   detallar    — mahsulot ochilganda "yaqindan ko‘rish" tugmalari
                 x, y = rasmning qaysi joyi (foizda), zoom = necha barobar
   Yangi to‘plam: shu yerga yangi blok qo‘shing, ko‘ylakda toplam: "uning-nomi"  */
const TOPLAMLAR = {
  gulzor: {
    bolim: "koylak",
    nomi:       { uz: "Gulzor",          ru: "Цветущий сад",            en: "Flower Garden" },
    koylakNomi: { uz: "Gulzor ko‘ylak",  ru: "Платье «Цветущий сад»",  en: "Flower Garden Dress" },
    tavsif: {
      uz: "Uzun o‘ralma ko‘ylak: V shaklidagi yoqa, keng osilib turuvchi yenglar va belbog‘.",
      ru: "Длинное платье на запах: V-образный вырез, широкие ниспадающие рукава и пояс.",
      en: "Long wrap dress with a V-neckline, wide flowing sleeves and a tie belt.",
    },
    detallar: [
      { nomi: { uz: "Yoqa",    ru: "Вырез", en: "Neckline" }, x: 51, y: 38, zoom: 3.0 },
      { nomi: { uz: "Belbog‘", ru: "Пояс",  en: "Belt" },     x: 51, y: 45, zoom: 2.8 },
      { nomi: { uz: "Yeng",    ru: "Рукав", en: "Sleeve" },   x: 40, y: 54, zoom: 2.6 },
      { nomi: { uz: "Etak",    ru: "Юбка",  en: "Skirt" },    x: 51, y: 80, zoom: 2.0 },
    ],
  },
  shohona: {
    bolim: "koylak",
    nomi:       { uz: "Shohona",          ru: "Царственные платья",  en: "Regal Gowns" },
    koylakNomi: { uz: "Shohona ko‘ylak",  ru: "Царственное платье",  en: "Regal Gown" },
    tavsif: {
      uz: "Pastga kengayuvchi uzun ko‘ylak, keng yenglar va popukli belbog‘.",
      ru: "Длинное платье, расширяющееся книзу, с широкими рукавами и поясом с кистями.",
      en: "Long flared gown with wide sleeves and a tasselled belt.",
    },
    detallar: [
      { nomi: { uz: "Yoqa",    ru: "Вырез", en: "Neckline" }, x: 51, y: 30, zoom: 3.0 },
      { nomi: { uz: "Belbog‘", ru: "Пояс",  en: "Belt" },     x: 51, y: 40, zoom: 2.6 },
      { nomi: { uz: "Yeng",    ru: "Рукав", en: "Sleeve" },   x: 35, y: 46, zoom: 2.6 },
      { nomi: { uz: "Etak",    ru: "Юбка",  en: "Skirt" },    x: 51, y: 75, zoom: 2.0 },
    ],
  },
  kostyum: {
    bolim: "kostyum",
    nomi:       { uz: "Kimono shim-kostyum",  ru: "Брючный костюм кимоно",  en: "Kimono Trouser Suit" },
    koylakNomi: { uz: "Kimono shim-kostyum",  ru: "Брючный костюм кимоно",  en: "Kimono Trouser Suit" },
    tavsif: {
      uz: "Keng yengli kimono kamzul, popukli belbog‘ va pastga kengayuvchi shim.",
      ru: "Жакет-кимоно с широкими рукавами, пояс с кистями и расклешённые брюки.",
      en: "A kimono jacket with wide sleeves, a tasselled belt and flared trousers.",
    },
    detallar: [
      { nomi: { uz: "Yoqa",    ru: "Вырез", en: "Neckline" }, x: 53, y: 41, zoom: 3.0 },
      { nomi: { uz: "Belbog‘", ru: "Пояс",  en: "Belt" },     x: 54, y: 51, zoom: 2.6 },
      { nomi: { uz: "Yeng",    ru: "Рукав", en: "Sleeve" },   x: 40, y: 58, zoom: 2.6 },
      { nomi: { uz: "Shim",    ru: "Брюки", en: "Trousers" }, x: 56, y: 82, zoom: 2.0 },
    ],
  },
  monro: {
    bolim: "koylak",
    nomi:       { uz: "Monro",               ru: "Монро",                en: "Monroe" },
    koylakNomi: { uz: "Monro",  ru: "Монро",  en: "Monroe" },
    tavsif: {
      uz: "Belbog‘li midi ko‘ylak: V shaklidagi yoqa, keng qo‘ng‘iroqsimon yeng va keng etak.",
      ru: "Платье миди с поясом: V-образный вырез, широкие рукава-колокола и пышная юбка.",
      en: "Belted midi dress with a V-neckline, wide bell sleeves and a full skirt.",
    },
    detallar: [
      { nomi: { uz: "Yoqa",    ru: "Вырез", en: "Neckline" }, x: 51, y: 39, zoom: 3.0 },
      { nomi: { uz: "Belbog‘", ru: "Пояс",  en: "Belt" },     x: 51, y: 44, zoom: 2.8 },
      { nomi: { uz: "Yeng",    ru: "Рукав", en: "Sleeve" },   x: 39, y: 52, zoom: 2.6 },
      { nomi: { uz: "Etak",    ru: "Юбка",  en: "Skirt" },    x: 50, y: 68, zoom: 2.2 },
    ],
  },
  chapan: {
    bolim: "chapan",
    nomi:       { uz: "Ikat chopon",  ru: "Чапан икат",  en: "Ikat Chapan" },
    koylakNomi: { uz: "Ikat chopon",  ru: "Чапан икат",  en: "Ikat Chapan" },
    tavsif: {
      uz: "Oldi ochiladigan uzun chopon: tik yoqa, keng yenglar, popukli belbog‘ va cho‘ziluvchi etak.",
      ru: "Длинный распашной чапан: воротник-стойка, широкие рукава, пояс с кистями и небольшой шлейф.",
      en: "Long open-front chapan with a stand collar, wide sleeves, a tasselled belt and a slight train.",
    },
    detallar: [
      { nomi: { uz: "Yoqa",    ru: "Воротник", en: "Collar" }, x: 46, y: 30, zoom: 3.0 },
      { nomi: { uz: "Belbog‘", ru: "Пояс",     en: "Belt" },   x: 42, y: 42, zoom: 2.8 },
      { nomi: { uz: "Yeng",    ru: "Рукав",    en: "Sleeve" }, x: 56, y: 47, zoom: 2.8 },
      { nomi: { uz: "Etak",    ru: "Подол",    en: "Hem" },    x: 48, y: 78, zoom: 2.0 },
    ],
  },
};

/* --- Monro ichidagi qisqa yengli, bantli ko‘ylaklar ---
   Rasmlari boshqacha bo‘lgani uchun tavsifi va yaqindan ko‘rish nuqtalari o‘zgacha.
   Pastda "...BANTLI" deb yozilgan ko‘ylaklarga shu qo‘shiladi.            */
const BANTLI = {
  tavsif: {
    uz: "O‘ralma midi ko‘ylak: V shaklidagi yoqa, qaytarma qisqa yeng, bantli belbog‘ va keng etak.",
    ru: "Платье миди на запах: V-образный вырез, короткие рукава с отворотом, пояс с бантом и пышная юбка.",
    en: "Wrap midi dress with a V-neckline, short cuffed sleeves, a bow belt and a full skirt.",
  },
  detallar: [
    { nomi: { uz: "Yoqa",    ru: "Вырез", en: "Neckline" }, x: 50, y: 31, zoom: 3.0 },
    { nomi: { uz: "Bant",    ru: "Бант",  en: "Bow" },      x: 50, y: 41, zoom: 2.8 },
    { nomi: { uz: "Yeng",    ru: "Рукав", en: "Sleeve" },   x: 41, y: 33, zoom: 3.0 },
    { nomi: { uz: "Etak",    ru: "Юбка",  en: "Skirt" },    x: 50, y: 64, zoom: 2.0 },
  ],
};

/* --- 2026-yil dekabrda qo‘shilgan Shohona va Kostyum rasmlari ---
   Model turishi boshqacha, shuning uchun tavsif va yaqindan ko‘rish nuqtalari o‘zgacha. */
const SHOHONA_YANGI = {
  tavsif: {
    uz: "Pastga kengayuvchi uzun o‘ralma ko‘ylak: V shaklidagi yoqa, juda keng yenglar va belbog‘.",
    ru: "Длинное платье на запах, расширяющееся книзу: V-образный вырез, очень широкие рукава и пояс.",
    en: "Long flared wrap gown with a V-neckline, very wide sleeves and a tie belt.",
  },
  detallar: [
    { nomi: { uz: "Yoqa",    ru: "Вырез", en: "Neckline" }, x: 50, y: 33, zoom: 3.0 },
    { nomi: { uz: "Belbog‘", ru: "Пояс",  en: "Belt" },     x: 50, y: 43, zoom: 2.8 },
    { nomi: { uz: "Yeng",    ru: "Рукав", en: "Sleeve" },   x: 35, y: 50, zoom: 2.6 },
    { nomi: { uz: "Etak",    ru: "Юбка",  en: "Skirt" },    x: 50, y: 78, zoom: 2.0 },
  ],
};
// Bu rasmda model yuqoriroq turadi, nuqtalari shuning uchun alohida
const SHOHONA_BINAFSHA = [
  { nomi: { uz: "Yoqa",    ru: "Вырез", en: "Neckline" }, x: 52, y: 22, zoom: 3.0 },
  { nomi: { uz: "Belbog‘", ru: "Пояс",  en: "Belt" },     x: 53, y: 32, zoom: 2.6 },
  { nomi: { uz: "Yeng",    ru: "Рукав", en: "Sleeve" },   x: 34, y: 41, zoom: 2.6 },
  { nomi: { uz: "Etak",    ru: "Юбка",  en: "Skirt" },    x: 51, y: 72, zoom: 2.0 },
];
const KOSTYUM_YANGI = {
  tavsif: {
    uz: "Keng yengli kimono kamzul, belbog‘ va pastga kengayuvchi keng shim.",
    ru: "Жакет-кимоно с широкими рукавами, пояс и широкие расклешённые брюки.",
    en: "A kimono jacket with wide sleeves, a tie belt and wide flared trousers.",
  },
  detallar: [
    { nomi: { uz: "Yoqa",    ru: "Вырез", en: "Neckline" }, x: 51, y: 34, zoom: 3.0 },
    { nomi: { uz: "Belbog‘", ru: "Пояс",  en: "Belt" },     x: 51, y: 43, zoom: 2.8 },
    { nomi: { uz: "Yeng",    ru: "Рукав", en: "Sleeve" },   x: 39, y: 46, zoom: 2.8 },
    { nomi: { uz: "Shim",    ru: "Брюки", en: "Trousers" }, x: 51, y: 76, zoom: 2.0 },
  ],
};

/* --- Mahsulotlar ---
   id         — takrorlanmas nom (faqat lotin harf va chiziqcha). Havolada ko‘rinadi
   toplam     — yuqoridagi TOPLAMLAR dan biri
   rang       — yuqoridagi RANGLAR dan biri
   rasm       — rasm manzili
   narx       — raqam yozing (masalan 1500000). 0 bo‘lsa "Narxi so‘rov bo‘yicha"
   olchamlar  — masalan ["S", "M", "L"]. Bo‘sh bo‘lsa ko‘rinmaydi
   Ixtiyoriy:
   belgi      — yuqoridagi BELGILAR dan biri: "yangi", "xit", "yoq"
   rasmlar    — qo‘shimcha rasmlar: ["rasmlar/orqasi.jpg", "rasmlar/yoni.jpg"]
   nomi       — o‘zgacha nom kerak bo‘lsa (bo‘lmasa to‘plamning koylakNomi)
   tavsif     — o‘zgacha tavsif kerak bo‘lsa (bo‘lmasa to‘plamning tavsifi)
   detallar   — o‘zgacha yaqindan ko‘rish nuqtalari (bo‘lmasa to‘plamniki)
   animatsiya — "kuchli" rejimdagi effekt: "iplar" "olmos" "parda" "zina" "yulduz" "gavhar" */
const MAHSULOTLAR = [
  /* ---------- GULZOR ---------- */
  // YASHIRILGAN (yengi buzuq, yangi rasm kelganda boshidagi // ni oching): { id: "yashil-bahor",  toplam: "gulzor", rang: "zumrad",  rasm: "rasmlar/gulzor-yashil.jpg",    narx: 12000000, olchamlar: [], animatsiya: "iplar" },
  // YASHIRILGAN (yengi buzuq, yangi rasm kelganda boshidagi // ni oching): { id: "moviy-bog",     toplam: "gulzor", rang: "sapfir",  rasm: "rasmlar/gulzor-kok.jpg",       narx: 12000000, olchamlar: [], animatsiya: "gavhar" },
  // YASHIRILGAN (yengi buzuq, yangi rasm kelganda boshidagi // ni oching): { id: "oltin-kuz",     toplam: "gulzor", rang: "grafit",  rasm: "rasmlar/gulzor-jigarrang.jpg", narx: 12000000, olchamlar: [], animatsiya: "parda" },
  // YASHIRILGAN (yengi buzuq, yangi rasm kelganda boshidagi // ni oching): { id: "pushti-pion",   toplam: "gulzor", rang: "pushti",  rasm: "rasmlar/gulzor-pushti.jpg",    narx: 12000000, olchamlar: [], animatsiya: "olmos" },
  // YASHIRILGAN (yengi buzuq, yangi rasm kelganda boshidagi // ni oching): { id: "binafsha-tun",  toplam: "gulzor", rang: "ametist", rasm: "rasmlar/gulzor-binafsha.jpg",  narx: 12000000, olchamlar: [], animatsiya: "yulduz" },

  /* ---------- SHOHONA ---------- */
  { id: "shohona-yashil",    toplam: "shohona", rang: "zumrad",  rasm: "rasmlar/shohona-yashil.jpg",    narx: 8500000, olchamlar: [], animatsiya: "iplar" },
  { id: "shohona-kok",       toplam: "shohona", rang: "sapfir",  rasm: "rasmlar/shohona-kok.jpg",       narx: 8500000, olchamlar: [], animatsiya: "gavhar" },
  { id: "shohona-jigarrang", toplam: "shohona", rang: "grafit",  rasm: "rasmlar/shohona-jigarrang.jpg", narx: 8500000, olchamlar: [], animatsiya: "parda" },
  { id: "shohona-pushti",    toplam: "shohona", rang: "pushti",  rasm: "rasmlar/shohona-pushti.jpg",    narx: 8500000, olchamlar: [], animatsiya: "olmos" },
  { id: "shohona-binafsha",  toplam: "shohona", rang: "ametist", rasm: "rasmlar/shohona-binafsha.jpg",  narx: 8500000, olchamlar: [], animatsiya: "yulduz", detallar: SHOHONA_BINAFSHA },
  { id: "shohona-nefrit",  toplam: "shohona", rang: "nefrit",  rasm: "rasmlar/shohona-nefrit.jpg",   narx: 8500000, olchamlar: [], animatsiya: "iplar",  ...SHOHONA_YANGI },
  { id: "shohona-malaxit", toplam: "shohona", rang: "malaxit", rasm: "rasmlar/shohona-malaxit.jpg",  narx: 8500000, olchamlar: [], animatsiya: "gavhar", ...SHOHONA_YANGI },
  { id: "shohona-firuza",  toplam: "shohona", rang: "firuza",  rasm: "rasmlar/shohona-firuza.jpg",   narx: 8500000, olchamlar: [], animatsiya: "zina",   ...SHOHONA_YANGI },
  { id: "shohona-indigo",  toplam: "shohona", rang: "indigo",  rasm: "rasmlar/shohona-indigo.jpg",   narx: 8500000, olchamlar: [], animatsiya: "parda",  ...SHOHONA_YANGI },
  { id: "shohona-marjon",  toplam: "shohona", rang: "marjon",  rasm: "rasmlar/shohona-marjon.jpg",   narx: 8500000, olchamlar: [], animatsiya: "olmos",  ...SHOHONA_YANGI },
  { id: "shohona-granat",  toplam: "shohona", rang: "granat",  rasm: "rasmlar/shohona-granat.jpg",   narx: 8500000, olchamlar: [], animatsiya: "yulduz", ...SHOHONA_YANGI },

  /* ---------- KOSTYUMLAR ---------- */
  { id: "kostyum-yashil",    toplam: "kostyum", rang: "zumrad",  rasm: "rasmlar/kostyum-yashil.jpg",    narx: 7500000, olchamlar: [], animatsiya: "zina" },
  { id: "kostyum-kok",       toplam: "kostyum", rang: "sapfir",  rasm: "rasmlar/kostyum-kok.jpg",       narx: 7500000, olchamlar: [], animatsiya: "iplar" },
  { id: "kostyum-jigarrang", toplam: "kostyum", rang: "grafit",  rasm: "rasmlar/kostyum-jigarrang.jpg", narx: 7500000, olchamlar: [], animatsiya: "parda" },
  { id: "kostyum-pushti",    toplam: "kostyum", rang: "pushti",  rasm: "rasmlar/kostyum-pushti.jpg",    narx: 7500000, olchamlar: [], animatsiya: "olmos" },
  { id: "kostyum-binafsha",  toplam: "kostyum", rang: "ametist", rasm: "rasmlar/kostyum-binafsha.jpg",  narx: 7500000, olchamlar: [], animatsiya: "yulduz" },
  { id: "kostyum-malaxit", toplam: "kostyum", rang: "malaxit", rasm: "rasmlar/kostyum-malaxit.jpg",  narx: 3600000, olchamlar: [], animatsiya: "gavhar", ...KOSTYUM_YANGI },
  { id: "kostyum-firuza",  toplam: "kostyum", rang: "firuza",  rasm: "rasmlar/kostyum-firuza.jpg",   narx: 3600000, olchamlar: [], animatsiya: "zina",   ...KOSTYUM_YANGI },
  { id: "kostyum-granat",  toplam: "kostyum", rang: "granat",  rasm: "rasmlar/kostyum-granat.jpg",   narx: 3600000, olchamlar: [], animatsiya: "yulduz", ...KOSTYUM_YANGI },
  { id: "kostyum-nefrit",  toplam: "kostyum", rang: "nefrit",  rasm: "rasmlar/kostyum-nefrit.jpg",   narx: 3600000, olchamlar: [], belgi: "yangi", animatsiya: "iplar", ...KOSTYUM_YANGI },
  { id: "kostyum-indigo",  toplam: "kostyum", rang: "indigo",  rasm: "rasmlar/kostyum-indigo.jpg",   narx: 3600000, olchamlar: [], belgi: "yangi", animatsiya: "parda", ...KOSTYUM_YANGI },
  { id: "kostyum-marjon",  toplam: "kostyum", rang: "marjon",  rasm: "rasmlar/kostyum-marjon.jpg",   narx: 3600000, olchamlar: [], belgi: "yangi", animatsiya: "olmos", ...KOSTYUM_YANGI },

  /* ---------- MONRO ---------- */
  { id: "midi-yashil",   toplam: "monro", rang: "zumrad",  rasm: "rasmlar/midi-yashil.jpg",   narx: 7500000, olchamlar: [], animatsiya: "gavhar" },
  { id: "midi-kok",      toplam: "monro", rang: "sapfir",  rasm: "rasmlar/midi-kok.jpg",      narx: 7500000, olchamlar: [], animatsiya: "iplar" },
  { id: "midi-sariq",    toplam: "monro", rang: "grafit",  rasm: "rasmlar/midi-sariq.jpg",    narx: 7500000, olchamlar: [], animatsiya: "parda" },
  { id: "midi-pushti",   toplam: "monro", rang: "pushti",  rasm: "rasmlar/midi-pushti.jpg",   narx: 7500000, olchamlar: [], animatsiya: "olmos" },
  { id: "midi-binafsha", toplam: "monro", rang: "ametist", rasm: "rasmlar/midi-binafsha.jpg", narx: 7500000, olchamlar: [], animatsiya: "yulduz" },
  /* Monro: qisqa yengli, bantli */
  { id: "bant-nefrit",  toplam: "monro", rang: "nefrit",  rasm: "rasmlar/bant-nefrit.jpg",  narx: 3600000, olchamlar: [], animatsiya: "iplar",  ...BANTLI },
  { id: "bant-malaxit", toplam: "monro", rang: "malaxit", rasm: "rasmlar/bant-malaxit.jpg", narx: 3600000, olchamlar: [], animatsiya: "gavhar", ...BANTLI },
  { id: "bant-firuza",  toplam: "monro", rang: "firuza",  rasm: "rasmlar/bant-firuza.jpg",  narx: 3600000, olchamlar: [], animatsiya: "zina",   ...BANTLI },
  { id: "bant-indigo",  toplam: "monro", rang: "indigo",  rasm: "rasmlar/bant-indigo.jpg",  narx: 3600000, olchamlar: [], animatsiya: "parda",  ...BANTLI },
  { id: "bant-marjon",  toplam: "monro", rang: "marjon",  rasm: "rasmlar/bant-marjon.jpg",  narx: 3600000, olchamlar: [], animatsiya: "olmos",  ...BANTLI },
  { id: "bant-granat",  toplam: "monro", rang: "granat",  rasm: "rasmlar/bant-granat.jpg",  narx: 3600000, olchamlar: [], animatsiya: "yulduz", ...BANTLI },

  /* ---------- CHAPAN ---------- */
  { id: "chapan-nefrit",   toplam: "chapan", rang: "nefrit",  rasm: "rasmlar/chapan-nefrit.jpg", rasmlar: ["rasmlar/chapan-nefrit-yon.jpg"],    narx: 3600000, olchamlar: [], belgi: "yangi", animatsiya: "iplar" },
  { id: "chapan-firuza",   toplam: "chapan", rang: "firuza",  rasm: "rasmlar/chapan-firuza.jpg", rasmlar: ["rasmlar/chapan-firuza-yon.jpg"],    narx: 3600000, olchamlar: [], belgi: "yangi", animatsiya: "zina" },
  { id: "chapan-indigo",   toplam: "chapan", rang: "indigo",  rasm: "rasmlar/chapan-indigo.jpg", rasmlar: ["rasmlar/chapan-indigo-yon.jpg"],    narx: 3600000, olchamlar: [], belgi: "yangi", animatsiya: "parda" },
  { id: "chapan-marjon",   toplam: "chapan", rang: "marjon",  rasm: "rasmlar/chapan-marjon.jpg", rasmlar: ["rasmlar/chapan-marjon-yon.jpg"],    narx: 3600000, olchamlar: [], belgi: "yangi", animatsiya: "olmos" },
  { id: "chapan-granat",   toplam: "chapan", rang: "granat",  rasm: "rasmlar/chapan-granat.jpg", rasmlar: ["rasmlar/chapan-granat-yon.jpg"],    narx: 3600000, olchamlar: [], belgi: "yangi", animatsiya: "yulduz" },
  { id: "chapan-grafit",   toplam: "chapan", rang: "grafit",  rasm: "rasmlar/chapan-grafit.jpg", rasmlar: ["rasmlar/chapan-grafit-yon.jpg"],    narx: 3600000, olchamlar: [], belgi: "yangi", animatsiya: "gavhar" },
];

/* --- Qisqa yozuvlarni to‘liq qiladi (bu qismni o‘zgartirish shart emas) ---
   rang: "zumrad"  ->  RANGLAR.zumrad,  nomi va tavsif bo‘lmasa to‘plamdan olinadi */
MAHSULOTLAR.forEach((m) => {
  const toplam = TOPLAMLAR[m.toplam];
  if (typeof m.rang === "string") m.rang = RANGLAR[m.rang];
  m.nomi = m.nomi || toplam.koylakNomi;
  m.tavsif = m.tavsif || toplam.tavsif;
  m.detallar = m.detallar || toplam.detallar;
});
