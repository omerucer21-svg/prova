/* Prova · Almanca A1 · Deneme 1 — Start Deutsch 1 formatında kendi alıştırma içeriği (resmi materyal değildir). */
window.PROVA_SETS = window.PROVA_SETS || [];
window.PROVA_SETS.push({
  id: "de-a1-1",
  lang: "de",
  level: "A1",
  title: _("Deneme 1"),
  exam: "Goethe-Zertifikat A1: Start Deutsch 1",
  note: _("Bölüm, soru sayısı ve süreler resmi sınavla aynı. Gerçek sınavda bazı sorularda resim var; burada resimlerin yerine kısa metinler kullanıldı."),
  ui: { part: "Teil", rf: [["R", "Richtig"], ["F", "Falsch"]], jn: [["J", "Ja"], ["N", "Nein"]] },
  order: ["hoeren", "lesen", "schreiben", "sprechen"],
  scoring: { type: "total", pass: 60, rule: _("Dört bölüm 25'er puan, toplam 100. Geçmek için toplam en az 60 puan gerekir.") },
  ttsRate: 0.9,
  voiceTest: "Hallo! Ich heiße Anna. Ich komme aus Berlin.",
  links: [
    { t: "Start Deutsch 1 Übungssatz 01 (PDF)", url: "https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_uebungssatz01.pdf" },
    { t: "Start Deutsch 1 Übungssatz 02 (PDF)", url: "https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_uebungssatz02.pdf" }
  ],
  mods: {
    hoeren: { name: "Hören", tr: _("Dinleme"), kind: "obj", max: 25, info: _("Yaklaşık 20 dakika, 3 Teil, 15 soru. Teil 1 ve 3 iki kez, Teil 2 bir kez dinlenir.") },
    lesen: { name: "Lesen", tr: _("Okuma"), kind: "obj", max: 25, info: _("25 dakika, 3 Teil, 15 soru: kısa mektup ve duyurular, internet ilanları, tabelalar.") },
    schreiben: { name: "Schreiben", tr: _("Yazma"), kind: "write", max: 25, info: _("20 dakika: bir formu doldur (5 bilgi) ve yaklaşık 30 kelimelik kısa bir mesaj yaz.") },
    sprechen: { name: "Sprechen", tr: _("Konuşma"), kind: "speak", max: 25, info: _("Yaklaşık 15 dakika, hazırlık süresi yok: kendini tanıt, soru sor ve cevapla, rica et.") }
  },

  /* ======================= HÖREN ======================= */
  hoeren: {
    minutes: 20,
    speakers: {
      f: { name: "Frau", g: "f" }, m: { name: "Mann", g: "m" }, v: { name: "Verkäufer", g: "m" }, k: { name: "Kundin", g: "f" },
      ans: { name: "Ansage", g: "f" }, paul: { name: "Paul", g: "m" }, auto: { name: "Autohaus", g: "m" }, lena: { name: "Lena", g: "f2" },
      schule: { name: "Sprachschule", g: "f" }, klein: { name: "Frau Klein", g: "f2" }
    },
    parts: [
      {
        n: 1, plays: 2, type: "abc", layout: "clips",
        intro: "Sie hören sechs kurze Gespräche. Sie hören jeden Text zweimal. Kreuzen Sie an: a, b oder c.",
        example: { q: "Wie viel kostet das Brot?", opts: [["a", "2,10 €"], ["b", "2,40 €"], ["c", "3,20 €"]], a: "b" },
        clips: [
          { title: "Beispiel", lines: [{ s: "k", t: "Ich möchte ein Brot, bitte. Das Roggenbrot da." }, { s: "v", t: "Gern. Das macht zwei Euro vierzig." }, { s: "k", t: "Und noch zwei Brötchen, bitte." }, { s: "v", t: "Dann sind es drei Euro zwanzig." }], items: [] },
          { title: "Gespräch 1", lines: [{ s: "m", t: "Entschuldigung, wann fährt der nächste Bus zum Bahnhof?" }, { s: "f", t: "Um acht Uhr fünfzehn. Ach nein, Moment, heute ist ja Samstag. Dann fährt er erst um acht Uhr fünfzig." }, { s: "m", t: "Danke schön." }],
            items: [{ n: 1, q: "Wann fährt der Bus heute?", o: { a: "Um 8.15 Uhr.", b: "Um 8.50 Uhr.", c: "Um 9.05 Uhr." }, a: "b", tags: ["time", "trap"], ev: "heute ist ja Samstag. Dann fährt er erst um acht Uhr fünfzig.", why: _("Önce 8.15 diyor, sonra düzeltiyor: bugün cumartesi, otobüs 8.50'de. Son söylenen bilgi geçerli.") }] },
          { title: "Gespräch 2", lines: [{ s: "f", t: "Was möchtest du trinken? Einen Kaffee?" }, { s: "m", t: "Nein, danke. Am Abend trinke ich keinen Kaffee. Hast du Tee?" }, { s: "f", t: "Tee habe ich leider nicht. Wasser oder Saft?" }, { s: "m", t: "Dann ein Wasser, bitte." }],
            items: [{ n: 2, q: "Was trinkt der Mann?", o: { a: "Kaffee.", b: "Tee.", c: "Wasser." }, a: "c", tags: ["trap"], ev: "Dann ein Wasser, bitte.", why: _("Kahve istemiyor, çay yok. Sonunda su istiyor.") }] },
          { title: "Gespräch 3", lines: [{ s: "f", t: "Entschuldigung, wo ist hier das Bad?" }, { s: "m", t: "Im ersten Stock. Gehen Sie die Treppe hoch und dann links." }, { s: "f", t: "Links?" }, { s: "m", t: "Ja, die erste Tür links. Rechts ist das Schlafzimmer." }],
            items: [{ n: 3, q: "Wo ist das Bad?", o: { a: "Im ersten Stock links.", b: "Im Erdgeschoss rechts.", c: "Im ersten Stock rechts." }, a: "a", tags: ["place"], ev: "Im ersten Stock. … die erste Tür links. Rechts ist das Schlafzimmer.", why: _("Banyo birinci katta, solda. Sağda yatak odası var.") }] },
          { title: "Gespräch 4", lines: [{ s: "f", t: "Praxis Doktor Weber, guten Tag." }, { s: "m", t: "Guten Tag, ich brauche einen Termin, bitte." }, { s: "f", t: "Am Montag ist leider alles voll. Geht es am Mittwoch um zehn?" }, { s: "m", t: "Am Mittwoch arbeite ich. Geht es auch am Donnerstag?" }, { s: "f", t: "Ja, am Donnerstag um elf Uhr." }, { s: "m", t: "Gut, dann Donnerstag." }],
            items: [{ n: 4, q: "Wann hat der Mann einen Termin?", o: { a: "Am Montag.", b: "Am Mittwoch.", c: "Am Donnerstag." }, a: "c", tags: ["time", "trap"], ev: "Ja, am Donnerstag um elf Uhr. – Gut, dann Donnerstag.", why: _("Pazartesi dolu, çarşamba adam çalışıyor. Randevu perşembe 11'de.") }] },
          { title: "Gespräch 5", lines: [{ s: "v", t: "Kann ich Ihnen helfen?" }, { s: "k", t: "Ja, ich suche eine Jacke. Aber diese hier ist zu teuer." }, { s: "v", t: "Die Hosen sind heute billiger, zwanzig Prozent." }, { s: "k", t: "Nein, danke, eine Hose habe ich schon. Ich nehme dann den Pullover hier." }],
            items: [{ n: 5, q: "Was kauft die Frau?", o: { a: "Eine Jacke.", b: "Eine Hose.", c: "Einen Pullover." }, a: "c", tags: ["trap"], ev: "Ich nehme dann den Pullover hier.", why: _("Ceket çok pahalı, pantolonu zaten var. Kazağı alıyor.") }] },
          { title: "Gespräch 6", lines: [{ s: "m", t: "Fährst du immer mit dem Auto ins Büro?" }, { s: "f", t: "Nein, das Parken ist so teuer. Im Sommer fahre ich mit dem Fahrrad, aber jetzt im Winter nehme ich die U-Bahn." }],
            items: [{ n: 6, q: "Wie fährt die Frau jetzt zur Arbeit?", o: { a: "Mit dem Fahrrad.", b: "Mit dem Auto.", c: "Mit der U-Bahn." }, a: "c", tags: ["trap", "time"], ev: "aber jetzt im Winter nehme ich die U-Bahn.", why: _("Bisiklet sadece yazın. ‘jetzt’ (şimdi) kış, metroyla gidiyor.") }] }
        ],
        vocab: [["erst", "ancak, ...den önce değil"], ["das Bad", "banyo"], ["der Stock", "kat"], ["links / rechts", "sol / sağ"], ["der Termin", "randevu"], ["voll", "dolu"], ["billiger", "daha ucuz"], ["das Parken", "park etmek"]]
      },
      {
        n: 2, plays: 1, type: "rf", layout: "clips",
        intro: "Sie hören vier Ansagen. Sie hören jeden Text einmal. Kreuzen Sie an: Richtig oder Falsch.",
        clips: [
          { title: "Ansage 7", lines: [{ s: "ans", t: "Achtung an Gleis drei: Der Regionalexpress nach Köln, Abfahrt zehn Uhr zwölf, fährt heute von Gleis fünf. Bitte beachten Sie die Gleisänderung." }],
            items: [{ n: 7, q: "Der Zug nach Köln fährt heute von Gleis 3.", a: "F", tags: ["detail", "trap"], ev: "fährt heute von Gleis fünf", why: _("Duyuru 3. peronda yapılıyor ama tren bugün 5. perondan kalkıyor.") }] },
          { title: "Ansage 8", lines: [{ s: "ans", t: "Liebe Kundinnen und Kunden, heute im Angebot: Äpfel aus der Region, das Kilo nur ein Euro neunundneunzig. Und an unserer Käsetheke können Sie heute Käse probieren." }],
            items: [{ n: 8, q: "Die Äpfel sind heute billiger.", a: "R", tags: ["para"], ev: "heute im Angebot: Äpfel … nur ein Euro neunundneunzig", why: "‘im Angebot’ indirimde demek, yani bugün daha ucuz." }] },
          { title: "Ansage 9", lines: [{ s: "ans", t: "Frau Petra Lindner, gebucht auf den Flug nach Istanbul, kommen Sie bitte sofort zum Ausgang B sieben. Ihr Flug ist bereit zum Einsteigen." }],
            items: [{ n: 9, q: "Frau Lindner soll zur Information kommen.", a: "F", tags: ["place"], ev: "kommen Sie bitte sofort zum Ausgang B sieben", why: _("Danışmaya değil, B7 kapısına çağrılıyor.") }] },
          { title: "Ansage 10", lines: [{ s: "ans", t: "Sehr geehrte Besucherinnen und Besucher, das Museum schließt in fünfzehn Minuten. Unser Café im Erdgeschoss ist heute schon geschlossen. Wir wünschen Ihnen einen schönen Abend." }],
            items: [{ n: 10, q: "Das Museum ist noch eine Viertelstunde offen.", a: "R", tags: ["para", "time"], ev: "das Museum schließt in fünfzehn Minuten", why: _("15 dakika = çeyrek saat (Viertelstunde). Müze 15 dakika daha açık, kafe ise kapalı.") }] }
        ],
        vocab: [["das Gleis", "peron"], ["die Abfahrt", "kalkış"], ["im Angebot", "indirimde"], ["der Ausgang", "çıkış, kapı"], ["sofort", "hemen"], ["schließen", "kapanmak"], ["die Viertelstunde", "çeyrek saat"]]
      },
      {
        n: 3, plays: 2, type: "abc", layout: "clips",
        intro: "Sie hören fünf kurze Texte am Telefon. Sie hören jeden Text zweimal. Kreuzen Sie an: a, b oder c.",
        clips: [
          { title: "Text 11", lines: [{ s: "paul", t: "Hallo Sandra, hier ist Paul. Wir treffen uns morgen nicht um sieben, sondern um halb acht, vor dem Kino. Die Karten habe ich schon. Bis morgen!" }],
            items: [{ n: 11, q: "Wann treffen sich Sandra und Paul?", o: { a: "Um 7 Uhr.", b: "Um 7.30 Uhr.", c: "Um 8.30 Uhr." }, a: "b", tags: ["time", "neg"], ev: "nicht um sieben, sondern um halb acht", why: _("‘halb acht’ = 7.30 (sekize yarım var). Türkçeden farklı: halb acht, 8.30 değil.") }] },
          { title: "Text 12", lines: [{ s: "auto", t: "Guten Tag, Herr Kaya, hier ist das Autohaus Schmidt. Ihr Auto ist fertig. Sie können es heute bis achtzehn Uhr abholen. Am Samstag haben wir geschlossen." }],
            items: [{ n: 12, q: "Wann kann Herr Kaya das Auto abholen?", o: { a: "Heute.", b: "Am Samstag.", c: "Morgen früh." }, a: "a", tags: ["time"], ev: "Sie können es heute bis achtzehn Uhr abholen.", why: _("Bugün saat 18'e kadar alabilir. Cumartesi kapalılar.") }] },
          { title: "Text 13", lines: [{ s: "lena", t: "Hallo Mama, ich bin's, Lena. Ich komme heute später nach Hause, so um neun. Ich muss noch für die Prüfung lernen, in der Bibliothek. Kannst du mir das Essen in den Kühlschrank stellen? Danke!" }],
            items: [{ n: 13, q: "Wo ist Lena?", o: { a: "In der Schule.", b: "In der Bibliothek.", c: "Im Restaurant." }, a: "b", tags: ["place"], ev: "Ich muss noch für die Prüfung lernen, in der Bibliothek.", why: _("Sınav için kütüphanede çalışıyor.") }] },
          { title: "Text 14", lines: [{ s: "schule", t: "Guten Tag, hier ist die Sprachschule Linguaplus. Ihr Deutschkurs beginnt am dritten März. Bitte bringen Sie am ersten Tag Ihren Pass und ein Foto mit. Das Buch bekommen Sie bei uns." }],
            items: [{ n: 14, q: "Was soll man mitbringen?", o: { a: "Ein Buch.", b: "Einen Pass und ein Foto.", c: "Geld für das Buch." }, a: "b", tags: ["trap"], ev: "Bitte bringen Sie am ersten Tag Ihren Pass und ein Foto mit. Das Buch bekommen Sie bei uns.", why: _("Kitabı okul veriyor. Getirmen gereken pasaport ve fotoğraf.") }] },
          { title: "Text 15", lines: [{ s: "klein", t: "Guten Tag, Herr Demir, hier ist Frau Klein von der Firma Berger. Unser Termin am Dienstag geht leider nicht. Können Sie am Donnerstag um vierzehn Uhr? Meine Nummer ist null eins sieben eins, drei vier fünf, sechs sieben acht neun. Danke!" }],
            items: [{ n: 15, q: "Wann möchte Frau Klein Herrn Demir treffen?", o: { a: "Am Dienstag.", b: "Am Donnerstag.", c: "Am Freitag." }, a: "b", tags: ["time", "trap"], ev: "Unser Termin am Dienstag geht leider nicht. Können Sie am Donnerstag um vierzehn Uhr?", why: _("Salı olmuyor, perşembe 14'ü öneriyor.") }] }
        ],
        vocab: [["halb acht", "7.30"], ["sondern", "aksine, -de değil -de"], ["abholen", "gidip almak"], ["fertig", "hazır, bitmiş"], ["der Kühlschrank", "buzdolabı"], ["mitbringen", "yanında getirmek"], ["geht nicht", "olmuyor"]]
      }
    ]
  },

  /* ======================= LESEN ======================= */
  lesen: {
    minutes: 25,
    parts: [
      {
        n: 1, minutes: 8, type: "rf", layout: "textsItems",
        intro: "Lesen Sie die beiden Texte und die Aufgaben 1 bis 5. Kreuzen Sie an: Richtig oder Falsch.",
        texts: [
          { title: "E-Mail", body: ["Liebe Maria,", "vielen Dank für deine Einladung zum Grillen am Samstag! Leider kann ich nicht kommen. Meine Eltern besuchen mich am Wochenende. Sie kommen am Freitagabend und bleiben bis Sonntag.", "Hast du nächste Woche Zeit? Am Mittwoch habe ich frei. Wir können zusammen Kaffee trinken.", "Viele Grüße", "Anna"] },
          { title: "Sportverein Blau-Weiß: Neuer Yogakurs!", body: ["Ab 5. Februar jeden Dienstag von 18 bis 19 Uhr in der Turnhalle der Goetheschule. Der Kurs ist für Anfänger.", "Bitte bringen Sie eine Matte mit. Mitglieder zahlen nichts, für alle anderen kostet eine Stunde 5 Euro.", "Anmeldung: Telefon 34 56 78"] }
        ],
        example: { q: "Maria möchte am Samstag grillen.", a: "R" },
        items: [
          { n: 1, q: "Anna kommt am Samstag zu Maria.", a: "F", tags: ["neg"], ev: "Leider kann ich nicht kommen.", why: _("Anna gelemiyor, çünkü hafta sonu ailesi ziyarete geliyor.") },
          { n: 2, q: "Annas Eltern kommen am Freitag.", a: "R", tags: ["detail"], ev: "Sie kommen am Freitagabend", why: _("Cuma akşamı geliyorlar, pazara kadar kalıyorlar.") },
          { n: 3, q: "Anna möchte Maria am Mittwoch treffen.", a: "R", tags: ["para"], ev: "Am Mittwoch habe ich frei. Wir können zusammen Kaffee trinken.", why: _("Çarşamba boş, birlikte kahve içmeyi öneriyor = buluşmak istiyor.") },
          { n: 4, q: "Den Yogakurs gibt es jeden Tag.", a: "F", tags: ["detail"], ev: "jeden Dienstag von 18 bis 19 Uhr", why: _("Her gün değil, sadece salı günleri.") },
          { n: 5, q: "Mitglieder müssen für den Kurs nichts bezahlen.", a: "R", tags: ["para"], ev: "Mitglieder zahlen nichts", why: _("Üyeler ücret ödemiyor. Diğerleri saatine 5 € ödüyor.") }
        ],
        vocab: [["die Einladung", "davet"], ["leider", "maalesef"], ["bleiben", "kalmak"], ["frei haben", "boş olmak, izinli olmak"], ["der Anfänger", "yeni başlayan"], ["das Mitglied", "üye"], ["die Anmeldung", "kayıt"]]
      },
      {
        n: 2, minutes: 8, type: "abc", layout: "items",
        intro: "Lesen Sie die Texte und die Aufgaben 6 bis 10. Wo finden Sie Informationen? Kreuzen Sie an: a oder b.",
        items: [
          { n: 6, q: "Sie möchten am Sonntag mit dem Zug nach München fahren und die Fahrkarte im Internet kaufen.", o: { a: "www.bahn-reisen.de\nFahrkarten online kaufen, 7 Tage die Woche. Sparpreise nach München ab 19,90 €.", b: "www.muenchen-tourist.de\nHotels, Stadtführungen und Museen in München. Jetzt online buchen!" }, a: "a", tags: ["match"], ev: "Fahrkarten online kaufen, 7 Tage die Woche.", why: _("Bilet internetten satılıyor ve haftanın her günü. Diğer site otel ve şehir turu için.") },
          { n: 7, q: "Sie suchen eine Wohnung mit zwei Zimmern für sich und Ihre Frau.", o: { a: "www.wohnen-hamburg.de\nMöblierte Zimmer für Studenten, 350 € im Monat.", b: "www.immobilien-krause.de\n2-Zimmer-Wohnungen in Hamburg-Nord, 58 m², ab sofort frei." }, a: "b", tags: ["match"], ev: "2-Zimmer-Wohnungen … ab sofort frei", why: _("İki odalı daire b'de. a tek oda ve öğrenciler için.") },
          { n: 8, q: "Ihr Sohn ist sechs Jahre alt und möchte schwimmen lernen.", o: { a: "Schwimmbad am Park\nSchwimmkurse für Kinder von 5 bis 8 Jahren, samstags um 10 Uhr.", b: "Fitness-Center Aktiv\nAqua-Fitness für Erwachsene, montags und mittwochs." }, a: "a", tags: ["match"], ev: "Schwimmkurse für Kinder von 5 bis 8 Jahren", why: _("6 yaşındaki çocuk 5–8 yaş kursuna girer. b yetişkinler için.") },
          { n: 9, q: "Sie möchten am Abend italienisch essen.", o: { a: "Pizzeria Roma\nMittagstisch Mo–Fr 11.30–14.30 Uhr, Pizza ab 6 €. Abends geschlossen.", b: "Trattoria Bella\nTäglich 17–23 Uhr. Pasta und Pizza ab 7,50 €." }, a: "b", tags: ["match", "neg"], ev: "Abends geschlossen. / Täglich 17–23 Uhr.", why: _("a daha ucuz ama akşam kapalı. b her akşam açık.") },
          { n: 10, q: "Sie möchten am Wochenende Deutsch lernen.", o: { a: "Volkshochschule\nEnglisch und Spanisch am Abend. Deutschkurse von Montag bis Freitag.", b: "Sprachschule Wort\nDeutsch A1 bis B2: Kurse samstags und sonntags von 9 bis 13 Uhr." }, a: "b", tags: ["match", "time"], ev: "Kurse samstags und sonntags", why: _("Hafta sonu kursu b'de. a'da Almanca sadece hafta içi.") }
        ],
        vocab: [["die Fahrkarte", "bilet"], ["der Sparpreis", "indirimli fiyat"], ["ab sofort frei", "hemen boş"], ["der Erwachsene", "yetişkin"], ["abends geschlossen", "akşamları kapalı"], ["täglich", "her gün"]]
      },
      {
        n: 3, minutes: 9, type: "rf", layout: "items",
        intro: "Lesen Sie die Texte und die Aufgaben 11 bis 15. Kreuzen Sie an: Richtig oder Falsch.",
        items: [
          { n: 11, pre: "An der Tür einer Arztpraxis:\nPraxis Dr. Meyer – Sprechzeiten\nMo, Di, Do 8–12 Uhr und 15–18 Uhr\nMi, Fr 8–12 Uhr", q: "Am Mittwochnachmittag ist die Praxis geschlossen.", a: "R", tags: ["sign", "time"], ev: "Mi, Fr 8–12 Uhr", why: _("Çarşamba sadece 8–12 arası açık, öğleden sonra kapalı.") },
          { n: 12, pre: "An einem Geschäft:\nWegen Urlaub vom 1. bis 14. August geschlossen.\nAb 15. August sind wir wieder für Sie da!", q: "Das Geschäft ist im ganzen August geschlossen.", a: "F", tags: ["sign", "detail"], ev: "Ab 15. August sind wir wieder für Sie da!", why: _("Sadece 1–14 Ağustos kapalı, 15'inden itibaren açık.") },
          { n: 13, pre: "Im Hotel:\nFrühstück im Restaurant, 1. Stock\nMo–Fr 6.30–10 Uhr · Sa/So 7–11 Uhr", q: "Am Sonntag kann man bis 11 Uhr frühstücken.", a: "R", tags: ["sign", "time"], ev: "Sa/So 7–11 Uhr", why: _("Hafta sonu kahvaltı 11'e kadar.") },
          { n: 14, pre: "An der Haltestelle:\nLinie 7 fährt wegen Bauarbeiten bis 30. Juni nicht zum Hauptbahnhof. Bitte nehmen Sie die Linie 12.", q: "Mit der Linie 7 kommt man im Juni zum Hauptbahnhof.", a: "F", tags: ["sign", "neg"], ev: "fährt … bis 30. Juni nicht zum Hauptbahnhof", why: _("Haziran sonuna kadar 7 numaralı hat ana istasyona gitmiyor, 12'ye binmek lazım.") },
          { n: 15, pre: "In der Stadtbibliothek:\nBücher und DVDs können Sie kostenlos ausleihen. Nur für Spiele bezahlen Sie 1 Euro pro Woche.", q: "DVDs kosten in der Bibliothek Geld.", a: "F", tags: ["sign", "trap"], ev: "Bücher und DVDs können Sie kostenlos ausleihen. Nur für Spiele …", why: _("DVD ücretsiz. Para sadece oyunlar için.") }
        ],
        vocab: [["die Sprechzeiten", "muayene saatleri"], ["geschlossen", "kapalı"], ["wegen", "nedeniyle"], ["die Bauarbeiten", "inşaat çalışması"], ["die Haltestelle", "durak"], ["kostenlos", "ücretsiz"], ["ausleihen", "ödünç almak"]]
      }
    ]
  },

  /* ======================= SCHREIBEN ======================= */
  schreiben: {
    minutes: 20,
    tasks: [
      { n: 1, kind: "form", minutes: 10,
        situation: "Ihre Freundin Elif Yıldız möchte einen Deutschkurs machen. Sie füllen das Anmeldeformular für sie aus. Im Formular fehlen fünf Informationen. Schreiben Sie die fünf Informationen in das Formular.",
        source: { title: "Elif", body: ["Elif Yıldız ist 29 Jahre alt und kommt aus der Türkei. Sie wohnt seit zwei Monaten in Köln, in der Bergstraße 14, 50739 Köln. Elif ist Krankenschwester, aber in Deutschland arbeitet sie jetzt in einem Café. Sie möchte am Abend Deutsch lernen, weil sie am Tag arbeitet. Den Kurs bezahlt sie mit Überweisung."] },
        formTitle: "Sprachschule Rhein · Anmeldung Deutschkurs",
        fixed: [["Familienname", "Yıldız"], ["Vorname", "Elif"]],
        fields: [
          { label: "Herkunftsland", accept: ["Türkei", "die Türkei", "Tuerkei"] },
          { label: "Alter", accept: ["29", "29 Jahre", "neunundzwanzig"] },
          { label: "Straße, Hausnummer", accept: ["Bergstraße 14", "Bergstrasse 14", "Bergstr. 14", "Bergstr 14"] },
          { label: "Kurszeit (vormittags / abends)", accept: ["abends", "am Abend", "Abend"], why: _("Gündüz çalıştığı için akşam kursu.") },
          { label: "Zahlung (bar / Überweisung)", accept: ["Überweisung", "per Überweisung", "mit Überweisung", "Ueberweisung"] }
        ] },
      { n: 2, kind: "text", minutes: 10, words: 30,
        situation: "Sie möchten am Samstag mit Ihrem Freund Jonas ins Kino gehen.",
        prompt: "Schreiben Sie Jonas eine kurze E-Mail.",
        points_list: ["Warum schreiben Sie?", "Wann und wo treffen Sie sich?", "Fragen Sie: Kommt Jonas mit?"],
        hint: "Schreiben Sie zu jedem Punkt ein bis zwei Sätze (circa 30 Wörter). Vergessen Sie nicht die Anrede und den Gruß.",
        rubric: [
          { k: "p1", name: "Inhaltspunkt 1: Warum?", tr: _("Neden yazdığını söyledin mi?"), steps: [3, 1.5, 0] },
          { k: "p2", name: "Inhaltspunkt 2: Wann und wo?", tr: _("Gün, saat ve yer var mı?"), steps: [3, 1.5, 0] },
          { k: "p3", name: "Inhaltspunkt 3: Frage", tr: _("Gelip gelmeyeceğini sordun mu?"), steps: [3, 1.5, 0] },
          { k: "komm", name: "Kommunikative Gestaltung", tr: _("Hitap ve kapanış uygun mu?"), steps: [1, 0.5, 0] }
        ],
        checks: [
          { re: "^\\s*(lieber|liebe|hallo|hi)\\b", t: "Hitap (Lieber Jonas / Hallo Jonas)" },
          { re: "(grüße|grüß|bis bald|bis samstag|tschüss|dein|deine)", t: _("Kapanış (Viele Grüße / Bis bald)") },
          { re: "\\?", t: _("Bir soru (Kommst du mit?)") },
          { re: "(samstag|uhr|kino)", t: _("Gün, saat ya da yer") }
        ] }
    ]
  },

  /* ======================= SPRECHEN ======================= */
  sprechen: {
    prepMinutes: 0,
    note: _("Gerçek sınav en fazla dört kişilik grupla yapılır ve hazırlık süresi yoktur. Telaffuz burada puanlanamaz. Bölüm puanları resmi tablonun tahminidir."),
    teile: [
      { n: 1, title: "Sich vorstellen", minutes: 3, mode: "solo",
        task: "Stellen Sie sich vor. Buchstabieren Sie danach Ihren Namen und sagen Sie Ihre Telefonnummer.",
        list: ["Name?", "Alter?", "Land?", "Wohnort?", "Sprachen?", "Beruf?", "Hobby?"],
        hint: "Ich heiße … Ich bin … Jahre alt. Ich komme aus … Ich wohne in … Ich spreche … Ich bin … von Beruf. Mein Hobby ist … Mein Name: Ö-M-E-R. Meine Nummer ist …",
        rubric: [{ k: "vorstellen", name: "Sich vorstellen", steps: [3, 1.5, 0] }] },
      { n: 2, title: "Um Informationen bitten und Informationen geben", minutes: 5, mode: "cards",
        cardsTitle: "Ihre Karten (Thema – Wort):",
        cards: ["Einkaufen – Obst", "Freizeit – Sonntag"],
        youDo: "Stellen Sie mit jeder Karte eine Frage. Ihr Partner antwortet. Dann fragt Ihr Partner und Sie antworten.",
        hintA: "Kaufst du gern Obst? Was machst du am Sonntag?",
        partnerCard: "Einkaufen – Supermarkt",
        partnerDo: "Ask the candidate one short everyday question that uses the word on your card.",
        partnerSample: "Wo kaufst du ein? Im Supermarkt?",
        rubric: [{ k: "frage", name: "Fragen stellen", steps: [3, 1.5, 0] }, { k: "antwort", name: "Antworten", steps: [3, 1.5, 0] }] },
      { n: 3, title: "Bitten formulieren und darauf reagieren", minutes: 5, mode: "cards",
        cardsTitle: "Ihre Karten (in der Prüfung sind es Bilder):",
        cards: ["Fenster", "Kugelschreiber"],
        youDo: "Bitten Sie Ihren Partner zu jeder Karte um etwas. Reagieren Sie dann auf die Bitte Ihres Partners.",
        hintA: "Kannst du bitte das Fenster aufmachen? Hast du einen Kugelschreiber für mich?",
        partnerCard: "ein Glas Wasser",
        partnerDo: "Make one polite everyday request to the candidate related to your card.",
        partnerSample: "Ich habe Durst. Gibst du mir bitte ein Glas Wasser?",
        rubric: [{ k: "bitte", name: "Bitte formulieren", steps: [3, 1.5, 0] }, { k: "reaktion", name: "Reagieren", steps: [3, 1.5, 0] }] }
    ]
  }
});
