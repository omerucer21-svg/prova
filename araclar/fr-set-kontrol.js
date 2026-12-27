/* DELF seti denetimi: node araclar/fr-set-kontrol.js fr-a1-2
   Kanıt metinde birebir mi, numara, anahtar ve puanlar, İngilizce karşılıklar, kelime sayıları, form alanları, yazım, eski setlerle özel ad çakışması. */
const fs = require("fs"), ID = process.argv[2] || "fr-a1-1", R = require("path").join(__dirname, "..") + "/";
global.window = global; const EN = {}, u = new Set(); global._add = (l, o) => Object.assign(EN, o); global._ = x => { u.add(x); return x; };
const i18 = fs.readFileSync(R + "i18n.js", "utf8") + fs.readFileSync(R + "app.js", "utf8"), rd = f => fs.readFileSync(R + "sets/" + f + ".js", "utf8"); for (const o of ["fr-a1-1", ID.slice(0, 5) + "-1"]) if (o !== ID) { (0, eval)(rd(o)); PROVA_SETS.length = 0; u.clear(); } /* ortak metinlerin İngilizcesi */
const src = fs.readFileSync(R + "sets/" + ID + ".js", "utf8"); (0, eval)(src);
const s = PROVA_SETS[0], W = t => (t.match(/[\p{L}\p{N}’'-]+/gu) || []).length; let bad = 0; const E = x => { bad++; console.log("HATA", x); };
for (const m of ["hoeren", "lesen"]) {
  let n = 0, pts = 0, k = "";
  for (const p of s[m].parts) {
    const its = p.layout === "clips" ? p.clips.flatMap(c => c.items.map(i => [i, c])) : p.items.map(i => [i, p.clips && p.clips[0]]);
    for (const [i, c] of its) {
      n++; pts += i.pts || p.pts; k += i.a; if (i.n !== n) E("numara " + i.n);
      const t = c ? c.lines.map(l => l.t).join(" ") : i.pre ? i.pre : p.texts.filter(x => !x.forItems || x.forItems.includes(i.n)).map(x => x.body.join(" ")).join(" ");
      for (const e of i.ev.split(/ … | – /)) if (!t.includes(e)) E(`${m} ${i.n} kanıt metinde yok: ${e}`);
      const ks = i.o ? Object.keys(i.o) : p.type === "jn" ? s.ui.jn.map(x => x[0]) : i.type === "rf" ? s.ui.rf.map(x => x[0]) : p.list.items.map(x => x[0]); if (!ks.includes(i.a)) E("anahtar " + i.n);
      if (!i.why || !i.tags || !i.tags.length) E("why/tags " + i.n);
    }
    if (p.list && new Set(its.map(x => x[0].a)).size !== its.length) E("tekrar anahtar, bölüm " + p.n);
    p.vocab.forEach(v => u.add(v[1]));
    console.log(m, p.n, "kelime:", (p.clips ? p.clips.map(c => W(c.lines.map(l => l.t).join(" "))) : p.texts ? p.texts.map(x => W(x.body.join(" "))) : p.items.map(i => W(i.pre))).join(" "), "puan:", its.reduce((a, [i]) => a + (i.pts || p.pts), 0));
  }
  if (Math.abs(pts - s.mods[m].max) > 1e-9) E(`${m} puanı ${pts}`); console.log(m, n, "soru", pts, "puan", k);
}
for (const x of u) if (!(x in EN) && !i18.includes(JSON.stringify(x))) E("EN yok: " + x);
for (const t of s.schreiben.tasks) { if (t.fields) t.fields.forEach(f => { if (f.re && !new RegExp(f.re, "iu").test(f.accept[0])) E("form örneği kalıba uymuyor: " + f.label); }); (t.checks || []).forEach(c => new RegExp(c.re, "im")); }
const fr = JSON.stringify([s.hoeren.parts, s.lesen.parts].map(P => P.map(p => [p.intro, p.texts, p.list,  p.clips && p.clips.map(c => c.lines), (p.items || p.clips.flatMap(c => c.items)).map(i => [i.q, i.o, i.ev, i.pre])])));
if (/\p{L}'\p{L}/u.test(fr)) E("düz kesme işareti"); if (/ [?!:;»]/.test(fr)) E("bölünmez boşluk eksik");
const ad = t => new Set(t.match(/(?<=[\p{Ll},:«\u00a0] )\p{Lu}[\p{Ll}]{2,}/gu) || []), me = ad(fr);
for (const f of fs.readdirSync(R + "sets").filter(f => /^fr-/.test(f) && f !== ID + ".js")) { const o = ad(fs.readFileSync(R + "sets/" + f, "utf8")); console.log(`ortak özel ad (${f}):`, [...me].filter(x => o.has(x)).join(", ") || "yok"); }
console.log("hata", bad); process.exit(bad ? 1 : 0);
