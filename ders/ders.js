/* Akademi'nin ders oynatıcısı: kelime, gramer, cümle, okuma, dinleme, konuşma, yazma, konu testi, günlük tekrar ve seviye denemesi.
   Akademi sayfasının ortasındaki alana yerleşir (app.js renderYeni); sol yol, profil, XP ve kayıt app.js'tedir. Tasarım sınıfları index.html'dekilerdir. */
(() => {
"use strict";
/* Konu dosyaları K({...}) ile gelir (kısa biçim, bak: README-ders.md); seviye listesi seviyeler.js içinde. */
const LV = window.SEVIYE; let app = null, H = null; const live = { set textContent(t) {} };
const KEY = "prova.ders", OPEN = /[?&]acik=1/.test(location.search);
/* dile bağlı her şey burada: ses, konuşma tanıma, yazılar, cevap karşılaştırma */
/* Ders ekranının yazıları: kaynak Türkçe, İngilizce arayüzde EN sözlüğü (ders içeriğinin İngilizcesi ders/<seviye>/en.js) */
const UI = ["tr", "ar"].includes(window.PROVA_UI) ? window.PROVA_UI : "en", EN = {"İngilizcesi hangisi?":"Which is the English?",
  "Bu cümleyi İngilizce kur":"Build this sentence in English",
  "İngilizcesini kendin yaz":"Write it in English yourself",
  "Cümleyi İngilizce yaz · Yazma":"Write the sentence in English · Writing",
  "Almancası hangisi?":"What is it in German?",
  "İtalyancası hangisi?":"What is it in Italian?",
  "Bu cümleyi İtalyanca kur":"Build this sentence in Italian",
  "İtalyancasını kendin yaz":"Write it in Italian yourself",
  "Cümleyi İtalyanca yaz · Yazma":"Write the sentence in Italian · Writing",
  "İspanyolcası hangisi?":"What is it in Spanish?",
  "Bu cümleyi İspanyolca kur":"Build this sentence in Spanish",
  "İspanyolcasını kendin yaz":"Write it in Spanish yourself",
  "Cümleyi İspanyolca yaz · Yazma":"Write the sentence in Spanish · Writing",
  "Fransızcası hangisi?":"What is it in French?",
  "Bu cümleyi Fransızca kur":"Build this sentence in French",
  "Fransızcasını kendin yaz":"Write it in French yourself",
  "Cümleyi Fransızca yaz · Yazma":"Write the sentence in French · Writing",
  "İspanyolcada soru ve ünlem işareti cümlenin başına ters de konur: ¿…?, ¡…!":"In Spanish, questions and exclamations also open with an upside-down mark: ¿…?, ¡…!",
  "Bu cümleyi Almanca kur":"Build this sentence in German",
  "Almancasını kendin yaz":"Write it in German yourself",
  "Cümleyi Almanca yaz · Yazma":"Write the sentence in German · Writing",
  "{l} denemesi {n}":"{l} mock exam {n}",
  "Konu {n}":"Topic {n}",
  "{n} kelime. Önce kartlarla tanı, sonra sorularla pekiştir. Yanlış yaptığın kelime dersin sonunda yeniden sorulur.":"{n} words. Meet them on cards first, then practise with questions. Words you get wrong come back at the end of the lesson.",
  "{n} soru: okuma, dinleme, yazma ve konuşma. %{p} ile geçilir, her beceriden en az 1 doğru gerekir.":"{n} questions: reading, listening, writing and speaking. The pass mark is {p}%, with at least 1 correct answer in each skill.",
  "yaklaşık {n} dk":"about {n} min",
  "Ders {a} / {b}":"Lesson {a} / {b}",
  "Rolün: {w}":"Your role: {w}",
  "{n} kelime":"{n} words",
  "En az {a} cümle (sende {b})":"At least {a} sentences (you have {b})",
  "{a} kelime civarı (sende {b})":"About {a} words (you have {b})",
  "Asıl cümle: {s}":"The sentence: {s}",
  "Duyulan:":"I heard:",
  "Doğrusu:":"Correct:",
  "Doğru cevap:":"Correct answer:",
  "{n} tekrarın {k} tanesini ilk denemede bildin. Yanlışlar yarın yeniden gelir.":"You got {k} of {n} right first time. The ones you missed come back tomorrow.",
  "{l} denemesini geçtin":"You passed the {l} mock exam",
  "{n} dakika":"{n} min",
  "Geçmek için toplamda %{p} ve her beceriden en az 1 doğru gerekir. Sorular her denemede değişir.":"To pass you need {p}% overall and at least 1 correct answer in each skill. The questions change every time.",
  "{d} dersine dön":"Back to the {d} lesson",
  "{n} adımın {k} tanesini ilk denemede bildin.":"You got {k} of {n} steps right first time.",
  "Kontrol listesinin %{p}'i tamam.":"You completed {p}% of the checklist.",
  "Sıradaki: {d}":"Next: {d}",
  "Cümleler ve “I” büyük harfle":"Capital letters at the start of sentences and for “I”",
  "Cümle büyük harfle başlar, sonuna nokta ya da soru işareti konur.":"A sentence starts with a capital letter and ends with a full stop or question mark.",
  "Cümleler büyük harfle başlıyor":"Sentences start with a capital letter",
  "Cümle ve bütün isimler büyük harfle başlar, cümlenin sonuna nokta ya da soru işareti konur.":"The sentence and every noun start with a capital letter, and the sentence ends with a full stop or question mark.",
  "Dinlerken metni takip et, okunan cümle işaretlenir. Bir cümleyi tek başına dinlemek için yanındaki hoparlöre dokun.":"Follow the text while you listen; the line being read is highlighted. To hear one line on its own, tap the speaker next to it.",
  "Önce metne bakmadan dinle. Takılırsan metni aç.":"Listen without the text first. If you get stuck, open it.",
  "Isınma: Karışan mesajın cümlelerini sırayla seç.":"Warm-up: tap the sentences of the mixed-up message in order.",
  "Konu testi":"Topic test",
  "Kelime":"Words",
  "Gramer":"Grammar",
  "Cümle kurma":"Sentence building",
  "Okuma":"Reading",
  "Dinleme":"Listening",
  "Konuşma":"Speaking",
  "Yazma":"Writing",
  "Günlük tekrar":"Daily review",
  "Seviye denemesi":"Mock exam",
  "Mikrofona izin verilmedi. Adres çubuğundan izin ver ya da bu adımı geç.":"The microphone is blocked. Allow it in the address bar or skip this step.",
  "Bu tarayıcı konuşma tanımaya izin vermiyor. Chrome'da dene ya da geç.":"This browser doesn't allow speech recognition. Try Chrome or skip.",
  "Konuşma tanıma için Apple cihazında Dikte açık olmalı: Ayarlar'da Klavye bölümünden aç.":"Speech recognition needs Dictation on Apple devices: turn it on under Keyboard in Settings.",
  "Mikrofona izin verilmedi. Cihazının ayarlarından Prova'ya ya da tarayıcına mikrofon izni ver, ya da bu adımı geç.":"The microphone is blocked. Allow it for Prova or your browser in your device settings, or skip this step.",
  "Konuşma tanıma için internet gerekiyor.":"Speech recognition needs an internet connection.",
  "Mikrofon bulunamadı.":"No microphone found.",
  "Ses duyulmadı. Düğmeye basıp biraz daha yüksek sesle söyle.":"I didn't hear anything. Press the button and speak a little louder.",
  "Ne demek?":"What does it mean?",
  "Dinle, hangisi?":"Listen. Which one is it?",
  "Boşluğu doldur":"Fill in the gap",
  "Tekrar: önceki kelimeler":"Review: earlier words",
  "Cümlede kullan":"Use it in a sentence",
  "Artikeli hangisi?":"Which article?",
  "Metne göre cevapla":"Answer from the text",
  "Dinlediğine göre cevapla":"Answer from what you heard",
  "Mesaj yaz":"Write a message",
  "Devam et":"Continue",
  "Doğru!":"Correct!",
  "Yanlış":"Wrong",
  "Dinle":"Play",
  "Seçenekler":"Options",
  "Özel harfler":"Special letters",
  "Cümle başlangıçları":"Sentence starters",
  "Önce kuralı oku, sonra boşlukları doldur.":"Read the rule first, then fill in the gaps.",
  "Kelimeleri dizerek cümle kur, sonra kendi cümleni yaz.":"Put the words in order to build sentences, then write your own.",
  "Kısa metni oku, soruları cevapla.":"Read the short text and answer the questions.",
  "Diyaloğu metniyle birlikte dinle, soruları cevapla.":"Listen to the dialogue with its text and answer the questions.",
  "Dinleyip tekrar et, sonra karşılıklı konuş, en son kendini anlat.":"Listen and repeat, then have a conversation, and finally talk about yourself.",
  "Kendi metnini yaz, kontrol listesi ve örnekle karşılaştır.":"Write your own text and compare it with the checklist and the example.",
  "Tamamlandı":"Completed",
  "Sıradaki hedef":"Next goal",
  "Konu sonu testi":"Topic test",
  "Bu dersin kelimelerine göz at":"See the words in this lesson",
  "Testi başlat":"Start the test",
  "Derse başla":"Start the lesson",
  "Kaldığın yerden devam et":"Continue where you left off",
  "Baştan başla":"Start over",
  "Zayıf kelimeler":"Weak words",
  "{n} kelimenin {k} tanesini bildin. Üst üste 2 kez bildiğin kelime listeden çıkar.":"You got {k} of {n} words right. A word leaves the list after 2 correct answers in a row.",
  "Bu ders, önceki ders bitince açılır.":"This lesson opens when you finish the one before it.",
  "Cümleyi dinle":"Hear the sentence",
  "Sıradaki":"Next",
  "Alıştırmaya geç":"Go to the practice",
  "Bütün mesajı göster":"Show the whole text",
  "Diyaloğu dinle":"Play the dialogue",
  "Yavaş dinle":"Play slowly",
  "Metni göster":"Show the text",
  "Metinde işaretli.":"Highlighted in the text.",
  "Dinlediğin metin":"What you heard",
  "Kurduğun cümle":"Your sentence",
  "Kelimelere sırayla dokun":"Tap the words in order",
  "Cümlen":"Your sentence",
  "Cümleni yaz":"Write your sentence",
  "İpucu":"Hint",
  "Kontrol et":"Check",
  "Yardımcı kelimeler":"Helpful words",
  "Sesli dinle":"Listen",
  "Sorulara geç":"Go to the questions",
  "Yavaş":"Slow",
  "Durdur":"Stop",
  "Türkçesini gizle":"Hide English",
  "Türkçesini göster":"Show English",
  "Cümleyi sesli söyle · Konuşma":"Say the sentence out loud · Speaking",
  "Cümleyi göster (puan yarıya iner)":"Show the sentence (half marks)",
  "Dinle ve tekrar et":"Listen and repeat",
  "Yeniden dinle":"Listen again",
  "Sen":"You",
  "Cümleyi göster":"Show the sentence",
  "Kendin anlat":"Your turn to talk",
  "Kaydet":"Record",
  "Örneği oku ve dinle":"Read and hear the example",
  "Dersi bitir":"Finish the lesson",
  "Kaydını dinle ve söylediklerini yukarıda işaretle.":"Play your recording and tick what you said above.",
  "Isınma":"Warm-up",
  "Mesajın cümlelerini sırayla seç":"Tap the sentences of the message in order",
  "Mesaj burada oluşacak.":"The message will appear here.",
  "Bu cümle sıradaki değil. Selam başta, isim sonda olur.":"That isn't the next sentence. The greeting comes first and the name last.",
  "Kendi mesajına geç":"Go to your own message",
  "Metnin":"Your text",
  "Buraya yaz":"Write here",
  "Bir soru sordun":"You asked a question",
  "Kontrol listesi":"Checklist",
  "Bu liste gramer hatalarını yakalamaz. Metnini aşağıdaki örnekle karşılaştır.":"This list doesn't catch grammar mistakes. Compare your text with the example below.",
  "Örnek":"Example",
  "Yeniden kontrol et":"Check again",
  "Bu tarayıcı ses kaydedemiyor. Yine de sesli söyle, sonra örnekle karşılaştır.":"This browser can't record sound. Say it out loud anyway, then compare with the example.",
  "Yeniden kaydet":"Record again",
  "Kaydı bitir":"Stop recording",
  "Kayıt sürüyor. Kayıt yalnızca bu cihazda kalır, sayfayı kapatınca silinir.":"Recording. It stays on this device only and is deleted when you close the page.",
  "Konuşma tanımayı tarayıcın yapar, sesin onun hizmetine gönderilebilir.":"Your browser does the speech recognition and may send your voice to its own service.",
  "Mikrofonsuz geç":"Skip without microphone",
  "Geç":"Skip",
  "Bu tarayıcıda konuşma tanıma yok. Kendini kaydet ve asıl cümleyle karşılaştır. Puan verilmez.":"This browser has no speech recognition. Record yourself and compare with the sentence. No marks are given.",
  "Yeniden söyle":"Say it again",
  "Konuş":"Speak",
  "Dinliyorum…":"Listening…",
  "Duyamadım":"I didn't hear you",
  "Konuşma tanıma çalışmadı. Yeniden dene ya da geç.":"Speech recognition didn't work. Try again or skip.",
  "Anlaşıldı":"Understood",
  "Tam anlaşılmadı":"Not quite clear",
  "Doğrusunu dinle":"Hear it correctly",
  "Yola dön":"Back to the path",
  "Tekrar bitti":"Review finished",
  "Geçme sınırının altındasın":"You are below the pass mark",
  "Toplam":"Total",
  "Geçmek için toplamda %60 ve her beceride en az %50 gerekir.":"To pass you need 60% overall and at least 50% in each skill.",
  "Ölçülmeyen beceriler mikrofonla çözülünce ölçülür.":"Skills that were not measured are scored when you use a microphone.",
  "Bu, Prova'nın kendi denemesidir, resmî sınav sonucu değildir. Yazmada yalnızca uzunluk, noktalama ve istenen konular ölçülür.":"This is Prova's own mock exam, not an official exam result. For writing, only length, punctuation and the required points are measured.",
  "Tebrikler, konuyu geçtin!":"Well done, you passed the topic!",
  "Bu sefer baraja ulaşamadın":"Not quite this time",
  "Konuşma ölçülmedi. Testi mikrofonla çözersen dört beceri de tamamlanır.":"Speaking was not measured. Take the test with a microphone to complete all four skills.",
  "Dört beceriyi de kazandın.":"You have all four skills.",
  "Sıradaki konuya geç":"Go to the next topic",
  "Testi yeniden çöz":"Take the test again",
  "Ders tamamlandı!":"Lesson complete!",
  "Konuşma adımları puanlanmadı.":"The speaking steps were not scored.",
  "Konu sonu testine geç":"Go to the topic test",
  "Dersler yükleniyor…":"Loading lessons…"};
/* Arapçada dil/ar.js'te bulunmayan ders yazıları */
const AR_ = {"İtalyancası hangisi?":"ما مقابلها بالإيطالية؟","Bu cümleyi İtalyanca kur":"كوّن هذه الجملة بالإيطالية","İtalyancasını kendin yaz":"اكتبها بنفسك بالإيطالية","Cümleyi İtalyanca yaz · Yazma":"اكتب الجملة بالإيطالية · الكتابة",
  "İspanyolcası hangisi?":"ما مقابلها بالإسبانية؟","Bu cümleyi İspanyolca kur":"كوّن هذه الجملة بالإسبانية","İspanyolcasını kendin yaz":"اكتبها بنفسك بالإسبانية","Cümleyi İspanyolca yaz · Yazma":"اكتب الجملة بالإسبانية · الكتابة",
  "Fransızcası hangisi?":"ما مقابلها بالفرنسية؟","Bu cümleyi Fransızca kur":"كوّن هذه الجملة بالفرنسية","Fransızcasını kendin yaz":"اكتبها بنفسك بالفرنسية","Cümleyi Fransızca yaz · Yazma":"اكتب الجملة بالفرنسية · الكتابة",
  "İspanyolcada soru ve ünlem işareti cümlenin başına ters de konur: ¿…?, ¡…!":"في الإسبانية توضع علامة الاستفهام أو التعجّب مقلوبة في أول الجملة أيضًا: ¿…? و¡…!",
  "Özel harfler":"الحروف الخاصة","Kaldığın yerden devam et":"تابع من حيث توقّفت","Baştan başla":"ابدأ من جديد","Zayıf kelimeler":"الكلمات الضعيفة",
  "{n} kelimenin {k} tanesini bildin. Üst üste 2 kez bildiğin kelime listeden çıkar.":"عرفت {k} من {n} كلمة. تخرج الكلمة من القائمة عندما تعرفها مرتين متتاليتين."};
const tx = (s, v) => { let t = UI !== "tr" ? (window._ && _(s) !== s ? _(s) : (UI === "ar" && AR_[s]) || EN[s] || s) : s; if (v) t = t.replace(/\{(\w+)\}/g, (m, k) => k in v ? v[k] : m); return t; }, yz = p => UI !== "tr" ? p + "%" : "%" + p;
/* İçerik çevirisi: konu dosyası Türkçe kurulur, sonra bütün Türkçe metinler sözlükten değişir; kelime anlamı desteden gelir */
let TRM = null; const swap = (o, m) => typeof o === "string" ? (Object.prototype.hasOwnProperty.call(m, o) ? m[o] : o) : Array.isArray(o) ? o.map(x => swap(x, m)) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, x]) => [k, swap(x, m)])) : o;
const toEn = (o, k) => { if (!TRM) return o; const r = swap(o, TRM.t[k] || {}); if (r.words) Object.keys(r.words).forEach(w => { if (TRM.w[w]) r.words[w][1] = TRM.w[w]; }); return r; };
window.KT = x => { TRM = x; };
let LG = "en"; const LX = {
  en: { loc: "en-GB", gb: /gb/i, ask: "İngilizcesi hangisi?", mk: "Bu cümleyi İngilizce kur", ty: "İngilizcesini kendin yaz", tyt: "Cümleyi İngilizce yaz · Yazma", caps: "Cümleler ve “I” büyük harfle", low: /(^|\s)i(\s|')/, nit: "Cümle büyük harfle başlar, sonuna nokta ya da soru işareti konur." },
  de: { loc: "de-DE", gb: /de-de/i, ask: "Almancası hangisi?", mk: "Bu cümleyi Almanca kur", ty: "Almancasını kendin yaz", tyt: "Cümleyi Almanca yaz · Yazma", caps: "Cümleler büyük harfle başlıyor", low: /(?!)/, nit: "Cümle ve bütün isimler büyük harfle başlar, cümlenin sonuna nokta ya da soru işareti konur." },
  it: { loc: "it-IT", gb: /it-it/i, ask: "İtalyancası hangisi?", mk: "Bu cümleyi İtalyanca kur", ty: "İtalyancasını kendin yaz", tyt: "Cümleyi İtalyanca yaz · Yazma", caps: "Cümleler büyük harfle başlıyor", low: /(?!)/, nit: "Cümle büyük harfle başlar, sonuna nokta ya da soru işareti konur." },
  es: { loc: "es-ES", gb: /es-es/i, ask: "İspanyolcası hangisi?", mk: "Bu cümleyi İspanyolca kur", ty: "İspanyolcasını kendin yaz", tyt: "Cümleyi İspanyolca yaz · Yazma", caps: "Cümleler büyük harfle başlıyor", low: /(?!)/, nit: "Cümle büyük harfle başlar, sonuna nokta ya da soru işareti konur." },
  fr: { loc: "fr-FR", gb: /fr-fr/i, ask: "Fransızcası hangisi?", mk: "Bu cümleyi Fransızca kur", ty: "Fransızcasını kendin yaz", tyt: "Cümleyi Fransızca yaz · Yazma", caps: "Cümleler büyük harfle başlıyor", low: /(?!)/, nit: "Cümle büyük harfle başlar, sonuna nokta ya da soru işareti konur." } };
/* ART: artikel sorusunda çıkan artikeller · AR: kelimenin başındaki artikel · KEYS: yazma kutusunun altındaki özel harfler */
const ARTS = { de: /^(der|die|das) /, it: /^(?:(il|lo|la|i|gli|le) |(l')(?=\S))/, es: /^(el|la|los|las) /, fr: /^(?:(le|la|les|un|une|des) |(l['’])(?=\S))/ }, NOAR = /(?!)/;
const ART = { de: [["der", "die", "das"]], it: [["il", "lo", "la", "l'"], ["i", "gli", "le"]], es: [["el", "la"], ["los", "las"]], fr: [["le", "la"], ["un", "une"]] };
const KEYS = { de: "äöüßÄÖÜ", it: "àèéìòùÈ", es: "áéíóúñü¿¡", fr: "àâçéèêëîïôûùœÉ" };
const X = () => LX[LG], AR = { test: w => (ARTS[LG] || NOAR).test(w) }, LT = "A-Za-zÀ-ÖØ-öø-ÿŒœ";
const artOf = w => { const m = w.match(ARTS[LG] || NOAR); return m ? m[1] || m[2] : ""; };
const bare = w => w.replace(ARTS[LG] || NOAR, "").replace(/^[¿¡]|[.!?]+$/g, z => LG === "de" || LG === "en" ? z : "").trim();
let DB = { t: {}, rev: {}, ex: {}, days: {} }, D = null, W = null, P = null, V0 = null, VK = "", TOP = {}, EXM = {};
try { DB = Object.assign(DB, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {} };
const auto = (l, a, b) => H.muted() ? Promise.resolve(false) : say(l, a, b); /* kendiliğinden okuma, sessize alınınca susar */
const pOf = id => DB.t[id] || (DB.t[id] = { done: {}, test: null });
const rows = s => s.trim().split("\n").map(l => l.split("|").map(x => x.trim()));
const qrows = s => rows(s).map(q => [q[0], q[1], q[2].split(";").map(x => x.trim()), q[3]]);
const lineRows = s => rows(s).map(l => { const m = l[0].match(/^(.+?) (f2|m2|f|m): (.+)$/); return [m[1], m[2], m[3], l[1] || ""]; });
function expand(x) { /* kısa biçim -> dersler */
  const words = {}, les = [], groups = x.w.trim().split(/\n\s*\n/).map(g => { const R = rows(g), h = R.shift(); R.forEach(q => { words[q[0]] = q; }); return { type: "kelime", title: h[0], scene: h[1], min: 8, w: R.map(q => q[0]) }; });
  const g = Object.assign({ type: "gramer", min: 10 }, x.g), c = { type: "cumle", title: x.c.title, scene: x.c.scene, min: 10, build: rows(x.c.b), write: rows(x.c.y).map(q => [q[0], q[1].split(";").map(z => z.trim()), q[2]]) };
  const rd = Object.assign({}, x.r, { type: "okuma", min: x.r.min || 8, gloss: x.r.gloss.split(";").map(z => z.split("=")), qs: qrows(x.r.qs) }), ln = lineRows(x.l.lines);
  const li = { type: "dinleme", title: x.l.title, scene: x.l.scene, min: x.l.min || 9, lines: ln, qs: qrows(x.l.qs).map(q => [q[0], q[1], q[2], +q[3]]), intro: x.l.intro || (V0.listen === "acik" ? tx("Dinlerken metni takip et, okunan cümle işaretlenir. Bir cümleyi tek başına dinlemek için yanındaki hoparlöre dokun.") : tx("Önce metne bakmadan dinle. Takılırsan metni aç.")) };
  const s0 = x.s, sp = { type: "konusma", title: s0.title, scene: s0.scene, min: 12, repeat: rows(s0.rep), role: { who: s0.me, other: s0.other, g: s0.g || "f", say: rows(s0.role) }, own: { task: s0.own[0], points: s0.own[1], starts: s0.own[2], sample: s0.own[3] } };
  const wr = { type: "yazma", title: x.y.title, scene: x.y.scene, min: x.y.min || 12, order: x.y.order && { task: tx("Isınma: Karışan mesajın cümlelerini sırayla seç."), lines: x.y.order }, task: x.y.task, points: x.y.points, starts: x.y.starts, must: x.y.must, sample: x.y.sample, min_w: x.y.min_w || V0.words, min_s: x.y.min_s || 5 };
  const clip = z => z.split("~").map(k => { const m = k.trim().match(/^(f2|m2|f|m): (.+)$/); return [m[1], m[2].trim()]; });
  const te = { type: "test", title: tx("Konu testi"), scene: x.t.scene, min: 5, pass: 60, per: V0.per, parts: { okuma: { qs: rows(x.t.r).map(q => [q[1], q[2], q[3].split(";").map(z => z.trim()), [q[0]]]) }, dinleme: rows(x.t.l).map(q => ({ say: clip(q[0]), q: q[1], o: q[2], x: q[3].split(";").map(z => z.trim()) })), yazma: rows(x.t.y).map(q => [q[0], q[1].split(";").map(z => z.trim())]), konusma: rows(x.t.s) } };
  groups.forEach((z, n) => { if (n) z.review = shuf(groups.slice(0, n).flatMap(q => q.w)).slice(0, 3); });
  les.push(groups[0], g, c); if (groups[1]) les.push(groups[1]); les.push(rd, li, ...groups.slice(2), sp, wr, te);
  return { id: VK + "-" + x.k, k: x.k, name: x.name, story: x.story, can: { okuma: x.can[0], dinleme: x.can[1], konusma: x.can[2], yazma: x.can[3] }, words, lessons: les };
}
window.K = x => { TOP[x.k] = toEn(expand(x), x.k); };
window.KX = x => { const g = x.lessons.find(l => l.type === "gramer"); if (g.gaps) { g.rules[0].gaps = g.gaps.slice(0, 6); g.rules[1].gaps = g.gaps.slice(6); } x.lessons.forEach(l => { if (l.type === "yazma") l.must = [["\\bmy name\\b", "Kendini tanıttın"], ["\\b(mother|father|parents|brother|sister|husband|wife|son|daughter|children|uncle|aunt|cousin|grandmother|grandfather)\\b", "Ailenden söz ettin"]]; }); TOP[x.k] = toEn(x, x.k); };
window.E = x => { EXM[x.n] = toEn(Object.assign(x, { r: x.r.map(z => ({ t: z.t, q: qrows(z.q) })), l: x.l.map(z => ({ t: lineRows(z.t), q: qrows(z.q) })), y: rows(x.y).map(q => [q[0], q[1].split(";").map(z => z.trim())]), s: rows(x.s) }), "deneme" + x.n); };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
/* Tarayıcı çevirisi: öğretilen dildeki her parça kapalı, anlatım açık. tg: metnin içindeki ⟦işaretli⟧ parçalar; tl: sözlükte karşılığı olmayan metin tümüyle öğretilen dildedir */
const nt = h => `<span lang="${LG}" translate="no">${h}</span>`, inT = t => { if (!TRM) return false; if (!TRM.v) TRM.v = new Set(Object.values(TRM.t).flatMap(Object.values).concat(Object.values(TRM.w))); return !TRM.v.has(t); };
const tg = t => { const m = TRM && TRM.g[t]; return m ? esc(m).replace(/⟦/g, `<span lang="${LG}" translate="no">`).replace(/⟧/g, "</span>") : esc(t); }, tl = t => t && inT(t) ? nt(esc(t)) : tg(t);
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const $ = (s, r = app) => r.querySelector(s), $$ = (s, r = app) => [...r.querySelectorAll(s)];
const I = (() => { const s = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`; return {
  kelime: s('<path d="M4 5h11v14H4zM15 8l5 1-2 11-3-.5"/>'), gramer: s('<path d="M4 19 10 5l6 14M6.2 14h7.6M18 8v8M15.5 12h5"/>'), cumle: s('<path d="M4 7h7v4H4zM13 7h7v4h-7zM4 14h10v4H4z"/>'),
  okuma: s('<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>'), dinleme: s('<path d="M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z"/>'),
  konusma: s('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>'), yazma: s('<path d="m4 20 1-4L16 5l3 3L8 19zM14 7l3 3"/>'), test: s('<path d="M6 21V4h11l-2 4 2 4H6"/>'),
  ok: s('<path d="m5 12.5 4.5 4.5L19 7.5"/>'), no: s('<path d="M6 6l12 12M18 6 6 18"/>'), spk: s('<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'), x: s('<path d="M6 6l12 12M18 6 6 18"/>'), right: s('<path d="M5 12h14M13 6l6 6-6 6"/>') }; })();
const TN = window.DERS_TUR = { kelime: tx("Kelime"), gramer: tx("Gramer"), cumle: tx("Cümle kurma"), okuma: tx("Okuma"), dinleme: tx("Dinleme"), konusma: tx("Konuşma"), yazma: tx("Yazma"), test: tx("Konu testi"), tekrar: tx("Günlük tekrar"), deneme: tx("Seviye denemesi") };
const SK = ["okuma", "dinleme", "konusma", "yazma"];

/* ---------- ses ---------- */
const PLT = window.PROVA_PLT || { voices: l => l, wake() {} };
let voices = [], tok = 0;
const lv_ = () => { try { voices = PLT.voices(speechSynthesis.getVoices().filter(v => v.lang.slice(0, 2).toLowerCase() === LG)).sort((a, b) => X().gb.test(b.lang.replace('_', '-')) - X().gb.test(a.lang.replace('_', '-'))); } catch (e) {} };
if ("speechSynthesis" in window) { lv_(); speechSynthesis.addEventListener && speechSynthesis.addEventListener("voiceschanged", lv_); }
/* Edge internet seslerini geç yükler: liste her okumadan önce tazelenir, o dilin sesi yoksa kısa süre beklenir */
const ready = async () => { lv_(); for (let k = 0; !voices.length && k < 10; k++) { await new Promise(r => setTimeout(r, 150)); lv_(); } };
const FEM = /female|zira|hazel|susan|libby|sonia|samantha|karen|moira|tessa|fiona|kate|serena|martha|aria|jenny|google uk english female|google us|anna|hedda|katja|marlene|petra|vicki|helena|seraphina|amala|gisela|google deutsch|elsa|isabella|alice|federica|google italiano|elvira|monica|mónica|paulina|laura|lucia|google español|denise|amelie|amélie|audrey|julie|hortense|google français/i, MAL = /\bmale|daniel|george|ryan|david|mark|arthur|oliver|guy|alex|fred|thomas|stefan|conrad|florian|killian|hans|yannick|viktor|martin|jonas|cosimo|diego|giuseppe|alvaro|álvaro|jorge|pablo|henri|paul|nicolas/i;
const pick = g => { const m = voices.filter(v => MAL.test(v.name) && !FEM.test(v.name)), f = voices.filter(v => FEM.test(v.name)), two = /2/.test(g);
  if (g[0] === "m") return two ? (m[1] ? [m[1], 1] : [m[0] || voices[0], m[0] ? .82 : .62]) : m[0] ? [m[0], 1] : [voices[0], .74];
  return two ? (f[1] ? [f[1], 1] : [f[0] || voices[0], 1.3]) : f[0] ? [f[0], 1.02] : [voices[0], 1.15]; };
/* İngilizce dışında eski derslerin (B1 ve üstü) sesi kullanılır. Bilgisayarda hiç başlamayan ses BAD'e yazılır, sıradaki denenir. */
const BAD = new Set(), MOB = !!PLT.ios || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
const choose = g => { const x = LG !== "en" && H && H.pick ? H.pick(g) : null, a = x && x.v ? [x.v, x.pitch] : pick(g);
  if (!a[0] || !BAD.has(a[0].name)) return a; const o = voices.find(v => !BAD.has(v.name)); return o ? [o, a[1]] : a; };
/* Hazır ses dosyaları: audio/ders/<seviye>/<özet>.mp3 (araclar/ders-ses). Dosya yoksa ya da çalmazsa cihazın sesi okur. */
const SESLI = { "en-a1": 1, "en-a2": 1, "en-b1": 1, "en-b2": 1, "en-c1": 1 };
let AUD = null, cut = null;
const ozet = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909); b = Math.imul(b ^ b >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };
const sesYol = ([g, t]) => `audio/ders/${VK}/${ozet(g + "|" + t)}.mp3`;
const hush = () => { tok++; try { speechSynthesis.cancel(); } catch (e) {} if (AUD) { AUD.onended = AUD.onerror = null; AUD.pause(); } if (cut) { const c = cut; cut = null; c(); } };
function sesli(src, rate, on) {
  hush(); const my = tok;
  return new Promise(res => {
    let i = 0; cut = () => res(false);
    const next = () => {
      if (my !== tok) return res(false); if (i >= src.length) { cut = null; on && on(-1); return res(true); }
      const n = i++, a = AUD || (AUD = new Audio()); let fin = false; on && on(n);
      const bad = () => { if (fin) return; fin = true; if (my !== tok) return res(false); cut = null; say_(src.slice(n), rate, on && (k => on(k < 0 ? k : k + n))).then(res); };
      a.onended = () => { if (!fin) { fin = true; setTimeout(next, 320); } }; a.onerror = bad;
      a.src = sesYol(src[n]); a.preservesPitch = true; a.defaultPlaybackRate = a.playbackRate = rate;
      const p = a.play(); if (p) p.catch(e => { if (e.name !== "AbortError") bad(); });
      if (src[i]) { const y = new Audio(); y.preload = "auto"; y.src = sesYol(src[i]); }
    }; next();
  });
}
/* Chrome uzun parçayı 15 saniye civarında keser: paragraf cümle sınırından en çok 170 harflik parçalara bölünür (Dr. ve 20. Mai bölünmez) */
const chop = t => { if (t.length <= 170) return [t]; const S = []; let c = "";
  t.split(/\s+/).forEach(w => { c += (c ? " " : "") + w; if (/[.?!…:][“”"»)]*$/.test(w) && !/^[„“(]*(Dr|Mr|Mrs|Ms|St|[A-Za-z]|\d+)\.$/.test(w)) { S.push(c); c = ""; } }); if (c) S.push(c);
  return S.reduce((a, x) => { const l = a.length - 1; if (l >= 0 && a[l].length + x.length < 170) a[l] += " " + x; else a.push(x); return a; }, []); };
function say(src, rate = 1, on) { PLT.wake(true); return (SESLI[VK] ? sesli : say_)(src, rate, on).then(x => { PLT.wake(false); return x; }, x => { PLT.wake(false); throw x; }); }
function say_(src, rate, on) { /* src: [[g, metin]] */
  hush(); const my = tok, lines = src.flatMap(([g, t], n) => chop(t).map((x, j) => [g, x, n, j]));
  return new Promise(res => {
    if (!("speechSynthesis" in window)) return res(false);
    let i = 0; const next = () => {
      if (my !== tok) return res(false); if (i >= lines.length) { on && on(-1); return res(true); }
      const [g, t, n, j] = lines[i], u = new SpeechSynthesisUtterance(t), [v, p] = choose(g); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = X().loc;
      u.pitch = p; u.rate = rate * .92; on && !j && on(n); i++; let fin = false, began = false, tm = 0; const t0 = Date.now(), go = () => { if (!fin) { fin = true; clearTimeout(tm); setTimeout(next, lines[i] && lines[i][3] ? 60 : 380); } };
      const fail = () => { if (fin) return; if (my !== tok || began || MOB || !v || BAD.has(v.name)) return go(); fin = true; clearTimeout(tm); BAD.add(v.name); i--; try { speechSynthesis.cancel(); } catch (e) {} setTimeout(next, 80); };
      u.onstart = () => { began = true; clearTimeout(tm); }; u.onend = () => !began && Date.now() - t0 < 150 ? fail() : go();
      u.onerror = e => /interrupted|canceled|not-allowed/.test(e.error || "") ? go() : fail(); if (!MOB) tm = setTimeout(fail, 4000);
      window.__u = u; speechSynthesis.speak(u);
    }; lv_(); if (voices.length) next(); else ready().then(next);
  });
}
const spk = (t, l, big) => `<button class="ksay${big ? " big" : ""}" type="button" data-say="${esc(t)}" aria-label="${tx("Dinle")}${l ? "" : ": " + esc(t)}">${H.IC.spk}</button>`;

/* ---------- konuşma tanıma ve kayıt ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const NUM = { 1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 10: "ten", 20: "twenty" }, NAMES = /^(mert|elif|tom|emre|luna|anna|filip|bursa|adam|paul|lucy|sam|deniz|amy|kate|eva|brighton|defne|melike|jonas|lena|pablo|selin|tobias|maria|beck|frankfurt|krueger|derya|marta|luca|pedro|bassi|gino|bologna|rimini|kerem|lucia|mei|diego|amparo|paco|valencia|trabzon|yilmaz|vicente|capitan|alba|nuria|ivan|mateo|morella|batiste|jordi|ceyda|camille|karim|hugo|tomasz|nora|moka|roche|nantes|cracovie|auray|izmir|istanbul|ankara|antalya|owen|grace|ruth|adler|bristol|kai|steve|amara|osei|vane|kestrel|harold|nadia|samir|jade|bell|winnie|iona|baird|callum|morag|skerra|edinburgh|ailsa|fergus|niall|ada|franco|irene|tommaso|rinaldi|mazzini|voss|munro|macaskill|medivar|glasgow|aberdeen|oban|julian|ruben|emma|novacura|hallmann|wirth|kessler|dagmar|heinrich|brandt|nowak|haddad|krause|teichmann|ines|albers|hannelore|zick|kolbe|wuttke|thalheim|seifert|jannis|hohenwerda|petrick|drexler|ahlers|nilde|elvira|zanetti|walter|luigi|otello|samuele|teresa|trieste|belgio|charleroi|imola|silvia|stefano|giulio|noa|vidal|remedios|salvador|salva|soler|carmen|loli|cadiz|berta|sevilla|consuelo|rocio|ivan|samira|belkacem|tomas|andres|miravet|inma|roig|irene|sanchis|quintana|marina|oltra|amelia|cervera|nadir|levante|lloret|llopis|ribera|idaira|chinea|eulalia|aday|morales|rojas|fulgencio|bruno|acosta|dulce|nayra|ferreira|astrid|tamargan|gomera|emine|cevdet|yonas|clelia|livia|serra|nobili|monti|ferri|ettore|pavan|valenti|agnese|ferraris|asmara|ancona|torino|nello|chopin|ersilia|egidio|tobia|nino|brandi|ottavia|valsecchi|ruggero|battista|appennino|adriana|gennaro|conticelo|parigi|lisbona|maurice|jeanne|marcel|yvon|marseille|lyon|lille|rennes|leyla|murat|mourad|samba|diarra|bihan|goff|zonguldak|selim|vierzy|limoges|idriss|binta|presto|helene|quere|arnoux|moussa|kofi|sow|kerjean|pornic|vauclere|lucien|odile|bastien|noe|philomene|delmas|astruc|gaspard|regis|vialatte|salome|ferrand|thibaut|sarkis|oulie|nermin|hydralpe|fernand|marchal|dauphin|nadege|baptiste|anselme|roubaix|antonin)$/;
const normEn = s => s.replace(/İ/g, "i").toLowerCase().replace(/[’`]/g, "'").replace(/\b(what|who|where|how|he|she|it|that)'s\b/g, "$1 is").replace(/\bi'm\b/g, "i am").replace(/\b(you|we|they)'re\b/g, "$1 are").replace(/\blet's\b/g, "let us").replace(/\b(i|you|he|she|we|they|it)'d\b/g, "$1 would").replace(/'ll\b/g, " will").replace(/'ve\b/g, " have").replace(/\bcan't\b|\bcannot\b/g, "can not").replace(/\bwon't\b/g, "will not").replace(/n't\b/g, " not").replace(/\bmum\b|\bmom\b/g, "mother").replace(/\bdad\b/g, "father").replace(/türkiye/g, "turkey").replace(/\b\d+\b/g, n => NUM[n] || n).replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ").trim();
const NUMD = "null ein zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn zwanzig".split(" "), NTEN = { 20: "zwanzig", 30: "dreißig", 40: "vierzig", 50: "fünfzig", 60: "sechzig", 70: "siebzig", 80: "achtzig", 90: "neunzig", 100: "hundert" };
const numDe = n => NUMD[n] || NTEN[n] || (n < 100 ? NUMD[n % 10] + "und" + NTEN[n - n % 10] : n);
/* ä = ae, ß = ss sayılır: Türkçe klavyede bu harfler yok */
const normDe = s => s.replace(/İ/g, "i").toLowerCase().replace(/[’`´]/g, "'").replace(/\b(geht|gibt|ist|war)'s\b/g, "$1 es").replace(/€/g, " euro ").replace(/(\d)\s*uhr\b/g, "$1 uhr").replace(/\b\d+\b/g, n => numDe(+n)).replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/ı/g, "i").replace(/ş/g, "s").replace(/ç/g, "c").replace(/ğ/g, "g").replace(/[^a-z ]+/g, " ").replace(/\s+/g, " ").trim();
/* İtalyanca, İspanyolca, Fransızca: aksan ve kesme işareti sayılmaz (Türkçe klavyede yok), rakam yazıyla karşılaştırılır */
const NUMR = {
  it: ["zero uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove".split(" "), { 20: "venti", 30: "trenta", 40: "quaranta", 50: "cinquanta", 60: "sessanta", 70: "settanta", 80: "ottanta", 90: "novanta", 100: "cento", 1000: "mille" }, (t, u) => (u === 1 || u === 8 ? t.slice(0, -1) : t) + NUMR.it[0][u]],
  es: ["cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciseis diecisiete dieciocho diecinueve".split(" "), { 20: "veinte", 30: "treinta", 40: "cuarenta", 50: "cincuenta", 60: "sesenta", 70: "setenta", 80: "ochenta", 90: "noventa", 100: "cien", 1000: "mil" }, (t, u) => t === "veinte" ? "veinti" + NUMR.es[0][u] : t + " y " + NUMR.es[0][u]],
  fr: ["zero un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix sept dix huit dix neuf".split(" "), { 20: "vingt", 30: "trente", 40: "quarante", 50: "cinquante", 60: "soixante", 80: "quatre vingts", 100: "cent", 1000: "mille" }, (t, u) => t + (u === 1 ? " et un" : " " + NUMR.fr[0][u])] };
NUMR.fr[0].splice(17, 6, "dix sept", "dix huit", "dix neuf");
const numR = n => { const [a, t, f] = NUMR[LG]; return a[n] || t[n] || (n < 100 && t[n - n % 10] ? f(t[n - n % 10], n % 10) : LG === "fr" && n > 60 && n < 100 ? (n < 80 ? "soixante " : "quatre vingt ") + a[n < 80 ? n - 60 : n - 80] : n); };
const normR = s => s.replace(/İ/g, "i").toLowerCase().replace(/(\d+)[:.](\d\d)\b/g, LG === "it" ? "$1 e $2" : LG === "es" ? "$1 y $2" : "$1 heures $2").replace(/€/g, " euro ").replace(/\b\d+\b/g, n => numR(+n)).replace(/œ/g, "oe").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z ]+/g, " ").replace(/\s+/g, " ").trim();
const norm = s => LG === "de" ? normDe(s) : LG === "en" ? normEn(s) : normR(s);
function marks(target, heard) { /* hedef cümlenin hangi kelimeleri sırayla duyuldu */
  const a = norm(target).split(" "), b = norm(heard).split(" "), n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? 1 + L[i + 1][j + 1] : Math.max(L[i + 1][j], L[i][j + 1]);
  const hit = a.map(x => NAMES.test(x)); let i = 0, j = 0; while (i < n && j < m) { if (a[i] === b[j]) { hit[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  const real = a.map((x, k) => [x, hit[k]]).filter(([x]) => !NAMES.test(x)); return { w: a.map((x, k) => [x, hit[k]]), pct: real.filter(r => r[1]).length / (real.length || 1) };
}
let rec = null;
const stopRec = () => { if (rec) { const r = rec; rec = null; try { r.abort ? r.abort() : r.stop(); } catch (e) {} } };
/* testte söylenecek cümlenin eşanlamlıları ; ile yazılır: ilki gösterilir, hangisi söylenirse kabul edilir */
const alts = v => { const a = v.split(";").map(z => z.trim()); return { s: a[0], alt: a }; };
function hear(targets) {
  return new Promise(res => {
    hush(); stopRec(); const r = new SR(); rec = r; r.lang = X().loc; r.maxAlternatives = 5; r.interimResults = false; let done = false; const end = x => { if (!done) { done = true; if (rec === r) rec = null; clearTimeout(tm); res(x); } };
    const tm = setTimeout(() => { try { r.stop(); } catch (e) {} setTimeout(() => end({ err: "no-speech" }), 1500); }, 9000);
    r.onresult = e => { let best = null; for (const alt of e.results[0]) for (const target of targets) { const m = marks(target, alt.transcript); if (!best || m.pct > best.pct) best = Object.assign(m, { heard: alt.transcript }); } end(best); };
    r.onerror = e => end({ err: e.error }); r.onend = () => end({ err: "no-speech" }); try { r.start(); } catch (e) { end({ err: "start" }); }
  });
}
const ERR = { "not-allowed": PLT.installed || PLT.ios ? tx("Mikrofona izin verilmedi. Cihazının ayarlarından Prova'ya ya da tarayıcına mikrofon izni ver, ya da bu adımı geç.") : tx("Mikrofona izin verilmedi. Adres çubuğundan izin ver ya da bu adımı geç."), "service-not-allowed": PLT.ios || PLT.mac ? tx("Konuşma tanıma için Apple cihazında Dikte açık olmalı: Ayarlar'da Klavye bölümünden aç.") : tx("Bu tarayıcı konuşma tanımaya izin vermiyor. Chrome'da dene ya da geç."), network: tx("Konuşma tanıma için internet gerekiyor."), "audio-capture": tx("Mikrofon bulunamadı."), "no-speech": tx("Ses duyulmadı. Düğmeye basıp biraz daha yüksek sesle söyle.") };

/* ---------- ders kurulumu ---------- */
let S = null;
const parts = k => W[k][1].replace(/\(.*?\)/g, "").split(/[,;]/).map(z => z.trim());
const near = (a, b) => parts(a).some(z => parts(b).includes(z)); /* aynı anlama gelen iki kelime aynı soruda şık olmasın */
const wq = (k, pool, dir) => { const others = shuf(pool.filter(x => x !== k && !near(x, k))).slice(0, 3); const x = W[k];
  if (dir === "e") return { t: "mc", k: tx("Ne demek?"), q: x[0], tq: 1, sayq: x[0], o: x[1], x: others.map(o => W[o][1]), key: k, big: 1 };
  if (dir === "l") return { t: "mc", k: tx("Dinle, hangisi?"), listen: x[0], to: 1, o: x[0], x: others.map(o => W[o][0]), key: k, after: x[1] };
  return { t: "mc", k: tx(X().ask), q: x[1], to: 1, o: x[0], x: others.map(o => W[o][0]), key: k, big: 1, sayo: 1 }; };
const gapStep = (g, tr) => ({ t: "gap", k: tx("Boşluğu doldur"), s: g[0], o: g[1], x: g[2], tr: g[3], why: g[4] });
function build(i) {
  const L = D.lessons[i], a = [];
  if (!V0) return a;
  if (L.type === "kelime") {
    if (L.review) L.review.forEach((k, n) => a.push(Object.assign(wq(k, D.lessons.slice(0, i).flatMap(l => l.w || []), n % 2 ? "t" : "e"), { k: tx("Tekrar: önceki kelimeler") })));
    for (let n = 0; n < L.w.length; n += 4) { const part = L.w.slice(n, n + 4); part.forEach(k => a.push({ t: "card", w: k })); shuf(part).forEach((k, m) => a.push(wq(k, L.w, ["e", "l", "t"][m % 3]))); }
    shuf(L.w).slice(0, 5).forEach(k => { const s = W[k][2], e = bare(W[k][0]).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), re = LG !== "en" ? new RegExp(`(^|[^${LT}])(${e})(?![${LT}])`, AR.test(k) ? "" : "i") : new RegExp("(^|\\b)(" + e + ")\\b", "i"), m0 = s.match(re), m = m0 && { 0: m0[2], index: m0.index + m0[1].length }, same = o => AR.test(o) === AR.test(k); if (!m) return;
      const x = shuf(L.w.filter(o => o !== k && !near(o, k))).sort((p, q) => same(q) - same(p)).slice(0, 2).map(o => bare(W[o][0])); a.push({ t: "gap", k: tx("Cümlede kullan"), s: s.slice(0, m.index) + "___" + s.slice(m.index + m[0].length), o: m[0], x: m.index === 0 && LG !== "en" ? x.map(z => z[0].toUpperCase() + z.slice(1)) : LG !== "en" && LG !== "de" && m[0][0] === m[0][0].toLowerCase() ? x.map(z => z[0].toLowerCase() + z.slice(1)) : x, tr: W[k][3], key: k }); });
    if (ART[LG]) shuf(L.w.filter(k => AR.test(k) && ART[LG].some(g => g.includes(artOf(k))) && (LG !== "de" || !/çoğul|plural/.test(W[k][1])))).slice(0, 4).forEach(k => { const o = artOf(k), g = ART[LG].find(z => z.includes(o)), f = g.filter(z => g.length < 4 || z !== (o === "l'" ? "lo" : "l'")); a.push({ t: "mc", k: tx("Artikeli hangisi?"), q: bare(k), tq: 1, to: 1, o, x: f.filter(z => z !== o), key: k, big: 1, sayo: k, fix: f }); });
  } else if (L.type === "gramer") { L.rules.forEach(r => { a.push({ t: "rule", r }); r.gaps.forEach(g => a.push(gapStep(g))); }); }
  else if (L.type === "cumle") { L.build.forEach(b => a.push({ t: "build", s: b[0], tr: b[1] })); L.write.forEach(b => a.push({ t: "type", tr: b[0], ok: b[1], hint: b[2] })); }
  else if (L.type === "okuma") { a.push({ t: "read", L }); L.qs.forEach(q => a.push({ t: "mc", k: tx("Metne göre cevapla"), q: q[0], o: q[1], x: q[2], text: L.text.filter(t => t.includes(q[3])), full: L.text, proof: q[3], sk: "okuma" })); }
  else if (L.type === "dinleme") { a.push({ t: "listen", L }); L.qs.forEach(q => a.push({ t: "mc", k: tx("Dinlediğine göre cevapla"), q: q[0], o: q[1], x: q[2], lines: L.lines, line: q[3], sk: "dinleme" })); }
  else if (L.type === "konusma") { L.repeat.forEach((r, n) => a.push({ t: "rep", s: r[0], tr: r[1], n: n + 1, of: L.repeat.length, sk: "konusma" })); L.role.say.forEach((r, n) => a.push({ t: "role", p: r[0], s: r[1], tr: r[2], who: L.role, n: n + 1, of: L.role.say.length, sk: "konusma" })); a.push({ t: "own", o: L.own }); }
  else if (L.type === "yazma") { if (L.order) a.push({ t: "order", o: L.order }); a.push({ t: "write", L }); }
  else { const p = L.parts, T = x => Object.assign(x, { test: 1 }), few = x => shuf(x).slice(0, L.per);
    few(p.okuma.qs).forEach(q => a.push(T({ t: "mc", k: tx("Okuma"), q: q[0], o: q[1], x: q[2], text: q[3], sk: "okuma" })));
    few(p.dinleme).forEach(q => a.push(T({ t: "mc", k: tx("Dinleme"), q: q.q, o: q.o, x: q.x, clip: q.say, sk: "dinleme" })));
    few(p.yazma).forEach(q => a.push(T({ t: "type", tr: q[0], ok: q[1], sk: "yazma" })));
    few(p.konusma).forEach(q => a.push(T(Object.assign({ t: "rep", tr: q[0], hide: 1, sk: "konusma" }, alts(q[1]))))); }
  return a;
}
/* Yarım kalan ders: her cevapta bu cihaza yazılır, ders bitince silinir */
const HALF = "prova.yarim";
const half = i => { try { const x = JSON.parse(localStorage.getItem(HALF) || "null"); return x && x.id === D.id && x.i === i && x.n > 0 && x.q.every(q => [q.w, q.key].every(w => !w || W[w])) ? x : null; } catch (e) { return null; } };
const keep = n => { if (!S || S.i == null) return; try { localStorage.setItem(HALF, JSON.stringify({ id: D.id, i: S.i, n, q: S.q, r: S.r, xp: S.xp, miss: S.miss, hit: S.hit })); } catch (e) {} };
const drop = () => { try { localStorage.removeItem(HALF); } catch (e) {} };
function resume(i) { const x = half(i); if (!x) return start(i); S = { i, L: D.lessons[i], q: x.q, n: x.n, r: x.r, xp: x.xp, miss: x.miss, hit: x.hit }; H.at(D.k, i); S.n >= S.q.length ? finish() : draw(); }
function start(i) { drop(); S = { i, L: D.lessons[i], q: build(i), n: 0, r: [], xp: 0 }; H.at(D.k, i); draw(); }

/* ---------- günlük tekrar: 1, 3, 7, 14, 30 gün aralıkla ---------- */
const DAY = 864e5, GAP = [1, 3, 7, 14, 30], today = () => new Date(new Date().setHours(0, 0, 0, 0)).getTime();
const revKeys = () => Object.keys(DB.rev).filter(k => k.startsWith(VK + "/") && TOP[k.split("/")[1]]);
const due = () => revKeys().filter(k => DB.rev[k].d <= today()).sort((a, b) => DB.rev[a].d - DB.rev[b].d);
const learn = (kind, ids) => ids.forEach(x => { const k = `${VK}/${D.k}/${kind}/${x}`; if (!DB.rev[k]) DB.rev[k] = { b: 0, d: today() + DAY }; });
const revMark = (k, ok) => { const x = DB.rev[k]; if (!x) return; x.b = ok ? Math.min(x.b + 1, GAP.length - 1) : 0; x.d = today() + GAP[x.b] * DAY; };
function startReview() {
  const all = due(), list = (all.length ? all : shuf(revKeys())).slice(0, 25), q = [];
  list.forEach((k, n) => { const [, tk, kind, ...r] = k.split("/"), id = r.join("/"), T = TOP[tk]; W = T.words;
    if (kind === "w") { if (W[id]) q.push(Object.assign(wq(id, Object.keys(W), ["e", "t", "l"][n % 3]), { rk: k, W: T.words })); }
    else { const c = T.lessons.find(l => l.type === "cumle"), b = c.build[+id]; if (b) q.push({ t: "build", s: b[0], tr: b[1], rk: k }); } });
  S = { rev: 1, L: { type: "tekrar" }, q: shuf(q), n: 0, r: [], xp: 0 }; draw();
}
/* Zayıf kelimeler: ids = ["konu/kelime"] (yanlış yapılanlar listesi app.js'te tutulur) */
function startWeak(ids) {
  const q = []; ids.slice(0, 25).forEach((id, n) => { const c = id.indexOf("/"), tk = id.slice(0, c), k = id.slice(c + 1), T = TOP[tk]; if (!T || !T.words[k]) return; W = T.words; q.push(Object.assign(wq(k, Object.keys(W), ["e", "t", "l"][n % 3]), { tk, W: T.words })); });
  if (!q.length) return; S = { rev: 1, weak: 1, L: { type: "tekrar" }, q: shuf(q), n: 0, r: [], xp: 0 }; draw();
}
/* ---------- seviye sonu denemesi ---------- */
function startExam(n) {
  const x = EXM[n], a = [], T = z => Object.assign(z, { test: 1, exam: 1 }); W = {};
  x.r.forEach(p => p.q.forEach(q => a.push(T({ t: "mc", k: tx("Okuma"), q: q[0], o: q[1], x: q[2], text: p.t, sk: "okuma" }))));
  x.l.forEach(p => p.q.forEach(q => a.push(T({ t: "mc", k: tx("Dinleme"), q: q[0], o: q[1], x: q[2], clip: p.t.map(l => [l[1], l[2]]), sk: "dinleme" }))));
  x.y.forEach(q => a.push(T({ t: "type", tr: q[0], ok: q[1], sk: "yazma" }))); a.push(T({ t: "write", L: Object.assign({ title: tx("Mesaj yaz"), starts: [], min_s: 5, min_w: V0.words }, x.m), sk: "yazma" }));
  x.s.forEach(q => a.push(T(Object.assign({ t: "rep", tr: q[0], hide: 1, sk: "konusma" }, alts(q[1])))));
  S = { ex: n, L: { type: "deneme", title: x.title, scene: x.scene }, q: a, n: 0, r: [], xp: 0, t0: Date.now() }; draw();
}

/* ---------- görünüm ---------- */
const label = () => S.weak ? tx("Zayıf kelimeler") : S.rev ? tx("Günlük tekrar") : S.ex ? `${tx("{l} denemesi {n}", { l: V0.level, n: S.ex })}` : `${tx("Konu {n}", { n: V0.topics.indexOf(D.k) + 1 })} · ${TN[S.L.type]}`;
function shell(html, cls = "kq") {
  const pct = S.q.length ? S.n / S.q.length * 100 : 0;
  app.innerHTML = H.top(label(), pct, S.n < S.q.length ? `${S.n + 1} / ${S.q.length}` : "", true) + `<div class="${cls}">${S.n === 0 && S.L.scene ? `<p class="dsc">${tg(S.L.scene)}</p>` : ""}${html}</div>`;
  H.view();
}
const nextBtn = (t = tx("Devam et")) => `<p class="kgo"><button class="btn" id="knext" type="button" data-next>${t}${H.IC.right}</button></p>`;
function next() { hush(); stopRec(); const c = S.q[S.n]; if (c && c.exam && c.t === "write") { const k = Math.round((c.sc || 0) * 4); for (let z = 0; z < 4; z++) S.r.push({ ok: z < k, sk: "yazma" }); } S.n++; S.n >= S.q.length ? finish() : (keep(S.n), draw()); }
const gain = (ok, w) => { const x = H.ans(ok, w); S.xp += x; return x; };
/* Sorulan kelime listeye işlenir: yanlışsa eklenir; aynı derste yanlış yapılan kelime o derste listeden düşmez, bir derste en çok bir kez doğru sayılır */
function word(ok, st) {
  if (!st.key || S.ex) return null; const t = st.tk || (st.rk ? st.rk.split("/")[1] : D.k), id = t + "/" + st.key, m = S.miss = S.miss || [], h = S.hit = S.hit || [];
  if (m.includes(id) || (ok && h.includes(id))) return null; (ok ? h : m).push(id); return { t, w: st.key };
}
function result(ok, html, st) {
  if (st.rk && !st.again) revMark(st.rk, ok);
  const x = gain(ok && !st.again, word(ok, st)); H.tone(ok);
  if (!st.again) S.r.push({ ok, sk: st.sk, t: st.t }); if (!ok && !st.test && !st.again2 && ["mc", "gap", "build", "type"].includes(st.t)) S.q.push(Object.assign({}, st, { again: 1, again2: st.again }));
  keep(S.n + 1);
  const f = $("#fb"); f.innerHTML = `<div class="kfb ${ok ? "ok" : "bad"}" id="kfb" role="status"><span class="kfi">${ok ? H.IC.ok : H.IC.no}</span><div><span class="kfbh"><b>${ok ? tx("Doğru!") : tx("Yanlış")}</b>${x ? `<em class="kxpg">+${x} XP</em>` : ""}</span>${html || ""}</div></div>${nextBtn()}`;
  const b = $("#knext"); b.focus({ preventScroll: true }); b.scrollIntoView({ block: "nearest" });
}
const paper = (t, proof) => `<div class="dpaper" lang="${LG}">${t.map(x => { let h = esc(x); if (proof) { const p = esc(proof); h = h.replace(p, `<mark>${p}</mark>`); } return `<p>${h}</p>`; }).join("")}</div>`;
const more = (t, h, open) => `<details class="kpre"${open ? " open" : ""}><summary>${t}</summary>${h}</details>`;
const dlg = (ls, notr) => `<ul class="ddlg${notr ? " notr" : ""}">${ls.map((l, i) => `<li class="${/m/.test(l[1]) ? "r" : ""}" data-l="${i}"><button class="ksay" type="button" data-say="${esc(l[2])}" data-g="${l[1]}" aria-label="${tx("Dinle")}: ${esc(l[2])}">${H.IC.spk}</button><div><small>${nt(esc(l[0]))}</small><b lang="${LG}">${esc(l[2])}</b><small class="dtr">${esc(l[3])}</small></div></li>`).join("")}</ul>`;
/* okunan satırı işaretle ve ekranda tut */
const mark = n => { $$(".ddlg li").forEach(x => x.classList.toggle("on", +x.dataset.l === n)); const c = $(".ddlg li.on"); if (c && c.offsetParent) c.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); };
const optsHtml = (o, en, au) => `<div class="kopts" role="group" aria-label="${tx("Seçenekler")}">${o.map((x, i) => `<button type="button" class="kopt" data-o="${esc(x)}"${en ? ` lang="${LG}"` : ""}><span class="kk" aria-hidden="true">${i + 1}</span><span class="kot">${au ? tl(x) : esc(x)}</span></button>`).join("")}</div>`;
/* Türkçe klavyede olmayan harfler */
const UML = () => KEYS[LG] ? `<p class="duml" role="group" aria-label="${tx("Özel harfler")}">${[...KEYS[LG]].map(c => `<button type="button" class="kchip" data-ch="${c}" lang="${LG}">${c}</button>`).join("")}</p>` : "";
const shut = (b, ans) => $$(".kopt").forEach(x => { x.disabled = true; const ok = x.dataset.o === ans; x.classList.add(ok ? "ok" : x === b ? "bad" : "dim"); if (ok || x === b) x.insertAdjacentHTML("beforeend", `<span class="kmk">${ok ? H.IC.ok : H.IC.no}</span>`); });
const lines = a => `<ul class="kwl">${a.map(e => `<li><span><b lang="${LG}">${esc(e[0])}</b><span>${esc(e[1])}</span></span>${spk(e[0])}</li>`).join("")}</ul>`;
const starts = a => a && a.length ? more(tx("Cümle başlangıçları"), `<ul class="kchips">${a.map(x => `<li class="kchip" lang="${LG}">${esc(x)}</li>`).join("")}</ul>`) : "";

/* Ders seçilince ortada çıkan tanıtım (bugünkü "Sıradaki hedef" ekranı) */
function show(k, i) {
  D = TOP[k]; if (!D) return; P = pOf(D.id); W = D.words; S = null; const L = D.lessons[i], n = D.lessons.length, done = !!P.done[i], open = H.open(k, i), hf = open && half(i);
  const facts = { kelime: `${tx("{n} kelime. Önce kartlarla tanı, sonra sorularla pekiştir. Yanlış yaptığın kelime dersin sonunda yeniden sorulur.", { n: (L.w || []).length })}`, gramer: tx("Önce kuralı oku, sonra boşlukları doldur."), cumle: tx("Kelimeleri dizerek cümle kur, sonra kendi cümleni yaz."), okuma: tx("Kısa metni oku, soruları cevapla."), dinleme: tx("Diyaloğu metniyle birlikte dinle, soruları cevapla."), konusma: tx("Dinleyip tekrar et, sonra karşılıklı konuş, en son kendini anlat."), yazma: tx("Kendi metnini yaz, kontrol listesi ve örnekle karşılaştır."), test: `${tx("{n} soru: okuma, dinleme, yazma ve konuşma. %{p} ile geçilir, her beceriden en az 1 doğru gerekir.", { n: V0.per * 4, p: L.pass })}` }[L.type];
  const sk = SK.map(x => [x, skillState(x)]);
  app.innerHTML = H.head(k) + `<div class="khome"><p class="eb">${done ? tx("Tamamlandı") : tx("Sıradaki hedef")} · ${tx("yaklaşık {n} dk", { n: L.min })}</p><h2>${L.type === "test" ? tx("Konu sonu testi") : `${tx("Ders {a} / {b}", { a: i + 1, b: n - 1 })}`}<span>${L.type === "test" ? esc(D.name) : `${TN[L.type]} · ${tg(L.title)}`}</span></h2>
    ${L.scene ? `<p class="dsc">${tg(L.scene)}</p>` : ""}<p class="mut">${facts}</p>
    ${L.type === "kelime" ? more(tx("Bu dersin kelimelerine göz at"), lines(L.w.map(w => [W[w][0], W[w][1]]))) : ""}
    ${L.type === "test" ? `<ul class="kfacts">${sk.map(([x, s]) => `<li><span><b>${TN[x]}</b>${s && !s.none ? " · " + yz(s.pct) : ""}<br><span class="mut">${esc(D.can[x])}</span></span></li>`).join("")}</ul>` : ""}
    <p class="kgo">${hf ? `<button class="btn" type="button" data-res="${i}">${tx("Kaldığın yerden devam et")} · ${Math.min(hf.n + 1, hf.q.length)} / ${hf.q.length}${H.IC.right}</button><button class="btn gh" type="button" data-go="${i}">${tx("Baştan başla")}</button>` : open ? `<button class="btn" type="button" data-go="${i}">${L.type === "test" ? tx("Testi başlat") : tx("Derse başla")}${H.IC.right}</button>` : `<span class="note">${tx("Bu ders, önceki ders bitince açılır.")}</span>`}</p></div>`;
}
function skillState(k) { const t = P.test && P.test.sk[k]; if (t) return t.n ? { pct: Math.round(t.ok / t.n * 100) } : { none: 1 }; return null; }

function draw() {
  const s = S.q[S.n]; if (s.W) W = s.W; const V = {
    card() { const x = W[s.w]; shell(`<div class="fcard back"><div class="frow"><p class="fw" lang="${LG}">${esc(x[0])}</p>${spk(x[0], 0, 1)}</div><p class="ftr">${esc(x[1])}</p><p class="fex"><span lang="${LG}">${esc(x[2])}</span> <button class="lnk" type="button" data-say="${esc(x[2])}">${tx("Cümleyi dinle")}</button></p><p class="mut">${esc(x[3])}</p></div>${nextBtn(tx("Sıradaki"))}`); auto([["f", x[0]]]); },
    rule() { const r = s.r; shell(`<h2 class="stq">${tg(r.h)}</h2><p class="strule">${tg(r.p)}</p><table class="dtab" lang="${LG}"><tbody>${r.t.map(x => `<tr>${x.filter(Boolean).map((c, i, a) => `<td${i === a.length - 1 ? ` lang="${UI}" translate="yes"` : ""}>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>${lines(r.ex)}${nextBtn(tx("Alıştırmaya geç"))}`); auto(r.ex.map(e => ["f", e[0]])); },
    mc() {
      const o = s.fix || shuf([s.o, ...s.x]), q = s.listen ? "" : s.q;
      shell(`${s.text ? paper(s.text) : ""}${s.full ? more(tx("Bütün mesajı göster"), paper(s.full)) : ""}${s.lines ? `<p class="kgo dl"><button class="btn gh" type="button" data-play="1">${H.IC.spk}${tx("Diyaloğu dinle")}</button><button class="btn gh" type="button" data-play="0.7">${tx("Yavaş dinle")}</button></p>${more(tx("Metni göster"), dlg(s.lines, V0.level !== "A1"))}` : ""}
      <div class="kqh"><div><p class="kqk">${esc(s.k)}</p>${s.listen ? `<h2 class="kqw">?</h2>` : s.big ? `<h2 class="kqw">${s.tq ? nt(esc(q)) : esc(q)}</h2>` : `<h2 class="stq">${tl(q)}</h2>`}</div>${s.listen ? spk(s.listen, 1, 1) : s.sayq ? spk(s.sayq, 0, 1) : s.clip ? `<button class="ksay big" type="button" data-clip aria-label="${tx("Dinle")}">${H.IC.spk}</button>` : ""}</div>
      ${optsHtml(o, s.to, s.key ? 0 : 1)}<div id="fb" class="dfb"></div>`);
      if (s.listen) auto([["f", s.listen]]); else if (s.sayq) auto([["f", s.sayq]]); else if (s.clip) auto(s.clip);
      $$(".kopt").forEach(b => b.onclick = () => { const ok = b.dataset.o === s.o; shut(b, s.o);
        if (s.proof) $(".dpaper").outerHTML = paper(s.text, s.proof); if (s.sayo) auto([["f", s.sayo === 1 ? s.o : s.sayo]]);
        const ln = s.line != null && s.lines[s.line], ex = ln ? `<p lang="${LG}">“${esc(ln[2])}”</p><p class="ksm">${esc(ln[3])}</p>` : s.proof ? `<p>${tx("Metinde işaretli.")}</p>` : s.clip ? more(tx("Dinlediğin metin"), `<p lang="${LG}">${s.clip.map(c => esc(c[1])).join("<br>")}</p>`, s.clip.length < 4) : s.after ? `<p>${nt(esc(s.o))} = ${esc(s.after)}</p>` : s.key ? `<p>${nt(esc(W[s.key][0]))} = ${esc(W[s.key][1])}</p><p class="ksm" lang="${LG}">${esc(W[s.key][2])}</p>` : ""; result(ok, ex, s); });
    },
    gap() { const o = shuf([s.o, ...s.x]), h = w => { const [a, b] = s.s.split("___"); return `${esc(a)}<span>${w ? esc(w) : "&nbsp;"}</span>${esc(b)}`; };
      shell(`<div><p class="kqk">${esc(s.k)}</p><p class="mut">${esc(s.tr || "")}</p></div><h2 class="stq stg" id="gs" lang="${LG}">${h("")}</h2>${optsHtml(o, 1)}<div id="fb" class="dfb"></div>`);
      $$(".kopt").forEach(b => b.onclick = () => { const ok = b.dataset.o === s.o; shut(b, s.o); $("#gs").innerHTML = h(s.o); $("#gs").classList.add(ok ? "ok" : "bad"); auto([["f", s.s.replace("___", s.o)]]); result(ok, s.why ? `<p>${tl(s.why)}</p>` : "", s); }); },
    build() { const words = s.s.replace(/[.,?!]/g, "").split(" "), end = /\?$/.test(s.s) ? "?" : "."; let T = shuf(words.map((w, i) => ({ w, i }))), A = []; if (T.map(x => x.w).join() === words.join()) T.reverse();
      shell(`<div><p class="kqk">${tx(X().mk)}</p><h2 class="stq">${esc(s.tr)}</h2></div><div class="sts" id="sl" role="group" aria-label="${tx("Kurduğun cümle")}" lang="${LG}"></div><p class="mut ksm" id="hint">${tx("Kelimelere sırayla dokun")}</p><div class="stb" id="tl" lang="${LG}"></div><div id="fb" class="dfb"></div>`, "kq stl");
      const paint = () => { $("#sl").innerHTML = words.map((_, k) => A[k] ? `<button type="button" class="stw" data-i="${A[k].i}">${esc(A[k].w)}</button>` : "<i></i>").join(""); $("#tl").innerHTML = T.map(x => `<button type="button" class="stw" data-i="${x.i}">${esc(x.w)}</button>`).join("");
        $$("#sl .stw").forEach(b => b.onclick = () => { const k = A.findIndex(x => x.i == b.dataset.i); T.push(A.splice(k, 1)[0]); paint(); });
        $$("#tl .stw").forEach(b => b.onclick = () => { const k = T.findIndex(x => x.i == b.dataset.i); A.push(T.splice(k, 1)[0]); paint(); if (!T.length) check(); }); };
      const check = () => { const ok = A.map(x => x.w).join(" ") === words.join(" "); $("#sl").classList.add(ok ? "ok" : "bad"); $$(".stw").forEach(b => b.disabled = true); $("#hint").remove(); $("#tl").remove(); auto([["f", s.s]]); result(ok, `<p>${ok ? "" : tx("Doğru cevap:") + " "}<strong lang="${LG}">${esc(s.s)}</strong></p>`, s); }; paint(); },
    type() { shell(`<div><p class="kqk">${tx(s.test ? X().tyt : X().ty)}</p><h2 class="stq">${esc(s.tr)}</h2></div>${s.test && !s.exam && V0.show === 2 ? `<ul class="kwl"><li><span><b lang="${LG}">${esc(s.ok[0])}</b></span>${spk(s.ok[0])}</li></ul>` : ""}<label class="sr" for="ty">${tx("Cümlen")}</label><input type="text" class="din" id="ty" lang="${LG}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${tx("Cümleni yaz")}">${UML()}${s.hint && !s.test ? more(tx("İpucu"), `<p>${tl(s.hint)}</p>`) : ""}<div id="fb" class="dfb"><p class="kgo"><button class="btn" type="button" id="ck">${tx("Kontrol et")}</button></p></div>`, "kq stl");
      const t = $("#ty"); t.focus({ preventScroll: true }); const go = () => { if (!t.value.trim()) return; const v = t.value.trim(), ok = s.ok.some(x => norm(x) === norm(v)); t.readOnly = true; const nit = ok && (/^[a-zışğçöüàèéìòùáíóúñâêîôûœ]/.test(v) || X().low.test(v) || !/[.?!]$/.test(v) || (LG === "de" && !s.ok.some(z => (z.match(/[A-ZÄÖÜ]/g) || []).length === (v.match(/[A-ZÄÖÜ]/g) || []).length))); auto([["f", s.ok[0]]]); result(ok, `<p>${ok ? "" : tx("Doğru cevap:") + " "}<strong lang="${LG}">${esc(s.ok[0])}</strong></p>${nit ? `<p class="ksm">${tx(X().nit)}</p>` : ""}`, s); };
      $("#ck").onclick = go; t.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); if (!t.readOnly) { e.stopPropagation(); go(); } } }; },
    read() { const L = s.L; shell(`<p>${esc(L.intro)}</p>${paper(L.text)}${more(tx("Yardımcı kelimeler"), `<ul class="kwl">${L.gloss.map(g => `<li><span><b lang="${LG}">${esc(g[0])}</b><span>${esc(g[1])}</span></span>${spk(g[0])}</li>`).join("")}</ul>`)}<p class="kgo"><button class="btn gh" type="button" id="rd">${H.IC.spk}${tx("Sesli dinle")}</button><button class="btn" id="knext" type="button" data-next>${tx("Sorulara geç")}${H.IC.right}</button></p>`); const rd = L.text.map(t => ["m", t]); $("#rd").onclick = () => say(rd); auto(rd); },
    listen() { const L = s.L; s.lines = L.lines; const a1 = V0.level === "A1", d = dlg(L.lines, !a1); shell(`<p>${esc(L.intro)}</p><p class="kgo dl dstick"><button class="btn" type="button" data-play="1">${H.IC.spk}${tx("Dinle")}</button><button class="btn gh" type="button" data-play="0.7">${tx("Yavaş")}</button><button class="btn gh" type="button" data-stop>${tx("Durdur")}</button><button class="btn gh" type="button" id="trb">${a1 ? tx("Türkçesini gizle") : tx("Türkçesini göster")}</button></p>${V0.listen === "acik" ? d : more(tx("Metni göster"), d)}${nextBtn(tx("Sorulara geç"))}`);
      $("#trb").onclick = e => { const h = $(".ddlg").classList.toggle("notr"); e.currentTarget.textContent = h ? tx("Türkçesini göster") : tx("Türkçesini gizle"); }; auto(L.lines.map(l => [l[1], l[2]]), 1, mark); },
    rep() { speakStep(s, s.hide ? `<div class="kqh"><div><p class="kqk">${tx("Cümleyi sesli söyle · Konuşma")}</p><h2 class="stq">${tg(s.tr)}</h2>${!s.exam && V0.show === 2 ? `<p class="dsay" lang="${LG}">${esc(s.s)}</p>` : ""}</div>${!s.exam && V0.show === 2 ? spk(s.s, 0, 1) : ""}</div>${(s.exam || V0.show < 2) && V0.show ? `<details class="kpre" id="peek"><summary>${tx("Cümleyi göster (puan yarıya iner)")}</summary><p class="dsay" lang="${LG}">${esc(s.s)}</p></details>` : ""}` : `<div class="kqh"><div><p class="kqk">${tx("Dinle ve tekrar et")}</p><h2 class="stq" lang="${LG}">${esc(s.s)}</h2><p class="mut">${esc(s.tr)}</p></div>${spk(s.s, 0, 1)}</div>`); if (!s.hide) auto([["f", s.s]]); const pk = $("#peek"); if (pk) pk.ontoggle = () => { if (pk.open) s.half = 1; }; },
    role() { speakStep(s, `<p class="kqk">${tx("Rolün: {w}", { w: esc(s.who.who) })}</p><ul class="ddlg"><li><button class="ksay" type="button" data-say="${esc(s.p)}" data-g="${s.who.g || "f"}" aria-label="${tx("Yeniden dinle")}">${H.IC.spk}</button><div><small>${esc(s.who.other)}</small><b lang="${LG}">${esc(s.p)}</b></div></li><li class="r"><div><small>${tx("Sen")}</small><b>${tg(s.tr)}</b></div></li></ul>${more(tx("Cümleyi göster"), `<p class="dsay" lang="${LG}">${esc(s.s)}</p>`)}`); auto([[s.who.g || "f", s.p]]); },
    own() { const o = s.o; shell(`<h2 class="stq">${tx("Kendin anlat")}</h2><p>${esc(o.task)}</p><ul class="dchk">${o.points.map((p, i) => `<li><label><input type="checkbox" id="c${i}">${tg(p)}</label></li>`).join("")}</ul>${starts(o.starts)}<p class="kgo dl"><button class="btn" type="button" id="rc">${tx("Kaydet")}</button></p><p id="rs" class="mut"></p><div id="ra"></div>${more(tx("Örneği oku ve dinle"), `<p class="dsay" lang="${LG}">${esc(o.sample)}</p><p class="kgo dl"><button class="btn gh" type="button" data-say="${esc(o.sample)}">${H.IC.spk}${tx("Dinle")}</button></p>`)}${nextBtn(tx("Dersi bitir"))}`); recorder($("#rc"), $("#rs"), $("#ra"), tx("Kaydını dinle ve söylediklerini yukarıda işaretle.")); },
    order() { const L = s.o.lines; let T = shuf(L.map((w, i) => i)), A = []; if (T.join() === L.map((_, i) => i).join()) T.reverse();
      shell(`<div><p class="kqk">${tx("Isınma")}</p><h2 class="stq">${tx("Mesajın cümlelerini sırayla seç")}</h2></div><div class="dpaper" id="sl" lang="${LG}"></div><div class="kopts" id="tl" lang="${LG}"></div><div id="fb" class="dfb"></div>`);
      const paint = () => { $("#sl").innerHTML = A.length ? A.map(i => `<p>${esc(L[i])}</p>`).join("") : `<p class="mut" lang="${UI}" translate="yes">${tx("Mesaj burada oluşacak.")}</p>`; $("#tl").innerHTML = T.map((i, n) => `<button type="button" class="kopt" data-i="${i}"><span class="kk" aria-hidden="true">${n + 1}</span><span class="kot">${esc(L[i])}</span></button>`).join("");
        $$("#tl .kopt").forEach(b => b.onclick = () => { const i = +b.dataset.i; if (i !== A.length) { b.classList.add("bad"); $("#fb").innerHTML = `<p class="mut">${tx("Bu cümle sıradaki değil. Selam başta, isim sonda olur.")}</p>`; return; } A.push(i); T = T.filter(x => x !== i); $("#fb").innerHTML = ""; paint(); if (!T.length) $("#fb").innerHTML = nextBtn(tx("Kendi mesajına geç")); }); }; paint(); },
    write() { const L = s.L, tk = S.ex ? "e" + VK + S.ex : D.id, txt = DB.txt || (DB.txt = {}); shell(`<h2 class="stq">${esc(L.title)}</h2><p>${esc(L.task)}</p><ul class="kfacts">${L.points.map(p => `<li>${tg(p)}</li>`).join("")}</ul>${starts(L.starts)}<label class="sr" for="wr">${tx("Metnin")}</label><textarea class="din" id="wr" lang="${LG}" spellcheck="false" placeholder="${tx("Buraya yaz")}">${esc(txt[tk] || "")}</textarea>${UML()}<p class="mut ksm" id="wc"></p><div id="fb" class="dfb"><p class="kgo"><button class="btn" type="button" id="ck">${tx("Kontrol et")}</button></p></div>`);
      const t = $("#wr"), cnt = () => (t.value.match(/[A-Za-zÇĞİÖŞÜÄçğıöşüäß']+/g) || []).length, up = () => { (DB.txt || (DB.txt = {}))[tk] = t.value; $("#wc").textContent = tx("{n} kelime", { n: cnt() }); }; t.oninput = up; t.onchange = save; up();
      const ck = () => { const v = t.value.trim(), sen = v.replace(/\n+/g, " ").match(/[^.?!]+[.?!]/g) || [], low = sen.filter(x => /^\s*[a-zçğıöşüä]/.test(x));
        const c = [[sen.length >= L.min_s, `${tx("En az {a} cümle (sende {b})", { a: L.min_s, b: sen.length })}`], [cnt() >= L.min_w * .8, `${tx("{a} kelime civarı (sende {b})", { a: L.min_w, b: cnt() })}`], ...(L.must || []).map(m => [new RegExp(m[0], "i").test(v), m[1]]), ...((L.points || []).some(p => /soru(?![nm])|question/i.test(p)) ? [[/\?/.test(v), tx("Bir soru sordun")]] : []), [!!v && !low.length && !X().low.test(v), tx(X().caps)]];
        S.wr = c.filter(x => x[0]).length / c.length; s.sc = S.wr; save(); $("#fb").innerHTML = `<h3 class="kh3">${tx("Kontrol listesi")}</h3><ul class="dchk">${c.map(x => `<li class="${x[0] ? "y" : "n"}">${x[0] ? H.IC.ok : H.IC.no}<span>${tg(x[1])}</span></li>`).join("")}</ul><p class="mut">${tx("Bu liste gramer hatalarını yakalamaz. Metnini aşağıdaki örnekle karşılaştır.")}</p><h3 class="kh3">${tx("Örnek")}</h3><p class="dpaper pre" lang="${LG}">${esc(L.sample)}</p><p class="kgo"><button class="btn gh" type="button" id="ck2">${tx("Yeniden kontrol et")}</button><button class="btn" id="knext" type="button" data-next>${S.ex ? tx("Devam et") : tx("Dersi bitir")}${H.IC.right}</button></p>`; $("#ck2").onclick = ck; }; $("#ck").onclick = ck; }
  }; V[s.t]();
}
function recorder(btn, st, out, msg) {
  if (!navigator.mediaDevices || !window.MediaRecorder) { btn.disabled = true; st.textContent = tx("Bu tarayıcı ses kaydedemiyor. Yine de sesli söyle, sonra örnekle karşılaştır."); return; }
  let mr = null; btn.onclick = async () => {
    if (mr && mr.state === "recording") return mr.stop(); hush();
    try { const str = await navigator.mediaDevices.getUserMedia({ audio: true }), ch = []; mr = new MediaRecorder(str); rec = mr; mr.ondataavailable = e => ch.push(e.data);
      mr.onstop = () => { str.getTracks().forEach(t => t.stop()); if (rec === mr) rec = null; if (!btn.isConnected) return; btn.className = "btn gh"; btn.textContent = tx("Yeniden kaydet"); out.innerHTML = `<audio controls src="${URL.createObjectURL(new Blob(ch, { type: mr.mimeType }))}"></audio>`; st.textContent = msg; };
      mr.start(); btn.className = "btn drec"; btn.textContent = tx("Kaydı bitir"); st.textContent = tx("Kayıt sürüyor. Kayıt yalnızca bu cihazda kalır, sayfayı kapatınca silinir."); } catch (e) { st.textContent = ERR["not-allowed"]; } };
}
let srOff = false; /* tarayıcıda konuşma tanıma var görünüp çalışmıyorsa (ana ekrana eklenen iPhone uygulaması) kaydetmeye geçilir */
function speakStep(s, html) {
  const SR_ = SR && !srOff;
  let tries = 0; const scored = x => { const v = x ? (s.half ? .5 : 1) : 0; S.r.push({ ok: v, sk: s.sk, t: s.t }); H.tone(!!x); return gain(!!x); };
  shell(`${html}<div id="out" class="dfb" aria-live="polite"></div><p class="kgo" id="ac"></p>${SR_ ? `<p class="mut ksm">${tx("Konuşma tanımayı tarayıcın yapar, sesin onun hizmetine gönderilebilir.")}</p>` : ""}`);
  const ac = $("#ac"), out = $("#out"), skip = `<button class="btn gh" type="button" id="sk">${s.test ? tx("Mikrofonsuz geç") : tx("Geç")}</button>`, nx = `<button class="btn" id="knext" type="button" data-next>${tx("Devam et")}${H.IC.right}</button>`;
  if (!SR_) { ac.innerHTML = `<button class="btn gh" type="button" id="rc">${tx("Kaydet")}</button>${nx}`; out.innerHTML = `<p id="rs" class="mut">${tx("Bu tarayıcıda konuşma tanıma yok. Kendini kaydet ve asıl cümleyle karşılaştır. Puan verilmez.")}</p><div id="ra"></div>`; recorder($("#rc"), $("#rs"), $("#ra"), `${tx("Asıl cümle: {s}", { s: s.s })}`); return; }
  const idle = () => { ac.innerHTML = `${skip}<button class="btn" type="button" id="mc">${tries ? tx("Yeniden söyle") : tx("Konuş")}</button>`; $("#mc").onclick = go; $("#sk").onclick = next; };
  const box = (ok, t, h) => `<div class="kfb ${ok ? "ok" : "bad"}" role="status"><span class="kfi">${ok ? H.IC.ok : H.IC.no}</span><div><span class="kfbh"><b>${t}</b></span>${h}</div></div>`;
  const go = async () => { ac.innerHTML = `<button class="btn drec" type="button" disabled>${tx("Dinliyorum…")}</button>`; const r = await hear(s.alt || [s.s]); if (!ac.isConnected) return;
    if (r.err === "service-not-allowed") { srOff = true; speakStep(s, html); $("#out").insertAdjacentHTML("beforeend", `<p class="mut ksm">${ERR[r.err]}</p>`); return; }
    if (r.err) { out.innerHTML = box(false, tx("Duyamadım"), `<p>${ERR[r.err] || tx("Konuşma tanıma çalışmadı. Yeniden dene ya da geç.")}</p>`); return idle(); }
    tries++; const ok = r.pct >= .7, wd = `<p class="dwd" lang="${LG}">${r.w.map(([w, h]) => `<span class="${h ? "y" : "n"}">${esc(w === "i" ? "I" : w)}</span>`).join(" ")}</p><p class="ksm">${tx("Duyulan:")} <span lang="${LG}">${esc(r.heard)}</span></p>`, end = ok || tries >= (s.test ? 2 : 3);
    const x = end ? scored(ok) : 0; out.innerHTML = box(ok, (ok ? tx("Anlaşıldı") : tx("Tam anlaşılmadı")) + (x ? ` <em class="kxpg">+${x} XP</em>` : ""), wd + (end && !ok ? `<p>${tx("Doğrusu:")} <strong lang="${LG}">${esc(s.s)}</strong></p>` : ""));
    if (end) { ac.innerHTML = `<button class="btn gh" type="button" data-say="${esc(s.s)}">${H.IC.spk}${tx("Doğrusunu dinle")}</button>${nx}`; $("#knext").focus({ preventScroll: true }); } else idle(); };
  idle();
}
function finish() {
  const L = S.L, i = S.i, r = S.r, n = r.length, ok = r.reduce((a, x) => a + +x.ok, 0), pct = n ? Math.round(ok / n * 100) : 0; let html = ""; S.n = S.q.length; if (S.i != null) drop();
  const back = `<button class="btn gh" type="button" data-kact="exit">${tx("Yola dön")}</button>`, big = g => `<span class="kbig ${g ? "ok" : "no"}">${g ? H.IC.ok : H.IC.no}</span>`;
  const sum = () => { const sk = {}; SK.forEach(k => { const a = r.filter(x => x.sk === k); sk[k] = { n: a.length, ok: a.reduce((q, x) => q + +x.ok, 0) }; }); return sk; };
  const board = sk => `<div class="ktiles">${SK.map(k => { const s = sk[k], p = s.n ? Math.round(s.ok / s.n * 100) : null; return `<div class="${p === null ? "" : p >= 50 ? "ok" : "no"}"><span>${TN[k]}</span><b>${p === null ? "–" : yz(p)}</b></div>`; }).join("")}</div>`;
  if (S.weak) { H.done({ weak: 1 }); html = `${big(true)}<h2>${tx("Tekrar bitti")}</h2>${H.won(S.xp)}<p class="mut">${tx("{n} kelimenin {k} tanesini bildin. Üst üste 2 kez bildiğin kelime listeden çıkar.", { n, k: ok })}</p><p class="kgo">${back}</p>`; }
  else if (S.rev) { const xp = H.done({ rev: 1 }); html = `${big(true)}<h2>${tx("Tekrar bitti")}</h2>${H.won(S.xp + xp)}<p class="mut">${tx("{n} tekrarın {k} tanesini ilk denemede bildin. Yanlışlar yarın yeniden gelir.", { n, k: ok })}</p><p class="kgo">${back}</p>`; }
  else if (S.ex) {
    const sk = sum(), low = SK.filter(k => sk[k].n && sk[k].ok / sk[k].n < .5), none = SK.filter(k => !sk[k].n), pass = pct >= 60 && !low.length && !none.length, id = VK + "-" + S.ex, o = DB.ex[id] || { best: 0 }; DB.ex[id] = { best: Math.max(o.best, pct), pass: o.pass || pass }; const xp = H.done({ ex: 1, first: pass && !o.pass });
    html = `${big(pass)}<h2>${pass ? tx("{l} denemesini geçtin", { l: V0.level }) : tx("Geçme sınırının altındasın")}</h2>${H.won(S.xp + xp)}<p>${tx("Toplam")} <b>${yz(pct)}</b> · ${tx("{n} dakika", { n: Math.max(1, Math.round((Date.now() - S.t0) / 6e4)) })}</p>${board(sk)}<p class="mut">${tx("Geçmek için toplamda %60 ve her beceride en az %50 gerekir.")}${none.length ? " " + tx("Ölçülmeyen beceriler mikrofonla çözülünce ölçülür.") : ""} ${tx("Bu, Prova'nın kendi denemesidir, resmî sınav sonucu değildir. Yazmada yalnızca uzunluk, noktalama ve istenen konular ölçülür.")}</p><p class="kgo">${back}</p>`;
  } else if (L.type === "test") {
    const sk = sum(), low = SK.filter(k => sk[k].n && sk[k].ok / sk[k].n < .5), none = SK.filter(k => !sk[k].n), pass = pct >= L.pass && !low.length, first = pass && !P.pass; P.test = { pct, sk }; if (pass) { P.done[i] = 1; P.pass = 1; }
    const xp = H.done({ topic: D.k, test: 1, pass, first, pct, n, ok: Math.round(ok) }), nt = V0.topics[V0.topics.indexOf(D.k) + 1], bad = low[0] || (!pass ? null : none[0]);
    html = `${big(pass)}<h2>${pass ? tx("Tebrikler, konuyu geçtin!") : tx("Bu sefer baraja ulaşamadın")}</h2>${H.won(S.xp + xp)}<p>${tx("Toplam")} <b>${yz(pct)}</b></p>${board(sk)}<p class="mut">${pass ? none.length ? tx("Konuşma ölçülmedi. Testi mikrofonla çözersen dört beceri de tamamlanır.") : tx("Dört beceriyi de kazandın.") : `${tx("Geçmek için toplamda %{p} ve her beceriden en az 1 doğru gerekir. Sorular her denemede değişir.", { p: L.pass })}`}</p>
      <p class="kgo">${pass && nt ? `<button class="btn" type="button" data-open="${nt}">${tx("Sıradaki konuya geç")}${H.IC.right}</button>` : !pass ? `<button class="btn" type="button" data-go="${i}">${tx("Testi yeniden çöz")}${H.IC.right}</button>` : ""}${bad ? `<button class="btn gh" type="button" data-les="${D.lessons.findIndex(l => l.type === bad)}">${tx("{d} dersine dön", { d: TN[bad] })}</button>` : ""}${back}</p>`;
  } else { const first = !P.done[i]; P.done[i] = 1; const nx = D.lessons[i + 1]; if (L.type === "kelime") learn("w", L.w); if (L.type === "cumle") learn("c", L.build.map((_, q) => q));
    const xp = H.done({ topic: D.k, li: i, first, words: L.w });
    const gate = H.gate ? H.gate() : ""; /* misafir: sıradaki ders yerine hesap açma */
    html = gate ? `${big(true)}<h2>${tx("İlk dersi bitirdin!")}</h2>${H.won(S.xp + xp)}${gate}` : `${big(true)}<h2>${tx("Ders tamamlandı!")}</h2>${H.won(S.xp + xp)}<p class="mut">${n ? `${tx("{n} adımın {k} tanesini ilk denemede bildin.", { n, k: Math.round(ok) })}` : L.type === "yazma" ? `${tx("Kontrol listesinin %{p}'i tamam.", { p: Math.round((S.wr || 0) * 100) })}` : tx("Konuşma adımları puanlanmadı.")}</p><p class="kgo"><button class="btn" type="button" data-go="${i + 1}">${nx.type === "test" ? tx("Konu sonu testine geç") : `${tx("Sıradaki: {d}", { d: TN[nx.type] })}`}${H.IC.right}</button>${back}</p>`; }
  save(); shell(html, "khome kwin"); S = null; H.sides();
}
function clicks(e) {
  const b = e.target.closest("button"); if (!b || !app.contains(b)) return; const d = b.dataset;
  if (d.ch) { const t = $("#ty") || $("#wr"); if (t && !t.readOnly) { t.setRangeText(d.ch, t.selectionStart, t.selectionEnd, "end"); t.focus({ preventScroll: true }); t.oninput && t.oninput(); } return; }
  if (d.open) H.goto(d.open, 0); else if (d.les) H.goto(D.k, +d.les); else if (d.go != null) start(+d.go); else if (d.res != null) resume(+d.res); else if ("next" in d) next();
  else if (d.say) { mark(-1); say([[d.g || "f", d.say]]); } else if (d.play) { const s = S.q[S.n]; say(s.lines.map(l => [l[1], l[2]]), +d.play, mark); }
  else if ("clip" in d) say(S.q[S.n].clip); else if ("stop" in d) { hush(); mark(-1); }
}
function keys(e) { if (!S || e.altKey || e.ctrlKey || e.metaKey || !app || !app.isConnected || /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName)) return; const n = +e.key; if (n >= 1 && n <= 4) { const b = $$(".kopt")[n - 1]; if (b && !b.disabled) { e.preventDefault(); b.click(); } } }
addEventListener("keydown", keys);
/* Seviye dosyaları bir kez yüklenir */
const LOADED = {};
function load(lv) {
  const get = () => LOADED[lv] || (LOADED[lv] = (async () => { VK = lv; LG = lv.slice(0, 2); lv_(); V0 = LV[lv]; TOP = {}; EXM = {}; const v = window.DERS_V || "";
    TRM = null; const DZ = { en: window.DIZIN_EN, ar: window.DIZIN_AR }[UI], en = DZ && DZ[lv] ? [UI] : [];
    for (const f of en.concat(V0.topics, Array.from({ length: V0.exams }, (_, i) => "deneme" + (i + 1)))) await new Promise((ok, no) => { const s = document.createElement("script"); s.src = "ders/" + lv + "/" + f + ".js"; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); return { TOP, EXM, TRM }; })());
  return (load.q = (load.q || Promise.resolve()).catch(() => {}).then(get)).then(x => { VK = lv; LG = lv.slice(0, 2); lv_(); V0 = LV[lv]; TOP = x.TOP; EXM = x.EXM; TRM = x.TRM; }, e => { delete LOADED[lv]; throw e; });
}
window.DERS = {
  get db() { return DB; }, set(x) { DB = Object.assign({ t: {}, rev: {}, ex: {}, days: {} }, x); if (D) P = pOf(D.id); },
  async mount(el, lv, hooks) { S = null; D = null; hush(); app = el; H = hooks; app.addEventListener("click", clicks); app.innerHTML = `<p class="mut">${tx("Dersler yükleniyor…")}</p>`; await load(lv); },
  show, start(k, i) { D = TOP[k]; P = pOf(D.id); W = D.words; start(i); }, exam: startExam, review: startReview, weak: startWeak, busy: () => !!S,
  exit() { S = null; hush(); stopRec(); }, hush() { hush(); mark(-1); }, due: lv => Object.keys(DB.rev).filter(k => k.startsWith(lv + "/") && DB.rev[k].d <= today()).length, learned: lv => Object.keys(DB.rev).filter(k => k.startsWith(lv + "/")).length
};
window.PD = { get s() { return S && S.q[S.n]; }, get top() { return TOP; }, get ex() { return EXM; } };
})();
