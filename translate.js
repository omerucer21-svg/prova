/* Prova · tarayıcı çevirisi.
   1) Sınavın kendisi ve öğretilen kelimeler translate="no" alır: ziyaretçi sayfayı tarayıcısıyla çevirdiğinde yalnızca menüler, açıklamalar ve anlamlar çevrilir.
      Yeni içerikte lang="de" gibi bir lang özniteliği varsa kendiliğinden korunur; yoksa sınıfını KEEP listesine ekle ya da şablona translate="no" yaz.
   2) Cihaz dili sitede yoksa, o dilde kısa bir çeviri notu gösterir (kapatılınca bir daha çıkmaz). */
(function () {
  var KEEP = [
    "[lang]", ".brand", "#uilang", ".pname h1",
    ".paper", ".ph h2", ".instr", ".ctx", ".qbanner", ".steps button", ".nav2 [data-act=part]", ".fmt .chips", ".bar .nm",
    ".q .pre", ".q .qt", ".q .opts", ".gapa b", ".olist", ".ads", ".cm",
    ".player .pi b", ".tr .line",
    ".task > ul", ".task textarea", ".task .grid2 .sr", ".quote", ".slides", ".chips.cards", ".msg", ".form .ft", ".form .fr > span", ".form .fr > b", ".form input",
    ".ri .h > span:not(.pill)", ".ev", ".voc b"
  ].join(",");
  /* İngilizce tanımlar kelimenin anlamıdır, çevrilebilir kalır; korunan cümlenin içindeki düğmeler de */
  var FREE = ".fdef, p.mut[lang], .trnote";
  function mark(root) {
    var set = function (el) { if (!el.hasAttribute("translate") && !el.matches(FREE)) el.setAttribute("translate", "no"); };
    if (root.matches(KEEP)) set(root);
    root.querySelectorAll(KEEP).forEach(set);
    root.querySelectorAll("[lang] .lnk").forEach(function (b) { b.setAttribute("translate", "yes"); });
  }
  mark(document.body);
  new MutationObserver(function (ms) {
    ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1 && n.isConnected) mark(n); }); });
  }).observe(document.body, { childList: true, subtree: true });

  /* dil: [not, kapat] */
  var NOTE = {
    ar: ["هذا الموقع غير متوفر بالعربية بعد. افتح قائمة المتصفح واختر «ترجمة». نصوص الامتحان تبقى بلغتها الأصلية.", "إغلاق"],
    de: ["Diese Seite gibt es noch nicht auf Deutsch. Öffne das Browsermenü und wähle „Übersetzen“. Die Prüfungstexte bleiben in der Originalsprache.", "Schließen"],
    es: ["Este sitio aún no está en español. Abre el menú del navegador y elige «Traducir». Los textos del examen se quedan en su idioma original.", "Cerrar"],
    fa: ["این سایت هنوز به فارسی در دسترس نیست. منوی مرورگر را باز کنید و «ترجمه» را انتخاب کنید. متن‌های آزمون به زبان اصلی می‌مانند.", "بستن"],
    fr: ["Ce site n’est pas encore disponible en français. Ouvrez le menu du navigateur et choisissez « Traduire ». Les textes d’examen restent dans leur langue d’origine.", "Fermer"],
    hi: ["यह साइट अभी हिंदी में उपलब्ध नहीं है। ब्राउज़र का मेनू खोलें और “अनुवाद करें” चुनें। परीक्षा के पाठ अपनी मूल भाषा में ही रहेंगे।", "बंद करें"],
    id: ["Situs ini belum tersedia dalam bahasa Indonesia. Buka menu browser dan pilih “Terjemahkan”. Teks ujian tetap dalam bahasa aslinya.", "Tutup"],
    it: ["Questo sito non è ancora disponibile in italiano. Apri il menu del browser e scegli «Traduci». I testi d’esame restano nella lingua originale.", "Chiudi"],
    pl: ["Ta strona nie jest jeszcze dostępna po polsku. Otwórz menu przeglądarki i wybierz „Przetłumacz”. Teksty egzaminacyjne pozostają w oryginalnym języku.", "Zamknij"],
    pt: ["Este site ainda não está disponível em português. Abra o menu do navegador e escolha “Traduzir”. Os textos do exame ficam no idioma original.", "Fechar"],
    ro: ["Acest site nu este încă disponibil în română. Deschide meniul browserului și alege „Tradu”. Textele de examen rămân în limba originală.", "Închide"],
    ru: ["Этого сайта пока нет на русском. Откройте меню браузера и выберите «Перевести». Тексты экзамена останутся на языке оригинала.", "Закрыть"],
    uk: ["Цього сайту поки немає українською. Відкрийте меню браузера й виберіть «Перекласти». Тексти іспиту залишаться мовою оригіналу.", "Закрити"],
    vi: ["Trang này chưa có tiếng Việt. Hãy mở menu trình duyệt và chọn “Dịch”. Nội dung bài thi vẫn giữ nguyên ngôn ngữ gốc.", "Đóng"],
    zh: ["本网站暂无中文版。请打开浏览器菜单，选择“翻译”。考试内容会保留原文。", "关闭"],
    en: ["This site isn’t available in your language yet. Open your browser’s menu and choose “Translate”. Exam texts stay in their original language.", "Close"]
  };
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var first = String((navigator.languages && navigator.languages[0]) || navigator.language || "").toLowerCase().split("-")[0];
  /* Sitede olan dil, elle dil seçmiş ziyaretçi, Türkçe açılan site, kurulu uygulama (tarayıcı menüsü yok): not gerekmez */
  if (!first || first === "en" || window.PROVA_UI === "tr" || window.PROVA_UI === first || get("prova.lang") || get("prova.trnote")) return;
  if (navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone)").matches)) return;
  var head = document.querySelector("header.top"); if (!head) return;
  var k = NOTE[first] ? first : "en", box = document.createElement("div"), p = document.createElement("p"), b = document.createElement("button");
  box.className = "trnote"; box.lang = k; box.dir = k === "ar" || k === "fa" ? "rtl" : "ltr"; box.setAttribute("translate", "no"); box.setAttribute("role", "note");
  p.textContent = NOTE[k][0];
  b.type = "button"; b.className = "btn gh"; b.textContent = NOTE[k][1];
  b.addEventListener("click", function () { try { localStorage.setItem("prova.trnote", "1"); } catch (e) {} box.remove(); });
  box.appendChild(p); box.appendChild(b); head.insertAdjacentElement("afterend", box);
  /* Chrome çeviriyi başlatınca <html> translated-ltr / translated-rtl sınıfını alır: notun işi bitti */
  new MutationObserver(function () { if (/\btranslated-/.test(document.documentElement.className)) box.remove(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
})();
