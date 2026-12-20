/* =====================================================================
   BOT.JS  —  TELEGRAM BOT (qo‘shimcha kutubxonasiz)
   ---------------------------------------------------------------------
   Kiyimlar, ranglar, narxlar js/1-mahsulotlar.js dan olinadi:
   saytga kiyim qo‘shsangiz, botda ham o‘zi chiqadi.

   Render’dagi sozlamalar (Environment):
     BOT_TOKEN   — @BotFather bergan token. Bo‘lmasa bot o‘chiq, sayt ishlayveradi
     SAYT_URL    — ixtiyoriy, ochiladigan katalog manzili
   Yozuvlarni o‘zgartirish: pastdagi MATN.
   ===================================================================== */
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

/* ---------- Katalog ma’lumotlari ---------- */
const { DOKON, BOLIMLAR, TOPLAMLAR, MAHSULOTLAR, BELGILAR } = new Function(
  fs.readFileSync(path.join(__dirname, "js/1-mahsulotlar.js"), "utf8") +
  "\nreturn { DOKON, BOLIMLAR, TOPLAMLAR, MAHSULOTLAR, BELGILAR };")();

const boliminiTop = (m) => TOPLAMLAR[m.toplam].bolim;
const bolimKiyimlari = (bolim) => MAHSULOTLAR.filter((m) => boliminiTop(m) === bolim);

/* ---------- Yozuvlar ---------- */
const MATN = {
  uz: {
    salom: "Assalomu alaykum! Ikat matosidan tikilgan kiyimlar katalogiga xush kelibsiz.\n\nBo‘limni tanlang yoki to‘liq katalogni oching:",
    katalog: "✨ Katalogni ochish", yaqindan: "🔍 Yaqindan ko‘rish", buyurtma: "🛍 Buyurtma berish",
    aloqa: "💬 Bizga yozish", menyu: "☰ Menyu",
    rang: "Rang", narx: "Narxi", olcham: "O‘lchamlar", sorov: "so‘rov bo‘yicha", valyuta: "so‘m",
    xabar: "Assalomu alaykum! Shu kiyimga buyurtma bermoqchiman:",
  },
  ru: {
    salom: "Здравствуйте! Добро пожаловать в каталог одежды из ткани икат.\n\nВыберите отдел или откройте весь каталог:",
    katalog: "✨ Открыть каталог", yaqindan: "🔍 Рассмотреть ближе", buyurtma: "🛍 Заказать",
    aloqa: "💬 Написать нам", menyu: "☰ Меню",
    rang: "Цвет", narx: "Цена", olcham: "Размеры", sorov: "по запросу", valyuta: "сум",
    xabar: "Здравствуйте! Хочу заказать:",
  },
  en: {
    salom: "Hello! Welcome to our catalogue of ikat clothing.\n\nChoose a section or open the full catalogue:",
    katalog: "✨ Open catalogue", yaqindan: "🔍 See it closer", buyurtma: "🛍 Order",
    aloqa: "💬 Message us", menyu: "☰ Menu",
    rang: "Colour", narx: "Price", olcham: "Sizes", sorov: "on request", valyuta: "UZS",
    xabar: "Hello! I would like to order:",
  },
};

const tozala = (s) => String(s).replace(/[&<>]/g, (b) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[b]));
const tarjima = (nom, til) => (typeof nom === "string" ? nom : nom[til] || nom.uz);

/* ---------- Sozlamalar ---------- */
const TOKEN = (process.env.BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN || "").trim();
const API = process.env.TG_API_BASE || "https://api.telegram.org";   // sinov uchun almashtiriladi
const SAYT = (process.env.SAYT_URL || "https://ikat-katalog.onrender.com").replace(/\/+$/, "");
const SERVER = (process.env.RENDER_EXTERNAL_URL || "").replace(/\/+$/, "");
// Telegram har so‘rovda shu maxfiy so‘zni yuboradi, begona so‘rovlar o‘tmaydi
const MAXFIY = crypto.createHash("sha256").update("ikat-webhook" + TOKEN).digest("hex");

