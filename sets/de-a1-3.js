/* Prova · Almanca A1 · Deneme 3 — Start Deutsch 1 formatında kendi alıştırma içeriği (resmi materyal değildir). */
window.PROVA_SETS = window.PROVA_SETS || [];
window.PROVA_SETS.push({
  id: "de-a1-3",
  lang: "de",
  level: "A1",
  title: _("Deneme 3"),
  exam: "Goethe-Zertifikat A1: Start Deutsch 1",
  note: _("Bölüm, soru sayısı ve süreler resmi sınavla aynı. Gerçek sınavda bazı sorularda resim var; burada resimlerin yerine kısa metinler kullanıldı."),
  ui: { part: "Teil", rf: [["R", "Richtig"], ["F", "Falsch"]], jn: [["J", "Ja"], ["N", "Nein"]] },
  order: ["hoeren", "lesen", "schreiben", "sprechen"],
  scoring: { type: "total", pass: 60, rule: _("Dört bölüm 25'er puan, toplam 100. Geçmek için toplam en az 60 puan gerekir.") },
  ttsRate: 0.9,
  voiceTest: "Hallo! Hier ist Judith. Heute ist das Wetter schön.",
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
  hoeren: {
    minutes: 20,
    speakers: {
      f: { name: "Frau", g: "f" },
      m: { name: "Mann", g: "m" },
      apo: { name: "Apotheker", g: "m" },
      ans: { name: "Ansage", g: "f" },
      ans2: { name: "Ansage", g: "m" },
      radio: { name: "Radio", g: "f" },
      deniz: { name: "Kemal", g: "m2" },
      fund: { name: "Fundbüro", g: "f" },
      moebel: { name: "Möbelhaus", g: "m" },
      judith: { name: "Judith", g: "f2" },
      schule: { name: "Schule", g: "f" }
    },
    parts: [
      {
        n: 1,
        plays: 2,
        type: "abc",
        layout: "clips",
        intro: "Sie hören sechs kurze Gespräche. Sie hören jeden Text zweimal. Kreuzen Sie an: a, b oder c.",
        example: { q: "Woher kommt die Frau?", opts: [["a", "Aus Spanien."], ["b", "Aus Portugal."], ["c", "Aus der Schweiz."]], a: "b" },
        clips: [
          {
            title: "Beispiel",
            lines: [
              { s: "m", t: "Sie sprechen aber gut Deutsch! Kommen Sie aus Spanien?" },
              { s: "f", t: "Nein, ich bin Portugiesin." },
              { s: "m", t: "Und wohnen Sie hier in Köln?" },
              { s: "f", t: "Nein, ich wohne in der Schweiz. Ich bin nur zu Besuch hier." }
            ],
            items: []
          },
          {
            title: "Gespräch 1",
            lines: [
              { s: "f", t: "Wie viele Stühle brauchen wir heute Abend?" },
              { s: "m", t: "Meine Eltern kommen, und wir zwei. Das sind vier." },
              { s: "f", t: "Und was ist mit deiner Schwester und ihrem Mann?" },
              { s: "m", t: "Sie kommt auch, aber allein. Ihr Mann muss arbeiten." },
              { s: "f", t: "Gut, dann hole ich noch einen Stuhl." }
            ],
            items: [
              {
                n: 1,
                q: "Wie viele Personen sind heute Abend da?",
                o: { a: "Vier.", b: "Fünf.", c: "Sechs." },
                a: "b",
                tags: ["detail", "trap"],
                ev: "Das sind vier. / Sie kommt auch, aber allein.",
                why: _("Dört kişiye kız kardeş ekleniyor, eşi gelmiyor: beş kişi.")
              }
            ]
          },
          {
            title: "Gespräch 2",
            lines: [
              { s: "f", t: "Hallo Lukas! Arbeitest du noch als Kellner?" },
              { s: "m", t: "Nein, schon lange nicht mehr. Jetzt fahre ich Taxi, aber nur bis zum Sommer." },
              { s: "f", t: "Und was machst du dann?" },
              { s: "m", t: "Dann lerne ich einen neuen Beruf. Ich möchte Koch werden." }
            ],
            items: [
              {
                n: 2,
                q: "Was arbeitet Lukas jetzt?",
                o: { a: "Er ist Taxifahrer.", b: "Er ist Kellner.", c: "Er ist Koch." },
                a: "a",
                tags: ["time", "change"],
                ev: "Jetzt fahre ich Taxi",
                why: _("Garsonluk geçmişte, aşçılık gelecekte. Şimdi (jetzt) taksi şoförü.")
              }
            ]
          },
          {
            title: "Gespräch 3",
            lines: [
              { s: "f", t: "Guten Tag, ich habe starke Halsschmerzen." },
              { s: "apo", t: "Dann nehmen Sie diese Tabletten, zweimal am Tag." },
              { s: "f", t: "Vor dem Essen?" },
              { s: "apo", t: "Nein, immer danach. Aber bitte nicht direkt vor dem Schlafen." },
              { s: "f", t: "Gut, vielen Dank." }
            ],
            items: [
              {
                n: 3,
                q: "Wann soll die Frau die Tabletten nehmen?",
                o: { a: "Vor dem Essen.", b: "Vor dem Schlafen.", c: "Nach dem Essen." },
                a: "c",
                tags: ["neg", "time"],
                ev: "Nein, immer danach.",
                why: _("Kadın ‘yemekten önce mi?’ diyor, eczacı ‘hayır, hep sonra (danach)’ diyor. Uyumadan hemen önce de olmaz.")
              }
            ]
          },
          {
            title: "Gespräch 4",
            lines: [
              { s: "f", t: "Leo hat doch am vierzehnten Mai Geburtstag, oder?" },
              { s: "m", t: "Nein, da hat Emma Geburtstag. Leo hat am sechzehnten." },
              { s: "f", t: "Und da macht er auch seine Party?" },
              { s: "m", t: "Nein, das ist ein Montag. Er feiert am Samstag, am einundzwanzigsten." },
              { s: "f", t: "Schön, da habe ich Zeit." }
            ],
            items: [
              {
                n: 4,
                q: "Wann ist Leos Party?",
                o: { a: "Am 14. Mai.", b: "Am 16. Mai.", c: "Am 21. Mai." },
                a: "c",
                tags: ["time", "trap"],
                ev: "Er feiert am Samstag, am einundzwanzigsten.",
                why: _("14 Mayıs Emma'nın, 16 Mayıs Leo'nun doğum günü. Parti ise 21'inde, cumartesi.")
              }
            ]
          },
          {
            title: "Gespräch 5",
            lines: [
              { s: "m", t: "Guten Tag, ich möchte zu Frau Doktor Lang. Ist sie in ihrem Büro?" },
              { s: "f", t: "Im Moment nicht. Sie macht gerade Pause." },
              { s: "m", t: "Ist sie in der Kantine?" },
              { s: "f", t: "Nein, die Kantine ist heute zu. Sie ist im Café gegenüber. Um eins ist sie wieder da." }
            ],
            items: [
              {
                n: 5,
                q: "Wo ist Frau Lang jetzt?",
                o: { a: "In der Kantine.", b: "Im Café.", c: "Im Büro." },
                a: "b",
                tags: ["place", "trap"],
                ev: "Sie ist im Café gegenüber.",
                why: _("Ofisinde değil, kantin kapalı. Molasını karşıdaki kafede yapıyor.")
              }
            ]
          },
          {
            title: "Gespräch 6",
            lines: [
              { s: "m", t: "Entschuldigung, mein Koffer ist nicht da." },
              { s: "f", t: "Welche Farbe hat er? Ist es der schwarze hier?" },
              { s: "m", t: "Nein, das ist der Koffer von meiner Frau. Meiner ist grün." },
              { s: "f", t: "Der grüne da hinten mit dem gelben Stern?" },
              { s: "m", t: "Ja, genau! Das ist er." }
            ],
            items: [
              {
                n: 6,
                q: "Welche Farbe hat der Koffer?",
                o: { a: "Grün.", b: "Gelb.", c: "Schwarz." },
                a: "a",
                tags: ["trap"],
                ev: "Meiner ist grün.",
                why: _("Siyah bavul eşinin, sarı olan sadece üstündeki yıldız. Adamın bavulu yeşil.")
              }
            ]
          }
        ],
        vocab: [["der Stuhl", "sandalye"], ["allein", "yalnız, tek başına"], ["der Kellner", "garson"], ["die Halsschmerzen", "boğaz ağrısı"], ["danach", "ondan sonra"], ["die Kantine", "kantin, yemekhane"], ["der Koffer", "bavul"]]
      },
      {
        n: 2,
        plays: 1,
        type: "rf",
        layout: "clips",
        intro: "Sie hören vier Ansagen. Sie hören jeden Text einmal. Kreuzen Sie an: Richtig oder Falsch.",
        example: { q: "Man muss Schlittschuhe von zu Hause mitbringen.", a: "F" },
        clips: [
          { title: "Beispiel", lines: [{ s: "ans", t: "Liebe Gäste, unsere Eisbahn ist heute bis zweiundzwanzig Uhr offen. Sie haben keine Schlittschuhe? Kein Problem, Sie bekommen sie am Eingang für vier Euro." }], items: [] },
          {
            title: "Ansage 7",
            lines: [{ s: "ans2", t: "Meine Damen und Herren, das Theaterstück beginnt in fünf Minuten. Bitte gehen Sie jetzt zu Ihren Plätzen und machen Sie Ihre Handys aus. Fotos sind bei uns nicht erlaubt. Viel Spaß!" }],
            items: [{ n: 7, q: "Man darf im Theater nicht fotografieren.", a: "R", tags: ["para", "neg"], ev: "Fotos sind bei uns nicht erlaubt.", why: _("‘nicht erlaubt’ = izin yok, yani fotoğraf çekilemez.") }]
          },
          {
            title: "Ansage 8",
            lines: [{ s: "ans", t: "Liebe Kundinnen und Kunden, für Sie öffnen wir jetzt auch Kasse vier. An Kasse eins ist der Computer kaputt. Dort können Sie im Moment nur bar bezahlen. Vielen Dank." }],
            items: [
              {
                n: 8,
                q: "An Kasse 4 kann man jetzt nur bar bezahlen.",
                a: "F",
                tags: ["trap", "detail"],
                ev: "An Kasse eins ist der Computer kaputt. Dort können Sie im Moment nur bar bezahlen.",
                why: _("Sadece nakit olan 1 numaralı kasa. 4 numara yeni açılan kasa.")
              }
            ]
          },
          {
            title: "Ansage 9",
            lines: [{ s: "ans2", t: "Guten Morgen und willkommen im Bus nach Hamburg. Wir sind um dreizehn Uhr dreißig da. Internet haben Sie hier im Bus kostenlos. Kaffee und Wasser können Sie bei mir kaufen. Gute Fahrt!" }],
            items: [{ n: 9, q: "Das Internet im Bus kostet Geld.", a: "F", tags: ["trap", "para"], ev: "Internet haben Sie hier im Bus kostenlos.", why: _("İnternet ücretsiz (kostenlos). Para kahve ve su için.") }]
          },
          {
            title: "Ansage 10",
            lines: [{ s: "radio", t: "Und jetzt das Wetter für morgen. Im Norden regnet es den ganzen Tag, und es ist kalt. Im Süden scheint die Sonne, und es wird warm, bis vierundzwanzig Grad." }],
            items: [{ n: 10, q: "Im Süden ist das Wetter morgen schön.", a: "R", tags: ["para", "place"], ev: "Im Süden scheint die Sonne, und es wird warm", why: _("Yağmur kuzeyde. Güneyde güneşli ve sıcak = hava güzel.") }]
          }
        ],
        vocab: [["der Eingang", "giriş"], ["der Platz", "yer, koltuk"], ["ausmachen", "kapatmak (cihaz)"], ["erlaubt", "izinli, serbest"], ["die Kasse", "kasa"], ["bar", "nakit"], ["im Süden", "güneyde"]]
      },
      {
        n: 3,
        plays: 2,
        type: "abc",
        layout: "clips",
        intro: "Sie hören fünf kurze Texte am Telefon. Sie hören jeden Text zweimal. Kreuzen Sie an: a, b oder c.",
        clips: [
          {
            title: "Text 11",
            lines: [
              {
                s: "deniz",
                t: "Hallo Vera, hier ist Kemal aus dem Deutschkurs. Du warst heute nicht da. Am Donnerstag schreiben wir einen Test. Lektion vier hatten wir ja schon im letzten Test. Lern bitte Lektion fünf und sechs. Lektion sieben beginnen wir erst nächste Woche. Tschüss!"
              }
            ],
            items: [
              {
                n: 11,
                q: "Was soll Vera für den Test lernen?",
                o: { a: "Lektion 4 und 5.", b: "Lektion 5 und 6.", c: "Lektion 6 und 7." },
                a: "b",
                tags: ["detail", "trap"],
                ev: "Lern bitte Lektion fünf und sechs.",
                why: _("4. ders geçen testteydi, 7. derse haftaya başlanıyor. Çalışılacak olan 5 ve 6.")
              }
            ]
          },
          {
            title: "Text 12",
            lines: [
              {
                s: "fund",
                t: "Guten Tag, Herr Jansen, hier ist das Fundbüro am Bahnhof. Wir haben Ihre Tasche. Ihr Schlüssel und Ihre Brille sind noch in der Tasche, aber leider ist das Geld weg. Sie können die Tasche heute bis sechzehn Uhr abholen."
              }
            ],
            items: [
              {
                n: 12,
                q: "Was ist nicht mehr in der Tasche?",
                o: { a: "Die Brille.", b: "Der Schlüssel.", c: "Das Geld." },
                a: "c",
                tags: ["neg"],
                ev: "aber leider ist das Geld weg",
                why: _("Anahtar ve gözlük hâlâ çantada. Para yok (weg = gitmiş).")
              }
            ]
          },
          {
            title: "Text 13",
            lines: [
              {
                s: "moebel",
                t: "Guten Tag, Frau Petersen, hier ist das Möbelhaus Krone. Ihr Schrank ist da! Wir bringen ihn morgen zwischen vierzehn und sechzehn Uhr zu Ihnen. Das Bett kommt leider erst nächste Woche. Und die Lampe können Sie bei uns im Geschäft abholen."
              }
            ],
            items: [
              {
                n: 13,
                q: "Was bringt das Möbelhaus morgen?",
                o: { a: "Den Schrank.", b: "Das Bett.", c: "Die Lampe." },
                a: "a",
                tags: ["time", "trap"],
                ev: "Ihr Schrank ist da! Wir bringen ihn morgen",
                why: _("Yarın dolap geliyor. Yatak haftaya, lambayı ise kadın kendisi alacak.")
              }
            ]
          },
          {
            title: "Text 14",
            lines: [
              {
                s: "judith",
                t: "Hallo Oskar, hier ist Judith. Wo bist du? Ich bin schon am Bahnhof, aber nicht mehr am Eingang, dort sind zu viele Leute. Siehst du den Blumenladen? Links daneben ist eine Apotheke, und da stehe ich jetzt vor der Tür. Komm bitte schnell, unser Zug fährt gleich!"
              }
            ],
            items: [
              {
                n: 14,
                q: "Wo wartet Judith?",
                o: { a: "Am Eingang.", b: "Im Blumenladen.", c: "Vor der Apotheke." },
                a: "c",
                tags: ["place", "change"],
                ev: "Links daneben ist eine Apotheke, und da stehe ich jetzt vor der Tür.",
                why: _("Girişten ayrılmış. Çiçekçi sadece tarif için, kendisi eczanenin kapısında bekliyor.")
              }
            ]
          },
          {
            title: "Text 15",
            lines: [
              {
                s: "schule",
                t: "Guten Tag, Herr Fuchs, hier ist die Schule am Park. Ihre Tochter Lilli hat Kopfschmerzen und möchte nach Hause. Sie hat kein Fieber und braucht keinen Arzt. Können Sie sie bitte abholen? Sie müssen nicht zurückrufen, kommen Sie einfach."
              }
            ],
            items: [
              {
                n: 15,
                q: "Was soll Herr Fuchs machen?",
                o: { a: "Seine Tochter abholen.", b: "Die Schule anrufen.", c: "Mit Lilli zum Arzt gehen." },
                a: "a",
                tags: ["neg", "trap"],
                ev: "Können Sie sie bitte abholen? Sie müssen nicht zurückrufen, kommen Sie einfach.",
                why: _("Doktora ya da geri aramaya gerek yok. Kızını okuldan alması isteniyor.")
              }
            ]
          }
        ],
        vocab: [["die Lektion", "ders, ünite"], ["das Fundbüro", "kayıp eşya bürosu"], ["die Brille", "gözlük"], ["weg", "gitmiş, yok"], ["der Schrank", "dolap"], ["daneben", "yanında"], ["zurückrufen", "geri aramak"]]
      }
    ]
  },
  lesen: {
    minutes: 25,
    parts: [
      {
        n: 1,
        minutes: 8,
        type: "rf",
        layout: "textsItems",
        intro: "Lesen Sie die beiden Texte und die Aufgaben 1 bis 5. Kreuzen Sie an: Richtig oder Falsch.",
        texts: [
          {
            title: "E-Mail",
            body: [
              "Hallo Frank,",
              "ab Montag habe ich zwei Wochen Urlaub. Gibst du meinen Blumen im Büro bitte Wasser? Zweimal pro Woche ist genug. Frau Zimmermann hat den Schlüssel, sie gibt ihn dir gern.",
              "Im Kühlschrank im Büro steht noch ein Schokoladenkuchen. Den kannst du essen!",
              "Ich fahre dieses Jahr nicht ans Meer, sondern mit meiner Mutter in die Berge. Hoffentlich ist das Wetter gut!",
              "Vielen Dank und viele Grüße",
              "Birte"
            ]
          },
          {
            title: "Singen macht Spaß!",
            body: [
              "Der neue Chor im Stadtteil West sucht Sänger und Sängerinnen. Wir treffen uns jeden Donnerstag um 19.30 Uhr im Rathaus, Raum 5.",
              "Können Sie keine Noten lesen? Das ist kein Problem, wir lernen die Lieder zusammen. Im Dezember singen wir auf dem Weihnachtsmarkt.",
              "Der erste Abend ist kostenlos, danach bezahlen Sie 12 Euro im Monat.",
              "Kommen Sie einfach vorbei! Ihre Gudrun Behrens"
            ]
          }
        ],
        example: { q: "Birte arbeitet nächste Woche nicht.", a: "R" },
        items: [
          { n: 1, q: "Frank soll den Blumen jeden Tag Wasser geben.", a: "F", tags: ["detail"], ev: "Zweimal pro Woche ist genug.", why: _("Her gün değil, haftada iki kez yeterli.") },
          { n: 2, q: "Frank bekommt den Schlüssel von Frau Zimmermann.", a: "R", tags: ["para", "who"], ev: "Frau Zimmermann hat den Schlüssel, sie gibt ihn dir gern.", why: _("Anahtar Bayan Zimmermann'da ve Frank'a o verecek.") },
          { n: 3, q: "Birte macht Urlaub am Meer.", a: "F", tags: ["neg"], ev: "Ich fahre dieses Jahr nicht ans Meer, sondern mit meiner Mutter in die Berge.", why: _("‘nicht … sondern’: denize değil, dağlara gidiyor.") },
          { n: 4, q: "Man muss am ersten Abend nichts bezahlen.", a: "R", tags: ["para"], ev: "Der erste Abend ist kostenlos", why: _("İlk akşam ücretsiz, sonrası ayda 12 €.") },
          {
            n: 5,
            q: "Im Chor muss man Noten lesen können.",
            a: "F",
            tags: ["para", "neg"],
            ev: "Können Sie keine Noten lesen? Das ist kein Problem, wir lernen die Lieder zusammen.",
            why: _("Nota bilmemek sorun değil, şarkıları birlikte öğreniyorlar.")
          }
        ],
        vocab: [["genug", "yeterli"], ["der Schlüssel", "anahtar"], ["die Berge", "dağlar"], ["hoffentlich", "umarım"], ["der Chor", "koro"], ["die Noten", "notalar (müzik)"], ["das Lied", "şarkı"]]
      },
      {
        n: 2,
        minutes: 8,
        type: "abc",
        layout: "items",
        intro: "Lesen Sie die Texte und die Aufgaben 6 bis 10. Wo finden Sie Informationen? Kreuzen Sie an: a oder b.",
        items: [
          {
            n: 6,
            q: "Sie brauchen nur für das Wochenende ein Auto.",
            o: {
              a: "www.auto-lindner.de\nNeue und gebrauchte Autos zu guten Preisen. Kommen Sie am Samstag zu uns und fahren Sie Ihr neues Auto!",
              b: "www.fahr-los.de\nBei uns können Sie Autos mieten: für einen Tag, ein Wochenende oder eine Woche. Ab 39 Euro pro Tag."
            },
            a: "b",
            tags: ["match", "trap"],
            ev: "Bei uns können Sie Autos mieten: für einen Tag, ein Wochenende oder eine Woche.",
            why: _("Sadece hafta sonu için araba kiralamak (mieten) gerekiyor. a araba satıyor.")
          },
          {
            n: 7,
            q: "Sie möchten Klavier spielen lernen. Sie haben kein Klavier.",
            o: {
              a: "www.musikschule-klang.de\nKlavier und Gitarre für Anfänger. Sie haben kein Instrument? Kein Problem, bei uns können Sie auch üben.",
              b: "www.musikhaus-beck.de\nKlaviere, Gitarren, Noten und Bücher. Bei uns finden Sie alles für die Musik. Klaviere ab 900 Euro."
            },
            a: "a",
            tags: ["match"],
            ev: "Klavier und Gitarre für Anfänger. Sie haben kein Instrument? Kein Problem, bei uns können Sie auch üben.",
            why: _("a ders veriyor ve enstrümansız gelinebiliyor. b sadece enstrüman satan bir mağaza.")
          },
          {
            n: 8,
            q: "Ihre Eltern feiern ein Fest. Sie möchten eine große Torte kaufen.",
            o: {
              a: "www.konditorei-engel.de\nTorten für jedes Fest, auch für 50 Personen. Bitte rufen Sie drei Tage vorher an. Wir machen Ihre Torte!",
              b: "www.backen-ist-einfach.de\nMöchten Sie eine Torte backen? Hier finden Sie 200 Rezepte mit Fotos und Videos, alle kostenlos."
            },
            a: "a",
            tags: ["match", "trap"],
            ev: "Torten für jedes Fest, auch für 50 Personen.",
            why: _("Pasta satın alınacak. b'de sadece kendin yapman için tarifler var.")
          },
          {
            n: 9,
            q: "Sie möchten am Sonntag mit Ihrer Tochter (5 Jahre) ins Theater gehen.",
            o: {
              a: "www.stadtbuehne-ulm.de\nTheater für Erwachsene: Freitag bis Sonntag um 20 Uhr. Theater für Kinder: Montag bis Mittwoch, nur für Schulen.",
              b: "www.puppenhaus-ulm.de\nTheater mit Puppen für Kinder ab 4 Jahren und ihre Eltern. Jeden Samstag und Sonntag um 15 Uhr."
            },
            a: "b",
            tags: ["match", "time"],
            ev: "Jeden Samstag und Sonntag um 15 Uhr.",
            why: _("a'da pazar günü sadece yetişkin oyunu var, çocuk oyunu hafta içi ve okullara özel.")
          },
          {
            n: 10,
            q: "Sie haben eine neue Wohnung. Ihre Möbel sind noch in der alten Wohnung.",
            o: {
              a: "www.moebel-traum.de\nSofas, Betten und Schränke für Ihre neue Wohnung. Sie kaufen im Internet, wir bringen alles kostenlos zu Ihnen.",
              b: "www.hansen-hilft.de\nZwei starke Männer und ein großes Auto: Wir holen Ihre Möbel ab und bringen sie in Ihre neue Wohnung."
            },
            a: "b",
            tags: ["match", "trap"],
            ev: "Wir holen Ihre Möbel ab und bringen sie in Ihre neue Wohnung.",
            why: _("Kendi mobilyalarının taşınması gerekiyor. a yeni mobilya satıp getiriyor.")
          }
        ],
        vocab: [["mieten", "kiralamak"], ["üben", "alıştırma yapmak"], ["das Klavier", "piyano"], ["die Torte", "yaş pasta"], ["backen", "fırında pişirmek"], ["das Rezept", "tarif"], ["die Puppe", "kukla, oyuncak bebek"]]
      },
      {
        n: 3,
        minutes: 9,
        type: "rf",
        layout: "items",
        intro: "Lesen Sie die Texte und die Aufgaben 11 bis 15. Kreuzen Sie an: Richtig oder Falsch.",
        example: { pre: "Im Bus:\nBitte vorne einsteigen und dem Fahrer die Fahrkarte zeigen!", q: "Der Fahrer möchte die Fahrkarte sehen.", a: "R" },
        items: [
          {
            n: 11,
            pre: "An der Tür der Post:\nWir sind nicht mehr hier!\nSie finden uns jetzt in der Schillerstraße 20, neben dem Rathaus.",
            q: "Die Post hat jetzt eine neue Adresse.",
            a: "R",
            tags: ["sign", "para"],
            ev: "Sie finden uns jetzt in der Schillerstraße 20, neben dem Rathaus.",
            why: _("Postane taşınmış, artık Schillerstraße 20'de.")
          },
          {
            n: 12,
            pre: "In einer Sprachschule:\nDeutschkurs A1, Herr Baumann: heute in Raum 108, nicht in Raum 204! Wir beginnen wie immer um 9 Uhr.",
            q: "Der Kurs beginnt heute später.",
            a: "F",
            tags: ["sign", "detail"],
            ev: "Wir beginnen wie immer um 9 Uhr.",
            why: _("Değişen sadece oda. Saat her zamanki gibi 9.")
          },
          {
            n: 13,
            pre: "In einer Kantine:\nHeute haben wir leider keinen Fisch. Es gibt Nudeln mit Tomaten oder Hähnchen mit Reis.",
            q: "Heute gibt es zwei Gerichte ohne Fisch.",
            a: "R",
            tags: ["sign", "para", "neg"],
            ev: "Heute haben wir leider keinen Fisch. Es gibt Nudeln mit Tomaten oder Hähnchen mit Reis.",
            why: _("Balık yok, onun yerine iki yemek var: domatesli makarna ya da pilavlı tavuk.")
          },
          {
            n: 14,
            pre: "Auf einem Spielplatz:\nFür Kinder bis 12 Jahre\nGeöffnet von 8 bis 20 Uhr\nFahrräder und Hunde verboten!",
            q: "Kinder dürfen hier mit dem Fahrrad fahren.",
            a: "F",
            tags: ["sign", "neg"],
            ev: "Fahrräder und Hunde verboten!",
            why: _("Alan çocuklar için ama bisiklet yasak (verboten).")
          },
          {
            n: 15,
            pre: "Im Keller:\nWaschmaschine\nMontag bis Samstag: 7 bis 21 Uhr\nAm Sonntag bitte nicht waschen!",
            q: "Am Samstag um 20 Uhr darf man noch waschen.",
            a: "R",
            tags: ["sign", "time"],
            ev: "Montag bis Samstag: 7 bis 21 Uhr",
            why: _("Cumartesi 21'e kadar serbest. Yasak olan gün pazar.")
          }
        ],
        vocab: [
          ["einsteigen", "binmek (taşıta)"],
          ["das Rathaus", "belediye binası"],
          ["wie immer", "her zamanki gibi"],
          ["das Gericht", "yemek (tabak)"],
          ["das Hähnchen", "tavuk, piliç"],
          ["der Keller", "bodrum"],
          ["waschen", "yıkamak"]
        ]
      }
    ]
  },
  schreiben: {
    minutes: 20,
    tasks: [
      {
        n: 1,
        kind: "form",
        minutes: 10,
        situation: "Ihre Nachbarin Oksana Melnyk möchte ihren Sohn im Kindergarten anmelden. Sie füllen das Formular für sie aus. Im Formular fehlen fünf Informationen. Schreiben Sie die fünf Informationen in das Formular.",
        source: {
          title: "Oksana und Danylo",
          body: [
            "Oksana Melnyk kommt aus der Ukraine und wohnt mit ihrem Mann und ihrem Sohn in Bonn. Ihr Sohn heißt Danylo, sein Geburtstag ist der 5. Mai 2023. Zu Hause spricht die Familie Ukrainisch. Oksana arbeitet jeden Tag bis 15 Uhr und kann Danylo erst danach abholen. Danylo isst alles gern, nur Nüsse darf er nicht essen."
          ]
        },
        formTitle: "Kindergarten Regenbogen, Bonn · Anmeldung",
        fixed: [["Familienname", "Melnyk"], ["Vorname der Mutter", "Oksana"]],
        fields: [
          { label: "Vorname des Kindes", accept: ["Danylo"] },
          { label: "Geburtsdatum des Kindes", accept: ["5. Mai 2023", "5.5.2023", "05.05.2023", "5.5.23", "05.05.23", "5 Mai 2023", "5. 5. 2023", "am 5. Mai 2023", "der 5. Mai 2023"] },
          { label: "Sprache zu Hause", accept: ["Ukrainisch"] },
          { label: "Ihr Kind bleibt (bis 13 Uhr / bis 16 Uhr)", accept: ["bis 16 Uhr", "16 Uhr", "16", "16.00 Uhr", "16:00", "bis 16.00 Uhr", "bis 16"], why: _("Anne 15'e kadar çalışıyor, o yüzden 13 olmaz.") },
          { label: "Ihr Kind darf nicht essen", accept: ["Nüsse", "keine Nüsse", "Nuesse", "Nuss"] }
        ]
      },
      {
        n: 2,
        kind: "text",
        minutes: 10,
        words: 30,
        situation: "Sie fahren im Sommer nach Wien. Ihre Freundin Sofia wohnt dort.",
        prompt: "Schreiben Sie Sofia eine kurze E-Mail.",
        points_list: ["Wann kommen Sie?", "Was möchten Sie in Wien machen?", "Fragen Sie nach einem Hotel."],
        hint: "Schreiben Sie zu jedem Punkt ein bis zwei Sätze (circa 30 Wörter). Vergessen Sie nicht die Anrede und den Gruß.",
        rubric: [
          { k: "p1", name: "Inhaltspunkt 1: Wann?", tr: _("Ne zaman geleceğini yazdın mı?"), steps: [3, 1.5, 0] },
          { k: "p2", name: "Inhaltspunkt 2: Was machen?", tr: _("Viyana'da ne yapmak istediğini yazdın mı?"), steps: [3, 1.5, 0] },
          { k: "p3", name: "Inhaltspunkt 3: Hotel", tr: _("Otel hakkında soru sordun mu?"), steps: [3, 1.5, 0] },
          { k: "komm", name: "Kommunikative Gestaltung", tr: _("Hitap ve kapanış uygun mu?"), steps: [1, 0.5, 0] }
        ],
        checks: [
          { re: "^\\s*(liebe|hallo|hi)\\s+sofia", t: _("Hitap (Liebe Sofia / Hallo Sofia)") },
          { re: "(grüße|grüß|gruß|gruss|bis bald|tschüss|dein|deine)", t: _("Kapanış (Viele Grüße / Bis bald)") },
          { re: "\\?", t: _("Bir soru (Kennst du ein gutes Hotel?)") },
          { re: "(juni|juli|august|sommer|woche|tage|[0-9])", t: _("Tarih ya da süre (am 10. Juli, eine Woche)") }
        ]
      }
    ]
  },
  sprechen: {
    prepMinutes: 0,
    talkMinutes: 15,
    note: _("Gerçek sınav en fazla dört kişilik grupla yapılır ve hazırlık süresi yoktur. Telaffuz burada puanlanamaz. Bölüm puanları resmi tablonun tahminidir."),
    teile: [
      {
        n: 1,
        title: "Sich vorstellen",
        minutes: 3,
        mode: "solo",
        task: "Stellen Sie sich vor. Buchstabieren Sie danach Ihren Vornamen und sagen Sie Ihre Hausnummer.",
        list: ["Name?", "Alter?", "Land?", "Wohnort?", "Sprachen?", "Beruf?", "Hobby?"],
        hint: "Ich heiße … Ich bin … Jahre alt. Ich komme aus … Ich wohne in … Ich spreche … Ich bin … von Beruf. Mein Hobby ist … Mein Vorname: O-L-G-A. Meine Hausnummer ist …",
        rubric: [{ k: "vorstellen", name: "Sich vorstellen", steps: [3, 1.5, 0] }]
      },
      {
        n: 2,
        title: "Um Informationen bitten und Informationen geben",
        minutes: 5,
        mode: "cards",
        cardsTitle: "Ihre Karten (Thema – Wort):",
        cards: ["Reisen – Zug", "Tagesablauf – aufstehen"],
        youDo: "Stellen Sie mit jeder Karte eine Frage. Ihr Partner antwortet. Dann fragt Ihr Partner und Sie antworten.",
        hintA: "Fährst du gern mit dem Zug? Wann stehst du am Morgen auf?",
        partnerCard: "Reisen – Sommer",
        partnerDo: "Ask the candidate one short everyday question that uses the word on your card.",
        partnerSample: "Wohin fährst du im Sommer?",
        rubric: [{ k: "frage", name: "Fragen stellen", steps: [3, 1.5, 0] }, { k: "antwort", name: "Antworten", steps: [3, 1.5, 0] }]
      },
      {
        n: 3,
        title: "Bitten formulieren und darauf reagieren",
        minutes: 5,
        mode: "cards",
        cardsTitle: "Ihre Karten (in der Prüfung sind es Bilder):",
        cards: ["Zeitung", "Musik (laut)"],
        youDo: "Bitten Sie Ihren Partner zu jeder Karte um etwas. Reagieren Sie dann auf die Bitte Ihres Partners.",
        hintA: "Kann ich bitte deine Zeitung haben? Kannst du die Musik bitte leiser machen?",
        partnerCard: "eine schwere Tasche",
        partnerDo: "Make one polite everyday request to the candidate related to your card.",
        partnerSample: "Meine Tasche ist so schwer. Kannst du mir bitte helfen?",
        rubric: [{ k: "bitte", name: "Bitte formulieren", steps: [3, 1.5, 0] }, { k: "reaktion", name: "Reagieren", steps: [3, 1.5, 0] }]
      }
    ]
  }
});
