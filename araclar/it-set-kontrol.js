/* CILS seti denetimi (A1 ve A2): node araclar/it-set-kontrol.js it-a1-2
   Kanıt metinde birebir mi, numara, anahtar ve puanlar, İngilizce karşılıklar, kelime sayıları, cevap dağılımı, diğer İtalyanca setlerle ad / hedef kelime çakışması. */
const fs = require("fs"), ID = process.argv[2] || "it-a1-1", R = require("path").join(__dirname, "..") + "/";
global.window = global; const EN = {}; let used = new Set(); global._add = (l, o) => { if (l === "en") Object.assign(EN, o); }; global._ = x => { used.add(x); return x; };
const i18 = fs.readFileSync(R + "i18n.js", "utf8") + fs.readFileSync(R + "app.js", "utf8"), sets = {};
for (const f of fs.readdirSync(R + "sets").filter(f => !/^en-ac/.test(f))) { const u = used; used = new Set(); global.PROVA_SETS = []; (0, eval)(fs.readFileSync(R + "sets/" + f, "utf8")); const s = PROVA_SETS[0]; s._u = used; sets[s.id] = s; used = u; }
const s = sets[ID], W = t => (t.match(/[\p{L}\d][\p{L}\d’'-]*/gu) || []).length, u = s._u; let bad = 0; const E = x => { bad++; console.log("HATA", x); };
for (const m of ["hoeren", "lesen", "strutture"]) {
  let n = 0, pts = 0, k = "", tot = 0;
  for (const p of s[m].parts) {
    const its = p.clips ? p.clips.flatMap(c => c.items.map(i => [i, c.lines.map(l => l.t).join(" ")])) : p.items.map(i => [i, p.list ? p.list.items.map(x => x[1]).join(" ") : i.pre || (p.texts ? p.texts[0].body.join(" ") : "")]);
    let full = "";
    if (p.cloze) { const A = Object.fromEntries(p.items.map(i => [i.n, i.o ? i.o[i.a] : i.a])); full = p.cloze.body.join(" ").replace(/\{(\d+)(?::([^}]+))?\} ?/g, (_, a, b) => { const v = b || A[a]; if (!v) E("boşluk " + a); return v + (v.endsWith("'") ? "" : " "); }).replace(/ ([,.:;?!»])/g, "$1"); if (/^(agg|verb)$/.test(p.items[0].tags[0])) full = full.replace(/ ?\([^)]*\)(?= )/g, "").trim(); console.log("   " + full); }
    for (const [i, src] of its) {
      n++; pts += p.pts; k += p.type === "gap" ? i.a + " " : i.a; if (i.n !== n) E("numara " + i.n);
      if (!(full || src).toLowerCase().includes(i.ev.toLowerCase())) E(`${m} ${i.n} kanıt: ${i.ev}`);
      if (!(p.type === "gap" || (p.list ? p.list.items.some(x => x[0] === i.a) : i.o[i.a]))) E("anahtar " + i.n);
      if (!i.why || !i.tags.length) E("why/tags " + i.n);
    }
    if (p.list && new Set(its.map(x => x[0].a)).size !== its.length) E("tekrar anahtar");
    const wc = p.clips ? p.clips.map(c => W(c.lines.map(l => l.t).join(" "))) : p.texts ? [W(p.texts[0].body.join(" "))] : p.cloze ? [W(full)] : p.list ? [W(p.items.map(i => i.q).join(" ") + " " + p.list.items.map(x => x[1]).join(" "))] : p.items.map(i => W(i.pre));
    tot += wc.reduce((a, b) => a + b); p.vocab.forEach(v => u.add(v[1])); console.log(m, p.n, "kelime:", wc.join(" "));
  }
  if (Math.abs(pts - 12) > 1e-9) E(`${m} puanı ${pts}`); console.log(m, n, "soru", tot, "kelime", k);
}
for (const x of u) if (!(x in EN) && !i18.includes(JSON.stringify(x))) E("EN yok: " + x);
s.schreiben.tasks.forEach(t => t.checks.forEach(c => new RegExp(c.re, "im")));
const txt = s => JSON.stringify([s.hoeren, s.lesen, s.strutture, s.schreiben.tasks.map(t => t.situation)]), ad = t => new Set(t.match(/(?<=[\p{Ll},:«'] )\p{Lu}[\p{Ll}]{2,}/gu) || []), w = s => s.strutture.parts[2].items.map(i => i.o[i.a].toLowerCase()), isim = s => s.strutture.parts[0].items.map(i => s.level === "A1" ? i.ev.split(/ |'/).slice(-1)[0] : i.a), fiil = s => s.strutture.parts[1].items.map(i => i.ev);
for (const o of Object.values(sets).filter(o => o.lang === "it" && o.id !== ID)) { const c = (a, b) => [...a].filter(x => new Set(b).has(x)).join(", ") || "yok"; console.log(`${o.id} ile ortak → özel ad: ${c(ad(txt(s)), ad(txt(o)))} · hedef kelime: ${c(w(s), w(o))} · artikel ismi / sıfat: ${c(isim(s), isim(o))} · şıklar: ${c(txt(s).match(/"[A-C]":"[^"]+"/g), txt(o).match(/"[A-C]":"[^"]+"/g))}`); }
console.log("hata", bad); process.exit(bad ? 1 : 0);