async function telegram(usul, malumot) {
  const j = await fetch(`${API}/bot${TOKEN}/${usul}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(malumot),
    signal: AbortSignal.timeout(30000),
  }).then((r) => r.json());
  if (!j.ok) throw new Error(`${usul}: ${j.description}`);
  return j.result;
}

/* ---------- Xabarlar ko‘rinishi ---------- */
// Fayl hajmi manzilga qo‘shiladi: rasm almashsa, Telegram eskisini ko‘rsatmaydi
const rasmManzili = (rasm) => `${SAYT}/${rasm}?v=${fs.statSync(path.join(__dirname, rasm)).size}`;
const saytTugma = (text, til, id) => ({ text, web_app: { url: `${SAYT}/?til=${til}${id ? "&kiyim=" + id : ""}` } });

function menyu(til) {
  const t = MATN[til];
  return {
    rasm: rasmManzili("rasmlar/ulashish.jpg"),
    matn: `<b>${tozala(DOKON.nomi)}</b>\n\n${tozala(t.salom)}`,
    tugmalar: [
      [saytTugma(t.katalog, til)],
      ...Object.keys(BOLIMLAR).filter((b) => bolimKiyimlari(b).length).map((b) => [{
        text: `${tarjima(BOLIMLAR[b].nomi, til)} (${bolimKiyimlari(b).length})`,
        callback_data: `k:${til}:${bolimKiyimlari(b)[0].id}`,
      }]),
      [{ text: t.aloqa, url: "https://t.me/" + DOKON.telegram }],
      Object.keys(MATN).map((x) => ({ text: (x === til ? "• " : "") + x.toUpperCase(), callback_data: "m:" + x })),
    ],
  };
}

function kiyim(m, til) {
  const t = MATN[til];
  const qator = bolimKiyimlari(boliminiTop(m));
  const i = qator.indexOf(m);
  const yonidagi = (n) => `k:${til}:${qator[(i + n + qator.length) % qator.length].id}`;
  const nomi = tarjima(m.nomi, til), rang = tarjima(m.rang.nomi, til);
  const narx = m.narx ? String(m.narx).replace(/\B(?=(\d{3})+$)/g, " ") + " " + t.valyuta : t.sorov;

  const matn = [
    `<b>${tozala(nomi)}</b>` + (m.belgi ? ` · ${tozala(tarjima(BELGILAR[m.belgi], til))}` : ""),
    `${t.rang}: ${tozala(rang)}`,
    `${t.narx}: ${narx}`,
  ];
  if (m.olchamlar.length) matn.push(`${t.olcham}: ${tozala(m.olchamlar.join(", "))}`);
  matn.push("", tozala(tarjima(m.tavsif, til)));

  const xabar = `${t.xabar}\n${nomi}, ${rang}\n${SAYT}/#${m.id}`;
  return {
    rasm: rasmManzili(m.rasm),
    matn: matn.join("\n"),
    tugmalar: [
      [
        { text: "◀", callback_data: yonidagi(-1) },
        { text: `${i + 1} / ${qator.length}`, callback_data: "-" },
        { text: "▶", callback_data: yonidagi(1) },
      ],
      [{ text: t.buyurtma, url: `https://t.me/${DOKON.telegram}?text=${encodeURIComponent(xabar)}` }],
      [saytTugma(t.yaqindan, til, m.id)],
      [{ text: t.menyu, callback_data: "m:" + til }],
    ],
  };
}

const yubor = (chat, k) => telegram("sendPhoto", {
  chat_id: chat, photo: k.rasm, caption: k.matn, parse_mode: "HTML", reply_markup: { inline_keyboard: k.tugmalar },
});

/* ---------- Kelgan xabarga javob ---------- */
const tiliniTop = (odam) => {
  const kod = (odam?.language_code || "").slice(0, 2);
  return MATN[kod] ? kod : "ru";
};

async function javobBer(y) {
  if (y.message) {
    if (y.message.chat.type !== "private") return;             // guruhlarda jim turadi
    return yubor(y.message.chat.id, menyu(tiliniTop(y.message.from)));
  }
  const q = y.callback_query;
  if (!q) return;
  telegram("answerCallbackQuery", { callback_query_id: q.id }).catch(() => {});   // tugmadagi soatcha o‘chadi
  if (!q.message) return;

  const [tur, til, id] = String(q.data).split(":");
  if (!MATN[til]) return;
  const m = tur === "k" && MAHSULOTLAR.find((x) => x.id === id);
  const korinish = m ? kiyim(m, til) : menyu(til);             // kiyim o‘chirilgan bo‘lsa, menyu
  const chat = q.message.chat.id;
  try {
    await telegram("editMessageMedia", {
      chat_id: chat, message_id: q.message.message_id,
      media: { type: "photo", media: korinish.rasm, caption: korinish.matn, parse_mode: "HTML" },
      reply_markup: { inline_keyboard: korinish.tugmalar },
    });
  } catch (e) {
    if (!/not modified/.test(e.message)) await yubor(chat, korinish);   // eski xabar o‘zgarmasa, yangisi
  }
}

/* ---------- server.js chaqiradi ---------- */
// Telegram POST /telegram ga yuboradi
function qabulQil(sorov, javob) {
  const kelgan = Buffer.from(String(sorov.headers["x-telegram-bot-api-secret-token"] || ""));
  const kerak = Buffer.from(MAXFIY);
  if (!TOKEN || kelgan.length !== kerak.length || !crypto.timingSafeEqual(kelgan, kerak)) {
    javob.writeHead(403, { Connection: "close" });
    return javob.end();
  }
  const qismlar = [];
  sorov.on("data", (q) => qismlar.push(q));
  sorov.on("end", () => {
    javob.writeHead(200);
    javob.end();
    Promise.resolve().then(() => javobBer(JSON.parse(Buffer.concat(qismlar))))
      .catch((e) => console.error("Bot:", e.message));
  });
}

async function botniUla() {
  if (!TOKEN || !SERVER) return console.log("Bot o‘chiq: BOT_TOKEN yo‘q yoki sayt Render’da emas");
  try {
    const men = await telegram("getMe", {});
    await telegram("setWebhook", {
      url: SERVER + "/telegram", secret_token: MAXFIY, allowed_updates: ["message", "callback_query"],
    });
    await telegram("setMyCommands", { commands: [{ command: "start", description: "Каталог / Katalog" }] });
    await telegram("setChatMenuButton", { menu_button: { type: "web_app", text: "Каталог", web_app: { url: SAYT + "/" } } });
    console.log("Bot ulandi: @" + men.username);
  } catch (e) {
    console.error("Bot ulanmadi:", e.message, "(1 daqiqadan keyin qayta)");
    setTimeout(botniUla, 60000).unref();
  }
}

module.exports = { qabulQil, botniUla, MAXFIY };
