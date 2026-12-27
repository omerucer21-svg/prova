/* Prova · IELTS Academic ortak iskeleti. Gerçek sınavda Listening ve Speaking, Academic ile General Training'de aynıdır:
   bu iki modül aynı numaralı en-gt-N setinden referansla gelir. en-gt-*.js bu dosyadan önce yüklenmelidir. */
window.PROVA_SETS = window.PROVA_SETS || [];
window.PROVA_AC = function (n, x) {
  const ST = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0], G = window.PROVA_SETS.find(s => s.id === "en-gt-" + n);
  const C = [
    { k: "cc", name: "Coherence and Cohesion", tr: _("Düzen: paragraflar, mantıklı sıra, bağlaçların doğru ve doğal kullanımı"), steps: ST },
    { k: "lr", name: "Lexical Resource", tr: _("Kelime: çeşitlilik, doğru kelime seçimi, yazım"), steps: ST },
    { k: "gra", name: "Grammatical Range and Accuracy", tr: _("Gramer: cümle yapılarının çeşitliliği ve hatasızlığı, noktalama"), steps: ST }
  ];
  const par = { re: "\\n\\s*\\n|\\n.*\\n.*\\n", t: _("Paragraflara bölünmüş") };
  window.PROVA_SETS.push({
    id: "en-ac-" + n, lang: "en", level: "AC", title: _("Deneme " + n), exam: "IELTS Academic",
    levelNote: "(IELTS Academic, band scale 0–9)",
    note: _("Reading ve Writing bu deneme için özgün yazıldı. Listening ve Speaking, gerçek sınavda olduğu gibi General Training ile ortaktır: aynı numaralı General Training denemesindekilerle aynıdır."),
    ui: G.ui, order: G.order, voiceTest: G.voiceTest,
    scoring: { ...G.scoring, tables: { hoeren: G.scoring.tables.hoeren,
      lesen: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]] } },
    mods: { ...G.mods,
      lesen: { ...G.mods.lesen, info: _("60 dakika, 3 uzun metin, 40 soru. Metinler akademik konularda ama uzmanlık gerektirmez, sonuncusu en zorudur. Cevapları aktarmak için ek süre yok.") },
      schreiben: { ...G.mods.schreiben, info: _("60 dakika, 2 görev: bir grafik, tablo, süreç ya da haritayı en az 150 kelimeyle anlatma (Task 1, yaklaşık 20 dakika) ve en az 250 kelimelik bir deneme (Task 2, yaklaşık 40 dakika). Task 2 iki kat ağırlıklıdır.") } },
    hoeren: G.hoeren, sprechen: G.sprechen,
    lesen: { minutes: 60, parts: x.parts },
    schreiben: {
      minutes: 60,
      examinerNote: "Use the public IELTS Writing band descriptors and be strict, not generous. Task 1 is an Academic Writing Task 1 report. " + x.t1.examiner + " Without a clear overview Task Achievement cannot go above band 5. Wrong figures, invented reasons or personal opinions are penalised, and so is listing every detail mechanically without grouping or comparing. Task 2 is an essay: " + x.t2.examiner + " A Task 1 text under 150 words or a Task 2 text under 250 words loses marks in TA/TR. Memorised phrases that are not linked to the task, and content that is off-topic, are penalised. Repeated errors in grammar, word choice or spelling limit LR and GRA even when the meaning is clear. Give whole bands only.",
      tasks: [
        { n: 1, kind: "text", minutes: 20, words: 150, register: "report",
          rubric: [{ k: "ta", name: "Task Achievement", tr: _("Görev: genel bakış (overview) var mı, ana özellikler seçilmiş mi, bilgiler doğru mu"), steps: ST }, ...C],
          situation: x.t1.situation, fig: x.t1.fig, data: x.t1.data,
          prompt: "Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
          points_list: [], hint: "Write at least 150 words.",
          checks: [{ re: "\\b(overall|in general|in summary|it is clear that|it can be seen that)\\b", t: _("Genel bakış cümlesi var (Overall, …)") }, ...x.t1.checks, par] },
        { n: 2, kind: "text", minutes: 40, words: 250, weight: 2, register: "essay",
          rubric: [{ k: "tr", name: "Task Response", tr: x.t2.tr, steps: ST }, ...C],
          situation: "Write about the following topic:",
          prompt: x.t2.prompt + " Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
          points_list: [], hint: "Write at least 250 words.",
          checks: [...x.t2.checks, { re: "\\b(in conclusion|to conclude|to sum up|overall)\\b", t: _("Sonuç paragrafı (In conclusion / Overall)") }, par] }
      ]
    }
  });
};
/* Soru kısaltmaları · gap: boşluk · mc: çoktan seçmeli · ls: kutudan eşleştirme · wh: kişi eşleştirme · tf: TRUE/FALSE/NOT GIVEN · yn: YES/NO/NOT GIVEN */
window.PROVA_ACQ = (() => {
  const I = (n, type, q, a, band, tags, ev, why, pre, more) => ({ n, type, ...(pre ? { pre } : {}), q, ...(more || {}), a, band, tags, ev, why });
  return {
    gap: (n, q, a, accept, band, tags, ev, why, pre) => I(n, "gap", q, a, band, tags, ev, why, pre, { accept: [a, ...accept] }),
    mc: (n, q, o, a, band, tags, ev, why, pre) => I(n, "abc", q, a, band, tags, ev, why, pre, { o: Object.fromEntries(o.map((t, i) => ["ABCD"[i], t])) }),
    ls: (n, q, a, band, tags, ev, why, pre) => I(n, "list", q, a, band, tags, ev, why, pre),
    wh: (n, q, a, band, tags, ev, why, pre) => I(n, "who", q, a, band, tags, ev, why, pre),
    tf: (n, q, a, band, tags, ev, why, pre) => I(n, "tfng", q, a, band, tags, ev, why, pre),
    yn: (n, q, a, band, tags, ev, why, pre) => I(n, "yng", q, a, band, tags, ev, why, pre),
    paras: s => [...s].map(k => [k, "Paragraph " + k])
  };
})();
