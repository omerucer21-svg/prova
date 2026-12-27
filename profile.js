/* Prova · profil ve gizlilik sayfaları.
   Profil, cihazdaki geçmişten hesaplanır; giriş yapılmışsa aynı veri hesaba da kaydedilir (account.js).
   Dışarıya açılan nesne: window.PROVA_PROFILE */
(function () {
  var DAY = 86400000, trendMod = null, flash = "", editing = false, focusOn = null;
  var P = function () { return window.PROVA; }, A = function () { return window.PROVA_ACC || { enabled: false, status: "off" }; };
  if (window._add) window._add("en", {"Öğrendiğin dil": "You're learning", "Öğrendiğin dil: {l}. Değiştir": "You're learning {l}. Change", "İlk dersini bitirince kelime ilerlemen ve XP'n burada görünür.": "Finish your first lesson and your word progress and XP will show up here.", "%{p}": "{p}%", "{l} ilerlemesi: bütün kursun yüzde {p} kadarı tamam, şu an {v} seviyesi": "{l} progress: {p} percent of the whole course done, currently level {v}", "{v} seviyesi": "Level {v}", "İlerleme": "Progress", "{n} / {a} kelime": "{n} / {a} words", "{n} / {a} ders": "{n} / {a} lessons", "{n} / {a} konu": "{n} / {a} topics"});
  function esc(s) { return P().esc(s); }
  function dayKey(ts) { var d = new Date(ts); return d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate(); }
  /* Seri: deneme çözülen ya da kelime çalışılan günler */
  function streak(hist) {
    var days = new Set(hist.map(function (h) { return dayKey(h.ts); })), n = 0, t = Date.now();
    (P().kelDays ? P().kelDays() : []).forEach(function (k) { var a = k.split("-"); if (a.length === 3) days.add(dayKey(new Date(+a[0], +a[1] - 1, +a[2], 12).getTime())); });
    if (!days.has(dayKey(t))) t -= DAY;
    while (days.has(dayKey(t))) { n++; t -= DAY; }
    return n;
  }
  function weekStart() { var d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime() - ((d.getDay() + 6) % 7) * DAY; }
  function daysLeft(iso) {
    if (!iso) return null; var t = new Date(iso + "T00:00:00").getTime(); if (isNaN(t)) return null;
    var d = new Date(); d.setHours(0, 0, 0, 0); return Math.round((t - d.getTime()) / DAY);
  }
  function fmtDate(ts, opt) { try { return new Date(ts).toLocaleDateString(window.PROVA_LOCALE || "tr-TR", opt || { day: "numeric", month: "short" }); } catch (e) { return ""; } }
  function initials(name) { var w = String(name || "").trim().split(/\s+/).filter(Boolean); return w.length ? (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase() : "?"; }
  var AVATARS = ["a1", "a2", "a3", "a4", "a5"];
  function googlePhoto(acc) { var m = acc.user && acc.user.user_metadata; return (m && (m.avatar_url || m.picture)) || ""; }
  function avatarSrc(p, acc) {
    if (p.avatar === "google") return googlePhoto(acc) || null;
    if (p.avatar === "photo") return (window.PROVA_PH && window.PROVA_PH.mine()) || null;
    return AVATARS.indexOf(p.avatar) >= 0 ? "img/av/" + p.avatar + ".jpg" : null;
  }
  function avatarImg(src) { return '<img src="' + esc(src) + '" alt="" referrerpolicy="no-referrer" decoding="async">'; }
  function avatarField(p, name) {
    var acc = A(), F = window.PROVA_PH, ph = p.avatar === "photo" && F && F.mine(), cur = p.avatar === "photo" ? "photo" : avatarSrc(p, acc) ? (p.avatar || "") : "";
    var opt = function (id, inner, label) { return '<button type="button" class="avopt" data-pact="draftav" data-av="' + id + '" aria-pressed="' + (cur === id) + '" aria-label="' + esc(label) + '">' + inner + '</button>'; };
    var h = '<fieldset class="pavf" id="pavpick"><legend>' + _("Profil resmi") + '</legend><input type="hidden" name="avatar" value="' + esc(cur) + '"><div class="avgrid">'
      + (ph || cur === "photo" ? opt("photo", ph ? avatarImg(ph) : '<span>…</span>', _("Yüklediğim fotoğraf")) : "") + opt("", '<span>' + esc(initials(name)) + '</span>', _("Baş harflerim"));
    if (googlePhoto(acc)) h += opt("google", avatarImg(googlePhoto(acc)), _("Google fotoğrafım"));
    AVATARS.forEach(function (id, k) { h += opt(id, avatarImg("img/av/" + id + ".jpg"), _("Karakter {n}", { n: k + 1 })); });
    return h + '</div>' + (F ? F.field() : '') + '</fieldset>';
  }
  function levelSet(lang, level) { var S = P().SETS; for (var k in S) if (S[k].lang === lang && S[k].level === level) return S[k]; return null; }
  function target(st) {
    var p = st.profile || {};
    if (p.lang && p.level) return { lang: p.lang, level: p.level, chosen: true };
    var h = (st.hist || []).slice().reverse().find(function (x) { return x.lang && x.level; });
    return h ? { lang: h.lang, level: h.level, chosen: false } : null;
  }
  function status(s, pct) {
    var pass = (s && s.scoring && s.scoring.pass) || 60;
        return pct >= pass ? "ok" : pct >= pass - 10 ? "warn" : "no";
  }
  function color(k) { return k === "ok" ? "var(--ok)" : k === "warn" ? "#a07a1c" : "var(--no)"; }

  /* Hız göstergesi: kadran o dilin bütün kursu (A1–C1, her seviye ders sayısı kadar yer kaplar), ibre ve sayı bütün kursun yüzdesi, parlak yazı şu anki seviye. g = { l, v, p } */
  function gauge(g) {
    var X = P(), L = g && X.LANGS[g.l]; if (!L) return "";
    var C = X.kCourse(g.l).lv, lv = C.map(function (x) { return x.v; }), i = lv.indexOf(g.v); if (i < 0) return "";
    var p = Math.max(0, Math.min(100, Math.round(+g.p || 0))), all = C.reduce(function (n, x) { return n + x.all; }, 0), at = -120 + 2.4 * p, pos = -120;
    var pt = function (a, r) { a = a * Math.PI / 180; return (140 + r * Math.sin(a)).toFixed(1) + " " + (130 - r * Math.cos(a)).toFixed(1); };
    var arc = function (a, b, c) { return b - a < .5 ? "" : '<path class="' + c + '" d="M' + pt(a, 92) + ' A92 92 0 0 1 ' + pt(b, 92) + '"/>'; };
    var s = lv.map(function (v, k) { var one = 240 * C[k].all / all, a = pos + 1.5, b = a + one - 3; pos += one; var m = pt((a + b) / 2, 118).split(" "); return arc(a, b, "gt") + arc(a, Math.min(b, at), "gf") + '<text class="gl' + (k === i ? " on" : "") + '" x="' + m[0] + '" y="' + (+m[1] + 6) + '">' + esc(v) + '</text>'; }).join("");
    return '<div class="pgauge" role="img" aria-label="' + esc(_("{l} ilerlemesi: bütün kursun yüzde {p} kadarı tamam, şu an {v} seviyesi", { l: L.name, v: g.v, p: p })) + '"><svg viewBox="0 0 280 208" aria-hidden="true">' + s
      + '<path class="gn" transform="rotate(' + at.toFixed(1) + ' 140 130)" d="M135 130 L138.6 56 H141.4 L145 130Z"/><circle class="gn" cx="140" cy="130" r="10"/><text class="gp" x="140" y="196">' + esc(_("%{p}", { p: p })) + '</text></svg><p aria-hidden="true"><b>' + esc(L.name) + '</b> · ' + esc(_("{v} seviyesi", { v: g.v })) + '</p></div>';
  }
  function gaugeMine() {
    var g = P().progNow && P().progNow();
    return gauge(g) || '<div class="pgauge"><p class="eb">' + _("İlerleme") + '</p><button class="btn" type="button" data-act="lpickopen" data-need="kel">' + _("Dil seç") + '</button></div>';
  }

  /* Kelime ve XP: seçilen dilin desteleri, XP ve zayıf (tekrar listesindeki) kelimeler */
  var IR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var IB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 2 4.5 13.6h6.2L9.8 22l9.7-12.3h-6.3z"/></svg>';
  function num(n) { try { return Number(n || 0).toLocaleString(window.PROVA_LOCALE || "tr-TR"); } catch (e) { return String(n || 0); } }
  function wordBox() {
    var X = P(); if (!X.wordSummary) return "";
    var L = X.LANGS, lg = X.studyLang(), W = X.wordSummary(lg), xp = W.xp, dk = lg && X.deckFor(lg), IC = X.IC;
    /* Başlanmamış ya da ölçülmemiş şeyin ilerlemesi gösterilmez: sıfır olan kutu, satır ve bölüm hiç çizilmez */
    var any = xp.total > 0 || W.weak.length > 0 || W.decks.some(function (d) { return d.known > 0 || d.les > 0 || d.top > 0; });
    var h = '<section class="pword" aria-labelledby="pwh"><div class="pwhd"><div><p class="eb">' + (lg ? esc(L[lg].name) + ' · ' + _("Akademi") : _("Akademi")) + '</p><h2 id="pwh" style="font-size:clamp(32px,3.6vw,44px)">' + _("Kelime ve XP") + '</h2></div>'
      + (dk ? '<a class="btn gh" href="#k-' + esc(dk.id) + '">' + _("Akademi'ye git") + IC.right + '</a>' : '') + '</div>';
    if (!lg && !any) {
      return h + '<div class="pstart"><p class="lead">' + _("Önce çalışacağın dili seç. Kelime ilerlemen, XP'n ve zayıf kelimelerin burada görünür.") + '</p><p><button class="btn" type="button" data-act="lpickopen" data-need="kel">' + _("Dil seç") + '</button></p></div></section>';
    }
    if (!any) return h + '<div class="pstart"><p class="lead">' + _("İlk dersini bitirince kelime ilerlemen ve XP'n burada görünür.") + '</p></div></section>';
    /* XP ve kelime kutuları */
    var wk = xp.week, mx = Math.max(xp.goal, Math.max.apply(null, wk.map(function (x) { return x.n; }))), wsum = wk.reduce(function (a, x) { return a + x.n; }, 0);
    var known = W.decks.reduce(function (a, d) { return a + d.known; }, 0), all = W.decks.reduce(function (a, d) { return a + d.all; }, 0), left = Math.max(0, xp.goal - xp.today);
    var wd = function (t) { try { return new Date(t).toLocaleDateString(window.PROVA_LOCALE || "tr-TR", { weekday: "narrow" }); } catch (e) { return ""; } };
    var xt = [];
    if (xp.total) xt.push('<div class="tile"><b>' + _("Toplam XP") + '</b><span class="n">' + num(xp.total) + '</span>' + (wsum ? '<div class="pxw" role="img" aria-label="' + esc(_("Bu hafta günlük XP: {v}", { v: wk.map(function (x) { return x.n; }).join(", ") })) + '">'
        + wk.map(function (x) { return '<div class="' + (x.n ? "on" : "") + (x.today ? " now" : "") + '"><i style="height:' + (x.n ? Math.max(14, Math.round(x.n / mx * 100)) : 8) + '%"></i><span>' + esc(wd(x.t)) + '</span></div>'; }).join("") + '</div>'
        + '<span class="mut">' + _("Bu hafta +{n} XP", { n: num(wsum) }) + '</span>' : '') + '</div>');
    if (xp.today) xt.push('<div class="tile"><b>' + _("Bugün") + '</b><span class="n">' + num(xp.today) + '<small>/' + xp.goal + ' XP</small></span><div class="meter"><i class="' + (left ? "" : "ok") + '" style="width:' + Math.min(100, Math.round(xp.today / xp.goal * 100)) + '%"></i></div>'
        + '<span class="mut">' + (left ? _("Günlük hedefe {n} XP kaldı", { n: left }) : _("Günlük hedef tamam")) + '</span></div>');
    if (known) xt.push('<div class="tile"><b>' + _("Öğrenilen kelime") + '</b><span class="n">' + num(known) + '</span>' + (all && Math.round(known / all * 100) ? '<div class="meter"><i style="width:' + Math.round(known / all * 100) + '%"></i></div>' : '')
        + '<span class="mut">' + (lg ? _("{l}, bütün seviyeler", { l: esc(L[lg].name) }) : _("Çalıştığın bütün desteler")) + '</span></div>');
    if (xt.length) h += '<div class="pxp' + (xt.length < 3 ? ' few' : '') + '">' + xt.join("") + '</div>';
    /* zayıf kelimeler */
    var wk2 = W.weak, by = {};
    wk2.forEach(function (x) { by[x.deck] = (by[x.deck] || 0) + 1; });
    var dks = Object.keys(by).sort(function (a, b) { return by[b] - by[a]; }), multi = dks.length > 1;
    var lvOf = function (id) { var d = W.decks.find(function (z) { return z.id === id; }); return d ? d.level : ""; };
    if (wk2.length) {
      h += '<div class="pweak"><div class="pwt"><span class="pwi">' + IR + '</span><div><h3>' + _("Zayıf kelimelerin") + ' <em>' + wk2.length + '</em></h3><p>' + _("Derslerde ve testlerde yanlış cevapladığın kelimeler. Her doğru cevap 2 kat XP getirir; üst üste 2 kez doğru bilince listeden çıkar.") + '</p></div></div>'
        + '<ul class="pwl">' + wk2.slice(0, 6).map(function (x) { return '<li><span class="pww"><b lang="' + esc(x.lang) + '">' + esc(x.w) + '</b><span>' + esc(x.mean) + '</span></span>' + (multi ? '<span class="pill">' + esc(x.level) + '</span>' : '') + '<em>' + _("{n} kez yanlış", { n: x.n }) + '</em></li>'; }).join("") + '</ul>'
        + (wk2.length > 6 ? '<p class="mut pwmore">' + _("+{n} kelime daha", { n: wk2.length - 6 }) + '</p>' : '')
        + '<div class="row">' + dks.map(function (id, i) { return '<button class="btn' + (i ? ' gh' : '') + '" type="button" data-pact="weak" data-deck="' + esc(id) + '">' + (i ? _("{l} · {n} kelime", { l: esc(lvOf(id)), n: by[id] }) : (multi ? _("{l} zayıf kelimelerini çalış ({n})", { l: esc(lvOf(id)), n: by[id] }) : _("Zayıf kelimeleri çalış ({n})", { n: by[id] }))) + (i ? '' : '<span class="x2">2× XP</span>') + '</button>'; }).join("") + '</div></div>';
    } else if (any) {
      h += '<div class="pweak ok"><div class="pwt"><span class="pwi">' + IC.ok + '</span><div><h3>' + _("Zayıf kelimen yok") + '</h3><p>' + _("Derslerde ve testlerde yanlış yaptığın kelimeler burada toplanır. Onları çalışmak 2 kat XP getirir.") + '</p></div></div></div>';
    }
    /* desteler: sadece ilerleme olan seviyeler */
    var ds = W.decks.filter(function (d) { return d.known > 0 || d.les > 0 || d.top > 0; });
    if (ds.length) h += '<ul class="pdecks">' + ds.map(function (d) {
      return '<li><span class="pdl">' + esc(d.level) + '</span><div class="pdx"><b>' + (lg ? '' : esc(L[d.lang].name) + ' ') + esc(d.title) + '</b>' + (d.pct ? '<div class="meter"><i style="width:' + d.pct + '%"></i></div>' : '')
        + '<span class="mut">' + [d.pct ? _("%{p}", { p: d.pct }) : "", d.known ? num(d.known) + " " + _("kelime öğrenildi") : "", d.les ? _("{n} / {a} ders", { n: d.les, a: d.lesAll }) : "", d.top ? _("{n} / {a} konu", { n: d.top, a: d.topAll }) : ""].filter(Boolean).join(" · ") + '</span></div>'
        + (d.rev ? '<button class="pdw" type="button" data-pact="weak" data-deck="' + esc(d.id) + '">' + _("{n} zayıf", { n: d.rev }) + '</button>' : '')
        + '<a class="btn gh" href="#k-' + esc(d.id) + '">' + _("Devam et") + '</a></li>';
    }).join("") + '</ul>';
    h += '<p class="mut pxr">' + IB + _("XP: doğru cevap {a} · zayıf kelimede {b} · ilk kez biten ders {c} · ilk kez geçilen konu {d}", { a: xp.rules.ok, b: xp.rules.weak, c: xp.rules.les, d: xp.rules.topic }) + '</p>';
    return h + '</section>';
  }

  /* Haftalık XP listesi: giriş yapan herkes otomatik girer; bütün üyeler listelenir, kutu kendi içinde kayar. Satıra basınca kişinin profil penceresi açılır (arkadas.js) */
  var NA = [["Mavi", "Blue"], ["Sarı", "Yellow"], ["Yeşil", "Green"], ["Turuncu", "Orange"], ["Mor", "Purple"], ["Gümüş", "Silver"], ["Altın", "Golden"], ["Hızlı", "Swift"], ["Sakin", "Calm"], ["Cesur", "Brave"], ["Neşeli", "Cheerful"], ["Meraklı", "Curious"], ["Çalışkan", "Diligent"], ["Akıllı", "Clever"], ["Sabırlı", "Patient"], ["Parlak", "Bright"], ["Güçlü", "Strong"], ["Uykusuz", "Sleepless"], ["Gezgin", "Wandering"], ["Kararlı", "Steady"]];
  var NB = [["Baykuş", "Owl"], ["Tilki", "Fox"], ["Yunus", "Dolphin"], ["Kartal", "Eagle"], ["Panda", "Panda"], ["Kaplan", "Tiger"], ["Serçe", "Sparrow"], ["Penguen", "Penguin"], ["Kirpi", "Hedgehog"], ["Sincap", "Squirrel"], ["Leylek", "Stork"], ["Balina", "Whale"], ["Kurt", "Wolf"], ["Geyik", "Deer"], ["Tavşan", "Rabbit"], ["Vaşak", "Lynx"], ["Martı", "Seagull"], ["Şahin", "Falcon"], ["Aslan", "Lion"], ["Kedi", "Cat"]];
  var BD = { uid: null, data: null, err: false, busy: false, at: 0, sync: null, edit: false, msg: "" };
  function nick(x) { if (typeof x === "string") return x; var i = window.PROVA_UI === "tr" ? 0 : 1; return x ? (NA[x[0]] || NA[0])[i] + " " + (NB[x[1]] || NB[0])[i] + " " + x[2] : ""; }
  function face(n, av, h, v) { var u = v && window.PROVA_PH ? window.PROVA_PH.url(h, v) : ""; return '<span class="pbav" aria-hidden="true"' + (v && !u ? ' data-ph="' + h + '" data-phv="' + v + '"' : '') + '>' + (u ? avatarImg(u) : AVATARS.indexOf(av) >= 0 ? avatarImg("img/av/" + av + ".jpg") : esc(n.trim().charAt(0).toUpperCase())) + '</span>'; }
  var IGO = '<svg class="pbgo" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function boardInner() {
    var d = BD.data, h = '<div><p class="eb">' + _("Pazartesi sıfırlanır") + '</p><h2 id="pbh" style="font-size:clamp(32px,3.6vw,44px)">' + _("Haftalık XP listesi") + '</h2></div>';
    if (!d) return h + '<p class="mut" role="status">' + (BD.err ? _("Liste şu an açılamadı.") + ' <button class="btn gh" type="button" data-pact="board" data-b="">' + _("Tekrar dene") + '</button>' : _("Liste yükleniyor…")) + '</p>';
    /* Kendi satırın kutunun kenarına yapışır, liste kayarken de görünür */
    var row = function (x) {
      var n = nick(x.nick), s = '<b class="pbr' + (x.r && x.r < 4 ? ' m' + x.r : '') + '">' + (x.r || "–") + '</b>' + face(n, x.av, x.h, x.ph) + '<span><span class="notranslate" translate="no">' + esc(n) + '</span>' + (x.me ? ' <em>' + _("Sen") + '</em>' : '') + '</span><b>' + num(x.xp) + ' XP</b>';
      return x.me || !x.h || !window.PROVA_FR ? '<li' + (x.me ? ' class="me"' : '') + '><div class="pbo">' + s + '</div></li>' : '<li><button class="pbo" type="button" data-fr="prof" data-h="' + x.h + '" aria-haspopup="dialog">' + s + IGO + '</button></li>';
    };
    if (d.champ) h += '<p class="pbc">' + IB + '<span>' + _("Geçen haftanın şampiyonu") + '</span><b>' + esc(nick(d.champ.nick)) + (d.champ.me ? ' (' + _("Sen") + ')' : '') + ' · ' + num(d.champ.xp) + ' XP</b></p>';
    if (d.all) h += '<p class="mut">' + _("{n} üye · profilini görmek için birine dokun", { n: num(d.all) }) + '</p>';
    h += d.top.length ? '<div class="pbs" id="pbs" tabindex="0" role="region" aria-labelledby="pbh"><ol class="pbl">' + d.top.map(row).join("")
      + (d.top.some(function (x) { return x.me; }) ? '' : row({ r: d.rank, nick: d.nick, xp: d.xp, me: true })) + '</ol></div>' : '<p class="lead">' + _("Bu hafta listede henüz kimse yok.") + '</p>';
    h += (d.rank ? '' : '<p>' + _("Listedesin. Bu hafta ilk XP'ni kazanınca sıran görünür.") + '</p>')
      + '<p class="mut">' + _("Kullanıcı adın: {n}. Diğer üyeler bu adı, profil resmini, dilini, seviyeni ve başarılarını görür; gerçek adını, e-postanı ve Google fotoğrafını görmez.", { n: '<b class="notranslate" translate="no">' + esc(nick(d.nick)) + '</b>' }) + '</p>';
    if (BD.edit) {
      var el = document.getElementById("pbnick"), v = el ? el.value : typeof d.nick === "string" ? d.nick : "";
      h += '<form id="pbform" class="pbf"><label class="phl">' + _("Yeni kullanıcı adın") + '<input id="pbnick" name="nick" required minlength="3" maxlength="20" autocomplete="off" spellcheck="false" aria-describedby="pbhint' + (BD.msg ? ' pbmsg' : '') + '"' + (BD.msg ? ' aria-invalid="true"' : '') + ' value="' + esc(v) + '"></label>'
        + '<p class="mut" id="pbhint">' + _("3-20 karakter: harf, rakam, boşluk, nokta, tire. Bu adı herkes görür; gerçek adını yazmak zorunda değilsin.") + '</p>' + (BD.msg ? '<p class="alert no" id="pbmsg" role="alert">' + BD.msg + '</p>' : '')
        + '<div class="row"><button class="btn" type="submit">' + _("Kaydet") + '</button><button class="btn gh" type="button" data-pact="nickedit">' + _("Vazgeç") + '</button></div></form>';
    } else h += '<div class="row"><button class="btn gh" type="button" id="pbopen" data-pact="nickedit">' + _("Kullanıcı adımı değiştir") + '</button></div>';
    if (BD.err) h += '<p class="alert no" role="alert">' + _("İşlem yapılamadı, tekrar dene.") + '</p>';
    return h + '<p class="mut" style="font-size:14px">' + _("Günde en fazla {n} XP sayılır.", { n: num(2000) }) + '</p>';
  }
  /* Yeniden çizimde listenin kaydığı yer ve odaktaki satır korunur */
  function keepScroll(fn) {
    var a = document.getElementById("pbs"), y = a ? a.scrollTop : 0, f = a && a.contains(document.activeElement) ? document.activeElement.dataset.h || "" : null;
    fn(); if (window.PROVA_PH) window.PROVA_PH.scan(document); if (!a) return; var b = document.getElementById("pbs"); if (!b) return; b.scrollTop = y;
    if (f != null) { var x = f ? b.querySelector('[data-h="' + f + '"]') : b; if (x) x.focus({ preventScroll: true }); }
  }
  function boardDraw() { var el = document.getElementById("pboard"); if (el) keepScroll(function () { el.innerHTML = boardInner(); }); }
  function boardLoad(act, nm) {
    var acc = A(), uid = acc.user && acc.user.id; if (!uid || BD.busy) return;
    BD.busy = true; BD.err = false;
    BD.msg = "";
    acc.board(act, nm).then(function (d) { if (BD.uid === uid) { BD.data = d; if (act) BD.edit = false; if (act && window.PROVA_FR) window.PROVA_FR.reload(); } }, function (e) {
      var m = e && e.message;
      if (m === "nick_taken") BD.msg = _("Bu ad kullanılıyor, başka bir ad yaz.");
      else if (m === "nick_blocked") BD.msg = _("Bu ad kullanılamaz, başka bir ad yaz.");
      else if (m === "nick_form") BD.msg = _("Ad 3-20 karakter olmalı; sadece harf, rakam, boşluk, nokta ve tire kullan.");
      else BD.err = true;
    })
      .then(function () { BD.busy = false; BD.at = Date.now(); boardDraw(); if (act === "_nick") { var f = document.getElementById(BD.edit ? "pbnick" : "pbopen"); if (f) f.focus(); } });
  }
  function boardSet(d) { if (BD.uid === (A().user || {}).id) { BD.data = d; boardDraw(); } }
  function boardBox() {
    var acc = A(); if (acc.status !== "in" || !acc.user || !acc.board) return "";
    if (BD.uid !== acc.user.id) { BD.uid = acc.user.id; BD.data = null; BD.at = 0; BD.edit = false; BD.msg = ""; }
    if (!BD.busy && (BD.sync !== acc.lastSync || Date.now() - BD.at > 60000)) { BD.sync = acc.lastSync; boardLoad(""); }
    return '<section class="pboard" id="pboard" aria-labelledby="pbh">' + boardInner() + '</section>';
  }

  /* Hesap bilgisi ve çıkış yukarıdaki bantta; burada sadece bağlantı sorunu varsa uyarı çıkar */
  function accountAlert() {
    var acc = A(); if (!acc.enabled) return "";
    if (acc.status === "error") return '<div class="card"><p class="alert no">' + _("Hesap servisine şu an ulaşılamıyor. İlerlemen bu cihazda saklanmaya devam ediyor.") + '</p><p><button class="btn gh" type="button" data-pact="retry">' + _("Tekrar dene") + '</button></p></div>';
    if (acc.status === "in" && acc.error) return '<p class="mut">' + _("Son eşitleme başarısız oldu, bağlantı gelince tekrar denenecek.") + '</p>';
    return "";
  }

  function editPanel(st, tg, name) {
    var p = st.profile || {}, L = P().LANGS, opts = '<option value="">' + _("Seç") + '</option>';
    Object.keys(L).forEach(function (k) {
      Object.keys(L[k].levels).forEach(function (lv) {
        var v = k + ":" + lv, sel = tg && tg.chosen && tg.lang === k && tg.level === lv ? " selected" : "";
        opts += '<option value="' + v + '"' + sel + '>' + esc(L[k].name + " " + lv + " · " + L[k].levels[lv]) + '</option>';
      });
    });
    return '<div class="w"><form class="card pform pedit" id="pform" aria-labelledby="pedith"><h2 id="pedith">' + _("Profili düzenle") + '</h2>'
      + avatarField(p, name)
      + '<div class="pfields"><label>' + _("Adın") + '<input name="name" id="pname" maxlength="60" autocomplete="name" value="' + esc(p.name || name || "") + '"></label>'
      + '<label>' + _("Hedef sınav") + '<select name="target">' + opts + '</select></label>'
      + '<label>' + _("Sınav tarihi") + '<input name="examDate" id="pdate" type="date" value="' + esc(p.examDate || "") + '"></label></div>'
      + '<div class="row"><button class="btn" type="submit">' + _("Kaydet") + '</button><button class="btn gh" type="button" data-pact="canceledit">' + _("Vazgeç") + '</button></div></form>' + (window.PROVA_PUSH ? window.PROVA_PUSH.box() : "") + '</div>';
  }

  /* Öğrenilen dil: girişte seçilir, buradan değiştirilir (app.js lmenuOpen) */
  function langRow() {
    var k = P().studyLang(), L = k && P().LANGS[k];
    return '<p class="plang"><span class="pll">' + _("Öğrendiğin dil") + '</span><button class="lpick' + (k ? '' : ' need') + '" id="lpick" type="button" data-act="lpickopen" aria-haspopup="dialog" aria-label="' + esc(k ? _("Öğrendiğin dil: {l}. Değiştir", { l: L.name }) : _("Dil seç")) + '"><span class="lcode" aria-hidden="true">' + (k ? k.toUpperCase() : "?") + '</span><span class="lnm">' + (k ? esc(L.name) : _("Dil seç")) + '</span><svg class="cv" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></p>';
  }
  /* Girişten sonraki resim adımı (arkadas.js): aynı ızgara, hiçbiri seçili gelmez */
  function avAsk() { var p = P().getState().profile || {}, m = (A().user && A().user.user_metadata) || {}; return avatarField({}, p.name || m.full_name || m.name || (A().user && A().user.email) || "").replace(/aria-pressed="true"/g, 'aria-pressed="false"').replace('name="avatar" value=""', 'name="avatar" value="?"'); }

  function render() {
    var host = document.getElementById("profilv"); if (!host) return;
    if (window.PROVA_PUSH) window.PROVA_PUSH.check();
    var st = P().getState(), hist = st.hist || [], p = st.profile || {}, acc = A(), L = P().LANGS, TAGS = P().TAGS;
    var tg = target(st), set = tg && levelSet(tg.lang, tg.level);
    var name = p.name || (acc.user && acc.user.user_metadata && (acc.user.user_metadata.full_name || acc.user.user_metadata.name)) || "";
    var dl = daysLeft(p.examDate);
    var mine = hist.filter(function (h) { return tg && h.lang === tg.lang && h.level === tg.level && h.m !== "full" && h.pts != null; });
    var full = hist.filter(function (h) { return h.m === "full"; }).length;
    var week = hist.filter(function (h) { return h.ts >= weekStart() && h.m !== "full"; }).length;
    var avs = avatarSrc(p, acc);
    var h = '<section class="pband"><button type="button" class="pav" data-pact="pickav" aria-label="' + esc(_("Profil resmini değiştir")) + '">' + (avs ? avatarImg(avs) : esc(initials(name))) + '</button><div class="pmeta">'
      + '<p class="eb">' + (acc.status === "in" ? _("Hesabına kayıtlı") : _("Bu cihazda")) + '</p>'
      + '<div class="pname"><h1>' + esc(name || _("Profilin")) + '</h1><button type="button" class="rnd pedbtn" data-pact="edit" aria-expanded="' + editing + '" aria-controls="pform" aria-label="' + esc(_("Profili düzenle")) + '" title="' + esc(_("Profili düzenle")) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>'
      + '<p class="sub">' + (acc.status === "in" ? esc(acc.user.email || "") : _("Giriş yapmadın · ilerlemen sadece bu cihazda")) + '</p>'
      + langRow()
      + '<p class="pchips">' + (tg ? '<span class="pill">' + _("Hedef: {e}", { e: (L[tg.lang] ? L[tg.lang].name : tg.lang) + " " + tg.level + (L[tg.lang] && L[tg.lang].levels[tg.level] ? " · " + L[tg.lang].levels[tg.level] : "") }) + '</span>' : '<span class="pill">' + _("Hedef seçilmedi") + '</span>') + '' + (window.PROVA_PLAN ? window.PROVA_PLAN.chip() : '') + '</p>'
      + (acc.enabled && acc.status === "out" && (acc.providers || []).length ? '<p class="plogin"><button class="btn" type="button" data-pact="signin">' + _("Google ile giriş yap") + '</button><span>' + _("Ücretsiz · ilerlemen telefonda ve bilgisayarda aynı yerden devam eder") + '</span></p>' : '')
      + (acc.status === "in" ? '<p class="plogin"><button class="btn pout" type="button" data-pact="signout">' + _("Çıkış yap") + '</button></p>' : '')
      + '<p class="psaved" role="status">' + esc(flash) + '</p>'
      + '</div>' + gaugeMine()
      + '<div class="pcount">' + (dl != null && dl >= 0 ? '<p class="eb">' + _("Sınava kalan") + '</p><b>' + _("{n} gün", { n: dl }) + '</b><span>' + esc(fmtDate(p.examDate + "T00:00:00", { day: "numeric", month: "long", year: "numeric" })) + '</span>'
        : '<p class="eb">' + _("Sınav tarihi") + '</p><b style="font-size:32px">' + (dl != null ? _("Tarih geçti") : _("Eklenmedi")) + '</b><button class="btn" type="button" data-pact="focusdate" style="background:#141824;color:var(--hl);justify-self:start">' + _("Tarih ekle") + '</button>') + '</div></section>';
    if (editing) h += editPanel(st, tg, name);
    /* Sadece ölçülmüş olanlar: hiç deneme yoksa kutular da yok */
    var parts = hist.filter(function (x) { return x.m !== "full"; }).length, days = streak(hist), lastH = hist[hist.length - 1], tl = [];
    if (parts) tl.push('<div class="tile"><b>' + _("Teslim edilen bölüm") + '</b><span class="n">' + parts + '</span>' + (full ? '<span class="mut">' + _("{n} tam sınav", { n: full }) + '</span>' : '') + '</div>');
    if (week) tl.push('<div class="tile"><b>' + _("Bu hafta") + '</b><span class="n">' + week + '</span></div>');
    if (days) tl.push('<div class="tile"><b>' + _("Seri") + '</b><span class="n">' + days + '</span><span class="mut">' + _("gün üst üste") + '</span></div>');
    if (lastH) tl.push('<div class="tile"><b>' + _("Son deneme") + '</b><span class="n" style="font-size:40px">' + esc(fmtDate(lastH.ts)) + '</span><span class="mut">' + esc((L[lastH.lang] || {}).name || "") + " " + esc(lastH.level || "") + '</span></div>');
    h += '<div class="w">' + (tl.length ? '<div class="tiles ptl">' + tl.join("") + '</div>' : '');

    h += '<div class="pgrid"><div class="pmain">' + (window.PROVA_CAL ? window.PROVA_CAL.box() : '') + wordBox() + (window.PROVA_FR ? window.PROVA_FR.box() : '') + boardBox();
    /* modüller */
    var done = set ? set.order.filter(function (m) { return mine.some(function (x) { return x.m === m; }); }) : [];
    if (done.length) {
      h += '<section><h2 class="big" style="font-size:clamp(32px,3.6vw,44px)">' + _("Modüllere göre hazırlık") + '</h2><p class="mut" style="margin:6px 0 14px">' + _("Her modülde son puanın. Çizgi geçme sınırını gösterir.") + '</p><div class="pmods">';
      done.forEach(function (m) {
        var last = mine.filter(function (x) { return x.m === m; }).pop(), M = set.mods[m];
        var band = set.scoring && set.scoring.type === "band", tg = band ? (set.scoring.target || 6.5) : 0, pct = Math.round(last.pts / (last.max || M.max) * 100), k = band ? (last.pts >= tg ? "ok" : last.pts >= tg - 1 ? "warn" : "no") : status(set, last.pts / (last.max || M.max) * 100);
        h += '<div class="tile"><b>' + esc(M.name) + (M.tr ? ' · ' + esc(M.tr) : '') + '</b><span class="n">' + last.pts + '<small>/' + (last.max || M.max) + '</small></span>' + P().pillFor(k, band)
          + '<div class="meter"><i style="width:' + pct + '%;background:' + color(k) + '"></i><u style="left:' + (band ? Math.round(tg / 9 * 100) : (set.scoring && set.scoring.pass) || 60) + '%"></u></div>'
          + '<span class="mut">' + esc(fmtDate(last.ts)) + ' · ' + (last.mode === "practice" ? _("pratik") : _("sınav modu")) + '</span></div>';
      });
      h += '</div></section>';
    }
    /* grafik */
    if (done.length) {
      if (!trendMod || done.indexOf(trendMod) < 0) trendMod = done[0];
      var series = mine.filter(function (x) { return x.m === trendMod; }).slice(-6);
      h += '<section><div class="row" style="justify-content:space-between;align-items:flex-end"><h2 style="font-size:clamp(32px,3.6vw,44px)">' + _("Puan gelişimi") + '</h2><div class="seg" role="group" aria-label="' + _("Modül seç") + '" style="background:var(--fill)">'
        + done.map(function (m) { return '<button type="button" data-pact="trend" data-m="' + m + '" aria-pressed="' + (m === trendMod) + '">' + esc(set.mods[m].name) + '</button>'; }).join("") + '</div></div>';
      h += '<div class="card" style="margin-top:12px"><div class="chart" role="img" aria-label="' + esc(_("{m} puanları: {v}", { m: set.mods[trendMod].name, v: series.map(function (x) { return Math.round(x.pts / (x.max || 100) * 100); }).join(", ") })) + '"><div class="line" aria-hidden="true"></div>'
        + series.map(function (x) { var v = Math.round(x.pts / (x.max || set.mods[trendMod].max) * 100); return '<div class="col"><div class="bar" style="height:' + Math.max(v, 4) + '%;background:' + color(status(set, v)) + '">' + v + '</div></div>'; }).join("")
        + '</div><div class="chart-x">' + series.map(function (x) { return '<span>' + esc(fmtDate(x.ts)) + '</span>'; }).join("") + '</div></div>'
        + '<p class="mut" style="margin-top:8px">' + _("Puanlar 100 üzerinden. Kesikli çizgi: 60.") + '</p>';
      h += '</section>';
    }
    /* zayıf noktalar */
    var cnt = {};
    hist.slice(-12).forEach(function (x) { (x.tags || []).forEach(function (t) { cnt[t] = (cnt[t] || 0) + 1; }); });
    var top = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).slice(0, 3);
    if (top.length) {
      h += '<section><h2 style="font-size:clamp(32px,3.6vw,44px)">' + _("Zayıf noktaların") + '</h2><p class="mut" style="margin:6px 0 14px">' + _("Son denemelerinde en çok hata yaptığın soru tipleri.") + '</p><div class="cards">';
      top.forEach(function (t) { var T = TAGS[t] || [t, ""]; h += '<div class="card"><h3>' + esc(T[0]) + '</h3><p><b>' + _("{n} denemede öne çıktı", { n: cnt[t] }) + '</b></p><p class="mut">' + esc(T[1]) + '</p></div>'; });
      h += '</div></section>';
    }
    /* son denemeler */
    var last = hist.slice(-6).reverse();
    if (last.length) h += '<section><div class="row" style="justify-content:space-between;align-items:flex-end"><h2 style="font-size:clamp(32px,3.6vw,44px)">' + _("Son denemeler") + '</h2><a href="#gecmis">' + _("Tüm geçmiş") + '</a></div><div class="scroll" style="margin-top:12px"><table class="stack"><thead><tr><th>' + _("Tarih") + '</th><th>' + _("Deneme") + '</th><th>' + _("Bölüm") + '</th><th>' + _("Mod") + '</th><th>' + _("Puan") + '</th></tr></thead><tbody>'
      + last.map(function (x) {
        var s = P().SETS[x.set], mod = x.m === "full" ? _("Tam sınav") : (s && s.mods[x.m] ? s.mods[x.m].name : x.m);
        var sc = x.m === "full" ? (x.mods ? Object.values(x.mods).filter(function (v) { return v != null; }).length + "/" + Object.keys(x.mods).length + " " + _("modül") : "") : (x.pts == null ? "–" : x.pts + "/" + (x.max || ""));
        return '<tr><td data-l="' + _("Tarih") + '">' + esc(fmtDate(x.ts)) + '</td><td data-l="' + _("Deneme") + '">' + esc(((L[x.lang] || {}).name || "") + " " + (x.level || "") + (s ? " · " + s.title : "")) + '</td><td data-l="' + _("Bölüm") + '">' + esc(mod) + '</td><td data-l="' + _("Mod") + '">' + (x.mode === "practice" ? _("Pratik") : _("Sınav")) + '</td><td data-l="' + _("Puan") + '"><b>' + esc(sc) + '</b></td></tr>';
      }).join("") + '</tbody></table></div></section>';
    h += accountAlert() + '<p class="mut" style="font-size:15px"><a href="#gizlilik">' + _("Gizlilik: hangi verileri saklıyoruz?") + '</a>' + (acc.status === "in" ? ' · <a href="#gizlilik">' + _("Hesabını sil") + '</a>' : '') + '</p></div></div></div>';
    keepScroll(function () { host.innerHTML = h; });
  }

  function afterRender() {
    var f = focusOn; focusOn = null; if (!f) return;
    var el = f === "name" ? document.getElementById("pname") : f === "date" ? document.getElementById("pdate") : f === "av" ? (document.querySelector('#pavpick [aria-pressed="true"]') || document.querySelector("#pavpick .avopt")) : document.querySelector(".pedbtn");
    if (!el) return;
    if (f !== "pen") { var fm = document.getElementById("pform"); if (fm) fm.scrollIntoView({ behavior: "smooth", block: "start" }); }
    el.focus({ preventScroll: f !== "pen" });
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-pact]"); if (!b) return;
    var a = b.dataset.pact, acc = A(), st = P().getState();
    if (a === "trend") { trendMod = b.dataset.m; render(); }
    else if (a === "weak") { P().startReview(b.dataset.deck); }
    else if (a === "board") { b.disabled = true; boardLoad(b.dataset.b); }
    else if (a === "nickedit") { BD.edit = !BD.edit; BD.msg = ""; BD.err = false; boardDraw(); var nf = document.getElementById(BD.edit ? "pbnick" : "pbopen"); if (nf) nf.focus(); }
    else if (a === "signin") { b.disabled = true; acc.signIn("google"); }
    else if (a === "signout") { b.disabled = true; /* çıkan kişinin hatırlatması bu cihaza gelmesin */ (window.PROVA_PUSH ? window.PROVA_PUSH.out() : Promise.resolve()).then(function () { return acc.signOut(); }).then(render); }
    else if (a === "delacc") {
      if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = _("Emin misin? Her şey kalıcı olarak silinir"); b.style.background = "var(--no)"; b.style.borderColor = "var(--no)"; b.style.color = "var(--win)"; return; }
      b.disabled = true;
      (window.PROVA_PUSH ? Promise.resolve(window.PROVA_PUSH.out()).catch(function () {}) : Promise.resolve()).then(function () { return acc.deleteAccount(); }).then(function (ok) {
        if (ok) { location.replace(location.pathname); return; }
        b.disabled = false; var dm = document.getElementById("delmsg"); if (dm) dm.textContent = _("Hesap silinemedi, tekrar dene.");
      });
    }
    else if (a === "retry") { acc.status = "off"; window.PROVA_ACC_RETRY && window.PROVA_ACC_RETRY(); }
    else if (a === "edit") { editing = !editing; if (window.PROVA_PH) window.PROVA_PH.reset(); focusOn = editing ? "name" : "pen"; render(); afterRender(); }
    else if (a === "pickav") { editing = true; focusOn = "av"; render(); afterRender(); }
    else if (a === "focusdate") { editing = true; focusOn = "date"; render(); afterRender(); }
    else if (a === "canceledit") { editing = false; if (window.PROVA_PH) window.PROVA_PH.reset(); focusOn = "pen"; render(); afterRender(); }
    else if (a === "draftav") {
      var fs = b.closest("fieldset"); if (!fs) return;
      fs.querySelectorAll(".avopt").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      var hid = fs.querySelector("input[name=avatar]"); if (hid) hid.value = b.dataset.av || "";
    }
  });
  document.addEventListener("submit", function (e) {
    if (e.target.id === "pbform") { e.preventDefault(); if (BD.busy) return; var sb = e.target.querySelector("[type=submit]"); if (sb) sb.disabled = true; boardLoad("_nick", e.target.elements.nick.value); return; }
    if (!e.target || e.target.id !== "pform") return;
    e.preventDefault();
    var f = e.target, t = (f.target.value || "").split(":"), sv = f.querySelector("[type=submit]"); if (sv.disabled) return;
    var val = { name: f.name.value.trim().slice(0, 60), lang: t[0] || null, level: t[1] || null, examDate: f.examDate.value || null, avatar: (f.avatar && f.avatar.value) || null };
    sv.disabled = true;
    (window.PROVA_PH ? window.PROVA_PH.commit(val.avatar, (P().getState().profile || {}).avatar) : Promise.resolve()).then(function () { saveProfile(val); }, function () { sv.disabled = false; });
  });
  /* Fotoğraf yüklendi (foto.js): form yeniden çizilmez, yazılanlar kaybolmaz */
  function photoSet(src) {
    var st = P().getState(), g = document.querySelector("#pavpick .avgrid"), hid = document.querySelector("#pavpick input[name=avatar]"), pv = document.querySelector("#profilv .pav");
    st.profile = Object.assign({}, st.profile || {}, { avatar: "photo", updatedAt: Date.now() }); BD.at = 0;
    if (pv) pv.innerHTML = avatarImg(src);
    if (g) {
      var b = g.querySelector('[data-av="photo"]');
      if (!b) { b = document.createElement("button"); b.type = "button"; b.className = "avopt"; b.dataset.pact = "draftav"; b.dataset.av = "photo"; b.setAttribute("aria-label", _("Yüklediğim fotoğraf")); g.insertBefore(b, g.firstChild); }
      b.innerHTML = avatarImg(src); g.querySelectorAll(".avopt").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    }
    if (hid) hid.value = "photo";
    P().save();
  }
  function saveProfile(val) {
    var st = P().getState();
    st.profile = Object.assign({}, st.profile || {}, val, { updatedAt: Date.now() }); BD.at = 0;
    editing = false; focusOn = "pen";
    flash = _("Kaydedildi.");
    P().save(); render(); afterRender();
    setTimeout(function () { flash = ""; var el = document.querySelector(".psaved"); if (el) el.textContent = ""; }, 2500);
  }

  function renderPrivacy() {
    var host = document.getElementById("gizliv"); if (!host) return;
    var sec = function (t, ps) { return '<section class="sec"><h2>' + t + '</h2>' + ps.map(function (x) { return '<p class="lead">' + x + '</p>'; }).join("") + '</section>'; };
    host.innerHTML = '<h1>' + _("Gizlilik") + '</h1><p class="lead">' + _("Prova'yı kullanmak için Google ile ya da e-postana gelen kodla giriş yaparsın. Aşağıdaki veriler saklanır.") + '</p>'
      + sec(_("Bu cihazda"), [_("İlerlemen hızlı açılsın ve internetsiz de çalışsın diye bir kopyası bu cihazın tarayıcısında da tutulur.")])
      + sec(_("Hesabında"), [_("Saklananlar: e-posta adresin ve Google ile girdiysen Google hesabındaki adın; profil ayarların (hedef sınav, sınav tarihi, çalışma planın, site dili); denemelerdeki cevapların, yazdığın metinler, puanların ve geçmişin."), _("Neden: Telefonda ve bilgisayarda aynı yerden devam edebilmen ve ilerlemeni profilinde görebilmen için. Hesabındaki bu verileri satmıyoruz, reklam için kullanmıyoruz, başkasıyla paylaşmıyoruz.")])
      + sec(_("Nerede"), [_("Veriler Supabase'in Frankfurt (Almanya) sunucularında tutulur. Her kullanıcı sadece kendi verisine erişebilir; bu, veritabanı kurallarıyla sağlanır.")])
      + sec(_("Haftalık XP listesi"), [_("Giriş yapan herkes bu listeye otomatik girer. Diğer kullanıcılar listede kullanıcı adını, seçtiğin karakteri ya da yüklediğin fotoğrafı, sıranı ve haftalık XP'ni görür; adına basınca çalıştığın dili, seviyeni, ilerleme yüzdeni, gün serini, toplam XP'ni, bitirdiğin ders ve test sayısını ve aldığın sertifikaların dilini ve seviyesini de görür. Gerçek adın, e-postan, Google fotoğrafın ve sınav tarihin görünmez. Yüklediğin fotoğraf hesabında küçültülmüş olarak saklanır; başka bir resme geçince ya da hesabını silince silinir. Kullanıcı adını girişte sen seçersin, profilinden değiştirebilirsin.")])
      + sec(_("Arkadaşlar"), [_("Diğer kullanıcılar seni kullanıcı adınla arayıp ya da listeden seçip arkadaşlık isteği gönderebilir; davet linkini verdiğin kişi de seni ekleyebilir. Arkadaşların diğer üyelerden farklı olarak bugün çalışıp çalışmadığını ve birlikte serinizi de görür. İstekler, arkadaşlıklar ve engellediklerin hesabında saklanır; istediğin an arkadaşlıktan çıkarabilir ya da engelleyebilirsin.")])
      + sec(_("Hatırlatma"), [_("Bildirime izin verirsen ders bitince günlük hatırlatma açılır. Tarayıcının verdiği bildirim adresi, seçtiğin saat, saat dilimin, dilin ve siteyi son açtığın zaman hesabında saklanır; bunlar ve çalışma kayıtların (çalıştığın günler, zayıf kelime sayın) hatırlatmayı göndermek ve metnini seçmek için kullanılır. Kapatınca ya da hesabını silince silinir.")])
      + sec(_("Senin hakların"), [_("Verilerinin bir kopyasını almak ya da hesabını sildirmek için info@provaday.com adresine yaz. Hesabın silinince hesaptaki bütün verilerin kalıcı olarak silinir.")])
      + (A().status === "in" ? '<section class="sec" id="hesapsil"><h2>' + _("Hesabını sil") + '</h2><p class="lead">' + _("Hesabın, ilerlemen, puanların ve sertifikaların kalıcı olarak silinir. Geri alınamaz.") + '</p><p style="margin-top:14px"><button class="btn gh" type="button" data-pact="delacc">' + _("Hesabımı sil") + '</button></p><p class="mut" id="delmsg" role="alert"></p></section>' : "")
      + sec(_("Claude ile puanlama"), [_("Site claude.ai içinde açıldığında yazma ve konuşma cevapların puanlanmak için Claude'a gönderilebilir. Bu sadece sen \"Claude ile puanla\" ya da partnerle konuşma düğmelerini kullanınca olur.")])
      + sec(_("Ziyaret ölçümü"), [_("Siteye kaç kişi geldiğini, hangi ülkeden ve hangi sayfadan gelindiğini görmek için Google Analytics kullanıyoruz. Google bunun için çerez kullanır; ziyaret ettiğin sayfaları, cihaz ve tarayıcı türünü ve yaklaşık konumunu işler. Adını, e-postanı, cevaplarını ve puanlarını Google Analytics'e göndermeyiz, reklam özellikleri kapalıdır."), _("Ölçülmek istemezsen tarayıcına Google'ın <a href=\"https://tools.google.com/dlpage/gaoptout\" target=\"_blank\" rel=\"noopener\">Analytics devre dışı bırakma eklentisini</a> kurabilir ya da çerezleri engelleyebilirsin.")])
      + sec(_("Geri bildirim"), [_("Geri bildirim balonundan yazdığın mesaj, eklediysen e-posta adresin, bulunduğun sayfa ve sınav bilgisi, bize e-posta olarak ulaşması için Web3Forms hizmetine gönderilir. Bu sadece sen gönder düğmesine basınca olur. Bir üyenin fotoğrafını bildirirsen bildirimin kaydedilir ve o üyenin kullanıcı adı aynı yolla bize ulaşır; üyeye kimin bildirdiği söylenmez.")])
      + sec(_("İletişim"), [_("Gizlilikle ilgili soruların ve verilerinle ilgili isteklerin için bize yaz:") + ' <a class="notranslate" translate="no" href="mailto:info@provaday.com">info@provaday.com</a>'])
      + '<p class="note">' + _("Bu metin bilgilendirme amaçlıdır ve hukuki danışmanlık yerine geçmez.") + '</p>';
  }

  if (window._add) window._add("en", {"Hesabını sil": "Delete your account", "Hesabımı sil": "Delete my account", "Hesabın, ilerlemen, puanların ve sertifikaların kalıcı olarak silinir. Geri alınamaz.": "Your account, progress, scores and certificates are permanently deleted. This can't be undone.", "Emin misin? Her şey kalıcı olarak silinir": "Are you sure? Everything will be permanently deleted", "Hesap silinemedi, tekrar dene.": "The account couldn't be deleted. Try again."});
  window.PROVA_PROFILE = { render: render, renderPrivacy: renderPrivacy, nick: nick, gauge: gauge, face: face, boardDraw: boardDraw, boardSet: boardSet, photoSet: photoSet, avAsk: avAsk, hasGoogle: function () { return !!googlePhoto(A()); }, boardReload: function () { boardLoad(""); } };

  if (window._add) window._add("en", {
    "Pazartesi sıfırlanır": "Resets on Monday", "Haftalık XP listesi": "Weekly XP list", "Liste şu an açılamadı.": "The list couldn't be loaded.", "Liste yükleniyor…": "Loading the list…", "{n} üye · profilini görmek için birine dokun": "{n} members · tap anyone to see their profile", "Sen": "You",
    "Geçen haftanın şampiyonu": "Last week's champion", "Bu hafta listede henüz kimse yok.": "No one is on this week's list yet.", "Listedesin. Bu hafta ilk XP'ni kazanınca sıran görünür.": "You're in. Your rank appears once you earn your first XP this week.",
    "Kullanıcı adın: {n}. Diğer üyeler bu adı, profil resmini, dilini, seviyeni ve başarılarını görür; gerçek adını, e-postanı ve Google fotoğrafını görmez.": "Your username: {n}. Other members see this name, your profile picture, your language, level and achievements; not your real name, email or Google photo.", "Rastgele ad ver": "Get a random name",
    "Kullanıcı adımı değiştir": "Change my username", "Yeni kullanıcı adın": "Your new username", "3-20 karakter: harf, rakam, boşluk, nokta, tire. Bu adı herkes görür; gerçek adını yazmak zorunda değilsin.": "3-20 characters: letters, numbers, spaces, dots, hyphens. Everyone sees this name; you don't have to use your real one.",
    "Bu ad kullanılıyor, başka bir ad yaz.": "That nickname is taken. Try another one.", "Bu ad kullanılamaz, başka bir ad yaz.": "That name isn't allowed. Try another one.", "Ad 3-20 karakter olmalı; sadece harf, rakam, boşluk, nokta ve tire kullan.": "Use 3-20 characters: only letters, numbers, spaces, dots and hyphens.",
    "İşlem yapılamadı, tekrar dene.": "That didn't work. Try again.", "Günde en fazla {n} XP sayılır.": "Up to {n} XP counts per day.",
    "Giriş yapan herkes bu listeye otomatik girer. Diğer kullanıcılar listede kullanıcı adını, seçtiğin karakteri ya da yüklediğin fotoğrafı, sıranı ve haftalık XP'ni görür; adına basınca çalıştığın dili, seviyeni, ilerleme yüzdeni, gün serini, toplam XP'ni, bitirdiğin ders ve test sayısını ve aldığın sertifikaların dilini ve seviyesini de görür. Gerçek adın, e-postan, Google fotoğrafın ve sınav tarihin görünmez. Yüklediğin fotoğraf hesabında küçültülmüş olarak saklanır; başka bir resme geçince ya da hesabını silince silinir. Kullanıcı adını girişte sen seçersin, profilinden değiştirebilirsin.": "Everyone who signs in is added to this list automatically. On the list, other users see your username, the character you picked or the photo you uploaded, your rank and your weekly XP; when they tap your name they also see the language you study, your level, your progress, your streak, your total XP, how many lessons and tests you have finished, and the language and level of your certificates. Your real name, email, Google photo and exam date stay hidden. A photo you upload is stored in your account at a reduced size and deleted when you switch to another picture or delete your account. You choose the username when you sign in and can change it in your profile.",
    "Arkadaşlar": "Friends", "Diğer kullanıcılar seni kullanıcı adınla arayıp ya da listeden seçip arkadaşlık isteği gönderebilir; davet linkini verdiğin kişi de seni ekleyebilir. Arkadaşların diğer üyelerden farklı olarak bugün çalışıp çalışmadığını ve birlikte serinizi de görür. İstekler, arkadaşlıklar ve engellediklerin hesabında saklanır; istediğin an arkadaşlıktan çıkarabilir ya da engelleyebilirsin.": "Other users can search for your username or pick you from the list and send a friend request; anyone you give your invite link to can also add you. Unlike other members, your friends also see whether you studied today and your shared streak. Requests, friendships and blocks are stored in your account; you can remove or block someone at any time.",
    "Hesap": "Account", "Hesap açma çok yakında: giriş yapınca ilerlemen hesabına kaydedilecek ve telefonda, bilgisayarda aynı yerden devam edeceksin.": "Accounts are coming very soon: once you sign in, your progress will be saved to your account so you can continue on your phone or computer.", "Şimdilik ilerlemen bu cihazda saklanıyor.": "For now your progress is stored on this device.", "Hesaplar şu an kapalı. İlerlemen bu cihazda saklanıyor.": "Accounts are off right now. Your progress is stored on this device.",
    "Hesabına bağlanılıyor…": "Connecting to your account…", "Hesap servisine şu an ulaşılamıyor. İlerlemen bu cihazda saklanmaya devam ediyor.": "The account service can't be reached right now. Your progress is still stored on this device.",
    "Tekrar dene": "Try again", "Giriş yapıldı:": "Signed in:", "Son eşitleme başarısız oldu, bağlantı gelince tekrar denenecek.": "The last sync failed; it will retry when you're back online.",
    "Çıkış yap": "Sign out",
    "Giriş yaparsan ilerlemen hesabına kaydedilir; telefonda ve bilgisayarda aynı yerden devam edersin.": "Sign in and your progress is saved to your account, so you can pick up where you left off on your phone or computer.",
    "Google ile giriş yap": "Sign in with Google", "Giriş yapmadan da her şeyi kullanabilirsin; o zaman ilerlemen sadece bu cihazda kalır.": "You can use everything without signing in; your progress then stays on this device only.",
    "Gizlilik": "Privacy",
    "Hedefin ve ayarlar": "Your goal and settings", "Adın": "Your name", "Hedef sınav": "Target exam", "Sınav tarihi": "Exam date",
    "Kaydet": "Save", "Hesabına kayıtlı": "Saved to your account", "Bu cihazda": "On this device",
    "Profilin": "Your profile", "Profili düzenle": "Edit profile", "Vazgeç": "Cancel", "Profil resmi": "Profile picture", "Baş harflerim": "My initials", "Google fotoğrafım": "My Google photo", "Karakter {n}": "Character {n}", "Seçtiğin resim profilinde görünür; giriş yaptıysan diğer cihazlarında da.": "The picture you choose shows on your profile, and on your other devices if you are signed in.", "Profil resmini değiştir": "Change profile picture", "Ücretsiz · ilerlemen telefonda ve bilgisayarda aynı yerden devam eder": "Free · pick up where you left off on your phone or computer", "Giriş yapmadın · ilerlemen sadece bu cihazda": "Not signed in · progress on this device only", "Hedef: {e}": "Goal: {e}",
    "Hedef seçilmedi": "No goal chosen", "Sınava kalan": "Until your exam", "{n} gün": "{n} days", "Tarih geçti": "Date passed", "Eklenmedi": "Not set", "Tarih ekle": "Add date",
    "Teslim edilen bölüm": "Sections submitted", "{n} tam sınav": "{n} full exams", "Bu hafta": "This week", "Seri": "Streak", "gün üst üste": "days in a row",
    "Son deneme": "Last test", "Henüz yok": "None yet", "Modüllere göre hazırlık": "Readiness by module",
    "Hedef sınavını seç ya da bir deneme çöz; hazırlık burada görünür.": "Choose your target exam or take a test; your readiness shows up here.",
    "Her modülde son puanın. Çizgi geçme sınırını gösterir.": "Your latest score in each module. The line marks the pass mark.", "Henüz çözülmedi": "Not taken yet",
    "Puan gelişimi": "Score trend", "Modül seç": "Choose module", "Bu modülde henüz deneme yok. Bir deneme çözünce grafik burada çizilir.": "No tests in this module yet. The chart appears once you take one.",
    "{m} puanları: {v}": "{m} scores: {v}", "Puanlar 100 üzerinden. Kesikli çizgi: 60.": "Scores out of 100. Dashed line: 60.", "Zayıf noktaların": "Your weak spots",
    "Henüz yeterli veri yok. Okuma ya da dinleme bölümü teslim edince en çok zorlandığın soru tipleri burada görünür.": "Not enough data yet. Once you submit a reading or listening section, the question types you struggle with most appear here.",
    "Son denemelerinde en çok hata yaptığın soru tipleri.": "The question types you got wrong most in recent tests.", "{n} denemede öne çıktı": "Came up in {n} tests",
    "Son denemeler": "Recent tests", "Tüm geçmiş": "Full history", "modül": "modules", "Sınav": "Exam", "Gizlilik: hangi verileri saklıyoruz?": "Privacy: what data do we keep?",
    "Kaydedildi.": "Saved.",
    "Prova'yı hesap açmadan kullanabilirsin. Hesap açarsan aşağıdaki veriler saklanır.": "You can use Prova without an account. If you create one, the data below is stored.",
    "Hesap açmadan": "Without an account", "İlerlemen, cevapların ve geçmişin sadece bu cihazın tarayıcısında saklanır. Bize hiçbir şey gelmez.": "Your progress, answers and history are stored only in this device's browser. Nothing is sent to us.",
    "Google ile giriş yaparsan": "If you sign in with Google", "Prova'yı kullanmak için Google ile ya da e-postana gelen kodla giriş yaparsın. Aşağıdaki veriler saklanır.": "To use Prova you sign in with Google or with a code sent to your email. The data below is stored.", "Bu cihazda": "On this device", "İlerlemen hızlı açılsın ve internetsiz de çalışsın diye bir kopyası bu cihazın tarayıcısında da tutulur.": "A copy of your progress is also kept in this device's browser so it opens quickly and works offline.", "Hesabında": "In your account",
    "Saklananlar: e-posta adresin ve Google ile girdiysen Google hesabındaki adın; profil ayarların (hedef sınav, sınav tarihi, çalışma planın, site dili); denemelerdeki cevapların, yazdığın metinler, puanların ve geçmişin.": "What is stored: your email address and, if you signed in with Google, the name on your Google account; your profile settings (target exam, exam date, study plan, site language); your answers in tests, the texts you write, your scores and your history.",
    "Neden: Telefonda ve bilgisayarda aynı yerden devam edebilmen ve ilerlemeni profilinde görebilmen için. Hesabındaki bu verileri satmıyoruz, reklam için kullanmıyoruz, başkasıyla paylaşmıyoruz.": "Why: so you can continue where you left off on your phone or computer and see your progress in your profile. We don't sell this account data, use it for advertising or share it with anyone.",
    "Nerede": "Where", "Veriler Supabase'in Frankfurt (Almanya) sunucularında tutulur. Her kullanıcı sadece kendi verisine erişebilir; bu, veritabanı kurallarıyla sağlanır.": "Data is kept on Supabase servers in Frankfurt, Germany. Each user can access only their own data; database rules enforce this.",
    "Ziyaret ölçümü": "Visit statistics", "Siteye kaç kişi geldiğini, hangi ülkeden ve hangi sayfadan gelindiğini görmek için Google Analytics kullanıyoruz. Google bunun için çerez kullanır; ziyaret ettiğin sayfaları, cihaz ve tarayıcı türünü ve yaklaşık konumunu işler. Adını, e-postanı, cevaplarını ve puanlarını Google Analytics'e göndermeyiz, reklam özellikleri kapalıdır.": "We use Google Analytics to see how many people visit the site, from which countries, and which page or site they come from. Google uses cookies for this and processes the pages you visit, your device and browser type and your approximate location. We don't send your name, email, answers or scores to Google Analytics, and advertising features are off.", "Ölçülmek istemezsen tarayıcına Google'ın <a href=\"https://tools.google.com/dlpage/gaoptout\" target=\"_blank\" rel=\"noopener\">Analytics devre dışı bırakma eklentisini</a> kurabilir ya da çerezleri engelleyebilirsin.": "If you don't want to be measured, you can install Google's <a href=\"https://tools.google.com/dlpage/gaoptout\" target=\"_blank\" rel=\"noopener\">Analytics opt-out add-on</a> or block cookies in your browser.",
    "Senin hakların": "Your rights", "Verilerinin bir kopyasını almak ya da hesabını sildirmek için info@provaday.com adresine yaz. Hesabın silinince hesaptaki bütün verilerin kalıcı olarak silinir.": "To get a copy of your data or have your account deleted, write to info@provaday.com. When your account is deleted, all data in it is permanently deleted.",
    "Claude ile puanlama": "Scoring with Claude", "Site claude.ai içinde açıldığında yazma ve konuşma cevapların puanlanmak için Claude'a gönderilebilir. Bu sadece sen \"Claude ile puanla\" ya da partnerle konuşma düğmelerini kullanınca olur.": "When the site is opened inside claude.ai, your writing and speaking answers can be sent to Claude for scoring. This only happens when you use the \"Score with Claude\" or partner buttons.",
    "İletişim": "Contact", "Gizlilikle ilgili soruların ve verilerinle ilgili isteklerin için bize yaz:": "For privacy questions or requests about your data, write to us:",
    "Bu metin bilgilendirme amaçlıdır ve hukuki danışmanlık yerine geçmez.": "This text is for information and is not legal advice."
  });
})();
