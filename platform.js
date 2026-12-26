/* Prova · cihaz uyumu (iPhone, iPad, Mac, Android, Windows). Dışarıya açılan nesne: window.PROVA_PLT
   - uygulama içi tarayıcı (Instagram, LinkedIn vb.): Google orada girişe izin vermez, gerçek tarayıcıya yönlendirilir
   - ses seçimi: Apple cihazlardaki şaka/robot sesleri ayıklanır
   - dinleme sırasında telefon ekranı kapanmaz
   - kurulum bölümünde kişinin kendi cihazı en üstte durur */
(function () {
  var N = navigator, UA = N.userAgent || "";
  var ios = /iPad|iPhone|iPod/.test(UA) || (N.platform === "MacIntel" && N.maxTouchPoints > 1);
  var android = /Android/i.test(UA), mac = !ios && /Macintosh|Mac OS X/.test(UA), win = /Windows/.test(UA);
  var installed = N.standalone === true || !!(window.matchMedia && matchMedia("(display-mode: standalone)").matches);
  var inapp = !installed && (/Instagram|FBAN|FBAV|FB_IAB|LinkedInApp|TikTok|musical_ly|Bytedance|Twitter for|Snapchat|Pinterest\/|\bLine\//i.test(UA) || (android && /; wv\)/.test(UA)));

  if (window._add) window._add("en", {
    "Giriş için tarayıcıda aç": "Open in your browser to sign in",
    "Google, uygulamaların içindeki tarayıcıda girişe izin vermiyor. Prova'yı {b} açınca giriş çalışır.": "Google doesn't allow sign-in inside another app's browser. Open Prova in {b} and it will work.",
    "Safari'de": "Safari", "Chrome'da": "Chrome",
    "Ekranın köşesindeki üç noktaya dokun, sonra tarayıcıda aç seçeneğini seç. Ya da adresi kopyalayıp tarayıcına yapıştır.": "Tap the three dots in the corner of the screen and choose to open in your browser. Or copy the address and paste it into your browser.",
    "Chrome'da aç": "Open in Chrome", "Adresi kopyala": "Copy the address", "Kapat": "Close",
    "Adres kopyalandı.": "Address copied.", "Kopyalanamadı. Adres: provaday.com": "Couldn't copy. The address is provaday.com",
    "Mac (Safari)": "Mac (Safari)", "Safari'de aç, üstteki menüden": "Open it in Safari and, in the menu at the top, choose", "Dosya › Dock'a Ekle": "File › Add to Dock", "'yi seç.": ".",
    "Safari'de aç, Paylaş'a dokun (görünmüyorsa önce üç noktaya), sonra": "Open it in Safari, tap Share (if you don't see it, tap the three dots first), then choose",
    "Windows ve diğer bilgisayarlar": "Windows and other computers"
  });

  /* Kaliteli olmayan Apple sesleri: başka ses varsa hiç kullanılmaz */
  var ODD = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|eddy|flo|fred|good news|grandma|grandpa|hysterical|jester|junior|kathy|organ|pipe organ|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox)(?=$|[\s(])/i;
  function voices(list) { var g = list.filter(function (v) { return !ODD.test(v.name); }); return g.length ? g : list; }

  /* Ekran kilidi: dinleme çalarken telefon uykuya geçerse iPhone sesi keser */
  var lock = null, want = 0;
  function wake(on) {
    want = Math.max(0, want + (on ? 1 : -1));
    if (!N.wakeLock) return;
    if (want && !lock) {
      lock = N.wakeLock.request("screen").then(function (l) { l.addEventListener("release", function () { lock = null; }); if (!want) l.release(); return l; }).catch(function () { lock = null; });
    } else if (!want && lock) { lock.then(function (l) { if (l && !want) l.release().catch(function () {}); }); }
  }

  function openOut() {
    var old = document.getElementById("pltout"); if (old) old.remove();
    var url = "https://provaday.com/", d = document.createElement("dialog"); d.id = "pltout"; d.className = "prepw"; d.setAttribute("aria-labelledby", "plth");
    d.innerHTML = '<h2 id="plth"></h2><p></p><p class="prepp mut"></p><p role="status"></p><div class="prepb"></div>';
    var p = d.querySelectorAll("p"), b = d.querySelector(".prepb");
    d.querySelector("h2").textContent = _("Giriş için tarayıcıda aç");
    p[0].textContent = _("Google, uygulamaların içindeki tarayıcıda girişe izin vermiyor. Prova'yı {b} açınca giriş çalışır.", { b: _(android ? "Chrome'da" : "Safari'de") });
    p[1].textContent = _("Ekranın köşesindeki üç noktaya dokun, sonra tarayıcıda aç seçeneğini seç. Ya da adresi kopyalayıp tarayıcına yapıştır.");
    if (android) {
      var a = document.createElement("a"); a.className = "btn"; a.textContent = _("Chrome'da aç");
      a.href = "intent://provaday.com/#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=" + encodeURIComponent(url) + ";end"; b.appendChild(a);
    }
    var c = document.createElement("button"); c.type = "button"; c.className = "btn" + (android ? " gh" : ""); c.textContent = _("Adresi kopyala"); b.appendChild(c);
    c.onclick = function () {
      var r; try { r = N.clipboard.writeText(url); } catch (e) { r = Promise.reject(e); }
      Promise.resolve(r).then(function () { p[2].textContent = _("Adres kopyalandı."); }, function () { p[2].textContent = _("Kopyalanamadı. Adres: provaday.com"); });
    };
    var x = document.createElement("button"); x.type = "button"; x.className = "btn gh"; x.textContent = _("Kapat"); x.onclick = function () { d.close(); }; b.appendChild(x);
    d.addEventListener("close", function () { d.remove(); });
    document.body.appendChild(d); if (d.showModal) d.showModal(); else d.setAttribute("open", "");
  }

  /* Kurulum bölümü: kişinin cihazı ilk sırada */
  var me = ios ? "ios" : android ? "android" : mac ? "mac" : "pc", row = document.querySelector('.kur [data-os="' + me + '"]');
  if (row) row.parentNode.prepend(row);

  window.PROVA_PLT = { ios: ios, android: android, mac: mac, win: win, installed: installed, inapp: inapp, voices: voices, wake: wake, openOut: openOut };
})();
