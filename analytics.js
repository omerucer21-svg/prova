/* Prova · Google Analytics 4. Ölçüm kimliği config.js içinde (PROVA_GA_ID); boşsa hiçbir şey yüklenmez.
   Site tek sayfa olduğu için her ekran ayrı bir adresle bildirilir (ör. /prova/kelime/de-a1).
   Ad, e-posta, cevap ve giriş kodu gönderilmez; adresten sadece kampanya (utm) bilgisi alınır. */
(function () {
  var ID = window.PROVA_GA_ID, HOST = "omerucer21-svg.github.io";
  window.PROVA_GA = function () {};
  if (!ID || location.hostname !== HOST) return; /* yerel denemeler ve claude.ai içi sayılmaz */

  var BASE = location.origin + "/prova/", last = null, timer = null;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  var utm = new URLSearchParams();
  new URLSearchParams(location.search).forEach(function (v, k) { if (/^(utm_\w+|gclid)$/.test(k)) utm.set(k, v); });
  var query = utm.toString() ? "?" + utm : "";
  /* Google girişinden dönüş yeni bir ziyaret kaynağı sayılmasın */
  var ref = document.referrer;
  if (/^https:\/\/(accounts\.google\.[a-z.]+|[a-z0-9]+\.supabase\.co)\//.test(ref)) ref = BASE;

  function screen() {
    if (window.PROVA_GA_PAGE) return window.PROVA_GA_PAGE; /* girişsiz sınav sayfaları */
    var on = document.querySelector(".view.on"), v = on && on.dataset.view, h = location.hash.slice(1);
    if (!v) return null;
    var P = window.PROVA, st = (P && P.getState && P.getState()) || {}, cur = st.cur || "";
    if (v === "start") return ["", "Ana sayfa"];
    if (v === "hos") return ["giris", "Giriş sayfası"];
    if (v === "lvl") return ["dil/" + h, "Dil: " + h];
    if (v === "kel") return ["kelime/" + h.slice(2), "Kelime Akademisi: " + h.slice(2)];
    if (v === "set") return ["deneme/" + cur, "Deneme: " + cur];
    if (v === "mod") return ["deneme/" + cur + "/" + h.replace(/^m-/, ""), "Deneme: " + cur + " " + h.replace(/^m-/, "")];
    return [v, v.charAt(0).toUpperCase() + v.slice(1)];
  }
  function send() {
    var s = screen(); if (!s) return;
    var url = BASE + s[0]; if (url === last) return;
    var page = { page_location: url + (last ? "" : query), page_title: "Prova · " + s[1], page_referrer: last || ref };
    var first = !last; last = url;
    gtag("set", page); /* kaydırma gibi otomatik olaylar da aynı temiz adresi kullansın */
    if (first) start(); else gtag("event", "page_view", page);
  }

  /* Google etiketi ilk görüntülemeyi send_page_view:false olsa da kendisi gönderiyor (22 Aralık 2026'da denendi).
     Bu yüzden etiket ilk ekran belli olunca yüklenir ve ilk page_view ona bırakılır; elle de gönderilirse çift sayılır. */
  function start() {
    gtag("js", new Date());
    gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID; document.head.appendChild(s);
  }

  /* app.js her ekran değişiminde çağırır; açılıştaki kısa giriş ekranı sayılmasın diye biraz beklenir */
  window.PROVA_GA = function () { clearTimeout(timer); timer = setTimeout(send, 700); };
})();
