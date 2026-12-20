// Bot sinovi: soxta Telegram bilan.  Ishga tushirish:  npm test
const http = require("http");
const assert = require("assert");
const chaqiruv = [];
const soxta = http.createServer((s, j) => {
  let b = "";
  s.on("data", (d) => (b += d)).on("end", () => {
    const usul = s.url.split("/").pop(), d = JSON.parse(b);
    chaqiruv.push({ usul, d });
    const eski = usul === "editMessageMedia" && d.message_id === 99;   // tahrirlab bo‘lmaydigan eski xabar
    j.end(JSON.stringify(eski ? { ok: false, description: "message can't be edited" } : { ok: true, result: { username: "sinov_bot" } }));
  });
}).listen(0, async () => {
  Object.assign(process.env, {
    BOT_TOKEN: "1:sinov", TG_API_BASE: "http://127.0.0.1:" + soxta.address().port,
    RENDER_EXTERNAL_URL: "https://sinov.example", PORT: "34567",
  });
  require("./server.js");
  const { MAXFIY } = require("./bot.js");
  const kut = () => new Promise((r) => setTimeout(r, 250));
  const post = async (y, kalit = MAXFIY) => {
    chaqiruv.length = 0;
    const r = await fetch("http://127.0.0.1:34567/telegram", {
      method: "POST", body: typeof y === "string" ? y : JSON.stringify(y), headers: { "x-telegram-bot-api-secret-token": kalit },
    });
    await kut();
    return r.status;
  };
  const bos = (data, message_id = 5) => post({ callback_query: { id: "1", data, message: { message_id, chat: { id: 7 } } } });
  const tahrir = () => chaqiruv.find((c) => c.usul === "editMessageMedia")?.d;

  await kut();
  assert.deepEqual(chaqiruv.map((c) => c.usul), ["getMe", "setWebhook", "setMyCommands", "setChatMenuButton"]);

  assert.equal(await post({}, "notogri"), 403);
  assert.equal(await post("buzuq json"), 200);

  const start = (language_code, type = "private") => post({ message: { text: "/start", from: { language_code }, chat: { id: 7, type } } });
  await start("ru");
  assert.match(chaqiruv[0].d.caption, /Здравствуйте/);
  const bolimlar = chaqiruv[0].d.reply_markup.inline_keyboard.flat().filter((t) => t.callback_data?.startsWith("k:"));
  await start("uz");
  assert.match(chaqiruv[0].d.caption, /Assalomu/);
  await start("ru", "group");
  assert.equal(chaqiruv.length, 0);

  // Har bo‘limda ▶ bilan aylanib, hamma kiyim ko‘rinadi va boshiga qaytadi
  const korilgan = new Set();
  for (const b of bolimlar) {
    let data = b.callback_data;
    do {
      assert.ok(Buffer.byteLength(data) <= 64, data);           // Telegram chegarasi
      korilgan.add(data);
      await bos(data);
      const t = tahrir();
      assert.ok(t.media.caption.length <= 1024);
      data = t.reply_markup.inline_keyboard[0][2].callback_data;
    } while (data !== b.callback_data);
  }
  const jami = bolimlar.reduce((s, b) => s + Number(b.text.match(/\((\d+)\)/)[1]), 0);
  assert.equal(korilgan.size, jami);

  await bos("k:uz:yoq-kiyim");
  assert.match(tahrir().media.caption, /Assalomu/);             // o‘chirilgan kiyim -> menyu
  await bos("m:ru", 99);
  assert.ok(chaqiruv.some((c) => c.usul === "sendPhoto"));      // eski xabar -> yangisi
  assert.equal((await fetch("http://127.0.0.1:34567/")).status, 200);
  console.log("Bot sinovi o‘tdi,", jami, "ta kiyim");
  process.exit();
});
