/* Prova · ücretsiz / premium ayrımı.
   Ayar config.js içinde (PROVA_PREMIUM). acik: true iken herkes her şeyi kullanır, premium bölümlerde sadece "şu an ücretsiz" yazar.
   acik: false yapılınca premium bölümler yalnız üyeliği olanlara açılır (üyelik: Supabase, memberships tablosu; kullanıcı kendisi yazamaz).
   DİKKAT: Bu yalnızca ekran kilididir. Ders ve deneme dosyaları sitede herkese açık durur; satıştan önce premium içerik
   sunucudan, üyelik kontrolüyle verilmelidir.
   Dışarıya açılan nesne: window.PROVA_PLAN */
(function () {
  var C = window.PROVA_PREMIUM || { acik: true }, FD = C.ucretsizSeviye || ["A1"], FS = C.ucretsizDeneme || [];
  if (window._add) {
    window._add("en", {
      "Premium · şu an ücretsiz": "Premium · free for now", "Premium": "Premium", "Premium bölüm": "Premium section", "Üyelik: Premium": "Membership: Premium",
      "Premium bölümler şu an herkese ücretsiz": "Premium sections are free for everyone for now",
      "Bu bölüm Premium üyelikle açılıyor": "This section opens with a Premium membership",
      "Her dilde A1 Akademi ve bir deneme ücretsizdir. Diğer seviyeler ve denemeler Premium üyelikle açılır. Kayıtlı ilerlemen silinmez.": "The A1 Academy and one mock exam are free in every language. Other levels and mock exams open with a Premium membership. Your saved progress is not deleted.",
      "Ücretsiz derslere git": "Go to the free lessons"
    });
  }
  function acc() { return window.PROVA_ACC || {}; }
  /* undefined: üyelik henüz okunmadı ya da okunamadı; null: üyelik yok */
  function member() { var m = acc().member; return m === undefined ? undefined : !!(m && (!m.until || new Date(m.until).getTime() > Date.now())); }
  var P = window.PROVA_PLAN = {
    open: C.acik !== false,
    member: member,
    deck: function (d) { return !!d && FD.indexOf(d.level) < 0; },
    set: function (s) { return !!s && FS.indexOf(s.id) < 0; },
    /* x premium mu ve bu kişiye kapalı mı? Üyelik okunamadıysa ödeyen kişi dışarıda kalmasın diye açık bırakılır. */
    blocked: function (premium) { return premium && !P.open && member() === false; },
    tag: function (premium) { return !premium ? "" : '<span class="pill prem">' + (P.open ? _("Premium · şu an ücretsiz") : _("Premium")) + '</span>'; },
    chip: function () { return P.open ? '<span class="pill">' + _("Premium bölümler şu an herkese ücretsiz") + '</span>' : member() ? '<span class="pill">' + _("Üyelik: Premium") + '</span>' : ""; },
    wall: function (href) {
      return '<p class="eb">' + _("Premium bölüm") + '</p><h1>' + _("Bu bölüm Premium üyelikle açılıyor") + '</h1><p class="lead">'
        + _("Her dilde A1 Akademi ve bir deneme ücretsizdir. Diğer seviyeler ve denemeler Premium üyelikle açılır. Kayıtlı ilerlemen silinmez.")
        + '</p><p style="margin-top:20px"><a class="btn" href="' + href + '">' + _("Ücretsiz derslere git") + '</a></p>';
    }
  };
})();
