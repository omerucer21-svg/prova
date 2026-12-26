/* Prova · kişisel çalışma planı. Kişi günde kaç dakika ve haftanın hangi günleri çalışacağını seçer; ana sayfada o günün dersleri görünür.
   Ayar st.profile.plan = { min, days: [1..7, pazartesi = 1] } içinde, günün listesi st.gun içinde durur ve hesapla eşitlenir.
   Kaçan gün borç olmaz: plan her gün kalınan dersten yeniden kurulur. Ders sırası app.js planSteps'ten gelir. Dışarıya açılan nesne: window.PROVA_CAL */
(function () {
  var MINS = [10, 15, 20, 30, 45], DAY = 864e5;
  if (window._add) window._add("en", {
    "Çalışma planın": "Your study plan", "Çalışma planını kur": "Set up your study plan", "Her gün sana hazır bir ders listesi çıkaralım. Bir gün kaçırırsan dersler birikmez, kaldığın yerden sürer.": "We'll prepare a lesson list for you each day. If you miss a day, lessons don't pile up; you pick up where you left off.",
    "Günde ne kadar?": "How long per day?", "Hangi günler?": "Which days?", "{n} dk": "{n} min", "Gün serin her gün sayılır. Bir günü boş bırakırsan o gün kısa bir tekrar seriyi korur.": "Your streak counts every day. If you leave a day off, a short review that day keeps it going.",
    "En az bir gün seç.": "Choose at least one day.", "Planı kaydet": "Save plan", "Şimdi değil": "Not now", "Vazgeç": "Cancel", "Planı değiştir": "Change plan", "Plan kur": "Set up plan",
    "Günde {m} dakika, haftada {d} gün": "{m} minutes a day, {d} days a week", "Bugün": "Today", "Bugünün dersleri": "Today's lessons", "Bugünkü planın tamam": "Today's plan is done", "Bugün dinlenme günün": "Today is a rest day",
    "Bugün için ders yok. Serini korumak istersen kısa bir ders yeter.": "No lessons planned today. One short lesson keeps your streak going if you want.", "Sıradaki derslere bir sonraki çalışma gününde devam edersin. İstersen bir ders daha yapabilirsin.": "You'll continue with the next lessons on your next study day. You can do one more now if you like.",
    "Başla": "Start", "Devam et": "Continue", "Bir ders daha": "One more lesson", "Yine de çalış": "Study anyway", "Tamamlandı": "Completed", "Sırada": "Up next", "Tekrar": "Review", "{n} kelime ve cümle": "{n} words and sentences", "Konu sonu testi": "Topic test",
    "Dilini seçince bugünün dersleri burada görünür.": "Choose your language and today's lessons will appear here.", "Dil seç": "Choose language", "{l} seviyesinin bütün konularını bitirdin.": "You've finished every topic at level {l}.", "Akademi'ye git": "Go to the Academy",
    "Bu tempoyla {l} için tahmini bitiş: {d}.": "At this pace you'll finish {l} around {d}.", "Sınavına kadar {l} derslerini bitirmek için çalıştığın günlerde yaklaşık {n} dakika gerekiyor.": "To finish the {l} lessons before your exam you need about {n} minutes on each study day.",
    "{n}: çalıştın": "{n}: studied", "{n}: çalışma günü": "{n}: study day", "{n}: boş gün": "{n}: day off", "Bu haftan": "Your week"
  });
  var css = document.createElement("style");
  css.textContent = "#bugun{padding-block:clamp(20px,3vw,34px)}.gun{background:var(--fill);border-radius:28px;padding:clamp(20px,3vw,34px);display:grid;gap:20px}.view[data-view=start] .gun{background:var(--paper)}.gunh{display:flex;flex-wrap:wrap;gap:14px 28px;justify-content:space-between;align-items:end}.gunh h2{font-size:clamp(32px,4vw,48px);margin:0}.gunh .eb{margin:0 0 6px}"
    + ".gunw{display:flex;gap:6px;list-style:none;margin:0;padding:0}.gunw li{display:grid;justify-items:center;gap:4px;font-size:13px;color:var(--mut);font-weight:600;min-width:34px}.gunw i{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--fill2)}.gunw li.off i{background:transparent;box-shadow:inset 0 0 0 2px var(--fill2)}.gunw li.ok i{background:var(--ok);color:var(--win)}.gunw li.now{color:var(--ink)}.gunw li.now:not(.ok) i{box-shadow:inset 0 0 0 3px var(--char)}.gunw svg{width:16px;height:16px}"
    + ".gunl{list-style:none;margin:0;padding:0;display:grid;gap:8px}.gunl li{display:flex;align-items:center;gap:14px;background:var(--win);border-radius:18px;padding:12px 16px;min-height:60px;box-sizing:border-box}.gunl .gn{width:34px;height:34px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--fill2);font-weight:700}.gunl li.ok .gn{background:var(--ok);color:var(--win)}.gunl li.now .gn{background:var(--char);color:var(--win)}.gunl svg{width:18px;height:18px}.gunl .gx{flex:1;min-width:0;display:grid;line-height:1.35}.gunl small{color:var(--mut);font-size:14px}.gunl b{overflow-wrap:anywhere}.gunl .btn{flex:none}"
    + ".gun .row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.gun .btn.gh{background:var(--win)}.gun .btn.gh:hover{background:var(--fill2)}.gun p{margin:0}.gunfr{display:inline-flex;align-items:center;min-height:44px;font-weight:600}"
    + ".cal fieldset{border:0;margin:20px 0 0;padding:0;min-width:0}.cal legend{font-weight:600;padding:0;margin-bottom:10px}.calo{display:flex;flex-wrap:wrap;gap:8px}.calo button{min-height:48px;min-width:52px;padding:0 14px;border:0;border-radius:999px;background:var(--fill);color:var(--ink);font:inherit;font-weight:600;cursor:pointer}.calo button:hover{background:var(--fill2)}.calo button[aria-pressed=true]{background:var(--char);color:var(--win)}.cal .calerr{color:var(--no);font-weight:600;margin-top:12px}.cal .calerr:empty{display:none}.cal .mut{margin-top:14px;font-size:15px}"
    + "@media(max-width:600px){.gunw{justify-content:space-between;width:100%}.gunh>div{width:100%}.gunl li{padding:12px}.gunl li.now{flex-wrap:wrap}.gunl li.now .btn{width:100%}}";
  document.head.appendChild(css);
  var P = function () { return window.PROVA; }, A = function () { return window.PROVA_ACC || {}; };
  var OK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function plan() { var p = (P().getState().profile || {}).plan; return p && p.min && p.days && p.days.length ? p : null; }
  function dow(t) { return (new Date(t).getDay() + 6) % 7 + 1; }
  function noon() { var d = new Date(); d.setHours(12, 0, 0, 0); return d.getTime(); }
  function plus(t, n) { var d = new Date(t); d.setDate(d.getDate() + n); return d.getTime(); }
  function wd(i, w) { try { return new Date(2024, 0, i, 12).toLocaleDateString(window.PROVA_LOCALE || "tr-TR", { weekday: w }); } catch (e) { return String(i); } } /* 1 Ocak 2024 pazartesi */
  function key(t) { var d = new Date(t), z = function (n) { return String(n).padStart(2, "0"); }; return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()); }

  /* Günün listesi bir kez kurulur; dersler bittikçe değişmez, sadece işaretlenir */
  function today(d, p) {
    var st = P().getState(), k = key(noon()), g = st.gun && st.gun.day === k ? st.gun : { day: k, t: Date.now(), d: {} }, x = g.d[d.id];
    if (!x || x.m !== p.min) {
      var due = P().planDue(d), rm = due ? Math.min(10, Math.max(3, Math.ceil(due * .4))) : 0, sum = rm, it = [], keep = x ? x.it.filter(function (i) { return P().planItem(d, i[0], i[1]).done; }) : [];
      keep.forEach(function (i) { sum += i[2]; });
      P().planSteps(d).some(function (s) { if (it.length + keep.length && sum + s.m > p.min + 2) return true; it.push([s.k, s.li, s.m]); sum += s.m; });
      x = { m: p.min, due: x ? x.due : due, it: keep.concat(it) };
      g.d[d.id] = x; st.gun = g; P().save();
    }
    return x;
  }
  function weekRow(p) {
    var t = noon(), n = dow(t), days = new Set(P().studyDays());
    return '<ul class="gunw" aria-label="' + _("Bu haftan") + '">' + [1, 2, 3, 4, 5, 6, 7].map(function (i) {
      var ok = days.has(key(plus(t, i - n))), pl = p.days.indexOf(i) >= 0;
      return '<li class="' + (ok ? "ok" : pl ? "" : "off") + (i === n ? " now" : "") + '"><i aria-hidden="true">' + (ok ? OK : "") + '</i><span aria-hidden="true">' + P().esc(wd(i, "short")) + '</span><span class="sr">' + (ok ? _("{n}: çalıştın", { n: wd(i, "long") }) : pl ? _("{n}: çalışma günü", { n: wd(i, "long") }) : _("{n}: boş gün", { n: wd(i, "long") })) + '</span></li>';
    }).join("") + '</ul>';
  }
  function pace(d, p) {
    var left = P().planSteps(d).reduce(function (a, s) { return a + s.m; }, 0), pr = P().getState().profile || {}, h = "", t0 = noon(); if (!left) return "";
    var end = plus(t0, Math.ceil(Math.ceil(left / p.min) * 7 / p.days.length));
    var ex = pr.examDate && pr.lang === d.lang && pr.level === d.level ? new Date(pr.examDate + "T12:00:00").getTime() : 0;
    if (ex > t0) {
      var n = 0; for (var i = 0, t = t0; t < ex && i < 1500; i++, t = plus(t, 1)) if (p.days.indexOf(dow(t)) >= 0) n++;
      var need = Math.ceil(left / Math.max(1, n) / 5) * 5; if (need > p.min) return '<p class="alert">' + _("Sınavına kadar {l} derslerini bitirmek için çalıştığın günlerde yaklaşık {n} dakika gerekiyor.", { l: d.level, n: need }) + '</p>';
    }
    try { h = new Date(end).toLocaleDateString(window.PROVA_LOCALE || "tr-TR", end - t0 > 300 * DAY ? { month: "long", year: "numeric" } : { day: "numeric", month: "long" }); } catch (e) { return ""; }
    return '<p class="mut">' + _("Bu tempoyla {l} için tahmini bitiş: {d}.", { l: d.level, d: h }) + '</p>';
  }
  function html() {
    var p = plan(), X = P(), lg = X.studyLang(), d = lg && X.deckFor(lg), fr = window.PROVA_FR ? window.PROVA_FR.incoming() : 0, h;
    var frl = fr ? '<a class="gunfr" href="#profil">' + window.PROVA_FR.count(fr) + '</a>' : '', head = function (eb, t, extra) { return '<div class="gun"><div class="gunh"><div><p class="eb">' + eb + '</p><h2 id="gunh">' + t + '</h2></div>' + (extra || "") + '</div>'; };
    if (!p) return head(_("Bugün"), _("Çalışma planını kur")) + '<p class="lead">' + _("Her gün sana hazır bir ders listesi çıkaralım. Bir gün kaçırırsan dersler birikmez, kaldığın yerden sürer.") + '</p><div class="row"><button class="btn" type="button" data-cal="edit">' + _("Plan kur") + '</button>' + frl + '</div></div>';
    var edit = '<button class="btn gh" type="button" data-cal="edit">' + _("Planı değiştir") + '</button>';
    if (!d) return head(_("Bugün"), _("Bugünün dersleri"), weekRow(p)) + '<p class="lead">' + _("Dilini seçince bugünün dersleri burada görünür.") + '</p><div class="row"><button class="btn" type="button" data-act="lpickopen" data-need="kel">' + _("Dil seç") + '</button>' + edit + frl + '</div></div>';
    var eb = X.esc(X.LANGS[lg].name) + " " + X.esc(d.level) + " · " + _("Günde {m} dakika, haftada {d} gün", { m: p.min, d: p.days.length }), go = function (t, gh) { return '<button class="btn' + (gh ? " gh" : "") + '" type="button" data-cal="go">' + t + '</button>'; };
    var left = X.planSteps(d).length;
    var x = today(d, p), its = x.it.map(function (i) { return Object.assign({ m: i[2] }, X.planItem(d, i[0], i[1])); });
    if (x.due) its.unshift({ rev: 1, name: _("Tekrar"), topic: _("{n} kelime ve cümle", { n: Math.min(x.due, 25) }), m: Math.min(10, Math.max(3, Math.ceil(x.due * .4))), done: X.planDue(d) <= Math.max(0, x.due - 20) });
    var all = its.every(function (i) { return i.done; });
    if (!left && all) return head(eb, _("{l} seviyesinin bütün konularını bitirdin.", { l: X.esc(d.level) }), weekRow(p)) + '<div class="row">' + go(_("Akademi'ye git")) + edit + frl + '</div></div>';
    if (p.days.indexOf(dow(noon())) < 0 && !its.some(function (i) { return i.done; })) return head(eb, _("Bugün dinlenme günün"), weekRow(p)) + '<p class="lead">' + _("Bugün için ders yok. Serini korumak istersen kısa bir ders yeter.") + '</p><div class="row">' + go(_("Yine de çalış")) + edit + frl + '</div></div>';
    var first = its.findIndex(function (i) { return !i.done; }), any = its.some(function (i) { return i.done; });
    h = head(eb, all ? _("Bugünkü planın tamam") : _("Bugünün dersleri"), weekRow(p)) + '<ol class="gunl">' + its.map(function (i, n) {
      return '<li class="' + (i.done ? "ok" : n === first ? "now" : "") + '"><span class="gn" aria-hidden="true">' + (i.done ? OK : n + 1) + '</span><span class="gx"><b>' + i.name + '</b><small>' + X.esc(i.topic) + " · " + (i.done ? _("Tamamlandı") : _("{n} dk", { n: i.m })) + '</small></span>'
        + (n === first ? '<button class="btn" type="button" data-cal="' + (i.rev ? "rev" : "go") + '">' + (any ? _("Devam et") : _("Başla")) + '</button>' : '') + '</li>';
    }).join("") + '</ol>';
    if (all) h += '<p>' + _("Sıradaki derslere bir sonraki çalışma gününde devam edersin. İstersen bir ders daha yapabilirsin.") + '</p>';
    return h + pace(d, p) + '<div class="row">' + (all && left ? go(_("Bir ders daha"), true) : '') + edit + frl + '</div></div>';
  }
  /* Eşitleme bitmeden liste kurulmaz: başka cihazda biten dersler yanlışlıkla bugüne yazılmasın */
  function ready() { var a = A(); return !!P() && (!a.enabled || a.status === "in"); }
  function draw() { var el = document.getElementById("bugun"); if (!el || !P()) return; var ok = ready(); el.hidden = !ok; if (ok) { var n = html(); if (el._h !== n) { el._h = n; el.innerHTML = n; } } }
  function box() { return ready() ? '<section aria-labelledby="gunh">' + html() + '</section>' : ""; }
  function need() { return ready() && !plan() && !(P().getState().profile || {}).planAsk; }
  function store(v) { var st = P().getState(); st.profile = Object.assign({}, st.profile || {}, v, { updatedAt: Date.now() }); P().save(); P().rerender(); }

  function setup(after) {
    var p = plan(), min = p ? p.min : 15, days = p ? p.days.slice() : [1, 2, 3, 4, 5, 6, 7], d = document.createElement("dialog"), ended = false;
    d.className = "prepw cal"; d.setAttribute("aria-labelledby", "calh");
    d.innerHTML = '<h2 id="calh">' + (p ? _("Çalışma planın") : _("Çalışma planını kur")) + '</h2><p>' + _("Her gün sana hazır bir ders listesi çıkaralım. Bir gün kaçırırsan dersler birikmez, kaldığın yerden sürer.") + '</p>'
      + '<fieldset><legend>' + _("Günde ne kadar?") + '</legend><div class="calo">' + MINS.map(function (m) { return '<button type="button" data-m="' + m + '" aria-pressed="' + (m === min) + '">' + _("{n} dk", { n: m }) + '</button>'; }).join("") + '</div></fieldset>'
      + '<fieldset><legend>' + _("Hangi günler?") + '</legend><div class="calo">' + [1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<button type="button" data-d="' + i + '" aria-pressed="' + (days.indexOf(i) >= 0) + '" aria-label="' + wd(i, "long") + '">' + wd(i, "short") + '</button>'; }).join("") + '</div></fieldset>'
      + '<p class="mut">' + _("Gün serin her gün sayılır. Bir günü boş bırakırsan o gün kısa bir tekrar seriyi korur.") + '</p><p class="calerr" role="alert"></p><div class="prepb"><button class="btn" type="button" data-s="1">' + _("Planı kaydet") + '</button><button class="btn gh" type="button" data-s="0">' + (p ? _("Vazgeç") : _("Şimdi değil")) + '</button></div>';
    var end = function (v) { if (ended) return; ended = true; if (d.open) d.close(); d.remove(); if (v) store(v); else if (!p) store({ planAsk: 1 }); if (after) after(); };
    d.addEventListener("close", function () { end(); });
    d.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.m) { min = +b.dataset.m; d.querySelectorAll("[data-m]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); }
      else if (b.dataset.d) { var i = +b.dataset.d, k = days.indexOf(i); if (k < 0) days.push(i); else days.splice(k, 1); b.setAttribute("aria-pressed", String(k < 0)); d.querySelector(".calerr").textContent = ""; }
      else if (b.dataset.s === "1") { if (!days.length) { d.querySelector(".calerr").textContent = _("En az bir gün seç."); return; } end({ plan: { min: min, days: days.sort() }, planAsk: 1 }); }
      else if (b.dataset.s) end();
    });
    document.body.appendChild(d); d.showModal(); d.querySelector('[data-m][aria-pressed=true]').focus();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-cal]"); if (!b) return;
    if (b.dataset.cal === "edit") { setup(); return; }
    var lg = P().studyLang(), d = lg && P().deckFor(lg); if (!d) return;
    if (b.dataset.cal === "rev") P().planReview(d.id); else P().goLesson(lg);
  });
  window.PROVA_CAL = { draw: draw, box: box, need: need, setup: setup };
})();
