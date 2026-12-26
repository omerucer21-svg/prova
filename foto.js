/* Prova · yüklenen profil fotoğrafı.
   Fotoğraf cihazda kare kesilip 256 piksele küçültülür (konum gibi gizli bilgiler de silinir), seçildiği an hesaba yüklenir. Kişi başına tek fotoğraf vardır, yenisi eskisinin yerine geçer.
   Diğer üyeler listede ve profilde görür; giriş yapmayan ve engellenen göremez. Sunucu tarafı: supabase/foto.sql. Dışarıya açılan nesne: window.PROVA_PH */
(function () {
  var A = window.PROVA_ACC, KEY = "prova.foto"; if (!A || !A.enabled) return;
  if (window._add) window._add("en", {
    "Fotoğraf yükle": "Upload a photo", "Başka fotoğraf seç": "Choose another photo", "Yüklediğim fotoğraf": "My uploaded photo", "Fotoğraf yükleniyor…": "Uploading the photo…", "Fotoğrafın yüklendi.": "Your photo is uploaded.",
    "Fotoğrafı bildir": "Report photo", "Uygunsuz mu? Bildirmek için tekrar bas": "Inappropriate? Press again to report", "Bildirimin bize ulaştı. Bu fotoğrafı artık görmeyeceksin.": "We got your report. You won't see this photo again.", "Bildirilemedi, tekrar dene.": "Couldn't report it. Try again.",
    "Yüklediğin fotoğrafı diğer üyeler de görür. Başka bir resme geçip kaydedersen silinir.": "Other members can see the photo you upload. It is deleted if you switch to another picture and save.",
    "Bu resim açılamadı. Başka bir fotoğraf seç.": "This picture couldn't be opened. Choose another photo.", "Fotoğraf yüklenemedi, tekrar dene.": "The photo couldn't be uploaded. Try again."
  });
  var S = { uid: null, img: null, asked: false, busy: false, msg: "", bad: false }, C = {}, want = {}, timer = 0, io = null;
  function me() {
    var u = (A.status === "in" && A.user && A.user.id) || null;
    if (S.uid !== u) { S.uid = u; S.img = null; S.asked = false; reset(); C = {}; try { var c = JSON.parse(localStorage.getItem(KEY) || "null"); if (c && u && c.u === u) S.img = c.i; else if (c && u) localStorage.removeItem(KEY); } catch (e) {} }
    return u;
  }
  function keep(i) { S.img = i; try { if (i) localStorage.setItem(KEY, JSON.stringify({ u: S.uid, i: i })); else localStorage.removeItem(KEY); } catch (e) {} }
  /* Kendi fotoğrafın: önce cihazdaki kopya, sonra bir kez hesaptan (başka cihazda değişmiş olabilir) */
  function mine() {
    var u = me(); if (!u) return null;
    if (!S.asked) { S.asked = true; A.photo("_mine").then(function (i) { if (S.uid === u && (i || null) !== S.img) { keep(i || null); if (window.PROVA) window.PROVA.rerender(); } }, function () { setTimeout(function () { if (S.uid === u) S.asked = false; }, 30000); }); }
    return S.img;
  }
  function reset() { S.busy = false; S.msg = ""; S.bad = false; }

  function shrink(file) {
    return new Promise(function (ok, no) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        try {
          var w = im.naturalWidth, h = im.naturalHeight, s = Math.min(w, h), c = document.createElement("canvas"), x = c.getContext("2d"), q = .86, d; if (!s) throw 0;
          c.width = c.height = 256; x.fillStyle = "#fff"; x.fillRect(0, 0, 256, 256); x.imageSmoothingQuality = "high";
          /* dikey fotoğrafta yüz genelde üst yarıdadır, kare biraz yukarıdan alınır */
          x.drawImage(im, (w - s) / 2, (h - s) * .35, s, s, 0, 0, 256, 256);
          do { d = c.toDataURL("image/jpeg", q); q -= .12; } while (d.length > 58000 && q > .3);
          if (d.indexOf("data:image/jpeg;base64,/9j/") !== 0 || d.length > 60000) throw 0; ok(d);
        } catch (e) { no(e); }
        URL.revokeObjectURL(url);
      };
      im.onerror = function (e) { URL.revokeObjectURL(url); no(e); };
      im.src = url;
    });
  }
  function can() { return !!(me() && A.photo); }
  function note() { return S.msg || _("Yüklediğin fotoğrafı diğer üyeler de görür. Başka bir resme geçip kaydedersen silinir."); }
  /* Profili düzenle: resim ızgarasının altındaki düğme */
  function field() {
    if (!can()) return "";
    return '<div class="phup"><input type="file" id="phfile" accept="image/jpeg,image/png,image/webp" hidden><button class="btn gh" type="button" data-ph-act="pick" aria-describedby="phmsg"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4zM12 16.5a3.3 3.3 0 1 0 0-6.6 3.3 3.3 0 0 0 0 6.6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>' + (S.img ? _("Başka fotoğraf seç") : _("Fotoğraf yükle")) + '</button><p class="' + (S.bad ? "bad" : "mut") + '" id="phmsg" role="status">' + note() + '</p></div>';
  }
  function say(t, bad) { S.msg = t; S.bad = !!bad; var p = document.getElementById("phmsg"); if (p) { p.textContent = note(); p.className = bad ? "bad" : "mut"; } }
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-ph-act=pick]")) { var f = document.getElementById("phfile"); if (f) f.click(); } });
  document.addEventListener("change", function (e) {
    if (!e.target || e.target.id !== "phfile") return; var f = e.target.files && e.target.files[0], u = me(); e.target.value = ""; if (!f) return;
    if (S.busy || !u) return; S.busy = true; say(_("Fotoğraf yükleniyor…"));
    shrink(f).then(function (d) {
      return A.photo("_save", { img: d }).then(function () {
        if (S.uid !== u) return; S.busy = false; S.asked = true; C = {}; keep(d); window.PROVA_PROFILE.photoSet(d); say(_("Fotoğrafın yüklendi."));
      }, function () { S.busy = false; say(_("Fotoğraf yüklenemedi, tekrar dene."), true); });
    }, function () { S.busy = false; say(_("Bu resim açılamadı. Başka bir fotoğraf seç."), true); });
  });
  /* Fotoğraftan başka bir resme geçilip kaydedildiyse sunucudaki fotoğraf silinir */
  function commit(av, was) {
    if (!can() || was !== "photo" || av === "photo") { reset(); return Promise.resolve(); }
    var u = S.uid; return A.photo("_save", { img: null }).then(function () { if (S.uid !== u) return; keep(null); S.asked = true; C = {}; reset(); }, function (e) { say(_("İşlem yapılamadı, tekrar dene."), true); throw e; });
  }

  /* Bildirme: kayıt veritabanında (photo_reports), haberi site sahibine e-posta ile gider. Bildiren kişi o fotoğrafı bir daha görmez */
  function mail(n, left) {
    var K = window.PROVA_FEEDBACK || {}; if (!K.key) return; var d = new FormData();
    d.append("access_key", K.key); d.append("subject", "[PROVA] Fotoğraf bildirimi - " + n); d.append("Tip", "Fotoğraf bildirimi"); d.append("Kullanıcı adı", n);
    d.append("message", n + " adlı üyenin profil fotoğrafı uygunsuz diye bildirildi. Haftalık listeden profilini açıp bakabilirsin.");
    fetch("https://api.web3forms.com/submit", { method: "POST", body: d, headers: { Accept: "application/json" } }).then(function (r) { if (!r.ok) throw 0; }).catch(function () { if (left) setTimeout(function () { mail(n, left - 1); }, 5000); });
  }
  function rbox(h, v) { return v && can() ? '<div class="phr"><button type="button" data-ph-act="report" data-rh="' + h + '">' + _("Fotoğrafı bildir") + '</button><p role="status"></p></div>' : ""; }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-ph-act=report]"); if (!b || b.disabled) return; var p = b.parentNode.querySelector("p"), w = b.closest("dialog");
    if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = _("Uygunsuz mu? Bildirmek için tekrar bas"); return; }
    b.disabled = true; p.textContent = "";
    A.photo("_report", { p_h: b.dataset.rh }).then(function (r) {
      var n = window.PROVA_PROFILE.nick(w && w.nick), av = w && w.querySelector(".pav"); if (r) mail(n, 2);
      if (av) av.textContent = n.trim().charAt(0).toUpperCase(); p.textContent = _("Bildirimin bize ulaştı. Bu fotoğrafı artık görmeyeceksin."); b.remove(); window.PROVA_PROFILE.boardReload();
    }, function () { b.disabled = false; p.textContent = _("Bildirilemedi, tekrar dene."); });
  });

  /* Üyelerin fotoğrafları: sadece ekrana gelen satırlarınki, toplu istenir */
  function url(h, v) { return C[h + v] || ""; }
  function fill(h, v) { var i = C[h + v]; if (i) document.querySelectorAll('[data-ph="' + h + '"][data-phv="' + v + '"]').forEach(function (el) { el.innerHTML = '<img src="' + i + '" alt="">'; el.removeAttribute("data-ph"); }); }
  function go() {
    var u = me(), ks = Object.keys(want).slice(0, 30), w = {}; if (!u || !ks.length) return;
    ks.forEach(function (h) { w[h] = want[h]; delete want[h]; });
    A.photo("s", { hs: ks }).then(function (r) { if (S.uid !== u) return; ks.forEach(function (h) { if (r && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(r[h] || "")) { C[h + w[h]] = r[h]; fill(h, w[h]); } }); }, function () {});
    if (Object.keys(want).length) go();
  }
  function ask(el) { want[el.dataset.ph] = el.dataset.phv; clearTimeout(timer); timer = setTimeout(go, 60); }
  function scan(root) {
    if (!can() || !root) return; if (io) io.disconnect();
    io = window.IntersectionObserver ? new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { io.unobserve(x.target); if (x.target.dataset.ph) ask(x.target); } }); }, { rootMargin: "200px" }) : null;
    document.querySelectorAll("[data-ph]").forEach(function (el) { if (io) io.observe(el); else ask(el); });
  }
  var css = document.createElement("style");
  css.textContent = ".phup{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:14px}.phup p{flex:1 1 240px;margin:0;font-size:15px}.phup .bad{color:var(--no);font-weight:600}.phup svg{width:22px;height:22px}.phr{display:grid;justify-items:center}.phr button{min-height:44px;padding:0 14px;border:0;background:none;color:rgba(255,255,255,.86);font:inherit;font-size:15px;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.phr button:hover{color:#fff}.phr p:empty{display:none}";
  document.head.appendChild(css);
  window.PROVA_PH = { mine: mine, field: field, commit: commit, reset: reset, url: url, scan: scan, report: rbox };
})();
