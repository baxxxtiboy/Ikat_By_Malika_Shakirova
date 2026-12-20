/* =====================================================================
   7-TELEGRAM.JS  —  SAYT TELEGRAM BOT ICHIDA OCHILGANDA
   Oddiy brauzerda hech narsa qilmaydi.
   ===================================================================== */
if (location.hash.includes("tgWebApp")) {
  const skript = document.createElement("script");
  skript.src = "https://telegram.org/js/telegram-web-app.js";
  skript.onload = () => {
    const tg = window.Telegram.WebApp;
    tg.ready();
    tg.expand();                                   // butun ekranga
    if (tg.isVersionAtLeast("6.1")) {
      tg.setHeaderColor("#050706");
      tg.setBackgroundColor("#050706");
      // Telegramning "orqaga" tugmasi ochiq kiyimni yopadi
      tg.BackButton.onClick(oynaniYop);
      new MutationObserver(() => (oyna.open ? tg.BackButton.show() : tg.BackButton.hide()))
        .observe(oyna, { attributeFilter: ["open"] });
    }
    if (tg.isVersionAtLeast("7.7")) tg.disableVerticalSwipes();   // pastga sursa yopilib ketmaydi

    // Buyurtma havolasi brauzerda emas, Telegramning o‘zida ochiladi
    document.addEventListener("click", (e) => {
      const havola = e.target.closest('a[href^="https://t.me/"]');
      if (!havola) return;
      e.preventDefault();
      tg.openTelegramLink(havola.href);
    });

    // Botdagi "Yaqindan ko‘rish" tugmasi:  ?kiyim=chapan-indigo
    const id = new URLSearchParams(location.search).get("kiyim");
    if (topMahsulot(id)) mahsulotniOch(id, null, false);
  };
  document.head.append(skript);
}
