/* B1 Prova · Deneme 2 — eigene Übungsinhalte im Format des Zertifikats B1 (kein Originalmaterial). */
window.PROVA_SETS = window.PROVA_SETS || [];
window.PROVA_SETS.push({
  id: "de-b1-2",
  lang: "de",
  level: "B1",
  title: _("Deneme 2"),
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
          title: "Ronjas Blog – Mein Garten mitten in der Stadt",
          body: [
            "Hallo ihr Lieben,",
            "letztes Wochenende ist meine erste Saison im Kleingarten zu Ende gegangen, und heute möchte ich euch erzählen, wie es war. Angemeldet hatte ich mich beim Kleingartenverein schon vor drei Jahren, aber die Warteliste war unglaublich lang. Im Februar kam dann endlich der Anruf: Ein älteres Ehepaar gab seinen Garten ab, weil die beiden zu ihrer Tochter nach Bayern ziehen wollten.",
            "Der Garten war in keinem guten Zustand. Überall wuchs Unkraut, und das kleine Gartenhaus brauchte dringend ein neues Dach. Allein hätte ich das nie geschafft. Zum Glück hat mir mein Nachbar im Garten nebenan, Herr Oswald, sehr geholfen. Er ist seit über zwanzig Jahren im Verein und weiß einfach alles über Pflanzen. Als Dankeschön backe ich ihm jetzt jeden Sonntag einen Kuchen.",
            "Im Verein gibt es übrigens ziemlich viele Regeln. Ein Drittel der Fläche muss man für Obst und Gemüse nutzen, und in der Mittagszeit darf man keinen Rasen mähen. Außerdem muss jedes Mitglied im Jahr zwölf Stunden für die Gemeinschaft arbeiten, zum Beispiel die Wege sauber machen oder die Hecken schneiden. Am Anfang fand ich das ein bisschen streng, aber inzwischen verstehe ich, warum es diese Regeln gibt.",
            "Und die Ernte? Die Tomaten waren ein Traum, die Kartoffeln eher eine Enttäuschung – die meisten haben die Mäuse gefressen. Von meinen Zucchini hatte ich dagegen so viele, dass ich sie im ganzen Büro verschenkt habe. Meine Kollegen können das Wort Zucchini inzwischen nicht mehr hören.",
            "Nächstes Jahr möchte ich unbedingt Erdbeeren pflanzen. Und ich überlege, ob ich mir ein paar Bienen anschaffe. Ein Freund von mir hält schon seit Jahren Bienen und hat versprochen, mir alles zu zeigen. Das muss ich aber vorher mit dem Vorstand des Vereins besprechen. Wer weiß – vielleicht gibt es im nächsten Herbst hier im Blog schon den ersten Honig aus meinem Garten!",
            "Eure Ronja"
          ]
        }],
        example: { q: "Ronja musste lange auf ihren Garten warten.", a: "R" },
        items: [
          { n: 1, q: "Die früheren Besitzer haben den Garten abgegeben, weil sie wegziehen wollten.", a: "R", tags: ["para"],
            ev: "Ein älteres Ehepaar gab seinen Garten ab, weil die beiden zu ihrer Tochter nach Bayern ziehen wollten.",
            why: _("Yaşlı çift kızlarının yanına, Bavyera'ya taşınmak istediği için bahçeyi bırakmış. ‘wegziehen’ = başka yere taşınmak.") },
          { n: 2, q: "Ronja hat das Gartenhaus ohne Hilfe repariert.", a: "F", tags: ["neg"],
            ev: "Allein hätte ich das nie geschafft. Zum Glück hat mir mein Nachbar im Garten nebenan, Herr Oswald, sehr geholfen.",
            why: _("‘Tek başıma asla başaramazdım’ diyor. Komşusu Herr Oswald yardım etmiş.") },
          { n: 3, q: "Herr Oswald bekommt von Ronja regelmäßig etwas Selbstgebackenes.", a: "R", tags: ["para"],
            ev: "Als Dankeschön backe ich ihm jetzt jeden Sonntag einen Kuchen.",
            why: _("Her pazar ona kek yapıyor: ‘regelmäßig’ (düzenli) = her pazar, ‘etwas Selbstgebackenes’ = kendi yaptığı kek.") },
          { n: 4, q: "Ronja kann selbst entscheiden, was sie in ihrem Garten anbaut.", a: "F", tags: ["trap", "detail"],
            ev: "Ein Drittel der Fläche muss man für Obst und Gemüse nutzen",
            why: _("Kendisi karar veremiyor: dernek kuralına göre alanın üçte biri meyve ve sebze için kullanılmak zorunda.") },
          { n: 5, q: "Ronja findet die Regeln des Vereins immer noch zu streng.", a: "F", tags: ["change"],
            ev: "Am Anfang fand ich das ein bisschen streng, aber inzwischen verstehe ich, warum es diese Regeln gibt.",
            why: _("Başta katı buluyordu, ama artık kuralların nedenini anlıyor. Geçerli olan şimdiki görüş.") },
          { n: 6, q: "Ronja hatte mehr Zucchini, als sie selbst essen konnte.", a: "R", tags: ["para"],
            ev: "Von meinen Zucchini hatte ich dagegen so viele, dass ich sie im ganzen Büro verschenkt habe.",
            why: _("O kadar çok kabak olmuş ki bütün ofise dağıtmış, yani kendi yiyebileceğinden fazla.") }
        ],
        vocab: [["Kleingarten", "hobi bahçesi (şehir bahçesi)"], ["Warteliste", "bekleme listesi"], ["abgeben", "devretmek, bırakmak"], ["Zustand", "durum"], ["Unkraut", "yabani ot"], ["Fläche", "alan"], ["Rasen mähen", "çim biçmek"], ["Enttäuschung", "hayal kırıklığı"], ["verschenken", "hediye etmek, dağıtmak"], ["sich etwas anschaffen", "bir şey edinmek"]]
      },
      {
        n: 2, minutes: 20, type: "abc", layout: "perText",
        intro: "Lesen Sie die Texte aus der Presse und die Aufgaben 7 bis 12 dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        texts: [
          {
            kind: "press", title: "Neue Kollegen in Bern", source: "aus einer Schweizer Tageszeitung", forItems: [7, 8, 9],
            body: [
              "In der Werbeagentur „Blauweiss“ in Bern sitzen an diesem Morgen zwölf Mitarbeiterinnen und Mitarbeiter an ihren Computern – und unter den Tischen liegen vier Hunde. Seit eineinhalb Jahren dürfen die Angestellten ihre Tiere mit zur Arbeit bringen. Die Idee kam von Geschäftsführerin Corinne Albrecht selbst: Als sie einen jungen Hund aus dem Tierheim holte, wollte sie ihn nicht den ganzen Tag allein zu Hause lassen.",
              "Ganz ohne Regeln geht es aber nicht. Jeder Hund muss zuerst einen Probetag machen. Wer ständig bellt oder andere Hunde nicht mag, darf nicht wiederkommen. In der Küche und im Besprechungsraum sind Tiere verboten, und mehr als vier Hunde dürfen nicht gleichzeitig im Büro sein. Wer seinen Hund mitbringen möchte, trägt das vorher in einen Online-Kalender ein.",
              "Studien zeigen, dass Hunde am Arbeitsplatz Stress reduzieren können. Das bestätigt auch Grafiker Luca Meier: „Wenn ich mit meinem Hund in der Mittagspause eine Runde um den Block gehe, komme ich mit ganz neuen Ideen zurück.“ Doch nicht alle sind begeistert. Eine Kollegin ist allergisch gegen Hundehaare. Für sie hat die Firma ein eigenes Büro mit Luftfilter eingerichtet. Und auch Kunden, die Angst vor Hunden haben, werden vor einem Termin gefragt, ob die Tiere im Nebenraum bleiben sollen."
            ]
          },
          {
            kind: "press", title: "Obst für alle: Eine Stadt zum Ernten", source: "aus einer deutschen Wochenzeitung", forItems: [10, 11, 12],
            body: [
              "Äpfel, Birnen und Pflaumen direkt vom Baum – mitten in der Stadt und ganz umsonst. In Lindenfeld ist das seit dem letzten Frühjahr möglich. Die Stadt hat in Parks und an Straßen über 300 Obstbäume gepflanzt. Jeder darf ernten, was er für sich selbst braucht. Wer allerdings ganze Kisten mitnimmt, um das Obst zu verkaufen, muss mit einer Strafe rechnen.",
              "Die Idee stammt nicht von der Stadtverwaltung, sondern von einer Gruppe von Schülerinnen und Schülern des Goethe-Gymnasiums. Im Unterricht hatten sie darüber gesprochen, wie viele Lebensmittel jedes Jahr weggeworfen werden. „Wir wollten zeigen, dass es auch anders geht“, sagt die 17-jährige Hanna Busch. Mit ihrem Vorschlag gewann die Klasse einen Wettbewerb der Stadt.",
              "Gepflegt werden die Bäume von Freiwilligen. Einmal im Monat treffen sie sich, schneiden Äste und kontrollieren, ob die Bäume gesund sind. Wer mitmachen möchte, braucht keine Erfahrung – ein Gärtner aus dem städtischen Gartenamt erklärt alles. Zum ersten Treffen kamen nur fünf Leute, inzwischen sind es meistens über dreißig.",
              "Auf einer Karte im Internet kann man sehen, wo welcher Baum steht und wann das Obst reif ist. Bis jetzt tragen allerdings nur wenige Bäume Früchte, denn die meisten sind noch sehr jung. Richtig viel ernten kann man wohl erst in drei bis vier Jahren."
            ]
          }
        ],
        items: [
          { n: 7, q: "In diesem Text geht es um …", o: { a: "eine Agentur, die Werbung für ein Tierheim macht.", b: "eine Firma, in der die Mitarbeiter ihre Hunde mitbringen dürfen.", c: "eine Firma, die für ihre Mitarbeiter einen Hundesitter bezahlt." }, a: "b", tags: ["gist"],
            ev: "Seit eineinhalb Jahren dürfen die Angestellten ihre Tiere mit zur Arbeit bringen.",
            why: _("Metnin tamamı çalışanların köpeklerini işe getirebildiği bir ajansı anlatıyor. Barınak (Tierheim) sadece bir ayrıntı, köpek bakıcısı da yok.") },
          { n: 8, q: "Die Geschäftsführerin hatte die Idee, weil …", o: { a: "ihre Mitarbeiter sie darum gebeten hatten.", b: "eine Studie das empfohlen hatte.", c: "sie ihren eigenen Hund nicht allein lassen wollte." }, a: "c", tags: ["para"],
            ev: "Als sie einen jungen Hund aus dem Tierheim holte, wollte sie ihn nicht den ganzen Tag allein zu Hause lassen.",
            why: _("Kendi köpeğini bütün gün evde yalnız bırakmak istememiş. Araştırmalar (Studien) metinde geçiyor ama fikrin nedeni değil.") },
          { n: 9, q: "In der Agentur gilt die Regel, dass …", o: { a: "Hunde in die Küche, aber nicht in den Besprechungsraum dürfen.", b: "man vorher angeben muss, wann man seinen Hund mitbringt.", c: "bis zu sechs Hunde gleichzeitig im Büro sein dürfen." }, a: "b", tags: ["para", "trap"],
            ev: "Wer seinen Hund mitbringen möchte, trägt das vorher in einen Online-Kalender ein.",
            why: _("Köpeğini getirecek olan bunu önceden takvime yazıyor. a tuzak: mutfak da toplantı odası da yasak. c: aynı anda en fazla dört köpek.") },
          { n: 10, q: "In Lindenfeld darf man das Obst …", o: { a: "für den eigenen Bedarf kostenlos pflücken.", b: "pflücken und auf dem Markt verkaufen.", c: "nur in den Parks ernten." }, a: "a", tags: ["para", "trap"],
            ev: "Jeder darf ernten, was er für sich selbst braucht.",
            why: _("‘für sich selbst’ = kendi ihtiyacı için, ‘umsonst’ = bedava. Satana ceza var. c yanlış: ağaçlar parklarda ve sokaklarda.") },
          { n: 11, q: "Die Idee für das Projekt hatten …", o: { a: "Mitarbeiter der Stadtverwaltung.", b: "Jugendliche aus einer Schule.", c: "Gärtner aus dem Gartenamt." }, a: "b", tags: ["neg"],
            ev: "Die Idee stammt nicht von der Stadtverwaltung, sondern von einer Gruppe von Schülerinnen und Schülern des Goethe-Gymnasiums.",
            why: _("‘nicht …, sondern …’ = … değil, … Fikir belediyenin değil, liseli öğrencilerin.") },
          { n: 12, q: "Zurzeit …", o: { a: "gibt es schon sehr viel Obst an den Bäumen.", b: "dürfen nur Mitarbeiter des Gartenamts die Bäume pflegen.", c: "tragen die meisten Bäume noch kein Obst." }, a: "c", tags: ["para", "time"],
            ev: "Bis jetzt tragen allerdings nur wenige Bäume Früchte, denn die meisten sind noch sehr jung.",
            why: _("Şimdilik az ağaç meyve veriyor, çoğu çok genç. Bol hasat 3–4 yıl sonra. b: ağaçlara gönüllüler bakıyor, belediye bahçıvanı sadece anlatıyor.") }
        ],
        vocab: [["Geschäftsführerin", "genel müdür (kadın)"], ["Tierheim", "hayvan barınağı"], ["gleichzeitig", "aynı anda"], ["bestätigen", "doğrulamak"], ["begeistert", "çok hevesli, memnun"], ["umsonst", "bedava"], ["ernten", "hasat etmek"], ["Strafe", "ceza"], ["stammen von", "…den çıkmak, …e ait olmak"], ["reif", "olgun"]]
      },
      {
        n: 3, minutes: 10, type: "match", layout: "ads", zero: true,
        intro: "Lesen Sie die Situationen 13 bis 19 und die Anzeigen a bis j. Wählen Sie: Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Die Anzeige aus dem Beispiel können Sie nicht mehr verwenden. Für eine Situation gibt es keine passende Anzeige. In diesem Fall wählen Sie 0.",
        context: "Verschiedene Personen suchen Angebote für Urlaub und Freizeit.",
        ads: [
          { k: "a", title: "Kanutour auf der Lahn", body: "Drei Tage auf dem Fluss, Übernachtung im Zelt am Ufer. Keine Erfahrung nötig – unsere Guides zeigen Ihnen alles. Teilnahme ab 16 Jahren. 189 Euro inklusive Boot, Zelt und Verpflegung." },
          { k: "b", title: "Familienhotel Sonnenhang im Allgäu", body: "Hallenbad, Spielplatz und tägliche Kinderbetreuung von 9 bis 17 Uhr – während die Kleinen basteln und spielen, entspannen Sie in unserer Sauna. Kinder unter sechs Jahren wohnen kostenlos." },
          { k: "c", title: "Ruhige Ferienwohnung an der Ostsee", body: "Für zwei Personen, fünf Minuten zum Strand, Balkon mit Meerblick. Nichtraucherwohnung, Haustiere sind leider nicht erlaubt. Mindestaufenthalt eine Woche." },
          { k: "d", title: "Ferienhaus mit Garten im Schwarzwald", body: "Platz für vier Personen, großer eingezäunter Garten, Wanderwege direkt vor der Tür. Bei uns sind bis zu zwei Hunde herzlich willkommen!" },
          { k: "e", title: "Städtereise Wien", body: "Vier Tage Kultur pur: Busfahrt ab München, Hotel in der Innenstadt, Stadtführung und Karten für die Staatsoper inklusive. Termine im März und im Oktober." },
          { k: "f", title: "Wandern ohne Gepäck", body: "Eine Woche von Hotel zu Hotel durch das Altmühltal. Ihr Koffer wird jeden Tag für Sie transportiert, Sie tragen nur einen kleinen Tagesrucksack. Etwa 15 Kilometer pro Tag, Gruppen bis zwölf Personen." },
          { k: "g", title: "Kochurlaub in der Toskana", body: "Sieben Tage auf einem Bauernhof: vormittags kochen Sie mit unserer Köchin italienische Spezialitäten, nachmittags besuchen Sie Märkte und Weingüter." },
          { k: "h", title: "Salsa für Paare – Wochenendkurs", body: "Sie haben noch nie getanzt? Kein Problem! Freitagabend bis Sonntagmittag lernen Sie die wichtigsten Schritte. Nur für Paare, Anmeldung zu zweit. Stadthalle Kassel." },
          { k: "i", title: "Barrierefreie Ferienwohnungen am Bodensee", body: "Alle Wohnungen sind mit dem Rollstuhl erreichbar: Aufzug, breite Türen und Dusche ohne Stufe. Zum Seeufer sind es nur 200 Meter auf einem flachen Weg." },
          { k: "j", title: "Sprachreise nach Malta", body: "Englisch lernen am Meer: 20 Stunden Unterricht pro Woche in kleinen Gruppen, Unterkunft bei einer Gastfamilie, nachmittags Ausflüge. Für Teilnehmer ab 18 Jahren." }
        ],
        example: { q: "Familie Schneider sucht für die Ferien ein Hotel, in dem die Kinder tagsüber betreut werden.", a: "b" },
        items: [
          { n: 13, q: "Herr und Frau Wolff möchten eine Woche lang wandern, aber dabei nicht ihr ganzes Gepäck tragen.", a: "f", tags: ["match"],
            ev: "Ihr Koffer wird jeden Tag für Sie transportiert, Sie tragen nur einen kleinen Tagesrucksack.",
            why: _("Bir hafta yürüyüş ve bavul her gün taşınıyor: iki şart da tutuyor.") },
          { n: 14, q: "Frau Yıldız sitzt im Rollstuhl und möchte ihren Urlaub an einem See verbringen.", a: "i", tags: ["match"],
            ev: "Alle Wohnungen sind mit dem Rollstuhl erreichbar … Zum Seeufer sind es nur 200 Meter",
            why: _("Tekerlekli sandalyeye uygun ve göl kenarında (Bodensee).") },
          { n: 15, q: "Jan ist 17 und möchte mit Freunden ein paar Tage draußen in der Natur verbringen und Sport auf dem Wasser machen.", a: "a", tags: ["match", "trap"],
            ev: "Drei Tage auf dem Fluss, Übernachtung im Zelt am Ufer. … Teilnahme ab 16 Jahren.",
            why: _("17 yaşında, kano turu 16 yaşından itibaren. j tuzak: deniz kenarı ama 18 yaş şartı var ve dil kursu.") },
          { n: 16, q: "Familie Berger möchte zusammen mit ihren beiden Hunden Urlaub machen.", a: "d", tags: ["match", "trap"],
            ev: "Bei uns sind bis zu zwei Hunde herzlich willkommen!",
            why: _("İki köpeğe kadar kabul ediliyor. c tuzak: orada evcil hayvan yasak.") },
          { n: 17, q: "Sven und seine Frau möchten gemeinsam etwas Neues lernen. Sie haben aber nur am Wochenende Zeit.", a: "h", tags: ["match", "trap", "time"],
            ev: "Freitagabend bis Sonntagmittag lernen Sie die wichtigsten Schritte. Nur für Paare",
            why: _("Çiftler için hafta sonu kursu. g tuzak: yeni bir şey öğretiyor ama yedi gün sürüyor.") },
          { n: 18, q: "Marie, 19, möchte im Sommer ihr Englisch verbessern und bei einer Familie wohnen.", a: "j", tags: ["match"],
            ev: "20 Stunden Unterricht pro Woche … Unterkunft bei einer Gastfamilie … ab 18 Jahren",
            why: _("İngilizce kursu, misafir aile yanında konaklama, 18 yaş şartını karşılıyor.") },
          { n: 19, q: "Familie Krause sucht eine Ferienwohnung am Meer, in die sie ihre Katze mitnehmen kann.", a: "0", tags: ["zero", "trap"],
            ev: "—",
            why: _("c deniz kenarında ama evcil hayvan yasak. d hayvan kabul ediyor ama Schwarzwald'da, denizde değil. Uyan ilan yok, cevap 0.") }
        ],
        vocab: [["Ufer", "kıyı"], ["Verpflegung", "yemek, iaşe"], ["Kinderbetreuung", "çocuk bakımı"], ["Mindestaufenthalt", "en az kalış süresi"], ["eingezäunt", "çitle çevrili"], ["Gepäck", "bagaj"], ["barrierefrei", "engelsiz, engelliye uygun"], ["Stufe", "basamak"], ["Gastfamilie", "misafir aile"]]
      },
      {
        n: 4, minutes: 15, type: "jn", layout: "comments",
        intro: "Lesen Sie die Texte 20 bis 26. Wählen Sie: Ist die Person für ein Handyverbot an Schulen?",
        question: "Ist die Person für ein Handyverbot an Schulen?",
        context: "In einer Zeitschrift lesen Sie Kommentare zu einem Artikel über Handys an Schulen.",
        example: { who: "Monika, 45, Hannover", text: "Ich unterrichte seit fünfzehn Jahren an einer Grundschule. In den letzten Jahren habe ich gesehen, wie die Kinder in den Pausen nicht mehr spielen, sondern nur noch auf ihre Bildschirme schauen. Ich bin froh, dass Handys bei uns seit letztem Jahr verboten sind.", a: "J" },
        items: [
          { n: 20, who: "Finn, 16, Rostock", text: "Ich lerne mit einer App Vokabeln, und meine Eltern wollen mich erreichen können, wenn nach der Schule etwas Wichtiges ist. Wir sind doch keine kleinen Kinder mehr. Statt uns alles zu verbieten, sollte man uns zutrauen, dass wir selbst wissen, wann wir das Handy weglegen müssen.", a: "N", tags: ["opinion"],
            ev: "Statt uns alles zu verbieten, sollte man uns zutrauen, dass wir selbst wissen, wann wir das Handy weglegen müssen.",
            why: _("Yasak yerine öğrencilere güvenilmesini istiyor. Yasağa karşı.") },
          { n: 21, who: "Gabriele, 52, Augsburg", text: "Lange war ich gegen jedes Verbot. Ich dachte, Kinder müssen lernen, vernünftig mit dem Handy umzugehen. Aber seit ich sehe, dass meine Tochter in der Pause kaum noch mit ihren Freundinnen spricht und nur auf den Bildschirm starrt, denke ich anders darüber.", a: "J", tags: ["change"],
            ev: "Lange war ich gegen jedes Verbot. … denke ich anders darüber.",
            why: _("Eskiden yasağa karşıydı, şimdi farklı düşünüyor. Geçerli olan şimdiki görüş: yasaktan yana.") },
          { n: 22, who: "Julia, 29, Mainz", text: "Ich unterrichte Mathematik an einer Realschule. Seit die Handys morgens in einer Box eingesammelt werden, ist es in der Klasse viel ruhiger, und die Schüler arbeiten konzentrierter. Am Anfang gab es Proteste, heute beschwert sich kaum noch jemand. Zurück zur alten Situation möchte ich auf keinen Fall.", a: "J", tags: ["opinion"],
            ev: "Zurück zur alten Situation möchte ich auf keinen Fall.",
            why: _("Telefonlar toplandığından beri sınıf daha sakin. Eski duruma kesinlikle dönmek istemiyor: yasaktan yana.") },
          { n: 23, who: "Osman, 38, Frankfurt", text: "Natürlich lenken Handys im Unterricht ab, das will ich gar nicht bestreiten. Trotzdem: Die Schule soll auf das Leben vorbereiten, und im Leben gibt es nun mal Smartphones. Viel sinnvoller wäre es, wenn die Lehrer zeigen, wie man sie richtig nutzt.", a: "N", tags: ["opinion", "trap"],
            ev: "Trotzdem: … Viel sinnvoller wäre es, wenn die Lehrer zeigen, wie man sie richtig nutzt.",
            why: _("İlk cümle tuzak (dikkat dağıtıyor, kabul). ‘Trotzdem’ sonrası asıl görüş: yasak değil, doğru kullanımı öğretmek. Karşı.") },
          { n: 24, who: "Peter, 61, Bochum", text: "Mein Enkel fährt jeden Tag eine Stunde mit dem Bus zur Schule, oft auch im Dunkeln. Für seine Eltern ist es eine große Beruhigung, dass sie ihn jederzeit erreichen können. Wer Handys an Schulen ganz verbieten will, hat offenbar selbst keine Kinder.", a: "N", tags: ["opinion"],
            ev: "Wer Handys an Schulen ganz verbieten will, hat offenbar selbst keine Kinder.",
            why: _("Torununa her an ulaşılabilmesini önemli buluyor ve yasak isteyenleri eleştiriyor. Karşı.") },
          { n: 25, who: "Selin, 17, Kassel", text: "In meiner Klasse sehen das viele anders, aber ehrlich gesagt hätte ich nichts dagegen. Wenn niemand ein Handy dabeihat, redet man in der Pause wieder miteinander. Und Fotos von peinlichen Momenten landen auch nicht mehr sofort im Internet.", a: "J", tags: ["opinion", "neg"],
            ev: "aber ehrlich gesagt hätte ich nichts dagegen",
            why: _("‘nichts dagegen haben’ = karşı olmamak, yani kabul etmek. Verdiği örnekler de yasağın faydalarını anlatıyor. Yasaktan yana.") },
          { n: 26, who: "Dirk, 44, Erfurt", text: "An der Schule meiner Söhne gibt es schon ein Verbot, aber niemand hält sich daran. Die Lehrer haben gar keine Zeit, ständig zu kontrollieren. Statt Verboten brauchen wir klare Regeln, die die Schüler zusammen mit den Lehrern selbst entwickeln.", a: "N", tags: ["opinion"],
            ev: "Statt Verboten brauchen wir klare Regeln, die die Schüler zusammen mit den Lehrern selbst entwickeln.",
            why: _("Yasak işe yaramıyor diyor, yerine öğrencilerle birlikte konan kurallar istiyor. Karşı.") }
        ],
        vocab: [["zutrauen", "birinin bir şeyi yapabileceğine güvenmek"], ["vernünftig", "akıllıca, makul"], ["umgehen mit", "… ile başa çıkmak, kullanmak"], ["ablenken", "dikkatini dağıtmak"], ["bestreiten", "inkâr etmek"], ["Beruhigung", "iç rahatlığı"], ["nichts dagegen haben", "karşı olmamak"], ["peinlich", "utandırıcı"], ["sich halten an", "…e uymak"]]
      },
      {
        n: 5, minutes: 10, type: "abc", layout: "itemsText",
        intro: "Lesen Sie die Aufgaben 27 bis 30 und den Text dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        context: "Sie möchten Mitglied im Fitnessstudio „Kraftwerk“ werden und informieren sich über die Bedingungen.",
        itemsFirst: true,
        texts: [{
          kind: "rules", title: "Vertragsbedingungen – Fitnessstudio Kraftwerk (Auszug)",
          body: [
            "§ 1 Mitgliedschaft und Laufzeit",
            "Die Mitgliedschaft beginnt mit dem Tag der Anmeldung und läuft zunächst zwölf Monate. Danach verlängert sie sich automatisch um jeweils einen Monat, wenn sie nicht gekündigt wird. Die Kündigung muss schriftlich per Brief oder E-Mail erfolgen, spätestens vier Wochen vor Ende der Laufzeit. Bei der Anmeldung zahlen alle neuen Mitglieder einmalig 29 Euro für die Mitgliedskarte.",
            "§ 2 Beiträge",
            "Der Monatsbeitrag beträgt 34,90 Euro und wird am Anfang jedes Monats vom Konto abgebucht. Schüler, Studierende und Auszubildende zahlen gegen Vorlage eines gültigen Nachweises 24,90 Euro.",
            "§ 3 Pause der Mitgliedschaft",
            "Bei längerer Krankheit, Schwangerschaft oder einem Aufenthalt im Ausland kann die Mitgliedschaft für bis zu drei Monate pausiert werden. Dafür ist ein Nachweis erforderlich, zum Beispiel ein ärztliches Attest oder eine Bescheinigung des Arbeitgebers. Während der Pause muss kein Beitrag bezahlt werden; die Laufzeit verlängert sich entsprechend.",
            "§ 4 Nutzung",
            "Das Studio ist täglich von 6 bis 23 Uhr geöffnet, an Feiertagen von 9 bis 18 Uhr. Kurse wie Yoga oder Rückentraining sind im Beitrag enthalten, müssen aber spätestens zwei Stunden vorher über unsere App gebucht werden. Aus hygienischen Gründen ist auf allen Geräten ein eigenes Handtuch zu benutzen. Für Wertsachen in den Umkleideschränken übernimmt das Studio keine Haftung."
          ]
        }],
        items: [
          { n: 27, q: "Die Mitgliedschaft …", o: { a: "endet automatisch nach zwölf Monaten.", b: "kann man schon nach drei Monaten per E-Mail kündigen.", c: "läuft nach dem ersten Jahr monatlich weiter, wenn man nicht kündigt." }, a: "c", tags: ["para", "trap"],
            ev: "Danach verlängert sie sich automatisch um jeweils einen Monat, wenn sie nicht gekündigt wird.",
            why: _("12 aydan sonra iptal edilmezse her ay kendiliğinden uzuyor. a tuzak: ‘automatisch’ kelimesi metinde var ama uzama için. b: iptal sadece süre bitmeden dört hafta önce mümkün.") },
          { n: 28, q: "Studierende …", o: { a: "zahlen keine Gebühr für die Mitgliedskarte.", b: "zahlen weniger, wenn sie einen Nachweis zeigen.", c: "zahlen 24,90 Euro, auch ohne Nachweis." }, a: "b", tags: ["para", "detail"],
            ev: "Schüler, Studierende und Auszubildende zahlen gegen Vorlage eines gültigen Nachweises 24,90 Euro.",
            why: _("Belge gösterince 34,90 yerine 24,90 € ödüyorlar. a yanlış: kart ücretini ‘alle neuen Mitglieder’ ödüyor.") },
          { n: 29, q: "Wer zwei Monate lang beruflich im Ausland ist, …", o: { a: "kann die Mitgliedschaft unterbrechen und muss in dieser Zeit nichts zahlen.", b: "muss ein ärztliches Attest vorlegen.", c: "kann den Vertrag sofort kündigen." }, a: "a", tags: ["para", "trap"],
            ev: "Während der Pause muss kein Beitrag bezahlt werden",
            why: _("Yurt dışında kalış üç aya kadar ara verme hakkı veriyor ve arada ücret yok. b tuzak: doktor raporu hastalık için bir örnek. Burada işveren belgesi yeter.") },
          { n: 30, q: "Kurse im Studio …", o: { a: "kosten zusätzlich zum Monatsbeitrag.", b: "muss man vorher online reservieren.", c: "sind nur für Schüler und Studierende im Beitrag enthalten." }, a: "b", tags: ["para"],
            ev: "müssen aber spätestens zwei Stunden vorher über unsere App gebucht werden",
            why: _("Uygulamadan önceden rezervasyon = ‘online reservieren’. a ve c yanlış: kurslar herkes için ücrete dahil (‘im Beitrag enthalten’).") }
        ],
        vocab: [["Laufzeit", "sözleşme süresi"], ["kündigen", "iptal etmek, feshetmek"], ["einmalig", "bir kereye mahsus"], ["abbuchen", "hesaptan çekmek"], ["Nachweis", "belge, kanıt"], ["erforderlich", "gerekli"], ["entsprechend", "buna göre"], ["Haftung", "sorumluluk"]]
      }
    ]
  },

  /* ======================= HÖREN ======================= */
  hoeren: {
    minutes: 40,
    speakers: {
      praxis: { name: "Zahnarztpraxis", g: "f" },
      radio: { name: "Radio", g: "m" },
      ansage: { name: "Ansage", g: "f2" },
      svenja: { name: "Svenja", g: "f" },
      vhs: { name: "Volkshochschule", g: "m2" },
      vogt: { name: "Thomas Vogt", g: "m" },
      clara: { name: "Clara", g: "f" },
      tobias: { name: "Tobias", g: "m" },
      mod: { name: "Moderator", g: "m" },
      petra: { name: "Petra Lang", g: "f" },
      daniel: { name: "Daniel Kessler", g: "m2" }
    },
    parts: [
      {
        n: 1, plays: 2, type: "mixed", layout: "clips",
        intro: "Sie hören nun fünf kurze Texte. Sie hören jeden Text zweimal. Zu jedem Text lösen Sie zwei Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung.",
        clips: [
          { title: "Text 1", lines: [{ s: "praxis", t: "Guten Tag, Herr Brandt, hier ist die Zahnarztpraxis Doktor Lehmann. Sie haben morgen um neun Uhr einen Termin zur Kontrolle. Leider ist Frau Doktor Lehmann krank, deshalb müssen wir alle Termine für morgen absagen. Wir können Ihnen einen neuen Termin am Montag um fünfzehn Uhr anbieten. Wenn Ihnen das nicht passt, rufen Sie uns bitte zurück, wir sind heute noch bis achtzehn Uhr erreichbar. Wenn wir nichts von Ihnen hören, tragen wir Sie für Montag ein. Ach ja, und bitte bringen Sie dann Ihre neue Versichertenkarte mit." }],
            items: [
              { n: 1, type: "rf", q: "Herr Brandts Termin muss verschoben werden.", a: "R", tags: ["para"], ev: "deshalb müssen wir alle Termine für morgen absagen", why: _("Yarınki randevular iptal, yeni randevu pazartesi. ‘verschieben’ = ertelemek.") },
              { n: 2, type: "abc", q: "Was passiert, wenn Herr Brandt nicht anruft?", o: { a: "Er bekommt den Termin am Montag.", b: "Er muss morgen um neun Uhr kommen.", c: "Die Praxis ruft ihn noch einmal an." }, a: "a", tags: ["para"], ev: "Wenn wir nichts von Ihnen hören, tragen wir Sie für Montag ein.", why: _("Haber vermezse pazartesiye yazılıyor. Sadece randevu uymazsa geri araması gerekiyor.") }
            ] },
          { title: "Text 2", lines: [{ s: "radio", t: "Und jetzt die Verkehrsmeldungen. Auf der A3 zwischen Würzburg und Nürnberg gibt es nach einem Unfall zehn Kilometer Stau. Die Polizei empfiehlt, den Bereich über die Landstraße zu umfahren. Auf der A9 Richtung München ist die Baustelle bei Ingolstadt seit heute Morgen beendet, dort rollt der Verkehr wieder auf allen Spuren. Und eine Warnung für die A7: Zwischen Fulda und Kassel liegt ein Reifen auf der linken Fahrspur. Bitte fahren Sie dort besonders vorsichtig." }],
            items: [
              { n: 3, type: "rf", q: "Auf der A9 kann man wieder normal fahren.", a: "R", tags: ["para"], ev: "die Baustelle bei Ingolstadt seit heute Morgen beendet, dort rollt der Verkehr wieder auf allen Spuren", why: _("A9'daki yol çalışması bitti, trafik bütün şeritlerde akıyor.") },
              { n: 4, type: "abc", q: "Was wird den Autofahrern auf der A3 empfohlen?", o: { a: "Auf der linken Spur langsam zu fahren.", b: "Über eine andere Straße zu fahren.", c: "Auf die A9 Richtung München zu wechseln." }, a: "b", tags: ["para", "place"], ev: "Die Polizei empfiehlt, den Bereich über die Landstraße zu umfahren.", why: _("‘umfahren’ = etrafından dolaşmak, başka yoldan gitmek. Sol şerit uyarısı A7 için.") }
            ] },
          { title: "Text 3", lines: [{ s: "ansage", t: "Liebe Kundinnen und Kunden, nur noch heute: In unserer Sportabteilung im dritten Stock bekommen Sie alle Wintersachen dreißig Prozent günstiger. Und noch ein Hinweis: Unser Restaurant im fünften Stock ist wegen Renovierung bis Ende der Woche geschlossen. Kaffee und kleine Snacks bekommen Sie aber an unserer Kaffeebar im Erdgeschoss, direkt neben dem Haupteingang. Wir wünschen Ihnen einen angenehmen Einkauf." }],
            items: [
              { n: 5, type: "rf", q: "Die Wintersachen sind die ganze Woche reduziert.", a: "F", tags: ["time", "trap"], ev: "nur noch heute", why: _("İndirim sadece bugün. ‘bis Ende der Woche’ restoranın kapalı olduğu süre.") },
              { n: 6, type: "abc", q: "Wo kann man heute etwas trinken?", o: { a: "Im fünften Stock.", b: "In der Sportabteilung.", c: "Im Erdgeschoss." }, a: "c", tags: ["place"], ev: "Kaffee und kleine Snacks bekommen Sie aber an unserer Kaffeebar im Erdgeschoss", why: _("Beşinci kattaki restoran kapalı. Kahve zemin kattaki kahve barında.") }
            ] },
          { title: "Text 4", lines: [{ s: "svenja", t: "Hallo Deniz, hier ist Svenja. Ich habe die Karten für das Konzert am Freitag! Wir treffen uns um sieben vor der Halle – nein, warte, lieber schon um halb sieben, dann haben wir noch Zeit, vorher etwas zu essen. Die Karten habe ich übrigens schon bezahlt, du kannst mir das Geld später geben. Und denk dran: Große Taschen darf man nicht mit in die Halle nehmen. Bis Freitag!" }],
            items: [
              { n: 7, type: "rf", q: "Deniz und Svenja treffen sich um sieben Uhr.", a: "F", tags: ["time", "trap"], ev: "nein, warte, lieber schon um halb sieben", why: _("Önce 7 diyor, sonra düzeltiyor: 18.30. Son söylenen geçerli.") },
              { n: 8, type: "abc", q: "Was soll Deniz beachten?", o: { a: "Er soll die Karten vor dem Treffen bezahlen.", b: "Er soll etwas zu essen mitbringen.", c: "Er darf keine große Tasche mitnehmen." }, a: "c", tags: ["neg", "trap"], ev: "Große Taschen darf man nicht mit in die Halle nehmen.", why: _("a tuzak: parayı sonra verebilir. Yemeği orada birlikte yiyecekler, getirmesi gerekmiyor.") }
            ] },
          { title: "Text 5", lines: [{ s: "vhs", t: "Guten Tag, hier ist die Volkshochschule Bergedorf mit einer Information für die Teilnehmerinnen und Teilnehmer des Italienischkurses am Mittwochabend. Ihr Kursleiter, Herr Conti, ist leider für zwei Wochen verhindert. Der Kurs fällt aber nicht aus: Frau Romano übernimmt die Vertretung. Allerdings findet der Unterricht in dieser Zeit nicht in Raum zwölf, sondern in Raum vierundzwanzig im zweiten Stock statt. Die Uhrzeit bleibt gleich." }],
            items: [
              { n: 9, type: "rf", q: "Die Teilnehmer haben in den nächsten zwei Wochen eine andere Lehrerin.", a: "R", tags: ["para"], ev: "Frau Romano übernimmt die Vertretung", why: _("Herr Conti iki hafta yok, yerine Frau Romano geliyor. ‘Vertretung’ = vekâlet.") },
              { n: 10, type: "abc", q: "Was ändert sich noch für die Kursteilnehmer?", o: { a: "Die Uhrzeit.", b: "Der Raum.", c: "Der Wochentag." }, a: "b", tags: ["place", "neg"], ev: "nicht in Raum zwölf, sondern in Raum vierundzwanzig", why: _("Sadece oda değişiyor: 12 yerine 24. Saat aynı kalıyor.") }
            ] }
        ]
      },
      {
        n: 2, plays: 1, type: "abc", layout: "clip",
        intro: "Sie hören nun einen Text. Sie hören den Text einmal. Dazu lösen Sie fünf Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        context: "Sie machen einen Ausflug in einen Nationalpark und nehmen an einer Führung teil.",
        clips: [{ title: "Führung", lines: [
          { s: "vogt", t: "Herzlich willkommen im Nationalpark Hohe Wälder! Ich bin Thomas Vogt, Ranger hier im Park, und ich begleite Sie heute auf unserer Wanderung. Die Tour dauert etwa zweieinhalb Stunden. Eigentlich wollten wir zum Aussichtsturm gehen, aber der ist seit dem Sturm letzte Woche gesperrt. Wir gehen deshalb stattdessen zum Gehege der Wildkatzen." },
          { s: "vogt", t: "Bevor wir losgehen, ein paar Regeln. Bitte bleiben Sie immer auf den Wegen. Im Nationalpark dürfen Sie keine Pflanzen pflücken – auch keine Pilze, obwohl jetzt im Herbst wirklich schöne wachsen. Hunde dürfen mitkommen, aber nur an der Leine." },
          { s: "vogt", t: "Zum Park selbst: Vor dreißig Jahren war das hier noch ein ganz normaler Wald, in dem Bäume gefällt und als Holz verkauft wurden. Heute lassen wir die Natur in Ruhe. Wenn ein Baum umfällt, bleibt er einfach liegen. Viele Besucher finden das unordentlich, aber im toten Holz leben tausende Insekten und Pilze." },
          { s: "vogt", t: "Unterwegs machen wir an der Waldhütte eine Pause. Dort gibt es Toiletten, aber keinen Kiosk – ich hoffe, Sie haben alle etwas zu trinken dabei. Falls nicht, können Sie hier im Besucherzentrum noch schnell Wasser kaufen." },
          { s: "vogt", t: "Und wer nach der Führung noch Lust hat: Um fünfzehn Uhr zeigen wir im Kino des Besucherzentrums einen Film über die Luchse im Park. Für Teilnehmer der Führung ist der Eintritt frei, Sie müssen nur Ihr Ticket von heute zeigen. So, und jetzt geht's los. Bitte folgen Sie mir!" }
        ] }],
        items: [
          { n: 11, q: "Heute geht die Gruppe …", o: { a: "zum Aussichtsturm.", b: "zu den Wildkatzen.", c: "zuerst zum Turm und dann zu den Wildkatzen." }, a: "b", tags: ["change", "trap"], ev: "Wir gehen deshalb stattdessen zum Gehege der Wildkatzen.", why: _("Seyir kulesi fırtınadan beri kapalı, onun yerine (‘stattdessen’) yaban kedilerine gidiyorlar.") },
          { n: 12, q: "Im Nationalpark …", o: { a: "darf man im Herbst Pilze sammeln.", b: "sind Hunde nicht erlaubt.", c: "muss man auf den Wegen bleiben." }, a: "c", tags: ["neg"], ev: "Bitte bleiben Sie immer auf den Wegen.", why: _("Mantar toplamak yasak (‘auch keine Pilze’). Köpekler tasmayla gelebilir.") },
          { n: 13, q: "Umgefallene Bäume …", o: { a: "werden im Park nicht weggeräumt.", b: "werden als Holz verkauft.", c: "sind für Besucher gefährlich." }, a: "a", tags: ["para", "trap"], ev: "Wenn ein Baum umfällt, bleibt er einfach liegen.", why: _("Devrilen ağaç olduğu yerde kalıyor. b tuzak: odun satışı 30 yıl önceydi.") },
          { n: 14, q: "An der Waldhütte …", o: { a: "kann man Wasser kaufen.", b: "gibt es Toiletten.", c: "endet die Führung." }, a: "b", tags: ["detail", "place"], ev: "Dort gibt es Toiletten, aber keinen Kiosk", why: _("Kulübede tuvalet var ama büfe yok. Su ziyaretçi merkezinde satılıyor.") },
          { n: 15, q: "Den Film über die Luchse …", o: { a: "können die Teilnehmer der Führung kostenlos sehen.", b: "beginnt schon um vierzehn Uhr.", c: "muss man vorher buchen." }, a: "a", tags: ["para"], ev: "Für Teilnehmer der Führung ist der Eintritt frei", why: _("‘Eintritt frei’ = giriş ücretsiz. Sadece bugünkü bileti göstermek yeterli. Film saat 15’te.") }
        ]
      },
      {
        n: 3, plays: 1, type: "rf", layout: "clip",
        intro: "Sie hören nun ein Gespräch. Sie hören das Gespräch einmal. Dazu lösen Sie sieben Aufgaben. Wählen Sie: Sind die Aussagen richtig oder falsch?",
        context: "Sie sitzen in einem Café und hören, wie sich zwei Bekannte unterhalten.",
        clips: [{ title: "Gespräch", lines: [
          { s: "tobias", t: "Clara! Lange nicht gesehen. Setz dich doch zu mir!" },
          { s: "clara", t: "Hallo Tobias! Gern, ich habe eine halbe Stunde Zeit, dann muss ich zur Chorprobe." },
          { s: "tobias", t: "Chorprobe? Seit wann singst du denn?" },
          { s: "clara", t: "Seit dem Frühling. Eine Kollegin hat mich einfach mal mitgenommen. Ich dachte eigentlich, ich kann gar nicht singen, aber der Chorleiter sagt, das kann jeder lernen. Und es macht so viel Spaß!" },
          { s: "tobias", t: "Toll. Tretet ihr auch auf?" },
          { s: "clara", t: "Ja, im Dezember haben wir ein Konzert in der Marienkirche. Ich bin jetzt schon total aufgeregt. Du kommst doch, oder?" },
          { s: "tobias", t: "Im Dezember bin ich bestimmt noch hier, ja. Aber im Frühling ziehen Jule und ich aufs Land. Wir haben ein altes Bauernhaus gekauft, in einem Dorf etwa vierzig Kilometer von hier." },
          { s: "clara", t: "Was? Ihr wolltet doch immer in der Stadt bleiben!" },
          { s: "tobias", t: "Ja, das stimmt. Aber die Mieten sind hier so gestiegen. Für das Geld, das wir jetzt für unsere Dreizimmerwohnung zahlen, haben wir dort ein ganzes Haus mit Garten." },
          { s: "clara", t: "Und deine Arbeit? Dein Büro ist doch im Zentrum." },
          { s: "tobias", t: "Ich kann drei Tage pro Woche von zu Hause arbeiten. An den anderen Tagen fahre ich mit dem Zug, das dauert nur fünfunddreißig Minuten. Für Jule ist es schwieriger, sie ist Krankenpflegerin und muss jeden Tag in die Klinik. Sie überlegt, ob sie im Krankenhaus in der Kreisstadt anfängt." },
          { s: "clara", t: "Und ist das Haus schon fertig?" },
          { s: "tobias", t: "Überhaupt nicht! Das Dach ist neu, aber Küche und Bad müssen wir noch komplett machen. Ich verbringe jedes Wochenende auf der Baustelle. Mein Vater hilft mir, er war früher Elektriker." },
          { s: "clara", t: "Wenn ihr Hilfe braucht, sag Bescheid. Handwerklich bin ich leider eine Katastrophe, aber ich kann euch gern mal etwas Leckeres kochen." },
          { s: "tobias", t: "Das Angebot nehme ich an! Und zu deinem Konzert komme ich auf jeden Fall – schick mir einfach noch das genaue Datum." },
          { s: "clara", t: "Mache ich. Oh, schon so spät – ich muss los!" }
        ] }],
        items: [
          { n: 16, q: "Clara singt schon seit mehreren Jahren in einem Chor.", a: "F", tags: ["time"], ev: "Seit dem Frühling.", why: _("Koroya bu baharda başlamış, yıllardır değil.") },
          { n: 17, q: "Clara ist durch eine Kollegin zum Chor gekommen.", a: "R", tags: ["para"], ev: "Eine Kollegin hat mich einfach mal mitgenommen.", why: _("Bir iş arkadaşı onu koroya götürmüş.") },
          { n: 18, q: "Tobias kann im Dezember nicht zu Claras Konzert kommen.", a: "F", tags: ["trap", "time"], ev: "Im Dezember bin ich bestimmt noch hier, ja. … Und zu deinem Konzert komme ich auf jeden Fall", why: _("Taşınma baharda. Aralıkta burada ve konsere kesin geliyor.") },
          { n: 19, q: "Tobias und Jule ziehen aufs Land, weil das Wohnen in der Stadt zu teuer geworden ist.", a: "R", tags: ["para"], ev: "Aber die Mieten sind hier so gestiegen.", why: _("Kiralar çok arttığı için köye taşınıyorlar.") },
          { n: 20, q: "Tobias muss nach dem Umzug jeden Tag mit dem Zug ins Büro fahren.", a: "F", tags: ["detail"], ev: "Ich kann drei Tage pro Woche von zu Hause arbeiten.", why: _("Haftada üç gün evden çalışıyor. Her gün işe gitmesi gereken Jule.") },
          { n: 21, q: "Das Haus ist schon fertig renoviert.", a: "F", tags: ["neg"], ev: "Überhaupt nicht! Das Dach ist neu, aber Küche und Bad müssen wir noch komplett machen.", why: _("Sadece çatı yeni. Mutfak ve banyo daha yapılacak.") },
          { n: 22, q: "Clara bietet an, für Tobias und Jule zu kochen.", a: "R", tags: ["para", "trap"], ev: "aber ich kann euch gern mal etwas Leckeres kochen", why: _("Tadilatta yardım edemiyor ama onlara yemek yapmayı teklif ediyor.") }
        ]
      },
      {
        n: 4, plays: 2, type: "who", layout: "clip",
        intro: "Sie hören nun eine Diskussion. Sie hören die Diskussion zweimal. Dazu lösen Sie acht Aufgaben. Ordnen Sie die Aussagen zu: Wer sagt was?",
        context: "Der Moderator der Radiosendung „Gesellschaft im Gespräch“ diskutiert mit Petra Lang, Leiterin einer Freiwilligenagentur, und dem Studenten Daniel Kessler, Mitglied der Freiwilligen Feuerwehr, über das Thema „Ehrenamt: Wer hilft heute noch freiwillig?“.",
        who: { a: "Moderator", b: "Petra Lang", c: "Daniel Kessler" },
        example: { q: "Ich bin seit meinem vierzehnten Lebensjahr bei der Feuerwehr.", a: "c" },
        clips: [{ title: "Diskussion", lines: [
          { s: "mod", t: "Guten Abend und herzlich willkommen zu „Gesellschaft im Gespräch“. Rund ein Drittel der Menschen in Deutschland arbeitet ehrenamtlich – im Sportverein, in der Nachbarschaftshilfe oder bei der Feuerwehr. Trotzdem suchen viele Vereine dringend Helfer. Darüber spreche ich heute mit Petra Lang, sie leitet die Freiwilligenagentur in Bremen, und mit Daniel Kessler, Student und Mitglied der Freiwilligen Feuerwehr. Frau Lang, wie ist die Situation?" },
          { s: "petra", t: "Die Zahl der Freiwilligen ist eigentlich gar nicht gesunken. Aber die Menschen engagieren sich heute anders. Früher war man dreißig Jahre im selben Verein. Heute machen viele lieber ein paar Monate bei einem Projekt mit und dann vielleicht bei einem anderen. Für Vereine, die jemanden für jeden Dienstagabend brauchen, ist das natürlich schwierig." },
          { s: "mod", t: "Herr Kessler, Sie sind seit vielen Jahren bei der Feuerwehr. Wie sind Sie dazu gekommen?" },
          { s: "daniel", t: "Ich bin mit vierzehn zur Jugendfeuerwehr gegangen, weil mein bester Freund dort war. Ehrlich gesagt wollte ich am Anfang vor allem mit dem großen roten Auto fahren. Heute ist es für mich viel mehr: Wenn nachts der Alarm kommt, weiß ich, dass Menschen auf uns warten." },
          { s: "mod", t: "Das stelle ich mir anstrengend vor – nachts aufstehen und am nächsten Morgen in die Uni." },
          { s: "daniel", t: "Ja, das ist manchmal hart. Und nicht alle Professoren haben Verständnis, wenn man nach einem Einsatz eine Prüfung verpasst. Ich fände es gut, wenn die Hochschulen das Ehrenamt offiziell anerkennen würden, zum Beispiel mit Punkten fürs Studium." },
          { s: "petra", t: "Das müssen die Hochschulen selbst entscheiden. Wir merken bei unserer Arbeit etwas anderes: Viele Menschen würden gern helfen, wissen aber nicht, wo. Deshalb haben wir eine App entwickelt. Dort findet man passende Angebote – je nachdem, was man gern macht und wie viel Zeit man hat." },
          { s: "mod", t: "Ich muss gestehen, ich selbst habe mich nie ehrenamtlich engagiert. Ich hatte immer das Gefühl, dass mir die Zeit dafür fehlt." },
          { s: "petra", t: "Das hören wir sehr oft. Aber schon zwei Stunden im Monat sind eine große Hilfe. Man kann zum Beispiel einem Kind beim Lesen helfen oder mit einer älteren Dame spazieren gehen." },
          { s: "mod", t: "Sollte der Staat das Ehrenamt stärker unterstützen?" },
          { s: "daniel", t: "Unbedingt. Bei uns in der Feuerwache sind die Fahrzeuge zwanzig Jahre alt, und für neue hat die Gemeinde kein Geld. Wir sammeln jetzt selbst Spenden – das kann doch nicht die Lösung sein." },
          { s: "petra", t: "Ich sehe das etwas anders. Geld ist wichtig, aber noch wichtiger ist Anerkennung. Ein Dankeschön vom Bürgermeister oder ein kostenloser Eintritt ins Schwimmbad – solche kleinen Dinge motivieren oft mehr, als man denkt." },
          { s: "mod", t: "Vielen Dank Ihnen beiden. Und vielleicht probiere ich diese App ja demnächst selbst einmal aus." }
        ] }],
        items: [
          { n: 23, q: "Viele Menschen engagieren sich heute lieber nur für kurze Zeit.", a: "b", tags: ["who", "para"], ev: "Heute machen viele lieber ein paar Monate bei einem Projekt mit", why: _("Petra Lang: insanlar artık otuz yıl değil, birkaç ay bir projede çalışmayı tercih ediyor.") },
          { n: 24, q: "Am Anfang hat mich vor allem das Feuerwehrauto interessiert.", a: "c", tags: ["who", "para"], ev: "wollte ich am Anfang vor allem mit dem großen roten Auto fahren", why: _("Daniel: başta sadece büyük kırmızı araca binmek istiyordu.") },
          { n: 25, q: "Die Hochschulen sollten freiwillige Arbeit anerkennen.", a: "c", tags: ["who", "trap"], ev: "Ich fände es gut, wenn die Hochschulen das Ehrenamt offiziell anerkennen würden", why: _("Bunu Daniel öneriyor. Petra ‘buna üniversiteler karar verir’ deyip konuyu değiştiriyor.") },
          { n: 26, q: "Wir haben ein Programm fürs Handy entwickelt, mit dem man passende Angebote findet.", a: "b", tags: ["who", "para"], ev: "Deshalb haben wir eine App entwickelt.", why: _("Petra'nın ajansı bir uygulama geliştirmiş. Sunucu sadece sonunda onu denemek istiyor.") },
          { n: 27, q: "Ich hatte selbst noch nie ein Ehrenamt.", a: "a", tags: ["who"], ev: "ich selbst habe mich nie ehrenamtlich engagiert", why: _("Sunucu kendisi için söylüyor (‘ich selbst’).") },
          { n: 28, q: "Auch mit wenig Zeit kann man anderen schon helfen.", a: "b", tags: ["who", "para"], ev: "Aber schon zwei Stunden im Monat sind eine große Hilfe.", why: _("Petra: ayda iki saat bile büyük yardım.") },
          { n: 29, q: "In unserem Ort fehlt das Geld für neue Fahrzeuge.", a: "c", tags: ["who", "para"], ev: "für neue hat die Gemeinde kein Geld", why: _("Daniel: araçlar yirmi yaşında, belediyenin yenisi için parası yok.") },
          { n: 30, q: "Ich will das Angebot vielleicht bald selbst testen.", a: "a", tags: ["who"], ev: "vielleicht probiere ich diese App ja demnächst selbst einmal aus", why: _("Sunucunun kapanış cümlesi: uygulamayı yakında kendisi deneyebilir.") }
        ]
      }
    ]
  },

  /* ======================= SCHREIBEN ======================= */
  schreiben: {
    minutes: 60,
    tasks: [
      { n: 1, kind: "text", minutes: 20, words: 80, points: 40, register: "informell", rubric: [{ k: "erfuellung", name: "Erfüllung", tr: _("Görev: tüm içerik noktaları, metin türü, hitap, uzunluk"), steps: [10, 7.5, 5, 2.5, 0] }, { k: "kohaerenz", name: "Kohärenz", tr: _("Bağlantı: düzen ve bağlaçlar"), steps: [10, 7.5, 5, 2.5, 0] }, { k: "wortschatz", name: "Wortschatz", tr: _("Kelime çeşitliliği ve doğruluğu"), steps: [10, 7.5, 5, 2.5, 0] }, { k: "strukturen", name: "Strukturen", tr: _("Gramer: cümle yapısı, fiil yeri, çekimler"), steps: [10, 7.5, 5, 2.5, 0] }], zeroIf: "erfuellung", labels: ["A", "B", "C", "D", "E"],
        situation: "Sie haben am letzten Wochenende einen Kochkurs gemacht. Ihr Freund Max kocht auch sehr gern.",
        prompt: "Schreiben Sie Max eine E-Mail.",
        points_list: ["Beschreiben Sie: Was haben Sie im Kurs gemacht?", "Begründen Sie: Warum sollte Max auch einmal so einen Kurs besuchen?", "Machen Sie einen Vorschlag für einen gemeinsamen Kochabend."],
        hint: "Schreiben Sie etwas zu allen drei Punkten. Achten Sie auf den Textaufbau (Anrede, Einleitung, Reihenfolge der Inhaltspunkte, Schluss).",
        checks: [{ re: "^\\s*(liebe|lieber|hallo|hi)\\b", t: _("Samimi hitap (Lieber Max / Hallo Max)") }, { re: "(grüße|grüß|bis bald|tschüss)", t: _("Kapanış (Viele Grüße / Bis bald)") }, { re: "\\b(weil|dass|wenn|obwohl|deshalb|deswegen|trotzdem|außerdem|denn)\\b", t: _("Bağlaç (weil, dass, deshalb, trotzdem…)") }, { re: "\\b(könnten|würde|wäre|hätte|wollen wir|lass uns|vielleicht)\\b", t: _("Öneri ifadesi (Wollen wir …? / Könnten wir …?)") }] },
      { n: 2, kind: "text", minutes: 25, words: 80, points: 40, register: "Meinung", rubric: [{ k: "erfuellung", name: "Erfüllung", tr: _("Görev: tüm içerik noktaları, metin türü, hitap, uzunluk"), steps: [10, 7.5, 5, 2.5, 0] }, { k: "kohaerenz", name: "Kohärenz", tr: _("Bağlantı: düzen ve bağlaçlar"), steps: [10, 7.5, 5, 2.5, 0] }, { k: "wortschatz", name: "Wortschatz", tr: _("Kelime çeşitliliği ve doğruluğu"), steps: [10, 7.5, 5, 2.5, 0] }, { k: "strukturen", name: "Strukturen", tr: _("Gramer: cümle yapısı, fiil yeri, çekimler"), steps: [10, 7.5, 5, 2.5, 0] }], zeroIf: "erfuellung", labels: ["A", "B", "C", "D", "E"],
        situation: "Sie haben im Radio eine Diskussionssendung zum Thema „Fremdsprachen schon im Kindergarten?“ gehört. Im Online-Gästebuch der Sendung finden Sie folgende Meinung:",
        quote: { who: "Markus", text: "Kleine Kinder lernen Sprachen spielend leicht. Deshalb sollte jeder Kindergarten Englisch anbieten. Meine Tochter hat mit vier Jahren angefangen und spricht heute viel besser als ich." },
        prompt: "Schreiben Sie nun Ihre Meinung (circa 80 Wörter).",
        points_list: [],
        checks: [{ re: "(meiner meinung|ich finde|ich glaube|ich denke)", t: _("Görüş ifadesi (Meiner Meinung nach / Ich finde)") }, { re: "\\b(weil|dass|wenn|obwohl|deshalb|deswegen|trotzdem|außerdem|denn)\\b", t: _("Bağlaç (weil, dass, deshalb, trotzdem…)") }] },
      { n: 3, kind: "text", minutes: 15, words: 40, points: 20, register: "formell", rubric: [{ k: "erfuellung", name: "Erfüllung", tr: _("Görev: tüm içerik noktaları, metin türü, hitap, uzunluk"), steps: [5, 3.75, 2.5, 1.25, 0] }, { k: "kohaerenz", name: "Kohärenz", tr: _("Bağlantı: düzen ve bağlaçlar"), steps: [5, 3.75, 2.5, 1.25, 0] }, { k: "wortschatz", name: "Wortschatz", tr: _("Kelime çeşitliliği ve doğruluğu"), steps: [5, 3.75, 2.5, 1.25, 0] }, { k: "strukturen", name: "Strukturen", tr: _("Gramer: cümle yapısı, fiil yeri, çekimler"), steps: [5, 3.75, 2.5, 1.25, 0] }], zeroIf: "erfuellung", labels: ["A", "B", "C", "D", "E"],
        situation: "Ihr Vermieter, Herr Krüger, hat alle Mieterinnen und Mieter am Samstag zu einem Hoffest eingeladen. Sie können leider nicht kommen.",
        prompt: "Schreiben Sie Herrn Krüger eine E-Mail. Bedanken Sie sich für die Einladung und schreiben Sie, warum Sie nicht kommen können.",
        points_list: [],
        hint: "Schreiben Sie eine E-Mail (circa 40 Wörter). Vergessen Sie nicht die Anrede und den Gruß am Schluss.",
        checks: [{ re: "(sehr geehrter|guten tag)", t: _("Resmî hitap (Sehr geehrter Herr Krüger)") }, { re: "(mit freundlichen grüßen|freundliche grüße)", t: _("Resmî kapanış (Mit freundlichen Grüßen)") }, { re: "(danke|bedanke|dank)", t: _("Teşekkür (Vielen Dank für die Einladung)") }] }
    ]
  },

  /* ======================= SPRECHEN ======================= */
  sprechen: {
    prepMinutes: 15,
    note: _("Telaffuz değerlendirilemez. Gerçek sınavda puanın bir kısmı telaffuzdan gelir."),
    teile: [
      { n: 1, title: "Gemeinsam etwas planen", minutes: 3, mode: "chat",
        situation: "Ihre Deutschlehrerin, Frau Roth, verlässt nach vielen Jahren die Sprachschule. Sie möchten zusammen mit Ihrem Gesprächspartner / Ihrer Gesprächspartnerin eine kleine Abschiedsfeier für sie organisieren.",
        task: "Sprechen Sie über die Punkte unten, machen Sie Vorschläge und reagieren Sie auf die Vorschläge Ihres Gesprächspartners / Ihrer Gesprächspartnerin. Planen und entscheiden Sie gemeinsam, was Sie tun möchten.",
        list: ["Wann feiern?", "Wo feiern?", "Essen und Getränke?", "Geschenk?", "Wen einladen?", "Wer macht was?"],
        hint: "Wollen wir …? Ich schlage vor, … Das ist eine gute Idee, aber …",
        rubric: [{ k: "erfuellung", name: "Erfüllung", steps: [4, 3, 2, 1, 0] }, { k: "interaktion", name: "Interaktion", steps: [8, 6, 4, 2, 0] }, { k: "wortschatz", name: "Wortschatz", steps: [8, 6, 4, 2, 0] }, { k: "strukturen", name: "Strukturen", steps: [8, 6, 4, 2, 0] }] },
      { n: 2, title: "Ein Thema präsentieren", minutes: 3, mode: "solo",
        task: "Sie sollen Ihren Zuhörern ein aktuelles Thema präsentieren. Dazu finden Sie hier fünf Folien. Folgen Sie den Anweisungen.",
        slides: [
          { h: "Urlaub im eigenen Land oder im Ausland?", d: "Stellen Sie Ihr Thema vor. Erklären Sie den Inhalt und die Struktur Ihrer Präsentation." },
          { h: "Meine persönlichen Erfahrungen", d: "Berichten Sie von Ihrer Situation oder einem Erlebnis im Zusammenhang mit dem Thema." },
          { h: "Urlaub in meinem Heimatland", d: "Berichten Sie von der Situation in Ihrem Heimatland und geben Sie Beispiele." },
          { h: "Vor- und Nachteile & meine Meinung", d: "Nennen Sie die Vor- und Nachteile und sagen Sie dazu Ihre Meinung. Geben Sie auch Beispiele." },
          { h: "Abschluss & Dank", d: "Beenden Sie Ihre Präsentation und bedanken Sie sich bei den Zuhörern." }
        ],
        words: _("3 dakikalık sunum yaklaşık 250–350 kelimedir."),
        rubric: [{ k: "erfuellung", name: "Erfüllung", steps: [16, 12, 8, 4, 0] }, { k: "kohaerenz", name: "Kohärenz", steps: [8, 6, 4, 2, 0] }, { k: "wortschatz", name: "Wortschatz", steps: [8, 6, 4, 2, 0] }, { k: "strukturen", name: "Strukturen", steps: [8, 6, 4, 2, 0] }] },
      { n: 3, title: "Über ein Thema sprechen", minutes: 2, mode: "feedback", askAbout: 2,
        task: "Nach der Präsentation Ihres Partners: Geben Sie eine Rückmeldung zur Präsentation (z. B. wie Ihnen die Präsentation gefallen hat, was für Sie neu oder besonders interessant war) und stellen Sie eine Frage. Nach Ihrer Präsentation: Reagieren Sie auf die Rückmeldung und die Frage Ihres Partners.",
        partnerTopic: "Haustiere in der Familie: Sollten Kinder mit Tieren aufwachsen?",
        partnerTalk: [
          "Mein Thema heute ist „Haustiere in der Familie“. Zuerst erzähle ich von meinen eigenen Erfahrungen, dann berichte ich über die Situation in meinem Heimatland, und zum Schluss nenne ich Vor- und Nachteile und sage meine Meinung.",
          "Als ich zehn war, haben meine Eltern uns einen Hund geschenkt. Ich musste jeden Morgen vor der Schule mit ihm rausgehen, auch im Winter. Das war nicht immer lustig, aber ich habe dadurch gelernt, Verantwortung zu übernehmen.",
          "In meinem Heimatland haben viele Familien auf dem Land Tiere, zum Beispiel Katzen oder Hühner. In den Städten sind Hunde dagegen seltener, weil die Wohnungen klein sind und viele Vermieter keine Tiere erlauben.",
          "Ein großer Vorteil ist, dass Kinder mit Tieren mehr draußen sind und weniger vor dem Bildschirm sitzen. Ein Nachteil sind die Kosten, zum Beispiel für den Tierarzt. Außerdem kümmern sich am Ende oft die Eltern um das Tier. Meiner Meinung nach sollte eine Familie nur dann ein Tier kaufen, wenn alle wirklich Zeit dafür haben.",
          "Vielen Dank für Ihre Aufmerksamkeit!"
        ],
        hint: "Vielen Dank für Ihre Präsentation. Besonders interessant fand ich … Ich habe eine Frage: …",
        rubric: [{ k: "erfuellung", name: "Erfüllung", steps: [4, 3, 2, 1, 0] }, { k: "wortschatz", name: "Wortschatz", steps: [4, 3, 2, 1, 0] }, { k: "strukturen", name: "Strukturen", steps: [4, 3, 2, 1, 0] }] }
    ]
  }
});
