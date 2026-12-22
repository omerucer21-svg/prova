/* Prova · günlük hatırlatma (tarayıcı bildirimi). Profil ayarlarından (Profili düzenle) bir kez açılır; isteğe bağlıdır.
   Bildirimi supabase/functions/hatirlat gönderir, sw.js gösterir. Dışarıya açılan nesne: window.PROVA_PUSH */
(function () {
  var KEY = "prova.push", ST = { on: false, busy: false, err: "", checked: false };
  var A = function () { return window.PROVA_ACC || {}; };
  var ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var can = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  /* Saat "SS:DD" olarak tutulur */
  function time(v) { return /^([01]\d|2[0-3]):[0-5]\d$/.test(v || "") ? v : ""; }
  function saved() { var v = ""; try { v = localStorage.getItem(KEY) || ""; } catch (e) {} return time(v) || (/^\d\d?$/.test(v) && time(v.padStart(2, "0") + ":00")) || "19:00"; }
  function keep(t) { try { localStorage.setItem(KEY, t); } catch (e) {} }
  /* "" hiç açılmadı, "1" açılsın, "0" kişi kapattı */
  function want(v) { try { if (v) localStorage.setItem(KEY + ".on", v); return localStorage.getItem(KEY + ".on") || ""; } catch (e) { return v || "1"; } }
  function reg() { return navigator.serviceWorker.getRegistration().then(function (r) { if (!r) throw new Error("no sw"); return navigator.serviceWorker.ready; }); }
  function bytes(s) { var b = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function draw() { var el = document.getElementById("phat"); if (el) el.innerHTML = inner(); }
  function send(sub, h) {
    var j = sub.toJSON(), tz = "Europe/Istanbul"; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || tz; } catch (e) {}
    return A().push("save", { ep: j.endpoint, k: j.keys.p256dh, a: j.keys.auth, h: +h.slice(0, 2), m: +h.slice(3), z: tz, l: document.documentElement.lang === "tr" || !window.PROVA_LOCALE || /^tr/.test(window.PROVA_LOCALE) ? "tr" : "en" });
  }
  function run(p) { ST.busy = true; ST.err = ""; draw(); return p.catch(function () { ST.err = ST.err || _("İşlem yapılamadı, tekrar dene."); }).then(function () { ST.busy = false; draw(); }); }
  function on(h) {
    keep(h); want("1");
    /* izin penceresi doğrudan dokunuşla açılmalı, araya başka istek girmesin */
    return run(Promise.resolve(Notification.requestPermission()).then(function (p) {
      if (p !== "granted") { ST.err = _("Bildirim izni verilmedi. Tarayıcı ayarlarından bu siteye izin verip tekrar dene."); throw new Error("denied"); }
      return Promise.all([reg(), A().push("key")]);
    }).then(function (x) {
      if (!x[1]) throw new Error("key");
      return x[0].pushManager.getSubscription().then(function (s) { return s || x[0].pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(x[1]) }); });
    }).then(function (s) { return send(s, h); }).then(function () { ST.on = true; }));
  }
  function off() {
    want("0");
    return run(reg().then(function (r) { return r.pushManager.getSubscription(); }).then(function (s) {
      if (!s) return; return A().push("off", { ep: s.endpoint }).then(function () { return s.unsubscribe(); });
    }).then(function () { ST.on = false; }));
  }
  function out() { return ST.on ? Promise.race([off(), new Promise(function (r) { setTimeout(r, 3000); })]) : Promise.resolve(); }
  /* Açıksa kaydı tazele: hesap değiştiyse ya da başka ülkeye gidildiyse saat doğru kalsın */
  function check() {
    if (ST.checked || !can || A().status !== "in" || !A().push) return; ST.checked = true;
    if (Notification.permission !== "granted") return;
    reg().then(function (r) { return r.pushManager.getSubscription(); }).then(function (s) { if (!s) return want() === "1" ? on(saved()) : null; return send(s, saved()).then(function () { ST.on = true; draw(); }); }).catch(function () {});
  }
  function inner() {
    var h = '<h3>' + _("Günlük hatırlatma") + '</h3>';
    if (!can) return h + '<p>' + (ios ? _("iPhone ve iPad'de bildirim için önce Prova'yı ana ekrana ekle: Safari'de Paylaş, sonra Ana Ekrana Ekle. Oradan açınca hatırlatmayı burada açabilirsin.") : _("Bu tarayıcı bildirim göndermeyi desteklemiyor. Chrome, Edge ya da Safari'de dene.")) + '</p>';
    var cur = saved();
    h += '<p>' + _("O gün hiç çalışmadıysan seçtiğin saatte bu cihaza bir bildirim gelir. Çalıştıysan gelmez, siteye birkaç gün girmezsen seyrekleşir.") + '</p>'
      + '<label class="phl">' + _("Saat") + '<input type="time" id="phour" required value="' + cur + '"' + (ST.busy ? " disabled" : "") + '></label>'
      + '<div class="row"><button class="btn' + (ST.on ? ' gh' : '') + '" type="button" data-push="' + (ST.on ? "off" : "on") + '"' + (ST.busy ? " disabled" : "") + '>' + (ST.on ? _("Hatırlatmayı kapat") : _("Hatırlatmayı aç")) + '</button></div>'
      + '<p class="mut" role="status">' + (ST.err || (ST.on ? _("Açık: saat {t}", { t: cur }) : "")) + '</p>';
    return h;
  }
  function box() { if (A().status !== "in" || !A().push) return ""; return '<div class="card" id="phat" style="margin-top:14px">' + inner() + '</div>'; }
  /* Ders bitince hatırlatma kendiliğinden açılır (19:00 ya da seçili saat). Tarayıcının izin penceresi zorunludur,
     bir kez çıkar; kişi kapattıysa bir daha açılmaz. İzin dokunuşla istenmeli, dokunuş geçtiyse sonraki beklenir. */
  function auto() {
    if (!can || ST.on || ST.busy || want() || A().status !== "in" || !A().push || Notification.permission !== "default") return;
    var ua = navigator.userActivation;
    if (ua && !ua.isActive) { document.removeEventListener("click", auto); document.addEventListener("click", auto, { once: true }); return; }
    on(saved());
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-push]"); if (!b) return;
    if (b.dataset.push === "on") on(time(document.getElementById("phour").value) || saved()); else off();
  });
  /* Klavyeyle yazarken her rakamda değil, seçim bitince kaydet; kutu yeniden çizilmez ki yazarken odak kaybolmasın */
  var wait = null;
  document.addEventListener("change", function (e) {
    if (e.target.id !== "phour") return; var t = time(e.target.value); if (!t) return; keep(t);
    if (!ST.on) return; clearTimeout(wait);
    wait = setTimeout(function () {
      var say = function (x) { var p = document.querySelector("#phat [role=status]"); if (p) p.textContent = x; };
      reg().then(function (r) { return r.pushManager.getSubscription(); }).then(function (s) { if (!s) { ST.on = false; draw(); return; } return send(s, t).then(function () { ST.err = ""; say(_("Açık: saat {t}", { t: t })); }); })
        .catch(function () { say(_("İşlem yapılamadı, tekrar dene.")); });
    }, 900);
  });
  if (A().on) A().on(function () { if (A().status === "out") { ST.on = false; ST.checked = false; } else check(); });
  window.PROVA_PUSH = { box: box, auto: auto, out: out, check: check };

  if (window._add) window._add("en", {
    "Günlük hatırlatma": "Daily reminder",
    "iPhone ve iPad'de bildirim için önce Prova'yı ana ekrana ekle: Safari'de Paylaş, sonra Ana Ekrana Ekle. Oradan açınca hatırlatmayı burada açabilirsin.": "On iPhone and iPad, first add Prova to your Home Screen: in Safari tap Share, then Add to Home Screen. Open it from there and you can turn the reminder on here.",
    "Bu tarayıcı bildirim göndermeyi desteklemiyor. Chrome, Edge ya da Safari'de dene.": "This browser doesn't support notifications. Try Chrome, Edge or Safari.",
    "O gün hiç çalışmadıysan seçtiğin saatte bu cihaza bir bildirim gelir. Çalıştıysan gelmez, siteye birkaç gün girmezsen seyrekleşir.": "If you haven't studied at all that day, this device gets a notification at the time you pick. If you have, it doesn't, and it comes less often if you stay away for a few days.",
    "Saat": "Time", "Hatırlatmayı aç": "Turn on the reminder", "Hatırlatmayı kapat": "Turn off the reminder", "Açık: saat {t}": "On: at {t}",
    "Bildirim izni verilmedi. Tarayıcı ayarlarından bu siteye izin verip tekrar dene.": "Notifications weren't allowed. Allow them for this site in your browser settings and try again.",
    "Hatırlatma": "Reminder",
    "Bildirime izin verirsen ders bitince günlük hatırlatma açılır. Tarayıcının verdiği bildirim adresi, seçtiğin saat, saat dilimin, dilin ve siteyi son açtığın zaman hesabında saklanır; bunlar ve çalışma kayıtların (çalıştığın günler, zayıf kelime sayın) hatırlatmayı göndermek ve metnini seçmek için kullanılır. Kapatınca ya da hesabını silince silinir.": "If you allow notifications, the daily reminder turns on when you finish a lesson. The notification address given by your browser, the time you pick, your time zone, your language and when you last opened the site are stored in your account; these and your study records (days studied, number of weak words) are used to send the reminder and choose its text. They are deleted when you turn it off or delete your account."
  });
})();
