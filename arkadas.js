/* Prova · girişten sonraki kayıt adımları ve arkadaşlar.
   Giriş yapan kişi sırayla profil resmini, kullanıcı adını (adına göre öneri gelir ya da kendi yazar) ve öğreneceği dili seçer; tamamlanan adım bir daha sorulmaz. Sonra bir kez çalışma planı sorulur (calisma.js).
   Arkadaş; listeden, ad aramasından ya da davet linkinden (?ark=…) eklenir, karşı taraf kabul edince olur.
   Listede, aramada ya da arkadaşlarda bir ada basınca o kişinin profil bandı ve başarıları açılır (prova_friend_profile); bugün çalışıp çalışmadığını sadece arkadaş görür. Sunucu tarafı: supabase/arkadas.sql. Dışarıya açılan nesne: window.PROVA_FR */
(function () {
  var A = window.PROVA_ACC, KEY = "prova.davet";
  if (!A || !A.enabled) return;
  if (window._add) window._add("en", {
    "Kullanıcı adını seç": "Choose your username", "Kullanıcı adın": "Your username",
    "3-20 karakter: harf, rakam, boşluk, nokta, tire.": "3-20 characters: letters, numbers, spaces, dots, hyphens.",
    "Adım {n} / {a}": "Step {n} of {a}", "Profil resmini seç": "Choose your profile picture", "Bir karakter seç ya da kendi fotoğrafını yükle. Sonra profilinden değiştirebilirsin.": "Pick a character or upload your own photo. You can change it later in your profile.", "Google fotoğrafını sadece sen görürsün; diğer üyeler baş harfini görür.": "Only you see your Google photo; other members see your initial.", "Bir resim seç ya da fotoğraf yükle.": "Choose a picture or upload a photo.",
    "Hangi dili öğrenmek istiyorsun?": "Which language do you want to learn?", "Dersler ve denemeler bu dile göre açılır. İstediğin zaman profilinden değiştirebilirsin.": "Lessons and mock exams open for this language. You can change it any time in your profile.",
    "Sana bir ad önerdik, istersen kendin yaz. Haftalık listede ve arkadaşlarında bu ad görünür; gerçek adını kullanmak zorunda değilsin.": "We suggested a name; write your own if you like. It appears on the weekly list and to your friends, and it doesn't have to be your real name.",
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
    "Arkadaşın diğer üyelerden farklı olarak bugün çalışıp çalışmadığını da görür. Birlikte seri, ikinizin de çalıştığı günleri sayar.": "Unlike other members, friends also see whether you studied today. The shared streak counts days when you both studied.",
    "{n} seni arkadaş olmaya davet ediyor": "{n} invites you to be friends", "Arkadaş olursanız birbirinizin kullanıcı adını, gün serisini, o gün çalışıp çalışmadığını, haftalık XP'sini, çalıştığı dili, seviyesini ve ilerleme yüzdesini görürsünüz.": "As friends you'll see each other's username, streak, whether you studied that day, weekly XP, language, level and progress.",
    "Arkadaş ol": "Become friends", "Şimdi değil": "Not now",
    "Bu kişi eklenemiyor.": "This person can't be added.", "100 arkadaş sınırına ulaşıldı.": "The limit of 100 friends has been reached.", "Çok fazla bekleyen isteğin var. Önce birkaçını geri al.": "You have too many pending requests. Cancel a few first.", "İşlem yapılamadı, tekrar dene.": "That didn't work. Try again.",
    "{n} arkadaşlık isteğin var": "You have {n} friend requests", "1 arkadaşlık isteğin var": "You have 1 friend request", "Sen": "You", "{n} profilini aç": "Open {n}'s profile", "Henüz bir dile başlamadı.": "Hasn't started a language yet.", "Kapat": "Close",
    "Profil yükleniyor…": "Loading profile…", "Profil şu an açılamadı.": "The profile couldn't be loaded.", "Başarıları": "Achievements", "Bu hafta {n}. sırada": "No. {n} this week", "Bu hafta henüz XP kazanmadı": "No XP yet this week", "Gün serisi": "Day streak", "Haftalık XP": "Weekly XP", "Toplam XP": "Total XP", "Biten ders": "Lessons done", "Geçilen test": "Tests passed", "{l} {v} sertifikası": "{l} {v} certificate", "İlk başarısı yolda.": "First achievement on the way."
  });
  var css = document.createElement("style");
  css.textContent = ".uad form{display:grid;gap:8px;margin-top:18px}.uad label{font-weight:600;font-size:15px}.uad input,.frs input{width:100%;box-sizing:border-box;min-height:54px;padding:0 18px;border:0;border-radius:16px;background:var(--fill);color:var(--ink);font:inherit;font-size:18px}"
    + ".uad input{font-size:22px;font-weight:600}.uad input:focus-visible,.frs input:focus-visible{outline:3px solid var(--char);outline-offset:2px}.uad .err,.frb .err{color:var(--no);font-weight:600;margin:0}.uad .err:empty,.frb .err:empty,.frb .frok:empty{display:none}"
    + ".uad .prepb{margin-top:14px}.uad .stp{margin:0 0 8px;font-size:15px;font-weight:600;color:var(--mut)}.uad .pavf{border:0;margin:0;padding:0;min-width:0}.uad .pavf legend{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.uad .avgrid{grid-template-columns:repeat(4,minmax(0,1fr))}.uad h2,.frb b,.pbl li>span{overflow-wrap:anywhere}"
    + ".frb{display:grid;gap:14px}.frb .row{display:flex;gap:8px;flex-wrap:wrap}.frs{display:flex;gap:8px;flex-wrap:wrap;align-items:end;max-width:560px}.frs label{flex:1 1 220px;display:grid;gap:6px;font-weight:600;font-size:15px}.frs .btn{min-height:54px}"
    + ".frb .pbl li{flex-wrap:wrap}.frb .pbl small{display:block;color:var(--mut);font-size:14px;line-height:1.4}.frb .pbl li.me small{color:#141824}.frb .pbl li>span{min-width:min(150px,100%)}.frb .frm{flex-basis:100%;display:flex;gap:8px;flex-wrap:wrap}"
    + ".frn{border:0;background:none;padding:6px 0;margin:-6px 0;font:inherit;font-weight:700;color:var(--char);text-decoration:underline;text-underline-offset:3px;cursor:pointer;text-align:start;overflow-wrap:anywhere}.frp{padding:0;background:var(--band);color:#fff;width:min(560px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;overscroll-behavior:contain}.frp .pband{position:relative;margin:0;display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;gap:18px;text-align:center;padding:36px clamp(18px,5vw,36px) 30px}.frp .pav{cursor:default;box-shadow:0 0 0 5px rgba(255,255,255,.16)}.frp h2{margin:0;color:#fff;font-size:clamp(34px,8vw,46px);line-height:1;overflow-wrap:anywhere}.frp .frh{display:grid;justify-items:center;gap:8px}.frp .frh p{color:rgba(255,255,255,.86);font-size:17px}.frp .frx{position:absolute;top:14px;inset-inline-end:14px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.16);color:#fff;display:grid;place-items:center;cursor:pointer}.frp .frx:hover{background:rgba(255,255,255,.28)}.frp .frx svg{width:20px;height:20px}.frst{width:100%;margin:0;display:flex;flex-wrap:wrap;gap:8px}.frst div{flex:1 1 128px;display:flex;flex-direction:column-reverse;justify-content:flex-end;gap:4px;padding:14px 10px;border-radius:18px;background:rgba(255,255,255,.12)}.frst dd{margin:0;font:700 34px/1 var(--fh);font-variant-numeric:tabular-nums}.frst dt{font-size:14.5px;color:rgba(255,255,255,.86)}.frp .fra{width:100%;display:grid;gap:10px}.frp .fra h3{margin:0;font-size:24px;color:#fff}.frct{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.frct li{display:inline-flex;align-items:center;gap:8px;padding:9px 16px 9px 12px;border-radius:999px;background:var(--hl);color:#141824;font-weight:700}.frct svg{width:20px;height:20px}.frp .fract{display:flex;justify-content:center}.frp .fract:empty,.frp .frer:empty{display:none}.frp .btn{background:var(--hl);color:#141824}.frp .fract .pill{background:rgba(255,255,255,.16);color:#fff}.frp .frer{font-weight:600}"
    + ".pbs{max-height:min(560px,68vh);overflow-y:auto;overscroll-behavior-y:auto;border-radius:18px;scrollbar-width:thin;scrollbar-color:var(--edge) transparent}.pbs:focus-visible{outline-offset:3px}.pbs .pbl li{padding:0;gap:0}.pbo{flex:1;min-width:0;width:100%;display:flex;align-items:center;gap:12px;min-height:60px;padding:8px 14px;border:0;border-radius:16px;background:none;color:inherit;font:inherit;text-align:start}button.pbo{cursor:pointer}button.pbo:hover{background:var(--fill2)}button.pbo:focus-visible{outline-offset:-3px;box-shadow:none;outline-color:var(--char)}.pbo>span:not(.pbav){flex:1;min-width:0;overflow-wrap:anywhere;font-weight:600}.pbo>b:not(.pbr){white-space:nowrap}"
    + ".pbs .pbr{flex:none;min-width:32px;height:32px;display:grid;place-items:center;text-align:center}.pbs .pbr.m1,.pbs .pbr.m2,.pbs .pbr.m3{border-radius:50%;background:var(--band);color:#fff}.pbs .pbr.m1{background:var(--hl);color:#141824}.pbs li.me .pbr.m1,.pbs li.me .pbr.m2,.pbs li.me .pbr.m3{background:#141824;color:#ffe14d}.pbav{flex:none;width:42px;height:42px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:var(--band);color:#fff;font:700 20px var(--fh)}.pbav img{width:100%;height:100%;object-fit:cover;display:block}.pbgo{flex:none;width:18px;height:18px;color:var(--mut)}[dir=rtl] .pbgo{transform:scaleX(-1)}.pbs li.me{position:sticky;top:0;bottom:0;z-index:1}.pbs li.me .pbo{padding-inline-end:44px}@media(max-width:430px){.pbo{gap:9px;padding:8px 10px}.pbs li.me .pbo{padding-inline-end:37px}}"
    + ".pbl .btn{min-height:44px;padding:0 16px;font-size:15px}.pbl .btn.gh,.pbl .rnd{background:var(--win)}.pbl .rnd{width:44px;height:44px;flex:none}.pbl .btn.gh:hover,.pbl .rnd:hover{background:var(--fill2)}.pbl .btn.sure{background:var(--no);color:var(--win)}"
    + ".frin{background:var(--acct);border-radius:24px;padding:18px;display:grid;gap:12px}.frin h3{font-size:22px;margin:0}.frin .pbl li{background:var(--win)}.frin .btn.gh{background:var(--fill2)}.frin .pbl li>span{flex-basis:100%}.frb details>summary{cursor:pointer;font-weight:600;min-height:44px;display:flex;align-items:center}.frok{color:var(--ok);font-weight:600;margin:0}"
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

  function set(d) { F.d = d; F.at = Date.now(); F.err = false; badge(); draw(); act(); if (window.PROVA_CAL) window.PROVA_CAL.draw(); }
  function reset() { var u = (A.user && A.user.id) || null; if (F.uid !== u) { F.uid = u; F.d = null; F.at = 0; F.q = ""; F.res = null; F.msg = F.ok = ""; F.open = null; F.err = false; F.named = false; F.all = 0; badge(); } }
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
  /* Aramada ve profil penceresinde kişinin yanındaki düğme */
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
    if (F.res) h += F.res.length ? '<ul class="pbl">' + F.res.map(function (x) { return '<li><span><button class="frn" type="button" data-fr="prof" data-h="' + x.h + '" aria-label="' + esc(_("{n} profilini aç", { n: nick(x.nick) })) + '">' + nm(x.nick) + '</button></span>' + btn(x.h, x.nick) + '</li>'; }).join("") + '</ul>' : '<p class="mut" role="status">' + _("Bu adla başlayan kimse yok. Adını doğru yazdığından emin ol ya da davet linki gönder.") + '</p>';
    var more = function (k, t, act, b) { return d[k].length ? '<details data-k="' + k + '"><summary>' + t + '</summary><ul class="pbl">' + d[k].map(function (x) { return '<li><span><b>' + nm(x.nick) + '</b></span><button class="btn gh" type="button" data-fr="' + act + '" data-h="' + x.h + '">' + b + '</button></li>'; }).join("") + '</ul></details>' : ''; };
    return h + more("out", _("Bekleyen isteklerin ({n})", { n: d.out.length }), "del", _("İsteği geri al")) + more("blocked", _("Engellediklerin ({n})", { n: d.blocked.length }), "unblock", _("Engeli kaldır"))
      + '<p class="mut" style="font-size:14px">' + _("Arkadaşın diğer üyelerden farklı olarak bugün çalışıp çalışmadığını da görür. Birlikte seri, ikinizin de çalıştığı günleri sayar.") + '</p>';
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

  /* Üyenin profili: karakter, ad, dil göstergesi ve başarılar; sıfır olan kutu çizilmez. Gerçek ad, Google fotoğrafı ve sınav tarihi sunucudan hiç gelmez */
  var IX = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var ICE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M8.5 14 7 22l5-2.8L17 22l-1.5-8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>';
  function act() { var el = dlg && dlg.querySelector(".fract"); if (!el) return; var foc = el.contains(document.activeElement); el.innerHTML = btn(dlg.dataset.h, dlg.nick); if (foc && !el.querySelector("button")) dlg.querySelector(".frx").focus(); }
  function profBody(x) {
    var L = window.PROVA.LANGS, f = F.d && F.d.list.find(function (y) { return y.h === x.h; });
    var st = [[x.total, _("Toplam XP")], [x.xp, _("Haftalık XP")], [x.run, _("Gün serisi")], [x.les, _("Biten ders")], [x.top, _("Geçilen test")]].filter(function (y) { return y[0] > 0; }), ct = x.cert.filter(function (c) { return L[c.l]; });
    var sub = [x.rank ? _("Bu hafta {n}. sırada", { n: num(x.rank) }) : _("Bu hafta henüz XP kazanmadı"), f ? (f.today ? _("bugün çalıştı") : _("bugün henüz çalışmadı")) : ""].filter(Boolean).join(" · ");
    return window.PROVA_PROFILE.face(nick(x.nick), x.av, x.h, x.ph).replace('class="pbav"', 'class="pav"') + '<div class="frh"><h2 id="uadh">' + nm(x.nick) + '</h2><p>' + sub + '</p></div><div class="fract"></div><p class="frer" role="alert"></p>' + (x.prog ? window.PROVA_PROFILE.gauge(x.prog) : L[x.lang] ? '<p class="pchips"><span class="pill">' + esc(L[x.lang].name) + '</span></p>' : '')
      + '<div class="fra"><h3>' + _("Başarıları") + '</h3>' + (ct.length ? '<ul class="frct">' + ct.map(function (c) { return '<li>' + ICE + _("{l} {v} sertifikası", { l: esc(L[c.l].name), v: esc(c.v) }) + '</li>'; }).join("") + '</ul>' : '')
      + (st.length ? '<dl class="frst">' + st.map(function (y) { return '<div><dt>' + y[1] + '</dt><dd>' + num(y[0]) + '</dd></div>'; }).join("") + '</dl>' : ct.length ? '' : '<p>' + _("İlk başarısı yolda.") + '</p>') + '</div>' + (window.PROVA_PH ? window.PROVA_PH.report(x.h, x.ph) : '');
  }
  function prof(h, from) {
    if (dlg) return;
    var sid = from && from.id, d = show("frp", '<div class="pband"><button class="frx" type="button" aria-label="' + esc(_("Kapat")) + '">' + IX + '</button><div class="frbd" style="display:contents"><p id="uadh" role="status">' + _("Profil yükleniyor…") + '</p></div></div>'), bd = d.querySelector(".frbd");
    d.dataset.h = h;
    d.addEventListener("close", function () { if (dlg === d) { shut(); var b = document.querySelector((sid ? '#' + sid + ' ' : '') + '[data-fr=prof][data-h="' + h + '"]'); if (b) b.focus({ preventScroll: true }); } });
    d.addEventListener("click", function (e) { if (e.target === d || e.target.closest(".frx")) d.close(); });
    A.friend("_profile", { p_h: h }).then(function (x) { if (dlg !== d) return; d.nick = x.nick; bd.innerHTML = profBody(x); act(); if (window.PROVA_PH) window.PROVA_PH.scan(d); }, function (e) {
      if (dlg === d) bd.innerHTML = '<p id="uadh" role="alert">' + _("Profil şu an açılamadı.") + '</p>'; });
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
    if (a === "prof") { prof(h, b.closest("section")); return; }
    if (a === "share") { share(); return; }
    if (a === "menu") { F.open = F.open === h ? null : h; draw(); var x = document.querySelector('#pfr [data-fr=menu][data-h="' + h + '"]'); if (x) x.focus({ preventScroll: true }); return; }
    if ("sure" in b.dataset && b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = _("Emin misin?"); b.classList.add("sure"); return; }
    b.disabled = true; F.msg = F.ok = "";
    A.friend("_act", { act: a, p_h: h }).then(function (d) { F.open = null; set(d); }, function (er) { var pe = dlg && dlg.querySelector(".frer"); b.disabled = false; if (pe) { pe.textContent = why(er); return; } F.msg = why(er); draw(); var p = document.querySelector("#pfr .err"); if (p) p.scrollIntoView({ block: "center" }); });
  });
  document.addEventListener("submit", function (e) {
    if (!e.target || e.target.id !== "frform") return; e.preventDefault();
    var v = e.target.elements.q.value.trim(); F.q = v; F.msg = F.ok = "";
    if (v.length < 3) { F.res = null; F.msg = _("En az 3 harf yaz."); draw(); return; }
    var s = e.target.querySelector("[type=submit]"); s.disabled = true;
    A.friend("_find", { q: v }).then(function (r) { F.res = r; draw(); }, function (er) { F.msg = why(er); draw(); });
  });

  /* ---------- giriş sonrası sıra: profil resmi, kullanıcı adı, dil, çalışma planı, davet ---------- */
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
      var q = todo(); if (!F.all) F.all = q.length;
      if (q.length) return ({ pic: askPic, name: askName, lang: askLang })[q[0]](F.all > 1 ? '<p class="stp">' + _("Adım {n} / {a}", { n: F.all - q.length + 1, a: F.all }) + '</p>' : '');
      if (window.PROVA_CAL && window.PROVA_CAL.need()) return window.PROVA_CAL.setup(flow);
      if (code()) askInvite();
    });
  }
  /* Eksik kayıt adımları; adını önceden seçmiş üyeye resim yeniden sorulmaz */
  function todo() {
    var p = window.PROVA.getState().profile || {}, n = typeof F.d.me.nick !== "string" && !F.named, q = [];
    if (n && !p.avatar && !p.avAsk) q.push("pic"); if (n) q.push("name"); if (!window.PROVA.studyLang()) q.push("lang"); return q;
  }
  function hold(d) { d.addEventListener("cancel", function (e) { e.preventDefault(); }); d.addEventListener("close", function () { if (dlg === d) d.showModal(); }); } /* Chrome ikinci Esc'te yine de kapatır */
  function askPic(stp) {
    var d = show("uad", stp + '<h2 id="uadh">' + _("Profil resmini seç") + '</h2><p>' + _("Bir karakter seç ya da kendi fotoğrafını yükle. Sonra profilinden değiştirebilirsin.") + '</p><form novalidate>' + window.PROVA_PROFILE.avAsk()
      + (window.PROVA_PROFILE.hasGoogle() ? '<p class="mut" style="font-size:15px">' + _("Google fotoğrafını sadece sen görürsün; diğer üyeler baş harfini görür.") + '</p>' : '') + '<p class="err" role="alert"></p><div class="prepb"><button class="btn" type="submit">' + _("Devam et") + '</button></div></form>');
    var er = d.querySelector(".err"), sb = d.querySelector("[type=submit]"); hold(d);
    d.addEventListener("click", function (e) { if (e.target.closest(".avopt, [data-ph-act=pick]")) er.textContent = ""; });
    d.querySelector("form").onsubmit = function (e) {
      e.preventDefault(); var v = d.querySelector("input[name=avatar]").value, S = window.PROVA; if (sb.disabled) return;
      if (v === "?") { er.textContent = _("Bir resim seç ya da fotoğraf yükle."); return; }
      sb.disabled = true;
      (window.PROVA_PH ? window.PROVA_PH.commit(v, (S.getState().profile || {}).avatar) : Promise.resolve()).then(function () {
        if (dlg !== d) return; var st = S.getState(); st.profile = Object.assign({}, st.profile || {}, { avatar: v || null, avAsk: 1, updatedAt: Date.now() }); S.save(); S.rerender(); shut(); flow();
      }, function () { sb.disabled = false; er.textContent = _("İşlem yapılamadı, tekrar dene."); });
    };
    d.querySelector(".avopt").focus();
  }
  function askLang(stp) {
    var d = show("uad", stp + '<h2 id="uadh">' + _("Hangi dili öğrenmek istiyorsun?") + '</h2><p>' + _("Dersler ve denemeler bu dile göre açılır. İstediğin zaman profilinden değiştirebilirsin.") + '</p>' + window.PROVA.langList()); hold(d);
    d.addEventListener("click", function (e) { var b = e.target.closest(".lmi"); if (b && !b.disabled && window.PROVA.pickStudy(b.dataset.lang)) { shut(); flow(); } });
    d.querySelector(".lmi:not(:disabled)").focus();
  }
  /* Adına göre öneri: ilk ad + sayı ya da hayvan. Soyadı kullanılmaz; adı bilinmeyen kişiye (e-postayla giren) site rastgele ad verir */
  function byName() {
    var m = (A.user && A.user.user_metadata) || {}, p = window.PROVA.getState().profile || {}, f = "";
    try { f = String(p.name || m.full_name || m.name || "").normalize("NFC").trim().split(/\s+/)[0]; if (/\p{M}/u.test(f)) return ""; /* sunucu birleşik işaretli harfleri (Hintçe vb.) kabul etmez */
      f = f.replace(/[^\p{L}\p{N}]/gu, "").slice(0, 12); } catch (e) {}
    if (f.length < 2) return ""; var r = function (n) { return Math.floor(Math.random() * n); }, a = f + " " + nick([0, r(20), 10]).split(" ")[1];
    return r(2) && a.length <= 20 ? a : f + (10 + r(90));
  }
  function askName(stp) {
    var d = show("uad", stp + '<h2 id="uadh">' + _("Kullanıcı adını seç") + '</h2><p>' + _("Sana bir ad önerdik, istersen kendin yaz. Haftalık listede ve arkadaşlarında bu ad görünür; gerçek adını kullanmak zorunda değilsin.") + '</p>'
      + '<form novalidate><label for="uadi">' + _("Kullanıcı adın") + '</label><input id="uadi" class="notranslate" translate="no" maxlength="20" autocomplete="off" autocapitalize="words" spellcheck="false" aria-describedby="uadn uade" value="' + esc(byName() || nick(F.d.me.nick)) + '">'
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
    hold(d);
    d.querySelector("[data-u=new]").onclick = function () { er.textContent = ""; var s = byName(), k = 0; while (s && s === i.value && k++ < 9) s = byName(); if (s) { i.value = s; i.removeAttribute("aria-invalid"); return; } wait(true); A.board("_join").then(function (b) { if (stop()) return; wait(false); F.d.me.nick = b.nick; i.value = nick(b.nick); i.removeAttribute("aria-invalid"); }, fail); };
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
