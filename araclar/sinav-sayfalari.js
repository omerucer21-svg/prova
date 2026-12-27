/* Google'da bulunan, girişsiz okunan sınav sayfalarını ve sitemap.xml'i üretir. Çalıştır: node araclar/sinav-sayfalari.js
   Örnek sorular sets/ içindeki denemelerden gelir. Yeni sınav için PAGES'e bir satır ekle. */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
global.window = global; global._ = x => x;
fs.readdirSync(root + "/sets").forEach(f => (0, eval)(fs.readFileSync(root + "/sets/" + f, "utf8")));
const SITE = "https://provaday.com/", DAY = new Date().toISOString().slice(0, 10);
const PAGES = [
  { slug: "goethe-a1-deneme", set: "de-a1-1", nm: "Goethe A1", l: "de", part: 3, h1: "Goethe A1 deneme sınavı", title: "Goethe A1 deneme sınavı: örnek sorular, süre ve puanlama | Prova",
    desc: "Goethe-Zertifikat A1 (Start Deutsch 1) sınavının bölümleri, süreleri ve geçme puanı. Çözümlü örnek Lesen soruları ve ücretsiz tam deneme.",
    lead: "Start Deutsch 1 dört bölümden oluşur ve yaklaşık 80 dakika sürer. Aşağıda sınavın yapısını, geçme puanını ve Türkçe açıklamalı beş örnek soruyu bulursun.",
    q: "Tabelalar ve kısa duyurular (Lesen Teil 3)", ask: "Metni oku, cümle doğruysa Richtig, yanlışsa Falsch de. Sonra cevabı aç.", deck: "de-a1",
    faq: [["Goethe A1'i geçmek için kaç puan gerekir?", "100 üzerinden en az 60. Dört bölümün puanı toplanır, bir bölümden düşük almak tek başına kalmana yol açmaz."], ["Konuşma sınavı tek kişilik mi?", "Hayır, en fazla dört kişilik grupla yapılır. Kendini tanıtırsın, soru sorup cevaplarsın ve rica edersin. Hazırlık süresi yoktur."], ["Yazmada ne istenir?", "Bir formda beş eksik bilgiyi doldurursun, sonra yaklaşık 30 kelimelik kısa bir mesaj yazarsın."]] },
  { slug: "goethe-b1-deneme", set: "de-b1-1", nm: "Goethe B1", l: "de", part: 4, take: 4, h1: "Goethe B1 deneme sınavı", title: "Goethe B1 deneme sınavı: örnek sorular, süre ve puanlama | Prova",
    desc: "Goethe-Zertifikat B1 sınavının dört modülü, süreleri ve geçme puanı. Çözümlü örnek Lesen soruları ve ücretsiz üç tam deneme.",
    lead: "Goethe B1 dört ayrı modüldür: Lesen, Hören, Schreiben, Sprechen. Her modül ayrı puanlanır ve ayrı belgelenir. Aşağıda yapıyı ve açıklamalı dört örnek soruyu bulursun.",
    q: "Okur yorumları (Lesen Teil 4)", ask: "Yorumu oku ve karar ver: Kişi mağazaların pazar günü açılmasından yana mı? Ja ya da Nein de, sonra cevabı aç.", deck: "de-b1",
    faq: [["Goethe B1'i geçmek için kaç puan gerekir?", "Her modülde 100 üzerinden en az 60. Bir modülden kalırsan diğerlerinin sonucu yanmaz."], ["Modüllere ayrı ayrı girebilir miyim?", "Evet. Dört modül tek tek ya da birlikte alınabilir; dört modülün belgesi birlikte tam sertifika sayılır."], ["Yazmada kaç görev var?", "60 dakikada üç görev: yaklaşık 80, 80 ve 40 kelime."]] },
  { slug: "ielts-general-training-deneme", set: "en-gt-1", nm: "IELTS General Training", l: "en", part: 1, items: [1, 6], h1: "IELTS General Training deneme sınavı", title: "IELTS General Training deneme sınavı: örnek sorular ve band puanı | Prova",
    desc: "IELTS General Training sınavının bölümleri, süreleri ve band hesabı. Çözümlü örnek Reading soruları ve ücretsiz dört tam deneme.",
    lead: "IELTS General Training dört bölümdür ve sonuç 0 ile 9 arası bir band puanıdır. Aşağıda yapıyı, band hesabını ve açıklamalı altı örnek Reading sorusunu bulursun.",
    q: "Kurs ilanları (Reading Section 1)", ask: "Beş kurs ilanını oku. Her cümle hangi kursa (A–E) uyuyor? Aynı harfi birden çok kez kullanabilirsin.", deck: "en-b1",
    faq: [["IELTS'te geçme puanı var mı?", "Yok. Gereken bandı başvurduğun kurum belirler. Genel band, dört bölümün ortalamasıdır."], ["Listening kaydı kaç kez çalınır?", "Bir kez. Bu yüzden soruları kayıt başlamadan okumak önemlidir."], ["Writing'de ne yazılır?", "Task 1'de en az 150 kelimelik bir mektup, Task 2'de en az 250 kelimelik bir deneme. Task 2 iki kat ağırlıklıdır."]] },
  { slug: "cils-a1-deneme", set: "it-a1-1", nm: "CILS A1", l: "it", part: 2, h1: "CILS A1 deneme sınavı", title: "CILS A1 deneme sınavı: örnek sorular, süre ve puanlama | Prova",
    desc: "İtalyanca CILS A1 sınavının beş bölümü, süreleri ve geçme puanı. Çözümlü örnek Lettura soruları ve ücretsiz üç tam deneme.",
    lead: "CILS A1 beş beceriyi ayrı ayrı ölçer: dinleme, okuma, dil yapıları, yazma ve konuşma. Aşağıda yapıyı, geçme kuralını ve açıklamalı dört örnek soruyu bulursun.",
    q: "Kısa ilanlar (Lettura, 2. bölüm)", ask: "İlanı oku ve doğru bilgiyi seç. Sonra cevabı aç.", deck: "it-a1",
    faq: [["CILS A1'i geçmek için kaç puan gerekir?", "Beş becerinin her birinde 12 üzerinden en az 7. Toplam puanın yüksek olması tek başına yetmez."], ["CILS'i kim verir?", "Siena Yabancılar Üniversitesi (Università per Stranieri di Siena)."], ["Entegrasyon sınavıyla aynı mı?", "Hayır. Bu sayfa standart CILS A1 içindir. \"Integrazione in Italia\" modülünün bölüm yapısı farklıdır, kaydolurken hangisini istediğini kontrol et."]] },
  { slug: "dele-a1-deneme", set: "es-a1-1", nm: "DELE A1", l: "es", part: 4, take: 5, text: true, h1: "DELE A1 deneme sınavı", title: "DELE A1 deneme sınavı: örnek sorular, süre ve puanlama | Prova",
    desc: "İspanyolca DELE A1 sınavının dört bölümü, süreleri ve geçme puanı. Çözümlü örnek okuma soruları ve ücretsiz üç tam deneme.",
    lead: "DELE A1 dört bölümden oluşur: okuma, dinleme, yazma ve konuşma. Aşağıda yapıyı, geçme kuralını ve açıklamalı beş örnek soruyu bulursun.",
    q: "Bir fırının hikâyesi (Comprensión de lectura, Tarea 4)", ask: "Metni oku, doğru şıkkı seç. Sonra cevabı aç.", deck: "es-a1",
    faq: [["DELE A1'i geçmek için kaç puan gerekir?", "İki grupta da 50 üzerinden en az 30: okuma + yazma ve dinleme + konuşma. Bir grubun yüksek puanı diğerini kurtarmaz."], ["Dinleme kayıtları kaç kez çalınır?", "Her kayıt iki kez çalınır. Bölüm 25 dakika sürer ve 25 soru vardır."], ["Konuşma sınavında hazırlık süresi var mı?", "Evet, 10 dakika. Kendini tanıtmayı ve seçtiğin konuyu bu sürede hazırlarsın, not alabilirsin."]] },
  { slug: "delf-a1-deneme", set: "fr-a1-1", nm: "DELF A1", l: "fr", part: 4, take: 5, text: true, h1: "DELF A1 deneme sınavı", title: "DELF A1 deneme sınavı: örnek sorular, süre ve puanlama | Prova",
    desc: "Fransızca DELF A1 sınavının dört bölümü, süreleri ve geçme puanı. Çözümlü örnek okuma soruları ve ücretsiz üç tam deneme.",
    lead: "DELF A1 dört bölümden oluşur: dinleme, okuma, yazma ve konuşma. Aşağıda yapıyı, geçme kuralını ve açıklamalı beş örnek soruyu bulursun.",
    q: "Kitap dolu bir otobüs (Compréhension des écrits, Exercice 4)", ask: "Metni oku, doğru şıkkı seç. Sonra cevabı aç.", deck: "fr-a1",
    faq: [["DELF A1'i geçmek için kaç puan gerekir?", "100 üzerinden en az 50. Ayrıca her bölümden 25 üzerinden en az 5 almalısın; bir bölümde 5'in altında kalırsan toplamın yetse de geçemezsin."], ["Yazmada ne istenir?", "10 bilgilik bir form doldurursun, sonra en az 40 kelimelik kısa bir mesaj yazarsın. Süre 30 dakikadır."], ["Konuşma sınavında hazırlık süresi var mı?", "Evet, 10 dakika. Konuşma 5–7 dakika sürer: soruları cevaplarsın, kartlardaki kelimelerle soru sorarsın ve bir alışveriş sahnesi canlandırırsın."]] }
];
const e = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const nl = s => e(s).replace(/\n/g, "<br>");
function item(i, p, s, l) {
  const rf = { rf: { R: "Richtig", F: "Falsch" }, jn: { J: "Ja", N: "Nein" } }[p.type];
  const ans = rf ? rf[i.a] : i.o ? i.a + ") " + i.o[i.a] : i.a, by = i.who ? `<p class="who" lang="${l}">${e(i.who)}</p>` : "";
  return `<li>${by}${i.pre || i.text ? `<p class="txt" lang="${l}">${nl(i.pre || i.text)}</p>` : ""}${i.q && !(i.who) ? `<p class="q" lang="${l}">${nl(i.q)}</p>` : ""}${i.o ? `<ul class="o" lang="${l}">${Object.entries(i.o).map(([k, v]) => `<li><b>${k})</b> ${nl(v)}</li>`).join("")}</ul>` : ""}
<details><summary>Cevabı göster</summary><p><b lang="${l}">${e(ans)}</b></p><p>${e(i.why)}</p></details></li>`;
}
/* Yapılandırılmış veri: sayfada görünen bilgilerin aynısı (Google için) */
function ld(c, url) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [
    { "@type": "LearningResource", name: c.h1, url, inLanguage: "tr", learningResourceType: "Deneme sınavı", isAccessibleForFree: true, teaches: c.nm, provider: { "@type": "Organization", name: "Prova", url: SITE } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Prova", item: SITE }, { "@type": "ListItem", position: 2, name: c.h1, item: url }] },
    { "@type": "FAQPage", mainEntity: c.faq.map(f => ({ "@type": "Question", name: f[0], acceptedAnswer: { "@type": "Answer", text: f[1] } })) }
  ] }).replace(/</g, "\\u003c");
}
function page(c) {
  const s = PROVA_SETS.find(x => x.id === c.set), p = s.lesen.parts.find(x => x.n === c.part), url = SITE + c.slug + "/";
  let it = p.items; if (c.items) it = it.filter(i => i.n >= c.items[0] && i.n <= c.items[1]); if (c.take) it = it.slice(0, c.take);
  const tx = c.items ? p.texts.filter(t => (t.forItems || []).includes(c.items[0])) : c.text ? p.texts : [];
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(c.title)}</title>
<meta name="description" content="${e(c.desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Prova"><meta property="og:locale" content="tr_TR">
<meta property="og:title" content="${e(c.h1)}"><meta property="og:description" content="${e(c.desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}img/og-dersler.jpg">
<meta name="theme-color" content="#e6eaf3">
<link rel="icon" type="image/png" sizes="192x192" href="../icons/icon-192.png">
<link rel="icon" type="image/png" sizes="32x32" href="../icons/favicon-32.png">
<link rel="stylesheet" href="../sinav.css">
<script type="application/ld+json">${ld(c, url)}</script>
</head>
<body>
<header><a class="brand" href="../">Prova<span>.</span></a><a class="btn sm" href="../">Siteye git</a></header>
<div class="hero"><h1>${e(c.h1)}</h1><p>${e(c.lead)}</p><p class="acts"><a class="btn hl" href="../#s-${c.set}">Tam denemeyi çöz</a><a class="btn gl" href="#ornek">Örnek sorulara bak</a></p></div>
<main>
<section><h2>Sınavın bölümleri</h2>
<dl class="mods">${s.order.map(m => `<div><dt><span lang="${c.l}">${e(s.mods[m].name)}</span> · ${e(s.mods[m].tr)}</dt><dd>${e(s.mods[m].info)}</dd></div>`).join("")}</dl>
<h3>Puanlama</h3><p>${e(s.scoring.rule)}</p></section>
<section id="ornek"><h2>${e(c.q)}</h2><p>${e(c.ask)}</p>
${tx.map(t => `<div class="txt" lang="${c.l}"><h3>${e(t.title)}</h3>${t.body.map(b => `<p>${e(b)}</p>`).join("")}</div>`).join("")}
<ol class="qs" start="1">${it.map(i => item(i, p, s, c.l)).join("\n")}</ol>
<p class="mut">Sorular Prova için özgün yazıldı, resmi sınav materyali değildir.</p></section>
${p.vocab && !c.items ? `<section><h2>Bu bölümden kelimeler</h2><dl class="voc">${p.vocab.map(v => `<div><dt lang="${c.l}">${e(v[0])}</dt><dd>${e(v[1])}</dd></div>`).join("")}</dl></section>` : ""}
<section><h2>Sık sorulanlar</h2>${c.faq.map(f => `<h3>${e(f[0])}</h3><p>${e(f[1])}</p>`).join("")}
${s.links ? `<h3>Resmi örnekler</h3><ul>${s.links.map(k => `<li><a href="${e(k.url)}" rel="noopener">${e(k.t)}</a></li>`).join("")}</ul>` : ""}</section>
<section class="end"><h2>Bütün bölümleri süreyle çöz</h2><p>Prova'da denemenin tamamı var: sonunda puanını, geçme sınırına uzaklığını ve en çok hata yaptığın soru tiplerini görürsün. Ücretsiz, Google hesabınla giriş yaparsın.</p>
<p class="acts"><a class="btn hl" href="../#s-${c.set}">Tam denemeyi çöz</a><a class="btn gl" href="../#k-${c.deck}">Önce kelime çalış</a></p></section>
</main>
<footer><nav aria-label="Diğer sınavlar">${PAGES.filter(x => x !== c).map(x => `<a href="../${x.slug}/">${e(x.h1)}</a>`).join("")}</nav>
<p class="mut">Prova bağımsız bir alıştırma sitesidir, sınav kurumlarıyla bağlantısı yoktur. <a href="../gizlilik.html">Gizlilik</a></p></footer>
<script>window.PROVA_GA_PAGE=["${c.slug}/","${e(c.h1)}"]</script><script src="../config.js"></script><script src="../analytics.js"></script><script>PROVA_GA()</script>
</body>
</html>
`;
}
PAGES.forEach(c => { fs.mkdirSync(path.join(root, c.slug), { recursive: true }); fs.writeFileSync(path.join(root, c.slug, "index.html"), page(c)); });
fs.writeFileSync(root + "/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${["", ...require("./ders-sayfalari.js").map(c => c.slug + "/"), ...PAGES.map(c => c.slug + "/"), "team/", "gizlilik.html"].map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${DAY}</lastmod></url>`).join("\n")}
</urlset>
`);
