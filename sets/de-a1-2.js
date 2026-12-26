/* Prova · Almanca A1 · Deneme 2 — Start Deutsch 1 formatında kendi alıştırma içeriği (resmi materyal değildir). */
window.PROVA_SETS = window.PROVA_SETS || [];
window.PROVA_SETS.push({
  id: "de-a1-2",
  lang: "de",
  level: "A1",
  title: _("Deneme 2"),
  exam: "Goethe-Zertifikat A1: Start Deutsch 1",
  note: _("Bölüm, soru sayısı ve süreler resmi sınavla aynı. Gerçek sınavda bazı sorularda resim var; burada resimlerin yerine kısa metinler kullanıldı."),
  ui: { part: "Teil", rf: [["R", "Richtig"], ["F", "Falsch"]], jn: [["J", "Ja"], ["N", "Nein"]] },
  order: ["hoeren", "lesen", "schreiben", "sprechen"],
  scoring: { type: "total", pass: 60, rule: _("Dört bölüm 25'er puan, toplam 100. Geçmek için toplam en az 60 puan gerekir.") },
  ttsRate: 0.9,
  voiceTest: "Guten Tag! Mein Name ist Birgit. Ich wohne in Leipzig.",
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
      p: { name: "Post", g: "f" },
      chef: { name: "Chefin", g: "f2" },
      now: { name: "Herr Nowak", g: "m" },
      ans: { name: "Ansage", g: "f" },
      ans2: { name: "Ansage", g: "m" },
      wink: { name: "Herr Winkler", g: "m" },
      jan: { name: "Jan", g: "m2" },
      reise: { name: "Reisebüro", g: "f" },
      katrin: { name: "Katrin Vogel", g: "f2" },
      haus: { name: "Hausmeister", g: "m" }
    },
    parts: [
      {
        n: 1,
        plays: 2,
        type: "abc",
        layout: "clips",
        intro: "Sie hören sechs kurze Gespräche. Sie hören jeden Text zweimal. Kreuzen Sie an: a, b oder c.",
        example: { q: "Wohin geht das Paket?", opts: [["a", "Schweiz"], ["b", "Österreich"], ["c", "Italien"]], a: "b" },
        clips: [
          {
            title: "Beispiel",
            lines: [
              { s: "m", t: "Guten Tag, ich möchte dieses Paket schicken." },
              { s: "p", t: "Geht das Paket in die Schweiz?" },
              { s: "m", t: "Nein, nach Österreich, nach Graz. Was kostet das?" },
              { s: "p", t: "Zwei Kilo, das macht dreizehn Euro." }
            ],
            items: []
          },
          {
            title: "Gespräch 1",
            lines: [
              { s: "m", t: "Oma hat am Sonntag Geburtstag. Was schenken wir ihr? Blumen?" },
              { s: "f", t: "Blumen bekommt sie doch immer. Vielleicht ein Buch?" },
              { s: "m", t: "Ach, sie liest nicht mehr so viel. Aber ihre Teekanne ist kaputt." },
              { s: "f", t: "Stimmt! Dann kaufen wir ihr eine neue." }
            ],
            items: [
              {
                n: 1,
                q: "Was bekommt die Oma?",
                o: { a: "Blumen.", b: "Ein Buch.", c: "Eine Teekanne." },
                a: "c",
                tags: ["trap"],
                ev: "Aber ihre Teekanne ist kaputt. / Dann kaufen wir ihr eine neue.",
                why: _("Çiçeği hep alıyor, artık pek okumuyor. Çaydanlığı bozuk olduğu için yenisini alıyorlar; ‘eine neue’ çaydanlığı gösteriyor.")
              }
            ]
          },
          {
            title: "Gespräch 2",
            lines: [
              { s: "f", t: "Entschuldigung, was kostet die Lampe hier?" },
              { s: "m", t: "Fünfundzwanzig Euro." },
              { s: "f", t: "Das ist mir zu teuer. Ich habe nur noch fünfzehn Euro." },
              { s: "m", t: "Hm. Sagen wir zwanzig?" },
              { s: "f", t: "Nein, mehr Geld habe ich wirklich nicht." },
              { s: "m", t: "Na gut, dann geben Sie mir die fünfzehn." }
            ],
            items: [
              {
                n: 2,
                q: "Wie viel bezahlt die Frau für die Lampe?",
                o: { a: "15 Euro.", b: "20 Euro.", c: "25 Euro." },
                a: "a",
                tags: ["detail", "trap"],
                ev: "Na gut, dann geben Sie mir die fünfzehn.",
                why: _("Önce 25, sonra 20 deniyor. Kadının sadece 15 eurosu var ve satıcı sonunda kabul ediyor.")
              }
            ]
          },
          {
            title: "Gespräch 3",
            lines: [
              { s: "f", t: "Gehen wir heute mit den Kindern in den Zoo?" },
              { s: "m", t: "Bei dem Regen? Lieber nicht." },
              { s: "f", t: "Dann bleiben wir zu Hause und spielen etwas." },
              { s: "m", t: "Das machen wir schon die ganze Woche. Das Schwimmbad ist auch bei Regen offen." },
              { s: "f", t: "Gute Idee! Ich hole die Handtücher." }
            ],
            items: [
              {
                n: 3,
                q: "Was macht die Familie heute?",
                o: { a: "Sie geht in den Zoo.", b: "Sie geht schwimmen.", c: "Sie bleibt zu Hause." },
                a: "b",
                tags: ["para", "trap"],
                ev: "Das Schwimmbad ist auch bei Regen offen. / Gute Idee! Ich hole die Handtücher.",
                why: _("Yağmur yüzünden hayvanat bahçesi olmuyor, evde kalmak da istemiyorlar. Yüzme havuzunda karar kılıyorlar.")
              }
            ]
          },
          {
            title: "Gespräch 4",
            lines: [
              { s: "m", t: "Hast du mein Handy gesehen? Auf dem Schreibtisch ist es nicht." },
              { s: "f", t: "Ist es vielleicht in deiner Jacke?" },
              { s: "m", t: "Nein, da ist es auch nicht." },
              { s: "f", t: "Warte, ich rufe dich an. Hörst du? Das kommt aus der Küche!" },
              { s: "m", t: "Ah ja, hier ist es, neben der Kaffeemaschine." }
            ],
            items: [
              {
                n: 4,
                q: "Wo ist das Handy?",
                o: { a: "In der Jacke.", b: "Auf dem Schreibtisch.", c: "In der Küche." },
                a: "c",
                tags: ["place"],
                ev: "Das kommt aus der Küche!",
                why: _("Telefon ne masada ne cekette. Kadın arayınca ses mutfaktan geliyor.")
              }
            ]
          },
          {
            title: "Gespräch 5",
            lines: [
              { s: "f", t: "Das ist ein schönes Foto! Ist das deine Schwester?" },
              { s: "m", t: "Wer? Die Frau mit dem Hund? Das ist meine Tante." },
              { s: "f", t: "Nein, ich meine die Frau mit den kurzen Haaren." },
              { s: "m", t: "Ach so, das ist Birgit, meine Kollegin. Meine Schwester hat das Foto gemacht, sie ist nicht auf dem Bild." }
            ],
            items: [
              {
                n: 5,
                q: "Wer ist die Frau mit den kurzen Haaren?",
                o: { a: "Eine Kollegin.", b: "Die Schwester.", c: "Die Tante." },
                a: "a",
                tags: ["trap"],
                ev: "Ach so, das ist Birgit, meine Kollegin.",
                why: _("Köpekli kadın teyze/hala, fotoğrafı çeken kişi kız kardeşi. Kısa saçlı kadın iş arkadaşı Birgit.")
              }
            ]
          },
          {
            title: "Gespräch 6",
            lines: [
              { s: "chef", t: "Herr Nowak, können Sie morgen früher kommen?" },
              { s: "now", t: "Früher als acht?" },
              { s: "chef", t: "Ja, um sieben. Frau Seidel ist krank." },
              { s: "now", t: "Das geht nicht, der erste Bus fährt erst um sieben. Um halb acht kann ich da sein." },
              { s: "chef", t: "Gut, dann bis halb acht. Vielen Dank!" }
            ],
            items: [
              {
                n: 6,
                q: "Wann beginnt Herr Nowak morgen mit der Arbeit?",
                o: { a: "Um 7.00 Uhr.", b: "Um 7.30 Uhr.", c: "Um 8.00 Uhr." },
                a: "b",
                tags: ["time", "trap"],
                ev: "Gut, dann bis halb acht.",
                why: _("Normalde 8'de başlıyor, şef 7 istiyor ama otobüs yok. 7.30'da anlaşıyorlar (halb acht).")
              }
            ]
          }
        ],
        vocab: [["schenken", "hediye etmek"], ["die Teekanne", "çaydanlık"], ["kaputt", "bozuk, kırık"], ["zu teuer", "fazla pahalı"], ["das Handtuch", "havlu"], ["die Tante", "teyze, hala"], ["früher", "daha erken"]]
      },
      {
        n: 2,
        plays: 1,
        type: "rf",
        layout: "clips",
        intro: "Sie hören vier Ansagen. Sie hören jeden Text einmal. Kreuzen Sie an: Richtig oder Falsch.",
        example: { q: "Um drei Uhr bekommen die Elefanten ihr Essen.", a: "R" },
        clips: [
          { title: "Beispiel", lines: [{ s: "ans", t: "Liebe Besucherinnen und Besucher, um fünfzehn Uhr bekommen unsere Elefanten ihr Essen. Kommen Sie zum Elefantenhaus neben dem Spielplatz!" }], items: [] },
          {
            title: "Ansage 7",
            lines: [{ s: "ans2", t: "Guten Tag, meine Damen und Herren, willkommen auf unserem Schiff. Die Fahrt dauert heute zwei Stunden. Kaffee und Kuchen bekommen Sie oben im Café. Warme Küche haben wir heute leider nicht." }],
            items: [{ n: 7, q: "Auf dem Schiff kann man heute warm essen.", a: "F", tags: ["neg", "para"], ev: "Warme Küche haben wir heute leider nicht.", why: _("Kahve ve pasta var ama bugün sıcak yemek yok.") }]
          },
          {
            title: "Ansage 8",
            lines: [{ s: "ans", t: "Achtung, eine Information: Ein weißes Auto mit der Nummer K, A B, fünf eins zwei steht vor dem Ausgang. Dort ist das Parken verboten. Bitte fahren Sie Ihr Auto sofort weg." }],
            items: [{ n: 8, q: "Das weiße Auto darf dort nicht stehen.", a: "R", tags: ["para"], ev: "Dort ist das Parken verboten.", why: _("‘das Parken verboten’ = orada park etmek yasak, yani araba orada duramaz.") }]
          },
          {
            title: "Ansage 9",
            lines: [{ s: "ans2", t: "Liebe Fahrgäste, wegen Schnee fährt unser Zug heute sehr langsam. Wir sind nicht um sechzehn Uhr dreißig in Dresden, sondern um siebzehn Uhr zehn. In Wagen sechs bekommen Sie kostenlos Tee." }],
            items: [
              {
                n: 9,
                q: "Der Zug kommt heute später in Dresden an.",
                a: "R",
                tags: ["para", "time"],
                ev: "nicht um sechzehn Uhr dreißig in Dresden, sondern um siebzehn Uhr zehn",
                why: _("16.30 yerine 17.10: tren 40 dakika geç varıyor.")
              }
            ]
          },
          {
            title: "Ansage 10",
            lines: [
              {
                s: "ans",
                t: "Liebe Kundinnen und Kunden, heute Abend ist die Autorin Carla Brandt bei uns und liest aus ihrem neuen Buch. Wir beginnen um zwanzig Uhr im zweiten Stock. Sie brauchen keine Karte, kommen Sie einfach!"
              }
            ],
            items: [{ n: 10, q: "Man muss für den Abend eine Karte kaufen.", a: "F", tags: ["neg"], ev: "Sie brauchen keine Karte, kommen Sie einfach!", why: _("Bilet gerekmiyor, doğrudan gelebilirsin.") }]
          }
        ],
        vocab: [["das Schiff", "gemi"], ["dauern", "sürmek"], ["verboten", "yasak"], ["der Fahrgast", "yolcu"], ["langsam", "yavaş"], ["die Autorin", "yazar (kadın)"], ["einfach", "basitçe, doğrudan"]]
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
                s: "wink",
                t: "Guten Tag, Frau Albers, hier ist Ihr Nachbar, Herr Winkler. Sie haben ein Paket bekommen. Sie müssen nicht zur Post gehen, es steht bei mir in der Küche. Ich bin bis sechs Uhr im Garten. Klingeln Sie bitte danach bei mir."
              }
            ],
            items: [
              {
                n: 11,
                q: "Wo ist das Paket?",
                o: { a: "Im Garten.", b: "Bei der Post.", c: "In der Wohnung von Herrn Winkler." },
                a: "c",
                tags: ["place", "para"],
                ev: "Sie müssen nicht zur Post gehen, es steht bei mir in der Küche.",
                why: _("Paket Bay Winkler'in mutfağında, yani dairesinde. Bahçede olan paket değil, kendisi.")
              }
            ]
          },
          {
            title: "Text 12",
            lines: [
              {
                s: "jan",
                t: "Hallo Rita, hier ist Jan. Ich mache heute Abend Pfannkuchen für uns alle. Milch und Eier habe ich schon gekauft, aber ich habe das Mehl vergessen! Bringst du bitte ein Kilo mit? Zucker ist noch da. Bis später!"
              }
            ],
            items: [
              {
                n: 12,
                q: "Was soll Rita mitbringen?",
                o: { a: "Eier.", b: "Mehl.", c: "Zucker." },
                a: "b",
                tags: ["trap"],
                ev: "ich habe das Mehl vergessen! Bringst du bitte ein Kilo mit?",
                why: _("Süt ve yumurta alınmış, şeker evde var. Unuttuğu şey un.")
              }
            ]
          },
          {
            title: "Text 13",
            lines: [
              {
                s: "reise",
                t: "Guten Tag, Frau Sommer, hier ist das Reisebüro Fernweh. Ihr Hotel in Griechenland ist leider voll. Aber wir haben ein anderes Hotel für Sie, auch am Meer. Möchten Sie dort ein Zimmer? Bitte rufen Sie uns bis Freitag an, Sie müssen nicht ins Büro kommen."
              }
            ],
            items: [
              {
                n: 13,
                q: "Was soll Frau Sommer tun?",
                o: { a: "Das Reisebüro anrufen.", b: "Ins Reisebüro gehen.", c: "Mit dem Hotel sprechen." },
                a: "a",
                tags: ["neg", "trap"],
                ev: "Bitte rufen Sie uns bis Freitag an, Sie müssen nicht ins Büro kommen.",
                why: _("Cumaya kadar acenteyi araması isteniyor. Büroya gitmesine gerek yok.")
              }
            ]
          },
          {
            title: "Text 14",
            lines: [
              {
                s: "katrin",
                t: "Hallo Mia, hier ist Katrin Vogel. Kannst du am Samstag bei unseren Kindern bleiben? Wir gehen ins Theater. Es beginnt um sieben Uhr, und wir fahren um sechs los. Komm bitte schon um halb sechs, dann essen wir noch zusammen. Danke dir!"
              }
            ],
            items: [
              {
                n: 14,
                q: "Wann soll Mia kommen?",
                o: { a: "Um 17.30 Uhr.", b: "Um 18.00 Uhr.", c: "Um 19.00 Uhr." },
                a: "a",
                tags: ["time", "trap"],
                ev: "Komm bitte schon um halb sechs",
                why: _("Tiyatro 19'da, 18'de yola çıkıyorlar. Mia'nın gelmesi gereken saat 17.30 (halb sechs).")
              }
            ]
          },
          {
            title: "Text 15",
            lines: [
              {
                s: "haus",
                t: "Guten Tag, hier spricht Ihr Hausmeister. Wir reparieren morgen die Heizung. Von neun bis zwölf Uhr haben Sie deshalb kein warmes Wasser. Kaltes Wasser und Strom haben Sie den ganzen Tag. Am Nachmittag ist alles wieder normal."
              }
            ],
            items: [
              {
                n: 15,
                q: "Was gibt es morgen Vormittag nicht?",
                o: { a: "Kaltes Wasser.", b: "Warmes Wasser.", c: "Strom." },
                a: "b",
                tags: ["neg", "detail"],
                ev: "Von neun bis zwölf Uhr haben Sie deshalb kein warmes Wasser.",
                why: _("9–12 arasında sıcak su yok. Soğuk su ve elektrik bütün gün var.")
              }
            ]
          }
        ],
        vocab: [["der Nachbar", "komşu"], ["klingeln", "zili çalmak"], ["das Mehl", "un"], ["vergessen", "unutmak"], ["der Strom", "elektrik"], ["die Heizung", "kalorifer, ısıtma"]]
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
              "Liebe Carolin,",
              "jetzt wohne ich schon drei Wochen in Leipzig! Meine Wohnung ist klein, aber sie hat einen Balkon. Die neue Arbeit im Krankenhaus beginnt erst am 1. Oktober. Bis dahin habe ich viel Zeit für die Stadt.",
              "Am Samstag kommt mein Bruder. Er baut mit mir die Möbel auf. Besuchst du mich im Herbst? Du brauchst kein Hotel, mein Sofa ist groß und bequem!",
              "Liebe Grüße",
              "Tim"
            ]
          },
          {
            title: "Straßenfest in der Lindenstraße",
            body: [
              "Liebe Nachbarn, am Samstag, 10. Juli, von 14 bis 22 Uhr feiern wir zusammen! Es gibt Musik, Spiele für Kinder und Essen aus vielen Ländern.",
              "Bitte bringen Sie einen Salat oder einen Kuchen mit. Die Getränke kaufen wir. Tische und Stühle sind auch schon da.",
              "Regnet es am 10. Juli? Dann feiern wir eine Woche später.",
              "Fragen? Familie Öztürk, Hausnummer 8"
            ]
          }
        ],
        example: { q: "Tim wohnt jetzt in Leipzig.", a: "R" },
        items: [
          { n: 1, q: "Tim arbeitet schon im Krankenhaus.", a: "F", tags: ["time"], ev: "Die neue Arbeit im Krankenhaus beginnt erst am 1. Oktober.", why: _("İş ancak 1 Ekim'de başlıyor (erst = ancak).") },
          {
            n: 2,
            q: "Tims Bruder hilft ihm am Samstag.",
            a: "R",
            tags: ["para"],
            ev: "Am Samstag kommt mein Bruder. Er baut mit mir die Möbel auf.",
            why: _("Kardeşi cumartesi gelip mobilyaları birlikte kuruyor = yardım ediyor.")
          },
          { n: 3, q: "Carolin soll in Leipzig im Hotel schlafen.", a: "F", tags: ["para"], ev: "Du brauchst kein Hotel, mein Sofa ist groß und bequem!", why: _("Otele gerek yok, kanepe büyük: Carolin onda kalabilir.") },
          {
            n: 4,
            q: "Die Nachbarn sollen Getränke mitbringen.",
            a: "F",
            tags: ["trap"],
            ev: "Bitte bringen Sie einen Salat oder einen Kuchen mit. Die Getränke kaufen wir.",
            why: _("Komşular salata ya da pasta getiriyor. İçecekleri düzenleyenler alıyor.")
          },
          { n: 5, q: "Bei Regen ist das Fest an einem anderen Tag.", a: "R", tags: ["para", "time"], ev: "Regnet es am 10. Juli? Dann feiern wir eine Woche später.", why: _("Yağmur yağarsa kutlama bir hafta sonra yapılıyor.") }
        ],
        vocab: [["der Balkon", "balkon"], ["aufbauen", "kurmak (mobilya)"], ["die Möbel", "mobilya"], ["der Herbst", "sonbahar"], ["bequem", "rahat"], ["feiern", "kutlamak"], ["die Getränke", "içecekler"]]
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
            q: "Sie möchten Ihr altes Fahrrad verkaufen.",
            o: {
              a: "www.rad-boerse-online.de\nFahrräder für alle: Hier können Sie gebrauchte Räder kaufen und verkaufen. Foto machen, Preis schreiben, fertig! Ihre Anzeige kostet nichts.",
              b: "www.fahrrad-stark.de\nÜber 300 neue Fahrräder für Damen, Herren und Kinder. Ist Ihr altes Rad kaputt? Wir reparieren es in 24 Stunden."
            },
            a: "a",
            tags: ["match", "trap"],
            ev: "Hier können Sie gebrauchte Räder kaufen und verkaufen.",
            why: _("a'da kullanılmış bisiklet satabilirsin. b yeni bisiklet satıyor ve eskisini sadece tamir ediyor.")
          },
          {
            n: 7,
            q: "Sie möchten Ihrer Freundin in Polen Blumen schicken.",
            o: {
              a: "www.blumen-rosa.de\nFrische Blumen für jeden Tag! Wir bringen Ihre Blumen in alle Städte in Deutschland, auch am Sonntag.",
              b: "www.blumen-ohne-grenzen.de\nBlumen online bestellen: Wir schicken Ihre Blumen in 20 Länder in Europa. In zwei Tagen sind sie da."
            },
            a: "b",
            tags: ["match", "place"],
            ev: "Wir schicken Ihre Blumen in 20 Länder in Europa.",
            why: _("Polonya için yurt dışına gönderen site gerekiyor. a sadece Almanya içine götürüyor.")
          },
          {
            n: 8,
            q: "Sie fahren nach Stuttgart. Sie möchten wissen: Regnet es morgen dort?",
            o: {
              a: "www.wetter-und-mehr.de\nSonne oder Regen? Das Wetter für alle Städte in Deutschland, heute und in den nächsten sieben Tagen.",
              b: "www.stuttgart-live.de\nNachrichten, Sport und Konzerte in Stuttgart. Mit Kamera: So ist das Wetter jetzt am Schlossplatz!"
            },
            a: "a",
            tags: ["match", "time"],
            ev: "Das Wetter für alle Städte in Deutschland, heute und in den nächsten sieben Tagen.",
            why: _("Yarının havası lazım. b sadece şu anki havayı kamerayla gösteriyor (jetzt).")
          },
          {
            n: 9,
            q: "Es ist Sonntag und Ihre Katze ist sehr krank.",
            o: {
              a: "www.tierarzt-lorenz.de\nTierarztpraxis Dr. Lorenz: Wir helfen Hunden, Katzen und Vögeln. Mo–Fr 8–18 Uhr, Sa 9–12 Uhr.",
              b: "www.tierklinik-stadtwald.de\nIhr Tier ist krank? Wir sind Tag und Nacht für Sie da, auch am Wochenende. Bitte rufen Sie vorher an."
            },
            a: "b",
            tags: ["match", "time"],
            ev: "Wir sind Tag und Nacht für Sie da, auch am Wochenende.",
            why: _("Pazar günü açık olan sadece b. a cumartesi 12'de kapanıyor.")
          },
          {
            n: 10,
            q: "Sie essen kein Fleisch und möchten in einem Kurs kochen lernen.",
            o: {
              a: "www.gruene-kueche.de\nKochen nur mit Gemüse, Obst und Reis. Unsere Kurse sind auch für Anfänger. Ein Abend kostet 25 Euro.",
              b: "www.kochstudio-pfeffer.de\nKochkurse jeden Dienstag: Wir machen Fisch und Fleisch wie im Restaurant. Kleine Gruppen, 45 Euro."
            },
            a: "a",
            tags: ["match"],
            ev: "Kochen nur mit Gemüse, Obst und Reis. Unsere Kurse sind auch für Anfänger.",
            why: _("a sadece sebze, meyve ve pirinçle pişiriyor. b'deki kurs et ve balık üzerine.")
          }
        ],
        vocab: [["gebraucht", "kullanılmış, ikinci el"], ["die Anzeige", "ilan"], ["bestellen", "sipariş etmek"], ["schicken", "göndermek"], ["das Tier", "hayvan"], ["vorher", "önceden"], ["das Gemüse", "sebze"]]
      },
      {
        n: 3,
        minutes: 9,
        type: "rf",
        layout: "items",
        intro: "Lesen Sie die Texte und die Aufgaben 11 bis 15. Kreuzen Sie an: Richtig oder Falsch.",
        example: { pre: "An einer Bäckerei:\nAm Sonntag von 8 bis 11 Uhr geöffnet", q: "Am Sonntag um 12 Uhr ist die Bäckerei offen.", a: "F" },
        items: [
          {
            n: 11,
            pre: "Beim Friseur:\nFriseur Haargenau\nDi–Fr 9–18 Uhr · Sa 8–13 Uhr\nOhne Termin: nur am Donnerstag",
            q: "Am Freitag braucht man hier einen Termin.",
            a: "R",
            tags: ["sign", "para"],
            ev: "Ohne Termin: nur am Donnerstag",
            why: _("Randevusuz sadece perşembe. Cuma günü randevu gerekiyor.")
          },
          {
            n: 12,
            pre: "In einem Wohnhaus:\nDer Aufzug ist kaputt!\nDer Techniker kommt morgen um 10 Uhr. Bitte nehmen Sie heute die Treppe.",
            q: "Man kann heute mit dem Aufzug fahren.",
            a: "F",
            tags: ["sign", "time"],
            ev: "Der Techniker kommt morgen um 10 Uhr. Bitte nehmen Sie heute die Treppe.",
            why: _("Asansör bozuk, teknisyen yarın geliyor. Bugün merdiven kullanılacak.")
          },
          {
            n: 13,
            pre: "Im Park:\nGrillen: nur auf dem Platz am See\nBitte nehmen Sie Ihren Müll wieder mit!",
            q: "Man darf im ganzen Park grillen.",
            a: "F",
            tags: ["sign", "neg"],
            ev: "Grillen: nur auf dem Platz am See",
            why: _("Mangal sadece göl kenarındaki alanda serbest.")
          },
          {
            n: 14,
            pre: "Im Kindergarten:\nLiebe Eltern, am Freitag gehen wir in den Wald. Ihr Kind braucht warme Kleidung und etwas zu trinken. Das Essen bringen wir mit.",
            q: "Die Kinder bekommen im Wald etwas zu essen.",
            a: "R",
            tags: ["sign", "para"],
            ev: "Das Essen bringen wir mit.",
            why: _("Yemeği anaokulu getiriyor. Aileler sadece sıcak kıyafet ve içecek veriyor.")
          },
          {
            n: 15,
            pre: "Vor einem Supermarkt:\nParkplatz nur für Kunden, maximal 90 Minuten\nNach 20 Uhr und am Sonntag: Parken für alle",
            q: "Am Sonntag dürfen hier nur Kunden parken.",
            a: "F",
            tags: ["sign", "time"],
            ev: "Nach 20 Uhr und am Sonntag: Parken für alle",
            why: _("Pazar günü ve 20'den sonra herkes park edebilir.")
          }
        ],
        vocab: [["der Termin", "randevu"], ["der Aufzug", "asansör"], ["die Treppe", "merdiven"], ["der Müll", "çöp"], ["der See", "göl"], ["der Wald", "orman"], ["der Kunde", "müşteri"]]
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
        situation: "Ihre Kollegin Priya Sharma möchte im August nach Salzburg fahren. Sie füllen das Hotelformular für sie aus. Im Formular fehlen fünf Informationen. Schreiben Sie die fünf Informationen in das Formular.",
        source: {
          title: "Priya",
          body: [
            "Priya Sharma lebt in Nürnberg und arbeitet dort bei einer Bank. Im August möchte sie mit ihrem Mann und ihrer Tochter Anjali nach Salzburg fahren. Anjali ist sieben Jahre alt. Die Familie kommt am 8. August an und bleibt drei Nächte. Morgens möchten sie im Hotel frühstücken. Priya bezahlt mit Karte."
          ]
        },
        formTitle: "Hotel Mirabellblick, Salzburg · Reservierung",
        fixed: [["Familienname", "Sharma"], ["Vorname", "Priya"], ["Ankunft", "8. August"]],
        fields: [
          { label: "Wohnort", accept: ["Nürnberg", "Nuernberg"] },
          { label: "Wie viele Personen?", accept: ["3", "drei", "3 Personen", "drei Personen"], why: _("Priya, eşi ve kızı: üç kişi.") },
          { label: "Abreise (Datum)", accept: ["11. August", "11 August", "11.8.", "11.08.", "11.8", "11.08", "am 11. August", "der 11. August", "elfter August"], why: _("8 Ağustos + üç gece = 11 Ağustos.") },
          { label: "Frühstück (ja / nein)", accept: ["ja", "ja, bitte", "mit Frühstück"] },
          { label: "Zahlung (bar / Karte)", accept: ["Karte", "mit Karte", "per Karte"] }
        ]
      },
      {
        n: 2,
        kind: "text",
        minutes: 10,
        words: 30,
        situation: "Sie machen einen Deutschkurs. Am Donnerstag können Sie nicht zum Kurs kommen.",
        prompt: "Schreiben Sie Ihrer Lehrerin, Frau Hagen, eine kurze E-Mail.",
        points_list: ["Warum können Sie nicht kommen?", "Wann kommen Sie wieder?", "Fragen Sie nach den Hausaufgaben."],
        hint: "Schreiben Sie zu jedem Punkt ein bis zwei Sätze (circa 30 Wörter). Vergessen Sie nicht die Anrede und den Gruß.",
        rubric: [
          { k: "p1", name: "Inhaltspunkt 1: Warum?", tr: _("Neden gelemediğini söyledin mi?"), steps: [3, 1.5, 0] },
          { k: "p2", name: "Inhaltspunkt 2: Wann wieder?", tr: _("Ne zaman tekrar geleceğini yazdın mı?"), steps: [3, 1.5, 0] },
          { k: "p3", name: "Inhaltspunkt 3: Hausaufgaben", tr: _("Ödevleri sordun mu?"), steps: [3, 1.5, 0] },
          { k: "komm", name: "Kommunikative Gestaltung", tr: _("Hitap ve kapanış uygun mu?"), steps: [1, 0.5, 0] }
        ],
        checks: [
          { re: "^\\s*(liebe|guten tag|hallo|sehr geehrte)\\b.*hagen", t: _("Hitap (Liebe Frau Hagen / Sehr geehrte Frau Hagen)") },
          { re: "(grüße|grüß|gruß|gruss)", t: _("Kapanış (Viele Grüße / Mit freundlichen Grüßen)") },
          { re: "\\?", t: _("Bir soru (Was sind die Hausaufgaben?)") },
          { re: "(krank|arzt|termin|arbeit|muss|kann|kein|leider)", t: _("Gelememe nedeni (Ich bin krank / Ich habe einen Termin)") }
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
        task: "Stellen Sie sich vor. Buchstabieren Sie danach Ihren Familiennamen und sagen Sie Ihre Postleitzahl.",
        list: ["Name?", "Alter?", "Land?", "Wohnort?", "Sprachen?", "Beruf?", "Hobby?"],
        hint: "Ich heiße … Ich bin … Jahre alt. Ich komme aus … Ich wohne in … Ich spreche … Ich bin … von Beruf. Mein Hobby ist … Mein Familienname: K-A-Y-A. Meine Postleitzahl ist …",
        rubric: [{ k: "vorstellen", name: "Sich vorstellen", steps: [3, 1.5, 0] }]
      },
      {
        n: 2,
        title: "Um Informationen bitten und Informationen geben",
        minutes: 5,
        mode: "cards",
        cardsTitle: "Ihre Karten (Thema – Wort):",
        cards: ["Wohnen – Küche", "Familie – Geschwister"],
        youDo: "Stellen Sie mit jeder Karte eine Frage. Ihr Partner antwortet. Dann fragt Ihr Partner und Sie antworten.",
        hintA: "Ist deine Küche groß? Hast du Geschwister?",
        partnerCard: "Wohnen – Garten",
        partnerDo: "Ask the candidate one short everyday question that uses the word on your card.",
        partnerSample: "Hast du einen Garten?",
        rubric: [{ k: "frage", name: "Fragen stellen", steps: [3, 1.5, 0] }, { k: "antwort", name: "Antworten", steps: [3, 1.5, 0] }]
      },
      {
        n: 3,
        title: "Bitten formulieren und darauf reagieren",
        minutes: 5,
        mode: "cards",
        cardsTitle: "Ihre Karten (in der Prüfung sind es Bilder):",
        cards: ["Regenschirm", "Salz"],
        youDo: "Bitten Sie Ihren Partner zu jeder Karte um etwas. Reagieren Sie dann auf die Bitte Ihres Partners.",
        hintA: "Kannst du mir bitte deinen Regenschirm geben? Gibst du mir bitte das Salz?",
        partnerCard: "Licht",
        partnerDo: "Make one polite everyday request to the candidate related to your card.",
        partnerSample: "Es ist so dunkel hier. Machst du bitte das Licht an?",
        rubric: [{ k: "bitte", name: "Bitte formulieren", steps: [3, 1.5, 0] }, { k: "reaktion", name: "Reagieren", steps: [3, 1.5, 0] }]
      }
    ]
  }
});
