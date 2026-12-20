/* B1 Prova · Deneme 1 — eigene Übungsinhalte im Format des Zertifikats B1 (kein Originalmaterial). */
window.PROVA_SETS = window.PROVA_SETS || [];
window.PROVA_SETS.push({
  id: "de-b1-1",
  lang: "de",
  level: "B1",
  title: _("Deneme 1"),
  exam: "Goethe-Zertifikat B1",
  note: _("Metinler resmi sınavdaki uzunlukta ve aynı soru tipleriyle yazıldı."),
  ui: { part: "Teil", rf: [["R", "Richtig"], ["F", "Falsch"]], jn: [["J", "Ja"], ["N", "Nein"]] },
  order: ["lesen", "hoeren", "schreiben", "sprechen"],
  voiceTest: "Guten Tag! So klingt der Hörtext. Viel Erfolg bei der Prüfung.",
  links: [
    { t: "Übungssatz Erwachsene (PDF)", url: "https://www.goethe.de/pro/relaunch/prf/materialien/B1/B1_Uebungssatz_Erwachsene.pdf" },
    { t: "Modellsatz Jugendliche (PDF)", url: "https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_jugend.pdf" },
    { t: "Modellsatz Erwachsene (PDF)", url: "https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_erwachsene.pdf" }
  ],
  scoring: { type: "perModule", pass: 60, rule: _("Her modülde en az 60/100. Modüller ayrı belgelenir.") },
  mods: {
    lesen: { name: "Lesen", tr: _("Okuma"), kind: "obj", max: 100, info: _("65 dakika, 5 Teil, 30 soru. Sözlük yok.") },
    hoeren: { name: "Hören", tr: _("Dinleme"), kind: "obj", max: 100, info: _("Yaklaşık 40 dakika, 4 Teil, 30 soru. Teil 1 ve 4 iki kez, Teil 2 ve 3 bir kez dinlenir.") },
    schreiben: { name: "Schreiben", tr: _("Yazma"), kind: "write", max: 100, info: _("60 dakika, 3 görev: yaklaşık 80, 80 ve 40 kelime.") },
    sprechen: { name: "Sprechen", tr: _("Konuşma"), kind: "speak", max: 100, info: _("15 dakika hazırlık, sonra partnerle yaklaşık 15 dakika: plan, sunum, geri bildirim.") }
  },

  /* ======================= LESEN ======================= */
  lesen: {
    minutes: 65,
    parts: [
      {
        n: 1, minutes: 10, type: "rf", layout: "split",
        intro: "Lesen Sie den Text und die Aufgaben 1 bis 6 dazu. Wählen Sie: Sind die Aussagen richtig oder falsch?",
        texts: [{
          kind: "blog",
          title: "Miriams Blog – Ein Jahr ohne Auto",
          body: [
            "Hallo zusammen,",
            "genau heute vor einem Jahr habe ich mein Auto verkauft. Viele Freunde haben damals gelacht und gesagt: „Das hältst du keine drei Monate durch!“ Eigentlich war es auch gar nicht mein Plan. Mein alter Golf hatte nach zwölf Jahren so viele Probleme, dass die Reparatur teurer gewesen wäre als das ganze Auto. Ein neues wollte ich mir nicht leisten, also habe ich beschlossen, es einfach einmal ohne zu versuchen.",
            "Die ersten Wochen waren tatsächlich anstrengend. Zur Arbeit fahre ich jetzt mit dem Fahrrad – das sind zwölf Kilometer in jede Richtung. Im Oktober bin ich zweimal völlig nass im Büro angekommen, und meine Kollegin Tanja hat mir dann ihren alten Regenanzug geschenkt. Seitdem ist Regen kein Problem mehr. Im Winter, wenn es glatt ist, nehme ich allerdings den Bus, auch wenn ich dann zweimal umsteigen muss.",
            "Am meisten habe ich mir Sorgen um den Großeinkauf gemacht. Aber auch dafür gibt es eine Lösung: Schwere Sachen wie Getränke bestelle ich einmal im Monat online, und den Rest kaufe ich auf dem Heimweg im Supermarkt an der Ecke. Für größere Dinge, zum Beispiel als ich im Frühling ein neues Regal gekauft habe, leihe ich mir ein Auto bei einem Carsharing-Anbieter. Das habe ich in diesem Jahr genau viermal gemacht.",
            "Und das Geld? Ich habe es genau ausgerechnet: Ohne Versicherung, Steuer, Benzin und Werkstatt spare ich fast 200 Euro im Monat – obwohl ich mir ein teures E-Bike gekauft habe. Davon habe ich im Sommer eine Woche Urlaub in Slowenien bezahlt, natürlich mit dem Zug.",
            "Ob ich für immer ohne Auto lebe, weiß ich noch nicht. Wenn ich einmal Kinder habe, sieht das vielleicht anders aus. Aber im Moment vermisse ich nichts. Nur meine Mutter beschwert sich, weil ich sie jetzt seltener besuche – sie wohnt auf dem Land, und der letzte Bus fährt dort schon um 19 Uhr.",
            "Eure Miriam"
          ]
        }],
        example: { q: "Miriam hat ihr Auto vor zwölf Monaten verkauft.", a: "R" },
        items: [
          { n: 1, q: "Miriam wollte schon lange ohne Auto leben.", a: "F", tags: ["neg", "para"],
            ev: "Eigentlich war es auch gar nicht mein Plan.",
            why: _("Arabasız yaşamak onun planı değildi. Eski arabasının tamiri çok pahalı olacağı için bir denemek istedi. ‘schon lange’ (uzun zamandır) metinde yok.") },
          { n: 2, q: "Dank einer Kollegin ist Regen für Miriam kein Problem mehr.", a: "R", tags: ["para"],
            ev: "meine Kollegin Tanja hat mir dann ihren alten Regenanzug geschenkt. Seitdem ist Regen kein Problem mehr.",
            why: _("Tanja ona yağmurluk hediye etti, o günden beri yağmur sorun değil. ‘Dank’ = sayesinde.") },
          { n: 3, q: "Mit dem Bus kommt Miriam ohne Umsteigen ins Büro.", a: "F", tags: ["detail"],
            ev: "auch wenn ich dann zweimal umsteigen muss",
            why: _("Otobüsle giderken iki kez aktarma yapıyor. ‘ohne Umsteigen’ = aktarmasız, bu yanlış.") },
          { n: 4, q: "Getränke lässt sich Miriam nach Hause liefern.", a: "R", tags: ["para"],
            ev: "Schwere Sachen wie Getränke bestelle ich einmal im Monat online",
            why: _("İçecekleri internetten sipariş ediyor, yani eve getirtiyor. ‘liefern lassen’ = getirtmek. Kelimeler farklı ama anlam aynı.") },
          { n: 5, q: "Für den Transport eines Möbelstücks hat Miriam ein Auto benutzt.", a: "R", tags: ["para"],
            ev: "als ich im Frühling ein neues Regal gekauft habe, leihe ich mir ein Auto bei einem Carsharing-Anbieter",
            why: _("Raf (Regal) bir mobilyadır (Möbelstück). Onu taşımak için ortak kullanım arabası kiraladı.") },
          { n: 6, q: "Miriam besucht ihre Mutter jetzt häufiger als früher.", a: "F", tags: ["trap"],
            ev: "weil ich sie jetzt seltener besuche",
            why: _("‘seltener’ = daha seyrek, ‘häufiger’ = daha sık. Tam tersi.") }
        ],
        vocab: [["eigentlich", "aslında"], ["sich etwas leisten", "bir şeye parası yetmek"], ["anstrengend", "yorucu"], ["glatt", "kaygan (buzlu)"], ["umsteigen", "aktarma yapmak"], ["leihen", "ödünç almak / kiralamak"], ["sich beschweren", "şikâyet etmek"], ["seltener", "daha seyrek"]]
      },
      {
        n: 2, minutes: 20, type: "abc", layout: "perText",
        intro: "Lesen Sie die Texte aus der Presse und die Aufgaben 7 bis 12 dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        texts: [
          {
            kind: "press", title: "Kaffee, Kuchen und kaputte Toaster", source: "aus einer österreichischen Tageszeitung", forItems: [7, 8, 9],
            body: [
              "Jeden ersten Samstag im Monat wird das Gemeindezentrum im Grazer Stadtteil Lend zur Werkstatt. Von 14 bis 18 Uhr bringen Menschen alles mit, was nicht mehr funktioniert: Radios, Lampen, Kaffeemaschinen, Hosen mit Löchern oder Fahrräder mit platten Reifen. An langen Tischen sitzen etwa zwanzig Freiwillige – pensionierte Elektriker, Studentinnen, eine Schneiderin – und versuchen gemeinsam mit den Besitzern, die Dinge wieder in Ordnung zu bringen.",
              "„Wichtig ist uns, dass die Leute nicht nur zuschauen, sondern selbst mitarbeiten“, erklärt Organisatorin Renate Pichler. „Wer einmal gesehen hat, wie einfach man ein Kabel austauscht, macht das beim nächsten Mal vielleicht zu Hause.“ Bezahlen muss niemand. Wer möchte, wirft ein paar Euro in eine Kasse; davon werden Werkzeug und Ersatzteile gekauft. Teure Ersatzteile müssen die Besucher allerdings selbst besorgen.",
              "Etwa sieben von zehn Geräten können die Helfer reparieren. Bei manchen modernen Geräten ist das aber kaum möglich, weil die Hersteller sie so bauen, dass man sie nicht öffnen kann. „Das ärgert uns sehr“, sagt Pichler. Sie freut sich deshalb über ein neues EU-Gesetz, nach dem Hersteller Ersatzteile künftig länger anbieten müssen.",
              "Das Repair-Café gibt es seit vier Jahren. Am Anfang kamen nur ein paar Nachbarn, heute muss man manchmal eine Stunde warten. Für die Wartezeit gibt es Kaffee und selbst gebackenen Kuchen – den bringen die Helferinnen und Helfer mit."
            ]
          },
          {
            kind: "press", title: "Gratis-Bus: Mehr Fahrgäste, aber weniger Autos?", source: "aus einer deutschen Regionalzeitung", forItems: [10, 11, 12],
            body: [
              "Seit einem Jahr kostet der Bus in der Kleinstadt Monheim nichts mehr. Wer in der Stadt wohnt, bekommt im Rathaus eine Karte, mit der er alle Linien kostenlos benutzen kann. Für Besucher kostet eine Fahrt weiterhin 2,80 Euro. Die Stadt bezahlt das Projekt mit Geld aus der Gewerbesteuer – rund drei Millionen Euro pro Jahr.",
              "Die erste Bilanz fällt gemischt aus. Die Zahl der Fahrgäste hat sich zwar fast verdoppelt, doch auf den Straßen sind kaum weniger Autos unterwegs. „Viele neue Fahrgäste sind früher zu Fuß gegangen oder mit dem Fahrrad gefahren“, erklärt der Verkehrsforscher Jan Wolters von der Universität Duisburg. „Wer an sein Auto gewöhnt ist, steigt nicht um, nur weil der Bus nichts kostet. Viel wichtiger ist, dass er oft und pünktlich fährt.“",
              "Die Stadt hat darauf bereits reagiert: Seit dem Sommer fahren die Busse im Zentrum alle zehn statt alle zwanzig Minuten, und abends gibt es zwei zusätzliche Linien. Besonders zufrieden sind ältere Menschen. „Früher bin ich nur einmal in der Woche in die Stadt gefahren, jetzt fast jeden Tag“, erzählt die 78-jährige Helga Brinkmann. Auch Schüler und Jugendliche nutzen das Angebot häufig.",
              "Kritik kommt von einigen Ladenbesitzern im Zentrum. Sie hätten sich gewünscht, dass das Geld lieber in neue Parkplätze investiert wird."
            ]
          }
        ],
        items: [
          { n: 7, q: "In diesem Text geht es um …", o: { a: "einen Laden, in dem man gebrauchte Geräte günstig kaufen kann.", b: "einen Treffpunkt, an dem man kaputte Dinge gemeinsam repariert.", c: "eine Firma, die Geräte im Auftrag der Stadt repariert." }, a: "b", tags: ["gist"],
            ev: "versuchen gemeinsam mit den Besitzern, die Dinge wieder in Ordnung zu bringen",
            why: _("Metnin tamamı gönüllülerle sahiplerin bozuk eşyaları birlikte tamir ettiği bir buluşmayı anlatıyor. Satış ya da firma yok.") },
          { n: 8, q: "Die Besucher des Repair-Cafés …", o: { a: "sollen bei der Reparatur selbst mitarbeiten.", b: "müssen für jede Reparatur ein paar Euro bezahlen.", c: "bekommen auch teure Ersatzteile kostenlos." }, a: "a", tags: ["trap", "para"],
            ev: "dass die Leute nicht nur zuschauen, sondern selbst mitarbeiten",
            why: _("b tuzak: kasaya para atmak isteğe bağlı (‘Wer möchte’), ‘Bezahlen muss niemand’. c yanlış: pahalı parçaları ziyaretçiler kendileri bulmak zorunda.") },
          { n: 9, q: "Renate Pichler ärgert sich darüber, dass …", o: { a: "zu wenige Freiwillige mithelfen.", b: "die Besucher oft lange warten müssen.", c: "sich manche Geräte nicht öffnen lassen." }, a: "c", tags: ["para"],
            ev: "weil die Hersteller sie so bauen, dass man sie nicht öffnen kann. „Das ärgert uns sehr“",
            why: _("‘Das ärgert uns’ cümlesi açılamayan cihazlardan hemen sonra geliyor. Bekleme metinde geçiyor ama onu şikâyet olarak söylemiyor.") },
          { n: 10, q: "Kostenlos Bus fahren dürfen in Monheim …", o: { a: "alle, die in der Stadt wohnen.", b: "alle Fahrgäste, auch Besucher.", c: "nur Senioren und Schüler." }, a: "a", tags: ["detail", "trap"],
            ev: "Wer in der Stadt wohnt, bekommt im Rathaus eine Karte … Für Besucher kostet eine Fahrt weiterhin 2,80 Euro.",
            why: _("Sadece şehirde oturanlar ücretsiz biniyor. Yaşlılar ve öğrenciler metinde geçiyor ama onlar sadece çok kullanan gruplar.") },
          { n: 11, q: "Der Verkehrsforscher Jan Wolters meint, dass …", o: { a: "jetzt deutlich weniger Menschen Auto fahren.", b: "Fußgänger und Radfahrer für den Bus bezahlen sollten.", c: "für Autofahrer ein guter Fahrplan wichtiger ist als der Preis." }, a: "c", tags: ["para"],
            ev: "Wer an sein Auto gewöhnt ist, steigt nicht um, nur weil der Bus nichts kostet. Viel wichtiger ist, dass er oft und pünktlich fährt.",
            why: _("‘oft und pünktlich’ = iyi bir sefer planı. a ters: yollarda araba neredeyse azalmadı (‘kaum weniger Autos’).") },
          { n: 12, q: "Seit dem Sommer …", o: { a: "bezahlen Besucher 2,80 Euro pro Fahrt.", b: "kommen die Busse im Zentrum öfter.", c: "gibt es neue Parkplätze im Zentrum." }, a: "b", tags: ["trap", "detail"],
            ev: "Seit dem Sommer fahren die Busse im Zentrum alle zehn statt alle zwanzig Minuten",
            why: _("a tuzak: ‘weiterhin’ = eskisi gibi, yani yaz ile değişmedi. c: dükkân sahipleri otopark istiyor ama yapılmadı.") }
        ],
        vocab: [["kaputt", "bozuk"], ["Freiwillige", "gönüllüler"], ["Ersatzteil", "yedek parça"], ["besorgen", "temin etmek"], ["sich ärgern", "sinirlenmek"], ["Hersteller", "üretici"], ["Fahrgast", "yolcu"], ["weiterhin", "eskisi gibi, hâlâ"], ["umsteigen (auf)", "(başka araca) geçmek"], ["zusätzlich", "ek, ilave"]]
      },
      {
        n: 3, minutes: 10, type: "match", layout: "ads", zero: true,
        intro: "Lesen Sie die Situationen 13 bis 19 und die Anzeigen a bis j. Wählen Sie: Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Die Anzeige aus dem Beispiel können Sie nicht mehr verwenden. Für eine Situation gibt es keine passende Anzeige. In diesem Fall wählen Sie 0.",
        context: "Verschiedene Personen suchen nach Kursen und Angeboten in ihrer Stadt.",
        ads: [
          { k: "a", title: "Deutsch im Beruf – Pflege", body: "Fachwortschatz, Gespräche mit Patienten und Angehörigen, Pflegedokumentation. Für Pflegekräfte mit Deutschkenntnissen ab B1. Dienstag und Donnerstag, 17–19 Uhr, Volkshochschule Mitte." },
          { k: "b", title: "Computerkurs 60 plus", body: "Sie haben noch nie mit einem Computer gearbeitet? In kleinen Gruppen lernen Sie E-Mails schreiben, im Internet suchen und Fotos verschicken. Vormittags, mit viel Zeit für Fragen. Acht Termine, 95 Euro." },
          { k: "c", title: "Online-Kurs Tabellenkalkulation", body: "Formeln, Diagramme, Pivot-Tabellen – für Fortgeschrittene, die schon täglich mit Excel arbeiten. Lernen Sie, wann Sie wollen: Alle Videos sind rund um die Uhr verfügbar. Am Ende erhalten Sie ein Zertifikat." },
          { k: "d", title: "Abendgymnasium Nord", body: "Holen Sie Ihr Abitur nach – neben dem Beruf! Unterricht montags bis donnerstags von 18 bis 21.30 Uhr, Dauer drei Jahre. Voraussetzung: abgeschlossene Berufsausbildung oder mindestens zwei Jahre Berufstätigkeit." },
          { k: "e", title: "Bewerbungstraining für Zugewanderte", body: "Wie schreibe ich einen deutschen Lebenslauf? Was erwartet mich im Vorstellungsgespräch? Kostenlos für alle, die in unserer Stadt wohnen. Samstag, 10–15 Uhr, Anmeldung im Jobcenter, Zimmer 104." },
          { k: "f", title: "Erste Hilfe für den Führerschein", body: "An nur einem Tag lernen Sie, was Sie bei einem Unfall tun müssen. Unsere Bescheinigung wird von jeder Fahrschule anerkannt. Jeden Samstag 8–16 Uhr, 45 Euro, Rotkreuzhaus am Markt." },
          { k: "g", title: "Smartphone-Sprechstunde", body: "Junge Freiwillige helfen Ihnen in der Stadtbibliothek bei Problemen mit Handy oder Tablet – ohne Kurs, ohne Anmeldung. Jeden Mittwoch 15–17 Uhr. Bringen Sie Ihr Gerät und Ihre Passwörter einfach mit." },
          { k: "h", title: "Foto-Workshop am Wochenende", body: "Lernen Sie, mit Ihrer Spiegelreflexkamera bessere Bilder zu machen: Porträt, Landschaft, Nachtaufnahmen. Eigene Kamera erforderlich. Für Anfänger und Fortgeschrittene, maximal acht Personen." },
          { k: "i", title: "Kochschule Gewürzladen", body: "Indisch, Thai, Persisch – jeden Freitagabend ein anderes Land. Ein Abend kostet 69 Euro inklusive Essen und Getränken. Auch als Gutschein erhältlich – das perfekte Geschenk für alle, die gern Neues probieren!" },
          { k: "j", title: "Busfahrer/in werden bei den Stadtwerken", body: "Wir bezahlen Ihren Führerschein Klasse D! Schon während der zwölfmonatigen Ausbildung erhalten Sie ein volles Gehalt. Voraussetzung: Führerschein Klasse B seit mindestens drei Jahren." }
        ],
        example: { q: "Selin arbeitet als Krankenpflegerin und möchte ihr Deutsch für die Arbeit verbessern.", a: "a" },
        items: [
          { n: 13, q: "Herr Akın arbeitet tagsüber in einer Fabrik. Er hat in Deutschland keinen Schulabschluss gemacht und möchte später studieren.", a: "d", tags: ["match"],
            ev: "Holen Sie Ihr Abitur nach – neben dem Beruf! Unterricht … von 18 bis 21.30 Uhr",
            why: _("Üniversite için Abitur (lise diploması) lazım. Ders akşam olduğu için gündüz çalışmaya engel değil.") },
          { n: 14, q: "Frau Lindner, 67, hat ein Tablet geschenkt bekommen und weiß nicht, wie man es einrichtet. Einen Kurs möchte sie nicht besuchen.", a: "g", tags: ["match", "trap"],
            ev: "bei Problemen mit Handy oder Tablet – ohne Kurs, ohne Anmeldung",
            why: _("b (60 yaş üstü bilgisayar kursu) tuzak: hem kurs hem de tablet için değil, bilgisayar için. İkinci şart ‘kurs istemiyor’.") },
          { n: 15, q: "Dana benutzt im Büro jeden Tag Excel und möchte mehr lernen. Wegen ihrer Kinder kann sie zu keinen festen Zeiten.", a: "c", tags: ["match"],
            ev: "für Fortgeschrittene, die schon täglich mit Excel arbeiten … rund um die Uhr verfügbar",
            why: _("İki şart birden tutuyor: ileri seviye Excel ve saatten bağımsız (online video).") },
          { n: 16, q: "Paul macht gerade den Führerschein. Er braucht noch einen Nachweis über einen Erste-Hilfe-Kurs.", a: "f", tags: ["match", "trap"],
            ev: "Unsere Bescheinigung wird von jeder Fahrschule anerkannt.",
            why: _("j tuzak: o otobüs şoförlüğü eğitimi ve 3 yıllık B ehliyeti şartı var. Paul'ün ihtiyacı sadece ilk yardım belgesi.") },
          { n: 17, q: "Rana sucht ein Geschenk für ihren Mann, der gern unbekannte Gerichte ausprobiert.", a: "i", tags: ["match"],
            ev: "Auch als Gutschein erhältlich – das perfekte Geschenk für alle, die gern Neues probieren!",
            why: _("Hediye çeki var ve her hafta başka bir ülkenin mutfağı: tam ‘bilinmeyen yemekler’.") },
          { n: 18, q: "Mehmet ist seit einem Monat in Deutschland und möchte Hilfe, weil er sich bei Firmen bewerben will.", a: "e", tags: ["match", "trap"],
            ev: "Wie schreibe ich einen deutschen Lebenslauf? Was erwartet mich im Vorstellungsgespräch?",
            why: _("Başvuru yardımı istiyor, bu yüzden e. j bir iş ilanı ama başvuru yardımı değil, ayrıca 3 yıllık ehliyet şartı var.") },
          { n: 19, q: "Olga möchte lernen, wie man mit dem Handy Videos schneidet.", a: "0", tags: ["zero", "trap"],
            ev: "—",
            why: _("g sadece telefon sorunlarına yardım ediyor, kurs değil, video kurgu da yok. h fotoğraf makinesiyle fotoğraf. Uyan ilan yok, cevap 0.") }
        ],
        vocab: [["Angehörige", "hasta yakınları"], ["nachholen", "sonradan tamamlamak"], ["Voraussetzung", "şart"], ["Lebenslauf", "özgeçmiş"], ["Bescheinigung", "belge"], ["anerkennen", "tanımak, kabul etmek"], ["erhältlich", "temin edilebilir"], ["einrichten", "kurmak, ayarlamak"], ["schneiden (Video)", "kurgulamak"]]
      },
      {
        n: 4, minutes: 15, type: "jn", layout: "comments",
        intro: "Lesen Sie die Texte 20 bis 26. Wählen Sie: Ist die Person für die Öffnung der Geschäfte am Sonntag?",
        question: "Ist die Person für die Öffnung der Geschäfte am Sonntag?",
        context: "In einer Zeitschrift lesen Sie Kommentare zu einem Artikel über verkaufsoffene Sonntage.",
        example: { who: "Ingrid, 58, Würzburg", text: "Ich arbeite seit dreißig Jahren im Einzelhandel. Der Sonntag ist der einzige Tag, an dem ich mit meiner ganzen Familie zusammen essen kann. Wer unbedingt am Sonntag einkaufen will, soll das bitte im Internet machen und uns Verkäuferinnen in Ruhe lassen.", a: "N" },
        items: [
          { n: 20, who: "Kevin, 27, Dresden", text: "Ich arbeite im Schichtdienst im Krankenhaus, oft auch samstags. Wenn ich dann endlich frei habe, sind die Geschäfte geschlossen, und ich stehe mit leerem Kühlschrank da. Warum soll ich mich nach Öffnungszeiten richten, die vor hundert Jahren gemacht wurden? Andere Länder zeigen doch längst, dass es auch anders geht.", a: "J", tags: ["opinion"],
            ev: "Warum soll ich mich nach Öffnungszeiten richten, die vor hundert Jahren gemacht wurden?",
            why: _("Açıkça ‘lehindeyim’ demiyor ama eski saatleri eleştiriyor ve ‘başka ülkeler başka türlüsünün mümkün olduğunu gösteriyor’ diyor. Pazar açılmasından yana.") },
          { n: 21, who: "Brigitte, 64, Ulm", text: "Früher fand ich die Idee gar nicht schlecht: in Ruhe einkaufen, ohne Stress nach der Arbeit. Dann habe ich gesehen, was in Städten passiert, in denen die Läden sonntags öffnen dürfen: Die kleinen Geschäfte können mit den großen Ketten nicht mithalten und müssen schließen. Das möchte ich bei uns nicht erleben.", a: "N", tags: ["change"],
            ev: "Früher fand ich die Idee gar nicht schlecht … Das möchte ich bei uns nicht erleben.",
            why: _("Fikrini değiştirmiş: ‘früher’ (eskiden) iyi buluyordu, şimdi küçük dükkânlar kapanacağı için karşı. Görüş son cümlede.") },
          { n: 22, who: "Sabine, 41, Leipzig", text: "Natürlich ist es praktisch, wenn man jederzeit einkaufen kann. Trotzdem: Ich habe zwei Kinder, und am Sonntag machen wir Ausflüge, spielen oder besuchen die Großeltern. Wenn die Läden offen wären, würden mich meine Kinder den ganzen Tag bitten, ins Einkaufszentrum zu gehen. Ein Tag ohne Konsum tut allen gut.", a: "N", tags: ["opinion", "trap"],
            ev: "Trotzdem: … Ein Tag ohne Konsum tut allen gut.",
            why: _("İlk cümle tuzak (‘pratik’). ‘Trotzdem’ (yine de) sonrası asıl görüş: alışverişsiz bir gün herkese iyi gelir. Karşı.") },
          { n: 23, who: "Tarek, 35, Bremen", text: "Ich habe ein kleines Café in der Innenstadt. Am Sonntag ist die Stadt leer, weil alle Geschäfte zu sind, und ich habe kaum Gäste. Wenn die Leute bummeln könnten, würden sie danach auch bei mir einen Kaffee trinken. Und für meine Mitarbeiter wäre das kein Problem: Wer sonntags arbeitet, bekommt bei mir einen Zuschlag.", a: "J", tags: ["opinion"],
            ev: "Wenn die Leute bummeln könnten, würden sie danach auch bei mir einen Kaffee trinken.",
            why: _("Dükkânlar açık olursa kafesine müşteri gelir. Çalışanlar için de sorun görmüyor. Lehinde.") },
          { n: 24, who: "Lukas, 19, Göttingen", text: "Ich jobbe neben dem Studium in einem Supermarkt. Die Arbeit am Sonntag würde bei uns doppelt bezahlt, und viele Studenten würden sich über solche Schichten freuen. Ehrlich gesagt verstehe ich nicht, warum man das Thema immer nur aus der Sicht der Familien diskutiert.", a: "J", tags: ["opinion"],
            ev: "viele Studenten würden sich über solche Schichten freuen",
            why: _("Pazar mesaisi iki kat ücretli, öğrenciler sevinir. Sadece aileler açısından tartışılmasını eleştiriyor. Lehinde.") },
          { n: 25, who: "Werner, 70, Kiel", text: "Meine Frau und ich gehen jeden Sonntag in die Kirche und danach spazieren. Wir hatten nie das Gefühl, dass uns am Sonntag etwas fehlt. Sechs Tage zum Einkaufen sind mehr als genug. Wem das nicht reicht, der sollte vielleicht seine Woche besser planen.", a: "N", tags: ["opinion"],
            ev: "Sechs Tage zum Einkaufen sind mehr als genug.",
            why: _("Alışveriş için altı gün fazlasıyla yeterli diyor. Karşı.") },
          { n: 26, who: "Aylin, 30, Köln", text: "Bei uns dürfen die Geschäfte schon an vier Sonntagen im Jahr öffnen, zum Beispiel vor Weihnachten. An diesen Tagen ist die Stadt voller Leben, es gibt Musik und Stände, und alle haben gute Laune. Ich sehe nicht, warum das nicht jede Woche so sein könnte.", a: "J", tags: ["opinion", "neg"],
            ev: "Ich sehe nicht, warum das nicht jede Woche so sein könnte.",
            why: _("Çift olumsuzluk: ‘neden her hafta böyle olmasın, anlamıyorum’ = her hafta olsun. Lehinde.") }
        ],
        vocab: [["Einzelhandel", "perakende"], ["Schichtdienst", "vardiyalı çalışma"], ["mithalten", "ayak uydurmak, rekabet etmek"], ["trotzdem", "yine de"], ["bummeln", "gezinmek, vitrin gezmek"], ["Zuschlag", "ek ücret"], ["reichen", "yetmek"], ["Konsum", "tüketim"]]
      },
      {
        n: 5, minutes: 10, type: "abc", layout: "itemsText",
        intro: "Lesen Sie die Aufgaben 27 bis 30 und den Text dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        context: "Sie möchten die Stadtbibliothek in Bergheim benutzen und informieren sich über die Regeln.",
        itemsFirst: true,
        texts: [{
          kind: "rules", title: "Benutzungsordnung der Stadtbibliothek Bergheim (Auszug)",
          body: [
            "§ 1 Bibliotheksausweis",
            "Den Ausweis erhalten Sie an der Information gegen Vorlage Ihres Personalausweises oder Reisepasses und einer Meldebescheinigung. Kinder und Jugendliche unter 16 Jahren brauchen zusätzlich die Unterschrift eines Elternteils. Der Ausweis gilt ein Jahr und kostet 15 Euro; für Schüler, Studierende und Auszubildende ist er kostenlos. Ein verlorener Ausweis muss sofort gemeldet werden; ein Ersatzausweis kostet 5 Euro.",
            "§ 2 Ausleihe und Verlängerung",
            "Bücher können Sie vier Wochen ausleihen, DVDs und Spiele eine Woche. Die Leihfrist kann zweimal verlängert werden – online, telefonisch oder an der Information –, wenn kein anderer Kunde das Medium vorbestellt hat. Neuerscheinungen sind von der Verlängerung ausgeschlossen.",
            "§ 3 Rückgabe und Gebühren",
            "Ausgeliehene Medien geben Sie an den Rückgabeautomaten im Eingangsbereich zurück. Außerhalb der Öffnungszeiten können Sie den Rückgabekasten an der Rückseite des Gebäudes benutzen; DVDs dürfen dort wegen der Bruchgefahr nicht eingeworfen werden. Wer Medien zu spät zurückgibt, zahlt pro Medium und Öffnungstag 0,20 Euro. Bei Beschädigung oder Verlust werden die Kosten für die Wiederbeschaffung berechnet.",
            "§ 4 Lernräume",
            "Die Gruppenräume im zweiten Stock können für maximal drei Stunden pro Tag reserviert werden, höchstens eine Woche im Voraus. Eine Reservierung, die nicht spätestens 15 Minuten nach Beginn genutzt wird, verfällt. Essen ist in allen Räumen der Bibliothek verboten; Getränke in verschließbaren Flaschen sind erlaubt."
          ]
        }],
        items: [
          { n: 27, q: "Einen Bibliotheksausweis …", o: { a: "bekommen Studierende ohne Gebühr.", b: "muss man jedes Jahr neu kaufen, wenn man ihn verliert.", c: "bekommen Jugendliche ab 14 ohne Unterschrift der Eltern." }, a: "a", tags: ["para"],
            ev: "für Schüler, Studierende und Auszubildende ist er kostenlos",
            why: _("‘ohne Gebühr’ = ‘kostenlos’. c yanlış: 16 yaş altına ebeveyn imzası gerekiyor, 14 yaşındaki de buna dahil.") },
          { n: 28, q: "Die Leihfrist …", o: { a: "kann man bei allen Medien zweimal verlängern.", b: "kann man nicht verlängern, wenn jemand das Medium reserviert hat.", c: "ist für Bücher und DVDs gleich lang." }, a: "b", tags: ["neg", "para"],
            ev: "wenn kein anderer Kunde das Medium vorbestellt hat. Neuerscheinungen sind von der Verlängerung ausgeschlossen.",
            why: _("Başkası ayırttıysa uzatma yok. a’daki ‘bei allen’ tuzak: yeni çıkanlar uzatılamıyor. c: kitap 4 hafta, DVD 1 hafta.") },
          { n: 29, q: "Eine DVD …", o: { a: "kann man nachts in den Rückgabekasten werfen.", b: "kostet bei Verspätung 0,20 Euro pro Woche.", c: "gibt man am Automaten im Eingangsbereich zurück." }, a: "c", tags: ["neg", "detail"],
            ev: "DVDs dürfen dort wegen der Bruchgefahr nicht eingeworfen werden.",
            why: _("Gece kutusuna DVD atılmıyor, otomat kalıyor. b: ücret haftalık değil, açık olunan her gün için 0,20 €.") },
          { n: 30, q: "In den Gruppenräumen …", o: { a: "darf man Wasser aus einer Flasche mit Deckel trinken.", b: "kann man einen Platz zwei Wochen vorher reservieren.", c: "darf man kleine Snacks essen." }, a: "a", tags: ["para", "detail"],
            ev: "Getränke in verschließbaren Flaschen sind erlaubt.",
            why: _("‘verschließbar’ = kapağı kapanabilen. b: en fazla bir hafta önceden. c: yemek her yerde yasak.") }
        ],
        vocab: [["Vorlage", "ibraz, gösterme"], ["Meldebescheinigung", "ikamet belgesi"], ["verlängern", "uzatmak"], ["vorbestellen", "önceden ayırtmak"], ["ausgeschlossen", "hariç"], ["Bruchgefahr", "kırılma tehlikesi"], ["verfallen", "geçersiz olmak"], ["verschließbar", "kapatılabilir"]]
      }
    ]
  },

  /* ======================= HÖREN ======================= */
  hoeren: {
    minutes: 40,
    speakers: {
      ansage: { name: "Ansage", g: "f" },
      werk: { name: "Werkstatt", g: "m" },
      radio: { name: "Radio", g: "m" },
      jonas: { name: "Jonas", g: "m" },
      flug: { name: "Flughafen", g: "f" },
      kraus: { name: "Sabine Kraus", g: "f" },
      nina: { name: "Nina", g: "f" },
      felix: { name: "Felix", g: "m" },
      mod: { name: "Moderatorin", g: "f" },
      frank: { name: "Frank Hoffmann", g: "m" },
      leyla: { name: "Leyla Aksoy", g: "f2" }
    },
    parts: [
      {
        n: 1, plays: 2, type: "mixed", layout: "clips",
        intro: "Sie hören nun fünf kurze Texte. Sie hören jeden Text zweimal. Zu jedem Text lösen Sie zwei Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung.",
        clips: [
          { title: "Text 1", lines: [{ s: "werk", t: "Guten Tag, Frau Demir, hier ist die Werkstatt vom Autohaus Becker. Ihr Wagen ist so weit fertig – bis auf die Bremsen. Die vorderen Bremsen sind ziemlich abgefahren, die sollten Sie bald machen lassen. Heute schaffen wir das leider nicht mehr, weil das Ersatzteil erst morgen kommt. Sie können das Auto heute bis 18 Uhr abholen und nächste Woche noch einmal wiederkommen, oder es bleibt bis Donnerstag bei uns. Bitte rufen Sie uns kurz zurück, damit wir wissen, was Ihnen lieber ist. Vielen Dank!" }],
            items: [
              { n: 1, type: "rf", q: "Das Auto von Frau Demir ist komplett repariert.", a: "F", tags: ["trap"], ev: "Ihr Wagen ist so weit fertig – bis auf die Bremsen.", why: _("‘bis auf’ = hariç. Frenler henüz yapılmadı.") },
              { n: 2, type: "abc", q: "Was soll Frau Demir tun?", o: { a: "Morgen das Ersatzteil abholen.", b: "Sich bei der Werkstatt melden.", c: "Das Auto bis 18 Uhr bringen." }, a: "b", tags: ["para"], ev: "Bitte rufen Sie uns kurz zurück", why: _("‘zurückrufen’ = ‘sich melden’. 18 Uhr arabayı almak için son saat, getirmek için değil.") }
            ] },
          { title: "Text 2", lines: [{ s: "radio", t: "Und nun das Wetter für morgen, Samstag. Im Norden ist es am Vormittag noch bewölkt, am Nachmittag kommt dann aber die Sonne heraus, bei Temperaturen bis vierzehn Grad. Im Süden dagegen regnet es fast den ganzen Tag, in den Alpen fällt oberhalb von 1500 Metern Schnee. Für alle, die am Wochenende in die Berge fahren wollen: Am Sonntag wird es überall freundlich, aber deutlich kälter. In der Nacht zum Montag gibt es dann auch im Flachland Frost." }],
            items: [
              { n: 3, type: "rf", q: "Im Norden wird es am Samstag im Laufe des Tages sonnig.", a: "R", tags: ["para"], ev: "am Nachmittag kommt dann aber die Sonne heraus", why: _("Kuzeyde sabah bulutlu, öğleden sonra güneşli. ‘im Laufe des Tages’ = gün içinde.") },
              { n: 4, type: "abc", q: "Wie wird das Wetter am Sonntag?", o: { a: "Sonnig, aber kälter.", b: "Regnerisch und mild.", c: "Bewölkt mit Schnee." }, a: "a", tags: ["para"], ev: "Am Sonntag wird es überall freundlich, aber deutlich kälter.", why: _("Hava tahmininde ‘freundlich’ = güneşli, açık hava.") }
            ] },
          { title: "Text 3", lines: [{ s: "ansage", t: "Liebe Badegäste, bitte beachten Sie: Wegen einer technischen Störung bleibt unser Sportbecken heute ab 15 Uhr geschlossen. Das Nichtschwimmerbecken und die Sauna sind wie gewohnt für Sie geöffnet. Gäste, die eine Tageskarte gekauft haben, erhalten an der Kasse einen Gutschein für einen weiteren Besuch. Wir danken für Ihr Verständnis und wünschen Ihnen trotzdem einen schönen Aufenthalt." }],
            items: [
              { n: 5, type: "rf", q: "Die Sauna ist heute nicht geöffnet.", a: "F", tags: ["trap"], ev: "Das Nichtschwimmerbecken und die Sauna sind wie gewohnt für Sie geöffnet.", why: _("Kapanan sadece spor havuzu. Sauna her zamanki gibi açık.") },
              { n: 6, type: "abc", q: "Was bekommen Gäste mit Tageskarte?", o: { a: "Ihr Geld zurück.", b: "Einen kostenlosen Saunabesuch.", c: "Einen Gutschein für einen anderen Tag." }, a: "c", tags: ["para"], ev: "erhalten an der Kasse einen Gutschein für einen weiteren Besuch", why: _("‘weiterer Besuch’ = başka bir gün tekrar gelmek.") }
            ] },
          { title: "Text 4", lines: [{ s: "jonas", t: "Hi Murat, hier ist Jonas. Du, wegen Samstag: Der Umzug fängt doch schon um acht an, nicht erst um zehn. Der Vermieter will die Schlüssel schon mittags haben. Kannst du bitte deine Werkzeugkiste mitbringen? Meine hat noch mein Bruder. Ums Essen musst du dich nicht kümmern, meine Mutter macht Kartoffelsalat für alle. Melde dich, wenn du doch nicht kannst, ja? Bis dann!" }],
            items: [
              { n: 7, type: "rf", q: "Murat soll früher kommen als geplant.", a: "R", tags: ["detail", "para"], ev: "Der Umzug fängt doch schon um acht an, nicht erst um zehn.", why: _("10 yerine 8'de başlıyor, yani daha erken.") },
              { n: 8, type: "abc", q: "Was soll Murat mitbringen?", o: { a: "Essen für alle.", b: "Werkzeug.", c: "Die Schlüssel." }, a: "b", tags: ["trap"], ev: "Kannst du bitte deine Werkzeugkiste mitbringen?", why: _("Yemeği annesi yapıyor, anahtarlar ev sahibine gidecek. Murat alet çantası getirecek.") }
            ] },
          { title: "Text 5", lines: [{ s: "flug", t: "Information für die Fluggäste des Fluges LH 1823 nach Wien: Ihr Flug wird heute nicht von Gate B 12, sondern von Gate C 4 abgefertigt. Die geplante Abflugzeit, 16 Uhr 45, bleibt unverändert. Bitte beachten Sie, dass der Weg zu den C-Gates etwa zwanzig Minuten dauert und Sie dabei noch einmal durch die Passkontrolle müssen." }],
            items: [
              { n: 9, type: "rf", q: "Die Fluggäste nach Wien müssen zu einem anderen Gate gehen.", a: "R", tags: ["para"], ev: "nicht von Gate B 12, sondern von Gate C 4", why: _("Kapı B 12'den C 4'e değişti.") },
              { n: 10, type: "abc", q: "Was müssen die Fluggäste beachten?", o: { a: "Sie müssen ihren Pass noch einmal zeigen.", b: "Der Weg zum Gate dauert fünf Minuten.", c: "Der Flug startet später." }, a: "a", tags: ["para", "detail"], ev: "Sie dabei noch einmal durch die Passkontrolle müssen", why: _("Pasaport kontrolünden bir kez daha geçecekler. Yol 20 dakika sürüyor, kalkış saati değişmedi.") }
            ] }
        ]
      },
      {
        n: 2, plays: 1, type: "abc", layout: "clip",
        intro: "Sie hören nun einen Text. Sie hören den Text einmal. Dazu lösen Sie fünf Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        context: "Sie sind neu bei einer Firma und nehmen an einer Begrüßung für neue Mitarbeiter teil.",
        clips: [{ title: "Begrüßung", lines: [
          { s: "kraus", t: "Guten Morgen und herzlich willkommen bei Hartmann Logistik! Mein Name ist Sabine Kraus, ich arbeite in der Personalabteilung und bin in den ersten Wochen Ihre Ansprechpartnerin. Heute sind Sie zu sechst – so viele neue Kolleginnen und Kollegen hatten wir an einem Tag noch nie." },
          { s: "kraus", t: "Zuerst ein paar praktische Dinge. Ihre Arbeitskleidung bekommen Sie nicht heute, sondern morgen früh im Lager, in Gebäude C. Bis dahin können Sie Ihre eigene Kleidung tragen, aber bitte mit festen Schuhen. Ihren Mitarbeiterausweis machen wir gleich nach dieser Begrüßung. Dafür brauchen wir ein Foto von Ihnen, das machen wir hier im Haus. Mit dem Ausweis öffnen Sie die Türen, und Sie bezahlen damit auch in der Kantine." },
          { s: "kraus", t: "Apropos Kantine: Sie liegt im Erdgeschoss und ist von 11 bis 14 Uhr geöffnet. Ein Mittagessen kostet für Mitarbeiter 4 Euro 50. Wer lieber sein eigenes Essen mitbringt, findet auf jeder Etage eine kleine Küche mit Kühlschrank und Mikrowelle." },
          { s: "kraus", t: "Zu den Arbeitszeiten: In der Verwaltung haben wir Gleitzeit, das heißt, Sie können zwischen 7 und 9 Uhr anfangen. Für alle, die im Lager arbeiten, gilt das leider nicht – dort arbeiten wir im Schichtsystem. Die Schichtpläne bekommen Sie immer am Donnerstag für die nächste Woche." },
          { s: "kraus", t: "Noch ein wichtiger Punkt: In den ersten sechs Monaten haben Sie Probezeit. In dieser Zeit treffen Sie sich jeden Monat mit Ihrer Teamleitung zu einem kurzen Gespräch. Dort können Sie auch Fragen stellen oder Probleme ansprechen." },
          { s: "kraus", t: "Und jetzt zum Programm für heute: Nach dem Foto zeigt Ihnen Herr Yılmaz das Gelände. Um 12 Uhr essen wir zusammen in der Kantine – heute sind Sie natürlich eingeladen. Am Nachmittag gibt es dann eine Sicherheitsschulung. Die ist für alle Pflicht, auch für die Kolleginnen und Kollegen im Büro. So, haben Sie noch Fragen? Gut, dann gehen wir jetzt zum Fotografieren." }
        ] }],
        items: [
          { n: 11, q: "Die Arbeitskleidung …", o: { a: "bekommen die neuen Mitarbeiter heute.", b: "müssen die Mitarbeiter selbst mitbringen.", c: "gibt es am nächsten Tag im Lager." }, a: "c", tags: ["neg", "detail"], ev: "Ihre Arbeitskleidung bekommen Sie nicht heute, sondern morgen früh im Lager", why: _("‘nicht heute, sondern morgen’. Kendi kıyafetleri sadece yarına kadar.") },
          { n: 12, q: "Mit dem Mitarbeiterausweis kann man …", o: { a: "Türen öffnen und das Essen bezahlen.", b: "kostenlos in der Kantine essen.", c: "die Küchen auf den Etagen benutzen." }, a: "a", tags: ["para"], ev: "Mit dem Ausweis öffnen Sie die Türen, und Sie bezahlen damit auch in der Kantine.", why: "b tuzak: yemek sadece bugün ücretsiz (davet), normalde 4,50 €." },
          { n: 13, q: "Gleitzeit gilt für …", o: { a: "alle neuen Mitarbeiter.", b: "die Mitarbeiter in der Verwaltung.", c: "die Mitarbeiter im Lager." }, a: "b", tags: ["neg"], ev: "In der Verwaltung haben wir Gleitzeit … Für alle, die im Lager arbeiten, gilt das leider nicht", why: "Esnek saat (Gleitzeit) sadece idari bölümde (Verwaltung) var, depoda vardiya." },
          { n: 14, q: "Während der Probezeit …", o: { a: "bekommt man den Schichtplan jeden Montag.", b: "arbeiten alle im Schichtsystem.", c: "gibt es jeden Monat ein Gespräch mit der Teamleitung." }, a: "c", tags: ["para"], ev: "In dieser Zeit treffen Sie sich jeden Monat mit Ihrer Teamleitung", why: _("Deneme süresinde ayda bir ekip lideriyle görüşme var. Planlar perşembe günü veriliyor.") },
          { n: 15, q: "Die Sicherheitsschulung …", o: { a: "ist nur für die Mitarbeiter im Lager.", b: "müssen alle neuen Mitarbeiter machen.", c: "findet am nächsten Morgen statt." }, a: "b", tags: ["para"], ev: "Die ist für alle Pflicht, auch für die Kolleginnen und Kollegen im Büro.", why: _("‘Pflicht für alle’ = herkes yapmak zorunda. Öğleden sonra yapılıyor.") }
        ]
      },
      {
        n: 3, plays: 1, type: "rf", layout: "clip",
        intro: "Sie hören nun ein Gespräch. Sie hören das Gespräch einmal. Dazu lösen Sie sieben Aufgaben. Wählen Sie: Sind die Aussagen richtig oder falsch?",
        context: "Sie sitzen im Zug und hören, wie sich eine Frau und ein Mann unterhalten.",
        clips: [{ title: "Gespräch", lines: [
          { s: "felix", t: "Nina? Das gibt's doch nicht! Was machst du denn im Zug nach Hamburg?" },
          { s: "nina", t: "Felix! Ich fahre zu einem Vorstellungsgespräch. Morgen um zehn, bei einer Reederei." },
          { s: "felix", t: "Ach, du suchst eine neue Stelle? Ich dachte, dir gefällt es bei uns in der Firma so gut." },
          { s: "nina", t: "Die Arbeit gefällt mir ja auch. Aber seit dem Umzug ins neue Büro brauche ich jeden Tag fast zwei Stunden hin und zurück. Das halte ich nicht mehr lange aus." },
          { s: "felix", t: "Verstehe. Und Hamburg wäre besser? Das ist doch noch weiter weg." },
          { s: "nina", t: "Na ja, mein Freund wohnt in Hamburg. Wenn ich die Stelle bekomme, ziehe ich zu ihm. Wir führen jetzt seit drei Jahren eine Fernbeziehung, das ist auf Dauer auch anstrengend." },
          { s: "felix", t: "Das klingt doch gut. Bist du nervös?" },
          { s: "nina", t: "Ein bisschen. Das Gespräch ist teilweise auf Englisch, und ich habe seit der Schule kaum Englisch gesprochen. Ich habe die letzten zwei Wochen jeden Abend Videos geschaut und geübt." },
          { s: "felix", t: "Das schaffst du schon. Und weiß der Chef Bescheid?" },
          { s: "nina", t: "Nein, noch nicht. Ich habe mir für heute und morgen Urlaub genommen. Ich sage es ihm erst, wenn ich wirklich eine Zusage habe. Du erzählst es doch niemandem, oder?" },
          { s: "felix", t: "Natürlich nicht. Ich fahre übrigens auch nicht zum Spaß nach Hamburg. Meine Schwester hat ein Baby bekommen, und ich bin jetzt zum ersten Mal Onkel." },
          { s: "nina", t: "Herzlichen Glückwunsch! Junge oder Mädchen?" },
          { s: "felix", t: "Ein Junge, er heißt Emil. Ich bleibe bis Sonntag und helfe ein bisschen. Meine Schwester ist gerade allein, ihr Mann arbeitet für ein halbes Jahr in Kanada." },
          { s: "nina", t: "Oh, das ist bestimmt nicht leicht für sie." },
          { s: "felix", t: "Nein. Aber unsere Mutter wohnt zum Glück nur zehn Minuten entfernt. Sag mal, wenn du morgen fertig bist – sollen wir zusammen zurückfahren? Ach nein, ich bleibe ja bis Sonntag." },
          { s: "nina", t: "Und ich fahre schon morgen Abend zurück. Aber schreib mir doch, wenn du wieder da bist. Dann erzähle ich dir, wie es gelaufen ist." },
          { s: "felix", t: "Mache ich. Viel Glück morgen!" }
        ] }],
        items: [
          { n: 16, q: "Nina fährt nach Hamburg, um sich bei einer Firma vorzustellen.", a: "R", tags: ["para"], ev: "Ich fahre zu einem Vorstellungsgespräch.", why: _("‘Vorstellungsgespräch’ = iş görüşmesi = ‘sich vorstellen’.") },
          { n: 17, q: "Nina ist mit ihrer Arbeit unzufrieden.", a: "F", tags: ["trap"], ev: "Die Arbeit gefällt mir ja auch. Aber … fast zwei Stunden hin und zurück.", why: _("İşini seviyor. Sorun işin kendisi değil, yolun uzunluğu.") },
          { n: 18, q: "Ninas Freund lebt schon in Hamburg.", a: "R", tags: ["detail"], ev: "mein Freund wohnt in Hamburg", why: _("Sevgilisi Hamburg'da yaşıyor, Nina oraya taşınmak istiyor.") },
          { n: 19, q: "Nina hat sich auf das Gespräch auf Englisch vorbereitet.", a: "R", tags: ["para"], ev: "Ich habe die letzten zwei Wochen jeden Abend Videos geschaut und geübt.", why: _("İki haftadır her akşam video izleyip pratik yapmış = hazırlanmış.") },
          { n: 20, q: "Ninas Chef weiß, dass sie eine neue Stelle sucht.", a: "F", tags: ["neg"], ev: "Nein, noch nicht. … Ich sage es ihm erst, wenn ich wirklich eine Zusage habe.", why: _("Patronun haberi yok, Nina izin almış.") },
          { n: 21, q: "Felix' Schwester bekommt beim Baby Hilfe von ihrem Mann.", a: "F", tags: ["trap"], ev: "ihr Mann arbeitet für ein halbes Jahr in Kanada", why: _("Kocası Kanada'da. Yardım annesinden ve Felix'ten geliyor.") },
          { n: 22, q: "Nina und Felix fahren zusammen nach Hause zurück.", a: "F", tags: ["detail"], ev: "Ich bleibe ja bis Sonntag. – Und ich fahre schon morgen Abend zurück.", why: _("Felix pazara kadar kalıyor, Nina yarın akşam dönüyor.") }
        ]
      },
      {
        n: 4, plays: 2, type: "who", layout: "clip",
        intro: "Sie hören nun eine Diskussion. Sie hören die Diskussion zweimal. Dazu lösen Sie acht Aufgaben. Ordnen Sie die Aussagen zu: Wer sagt was?",
        context: "Die Moderatorin der Radiosendung „Arbeitswelt aktuell“ diskutiert mit Frank Hoffmann, Abteilungsleiter bei einer Versicherung, und der Arbeitspsychologin Dr. Leyla Aksoy über das Thema „Homeoffice: Zukunft oder Auslaufmodell?“.",
        who: { a: "Moderatorin", b: "Frank Hoffmann", c: "Leyla Aksoy" },
        example: { q: "Ich arbeite an zwei Tagen pro Woche von zu Hause.", a: "b" },
        clips: [{ title: "Diskussion", lines: [
          { s: "mod", t: "Guten Abend und willkommen bei „Arbeitswelt aktuell“. Seit einigen Jahren arbeiten viele Menschen ganz oder teilweise von zu Hause. Doch jetzt holen immer mehr Firmen ihre Mitarbeiter zurück ins Büro. Darüber spreche ich heute mit Frank Hoffmann, Abteilungsleiter bei einer Versicherung, und mit der Arbeitspsychologin Doktor Leyla Aksoy. Herr Hoffmann, wie ist das bei Ihnen?" },
          { s: "frank", t: "Bei uns gibt es eine klare Regel: drei Tage Büro, zwei Tage Homeoffice. Das gilt für alle, auch für mich. Ich muss ehrlich sagen: Am Anfang war ich skeptisch. Ich dachte, die Leute arbeiten zu Hause weniger. Das war ein Irrtum. Die Ergebnisse sind sogar besser geworden." },
          { s: "mod", t: "Frau Aksoy, überrascht Sie das?" },
          { s: "leyla", t: "Überhaupt nicht. Zu Hause wird man weniger unterbrochen, man kann sich besser konzentrieren. Aber man muss auch die andere Seite sehen: Viele Menschen hören zu Hause nicht auf zu arbeiten. Sie lesen abends noch E-Mails oder setzen sich am Wochenende an den Laptop. Auf Dauer macht das krank." },
          { s: "mod", t: "Das kenne ich von mir selbst. Wenn der Laptop auf dem Küchentisch steht, ist es schwer, einfach Feierabend zu machen." },
          { s: "frank", t: "Deshalb haben wir eingeführt, dass nach 19 Uhr keine E-Mails mehr verschickt werden. Das System hält sie einfach bis zum nächsten Morgen zurück. Am Anfang haben sich einige beschwert, inzwischen finden es fast alle gut." },
          { s: "mod", t: "Warum wollen dann so viele Firmen, dass ihre Leute wieder ins Büro kommen?" },
          { s: "leyla", t: "Ein wichtiger Grund ist die Zusammenarbeit. Gute Ideen entstehen oft zufällig, beim Kaffee oder auf dem Flur. In Videokonferenzen passiert das selten. Und neue Mitarbeiter haben es zu Hause besonders schwer: Sie lernen die Kollegen kaum kennen und trauen sich oft nicht, Fragen zu stellen." },
          { s: "frank", t: "Bei uns kommen neue Kolleginnen und Kollegen in den ersten drei Monaten sowieso jeden Tag ins Büro. Danach können sie selbst entscheiden." },
          { s: "mod", t: "Es gibt aber auch Berufe, in denen Homeoffice gar nicht möglich ist – in der Pflege, im Verkauf, auf dem Bau. Ist das nicht ungerecht?" },
          { s: "leyla", t: "Das ist ein wichtiger Punkt. In manchen Betrieben gibt es deshalb schon Streit zwischen den Abteilungen. Ich finde, die Firmen sollten diesen Mitarbeitern dann andere Vorteile anbieten, zum Beispiel flexiblere Schichten oder mehr Urlaub." },
          { s: "mod", t: "Herr Hoffmann, wie sieht Ihre Zukunft aus? Bleibt es bei zwei Tagen?" },
          { s: "frank", t: "Ich hoffe es. Unser Vorstand diskutiert gerade, ob wir Büroflächen verkleinern, um Geld zu sparen. Dann hätte nicht mehr jeder einen festen Schreibtisch. Ehrlich gesagt gefällt mir der Gedanke nicht besonders – ich mag meinen Platz mit den Fotos meiner Kinder." },
          { s: "mod", t: "Das verstehe ich gut. Frau Aksoy, zum Schluss: Was raten Sie den Menschen, die zu Hause arbeiten?" },
          { s: "leyla", t: "Feste Zeiten und ein fester Arbeitsplatz, wenn möglich nicht im Schlafzimmer. Und: Machen Sie mittags eine richtige Pause, am besten draußen." },
          { s: "mod", t: "Vielen Dank Ihnen beiden für das Gespräch." }
        ] }],
        items: [
          { n: 23, q: "Seit es Homeoffice gibt, arbeiten die Mitarbeiter besser.", a: "b", tags: ["who", "para"], ev: "Die Ergebnisse sind sogar besser geworden.", why: _("Frank: önce şüpheliydi ama sonuçlar daha iyi oldu.") },
          { n: 24, q: "Wer zu Hause arbeitet, arbeitet oft zu lange.", a: "c", tags: ["who", "para"], ev: "Viele Menschen hören zu Hause nicht auf zu arbeiten.", why: _("Aksoy: insanlar akşam ve hafta sonu da çalışıyor.") },
          { n: 25, q: "Mir fällt es schwer, zu Hause mit der Arbeit aufzuhören.", a: "a", tags: ["who"], ev: "Das kenne ich von mir selbst. … ist es schwer, einfach Feierabend zu machen.", why: _("Bunu sunucu kendisi için söylüyor (‘von mir selbst’).") },
          { n: 26, q: "Bei uns werden abends keine Nachrichten mehr verschickt.", a: "b", tags: ["who", "para"], ev: "nach 19 Uhr keine E-Mails mehr verschickt werden", why: _("Frank'in şirketi: saat 19'dan sonra e-posta gönderilmiyor.") },
          { n: 27, q: "Neue Mitarbeiter trauen sich zu Hause oft nicht, Fragen zu stellen.", a: "c", tags: ["who"], ev: "trauen sich oft nicht, Fragen zu stellen", why: _("Bunu Aksoy söylüyor. Frank sadece kendi şirketinin kuralını anlatıyor.") },
          { n: 28, q: "Nicht in jedem Beruf kann man von zu Hause arbeiten.", a: "a", tags: ["who", "para"], ev: "Es gibt aber auch Berufe, in denen Homeoffice gar nicht möglich ist", why: _("Konuyu sunucu açıyor. Aksoy sadece buna cevap veriyor.") },
          { n: 29, q: "Ich möchte meinen eigenen Arbeitsplatz im Büro behalten.", a: "b", tags: ["who", "para"], ev: "ich mag meinen Platz mit den Fotos meiner Kinder", why: _("Frank sabit masasının kaldırılmasını istemiyor.") },
          { n: 30, q: "In der Mittagspause sollte man nach draußen gehen.", a: "c", tags: ["who", "para"], ev: "Machen Sie mittags eine richtige Pause, am besten draußen.", why: "Aksoy'un son tavsiyesi." }
        ]
      }
    ]
  },

  /* ======================= SCHREIBEN ======================= */
  schreiben: {
    minutes: 60,
    tasks: [
      { n: 1, kind: "text", minutes: 20, words: 80, points: 40, register: "informell", rubric: [{ k: "erfuellung", name: "Erfüllung", tr: _("Görev: tüm içerik noktaları, metin türü, hitap, uzunluk"), steps: [10, 7.5, 5, 2.5, 0] }, { k: "kohaerenz", name: "Kohärenz", tr: _("Bağlantı: düzen ve bağlaçlar"), steps: [10, 7.5, 5, 2.5, 0] }, { k: "wortschatz", name: "Wortschatz", tr: _("Kelime çeşitliliği ve doğruluğu"), steps: [10, 7.5, 5, 2.5, 0] }, { k: "strukturen", name: "Strukturen", tr: _("Gramer: cümle yapısı, fiil yeri, çekimler"), steps: [10, 7.5, 5, 2.5, 0] }], zeroIf: "erfuellung", labels: ["A", "B", "C", "D", "E"], 
        situation: "Sie sind vor zwei Wochen in eine neue Wohnung umgezogen. Ihre Freundin Lena hat Ihnen beim Umzug geholfen.",
        prompt: "Schreiben Sie Lena eine E-Mail.",
        points_list: ["Bedanken Sie sich und beschreiben Sie: Wie gefällt Ihnen die neue Wohnung?", "Begründen Sie: Was gefällt Ihnen in der neuen Nachbarschaft nicht so gut?", "Machen Sie einen Vorschlag für ein Treffen."],
        hint: "Schreiben Sie etwas zu allen drei Punkten. Achten Sie auf den Textaufbau (Anrede, Einleitung, Reihenfolge der Inhaltspunkte, Schluss).",
        checks: [{ re: "^\\s*(liebe|lieber|hallo|hi)\\b", t: "Samimi hitap (Liebe Lena / Hallo)" }, { re: "(grüße|grüß|bis bald|tschüss)", t: _("Kapanış (Viele Grüße / Bis bald)") }, { re: "\\b(weil|dass|wenn|obwohl|deshalb|deswegen|trotzdem|außerdem|denn)\\b", t: _("Bağlaç (weil, dass, deshalb, trotzdem…)") }, { re: "\\b(könnten|würde|wäre|hätte|wollen wir|lass uns|vielleicht)\\b", t: "Öneri ifadesi (Wollen wir …? / Könnten wir …?)" }] },
      { n: 2, kind: "text", minutes: 25, words: 80, points: 40, register: "Meinung", rubric: [{ k: "erfuellung", name: "Erfüllung", tr: _("Görev: tüm içerik noktaları, metin türü, hitap, uzunluk"), steps: [10, 7.5, 5, 2.5, 0] }, { k: "kohaerenz", name: "Kohärenz", tr: _("Bağlantı: düzen ve bağlaçlar"), steps: [10, 7.5, 5, 2.5, 0] }, { k: "wortschatz", name: "Wortschatz", tr: _("Kelime çeşitliliği ve doğruluğu"), steps: [10, 7.5, 5, 2.5, 0] }, { k: "strukturen", name: "Strukturen", tr: _("Gramer: cümle yapısı, fiil yeri, çekimler"), steps: [10, 7.5, 5, 2.5, 0] }], zeroIf: "erfuellung", labels: ["A", "B", "C", "D", "E"], 
        situation: "Sie haben im Fernsehen eine Diskussionssendung zum Thema „Arbeiten bis 70?“ gesehen. Im Online-Gästebuch der Sendung finden Sie folgende Meinung:",
        quote: { who: "Ute", text: "Wir leben heute viel länger und bleiben auch länger gesund. Deshalb finde ich es richtig, dass man bis 70 arbeitet. Ich selbst bin 66 und gehe immer noch gern in mein Büro." },
        prompt: "Schreiben Sie nun Ihre Meinung (circa 80 Wörter).",
        points_list: [],
        checks: [{ re: "(meiner meinung|ich finde|ich glaube|ich denke)", t: _("Görüş ifadesi (Meiner Meinung nach / Ich finde)") }, { re: "\\b(weil|dass|wenn|obwohl|deshalb|deswegen|trotzdem|außerdem|denn)\\b", t: _("Bağlaç (weil, dass, deshalb, trotzdem…)") }] },
      { n: 3, kind: "text", minutes: 15, words: 40, points: 20, register: "formell", rubric: [{ k: "erfuellung", name: "Erfüllung", tr: _("Görev: tüm içerik noktaları, metin türü, hitap, uzunluk"), steps: [5, 3.75, 2.5, 1.25, 0] }, { k: "kohaerenz", name: "Kohärenz", tr: _("Bağlantı: düzen ve bağlaçlar"), steps: [5, 3.75, 2.5, 1.25, 0] }, { k: "wortschatz", name: "Wortschatz", tr: _("Kelime çeşitliliği ve doğruluğu"), steps: [5, 3.75, 2.5, 1.25, 0] }, { k: "strukturen", name: "Strukturen", tr: _("Gramer: cümle yapısı, fiil yeri, çekimler"), steps: [5, 3.75, 2.5, 1.25, 0] }], zeroIf: "erfuellung", labels: ["A", "B", "C", "D", "E"], 
        situation: "Sie haben morgen einen Termin bei Ihrer Kursleiterin, Frau Bauer, um über Ihre Prüfungsanmeldung zu sprechen. Sie können den Termin nicht wahrnehmen.",
        prompt: "Schreiben Sie Frau Bauer eine E-Mail. Entschuldigen Sie sich höflich und berichten Sie, warum Sie nicht kommen können. Schlagen Sie einen neuen Termin vor.",
        points_list: [],
        hint: "Schreiben Sie eine E-Mail (circa 40 Wörter). Vergessen Sie nicht die Anrede und den Gruß am Schluss.",
        checks: [{ re: "(sehr geehrte|guten tag)", t: "Resmî hitap (Sehr geehrte Frau Bauer)" }, { re: "(mit freundlichen grüßen|freundliche grüße)", t: _("Resmî kapanış (Mit freundlichen Grüßen)") }, { re: "\\b(könnten|würde|wäre|hätte|wollen wir|lass uns|vielleicht)\\b", t: "Öneri ifadesi (Wollen wir …? / Könnten wir …?)" }] }
    ]
  },

  /* ======================= SPRECHEN ======================= */
  sprechen: {
    prepMinutes: 15,
    note: _("Telaffuz değerlendirilemez. Gerçek sınavda puanın bir kısmı telaffuzdan gelir."),
    teile: [
      { n: 1, title: "Gemeinsam etwas planen", minutes: 3, mode: "chat",
        situation: "Ihr Nachbar, Herr Schulze, ist 80 Jahre alt und wurde vor kurzem am Knie operiert. Er kann im Moment nicht gut laufen und hat einen kleinen Hund. Sie möchten ihm zusammen mit Ihrem Gesprächspartner / Ihrer Gesprächspartnerin eine Woche lang helfen.",
        task: "Sprechen Sie über die Punkte unten, machen Sie Vorschläge und reagieren Sie auf die Vorschläge Ihres Gesprächspartners / Ihrer Gesprächspartnerin. Planen und entscheiden Sie gemeinsam, was Sie tun möchten.",
        list: ["Was braucht Herr Schulze?", "Wann helfen?", "Einkaufen?", "Hund?", "Andere Nachbarn fragen?", "Wer macht was?"],
        hint: "Wollen wir …? Ich schlage vor, … Das ist eine gute Idee, aber …",
        rubric: [{ k: "erfuellung", name: "Erfüllung", steps: [4, 3, 2, 1, 0] }, { k: "interaktion", name: "Interaktion", steps: [8, 6, 4, 2, 0] }, { k: "wortschatz", name: "Wortschatz", steps: [8, 6, 4, 2, 0] }, { k: "strukturen", name: "Strukturen", steps: [8, 6, 4, 2, 0] }] },
      { n: 2, title: "Ein Thema präsentieren", minutes: 3, mode: "solo",
        task: "Sie sollen Ihren Zuhörern ein aktuelles Thema präsentieren. Dazu finden Sie hier fünf Folien. Folgen Sie den Anweisungen.",
        slides: [
          { h: "Taschengeld: Sollen Kinder eigenes Geld bekommen?", d: "Stellen Sie Ihr Thema vor. Erklären Sie den Inhalt und die Struktur Ihrer Präsentation." },
          { h: "Meine persönlichen Erfahrungen", d: "Berichten Sie von Ihrer Situation oder einem Erlebnis im Zusammenhang mit dem Thema." },
          { h: "Taschengeld in meinem Heimatland", d: "Berichten Sie von der Situation in Ihrem Heimatland und geben Sie Beispiele." },
          { h: "Vor- und Nachteile & meine Meinung", d: "Nennen Sie die Vor- und Nachteile und sagen Sie dazu Ihre Meinung. Geben Sie auch Beispiele." },
          { h: "Abschluss & Dank", d: "Beenden Sie Ihre Präsentation und bedanken Sie sich bei den Zuhörern." }
        ],
        words: _("3 dakikalık sunum yaklaşık 250–350 kelimedir."),
        rubric: [{ k: "erfuellung", name: "Erfüllung", steps: [16, 12, 8, 4, 0] }, { k: "kohaerenz", name: "Kohärenz", steps: [8, 6, 4, 2, 0] }, { k: "wortschatz", name: "Wortschatz", steps: [8, 6, 4, 2, 0] }, { k: "strukturen", name: "Strukturen", steps: [8, 6, 4, 2, 0] }] },
      { n: 3, title: "Über ein Thema sprechen", minutes: 2, mode: "feedback", askAbout: 2,
        task: "Nach der Präsentation Ihres Partners: Geben Sie eine Rückmeldung zur Präsentation (z. B. wie Ihnen die Präsentation gefallen hat, was für Sie neu oder besonders interessant war) und stellen Sie eine Frage. Nach Ihrer Präsentation: Reagieren Sie auf die Rückmeldung und die Frage Ihres Partners.",
        partnerTopic: "Online einkaufen: praktisch oder gefährlich?",
        partnerTalk: [
          "Ich möchte heute über das Thema „Online einkaufen“ sprechen. Zuerst erzähle ich von meinen Erfahrungen, dann von der Situation in meinem Heimatland, und am Ende sage ich meine Meinung.",
          "Ich kaufe fast alle Bücher und viel Kleidung im Internet. Das spart Zeit, weil ich nach der Arbeit keine Lust mehr habe, in volle Geschäfte zu gehen. Einmal habe ich aber Schuhe bestellt, die viel zu klein waren, und die Rücksendung hat drei Wochen gedauert.",
          "In meinem Heimatland bestellen besonders junge Leute online, ältere Menschen gehen lieber in den Laden, weil sie die Ware anfassen möchten.",
          "Der größte Vorteil ist natürlich, dass man Preise leicht vergleichen kann. Ein Nachteil ist, dass kleine Geschäfte in der Innenstadt schließen müssen. Außerdem gibt es viel Verpackungsmüll. Meiner Meinung nach sollte man online kaufen, was man im Ort nicht bekommt, aber die Läden in der Nähe nicht vergessen.",
          "Vielen Dank fürs Zuhören!"
        ],
        hint: "Vielen Dank für Ihre Präsentation. Besonders interessant fand ich … Ich habe eine Frage: …",
        rubric: [{ k: "erfuellung", name: "Erfüllung", steps: [4, 3, 2, 1, 0] }, { k: "wortschatz", name: "Wortschatz", steps: [4, 3, 2, 1, 0] }, { k: "strukturen", name: "Strukturen", steps: [4, 3, 2, 1, 0] }] }
    ]
  }
});
