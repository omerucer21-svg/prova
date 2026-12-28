/* Google'da bulunan, girişsiz okunan ders sayfalarını üretir (almanca-dersleri/ ...). Çalıştır: node araclar/ders-sayfalari.js && node araclar/sinav-sayfalari.js
   Konu listesi ders/dizin.js'ten, yoksa words/ destesinden; örnek ders ders/<dil>-a1/people.js'ten gelir. Yeni seviye yazılınca yeniden çalıştır. */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), rd = f => fs.readFileSync(path.join(root, f), "utf8");
const SITE = "https://provaday.com/", LV = ["a1", "a2", "b1", "b2", "c1"];
const w = { PROVA_DECKS: [] }; new Function("window", rd("ders/dizin.js"))(w);
const PAGES = [
  { l: "de", slug: "almanca-dersleri", nm: "Almanca", acc: "Almancayı", ex: ["goethe-a1-deneme", "Goethe A1 denemesi", "goethe-a2-deneme", "Goethe A2 denemesi", "goethe-b1-deneme", "Goethe B1 denemesi"] },
  { l: "en", slug: "ingilizce-dersleri", nm: "İngilizce", acc: "İngilizceyi", ex: ["ielts-general-training-deneme", "IELTS General Training denemesi", "ielts-academic-deneme", "IELTS Academic denemesi"] },
  { l: "it", slug: "italyanca-dersleri", nm: "İtalyanca", acc: "İtalyancayı", ex: ["cils-a1-deneme", "CILS A1 denemesi", "cils-a2-deneme", "CILS A2 denemesi"] },
  { l: "fr", slug: "fransizca-dersleri", nm: "Fransızca", acc: "Fransızcayı", ex: ["delf-a1-deneme", "DELF A1 denemesi", "delf-a2-deneme", "DELF A2 denemesi"] },
  { l: "es", slug: "ispanyolca-dersleri", nm: "İspanyolca", acc: "İspanyolcayı", ex: ["dele-a1-deneme", "DELE A1 denemesi", "dele-a2-deneme", "DELE A2 denemesi"] }
];
module.exports = PAGES;
const e = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function sample(l) {
  let r; new Function("K", "KX", rd(`ders/${l}-a1/people.js`))(x => {
    r = { rule: x.g.rules[0], gaps: x.g.rules[0].gaps, words: x.w.trim().split(/\n\s*\n/)[0].split("\n").slice(1).map(z => z.split("|")) };
  }, x => {
    const g = x.lessons.find(q => q.type === "gramer"), k = x.lessons.find(q => q.type === "kelime");
    r = { rule: g.rules[0], gaps: g.gaps.slice(0, 5), words: k.w.map(z => x.words[z]) };
  }); return r;
}
function topics(id) {
  if (w.DIZIN[id]) return { yeni: true, t: Object.values(w.DIZIN[id].t).map(t => t.n) };
  const d = { PROVA_DECKS: [] }; new Function("window", "_", rd(`words/${id}.js`))(d, x => x);
  return { yeni: false, t: d.PROVA_DECKS[0].topics.map(t => t.name) };
}
function page(c) {
  const s = sample(c.l), url = SITE + c.slug + "/", h1 = `Ücretsiz ${c.nm} dersleri`, L = LV.map(v => [v.toUpperCase(), topics(c.l + "-" + v)]), eski = L.filter(x => !x[1].yeni).map(x => x[0]);
  const title = `${h1}: A1'den C1'e konu konu | Prova`, desc = `${c.nm} A1, A2, B1, B2 ve C1 dersleri: kelime, gramer, okuma, dinleme, konuşma ve yazma. Konu listesi, Türkçe açıklamalı örnek ders ve alıştırma.`;
  const ld = { "@context": "https://schema.org", "@type": "Course", name: `${c.nm} dersleri (A1–C1)`, description: desc, url, inLanguage: "tr", provider: { "@type": "Organization", name: "Prova", url: SITE } };
  const cta = `<a class="btn hl" href="../#k-${c.l}-a1">A1 derslerine başla</a>`;
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Prova"><meta property="og:locale" content="tr_TR">
<meta property="og:title" content="${e(h1)}"><meta property="og:description" content="${e(desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}img/og-dersler.jpg">
<meta name="theme-color" content="#e6eaf3">
<link rel="icon" type="image/png" sizes="192x192" href="../icons/icon-192.png">
<link rel="icon" type="image/png" sizes="32x32" href="../icons/favicon-32.png">
<link rel="stylesheet" href="../sinav.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>
<body>
<header><a class="brand" href="../">Prova<span>.</span></a><a class="btn sm" href="../">Siteye git</a></header>
<div class="hero"><h1>${e(h1)}</h1><p>${c.acc} A1'den C1'e kadar konu konu öğren. Aşağıda her seviyenin konularını ve A1'in ilk konusundan Türkçe açıklamalı bir örnek bulursun.</p><p class="acts">${cta}<a class="btn gl" href="#ornek">Örnek derse bak</a></p></div>
<main>
<section><h2>Seviyeler ve konular</h2>
<dl class="mods">${L.map(([v, t]) => `<div><dt>${c.nm} ${v} · ${t.t.length} konu</dt><dd>${e(t.t.join(", "))}</dd></div>`).join("")}</dl></section>
<section><h2>Bir konu nasıl ilerler?</h2><p>Her konu kelime, gramer ve cümle kurma dersleriyle başlar. Sonra aynı konuda bir metin okur, bir konuşma dinler, sesli konuşur ve kendi metnini yazarsın. Konu sonunda kısa bir test vardır.</p>${eski.length ? `<p>${e(eski.join(", "))} şimdilik kelime ve cümle derslerinden oluşuyor.</p>` : ""}</section>
<section id="ornek"><h2>Örnek gramer: ${e(s.rule.h)}</h2><p>${e(s.rule.p)}</p>
<dl class="voc">${s.rule.t.map(t => `<div><dt lang="${c.l}">${e(t[0])}${t[1] ? " / " + e(t[1]) : ""}</dt><dd>${e(t[2])}</dd></div>`).join("")}</dl>
<h3>Örnek cümleler</h3><dl class="mods">${s.rule.ex.map(x => `<div><dt lang="${c.l}">${e(x[0])}</dt><dd>${e(x[1])}</dd></div>`).join("")}</dl></section>
<section><h2>Boşluğu doldur</h2><p>Doğru kelimeyi seç, sonra cevabı aç.</p>
<ol class="qs">${s.gaps.map((g, i) => { const o = [g[1], ...g[2]]; for (let k = 0; k < i % 3; k++) o.push(o.shift()); return `<li><p class="q" lang="${c.l}">${e(g[0].replace("___", "_____"))}</p><p class="mut">${e(g[3])}</p><ul class="o" lang="${c.l}">${o.map((x, j) => `<li><b>${"abc"[j]})</b> ${e(x)}</li>`).join("")}</ul>
<details><summary>Cevabı göster</summary><p><b lang="${c.l}">${e(g[1])}</b></p><p>${e(g[4])}</p></details></li>`; }).join("\n")}</ol></section>
<section><h2>İlk kelimeler</h2><dl class="voc">${s.words.map(v => `<div><dt lang="${c.l}">${e(v[0])}</dt><dd>${e(v[1])}</dd></div>`).join("")}</dl></section>
<section><h2>Sık sorulanlar</h2><h3>Dersler ücretsiz mi?</h3><p>Evet, şu an bütün seviyeler ücretsiz. A1'in ilk dersini hesap açmadan denersin; devam etmek için Google hesabınla ya da e-postana gelen kodla giriş yaparsın. Kart gerekmez.</p><h3>Hiç ${c.nm} bilmiyorum, nereden başlamalıyım?</h3><p>A1'in ilk konusundan. Açıklamalar Türkçedir ve her ders bir öncekinin üstüne kurulur.</p><h3>Sertifika veriliyor mu?</h3><p>Bir seviyenin bütün derslerini bitirip konu testlerini geçince adına sertifika alırsın. Bu, resmî bir dil sınavı sertifikası değildir.</p>
<h3>Sınava hazırlananlar için</h3><ul>${[0, 2, 4].filter(i => c.ex[i]).map(i => `<li><a href="../${c.ex[i]}/">${c.ex[i + 1]}</a></li>`).join("")}</ul></section>
<section class="end"><h2>İlk dersine bugün başla</h2><p>Kaldığın yerden telefonda ve bilgisayarda devam edersin.</p><p class="acts">${cta}</p></section>
</main>
<footer><nav aria-label="Diğer diller">${PAGES.filter(x => x !== c).map(x => `<a href="../${x.slug}/">${x.nm} dersleri</a>`).join("")}</nav>
<p class="mut">Prova bağımsız bir alıştırma sitesidir, sınav kurumlarıyla bağlantısı yoktur. <a href="../gizlilik.html">Gizlilik</a></p></footer>
<script>window.PROVA_GA_PAGE=["${c.slug}/","${e(h1)}"]</script><script src="../config.js"></script><script src="../analytics.js"></script><script>PROVA_GA()</script>
</body>
</html>
`;
}
if (require.main === module) PAGES.forEach(c => { fs.mkdirSync(path.join(root, c.slug), { recursive: true }); fs.writeFileSync(path.join(root, c.slug, "index.html"), page(c)); });
