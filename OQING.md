# Ikat by Malika Shakirova: katalog sayti

Ochish: `index.html` ustiga ikki marta bosing. Hech narsa o‘rnatish kerak emas.

## Qaysi fayl nima qiladi

| Fayl | Vazifasi |
|---|---|
| `js/0-tillar.js` | Tugma va sarlavhalar tarjimasi (uz, ru, en) |
| `js/1-mahsulotlar.js` | Ko‘ylaklar, narxlar, telefon, Telegram. **Eng ko‘p shu o‘zgaradi** |
| `js/2-animatsiyalar.js` | 6 ta ochilish effekti |
| `js/3-zarralar.js` | Oltin chang va uchqunlar |
| `js/4-katalog.js` | Bosh sahifa va kartochkalar |
| `bot.js` | Telegram bot (kiyimlarni `1-mahsulotlar.js` dan o‘zi oladi) |
| `js/7-telegram.js` | Sayt bot ichida ochilgandagi sozlamalar |
| `js/6-kirish.js` | Kirishdagi oltin eshik, sichqoncha izi, kartochka pardalari |
| `js/5-oyna.js` | Mahsulot ochilishi (tezliklar: `VAQT`) |
| `css/1-asosiy.css` | Ranglar (`:root`), bosh sahifa |
| `css/2-oyna.css` | Ochilgan mahsulot ko‘rinishi |
| `css/3-sehr.css` | Kuchli rejim ko‘rinishi |
| `css/4-sodda.css` | Sodda rejim ko‘rinishi |

## Tez-tez kerak bo‘ladigan ishlar

- **Animatsiya kuchi:** `1-mahsulotlar.js` da `animatsiya: "sodda"` yoki `"kuchli"`
- **Tarjima:** ko‘ylak matnlari `1-mahsulotlar.js` da, tugmalar `0-tillar.js` da
- **Tilga havola:** manzil oxiriga `?til=ru` yoki `?til=en` qo‘shing
- **Bo‘limlar (Ko‘ylak, Shim-kostyum, Chopon):** `1-mahsulotlar.js` dagi `BOLIMLAR`, to‘plamda `bolim: "..."`
- **Rang nomlari:** `1-mahsulotlar.js` boshidagi `RANGLAR` (bir marta yoziladi, hamma kiyimda o‘zgaradi)
- **Narx yozish:** `1-mahsulotlar.js` da `narx: 0` o‘rniga `narx: 1500000`
- **O‘lcham yozish:** `olchamlar: ["S", "M", "L"]`
- **Belgi qo‘yish (Новинка, Хит, Нет в наличии):** kiyimda `belgi: "yangi"`, `"xit"` yoki `"yoq"`
- **Bitta kiyimga bir nechta rasm:** `rasmlar: ["rasmlar/orqasi.jpg", "rasmlar/yoni.jpg"]`
- **Qidiruvda qo‘shimcha so‘z:** `RANGLAR` dagi `boshqa`
- **Effektni almashtirish (kuchli rejimda):** ko‘ylakda `animatsiya: "parda"`
  (variantlar: `iplar`, `olmos`, `parda`, `zina`, `yulduz`, `gavhar`)
- **Yangi ko‘ylak:** rasmni `rasmlar` ga tashlang, bitta `{ ... }` blokni nusxalab o‘zgartiring
- **Yangi to‘plam:** `TOPLAMLAR` ga yangi bo‘lim qo‘shing
- **Rang o‘zgartirish:** `1-asosiy.css` boshidagi `:root`
- **Tezlik:** `5-oyna.js` boshidagi `VAQT`

## Internetga chiqarish

Papkada: `git add -A`, `git commit -m "nima o'zgardi"`, `git push`. Render saytni o‘zi yangilaydi.
`server.js` va `package.json` faqat Render uchun. Eski do‘kon kodi `eski-dokon` branchida saqlangan.
