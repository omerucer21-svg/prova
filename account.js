/* Prova · hesap ve eşitleme (Supabase).
   Giriş Google ile ya da e-postaya gelen kodla (eposta.js) yapılır. Giriş yapılınca cihazdaki ilerleme hesaptakiyle birleştirilir, sonra her kayıtta
   (kısa bir gecikmeyle) hesaba yazılır. İnternet yoksa site cihazda çalışmaya devam eder, bağlantı gelince yeniden dener.
   Dışarıya açılan nesne: window.PROVA_ACC */
(function () {
  var CFG = window.PROVA_SUPABASE || {};
  var ACC = window.PROVA_ACC = {
    enabled: !!(CFG.url && CFG.anonKey) || !!window.PROVA_SB_MOCK,
    providers: CFG.providers || ["google"],
    status: "off", user: null, error: null, lastSync: null, dirty: false, isAdmin: false
  };
  var sb = null, timer = null, busy = false, lastProfile = "", stamp = null, listeners = []; /* stamp: hesaptaki kopyanın bu sekmenin bildiği son updated_at değeri */
  function emit() { listeners.forEach(function (f) { try { f(ACC); } catch (e) {} }); }
  function msg(e) { return String((e && (e.message || e.error_description || e.code)) || e || "error").slice(0, 160); }
  ACC.on = function (f) { listeners.push(f); };

  function loadLib() {
    if (window.supabase && window.supabase.createClient) return Promise.resolve();
    return new Promise(function (res, rej) {
      var s = document.createElement("script"); s.src = "vendor/supabase.js"; s.async = true;
      s.onload = function () { res(); }; s.onerror = function () { rej(new Error("library")); };
      document.head.appendChild(s);
    });
  }
  function cleanUrl() {
    if (/[?&](code|error)=/.test(location.search)) history.replaceState(null, "", location.pathname + location.hash);
  }

  ACC.init = function () {
    if (!ACC.enabled || sb) return Promise.resolve();
    ACC.status = "loading"; emit();
    return (window.PROVA_SB_MOCK ? Promise.resolve() : loadLib()).then(function () {
      sb = window.PROVA_SB_MOCK || window.supabase.createClient(CFG.url, CFG.anonKey, {
        auth: { flowType: "pkce", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: "prova.auth" }
      });
      sb.auth.onAuthStateChange(function (ev, session) { setTimeout(function () { onSession(session); }, 0); });
      return sb.auth.getSession();
    }).then(function (r) {
      return onSession(r && r.data && r.data.session);
    }).catch(function (e) {
      ACC.status = "error"; ACC.error = msg(e); emit();
    });
  };

  function onSession(session) {
    var u = (session && session.user) || null;
    var same = (u && u.id) === (ACC.user && ACC.user.id);
    if (same && ACC.status !== "loading") return Promise.resolve();
    ACC.user = u; stamp = null; ACC.member = undefined;
    if (!u) { ACC.status = "out"; ACC.isAdmin = false; lastProfile = ""; cleanUrl(); emit(); return Promise.resolve(); }
    ACC.status = "syncing"; emit();
    return pullAndMerge().then(function () {
      ACC.status = "in"; ACC.error = null;
    }).catch(function (e) {
      ACC.status = "in"; ACC.error = msg(e); ACC.dirty = true;
    }).then(function () {
      cleanUrl(); emit();
      var next = null; try { next = sessionStorage.getItem("prova.afterLogin"); sessionStorage.removeItem("prova.afterLogin"); } catch (e) {}
      if (next && location.hash !== next) location.hash = next;
      checkAdmin(); loadMember();
      return push();
    });
  }

  /* İki kopyayı birleştir: geçmiş birleşir (aynı kayıt bir kez), her deneme seti için en son dokunulan kopya kalır,
     profil ayarlarında en son değiştirilen kalır. */
  function touch(s) {
    if (!s) return 0;
    var t = s.touched || 0;
    Object.keys(s.run || {}).forEach(function (k) { var r = s.run[k] || {}; t = Math.max(t, r.start || 0, r.end || 0); });
    if (s.full) t = Math.max(t, s.full.start || 0, s.full.end || 0);
    return t;
  }
  function hkey(h) { return h.ts + "|" + h.set + "|" + h.m; }
  /* Kelime ilerlemesi (#k- sayfası): kelime kutularında büyük olan kalır; biten dersler ve geçilen konu testleri
     iki kopyadan birleşir; tekrar listesi ve son test sonucu en son çalışılan kopyadan gelir. */
  function copy(x) { return JSON.parse(JSON.stringify(x)); }
  /* Silinen ilerleme: sil = { deste: silinme zamanı }. Başka cihazda kalmış, silmeden önceki bir kopya o desteyi geri getiremez;
     silme damgası eski olan kopyadan o destenin ilerlemesi atılır, kazanılmış sertifika kalır. */
  function silOf(a, b) {
    var x = (a && a.sil) || {}, y = (b && b.sil) || {}, o = {}, n = 0;
    Object.keys(x).concat(Object.keys(y)).forEach(function (d) { o[d] = Math.max(x[d] || 0, y[d] || 0); n++; });
    return n ? o : null;
  }
  function eski(x, sil) { return Object.keys(sil || {}).filter(function (d) { return ((x && x.sil && x.sil[d]) || 0) < sil[d]; }); }
  function silKel(k, sil) {
    var ds = eski(k, sil); if (!k || !ds.length) return k;
    k = Object.assign({}, k, { decks: Object.assign({}, k.decks) });
    ds.forEach(function (d) { var c = (k.decks[d] || {}).cert; if (c) k.decks[d] = { cert: copy(c), les: {}, tst: {}, rev: {} }; else delete k.decks[d]; });
    return k;
  }
  function silWords(w, k, sil) {
    var ds = eski(k, sil); if (!w || !ds.length) return w;
    w = Object.assign({}, w); ds.forEach(function (d) { delete w[d]; }); return w;
  }
  function silDers(x, sil) {
    var ds = eski(x, sil); if (!x || !ds.length) return x;
    x = Object.assign({}, x);
    ["t", "ex", "rev", "txt"].forEach(function (f) {
      if (!x[f]) return; var o = {};
      Object.keys(x[f]).forEach(function (k) { if (!ds.some(function (d) { return k.indexOf(d + "-") === 0 || k.indexOf(d + "/") === 0 || k.indexOf("e" + d) === 0; })) o[k] = x[f][k]; });
      x[f] = o;
    });
    return x;
  }
  function mergeWords(a, b) {
    a = a || {}; b = b || {}; var out = {};
    Object.keys(a).concat(Object.keys(b)).forEach(function (d) {
      var x = a[d] || {}, y = b[d] || {}, o = out[d] = out[d] || {};
      Object.keys(x).concat(Object.keys(y)).forEach(function (k) { o[k] = Math.max(x[k] || 0, y[k] || 0); });
    });
    return out;
  }
  function mergeKel(a, b) {
    if (!a || !b) return copy(a || b || {});
    var sil = silOf(a, b); a = silKel(a, sil); b = silKel(b, sil);
    var out = { days: {}, decks: {} }; if (sil) out.sil = sil;
    var ad = a.decks || {}, bd = b.decks || {};
    [a.days || {}, b.days || {}].forEach(function (d) { Object.keys(d).forEach(function (k) { out.days[k] = Math.max(out.days[k] || 0, d[k] || 0); }); });
    Object.keys(ad).concat(Object.keys(bd)).forEach(function (id) {
      if (out.decks[id]) return;
      var x = ad[id], y = bd[id];
      if (!x || !y) { out.decks[id] = copy(x || y); return; }
      var newer = (x.t || 0) >= (y.t || 0) ? x : y, older = newer === x ? y : x, o = copy(newer);
      o.les = o.les || {}; o.tst = o.tst || {};
      Object.keys(older.les || {}).forEach(function (k) { var s = o.les[k] || []; (older.les[k] || []).forEach(function (i) { if (s.indexOf(i) < 0) s.push(i); }); o.les[k] = s; });
      Object.keys(older.tst || {}).forEach(function (k) {
        var p = older.tst[k] || {}, q = o.tst[k];
        if (!q) { o.tst[k] = copy(p); return; }
        q.pass = !!(q.pass || p.pass); q.best = Math.max(q.best || 0, p.best || 0); q.tries = Math.max(q.tries || 0, p.tries || 0);
        if (q.pass) q.need = [];
      });
      if (x.cert && y.cert) o.cert = copy(x.cert.ts <= y.cert.ts ? x.cert : y.cert); else if (x.cert || y.cert) o.cert = copy(x.cert || y.cert); /* sertifika numarası değişmesin */
      if (o.cert && ((x.cert && x.cert.sk) || (y.cert && y.cert.sk))) o.cert.sk = 1; /* dört beceri ibaresi eşitlemede kaybolmasın */
      out.decks[id] = o;
    });
    return out;
  }
  function mergeXp(a, b) {
    var lx = a || {}, rx = b || {}, days = {};
    [lx.days || {}, rx.days || {}].forEach(function (d) { Object.keys(d).forEach(function (k) { days[k] = Math.max(days[k] || 0, d[k] || 0); }); });
    return { total: Math.max(lx.total || 0, rx.total || 0), days: days, t: Math.max(lx.t || 0, rx.t || 0) };
  }
  /* Yeni dersler (ders/ sayfası): biten dersler ve geçilen konular iki kopyadan birleşir, tekrar kutusunda ileri tarihli olan,
     denemede en iyi sonuç kalır. */
  function mergeDers(a, b) {
    if (!a || !b) return copy(a || b || {});
    var sil = silOf(a, b); a = silDers(a, sil); b = silDers(b, sil);
    var out = { t: {}, rev: {}, ex: {}, days: {}, txt: Object.assign({}, a.txt, b.txt) }; if (sil) out.sil = sil;
    [a, b].forEach(function (x) {
      Object.keys(x.t || {}).forEach(function (k) {
        var p = x.t[k] || {}, q = out.t[k] || (out.t[k] = { done: {}, test: null });
        Object.keys(p.done || {}).forEach(function (i) { q.done[i] = 1; });
        if (p.pass) q.pass = 1;
        if (p.test && (!q.test || (p.test.pct || 0) >= (q.test.pct || 0))) q.test = copy(p.test);
      });
      Object.keys(x.rev || {}).forEach(function (k) { if (!out.rev[k] || (x.rev[k].d || 0) > (out.rev[k].d || 0)) out.rev[k] = copy(x.rev[k]); });
      Object.keys(x.ex || {}).forEach(function (k) { var p = x.ex[k], q = out.ex[k]; out.ex[k] = { best: Math.max(p.best || 0, q ? q.best : 0), pass: !!(p.pass || (q && q.pass)) }; });
      Object.keys(x.days || {}).forEach(function (k) { out.days[k] = Math.max(out.days[k] || 0, x.days[k] || 0); });
    });
    return out;
  }
  ACC.mergeDers = mergeDers;
  ACC.merge = function (local, remote) {
    if (!remote || !remote.v) return local;
    var out = JSON.parse(JSON.stringify(local));
    var map = new Map();
    (remote.hist || []).forEach(function (h) { map.set(hkey(h), h); });
    (local.hist || []).forEach(function (h) { var k = hkey(h); map.set(k, Object.assign({}, map.get(k) || {}, h)); });
    out.hist = Array.from(map.values()).sort(function (a, b) { return a.ts - b.ts; });
    out.sets = Object.assign({}, remote.sets || {});
    Object.keys(local.sets || {}).forEach(function (k) { if (!out.sets[k] || touch(local.sets[k]) >= touch(out.sets[k])) out.sets[k] = local.sets[k]; });
    var lp = local.profile || {}, rp = remote.profile || {};
    out.profile = (rp.updatedAt || 0) > (lp.updatedAt || 0) ? rp : lp;
    if (!out.cur && remote.cur) out.cur = remote.cur;
    if (local.words || remote.words) { var sil = silOf(local.kel, remote.kel); out.words = mergeWords(silWords(local.words, local.kel, sil), silWords(remote.words, remote.kel, sil)); }
    if (local.kel || remote.kel) out.kel = mergeKel(local.kel, remote.kel);
    /* üst menüde seçilen dil: en son seçilen kalır */
    if (local.study || remote.study) out.study = copy(((remote.study || {}).t || 0) > ((local.study || {}).t || 0) ? remote.study : local.study);
    /* XP: iki kopyadan büyük olan; günlük XP her gün için büyük olan */
    if (local.xp || remote.xp) out.xp = mergeXp(local.xp, remote.xp);
    if (local.ders || remote.ders) out.ders = mergeDers(local.ders, remote.ders);
    /* Günün ders listesi (calisma.js): yeni gün kalır; aynı günse önce kurulan liste geçerlidir */
    var lg = local.gun, rg = remote.gun;
    if (lg && rg && lg.day === rg.day) { var f = lg.t <= rg.t ? lg : rg, o = f === lg ? rg : lg; out.gun = copy({ day: f.day, t: f.t, d: Object.assign({}, o.d, f.d) }); }
    else if (lg || rg) out.gun = copy(!rg || (lg && lg.day > rg.day) ? lg : rg);
    return out;
  };

  /* Akademi ilerlemesi silinemez: s (canlı durum) yazılmadan önce kayıtlı kopyadaki (other) biten dersler, geçilen testler,
     sertifika ve XP s'ye eklenir. Kelime kutularında ve tekrar listesinde en son çalışılan kopya geçerlidir. */
  ACC.guard = function (s, other) {
    if (!s || !other || s === other) return s;
    var sil = silOf(s.kel, other.kel);
    if (sil && s.words) s.words = silWords(s.words, s.kel, sil);
    var ow = silWords(other.words, other.kel, sil);
    if (ow) {
      var sd = (s.kel && s.kel.decks) || {}, od = (other.kel && other.kel.decks) || {}, w = s.words || {}, out = Object.assign({}, w);
      Object.keys(ow).forEach(function (d) {
        out[d] = ((sd[d] || {}).t || 0) >= ((od[d] || {}).t || 0) ? Object.assign({}, ow[d], w[d]) : Object.assign({}, w[d], ow[d]);
      });
      s.words = out;
    }
    if (other.kel) s.kel = mergeKel(s.kel, other.kel);
    if (other.xp) s.xp = mergeXp(s.xp, other.xp);
    if (other.ders) s.ders = mergeDers(s.ders, other.ders);
    return s;
  };

  function pullAndMerge() {
    var P = window.PROVA, uid = ACC.user.id;
    return Promise.all([
      sb.from("profiles").select("*").eq("id", uid).maybeSingle(),
      sb.from("user_state").select("data").eq("user_id", uid).maybeSingle()
    ]).then(function (res) {
      if (res[0].error) throw res[0].error;
      if (res[1].error) throw res[1].error;
      var prof = res[0].data || {}, remote = res[1].data && res[1].data.data;
      var merged = ACC.merge(P.getState(), remote);
      var p = merged.profile || {};
      if (!p.name) {
        var meta = ACC.user.user_metadata || {};
        p.name = prof.display_name || meta.full_name || meta.name || "";
      }
      if (!p.lang && prof.target_lang) { p.lang = prof.target_lang; p.level = prof.target_level; }
      if (!p.examDate && prof.exam_date) p.examDate = prof.exam_date;
      merged.profile = p;
      P.setState(merged);
    });
  }

  /* Premium üyelik (plan.js). Ayrım herkese açıkken okunmaz. */
  function loadMember() {
    if (!sb || !ACC.user || !window.PROVA_PLAN || window.PROVA_PLAN.open) return;
    var uid = ACC.user.id;
    sb.from("memberships").select("plan,until").eq("user_id", uid).maybeSingle().then(function (r) {
      if (r.error || !ACC.user || ACC.user.id !== uid) return;
      ACC.member = r.data || null; emit();
    }, function () {});
  }

  function toRow(h) {
    var d = {}; ["c", "total", "per", "wrong", "tags", "mods", "dur"].forEach(function (k) { if (h[k] != null) d[k] = h[k]; });
    return {
      user_id: ACC.user.id, client_id: String(hkey(h)).slice(0, 80), ts: new Date(h.ts).toISOString(),
      set_id: h.set || null, lang: h.lang || null, level: h.level || null, module: h.m || null, mode: h.mode || null,
      pts: h.pts == null ? null : h.pts, max_pts: h.max == null ? null : h.max, detail: d
    };
  }
  function push() {
    if (!sb || !ACC.user || busy) { if (busy) ACC.dirty = true; return Promise.resolve(); }
    busy = true; ACC.dirty = false;
    var s = window.PROVA.getState(), uid = ACC.user.id, p = s.profile || {};
    var prof = { id: uid, display_name: (p.name || "").slice(0, 60) || null, target_lang: p.lang || null, target_level: p.level || null,
      exam_date: p.examDate || null, weekly_goal: p.weeklyGoal == null ? 3 : p.weeklyGoal, ui_lang: window.PROVA_UI || null };
    var pj = JSON.stringify(prof);
    /* Hesaptaki kopya başka bir cihazda ya da sekmede değiştiyse önce o okunur ve birleştirilir; ilerlemenin üstüne yazılmaz. */
    return sb.from("user_state").select("updated_at").eq("user_id", uid).maybeSingle().then(function (r) {
      if (r.error) throw r.error;
      if (!r.data || (stamp && r.data.updated_at === stamp)) return null;
      return sb.from("user_state").select("data").eq("user_id", uid).maybeSingle();
    }).then(function (r) {
      if (r && r.error) throw r.error;
      if (!ACC.user || ACC.user.id !== uid) throw new Error("signed out");
      s = window.PROVA.getState();
      if (r && r.data) ACC.guard(s, r.data.data);
      return sb.from("user_state").upsert({ user_id: uid, data: s }).select("updated_at").maybeSingle();
    }).then(function (r) {
      if (r.error) throw r.error;
      stamp = (r.data && r.data.updated_at) || null;
      var rows = (s.hist || []).slice(-30).map(toRow);
      return rows.length ? sb.from("attempts").upsert(rows, { onConflict: "user_id,client_id" }) : { error: null };
    }).then(function (r) {
      if (r.error) throw r.error;
      return pj === lastProfile ? { error: null } : sb.from("profiles").upsert(prof);
    }).then(function (r) {
      if (r.error) throw r.error;
      lastProfile = pj; ACC.lastSync = Date.now(); ACC.error = null;
    }).catch(function (e) {
      ACC.error = msg(e); ACC.dirty = true;
    }).then(function () {
      busy = false; emit();
      if (ACC.dirty && !ACC.error) ACC.schedule();
    });
  }
  /* Site sahibi: "Gelenler" listesi. Kontrol veritabanında yapılır (prova_is_admin, prova_new_users); başkası çağırırsa hata döner. */
  function checkAdmin() {
    if (!sb || !ACC.user || !sb.rpc) return;
    sb.rpc("prova_is_admin").then(function (r) { var v = !!(r && !r.error && r.data === true); if (v !== ACC.isAdmin) { ACC.isAdmin = v; emit(); } }, function () {});
  }
  ACC.newUsers = function (lim) {
    if (!sb || !ACC.user || !ACC.isAdmin) return Promise.resolve(null);
    return sb.rpc("prova_new_users", { lim: lim || 50 }).then(function (r) { if (r.error) throw r.error; return r.data || []; });
  };
  /* Haftalık XP listesi: sadece takma ad, sıra ve XP döner. act: "" (oku), "_join" (rastgele yeni ad), "_nick" (kendi yazdığı ad: nm) */
  ACC.board = function (act, nm) {
    if (!sb || !ACC.user || !sb.rpc) return Promise.reject(new Error("signed out"));
    return sb.rpc("prova_board" + (act || ""), act === "_nick" ? { nm: nm } : undefined).then(function (r) { if (r.error) throw r.error; return r.data; });
  };
  /* Arkadaşlar (arkadas.js, supabase/arkadas.sql): f "s" (liste) | "_act" | "_find" | "_invite" | "_profile" */
  ACC.friend = function (f, args) {
    if (!sb || !ACC.user || !sb.rpc) return Promise.reject(new Error("signed out"));
    return sb.rpc("prova_friend" + f, args).then(function (r) { if (r.error) throw r.error; return r.data; });
  };
  /* Profil fotoğrafı (foto.js, supabase/foto.sql): f "_save" | "_mine" | "_report" | "s" (üyelerinki) */
  ACC.photo = function (f, args) {
    if (!sb || !ACC.user || !sb.rpc) return Promise.reject(new Error("signed out"));
    return sb.rpc("prova_photo" + f, args).then(function (r) { if (r.error) throw r.error; return r.data; });
  };
  /* Günlük hatırlatma (hatirlat.js): act "key" | "save" | "off" */
  ACC.push = function (act, args) {
    if (!sb || !ACC.user) return Promise.reject(new Error("signed out"));
    return sb.rpc("prova_push_" + act, args || {}).then(function (r) { if (r.error) throw r.error; return r.data; });
  };
  /* Sertifikanın herkese açık doğrulama sayfasını açar (cert.js). Kontrol hesaptaki ilerlemeden yapılır, bu yüzden önce eşitlenir. */
  ACC.certPublish = async function (no, words) {
    if (!sb || !ACC.user) throw new Error("signed out");
    for (var i = 0; ; i++) {
      await ACC.syncNow();
      var r = await sb.rpc("prova_cert_publish", { p_no: no, p_words: words });
      if (!r.error) return r.data;
      /* ilerleme silinmiş olsa da daha önce açılmış doğrulama sayfası geçerlidir */
      var v = await sb.rpc("prova_cert", { p_no: no }); if (!v.error && v.data) return no;
      if (i) throw r.error;
      await new Promise(function (f) { setTimeout(f, 2500); }); /* o sırada başka bir eşitleme sürüyor olabilir */
    }
  };
  ACC.schedule = function () {
    if (!sb || !ACC.user || ACC.status === "syncing") return;
    clearTimeout(timer); timer = setTimeout(push, 1500);
  };
  ACC.syncNow = function () { clearTimeout(timer); return push(); };
  addEventListener("online", function () { if (ACC.dirty) ACC.schedule(); });

  ACC.signIn = function (provider, next) {
    if (window.PROVA_PLT && window.PROVA_PLT.inapp) { window.PROVA_PLT.openOut(); return Promise.resolve(); }
    if (!sb) return ACC.enabled ? ACC.init().then(function () { return sb ? ACC.signIn(provider, next) : null; }) : Promise.resolve();
    try { sessionStorage.setItem("prova.afterLogin", next || "#profil"); } catch (e) {}
    return sb.auth.signInWithOAuth({ provider: provider || "google", options: { redirectTo: location.origin + location.pathname } })
      .then(function (r) { if (r && r.error) { ACC.error = msg(r.error); emit(); } });
  };
  /* E-posta ile giriş (eposta.js): önce tek kullanımlık kod istenir, sonra kod doğrulanır. Oturum onAuthStateChange ile açılır. */
  function ready() { return (sb ? Promise.resolve() : ACC.init()).then(function () { if (!sb) throw new Error("network"); }); }
  ACC.emailCode = function (mail) {
    return ready().then(function () { return sb.auth.signInWithOtp({ email: mail, options: { shouldCreateUser: true } }); })
      .then(function (r) { if (r.error) throw r.error; });
  };
  ACC.emailVerify = function (mail, code, next) {
    return ready().then(function () {
      try { sessionStorage.setItem("prova.afterLogin", next || "#start"); } catch (e) {}
      return sb.auth.verifyOtp({ email: mail, token: code, type: "email" });
    }).then(function (r) { if (r.error) throw r.error; });
  };
  ACC.signOut = function () {
    if (!sb) return Promise.resolve();
    clearTimeout(timer);
    return push().then(function () { return sb.auth.signOut(); }).then(function () { ACC.user = null; ACC.status = "out"; emit(); });
  };
  ACC.deleteAccount = function () {
    if (!sb || !ACC.user) return Promise.resolve(false);
    clearTimeout(timer);
    return sb.rpc("delete_my_account").then(function (r) {
      if (r.error) throw r.error;
      return sb.auth.signOut();
    }).then(function () {
      ACC.user = null; ACC.status = "out"; lastProfile = "";
      /* cihazdaki kopya da silinir; yoksa yeniden girişte geri yüklenirdi */
      try { ["b1prova.v1", "prova.ders", "prova.auth", "prova.foto"].forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
      return true;
    })
      .catch(function (e) { ACC.error = msg(e); emit(); return false; });
  };
})();
