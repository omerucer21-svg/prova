/* Prova · e-posta ile kodlu giriş. Kişi e-postasını yazar, gelen kodu girer; şifre yoktur.
   Yalnızca config.js içindeki providers listesinde "email" varsa görünür. Kodu Supabase gönderir (kurulum: supabase/KURULUM.md).
   Uygulama içi tarayıcılarda da çalışır. Dışarıya açılan nesne: window.PROVA_EPOSTA */
(function () {
  var A = window.PROVA_ACC, WAIT = 60;
  if (!A || !A.enabled || (A.providers || []).indexOf("email") < 0) return;

  if (window._add) window._add("en", {
    "E-posta ile devam et": "Continue with email", "Prova'ya giriş yap": "Sign in to Prova", "ya da": "or",
    "E-posta adresin": "Your email address", "Kod gönder": "Send code", "Kapat": "Close",
    "Adresine tek kullanımlık bir kod göndeririz. Şifre gerekmez, hesabın yoksa açılır.": "We'll send a one-time code to your address. No password needed, and if you don't have an account we'll create one.",
    "Kodu gir": "Enter the code", "{e} adresine bir kod gönderdik. Gelmediyse istenmeyen klasörüne de bak.": "We sent a code to {e}. If it hasn't arrived, check your spam folder too.",
    "E-postadaki kod": "Code from the email", "Giriş yap": "Sign in", "Adresi değiştir": "Change address",
    "Yeni kod gönder": "Send a new code", "Yeni kod için {n} sn": "New code in {n}s", "Yeni kod gönderildi.": "New code sent.",
    "Geçerli bir e-posta adresi yaz.": "Enter a valid email address.", "E-postadaki kodun tamamını yaz.": "Enter the full code from the email.",
    "Kod yanlış ya da süresi dolmuş. Kontrol et ya da yeni kod iste.": "The code is wrong or has expired. Check it or ask for a new one.",
    "Çok sık denendi. Biraz bekleyip tekrar dene.": "Too many attempts. Wait a little and try again.",
    "Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.": "Couldn't connect. Check your internet and try again.",
    "Kod gönderilemedi. Biraz sonra tekrar dene ya da Google ile gir.": "The code couldn't be sent. Try again later or use Google."
  });

  var css = document.createElement("style");
  css.textContent = ".epw form{display:grid;gap:8px;margin-top:18px}.epw label{font-weight:600;font-size:15px}"
    + ".epw input{width:100%;box-sizing:border-box;min-height:54px;padding:0 18px;border:0;border-radius:16px;background:var(--fill);color:var(--ink);font:inherit;font-size:18px}"
    + ".epw input:focus-visible{outline:3px solid var(--char);outline-offset:2px}.epw input.kod{font-size:28px;font-weight:700;letter-spacing:.22em;font-variant-numeric:tabular-nums}"
    + ".epw .err{color:var(--no);font-weight:600;min-height:1.5em;margin:2px 0 0}.epw .err.ok{color:var(--ink)}.epw .btn{width:100%;min-height:54px}"
    + ".epw .epor{display:flex;align-items:center;gap:14px;margin:18px 0 0;color:var(--mut)}.epor::before,.epor::after{content:'';flex:1;height:1px;background:var(--line)}"
    + ".epl{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}.epl .btn{flex:1 1 150px;width:auto;min-height:46px}.epw .prepg{margin-top:18px}"
    + ".btn.ldep{min-height:60px;font-size:18px;padding:0 26px}@media(max-width:700px){.btn.ldep{width:100%}}";
  document.head.appendChild(css);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function why(e, send) {
    var s = e && e.status, c = (e && e.code) || "", m = String((e && e.message) || "");
    if (s === 429 || /rate_limit/.test(c)) return _("Çok sık denendi. Biraz bekleyip tekrar dene.");
    if (/fetch|network|load failed|library/i.test(m) || s === 0) return _("Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.");
    if (send && /email_address_invalid|validation_failed/.test(c)) return _("Geçerli bir e-posta adresi yaz.");
    return send ? _("Kod gönderilemedi. Biraz sonra tekrar dene ya da Google ile gir.") : _("Kod yanlış ya da süresi dolmuş. Kontrol et ya da yeni kod iste.");
  }

  function open(next, withGoogle) {
    var old = document.getElementById("epdlg"); if (old) old.remove();
    var d = document.createElement("dialog"), mail = "", until = 0, tick = null; d.id = "epdlg"; d.className = "prepw epw"; d.setAttribute("aria-labelledby", "eph");
    function say(t, ok) { var x = d.querySelector(".err"); if (x) { x.textContent = t || ""; x.classList.toggle("ok", !!ok); } }
    function send() { return A.emailCode(mail).then(function () { until = Date.now() + WAIT * 1000; }); }

    function step1() {
      clearInterval(tick);
      d.innerHTML = '<h2 id="eph">' + _("Prova'ya giriş yap") + '</h2>'
        + (withGoogle ? '<button class="btn prepg" type="button" data-e="google">' + _("Google ile devam et") + '</button><p class="epor">' + _("ya da") + '</p>' : '')
        + '<form novalidate><label for="epm">' + _("E-posta adresin") + '</label><input id="epm" class="notranslate" translate="no" type="email" name="email" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" aria-describedby="epn epe" value="' + esc(mail) + '">'
        + '<p class="mut" id="epn">' + _("Adresine tek kullanımlık bir kod göndeririz. Şifre gerekmez, hesabın yoksa açılır.") + '</p><p class="err" id="epe" role="alert"></p>'
        + '<button class="btn" type="submit">' + _("Kod gönder") + '</button></form><div class="epl"><button class="btn gh" type="button" data-e="close">' + _("Kapat") + '</button></div>';
      var i = d.querySelector("#epm"), b = d.querySelector("[type=submit]");
      d.querySelector("form").onsubmit = function (ev) {
        ev.preventDefault(); if (b.disabled) return;
        var v = i.value.trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { say(_("Geçerli bir e-posta adresi yaz.")); i.focus(); return; }
        /* aynı adrese az önce kod gittiyse yenisi istenmez, kod ekranına dönülür */
        if (v === mail && Date.now() < until) { step2(); return; }
        mail = v; say(""); b.disabled = true;
        send().then(step2, function (e) { b.disabled = false; say(why(e, true)); });
      };
      i.focus();
    }

    function step2() {
      d.innerHTML = '<h2 id="eph">' + _("Kodu gir") + '</h2><p class="mut">' + _("{e} adresine bir kod gönderdik. Gelmediyse istenmeyen klasörüne de bak.", { e: '<b class="notranslate" translate="no">' + esc(mail) + '</b>' }) + '</p>'
        + '<form novalidate><label for="epk">' + _("E-postadaki kod") + '</label><input id="epk" class="kod notranslate" translate="no" type="text" dir="ltr" name="code" autocomplete="one-time-code" inputmode="numeric" maxlength="14" aria-describedby="epe">'
        + '<p class="err" id="epe" role="alert"></p><button class="btn" type="submit">' + _("Giriş yap") + '</button></form>'
        + '<div class="epl"><button class="btn gh" type="button" data-e="again"></button><button class="btn gh" type="button" data-e="back">' + _("Adresi değiştir") + '</button></div>';
      var i = d.querySelector("#epk"), b = d.querySelector("[type=submit]"), r = d.querySelector("[data-e=again]");
      function count() { var n = Math.ceil((until - Date.now()) / 1000); r.disabled = n > 0; r.textContent = n > 0 ? _("Yeni kod için {n} sn", { n: n }) : _("Yeni kod gönder"); }
      clearInterval(tick); tick = setInterval(count, 1000); count();
      r.onclick = function () {
        r.disabled = true; say("");
        send().then(function () { i.value = ""; say(_("Yeni kod gönderildi."), true); count(); i.focus(); }, function (e) { say(why(e, true)); count(); });
      };
      d.querySelector("form").onsubmit = function (ev) {
        ev.preventDefault(); if (b.disabled) return;
        var k = i.value.replace(/\D/g, "");
        if (k.length < 6) { say(_("E-postadaki kodun tamamını yaz.")); i.focus(); return; }
        b.disabled = true; say("");
        A.emailVerify(mail, k, next).then(function () { d.close(); }, function (e) { b.disabled = false; say(why(e, false)); i.focus(); i.select(); });
      };
      i.focus();
    }

    d.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest("[data-e]"); if (!b) return;
      if (b.dataset.e === "close") d.close();
      else if (b.dataset.e === "back") step1();
      else if (b.dataset.e === "google") { d.close(); A.signIn("google", next); }
    });
    d.addEventListener("close", function () { clearInterval(tick); d.remove(); });
    document.body.appendChild(d); if (d.showModal) d.showModal(); else d.setAttribute("open", "");
    step1();
  }

  /* Giriş sayfasındaki her "Google ile devam et" düğmesinin yanına e-posta düğmesi */
  var g = document.querySelector(".ldacts .ldgo");
  if (g) {
    var b = document.createElement("button"); b.type = "button"; b.className = "btn gh ldep"; b.dataset.lact = "email"; b.textContent = _("E-posta ile devam et");
    g.insertAdjacentElement("afterend", b);
  }
  window.PROVA_EPOSTA = { open: open };
})();
