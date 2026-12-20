/* =====================================================================
   4-KATALOG.JS  —  BOSH SAHIFA
   1) tepadagi katta rasm va rang tugmalari
   2) to‘plamlar va mahsulot kartochkalari
   3) pastdagi aloqa
   ===================================================================== */

// Sahifadan elementni topadi. Masalan:  topish("#katalog")
const topish = (selektor, ichida = document) => ichida.querySelector(selektor);

// Oddiy matnni xavfsiz qiladi ( <, & kabi belgilar sahifani buzmasin )
const matn = (s) => String(s).replace(/[&<>"]/g, (b) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[b]));

// 1500000  ->  "1 500 000 so‘m".  0 bo‘lsa "Narxi so‘rov bo‘yicha"
const narxYoz = (narx) =>
  narx ? String(narx).replace(/\B(?=(\d{3})+$)/g, " ") + " " + yozuv("valyuta") : yozuv("narxSorov");

// Rang tugmachasi (zumrad shaklida)
const rangTugma = (m, tanlangan) => `
  <button class="rang" type="button" data-rang="${m.id}" aria-pressed="${tanlangan}"
          aria-label="${matn(tarjima(m.rang.nomi))}" title="${matn(tarjima(m.rang.nomi))}"
          style="--tus1:${m.rang.tus1}; --tus2:${m.rang.tus2}"><span></span></button>`;

/* ---------- 1) Tepadagi katta rasm ---------- */
function boshRasmniQur() {
  const ramka = topish("#bosh-rasm");
  const canvas = topish("canvas", ramka);
  const ranglar = topish("#bosh-ranglar");
  const nomi = topish("#bosh-nomi");

  // Birinchi to‘plam ko‘ylaklari navbat bilan almashadi
  const royxat = MAHSULOTLAR.filter((m) => m.toplam === MAHSULOTLAR[0].toplam);
  let hozirgi = 0;
  let soat;

  // Ko‘ylak nomi va rang tugmalari (til almashganda ham chaqiriladi)
  function yozuvlar() {
    const m = royxat[hozirgi];
    nomi.textContent = tarjima(m.rang.nomi);       // rang tugmalari yonida rang nomi
    ramka.setAttribute("aria-label", yozuv("ochish") + ": " + tarjima(m.nomi));
    ranglar.innerHTML = royxat.map((x) => rangTugma(x, x === m)).join("");
  }
  document.addEventListener("til-almashdi", yozuvlar);

  function korsat(i, eskiManzil) {
    const eski = eskiManzil || royxat[hozirgi].rasm;
    const m = royxat[i];
    hozirgi = i;
    nomi.textContent = tarjima(m.rang.nomi);
    ramka.setAttribute("aria-label", yozuv("ochish") + ": " + tarjima(m.nomi));
    ranglar.querySelectorAll(".rang").forEach((b) => b.setAttribute("aria-pressed", b.dataset.rang === m.id));
    const effektlar = ["iplar", "gavhar", "olmos"];      // har rang o‘z effekti bilan
    animatsiyaOyna(canvas, effektlar[i % effektlar.length], eski, m.rasm, SODDA ? 1100 : 2000);
  }

  // Har 6 sekundda keyingi rangga o‘tadi
  function keyingisiniKut() {
    clearInterval(soat);
    if (HARAKAT_KAM) return;
    soat = setInterval(() => {
      // sahifa ko‘rinmasa yoki mahsulot ochiq bo‘lsa, behuda ishlamaymiz
      const korinadi = ramka.getBoundingClientRect().bottom > 0;
      if (document.hidden || topish("#oyna").open || !korinadi) return;
      korsat((hozirgi + 1) % royxat.length);
    }, 6000);
  }

  ranglar.addEventListener("click", (e) => {
    const tugma = e.target.closest("[data-rang]");
    if (!tugma) return;
    const i = royxat.findIndex((m) => m.id === tugma.dataset.rang);
    if (i !== hozirgi) korsat(i);
    keyingisiniKut();
  });

  ramka.addEventListener("click", () => mahsulotniOch(royxat[hozirgi].id, ramka));

  yozuvlar();
  korsat(0, "rasmlar/naqsh.jpg");   // birinchi marta oltin naqshdan chiqadi
  keyingisiniKut();
}

/* ---------- 2) Katalog ---------- */
const belgiHtml = (m) => m.belgi ? `<span class="belgicha" data-belgi="${m.belgi}">${matn(tarjima(BELGILAR[m.belgi]))}</span>` : "";

const YURAK = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3.5 15.4 3.5 9.2A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.5 2.8c0 6.2-8.5 11.3-8.5 11.3z"/></svg>`;

const kartaHtml = (m) => `
  <div class="karta-joy">
  <a class="karta" href="#${m.id}" data-id="${m.id}">
    <span class="zumrad karta-rasm">
      ${belgiHtml(m)}
      <img src="${m.rasm}" alt="${matn(tarjima(m.nomi))}, ${matn(tarjima(m.rang.nomi))}" loading="lazy">
    </span>
    <span class="karta-matn">
      <strong>${matn(tarjima(m.nomi))}</strong>
      <small>${matn(tarjima(m.rang.nomi))}, ${m.narx ? narxYoz(m.narx) : narxYoz(0).toLowerCase()}</small>
    </span>
  </a>
  <button type="button" class="yurak" data-sevimli="${m.id}" aria-pressed="${sevimlilar.has(m.id)}"
          aria-label="${matn(yozuv("sevimli"))}: ${matn(tarjima(m.nomi))}, ${matn(tarjima(m.rang.nomi))}">${YURAK}</button>
  </div>`;

/* --- Sevimlilar: xaridorning o‘z brauzerida saqlanadi --- */
const sevimlilar = new Set();
try {
  JSON.parse(localStorage.getItem("sevimlilar") || "[]")
    .filter((id) => MAHSULOTLAR.some((m) => m.id === id)).forEach((id) => sevimlilar.add(id));
} catch { /* brauzer xotirasi yopiq bo‘lsa, bo‘sh boshlanadi */ }

function sevimliniAlmashtir(id) {
  if (!sevimlilar.delete(id)) sevimlilar.add(id);
  try { localStorage.setItem("sevimlilar", JSON.stringify([...sevimlilar])); } catch { /* saqlanmasa ham ishlaydi */ }
  document.querySelectorAll(`[data-sevimli="${id}"]`).forEach((b) => b.setAttribute("aria-pressed", sevimlilar.has(id)));
  topish("#sevimli-soni").textContent = sevimlilar.size || "";
  if (saralash.sevimli) natijaniYangila();
}

/* --- Qidiruv va saralash --- */
const saralash = { soz: "", rang: null, sevimli: false };
const saralanmoqda = () => Boolean(saralash.soz.trim() || saralash.rang || saralash.sevimli);

// "Ko‘ylak" va "koylak", "Зелёный" va "зеленый" bir xil topilsin
const soddaMatn = (s) => s.toLowerCase().replace(/[‘’ʻ`']/g, "").replace(/ё/g, "е");

function mosKeladi(m) {
  const toplam = TOPLAMLAR[m.toplam];
  const hammasi = soddaMatn([m.nomi, m.rang.nomi, toplam.nomi, BOLIMLAR[toplam.bolim].nomi]
    .flatMap((n) => Object.values(n)).concat(m.rang.boshqa).join(" "));
  return soddaMatn(saralash.soz).split(/\s+/).every((s) => hammasi.includes(s)) &&
    (!saralash.rang || m.rang === RANGLAR[saralash.rang]) &&
    (!saralash.sevimli || sevimlilar.has(m.id));
}

// Hozir qaysi bo‘lim ochiq (boshida birinchisi: Ko‘ylak)
let tanlanganBolim = Object.keys(BOLIMLAR)[0];

function katalogniChiz() {
  // 1) Bo‘lim tugmalari: Ko‘ylak | Shim-kostyum | Chopon
  const tugmalar = Object.entries(BOLIMLAR).map(([kalit, bolim]) => `
    <button type="button" class="bolim" data-bolim="${kalit}" aria-pressed="${!saralanmoqda() && kalit === tanlanganBolim}">
      ${matn(tarjima(bolim.nomi))}
    </button>`).join("");

  // 2) Qidiruv, rang va sevimlilar
  const ranglar = Object.entries(RANGLAR)
    .map(([kalit, rang]) => rangTugma({ id: kalit, rang }, kalit === saralash.rang)).join("");

  topish("#katalog").innerHTML = `
    <div class="boshqaruv">
      <nav class="bolimlar" aria-label="${matn(yozuv("bolimlar"))}">${tugmalar}</nav>
      <div class="saralash">
        <input id="qidiruv" type="search" autocomplete="off" value="${matn(saralash.soz)}"
               placeholder="${matn(yozuv("qidiruv"))}" aria-label="${matn(yozuv("qidiruv"))}">
        <div class="ranglar" role="group" aria-label="${matn(yozuv("rang"))}">${ranglar}</div>
        <button type="button" class="detal" id="sevimlilar-tugma" aria-pressed="${saralash.sevimli}">
          ${YURAK} ${matn(yozuv("sevimlilar"))} <span id="sevimli-soni">${sevimlilar.size || ""}</span>
        </button>
      </div>
    </div>
    <div id="natija"></div>`;
  natijaniChiz();
}

// Kartochkalar: oddiy holatda bo‘lim to‘plamlari, saralanganda hamma bo‘limdan mos kelganlari
function natijaniChiz() {
  if (saralanmoqda()) {
    const topilgan = MAHSULOTLAR.filter(mosKeladi);
    const yoq = saralash.sevimli && !sevimlilar.size ? "sevimliYoq" : "topilmadi";
    topish("#natija").innerHTML = topilgan.length
      ? `<section><p class="topildi" role="status">${matn(yozuv("topildi"))}: ${topilgan.length}</p>
          <div class="qator natijalar">${topilgan.map(kartaHtml).join("")}</div></section>`
      : `<p class="bolim-bosh" role="status">${matn(yozuv(yoq))}</p>`;
    document.querySelectorAll(".karta-rasm").forEach(qiyshaytir);
    return;
  }

  const toplamlar = Object.entries(TOPLAMLAR)
    .filter(([, toplam]) => toplam.bolim === tanlanganBolim)
    .map(([kalit, toplam]) => {
      const ichidagi = MAHSULOTLAR.filter((m) => m.toplam === kalit);
      if (!ichidagi.length) return "";
      return `
        <section class="toplam" aria-labelledby="t-${kalit}">
          <header class="toplam-bosh">
            <h2 id="t-${kalit}">${matn(tarjima(toplam.nomi))}</h2>
            <p>${matn(tarjima(toplam.tavsif))}</p>
          </header>
          <div class="qator">${ichidagi.map(kartaHtml).join("")}</div>
        </section>`;
    }).join("");

  topish("#natija").innerHTML = (toplamlar || `<p class="bolim-bosh">${matn(yozuv("tezOrada"))}</p>`);   // bo‘sh bo‘lim

  document.querySelectorAll(".karta-rasm").forEach(qiyshaytir);
}

// Bo‘lim tugmasi bosilganda: katalog qayta chiziladi, kartochkalar asta chiqadi
function bolimniTanla(kalit) {
  if (kalit === tanlanganBolim && !saralanmoqda()) return;
  tanlanganBolim = kalit;
  Object.assign(saralash, { soz: "", rang: null, sevimli: false });
  topish("#qidiruv").value = "";
  natijaniYangila();
}

// Tugmalar holatini va kartochkalarni yangilaydi (qidiruv maydoni joyida qoladi)
function natijaniYangila() {
  document.querySelectorAll("[data-bolim]").forEach((b) =>
    b.setAttribute("aria-pressed", !saralanmoqda() && b.dataset.bolim === tanlanganBolim));
  document.querySelectorAll(".saralash [data-rang]").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.rang === saralash.rang));
  topish("#sevimlilar-tugma").setAttribute("aria-pressed", saralash.sevimli);
  natijaniChiz();
  requestAnimationFrame(() => requestAnimationFrame(() =>
    document.querySelectorAll(".karta-rasm").forEach((r) => r.classList.add("ochilgan"))));
}

// Kartochka yoki bo‘lim tugmasi bosilganda
topish("#katalog").addEventListener("click", (e) => {
  const bolim = e.target.closest("[data-bolim]");
  if (bolim) return bolimniTanla(bolim.dataset.bolim);

  const rang = e.target.closest("[data-rang]");
  if (rang) {                                    // qayta bosilsa bekor bo‘ladi
    saralash.rang = saralash.rang === rang.dataset.rang ? null : rang.dataset.rang;
    return natijaniYangila();
  }
  if (e.target.closest("#sevimlilar-tugma")) {
    saralash.sevimli = !saralash.sevimli;
    return natijaniYangila();
  }
  const yurak = e.target.closest("[data-sevimli]");
  if (yurak) return sevimliniAlmashtir(yurak.dataset.sevimli);

  const karta = e.target.closest(".karta");
  if (!karta || e.ctrlKey || e.metaKey) return;
  e.preventDefault();
  mahsulotniOch(karta.dataset.id, topish(".karta-rasm", karta));
});

topish("#katalog").addEventListener("input", (e) => {
  if (e.target.id !== "qidiruv") return;
  saralash.soz = e.target.value;
  natijaniYangila();
});

// Til almashganda katalog yangi tilda qayta chiziladi (surilgan joyi saqlanadi)
document.addEventListener("til-almashdi", () => {
  const surilgan = [...document.querySelectorAll(".qator")].map((q) => q.scrollLeft);
  katalogniChiz();
  document.querySelectorAll(".karta-rasm").forEach((r) => r.classList.add("ochilgan"));
  document.querySelectorAll(".qator").forEach((q, i) => { q.scrollLeft = surilgan[i]; });
});

// Element sichqonchaga qarab 3D egiladi (CSS dagi --ex, --ey ni o‘zgartiradi)
function qiyshaytir(element) {
  if (HARAKAT_KAM || SODDA) return;
  element.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = element.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;    // 0..1
    const y = (e.clientY - r.top) / r.height;
    element.style.setProperty("--ey", (x - 0.5) * 20 + "deg");
    element.style.setProperty("--ex", (0.5 - y) * 16 + "deg");
    element.style.setProperty("--yx", x * 100 + "%");
    element.style.setProperty("--yy", y * 100 + "%");
  });
  element.addEventListener("pointerleave", () => {
    element.style.setProperty("--ey", "0deg");
    element.style.setProperty("--ex", "0deg");
  });
}

/* ---------- 3) Telefon va Telegram havolalari ---------- */
function aloqaniYoz() {
  document.querySelectorAll("[data-telefon]").forEach((a) => {
    a.href = "tel:" + DOKON.telefon.replace(/[^+\d]/g, "");
    a.textContent = DOKON.telefon;
  });
  document.querySelectorAll("[data-telegram]").forEach((a) => {
    a.href = "https://t.me/" + DOKON.telegram;
    if (a.dataset.telegram === "nom") a.textContent = "t.me/" + DOKON.telegram;
  });
}
