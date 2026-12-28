/* Prova · deneme ve kelime dosyalarını seçerek yükler. Dosya listesi index.html içindeki <template id="setler"> bloğundadır; yeni set ya da deste oraya eklenir.
   Hesabı olan herkese (oturum açık, Google'dan dönülüyor ya da cihazda eski ilerleme var) hepsi yüklenir: XP, profil ve eşitleme bütün dillere bakar.
   Hesapsız ziyaretçiye giriş sayfasında hiçbiri, #k-de-a1 / #s-de-a1-1 gibi bir adreste yalnızca o dilin dosyaları yüklenir.
   Dışarıya açılan nesne: window.PROVA_YUK { partial, lang, sets, words, need(hash) } */
(function () {
  var tpl = document.getElementById("setler"), all = [], sets = {}, words = {};
  if (tpl) all = Array.prototype.map.call(tpl.content.querySelectorAll("script[src]"), function (s) { return s.getAttribute("src"); });
  function add(o, l, v) { o[l] = o[l] || []; if (o[l].indexOf(v) < 0) o[l].push(v); }
  all.forEach(function (f) {
    var m = f.match(/^sets\/([a-z]{2})-([a-z]\w)-\d+\.js$/); if (m) add(sets, m[1], m[2].toUpperCase());
    m = f.match(/^words\/([a-z]{2})-([a-c]\d)\.js$/); if (m) add(words, m[1], m[2].toUpperCase());
  });
  /* Adresin gösterdiği dil: k-de-a1, s-de-a1-1, de, b1 */
  function langOf(h) {
    h = String(h || "").replace(/^#/, ""); if (h === "b1") return "de";
    var m = h.match(/^(?:[ks]-)?([a-z]{2})(?:-|$)/); return m && (sets[m[1]] || words[m[1]]) ? m[1] : null;
  }
  function member() {
    var C = window.PROVA_SUPABASE || {}; if (!C.url && !window.PROVA_SB_MOCK) return true; /* hesap özelliği kapalı: herkes her şeyi kullanır */
    if (/[?&]code=/.test(location.search)) return true;
    try {
      if (localStorage.getItem("prova.auth")) return true;
      var s = JSON.parse(localStorage.getItem("b1prova.v1") || "null"); if (!s) return false;
      /* profile girişte yazılır, yani hesabı olmuş her cihazda vardır. Misafirin tek ilerlemesi A1'in ilk dersidir (words["de-a1"] gibi). */
      var w = Object.keys(s.words || {});
      return !!(s.v !== 2 || s.profile || (s.hist || []).length || (w.length && !s.xp) || w.some(function (k) { return !/-a1$/.test(k); })
        || Object.keys(s.sets || {}).some(function (k) { var x = s.sets[k] || {}; return x.full || Object.keys(x.run || {}).length; }));
    } catch (e) { return true; }
  }
  var full = member(), lang = full ? null : langOf(location.hash);
  var go = full ? all : lang ? all.filter(function (f) { return f.indexOf("/" + lang + "-") > 0; }) : [];
  window.PROVA_YUK = { partial: !full, lang: lang, sets: sets, words: words,
    /* yeni adres için gereken dil bu sayfada yüklü değil mi? */
    need: function (h) { var l = langOf(h); return !full && !!l && l !== lang; } };
  if (go.length) document.write(go.map(function (f) { return '<script src="' + f + '"><\/script>'; }).join(""));
})();
