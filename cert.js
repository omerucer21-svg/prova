/* Prova · seviye sertifikası.
   Akademi'de bir seviyenin bütün konuları geçilince app.js burayı çağırır; sertifika tarayıcıda çizilir. "LinkedIn profiline ekle"ye basılırsa bilgileri herkese açık doğrulama sayfasına (sertifika.html) yazılır.
   LinkedIn dışarıdan hazır görselle gönderi açılmasına izin vermez: telefonda paylaşım menüsüne görsel + metin verilir,
   bilgisayarda görsel panoya kopyalanır ve LinkedIn'in gönderi penceresi metin hazır hâlde açılır. */
(function () {
  "use strict";
  var SITE = "omerucer21-svg.github.io/prova", W = 1344, H = 756, S = 1920 / W, ORG = "145623675";
  if (window._add) window._add("en", {
    "{l} sertifikası": "{l} certificate", "Bütün konuları geçince açılır": "Unlocks when you pass every topic", "Sertifikan hazır": "Your certificate is ready", "Sertifikanı gör": "See your certificate", "LinkedIn'de paylaş": "Share on LinkedIn", "LinkedIn profiline ekle": "Add to LinkedIn profile", "Sertifikayı indir": "Download certificate",
    "Ad profilinden gelir.": "The name comes from your profile.", "Adı düzelt": "Edit name", "Sertifikada görünecek adı profiline yaz.": "Add the name for your certificate to your profile.", "Profile git": "Go to profile",
    "{n} sertifikası: {l} seviyesi": "{n}'s certificate: {l} level", "Sertifika görseli kopyalandı": "Certificate image copied", "Sertifika görseli indirildi": "Certificate image downloaded", "Vazgeç": "Cancel",
    "LinkedIn'de gönderi kutusu açılınca içine tıkla ve <b>Ctrl+V</b> yap (Mac'te <b>⌘V</b>). Sertifikan gönderiye eklenir.": "When the LinkedIn post box opens, click inside it and press <b>Ctrl+V</b> (<b>⌘V</b> on a Mac). Your certificate is added to the post.",
    "LinkedIn'de gönderi kutusu açılınca fotoğraf simgesine bas ve indirilen sertifikayı seç.": "When the LinkedIn post box opens, press the photo icon and choose the downloaded certificate.", "LinkedIn'i aç": "Open LinkedIn", "Sertifika indirildi.": "Certificate downloaded.",
    "Sertifika çizilemedi. Sayfayı yenileyip tekrar dene.": "The certificate could not be drawn. Refresh the page and try again.",
    "Prova – {l} Eğitimi": "Prova – {l} Course", "LinkedIn'e eklemek için önce Google ile giriş yap.": "Sign in with Google first to add it to LinkedIn.", "Doğrulama sayfan hazırlanıyor…": "Preparing your verification page…",
    "Doğrulama sayfası açılamadı. İnternetini kontrol edip tekrar dene.": "The verification page could not be created. Check your connection and try again.", "LinkedIn'de açılan formda Kaydet'e bas, sertifika profiline eklensin.": "Press Save in the LinkedIn form to add the certificate to your profile.",
    "LinkedIn profiline ekleyince adın, seviyen ve tarihin herkese açık bir doğrulama sayfasında görünür.": "When you add it to your LinkedIn profile, your name, level and date appear on a public verification page.",
    "Prova Akademi'de {l} seviyesini tamamladım.": "I completed the {l} level in the Prova Academy."
  });
  var NAMES = { de: ["Almanca", "German", "Deutsch"], en: ["İngilizce", "English", "English"], it: ["İtalyanca", "Italian", "Italiano"], fr: ["Fransızca", "French", "Français"], es: ["İspanyolca", "Spanish", "Español"] };
  /* Sertifika yalnızca öğrenilen dilde yazılır, ikinci dil eklenmez. h: başlık cümlesi (önce, sarı çizgili, sonra). {l} = seviye */
  var T = {
    de: { ak: "Akademie", ty: "Zertifikat", pr: "Das Prova-Team gratuliert", h: ["hat das Niveau ", "Deutsch {l}", " erfolgreich abgeschlossen!"], b: ["Alle Lektionen des Niveaus {l} in der Prova-Akademie abgeschlossen", "und alle Tests am Ende der Themen bestanden."], s: ["Alle 4 Grundfertigkeiten erarbeitet und bestanden", "Lesen · Hören · Sprechen · Schreiben"], a: ["AKADEMIE", "ABGESCHLOSSEN"], no: "Zertifikatsnummer: ", d: "Datum: ", t: "Das Prova-Team", k: "Glückwunsch, weiter so!", w: "Bescheinigt das Wortschatztraining. Kein offizielles Sprachzertifikat.", e: "Bescheinigt den Kurs in der Prova-Akademie. Kein offizielles Sprachzertifikat." },
    en: { ak: "Academy", ty: "Certificate of achievement", pr: "The Prova Team proudly presents", h: ["has successfully completed ", "English {l}", "!"], b: ["Completed every {l} lesson in the Prova Academy", "and passed every end-of-topic test."], s: ["All 4 core skill modules studied and passed", "Reading · Listening · Speaking · Writing"], a: ["ACADEMY", "COMPLETED"], no: "Certificate no: ", d: "Date: ", t: "The Prova Team", k: "Congratulations, keep learning!", w: "Certifies vocabulary study. Not an official language exam certificate.", e: "Certifies the Prova Academy course. Not an official language exam certificate." },
    it: { ak: "Accademia", ty: "Certificato", pr: "Il team di Prova è lieto di presentare", h: ["ha completato con successo il ", "livello {l} di italiano", "!"], b: ["Ha completato tutte le lezioni del livello {l} nell’Accademia Prova", "e ha superato tutti i test di fine argomento."], s: ["Tutti i 4 moduli delle abilità di base studiati e superati", "Lettura · Ascolto · Parlato · Scrittura"], a: ["ACCADEMIA", "COMPLETATO"], no: "Certificato n.: ", d: "Data: ", t: "Il team di Prova", k: "Congratulazioni, continua così!", w: "Attesta lo studio del lessico. Non è un certificato linguistico ufficiale.", e: "Attesta il corso dell’Accademia Prova. Non è un certificato linguistico ufficiale." },
    fr: { ak: "Académie", ty: "Certificat de réussite", pr: "L’équipe Prova a le plaisir de féliciter", h: ["a terminé avec succès le ", "niveau {l} de français", " !"], b: ["A terminé toutes les leçons du niveau {l} de l’Académie Prova", "et réussi tous les tests de fin de thème."], s: ["Les 4 modules de compétences de base étudiés et réussis", "Lecture · Écoute · Expression orale · Expression écrite"], a: ["ACADÉMIE", "TERMINÉ"], no: "Certificat n° : ", d: "Date : ", t: "L’équipe Prova", k: "Félicitations, continuez ainsi !", w: "Atteste l’étude du vocabulaire. Ce n’est pas un certificat de langue officiel.", e: "Atteste le cours de l’Académie Prova. Ce n’est pas un certificat de langue officiel." },
    es: { ak: "Academia", ty: "Certificado de logro", pr: "El equipo de Prova se complace en presentar a", h: ["ha completado con éxito el ", "nivel {l} de español", ""], b: ["Ha completado todas las lecciones del nivel {l} en la Academia Prova", "y ha superado todas las pruebas de fin de tema."], s: ["Los 4 módulos de destrezas básicas estudiados y superados", "Lectura · Escucha · Expresión oral · Expresión escrita"], a: ["ACADEMIA", "COMPLETADO"], no: "Certificado n.º: ", d: "Fecha: ", t: "El equipo de Prova", k: "¡Enhorabuena, sigue así!", w: "Acredita el estudio de vocabulario. No es un certificado oficial de idiomas.", e: "Acredita el curso de la Academia Prova. No es un certificado oficial de idiomas." }
  };
  var logo = null, cur = null;
  function img() { return logo || (logo = new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { logo = null; no(new Error("logo")); }; i.src = "icons/icon-512.png"; })); }
  function fonts(name) {
    var t = "Aığşİöüç" + name;
    return Promise.all(["400 16px Barlow", "600 16px Barlow", '700 40px "Barlow Condensed"', "600 40px Caveat"].map(function (f) { return document.fonts.load(f, t); }));
  }
  function draw(cv, c, ic) {
    var x = cv.getContext("2d"), n = NAMES[c.lang] || [c.lang, c.lang, c.lang], q = T[c.lang] || T.en, L1 = function (s) { return s.replace("{l}", c.level); };
    var BL = "#1d3fa8", NV = "#10245f", YE = "#ffe14d", INK = "#141824", MU = "#4f5972";
    var BC = '"Barlow Condensed",Barlow,sans-serif', B = "Barlow,sans-serif";
    cv.width = Math.round(W * S); cv.height = Math.round(H * S); x.scale(S, S);
    function poly(col, p) { x.fillStyle = col; x.beginPath(); for (var i = 0; i < p.length; i += 2) x[i ? "lineTo" : "moveTo"](p[i], p[i + 1]); x.closePath(); x.fill(); }
    function rr(a, b, w, h, r, col) { x.fillStyle = col; x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); x.fill(); }
    function tx(s, a, b, font, col, al) { x.font = font; x.fillStyle = col; x.textAlign = al || "left"; x.textBaseline = "alphabetic"; x.fillText(s, a, b); return x.measureText(s).width; }
    function runs(list, a, b, right) { var w = 0; list.forEach(function (r) { x.font = r[1]; w += x.measureText(r[0]).width; }); if (right) a -= w; list.forEach(function (r) { a += tx(r[0], a, b, r[1], r[2]); }); }
    x.fillStyle = "#e6eaf3"; x.fillRect(0, 0, W, H);
    [[0, 0, 1, 1], [W, 0, -1, 1], [0, H, 1, -1], [W, H, -1, -1]].forEach(function (k) {
      x.save(); x.translate(k[0], k[1]); x.scale(k[2], k[3]);
      poly(YE, [0, 0, 290, 0, 0, 290]); poly(BL, [0, 0, 226, 0, 0, 226]); poly(NV, [0, 0, 122, 0, 0, 122]); x.restore();
    });
    rr(24, 24, 1296, 708, 14, "#fff");
    x.strokeStyle = BL; x.lineWidth = 2.5;
    [[38, 38, 1, 1], [1306, 38, -1, 1], [38, 718, 1, -1], [1306, 718, -1, -1]].forEach(function (k) { x.beginPath(); x.moveTo(k[0], k[1] + 122 * k[3]); x.lineTo(k[0], k[1]); x.lineTo(k[0] + 122 * k[2], k[1]); x.stroke(); });
    /* üst: logo ve seviye */
    x.drawImage(ic, 70, 69, 62, 62);
    var w = tx("Prova", 146, 107, "700 46px " + BC, BL); tx(".", 146 + w, 107, "700 46px " + BC, "#e8bd00");
    tx(q.ak, 146, 128, "400 15px " + B, MU);
    var lv = n[2] + " " + c.level; x.font = "700 27px " + BC; var lw = x.measureText(lv).width; x.font = "400 14.5px " + B; lw = Math.max(lw, x.measureText(q.ty).width, 150) + 40;
    rr(1274 - lw, 66, lw, 73, 16, BL); tx(lv, 1294 - lw, 102, "700 27px " + BC, "#fff"); tx(q.ty, 1294 - lw, 124, "400 14.5px " + B, "#e6ebfa");
    /* orta */
    var M = W / 2; x.save(); x.translate(0, c.sk ? 6 : 26);
    tx(q.pr, M, 208, "400 17px " + B, MU, "center");
    var fs = 88; do { x.font = "700 " + fs + "px " + BC; if (x.measureText(c.name).width <= 1080) break; fs -= 2; } while (fs > 30);
    tx(c.name, M, 298, "700 " + fs + "px " + BC, NV, "center");
    var h = q.h.map(L1), hs = 43, hw; do { x.font = "700 " + hs + "px " + BC; hw = h.map(function (s) { return x.measureText(s).width; }); if (hw[0] + hw[1] + hw[2] <= 1160) break; hs--; } while (hs > 24);
    var hf = x.font, x0 = M - (hw[0] + hw[1] + hw[2]) / 2;
    x.fillStyle = YE; x.fillRect(x0 + hw[0] - 6, 359, hw[1] + 12, 16); tx(h[0], x0, 370, hf, INK); tx(h[1], x0 + hw[0], 370, hf, INK); tx(h[2], x0 + hw[0] + hw[1], 370, hf, INK);
    tx(L1(q.b[0]), M, 422, "400 19px " + B, INK, "center"); tx(q.b[1], M, 449, "400 19px " + B, INK, "center");
    /* c.sk: sadece dört beceri dersleri olan seviyelerde ve hepsi bitirilmişse (app.js kCert) */
    if (c.sk) { tx(q.s[0], M, 501, "600 21px " + B, BL, "center"); tx(q.s[1], M, 529, "600 19px " + B, INK, "center"); }
    x.restore();
    /* mühür */
    var sy = 633, i, p = []; for (i = 0; i < 96; i++) { var r = (i % 4 < 2 ? 72 : 67), t = i / 96 * 2 * Math.PI; p.push(M + r * Math.cos(t), sy + r * Math.sin(t)); } poly(BL, p);
    x.strokeStyle = YE; x.lineWidth = 1.5; x.beginPath(); x.arc(M, sy, 61, 0, 7); x.stroke(); x.fillStyle = YE; x.beginPath(); x.arc(M, sy, 38, 0, 7); x.fill();
    function arc(s, R, top) {
      x.font = "600 12.5px " + B; x.fillStyle = "#fff"; x.textAlign = "center"; var L = Array.from(s), ws = L.map(function (q) { return x.measureText(q).width + 1; }), tot = ws.reduce(function (q, z) { return q + z; }, 0), d = -tot / 2;
      L.forEach(function (q, j) { var g = (d + ws[j] / 2) / R; d += ws[j]; x.save(); x.translate(M, sy); x.rotate(top ? g : -g); x.fillText(q, 0, top ? -R : R); x.restore(); });
    }
    arc(q.a[0], 45, true); arc(q.a[1], 54, false); tx(c.level, M, sy + 15, "700 44px " + BC, NV, "center");
    /* alt */
    var g4 = "400 16px " + B, g6 = "600 16px " + B;
    runs([[q.no, g4, MU], [c.no, g6, INK]], 70, 636);
    runs([[q.d, g4, MU], [c.date, g6, INK]], 70, 662); tx(SITE, 70, 687, g6, BL);
    tx(q.t, 1272, 643, "600 44px Caveat,cursive", BL, "right"); tx(q.k, 1274, 676, g6, INK, "right");
    tx(c.sk ? q.e : q.w, M, 724, "400 12px " + B, MU, "center");
  }
  function say(t, href) {
    var m = document.getElementById("kcertmsg"); if (!m) return; m.textContent = t;
    if (href) { var a = document.createElement("a"); a.href = href; a.target = "_blank"; a.rel = "noopener"; a.textContent = _("LinkedIn'i aç"); m.append(" ", a); }
  }
  function level(c) { var n = NAMES[c.lang] || [c.lang, c.lang]; return (window.PROVA_UI === "tr" ? n[0] : window.PROVA_UI === "ar" ? _(n[0]) : n[1]) + " " + c.level; }
  function file(c) { return "Prova_" + (NAMES[c.lang] || [c.lang, c.lang])[1] + "_" + c.level + ".png"; }
  function download(c, blob) { var a = document.createElement("a"), u = URL.createObjectURL(blob); a.href = u; a.download = file(c); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000); }
  function post(c) { return _("Prova Akademi'de {l} seviyesini tamamladım.", { l: level(c) }) + "\n\nhttps://" + SITE + "/"; }
  /* LinkedIn "Lisanslar ve sertifikalar" formu dolu açılır; ORG, Prova'nın LinkedIn şirket sayfasıdır (logo ve ad oradan gelir). */
  function profileUrl(c) {
    var d = new Date(c.ts);
    return "https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=" + encodeURIComponent(_("Prova – {l} Eğitimi", { l: level(c) })) + "&organizationId=" + ORG + "&issueYear=" + d.getFullYear() + "&issueMonth=" + (d.getMonth() + 1)
      + "&certUrl=" + encodeURIComponent("https://" + SITE + "/sertifika.html?no=" + c.no) + "&certId=" + encodeURIComponent(c.no);
  }
  /* Doğrulama sayfası sadece bu düğmeye basılınca açılır (supabase: prova_cert_publish). Pencere hemen açılmazsa tarayıcı engeller; adresi sonra verilir. */
  async function addProfile(c, b) {
    var A = window.PROVA_ACC;
    if (!A || !A.user || !A.certPublish) { say(_("LinkedIn'e eklemek için önce Google ile giriş yap.")); return; }
    var w = window.open("", "_blank"), url = profileUrl(c); b.disabled = true; say(_("Doğrulama sayfan hazırlanıyor…"));
    try { await A.certPublish(c.no, c.words); }
    catch (e) { if (w) w.close(); b.disabled = false; say(_("Doğrulama sayfası açılamadı. İnternetini kontrol edip tekrar dene.")); return; }
    b.disabled = false;
    if (w) { w.opener = null; w.location.href = url; }
    say(_("LinkedIn'de açılan formda Kaydet'e bas, sertifika profiline eklensin."), url);
  }
  async function share(c, blob) {
    var f = new File([blob], file(c), { type: "image/png" }), text = post(c), url = "https://www.linkedin.com/feed/?shareActive=true&text=" + encodeURIComponent(text);
    if (matchMedia("(pointer:coarse)").matches && navigator.canShare && navigator.canShare({ files: [f] })) {
      try { await navigator.share({ files: [f], text: text }); return; } catch (e) { if (e && e.name === "AbortError") return; }
    }
    /* LinkedIn sekmesi öne geçince uyarı görülmüyordu: önce ne yapılacağı gösterilir, LinkedIn'i kişi açar. */
    var ok = false; try { await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]); ok = true; } catch (e) { download(c, blob); }
    var w = document.createElement("dialog"), src = URL.createObjectURL(blob); w.className = "prepw kshw"; w.setAttribute("aria-labelledby", "kshwh");
    w.innerHTML = '<h2 id="kshwh">' + (ok ? _("Sertifika görseli kopyalandı") : _("Sertifika görseli indirildi")) + '</h2><img alt="" width="1920" height="1080"><p>'
      + (ok ? _("LinkedIn'de gönderi kutusu açılınca içine tıkla ve <b>Ctrl+V</b> yap (Mac'te <b>⌘V</b>). Sertifikan gönderiye eklenir.") : _("LinkedIn'de gönderi kutusu açılınca fotoğraf simgesine bas ve indirilen sertifikayı seç."))
      + '</p><div class="prepb"><a class="btn" target="_blank" rel="noopener" autofocus>' + _("LinkedIn'i aç") + '</a><button class="btn gh" type="button">' + _("Vazgeç") + "</button></div>";
    w.querySelector("img").src = src; w.querySelector("a").href = url;
    w.addEventListener("close", function () { URL.revokeObjectURL(src); w.remove(); });
    w.addEventListener("click", function (e) { if (e.target === w || e.target.closest("a,button")) w.close(); });
    document.body.appendChild(w); w.showModal();
  }
  window.PROVA_CERT = {
    level: level,
    html: function (c, esc) {
      var h = '<section class="kcert" aria-labelledby="kcerth"><h3 id="kcerth">' + _("Sertifikan hazır") + "</h3>";
      if (!c.name) return h + '<p class="mut">' + _("Sertifikada görünecek adı profiline yaz.") + '</p><p class="kgo"><a class="btn" href="#profil">' + _("Profile git") + "</a></p></section>";
      return h + '<canvas id="kcertcv" width="1920" height="1080" role="img" aria-label="' + esc(_("{n} sertifikası: {l} seviyesi", { n: c.name, l: level(c) })) + '"></canvas>'
        + '<p class="kgo"><button class="btn" type="button" data-cert="share" disabled><b class="lin" aria-hidden="true">in</b>' + _("LinkedIn'de paylaş") + '</button><button class="btn gh" type="button" data-cert="add" disabled>' + _("LinkedIn profiline ekle") + '</button><button class="btn gh" type="button" data-cert="dl" disabled>' + _("Sertifikayı indir") + "</button></p>"
        + '<p class="kcm2" id="kcertmsg" role="status"></p><p class="ksm mut">' + _("Ad profilinden gelir.") + ' <a href="#profil">' + _("Adı düzelt") + "</a><br>" + _("LinkedIn profiline ekleyince adın, seviyen ve tarihin herkese açık bir doğrulama sayfasında görünür.") + "</p></section>";
    },
    mount: function (c) {
      var cv = document.getElementById("kcertcv"); if (!cv) return; cur = null;
      Promise.all([img(), fonts(c.name)]).then(function (r) { draw(cv, c, r[0]); return new Promise(function (ok, no) { cv.toBlob(function (b) { b ? ok(b) : no(new Error("png")); }, "image/png"); }); })
        .then(function (b) { if (!cv.isConnected) return; cur = { c: c, blob: b }; document.querySelectorAll("[data-cert]").forEach(function (x) { x.disabled = false; }); })
        .catch(function () { if (cv.isConnected) say(_("Sertifika çizilemedi. Sayfayı yenileyip tekrar dene.")); });
    }
  };
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-cert]"); if (!b || !cur) return;
    if (b.dataset.cert === "dl") { download(cur.c, cur.blob); say(_("Sertifika indirildi.")); } else if (b.dataset.cert === "add") addProfile(cur.c, b); else share(cur.c, cur.blob);
  });
})();
