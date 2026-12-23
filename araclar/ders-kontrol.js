/* Akademi ders denetimi: node araclar/ders-kontrol.js de-a2
   Eksik ya da çift kelime, metinde olmayan kanıt, bozuk şık, satır numarası, boşluk, örnek metin ve beceri sayıları. HATA yayını durdurur, BAK elle bakılır. */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), id = process.argv[2], lg = id.slice(0, 2);
const w = { PROVA_DECKS: [] }; new Function("window", fs.readFileSync(root + "/ders/seviyeler.js", "utf8"))(w);
new Function("window", "_", fs.readFileSync(`${root}/words/${id}.js`, "utf8"))(w, x => x);
const L = w.SEVIYE[id], deck = w.PROVA_DECKS[0]; let bad = 0, look = 0; const seen = {}, sents = {}, first = [0, 0, 0];
const kTek = s => /…|^Madame, Monsieur$/.test(s) ? s.replace(/ \([^)]*, [^)]*\)$/, "") : s.replace(/ \((?!adjectif|en début|a disease)[^)]*\)$/, "").replace(/, .*$/, "");
const E = (f, m) => { bad++; console.log("HATA", f, m); }, B = (f, m) => { look++; console.log("BAK ", f, m); };
const rows = s => s.trim().split("\n").map(l => l.split("|").map(x => x.trim())), sp = s => s.split(";").map(x => x.trim());
const wc = s => (s.match(/[\p{L}']+/gu) || []).length;
const opt = (f, q, o, x) => { if (!q || !o || x.length !== 2 || x.some(z => !z) || new Set([o, ...x]).size !== 3) E(f, "şıklar: " + q + " → " + [o, ...x].join(" / ")); };
const longest = (o, x) => { const m = Math.max(...x.map(z => z.length)); first[o.length > m ? 0 : o.length === m ? 1 : 2]++; };
const wr = (f, y, min) => { if (wc(y.sample) < min * .9) E(f, "örnek kısa: " + wc(y.sample)); if ((y.sample.replace(/\n+/g, " ").match(/[^.?!]+[.?!]/g) || []).length < 5) E(f, "örnek 5 cümleden az"); y.must.forEach(m => { if (!new RegExp(m[0], "i").test(y.sample)) E(f, "örnek, must'a uymuyor: " + m[1]); }); if (!/\?/.test(y.sample)) E(f, "örnekte soru yok"); };
const line = (f, l) => { if (l.length !== 2 || !/^.+? (f2|m2|f|m): .+$/.test(l[0])) E(f, "dinleme satırı: " + l[0]); };
const K = x => { const f = x.k, V0w = L.words;
  if (x.can.length !== 4 || !x.story || !x.name) E(f, "başlık alanları");
  const g = x.w.trim().split(/\n\s*\n/); if (g.length < 2) E(f, "en az 2 kelime dersi"); g.forEach(z => { const r = rows(z); if (r[0].length !== 2) E(f, "grup başlığı: " + r[0]); r.slice(1).forEach(q => { if (q.length !== 4 || q.some(c => !c)) E(f, "kelime satırı: " + q.join("|")); if (seen[q[0]]) E(f, "çift kelime: " + q[0] + " (" + seen[q[0]] + ")"); seen[q[0]] = f; if (sents[q[2]]) B(f, "tekrar cümle: " + q[2]); sents[q[2]] = 1;
    if (lg === "de") { const m = q[0].match(/^(der|die|das) (.+)$/), b = m ? m[2] : q[0].replace(/^sich /, ""); if (!q[2].includes(b) && !q[2].toLowerCase().includes(b.toLowerCase())) B(f, `"${q[0]}" cümlesinde yalın geçmiyor: ${q[2]}`); if (q[2].split(new RegExp(`(?<![\\p{L}])${b.replace(/[.*+?()|]/g, "\\$&")}(?![\\p{L}])`, "u")).length > 2) B(f, `"${q[0]}" cümlede iki kez, boşluk cevabı ele verir: ${q[2]}`); } }); if (r.length < 5 || r.length > 15) E(f, "grup boyu " + r.length); });
  x.g.rules.length === 2 || E(f, "2 kural olmalı"); let n = 0; x.g.rules.forEach(r => { if (!r.h || !r.p || !r.t.length || r.ex.length < 2) E(f, "kural eksik: " + r.h); r.gaps.forEach(q => { n++; if (q.length !== 5 || q[0].split("___").length !== 2) E(f, "boşluk: " + q[0]); opt(f, q[0], q[1], q[2]); }); }); if (n < 8) E(f, "boşluk sayısı " + n);
  rows(x.c.b).length >= 6 || E(f, "6 dizme cümlesi"); rows(x.c.b).concat(rows(x.s.rep)).forEach(q => q.length === 2 || E(f, "cümle: " + q)); rows(x.c.y).forEach(q => q.length === 3 || E(f, "yazma cümlesi: " + q)); rows(x.c.y).length === 4 || E(f, "4 yazma cümlesi");
  rows(x.c.b).forEach(q => { const z = q[0].replace(/[.,?!]/g, "").split(" "); if (z.length > 9) B(f, "uzun dizme: " + q[0]); });
  const tx = x.r.text.join("\n"); if (x.r.gloss.split(";").some(z => z.split("=").length !== 2)) E(f, "gloss");
  rows(x.r.qs).forEach(q => { if (q.length !== 4) return E(f, "okuma sorusu: " + q); opt(f, q[0], q[1], sp(q[2])); longest(q[1], sp(q[2])); if (!x.r.text.some(t => t.includes(q[3]))) E(f, "kanıt metinde yok: " + q[3]); });
  const ln = rows(x.l.lines); ln.forEach(l => line(f, l)); rows(x.l.qs).forEach(q => { if (q.length !== 4 || !(+q[3] >= 0 && +q[3] < ln.length)) E(f, "dinleme sorusu: " + q); opt(f, q[0], q[1], sp(q[2])); longest(q[1], sp(q[2])); });
  rows(x.r.qs).length === 5 && rows(x.l.qs).length === 5 || E(f, "5 okuma, 5 dinleme sorusu");
  rows(x.s.role).length === 5 && rows(x.s.rep).length === 5 || E(f, "5 tekrar, 5 rol"); rows(x.s.role).forEach(q => q.length === 3 && q.every(Boolean) || E(f, "rol: " + q)); x.s.own.length === 4 || E(f, "kendin anlat");
  wr(f, x.y, x.y.min_w || V0w); if (x.y.task.includes(" kelime") && !x.y.task.includes((x.y.min_w || V0w) + " kelime")) E(f, "görevdeki kelime sayısı");
  const t = x.t; [["r", 4], ["l", 4], ["y", 2], ["s", 2]].forEach(([k, m]) => { const R = rows(t[k]); if (R.length < L.per) E(f, "testte " + k + " sayısı " + R.length); R.forEach(q => { if (q.length !== m || q.some(z => !z)) E(f, "test " + k + ": " + q); else if (m === 4) opt(f, q[1], q[2], sp(q[3])); if (k === "l") q[0].split("~").forEach(z => /^(f2|m2|f|m): .+/.test(z.trim()) || E(f, "test sesi: " + z)); }); });
  console.log(f.padEnd(8), "kelime", g.map(z => rows(z).length - 1).join("+"), "· okuma", wc(tx), "· dinleme", wc(ln.map(l => l[0]).join(" ")), "· örnek", wc(x.y.sample)); };
const X = x => { const f = "deneme" + x.n; let r = 0, l = 0; x.r.forEach(p => rows(p.q).forEach(q => { r++; opt(f, q[0], q[1], sp(q[2] || "")); })); x.l.forEach(p => { rows(p.t).forEach(z => line(f, z)); rows(p.q).forEach(q => { l++; opt(f, q[0], q[1], sp(q[2] || "")); }); });
  rows(x.y).length >= 5 || E(f, "5 yazma"); rows(x.s).length >= 6 || E(f, "6 konuşma"); wr(f, x.m, 40); console.log(f, "okuma", r, "· dinleme", l, "· metin", wc(x.r.flatMap(p => p.t).join(" "))); };
for (const f of L.topics.concat(Array.from({ length: L.exams }, (_, i) => "deneme" + (i + 1)))) { try { new Function("K", "KX", "E", fs.readFileSync(`${root}/ders/${id}/${f}.js`, "utf8"))(x => { if (x.k !== f) E(f, "k alanı " + x.k); K(x); }, () => {}, X); } catch (e) { E(f, e.message); } }
const all = [...new Set(deck.topics.flatMap(t => t.w.map(q => kTek(q[0]))))]; all.filter(z => !seen[z]).forEach(z => E("deste", "derslerde yok: " + z)); Object.keys(seen).filter(z => !all.includes(z)).forEach(z => B(seen[z], "destede yok: " + z));
console.log(`${Object.keys(seen).length}/${all.length} kelime · doğru şık en uzun ${first[0]}, eşit ${first[1]}, değil ${first[2]} · HATA ${bad} · BAK ${look}`); process.exit(bad ? 1 : 0);
