/* Prova · geri bildirim balonu. Her ekranda sağ altta durur; yazılan mesaj Web3Forms üzerinden tek bir e-posta olarak gider.
   Hiçbir yere kayıt tutulmaz. Ayarlar config.js içinde (PROVA_FEEDBACK). key boşsa balon hiç görünmez.
   Belirli bir soru için: openFeedbackModal({ lang, level, examId, questionId, errorTag }) */
(function () {
  const CFG = window.PROVA_FEEDBACK || {};
  window.openFeedbackModal = () => {};
  if (window._add) window._add("en", {
    "Geri bildirimleriniz bizim için değerli": "Your feedback matters to us", "Geri bildirim yaz": "Write feedback", "Yazıyı gizle": "Hide this note", "Kapat": "Close",
    "Prova geri bildirim": "Prova feedback", "Merhaba! Gördüğün hatayı, önerini ya da soru itirazını buraya yaz.": "Hi! Write the mistake you found, your idea or your objection to a question here.",
    "Konu": "Topic", "Hata Bildir": "Report a mistake", "İyileştirme Fikri": "Suggest an idea", "Soru İtirazı": "Dispute a question",
    "E-postan (isteğe bağlı)": "Your email (optional)", "Adresi ad@ornek.com biçiminde yaz ya da boş bırak.": "Write it like name@example.com, or leave it empty.",
    "Mesajını yaz": "Write your message", "Gönder": "Send", "{q} sorusu hakkında yazıyorsun.": "You're writing about question {q}.",
    "Bildirimin PROVA ekibine iletildi": "Your feedback has been sent to the PROVA team",
    "Mesaj gönderilemedi, yazdığın metin duruyor. İnternetini kontrol edip tekrar gönder.": "The message wasn't sent, but your text is still here. Check your connection and send it again.",
    "Mesaj gönderilemedi, yazdığın metin duruyor. Kendi e-postandan gönderebilirsin.": "The message wasn't sent, but your text is still here. You can send it from your own email.",
    "E-posta ile gönder": "Send by email",
    "Geri bildirim": "Feedback", "Geri bildirim balonundan yazdığın mesaj, eklediysen e-posta adresin, bulunduğun sayfa ve sınav bilgisi, bize e-posta olarak ulaşması için Web3Forms hizmetine gönderilir. Bu sadece sen gönder düğmesine basınca olur. Bir üyenin fotoğrafını bildirirsen bildirimin kaydedilir ve o üyenin kullanıcı adı aynı yolla bize ulaşır; üyeye kimin bildirdiği söylenmez.": "A message you write in the feedback bubble, your email address if you add it, and the page and exam you are on are sent to the Web3Forms service so they reach us by email. This only happens when you press send. If you report a member's photo, your report is recorded and that member's username reaches us the same way; the member is not told who reported it."
  });
  if (!CFG.key) return;

  const ENDPOINT = "https://api.web3forms.com/submit", TIMEOUT = 15000;
  const T = window._ || (s => s);
  const LANG = { de: "Almanca", en: "İngilizce", it: "İtalyanca", fr: "Fransızca", es: "İspanyolca" };

  const css = document.createElement("style");
  css.textContent = `
body{padding-bottom:calc(96px + env(safe-area-inset-bottom))}
.pfb{position:fixed;z-index:50;right:calc(16px + env(safe-area-inset-right));bottom:calc(16px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:flex-end;gap:10px;font-size:16px;line-height:1.45;color:var(--ink);text-align:start;pointer-events:none}
.pfb>*{pointer-events:auto;transition:opacity .18s}.pfb.pfb-cek>*{opacity:0;visibility:hidden;pointer-events:none}.pfb [hidden]{display:none!important}.pfb button{border:0;cursor:pointer}
[dir=rtl] .pfb{right:auto;left:calc(16px + env(safe-area-inset-left))}
[dir=rtl] .pfb-note{border-radius:18px 18px 18px 4px!important}[dir=rtl] .pfb-note>:first-child{padding:12px 16px 12px 0}
.pfb-fab{display:grid;place-items:center;width:58px;height:58px;padding:0;border-radius:50%;background:var(--hl);color:#141824;box-shadow:0 8px 24px -6px rgba(20,30,80,.55)}
.pfb-fab:hover{background:#ffd60a}.pfb-fab svg{width:29px;height:29px}
.pfb-note{display:flex;align-items:center;max-width:244px;border-radius:18px 18px 4px 18px;background:#fff;color:#141824;box-shadow:0 10px 30px -8px rgba(20,30,80,.45)}
.pfb-nopen{padding:10px 0 10px 14px;background:none;font-size:15px;font-weight:600;line-height:1.3;text-align:start}
.pfb-note .pfb-x{color:#4f5972}
:root[data-theme=dark] .pfb-panel{box-shadow:0 0 0 1px var(--edge),0 28px 70px -20px #000}
.pfb-x{flex:none;width:44px;height:44px;border-radius:50%;background:none;color:var(--mut);font-size:24px;line-height:1}
.pfb-panel{display:flex;flex-direction:column;width:min(360px,calc(100vw - 32px));height:min(500px,calc(100dvh - 104px));overflow:hidden;border-radius:24px;background:var(--win);box-shadow:0 28px 70px -20px rgba(20,30,80,.6)}
.pfb-head{flex:none;display:flex;align-items:center;justify-content:space-between;padding:8px 8px 8px 18px;background:var(--band);color:#fff}
.pfb-head strong{font:700 23px/1.1 var(--fh)}.pfb-head .pfb-x{color:#fff}
.pfb-log{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding:14px}
.pfb-msg{max-width:86%;padding:10px 14px;border-radius:18px;white-space:pre-wrap;overflow-wrap:anywhere;align-self:flex-start;border-end-start-radius:4px;background:var(--fill)}
.pfb-msg.me{align-self:flex-end;border-end-start-radius:18px;border-end-end-radius:4px;background:var(--hl);color:#141824}
.pfb-msg a{display:block;padding-top:8px;font-weight:600}
.pfb-form{flex:none;padding:0 12px 12px}
.pfb-types{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px;padding:0;border:0}.pfb-types label{position:relative}
.pfb-types input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.pfb-types span{display:flex;align-items:center;min-height:36px;padding:0 11px;border-radius:999px;background:var(--fill);font-size:14px;font-weight:600}
.pfb-types input:checked+span{background:var(--char);color:var(--win)}
.pfb-types input:focus-visible+span{outline:3px solid var(--hl);outline-offset:2px;box-shadow:0 0 0 5px var(--char)}
.pfb-form input[type=email],.pfb-form textarea{display:block;width:100%;margin:0;padding:10px 14px;border:1px solid var(--mut);border-radius:23px;background:var(--field);color:var(--ink);font-size:16px;line-height:1.45}
.pfb-form ::placeholder{color:var(--mut);opacity:1}.pfb-form [aria-invalid=true]{border-color:var(--no)}
.pfb-err{margin:5px 6px 0;font-size:14px;color:var(--no)}
.pfb-row{display:flex;align-items:flex-end;gap:8px;margin-top:8px}.pfb-form textarea{flex:1;height:46px;min-height:46px;max-height:120px;resize:none}
.pfb-send{flex:none;display:grid;place-items:center;width:46px;height:46px;padding:0;border-radius:50%;background:var(--char);color:var(--win)}
.pfb-send:disabled{opacity:.55;cursor:progress}.pfb-send svg{width:21px;height:21px}
@media print{.pfb{display:none}}.shot .pfb{display:none}`;
  document.head.append(css);

  const root = document.createElement("div");
  root.className = "pfb";
  const chip = v => `<label><input type="radio" name="type" value="${v}"><span>${T(v)}</span></label>`;
  root.innerHTML = `
<section class="pfb-panel" id="pfbPanel" role="dialog" aria-labelledby="pfbTitle" hidden>
  <div class="pfb-head"><strong id="pfbTitle">${T("Prova geri bildirim")}</strong><button type="button" class="pfb-x" data-pfb="close" aria-label="${T("Kapat")}">&times;</button></div>
  <div class="pfb-log" role="log"><p class="pfb-msg">${T("Merhaba! Gördüğün hatayı, önerini ya da soru itirazını buraya yaz.")}</p></div>
  <form class="pfb-form" novalidate>
    <fieldset class="pfb-types" aria-label="${T("Konu")}">${["Hata Bildir", "İyileştirme Fikri", "Soru İtirazı"].map(chip).join("")}</fieldset>
    <input type="email" name="email" autocomplete="email" aria-label="${T("E-postan (isteğe bağlı)")}" placeholder="${T("E-postan (isteğe bağlı)")}" aria-describedby="pfbErr">
    <p class="pfb-err" id="pfbErr" hidden>${T("Adresi ad@ornek.com biçiminde yaz ya da boş bırak.")}</p>
    <input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off">
    <div class="pfb-row"><textarea name="message" rows="1" maxlength="800" aria-label="${T("Mesajını yaz")}" placeholder="${T("Mesajını yaz")}"></textarea>
    <button type="submit" class="pfb-send" aria-label="${T("Gönder")}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7"/></svg></button></div>
  </form>
</section>
<div class="pfb-note"><button type="button" class="pfb-nopen" data-pfb="open">${T("Geri bildirimleriniz bizim için değerli")}</button><button type="button" class="pfb-x" data-pfb="hide" aria-label="${T("Yazıyı gizle")}">&times;</button></div>
<button type="button" class="pfb-fab" data-pfb="toggle" aria-label="${T("Geri bildirim yaz")}" aria-expanded="false" aria-controls="pfbPanel"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5 3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-7l-5.400 3.800A1 1 0 0 1 5 21v-3a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm2.500 6a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3ZM12 9a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3Zm4.500 0a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3Z"/></svg></button>`;
  document.body.append(root);

  const q = s => root.querySelector(s);
  const panel = q(".pfb-panel"), log = q(".pfb-log"), form = q("form"), text = q("textarea"), email = q("[type=email]");
  const err = q("#pfbErr"), send = q(".pfb-send"), note = q(".pfb-note"), fab = q(".pfb-fab");
  let ctx = {}, sending = false, noteOff = false, failMsg = null, opener = null;

  /* Giriş dönüşündeki gizli anahtarlar maile sızmasın */
  function safeUrl() {
    const u = new URL(location.href);
    ["code", "token", "token_hash", "access_token", "refresh_token"].forEach(k => u.searchParams.delete(k));
    if (/token/i.test(u.hash)) u.hash = "";
    return u.href;
  }
  /* Kişinin o an baktığı deneme ya da kelime destesi */
  function pageCtx() {
    const P = window.PROVA, h = location.hash.slice(1);
    if (!P) return {};
    const st = P.getState() || {}, deck = h.startsWith("k-") && P.DECKS[h.slice(2)];
    if (deck) return { lang: deck.lang, level: deck.level, examId: deck.id };
    const set = /^(s-|m-|ara$|sonuc$)/.test(h) && P.SETS[st.cur];
    if (set) return { lang: set.lang, level: set.level, examId: set.id, module: h.startsWith("m-") ? h.slice(2) : "" };
    return { lang: P.LANGS[h] ? h : P.studyLang() };
  }
  const type = () => form.elements.type.value || "Genel";
  function rows() {
    const c = Object.assign(pageCtx(), Object.fromEntries(Object.entries(ctx).filter(e => e[1])));
    return {
      "Sayfa": safeUrl(), "Tarih": new Date().toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" }) + " (TSI)",
      "Dil": LANG[c.lang] || c.lang || "-", "Seviye": c.level || "-", "Deneme ID": c.examId || "-", "Modul": c.module || "-",
      "Soru ID": c.questionId || "-", "Hata etiketi": c.errorTag || "-", "Site dili": window.PROVA_UI || "tr"
    };
  }
  const subject = r => "[PROVA] " + [type(), [r["Dil"], r["Seviye"], r["Soru ID"]].filter(v => v !== "-").join(" ")].filter(Boolean).join(" - ");
  function mailto() {
    const r = rows(), l = ["Tip: " + type(), "", text.value.trim(), ""].concat(Object.entries(r).map(e => e[0] + ": " + e[1]));
    if (email.value.trim()) l.push("Kullanıcı e-postası: " + email.value.trim());
    return "mailto:" + CFG.mail + "?subject=" + encodeURIComponent(subject(r)) + "&body=" + encodeURIComponent(l.join("\n").replace(/\r?\n/g, "\r\n"));
  }
  function say(t, me) {
    const p = document.createElement("p"); p.className = "pfb-msg" + (me ? " me" : ""); p.textContent = t;
    log.append(p); log.scrollTop = log.scrollHeight; return p;
  }
  function fit() { text.style.height = "46px"; text.style.height = Math.min(text.scrollHeight + 2, 120) + "px"; }
  function badMail(on) { email.setAttribute("aria-invalid", on); err.hidden = !on; }

  function open(c) {
    if (!sending) { ctx = c || {}; if (ctx.questionId) say(T("{q} sorusu hakkında yazıyorsun.", { q: ctx.questionId })); }
    opener = document.activeElement; panel.hidden = false; note.hidden = true; fab.setAttribute("aria-expanded", "true");
    log.scrollTop = log.scrollHeight; text.focus({ preventScroll: true });
  }
  function close() {
    panel.hidden = true; note.hidden = noteOff; fab.setAttribute("aria-expanded", "false");
    (opener && opener.isConnected && opener !== document.body && !root.contains(opener) ? opener : fab).focus({ preventScroll: true });
  }
  async function post(message) {
    const r = rows(), d = new FormData();
    d.append("access_key", CFG.key); d.append("subject", subject(r)); d.append("Tip", type()); d.append("message", message);
    if (email.value.trim()) d.append("email", email.value.trim());
    if (form.elements.botcheck.checked) d.append("botcheck", "on");
    Object.entries(r).forEach(e => d.append(e[0], e[1]));
    const ab = new AbortController(), tm = setTimeout(() => ab.abort(), TIMEOUT);
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: d, headers: { Accept: "application/json" }, signal: ab.signal });
      const j = await res.json(); if (!res.ok || !j.success) throw new Error("HTTP " + res.status);
    } finally { clearTimeout(tm); }
  }

  form.addEventListener("submit", async e => {
    e.preventDefault(); const m = text.value.trim();
    if (sending) return;
    if (!m) { text.focus(); return; }
    if (!email.validity.valid) { badMail(true); email.focus(); return; }
    sending = true; send.disabled = text.readOnly = true; if (failMsg) failMsg.remove(); failMsg = null;
    try {
      await post(m);
      say(m, true); say(T("Bildirimin PROVA ekibine iletildi"));
      text.value = ""; form.elements.type.forEach(x => { x.checked = false; }); fit();
    } catch (x) {
      console.warn("Prova geri bildirim gönderilemedi:", x);
      failMsg = say(CFG.mail ? T("Mesaj gönderilemedi, yazdığın metin duruyor. Kendi e-postandan gönderebilirsin.") : T("Mesaj gönderilemedi, yazdığın metin duruyor. İnternetini kontrol edip tekrar gönder."));
      if (CFG.mail) { const a = document.createElement("a"); a.textContent = T("E-posta ile gönder"); a.href = mailto(); a.addEventListener("click", () => { a.href = mailto(); }); failMsg.append(a); log.scrollTop = log.scrollHeight; }
    } finally { sending = false; send.disabled = text.readOnly = false; }
  });
  /* Sitenin klavye kısayolları (kelime kartları) balonda yazarken çalışmasın */
  root.addEventListener("keydown", e => {
    e.stopPropagation();
    if (e.key === "Escape" && !panel.hidden) close();
    else if (e.target === text && e.key === "Enter" && !e.shiftKey && !e.isComposing && matchMedia("(pointer:fine)").matches) { e.preventDefault(); form.requestSubmit(); }
  });
  text.addEventListener("input", fit);
  email.addEventListener("input", () => badMail(false));
  root.addEventListener("click", e => {
    const b = e.target.closest("[data-pfb]"); if (!b) return; const a = b.dataset.pfb;
    if (a === "open" || (a === "toggle" && panel.hidden)) open(); else if (a === "hide") noteOff = note.hidden = true; else close();
  });
  /* Telefonda yazı düğmelerin üstünü örtmesin: 5 saniye görünür, sonra sadece simge kalır */
  if (matchMedia("(max-width:760px)").matches) setTimeout(() => { if (!note.contains(document.activeElement)) noteOff = note.hidden = true; }, 5000);
  /* Giriş sayfasında balon, "Google ile devam et" gibi bir düğmenin üstüne denk gelirse o an geri çekilir; kaydırınca geri gelir */
  let ck = 0;
  function cekil() {
    ck = 0; const f = fab.getBoundingClientRect(), hit = panel.hidden && document.body.classList.contains("landing") && [...document.querySelectorAll('[data-view="hos"] .btn')].some(b => { const r = b.getBoundingClientRect(); return r.width && r.left < f.right + 4 && r.right > f.left - 4 && r.top < f.bottom + 4 && r.bottom > f.top - 4; });
    root.classList.toggle("pfb-cek", hit);
  }
  const cekIste = () => { if (!ck) ck = requestAnimationFrame(cekil); };
  addEventListener("scroll", cekIste, { passive: true }); addEventListener("resize", cekIste); addEventListener("hashchange", () => setTimeout(cekIste, 60));
  new MutationObserver(cekIste).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(cekIste); addEventListener("load", cekIste); cekIste();
  window.openFeedbackModal = open;
})();
