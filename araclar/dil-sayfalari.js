/* Prova'nın İngilizce ve Arapça tanıtım sayfalarını üretir (en/, ar/). Çalıştır: node araclar/dil-sayfalari.js
   Seviyeler index.html'deki dosya listesinden, hesapsız denenebilen diller ders/dizin.js'ten okunur. Buradan siteye geçen ziyaretçiye site o dilde açılır. */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), rd = f => fs.readFileSync(path.join(root, f), "utf8");
const SITE = "https://provaday.com/", w = {}; new Function("window", rd("ders/dizin.js"))(w);
const src = [...rd("index.html").matchAll(/src="((?:sets|words)\/[^"]+)"/g)].map(m => m[1]);
const lv = (dir, l) => [...new Set(src.map(f => (f.match(new RegExp(`^${dir}/${l}-(\\w\\w)${dir === "sets" ? "-\\d+" : ""}\\.js$`)) || [])[1]).filter(Boolean))].map(x => x.toUpperCase()).sort();
const EX = { de: "Goethe", en: "IELTS", it: "CILS", fr: "DELF", es: "DELE" }, LN = ["de", "en", "it", "fr", "es"];
const T = {
  en: { dir: "ltr", loc: "en_GB", idx: w.DIZIN_EN, name: { de: "German", en: "English", it: "Italian", fr: "French", es: "Spanish" },
    title: "Free language lessons and Goethe, IELTS, CILS mock exams | Prova", desc: "Learn German, English, Italian, French or Spanish step by step from A1 to C1, then test yourself with timed Goethe, IELTS, CILS, DELE and DELF style mock exams.",
    h1: "Learn a little every day, walk into the exam ready", lead: "Prova has free lessons in five languages and timed mock exams that follow the structure of the real ones. The site is available in English.",
    go: "Open Prova in English", try: x => `Try a ${x} lesson, no account`, hl: "Languages and exams", les: a => `Lessons ${a}`, mock: x => `Mock exams: ${x}`,
    hh: "How it works", how: [["Pick a language and level", "Start from A1 or from the level you need."], ["Study topic by topic", "Learn the words, build sentences with them and repeat what you got wrong."], ["Take a timed mock exam", "Same sections and timing as the real exam. At the end you see your score for each section and the question types you find hardest."]],
    hf: "Questions", faq: [["Is it free?", "Yes, everything is free at the moment and no card is needed."], ["Do I need an account?", "You can try a first lesson without one. To save your progress and take mock exams, sign in with Google or with a code sent to your email."], ["Do I get a certificate?", "When you finish every lesson of a level and pass its topic tests, you get a Prova certificate in your name. It is not an official language exam certificate."]],
    end: "Start your first lesson today", endp: "Pick up where you left off on your phone or computer.", disc: "Prova is an independent practice site and is not affiliated with any exam board.", priv: "Privacy", nav: "Site languages" },
  ar: { dir: "rtl", loc: "ar_AR", idx: w.DIZIN_AR, name: { de: "الألمانية", en: "الإنجليزية", it: "الإيطالية", fr: "الفرنسية", es: "الإسبانية" },
    title: "دروس لغات مجانية واختبارات Goethe وIELTS تجريبية | Prova", desc: "تعلّم الألمانية أو الإنجليزية أو الإيطالية أو الفرنسية أو الإسبانية خطوة بخطوة من A1 إلى C1، ثم اختبر نفسك باختبارات تجريبية على نمط Goethe وIELTS وCILS وDELE وDELF.",
    h1: "تعلّم قليلًا كل يوم وادخل الامتحان مستعدًا", lead: "يقدّم Prova دروسًا مجانية بخمس لغات واختبارات تجريبية محددة الوقت تتبع بنية الامتحان الحقيقي. الموقع متاح باللغة العربية.",
    go: "افتح Prova بالعربية", try: x => `جرّب درسًا في ${x} دون حساب`, hl: "اللغات والامتحانات", les: a => `دروس <bdi>${a}</bdi>`, mock: x => `اختبارات تجريبية: <bdi>${x}</bdi>`,
    hh: "كيف يعمل", how: [["اختر اللغة والمستوى", "ابدأ من A1 أو من المستوى الذي تحتاجه."], ["ادرس موضوعًا بعد موضوع", "تعلّم الكلمات، وكوّن بها جملًا، وراجع ما أخطأت فيه."], ["حلّ اختبارًا تجريبيًا محدد الوقت", "الأقسام والمدة كما في الامتحان الحقيقي. في النهاية ترى نتيجة كل قسم وأنواع الأسئلة الأصعب عليك."]],
    hf: "أسئلة شائعة", faq: [["هل الموقع مجاني؟", "نعم، كل شيء مجاني حاليًا ولا حاجة إلى بطاقة."], ["هل أحتاج إلى حساب؟", "يمكنك تجربة الدرس الأول دون حساب. لحفظ تقدمك وحل الاختبارات سجّل الدخول بحساب Google أو برمز يصلك بالبريد الإلكتروني."], ["هل أحصل على شهادة؟", "عندما تنهي كل دروس المستوى وتجتاز اختبارات مواضيعه تحصل على شهادة من Prova باسمك. وهي ليست شهادة امتحان لغة رسمية."]],
    end: "ابدأ درسك الأول اليوم", endp: "تابع من حيث توقفت على هاتفك أو حاسوبك.", disc: "Prova موقع تدريب مستقل ولا تربطه صلة بأي جهة امتحانات.", priv: "الخصوصية", nav: "لغات الموقع" }
};
const e = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ALT = `<link rel="alternate" hreflang="tr" href="${SITE}">\n<link rel="alternate" hreflang="en" href="${SITE}en/">\n<link rel="alternate" hreflang="ar" href="${SITE}ar/">\n<link rel="alternate" hreflang="x-default" href="${SITE}en/">`;
function page(k) {
  const t = T[k], url = SITE + k + "/", tr = LN.filter(l => l !== k && t.idx[l + "-a1"]);
  const row = l => { const a = lv("words", l), x = lv("sets", l).map(v => ({ GT: "General Training", AC: "Academic" }[v] || v)); return `<div><dt>${t.name[l]}</dt><dd>${t.les(a[0] + "–" + a[a.length - 1])}</dd><dd>${t.mock(EX[l] + " " + x.join(", "))}</dd></div>`; };
  const ld = { "@context": "https://schema.org", "@graph": [{ "@type": "WebPage", name: t.h1, description: t.desc, url, inLanguage: k, isPartOf: { "@id": SITE + "#site" }, publisher: { "@type": "Organization", "@id": SITE + "#org", name: "Prova", url: SITE } }] };
  return `<!DOCTYPE html>
<html lang="${k}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(t.title)}</title>
<meta name="description" content="${e(t.desc)}">
<link rel="canonical" href="${url}">
${ALT}
<meta property="og:type" content="website"><meta property="og:site_name" content="Prova"><meta property="og:locale" content="${t.loc}">
<meta property="og:title" content="${e(t.h1)}"><meta property="og:description" content="${e(t.desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}img/og-dersler.jpg">
<meta name="theme-color" content="#e6eaf3">
<link rel="icon" type="image/png" sizes="192x192" href="../icons/icon-192.png">
<link rel="icon" type="image/png" sizes="32x32" href="../icons/favicon-32.png">
<link rel="stylesheet" href="../sinav.css">${k === "ar" ? `\n<style>h1,h2{line-height:1.35}.hero h1{font-size:clamp(36px,6vw,60px)}</style>` : ""}
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>
<body>
<header><a class="brand" dir="ltr" href="../">Prova<span>.</span></a><a class="btn sm" href="../">${e(t.go)}</a></header>
<div class="hero"><h1>${e(t.h1)}</h1><p>${e(t.lead)}</p><p class="acts"><a class="btn hl" href="../#k-${tr[0]}-a1">${e(t.try(t.name[tr[0]]))}</a><a class="btn gl" href="../">${e(t.go)}</a></p></div>
<main>
<section><h2>${e(t.hl)}</h2><dl class="mods">${LN.map(row).join("")}</dl></section>
<section><h2>${e(t.hh)}</h2>${t.how.map(x => `<h3>${e(x[0])}</h3><p>${e(x[1])}</p>`).join("")}</section>
<section><h2>${e(t.hf)}</h2>${t.faq.map(x => `<h3>${e(x[0])}</h3><p>${e(x[1])}</p>`).join("")}</section>
<section class="end"><h2>${e(t.end)}</h2><p>${e(t.endp)}</p><p class="acts">${tr.map(l => `<a class="btn hl" href="../#k-${l}-a1">${e(t.name[l])}</a>`).join("")}</p></section>
</main>
<footer><nav aria-label="${e(t.nav)}"><a href="../" hreflang="tr" lang="tr" data-l="tr">Türkçe</a>${Object.keys(T).filter(x => x !== k).map(x => `<a href="../${x}/" hreflang="${x}" lang="${x}">${x === "ar" ? "العربية" : "English"}</a>`).join("")}</nav>
<p class="mut">${e(t.disc)} <a href="../gizlilik.html#en">${e(t.priv)}</a></p></footer>
<script>document.addEventListener("click",function(ev){var a=ev.target.closest&&ev.target.closest('a[href^="../"]');if(!a||/\\.\\.\\/(en|ar)\\//.test(a.getAttribute("href")))return;try{localStorage.setItem("prova.lang",a.dataset.l||"${k}")}catch(x){}})</script>
<script>window.PROVA_GA_PAGE=["${k}/","Prova ${k}"]</script><script src="../config.js"></script><script src="../analytics.js"></script><script>PROVA_GA()</script>
</body>
</html>
`;
}
Object.keys(T).forEach(k => { fs.mkdirSync(path.join(root, k), { recursive: true }); fs.writeFileSync(path.join(root, k, "index.html"), page(k)); });
