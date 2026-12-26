/* Prova · kullanıcı adı ekranı ve arkadaşlar.
   Giriş yapan herkes önce kendi kullanıcı adını seçer (site hazır bir ad önerir), sonra bir kez çalışma planı sorulur (calisma.js).
   Arkadaş; listeden, ad aramasından ya da davet linkinden (?ark=…) eklenir, karşı taraf kabul edince olur.
   Arkadaş sadece kullanıcı adını, gün serisini, haftalık XP'yi ve çalışılan dil/seviye/yüzdeyi görür; adına basınca profil penceresi açılır. Sunucu tarafı: supabase/arkadas.sql. Dışarıya açılan nesne: window.PROVA_FR */
(function () {
  var A = window.PROVA_ACC, KEY = "prova.davet";
  if (!A || !A.enabled) return;
  if (window._add) window._add("en", {
    "Kullanıcı adını seç": "Choose your username", "Kullanıcı adın": "Your username",
    "Haftalık listede ve arkadaşlarında bu ad görünür. Gerçek adını yazmak zorunda değilsin.": "This name appears on the weekly list and to your friends. You don't have to use your real name.",
    "3-20 karakter: harf, rakam, boşluk, nokta, tire.": "3-20 characters: letters, numbers, spaces, dots, hyphens.",
    "Devam et": "Continue", "Başka ad öner": "Suggest another", "Şimdilik geç": "Skip for now",
    "Bu ad kullanılıyor, başka bir ad yaz.": "That name is taken. Try another one.", "Bu ad kullanılamaz, başka bir ad yaz.": "That name isn't allowed. Try another one.",
    "Ad 3-20 karakter olmalı; sadece harf, rakam, boşluk, nokta ve tire kullan.": "Use 3-20 characters: only letters, numbers, spaces, dots and hyphens.",
    "Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.": "Couldn't connect. Check your internet and try again.",
    "Birlikte çalış": "Study together", "Arkadaşların": "Your friends", "Arkadaşlar yükleniyor…": "Loading friends…", "Arkadaşların şu an açılamadı.": "Your friends couldn't be loaded.", "Tekrar dene": "Try again",
    "Henüz arkadaşın yok. Davet linkini gönder ya da kullanıcı adıyla ara.": "No friends yet. Send your invite link or search by username.",
    "Davet linki gönder": "Send invite link", "Link kopyalandı. İstediğin kişiye gönder.": "Link copied. Send it to anyone you like.", "Kopyalanamadı. Link: {u}": "Couldn't copy. The link is {u}",
    "Prova'da birlikte dil çalışalım. Bu linkten gir, arkadaş olalım:": "Let's study languages together on Prova. Open this link to become friends:",
    "Kullanıcı adıyla ara": "Search by username", "Ara": "Search", "En az 3 harf yaz.": "Type at least 3 letters.", "Bu adla başlayan kimse yok. Adını doğru yazdığından emin ol ya da davet linki gönder.": "No one's name starts with that. Check the spelling or send your invite link.",
    "Arkadaş ekle": "Add friend", "{n} adlı kişiyi arkadaş ekle": "Add {n} as a friend", "İstek gönderildi": "Request sent", "Arkadaşın": "Friend", "Kabul et": "Accept", "Reddet": "Decline", "İsteği geri al": "Cancel request",
    "Arkadaşlık istekleri": "Friend requests", "Bekleyen isteklerin ({n})": "Your pending requests ({n})", "Engellediklerin ({n})": "Blocked ({n})", "Engeli kaldır": "Unblock",
    "{n} gün seri": "{n}-day streak", "birlikte {n} gün": "{n} days together", "bugün çalıştı": "studied today", "bugün çalıştın": "you studied today", "bugün henüz çalışmadı": "hasn't studied today yet", "bugün henüz çalışmadın": "you haven't studied today yet",
    "Arkadaşlıktan çıkar": "Remove friend", "Engelle": "Block", "Emin misin?": "Are you sure?", "{n} için seçenekler": "Options for {n}",
    "Arkadaşın sadece kullanıcı adını, gün serini, bugün çalışıp çalışmadığını, haftalık XP'ni, çalıştığın dili, seviyeni ve ilerleme yüzdeni görür. Birlikte seri, ikinizin de çalıştığı günleri sayar.": "Friends see only your username, your streak, whether you studied today, your weekly XP, the language you study, your level and your progress. The shared streak counts days when you both studied.",
    "{n} seni arkadaş olmaya davet ediyor": "{n} invites you to be friends", "Arkadaş olursanız birbirinizin kullanıcı adını, gün serisini, o gün çalışıp çalışmadığını, haftalık XP'sini, çalıştığı dili, seviyesini ve ilerleme yüzdesini görürsünüz.": "As friends you'll see each other's username, streak, whether you studied that day, weekly XP, language, level and progress.",
    "Arkadaş ol": "Become friends", "Şimdi değil": "Not now",
    "Bu kişi eklenemiyor.": "This person can't be added.", "100 arkadaş sınırına ulaşıldı.": "The limit of 100 friends has been reached.", "Çok fazla bekleyen isteğin var. Önce birkaçını geri al.": "You have too many pending requests. Cancel a few first.", "İşlem yapılamadı, tekrar dene.": "That didn't work. Try again.",
    "{n} arkadaşlık isteğin var": "You have {n} friend requests", "1 arkadaşlık isteğin var": "You have 1 friend request", "Sen": "You", "{n} profilini aç": "Open {n}'s profile", "Henüz bir dile başlamadı.": "Hasn't started a language yet.", "Kapat": "Close"
  });
  var css = document.createElement("style");
  css.textContent = ".uad form{display:grid;gap:8px;margin-top:18px}.uad label{font-weight:600;font-size:15px}.uad input,.frs input{width:100%;box-sizing:border-box;min-height:54px;padding:0 18px;border:0;border-radius:16px;background:var(--fill);color:var(--ink);font:inherit;font-size:18px}"
    + ".uad input{font-size:22px;font-weight:600}.uad input:focus-visible,.frs input:focus-visible{outline:3px solid var(--char);outline-offset:2px}.uad .err,.frb .err{color:var(--no);font-weight:600;margin:0}.uad .err:empty,.frb .err:empty,.frb .frok:empty{display:none}"
    + ".uad .prepb{margin-top:14px}.uad h2,.frb b,.pbl li>span{overflow-wrap:anywhere}"
    + ".frb{display:grid;gap:14px}.frb .row{display:flex;gap:8px;flex-wrap:wrap}.frs{display:flex;gap:8px;flex-wrap:wrap;align-items:end;max-width:560px}.frs label{flex:1 1 220px;display:grid;gap:6px;font-weight:600;font-size:15px}.frs .btn{min-height:54px}"
    + ".frb .pbl li{flex-wrap:wrap}.frb .pbl small{display:block;color:var(--mut);font-size:14px;line-height:1.4}.frb .pbl li.me small{color:#141824}.frb .pbl li>span{min-width:min(150px,100%)}.frb .frm{flex-basis:100%;display:flex;gap:8px;flex-wrap:wrap}"
    + ".frn{border:0;background:none;padding:6px 0;margin:-6px 0;font:inherit;font-weight:700;color:var(--char);text-decoration:underline;text-underline-offset:3px;cursor:pointer;text-align:start;overflow-wrap:anywhere}.frp{padding:0;background:var(--band)}.frp .pband{margin:0;display:grid;justify-items:center;gap:14px;text-align:center}.frp .pav{cursor:default;box-shadow:none}.frp h2{margin:0;color:#fff;overflow-wrap:anywhere}.frp .pchips{justify-content:center}.frp .btn{background:var(--hl);color:#141824}"
    + ".pbl .btn{min-height:44px;padding:0 16px;font-size:15px}.pbl .btn.gh,.pbl .rnd{background:var(--win)}.pbl .rnd{width:44px;height:44px;flex:none}.pbl .btn.gh:hover,.pbl .rnd:hover{background:var(--fill2)}.pbl .btn.sure{background:var(--no);color:var(--win)}"
    + ".frin{background:var(--acct);border-radius:24px;padding:18px;display:grid;gap:12px}.frin h3{font-size:22px;margin:0}.frin .pbl li{background:var(--win)}.frin .btn.gh{background:var(--fill2)}.frin .pbl li>span{flex-basis:100%}.pboard:not(.frb) .pbl li{flex-wrap:wrap}.frb details>summary{cursor:pointer;font-weight:600;min-height:44px;display:flex;align-items:center}.frok{color:var(--ok);font-weight:600;margin:0}"
    + "nav.main a[data-fr]::before{content:attr(data-fr);order:2;min-width:20px;height:20px;padding:0 5px;box-sizing:border-box;border-radius:999px;background:var(--hl);color:#141824;font-size:13px;line-height:20px;text-align:center;margin-inline-start:6px}nav.main a[data-fr]::after{display:none}@media(max-width:430px){nav.main a[data-fr]::before{position:absolute;top:1px;inset-inline-end:0;margin:0;min-width:18px;height:18px;line-height:18px;font-size:12px}}";
  document.head.appendChild(css);

  var F = { uid: null, d: null, err: false, busy: false, at: 0, q: "", res: null, msg: "", ok: "", open: null, named: false }, dlg = null;
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var nick = function (x) { return window.PROVA_PROFILE.nick(x); };
  var nm = function (x) { return '<span class="notranslate" translate="no">' + esc(nick(x)) + '</span>'; };
  var num = function (n) { try { return Number(n || 0).toLocaleString(window.PROVA_LOCALE || "tr-TR"); } catch (e) { return String(n || 0); } };
  var on = function () { return A.status === "in" && !!A.user; };
  function why(e) {
    var m = String((e && e.message) || "");
    return /friend_none/.test(m) ? _("Bu kişi eklenemiyor.") : /friend_full/.test(m) ? _("100 arkadaş sınırına ulaşıldı.") : /friend_many/.test(m) ? _("Çok fazla bekleyen isteğin var. Önce birkaçını geri al.") : _("İşlem yapılamadı, tekrar dene.");
  }

  /* davet linki giriş yapılana kadar saklanır (Google'dan dönüşte adresteki kısım kaybolur) */
  try { var c0 = (location.search.match(/[?&]ark=([0-9a-f-]{36})(?:&|$)/i) || [])[1]; if (c0) localStorage.setItem(KEY, c0); } catch (e) {}
  function code(del) { try { if (del) localStorage.removeItem(KEY); return localStorage.getItem(KEY); } catch (e) { return null; } }

  function set(d) { F.d = d; F.at = Date.now(); F.err = false; badge(); draw(); if (window.PROVA_CAL) window.PROVA_CAL.draw(); }
  function reset() { var u = (A.user && A.user.id) || null; if (F.uid !== u) { F.uid = u; F.d = null; F.at = 0; F.q = ""; F.res = null; F.msg = F.ok = ""; F.open = null; F.err = false; F.named = false; badge(); } }
  function load(force) {
    reset(); if (!on() || F.busy || (!force && F.at && Date.now() - F.at < 60000)) return Promise.resolve();
    var u = F.uid; F.busy = true; F.at = Date.now();
    return A.friend("s").then(function (d) { if (F.uid === u) set(d); }, function () { if (F.uid === u) { F.err = true; draw(); } }).then(function () { F.busy = false; });
  }
  function badge() {
    var l = document.querySelector('nav.main a[href="#profil"]'), n = F.d ? F.d["in"].length : 0; if (!l) return;
    if (n) { l.dataset.fr = n; l.setAttribute("aria-label", l.textContent.trim() + ", " + count(n)); } else { delete l.dataset.fr; l.removeAttribute("aria-label"); }
  }
  function count(n) { return n === 1 ? _("1 arkadaşlık isteğin var") : _("{n} arkadaşlık isteğin var", { n: n }); }
  function rel(h) {
    var d = F.d; if (!d) return null; var has = function (k) { return d[k].some(function (x) { return x.h === h; }); };
    return has("list") ? "ok" : has("out") ? "out" : has("in") ? "in" : has("blocked") ? "no" : "";
  }
  /* Haftalık listede ve aramada kişinin yanındaki düğme */
  function btn(h, n) {
    var r = rel(h); if (!h || r == null || r === "no") return "";
    if (r === "ok") return '<span class="pill ok">' + _("Arkadaşın") + '</span>';
    if (r === "out") return '<span class="pill">' + _("İstek gönderildi") + '</span>';
    return '<button class="btn' + (r === "in" ? '' : ' gh') + '" type="button" data-fr="ask" data-h="' + h + '"' + (r === "in" ? '' : ' aria-label="' + esc(_("{n} adlı kişiyi arkadaş ekle", { n: nick(n) })) + '"') + '>' + (r === "in" ? _("Kabul et") : _("Arkadaş ekle")) + '</button>';
  }

  function inner() {
    var d = F.d, h = '<div><p class="eb">' + _("Birlikte çalış") + '</p><h2 id="frh" style="font-size:clamp(32px,3.6vw,44px)">' + _("Arkadaşların") + '</h2></div>';
    if (!d) return h + '<p class="mut" role="status">' + (F.err ? _("Arkadaşların şu an açılamadı.") + ' <button class="btn gh" type="button" data-fr="load">' + _("Tekrar dene") + '</button>' : _("Arkadaşlar yükleniyor…")) + '</p>';
    if (d["in"].length) h += '<div class="frin"><h3>' + _("Arkadaşlık istekleri") + '</h3><ul class="pbl">' + d["in"].map(function (x) { return '<li><span><b>' + nm(x.nick) + '</b></span><button class="btn" type="button" data-fr="ask" data-h="' + x.h + '">' + _("Kabul et") + '</button><button class="btn gh" type="button" data-fr="no" data-h="' + x.h + '">' + _("Reddet") + '</button></li>'; }).join("") + '</ul></div>';
    if (d.list.length) {
      var rows = d.list.concat([Object.assign({ me: true }, d.me)]).sort(function (a, b) { return b.xp - a.xp; });
      h += '<ul class="pbl">' + rows.map(function (x) {
        var s = [x.run ? _("{n} gün seri", { n: x.run }) : "", x.both ? _("birlikte {n} gün", { n: x.both }) : "", x.me ? (x.today ? _("bugün çalıştın") : _("bugün henüz çalışmadın")) : x.today ? _("bugün çalıştı") : _("bugün henüz çalışmadı")].filter(Boolean).join(" · ");
        return '<li' + (x.me ? ' class="me"' : '') + '><span>' + (x.me ? '<b>' + nm(x.nick) + '</b>' : '<button class="frn" type="button" data-fr="prof" data-h="' + x.h + '" aria-label="' + esc(_("{n} profilini aç", { n: nick(x.nick) })) + '">' + nm(x.nick) + '</button>') + (x.me ? ' <em>' + _("Sen") + '</em>' : '') + '<small>' + s + '</small></span><b>' + num(x.xp) + ' XP</b>'
          + (x.me ? '' : '<button class="rnd" type="button" data-fr="menu" data-h="' + x.h + '" aria-expanded="' + (F.open === x.h) + '" aria-label="' + esc(_("{n} için seçenekler", { n: nick(x.nick) })) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h.01M12 12h.01M19 12h.01" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg></button>'
            + (F.open === x.h ? '<div class="frm"><button class="btn gh" type="button" data-fr="del" data-sure data-h="' + x.h + '">' + _("Arkadaşlıktan çıkar") + '</button><button class="btn gh" type="button" data-fr="block" data-sure data-h="' + x.h + '">' + _("Engelle") + '</button></div>' : '')) + '</li>';
      }).join("") + '</ul>';
    } else h += '<p class="lead">' + _("Henüz arkadaşın yok. Davet linkini gönder ya da kullanıcı adıyla ara.") + '</p>';
    h += '<div class="row"><button class="btn" type="button" data-fr="share">' + _("Davet linki gönder") + '</button></div><p class="frok" role="status">' + F.ok + '</p>'
      + '<form class="frs" id="frform"><label>' + _("Kullanıcı adıyla ara") + '<input id="frq" name="q" class="notranslate" translate="no" maxlength="20" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search" value="' + esc(F.q) + '"></label><button class="btn gh" type="submit">' + _("Ara") + '</button></form><p class="err" role="alert">' + F.msg + '</p>';
    if (F.res) h += F.res.length ? '<ul class="pbl">' + F.res.map(function (x) { return '<li><span><b>' + nm(x.nick) + '</b></span>' + btn(x.h, x.nick) + '</li>'; }).join("") + '</ul>' : '<p class="mut" role="status">' + _("Bu adla başlayan kimse yok. Adını doğru yazdığından emin ol ya da davet linki gönder.") + '</p>';
    var more = function (k, t, act, b) { return d[k].length ? '<details data-k="' + k + '"><summary>' + t + '</summary><ul class="pbl">' + d[k].map(function (x) { return '<li><span><b>' + nm(x.nick) + '</b></span><button class="btn gh" type="button" data-fr="' + act + '" data-h="' + x.h + '">' + b + '</button></li>'; }).join("") + '</ul></details>' : ''; };
    return h + more("out", _("Bekleyen isteklerin ({n})", { n: d.out.length }), "del", _("İsteği geri al")) + more("blocked", _("Engellediklerin ({n})", { n: d.blocked.length }), "unblock", _("Engeli kaldır"))
      + '<p class="mut" style="font-size:14px">' + _("Arkadaşın sadece kullanıcı adını, gün serini, bugün çalışıp çalışmadığını, haftalık XP'ni, çalıştığın dili, seviyeni ve ilerleme yüzdeni görür. Birlikte seri, ikinizin de çalıştığı günleri sayar.") + '</p>';
  }
  function draw() {
    var el = document.getElementById("pfr"); if (el) {
      var q = document.getElementById("frq"), foc = q && document.activeElement === q, op = [].map.call(el.querySelectorAll("details[open]"), function (x) { return x.dataset.k; }); if (q) F.q = q.value;
      el.innerHTML = inner(); op.forEach(function (k) { var x = el.querySelector('details[data-k="' + k + '"]'); if (x) x.open = true; });
      if (foc && (q = document.getElementById("frq"))) { q.focus({ preventScroll: true }); q.setSelectionRange(q.value.length, q.value.length); }
    }
    if (window.PROVA_PROFILE.boardDraw) window.PROVA_PROFILE.boardDraw();
  }
  function box() { if (!on() || !A.friend) return ""; load(); return '<section class="pboard frb" id="pfr" aria-labelledby="frh">' + inner() + '</section>'; }

  /* Arkadaşın profili: ad, dil göstergesi, seri ve haftalık XP. Gerçek ad, resim ve sınav tarihi gösterilmez */
  function prof(h) {
    var x = F.d && F.d.list.find(function (y) { return y.h === h; }); if (!x || dlg) return;
    var n = nick(x.nick), g = x.prog ? window.PROVA_PROFILE.gauge(x.prog) : "";
    var s = [x.run ? _("{n} gün seri", { n: x.run }) : "", x.today ? _("bugün çalıştı") : _("bugün henüz çalışmadı"), num(x.xp) + " XP"].filter(Boolean);
    var d = show("frp", '<div class="pband"><span class="pav" aria-hidden="true">' + esc(n.trim().charAt(0).toUpperCase()) + '</span><h2 id="uadh">' + nm(x.nick) + '</h2>' + (g || '<p>' + _("Henüz bir dile başlamadı.") + '</p>')
      + '<p class="pchips">' + s.map(function (t) { return '<span class="pill">' + t + '</span>'; }).join("") + '</p><button class="btn" type="button">' + _("Kapat") + '</button></div>');
    d.addEventListener("close", function () { if (dlg === d) { shut(); var b = document.querySelector('#pfr [data-fr=prof][data-h="' + h + '"]'); if (b) b.focus({ preventScroll: true }); } });
    d.addEventListener("click", function (e) { if (e.target === d || e.target.closest(".btn")) d.close(); });
  }
  function share() {
    var u = location.origin + location.pathname + "?ark=" + F.d.inv, t = _("Prova'da birlikte dil çalışalım. Bu linkten gir, arkadaş olalım:");
    var copy = function () {
      var done = function (ok) { F.ok = ok ? _("Link kopyalandı. İstediğin kişiye gönder.") : _("Kopyalanamadı. Link: {u}", { u: esc(u) }); draw(); };
      try { navigator.clipboard.writeText(u).then(function () { done(true); }, function () { done(false); }); } catch (e) { done(false); }
    };
    if (navigator.share && matchMedia("(pointer: coarse)").matches) navigator.share({ text: t, url: u }).catch(function (e) { if (!e || e.name !== "AbortError") copy(); }); else copy();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button[data-fr]"); if (!b || b.disabled) return;
    var a = b.dataset.fr, h = b.dataset.h; if (!on()) return;
    if (a === "load") { F.err = false; draw(); load(true); return; }
    if (a === "prof") { prof(h); return; }
    if (a === "share") { share(); return; }
    if (a === "menu") { F.open = F.open === h ? null : h; draw(); var x = document.querySelector('#pfr [data-fr=menu][data-h="' + h + '"]'); if (x) x.focus({ preventScroll: true }); return; }
    if ("sure" in b.dataset && b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = _("Emin misin?"); b.classList.add("sure"); return; }
    b.disabled = true; F.msg = F.ok = "";
    A.friend("_act", { act: a, p_h: h }).then(function (d) { F.open = null; set(d); }, function (er) { F.msg = why(er); b.disabled = false; draw(); var p = document.querySelector("#pfr .err"); if (p) p.scrollIntoView({ block: "center" }); });
  });
  document.addEventListener("submit", function (e) {
    if (!e.target || e.target.id !== "frform") return; e.preventDefault();
    var v = e.target.elements.q.value.trim(); F.q = v; F.msg = F.ok = "";
    if (v.length < 3) { F.res = null; F.msg = _("En az 3 harf yaz."); draw(); return; }
    var s = e.target.querySelector("[type=submit]"); s.disabled = true;
    A.friend("_find", { q: v }).then(function (r) { F.res = r; draw(); }, function (er) { F.msg = why(er); draw(); });
  });

  /* ---------- giriş sonrası sıra: kullanıcı adı, çalışma planı, davet ---------- */
  function calm() { /* ders ya da sınavın ortasında pencere açılmaz */
    var v = document.querySelector(".view.on"), k = v && v.dataset.view;
    return k && k !== "mod" && k !== "hos" && k !== "gizlilik" && !(window.DERS && window.DERS.busy()) && !(k === "kel" && document.querySelector("#kelv .kq")) && !document.querySelector("dialog[open]");
  }
  function show(cls, html) { dlg = document.createElement("dialog"); dlg.className = "prepw " + cls; dlg.setAttribute("aria-labelledby", "uadh"); dlg.innerHTML = html; document.body.appendChild(dlg); dlg.showModal(); return dlg; }
  function shut() { var d = dlg; dlg = null; if (d) { try { d.close(); } catch (e) {} d.remove(); } }
  var running = false;
  function flow() {
    reset(); if (!on() || running || dlg || !calm()) return;
    running = true;
    (F.d ? Promise.resolve() : load(true)).then(function () {
      running = false; if (!F.d || dlg || !calm()) return;
      if (typeof F.d.me.nick !== "string" && !F.named) return askName();
      if (window.PROVA_CAL && window.PROVA_CAL.need()) return window.PROVA_CAL.setup(flow);
      if (code()) askInvite();
    });
  }
  function askName() {
    var d = show("uad", '<h2 id="uadh">' + _("Kullanıcı adını seç") + '</h2><p>' + _("Haftalık listede ve arkadaşlarında bu ad görünür. Gerçek adını yazmak zorunda değilsin.") + '</p>'
      + '<form novalidate><label for="uadi">' + _("Kullanıcı adın") + '</label><input id="uadi" class="notranslate" translate="no" maxlength="20" autocomplete="off" autocapitalize="words" spellcheck="false" aria-describedby="uadn uade" value="' + esc(nick(F.d.me.nick)) + '">'
      + '<p class="mut" id="uadn">' + _("3-20 karakter: harf, rakam, boşluk, nokta, tire.") + '</p><p class="err" id="uade" role="alert"></p>'
      + '<div class="prepb"><button class="btn" type="submit">' + _("Devam et") + '</button><button class="btn gh" type="button" data-u="new">' + _("Başka ad öner") + '</button></div></form>');
    var i = d.querySelector("input"), er = d.querySelector(".err"), bs = d.querySelectorAll("button"), u = F.uid;
    var wait = function (v) { bs.forEach(function (b) { b.disabled = v; }); };
    var stop = function () { if (F.uid === u && on()) return false; if (dlg === d) shut(); return true; };
    var fail = function (e) {
      if (stop()) return; wait(false); var m = String((e && e.message) || "");
      er.textContent = m === "nick_taken" ? _("Bu ad kullanılıyor, başka bir ad yaz.") : m === "nick_blocked" ? _("Bu ad kullanılamaz, başka bir ad yaz.") : m === "nick_form" ? _("Ad 3-20 karakter olmalı; sadece harf, rakam, boşluk, nokta ve tire kullan.") : _("Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.");
      if (/^nick_/.test(m)) { i.setAttribute("aria-invalid", "true"); i.focus(); }
      else if (!d.querySelector("[data-u=skip]")) { /* sunucuya ulaşılamıyorsa kişi siteden mahrum kalmasın; ad bir sonraki açılışta sorulur */
        var s = document.createElement("button"); s.type = "button"; s.className = "btn gh"; s.dataset.u = "skip"; s.textContent = _("Şimdilik geç"); s.onclick = function () { F.named = true; shut(); flow(); }; d.querySelector(".prepb").appendChild(s); }
    };
    d.addEventListener("cancel", function (e) { e.preventDefault(); });
    d.addEventListener("close", function () { if (dlg === d) d.showModal(); }); /* Chrome ikinci Esc'te yine de kapatır */
    d.querySelector("[data-u=new]").onclick = function () { wait(true); er.textContent = ""; A.board("_join").then(function (b) { if (stop()) return; wait(false); F.d.me.nick = b.nick; i.value = nick(b.nick); i.removeAttribute("aria-invalid"); }, fail); };
    d.querySelector("form").onsubmit = function (e) {
      e.preventDefault(); if (bs[0].disabled) return; wait(true); er.textContent = "";
      A.board("_nick", i.value).then(function (b) { if (stop()) return; F.d.me.nick = b.nick; window.PROVA_PROFILE.boardSet(b); shut(); draw(); flow(); }, fail);
    };
    i.focus(); i.select();
  }
  function askInvite() {
    var c = code(), u = F.uid; running = true;
    var clean = function () { code(true); if (/[?&]ark=/.test(location.search)) history.replaceState(null, "", location.pathname + location.hash); };
    A.friend("_invite", { code: c }).then(function (r) {
      running = false; if (F.uid !== u || !on()) return;
      if (r.rel === "ok" || r.rel === "me") { clean(); return; }
      if (dlg || !calm()) return;
      var d = show("uad", '<h2 id="uadh">' + _("{n} seni arkadaş olmaya davet ediyor", { n: nm(r.nick) }) + '</h2><p>' + _("Arkadaş olursanız birbirinizin kullanıcı adını, gün serisini, o gün çalışıp çalışmadığını, haftalık XP'sini, çalıştığı dili, seviyesini ve ilerleme yüzdesini görürsünüz.") + '</p><p class="err" role="alert"></p><div class="prepb"><button class="btn" type="button" data-u="yes">' + _("Arkadaş ol") + '</button><button class="btn gh" type="button" data-u="no">' + _("Şimdi değil") + '</button></div>');
      d.addEventListener("close", function () { if (dlg === d) { clean(); shut(); } });
      d.querySelector("[data-u=no]").onclick = function () { clean(); shut(); };
      d.querySelector("[data-u=yes]").onclick = function () {
        var b = this; b.disabled = true;
        A.friend("_invite", { code: c, yes: true }).then(function () { clean(); shut(); load(true); if (location.hash === "#profil") return; location.hash = "#profil"; }, function (e) { b.disabled = false; d.querySelector(".err").textContent = why(e); });
      };
    }, function (e) { running = false; if (/friend_none|invalid input/.test(String((e && e.message) || ""))) clean(); });
  }
  /* giriş ve ilk eşitleme bitince; sayfa değişince (ders ya da sınav bittiyse) yeniden bakılır */
  var tick = function () { setTimeout(flow, 60); };
  A.on(function () { reset(); if (on()) tick(); else if (dlg) shut(); });
  addEventListener("hashchange", tick);
  window.PROVA_FR = { box: box, btn: btn, count: count, reload: function () { load(true); }, incoming: function () { return F.d ? F.d["in"].length : 0; } };
})();
