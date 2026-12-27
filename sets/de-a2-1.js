/* Prova · Almanca A2 · Deneme 1 — Goethe-Zertifikat A2 (yetişkin) formatında kendi alıştırma içeriği (resmi materyal değildir). */
window.PROVA_SETS = window.PROVA_SETS || [];
window.PROVA_SETS.push({
  id: "de-a2-1",
  lang: "de",
  level: "A2",
  title: _("Deneme 1"),
  exam: "Goethe-Zertifikat A2",
  note: _("Bölüm, soru sayısı ve süreler resmi sınavla aynı. Gerçek sınavda Hören Teil 2 ve 3'te resimler var; burada resimlerin yerine kısa metinler kullanıldı."),
  ui: { part: "Teil", rf: [["R", "Richtig"], ["F", "Falsch"]], jn: [["J", "Ja"], ["N", "Nein"]] },
  order: ["lesen", "hoeren", "schreiben", "sprechen"],
  scoring: { type: "groups", pass: 60, groupPass: [45, 15], groups: [["lesen", "hoeren", "schreiben"], ["sprechen"]], rule: _("Dört bölüm 25'er puan, toplam 100. Geçmek için yazılı kısımdan (okuma + dinleme + yazma) en az 45/75, konuşmadan en az 15/25 puan gerekir.") },
  ttsRate: 0.94,
  voiceTest: "Hallo! Hier ist Astrid. Am Samstag treffen wir uns am Clubhaus.",
  links: [
    { t: "Goethe-Zertifikat A2 Modellsatz (PDF)", url: "https://www.goethe.de/pro/relaunch/prf/materialien/A2/A2_Modellsatz_Erwachsene.pdf" },
    { t: "Goethe-Zertifikat A2 Übungssatz (PDF)", url: "https://www.goethe.de/pro/relaunch/prf/materialien/A2/A2_Uebungssatz_Erwachsene.pdf" }
  ],
  mods: {
    lesen: { name: "Lesen", tr: _("Okuma"), kind: "obj", max: 25, info: _("30 dakika, 4 Teil, 20 soru: gazete metni, bilgi panosu, e-posta, kişiler ve ilanlar.") },
    hoeren: { name: "Hören", tr: _("Dinleme"), kind: "obj", max: 25, info: _("Yaklaşık 30 dakika, 4 Teil, 20 soru. Teil 1 ve 4 iki kez, Teil 2 ve 3 bir kez dinlenir.") },
    schreiben: { name: "Schreiben", tr: _("Yazma"), kind: "write", max: 25, info: _("30 dakika, 2 görev: 20–30 kelimelik bir SMS ve 30–40 kelimelik yarı resmî bir e-posta.") },
    sprechen: { name: "Sprechen", tr: _("Konuşma"), kind: "speak", max: 25, info: _("Yaklaşık 15 dakika, hazırlık süresi yok: kartlarla soru sor, kendinden bahset, birlikte plan yap.") }
  },

  /* ======================= LESEN ======================= */
  lesen: {
    minutes: 30,
    parts: [
      {
        n: 1, minutes: 8, type: "abc", layout: "split",
        intro: "Sie lesen in einer Zeitung diesen Text. Wählen Sie für die Aufgaben 1 bis 5 die richtige Lösung a, b oder c.",
        texts: [{
          title: "Die Post kommt mit dem Boot",
          body: [
            "Auf der kleinen Insel Sandoog wohnen nur 64 Menschen. Autos gibt es hier nicht und auch kein Postamt. Trotzdem bekommen die Bewohner dreimal pro Woche Briefe und Pakete: von Wiebke Carstens (41). Sie ist Postbotin und fährt mit einem kleinen Boot zur Insel.",
            "Früher hat Wiebke in einem Reisebüro in Hannover gearbeitet. „Das Gehalt war gut und die Kollegen waren nett“, sagt sie. „Aber ich habe den ganzen Tag am Computer gesessen. Das wollte ich nicht mehr.“ Jeden Samstag hat sie die Anzeigen in der Zeitung gelesen, aber nichts Passendes gefunden. Dann hat ihr Onkel angerufen. Er war dreißig Jahre lang Postbote auf Sandoog und wollte aufhören. Wiebke hat sofort gesagt: „Das mache ich!“",
            "Um halb acht fährt das Boot los. Auf der Insel geht es dann mit dem Fahrrad weiter. Wiebke bringt nicht nur Post: Sie holt auch Medikamente aus der Apotheke, und bei älteren Leuten wechselt sie manchmal eine Lampe. „Viele laden mich zum Tee ein“, erzählt sie. „Leider habe ich dafür fast nie Zeit.“",
            "Im Winter ist die Arbeit nicht leicht. Kälte und Regen sind für Wiebke kein Problem, sie hat gute Kleidung. Aber bei starkem Wind muss das Boot im Hafen bleiben. Dann warten die Leute manchmal eine ganze Woche auf ihre Post.",
            "Eine Firma möchte die Pakete bald mit Drohnen auf die Insel bringen, also mit kleinen Flugzeugen ohne Pilot. Angst um ihre Arbeit hat Wiebke aber nicht. „Eine Drohne kann ein Paket bringen“, sagt sie und lacht. „Aber sie fragt nicht: Wie geht es Ihnen heute?“"
          ],
          source: "aus einer deutschen Zeitung"
        }],
        example: { q: "Auf der Insel Sandoog …", opts: [["a", "gibt es keine Autos."], ["b", "gibt es ein Postamt."], ["c", "kommt jeden Tag Post."]], a: "a" },
        items: [
          { n: 1, q: "Wiebke wollte nicht mehr im Reisebüro arbeiten, weil …", o: { a: "sie zu wenig Geld verdient hat.", b: "sie dort immer sitzen musste.", c: "die Kollegen unfreundlich waren." }, a: "b", tags: ["para", "trap"],
            ev: "Aber ich habe den ganzen Tag am Computer gesessen.", why: _("Maaş iyiydi, iş arkadaşları da kibardı. Onu rahatsız eden, bütün gün bilgisayar başında oturmaktı.") },
          { n: 2, q: "Wie hat Wiebke die neue Arbeit gefunden?", o: { a: "Durch eine Anzeige in der Zeitung.", b: "Durch einen Kollegen in Hannover.", c: "Durch eine Person aus ihrer Familie." }, a: "c", tags: ["para", "who"],
            ev: "Dann hat ihr Onkel angerufen.", why: _("İlanlarda uygun bir şey bulamadı. İşi, bırakmak isteyen dayısı sayesinde buldu.") },
          { n: 3, q: "Auf der Insel …", o: { a: "hilft Wiebke auch bei anderen Dingen.", b: "trinkt Wiebke oft Tee mit den Bewohnern.", c: "fährt Wiebke mit dem Boot von Haus zu Haus." }, a: "a", tags: ["gist", "trap"],
            ev: "Wiebke bringt nicht nur Post: Sie holt auch Medikamente aus der Apotheke", why: _("İlaç getiriyor, lamba değiştiriyor. Çaya neredeyse hiç vakti yok, adada da bisikletle dolaşıyor.") },
          { n: 4, q: "Wann bekommen die Leute keine Post?", o: { a: "Wenn es sehr kalt ist.", b: "Wenn es viel regnet.", c: "Wenn der Wind stark ist." }, a: "c", tags: ["neg", "detail"],
            ev: "Aber bei starkem Wind muss das Boot im Hafen bleiben.", why: _("Soğuk ve yağmur sorun değil. Tekne sadece sert rüzgârda limanda kalıyor.") },
          { n: 5, q: "Was denkt Wiebke über die Drohnen?", o: { a: "Sie sprechen nicht mit den Menschen.", b: "Sie nehmen ihr bald die Arbeit weg.", c: "Sie sind für Pakete nicht stark genug." }, a: "a", tags: ["opinion", "para"],
            ev: "Aber sie fragt nicht: Wie geht es Ihnen heute?", why: _("İşi için korkmuyor ve dronun paket taşıyabildiğini söylüyor. Eksik olan, insanlara hâl hatır sormak.") }
        ],
        vocab: [["die Insel", "ada"], ["der Bewohner", "sakin, oturan kişi"], ["das Gehalt", "maaş"], ["der Onkel", "amca, dayı"], ["aufhören", "bırakmak, son vermek"], ["wechseln", "değiştirmek"], ["der Hafen", "liman"], ["die Drohne", "dron"]]
      },
      {
        n: 2, minutes: 6, type: "abc", layout: "split",
        intro: "Sie lesen die Informationstafel im Rathaus. Lesen Sie die Aufgaben 6 bis 10 und den Text. In welchen Stock gehen Sie? Wählen Sie die richtige Lösung a, b oder c.",
        texts: [{
          title: "Rathaus Merzingen – Wo finden Sie was?",
          body: [
            "4. Stock: Kultur und Freizeit – Räume mieten für Feste und Kurse, Karten für das Stadttheater, Stadtarchiv (alte Fotos und Zeitungen), Liste der Sportvereine",
            "3. Stock: Arbeit und Umwelt – neue Firma anmelden, freie Stellen bei der Stadt, Mülltonnen bestellen, Tipps zum Energiesparen",
            "2. Stock: Familie und Schule – Plätze im Kindergarten, Anmeldung für die Grundschule, Hochzeiten, Papiere für Neugeborene, Spielecke",
            "1. Stock: Bürgerbüro – Pass und Ausweis, Wohnung an- und abmelden, Führerschein, Anmeldung von Hunden",
            "Erdgeschoss: Information, Kasse, Fundbüro, Fotoautomat, Kaffeeautomat, Toiletten"
          ]
        }],
        example: { q: "Sie haben gestern im Rathaus Ihre Jacke vergessen.", opts: [["a", "Erdgeschoss"], ["b", "1. Stock"], ["c", "anderer Stock"]], a: "a" },
        items: [
          { n: 6, q: "Sie sind umgezogen und haben jetzt eine neue Adresse.", o: { a: "Erdgeschoss", b: "1. Stock", c: "anderer Stock" }, a: "b", tags: ["sign", "para"],
            ev: "Wohnung an- und abmelden", why: _("Yeni adres kaydı = Wohnung anmelden, 1. katta.") },
          { n: 7, q: "Ihre Tochter ist sechs und kommt nach dem Sommer in die erste Klasse.", o: { a: "2. Stock", b: "4. Stock", c: "anderer Stock" }, a: "a", tags: ["sign", "para"],
            ev: "Anmeldung für die Grundschule", why: _("Birinci sınıf = Grundschule. Okul kaydı 2. katta. 4. kattaki ‘Kurse’ salon kiralamakla ilgili.") },
          { n: 8, q: "Sie werden fünfzig und suchen einen Ort für Ihre Geburtstagsfeier.", o: { a: "1. Stock", b: "2. Stock", c: "anderer Stock" }, a: "c", tags: ["sign", "trap"],
            ev: "Räume mieten für Feste und Kurse", why: _("Kutlama için salon kiralama 4. katta. 2. katta sadece nikâh işlemleri var.") },
          { n: 9, q: "Sie möchten ein kleines Geschäft für Taschen öffnen.", o: { a: "1. Stock", b: "3. Stock", c: "anderer Stock" }, a: "b", tags: ["sign", "para"],
            ev: "neue Firma anmelden", why: _("Dükkân açmak için şirket kaydı gerekiyor: neue Firma anmelden, 3. kat.") },
          { n: 10, q: "Sie möchten wissen: Wie hat Ihre Straße vor hundert Jahren ausgesehen?", o: { a: "Erdgeschoss", b: "3. Stock", c: "anderer Stock" }, a: "c", tags: ["sign", "trap"],
            ev: "Stadtarchiv (alte Fotos und Zeitungen)", why: _("Eski fotoğraflar 4. kattaki şehir arşivinde. Zemin kattaki Fotoautomat vesikalık içindir.") }
        ],
        vocab: [["das Erdgeschoss", "zemin kat"], ["der Stock", "kat"], ["die Anmeldung", "kayıt"], ["die Mülltonne", "çöp kutusu, konteyner"], ["die Grundschule", "ilkokul"], ["der Ausweis", "kimlik"], ["der Verein", "kulüp, dernek"]]
      },
      {
        n: 3, minutes: 8, type: "abc", layout: "split",
        intro: "Sie lesen eine E-Mail. Wählen Sie für die Aufgaben 11 bis 15 die richtige Lösung a, b oder c.",
        texts: [{
          title: "E-Mail",
          body: [
            "Lieber Levin,",
            "schade, dass du am Samstag nicht bei unserem Klassentreffen warst! Ich verstehe das natürlich, der Flug aus Lissabon war einfach zu teuer. Deshalb erzähle ich dir heute, wie es war.",
            "Zuerst wollten wir uns ja in unserer alten Schule treffen. Aber dort bauen sie gerade, und alles ist laut und schmutzig. Zum Glück hat Friedhelm jetzt einen großen Garten. Er hat uns alle zu sich eingeladen. Neunzehn Leute sind gekommen!",
            "Am Anfang war es ein bisschen komisch, denn nach fünfzehn Jahren habe ich manche nicht sofort erkannt. Weißt du noch, wie still Henrike früher war? Heute arbeitet sie beim Fernsehen und hat den ganzen Abend Geschichten erzählt. Wir haben so viel gelacht! Auch Herr Obermaier, unser Mathelehrer, war da. Er hat uns unseren letzten Test mitgebracht. Meine Note war sehr schlecht, aber dieses Mal war das lustig.",
            "Zu essen hatten wir genug: Salate, Brot, Kuchen. Nur an die Getränke hat keiner gedacht! Also bin ich schnell mit dem Fahrrad zur Tankstelle gefahren und habe Saft und Wasser geholt.",
            "Nächstes Jahr wollen wir uns wieder treffen, aber dann für ein ganzes Wochenende. Friedhelm hat schon ein schönes Haus an einem See gefunden. Nur das Datum ist noch offen. Uns passt der Juni gut, aber wann kannst du? Dann musst du dabei sein! Schreib mir bitte bis Freitag, dann kann Friedhelm das Haus reservieren.",
            "Die Fotos vom Samstag schicke ich dir morgen.",
            "Liebe Grüße",
            "Dörte"
          ]
        }],
        items: [
          { n: 11, q: "Levin war nicht beim Klassentreffen, weil …", o: { a: "er den Termin vergessen hat.", b: "die Reise zu viel gekostet hat.", c: "er keinen Flug mehr bekommen hat." }, a: "b", tags: ["para", "trap"],
            ev: "der Flug aus Lissabon war einfach zu teuer", why: _("Uçuş vardı ama çok pahalıydı (zu teuer = zu viel gekostet).") },
          { n: 12, q: "Wo war das Klassentreffen?", o: { a: "Bei einem früheren Mitschüler zu Hause.", b: "In der alten Schule.", c: "In einem Haus am See." }, a: "a", tags: ["place", "trap"],
            ev: "Zum Glück hat Friedhelm jetzt einen großen Garten. Er hat uns alle zu sich eingeladen.", why: _("Okulda inşaat var, göl evi gelecek yıl için. Bu yıl Friedhelm herkesi kendi evine çağırdı.") },
          { n: 13, q: "Henrike …", o: { a: "arbeitet jetzt als Lehrerin.", b: "hat am Samstag nur wenig gesprochen.", c: "ist heute ganz anders als früher." }, a: "c", tags: ["change", "para"],
            ev: "Weißt du noch, wie still Henrike früher war? Heute arbeitet sie beim Fernsehen und hat den ganzen Abend Geschichten erzählt.", why: _("Eskiden sessizdi, şimdi bütün akşam hikâye anlatıyor: yani çok değişmiş.") },
          { n: 14, q: "Was hat Dörte noch gekauft?", o: { a: "Etwas zu essen.", b: "Etwas zu trinken.", c: "Etwas für das Fahrrad." }, a: "b", tags: ["para", "trap"],
            ev: "habe Saft und Wasser geholt", why: _("Yemek yeterliydi. Benzinliğe bisikletle gidip meyve suyu ve su aldı.") },
          { n: 15, q: "Levin soll Dörte schreiben, …", o: { a: "welches Haus ihm gefällt.", b: "ob er Fotos vom Samstag möchte.", c: "wann er nächstes Jahr Zeit hat." }, a: "c", tags: ["gist", "time"],
            ev: "Uns passt der Juni gut, aber wann kannst du?", why: _("Ev bulunmuş, fotoğrafları Dörte zaten gönderecek. Açık olan tek şey tarih.") }
        ],
        vocab: [["das Klassentreffen", "eski sınıf arkadaşları buluşması"], ["still", "sessiz"], ["erkennen", "tanımak"], ["die Note", "not (okul)"], ["die Tankstelle", "benzin istasyonu"], ["passen", "uymak, uygun olmak"], ["reservieren", "ayırtmak"]]
      },
      {
        n: 4, minutes: 8, type: "match", layout: "ads", zero: "X",
        intro: "Sechs Personen suchen im Internet ein Geschenk. Lesen Sie die Aufgaben 16 bis 20 und die Anzeigen a bis f. Welche Anzeige passt zu welcher Person? Für eine Aufgabe gibt es keine Lösung. Wählen Sie hier X. Die Anzeige aus dem Beispiel können Sie nicht mehr wählen.",
        ads: [
          { k: "a", title: "www.drauf-damit.de", body: "Wir drucken Ihr Foto oder Ihren Text auf Tassen, T-Shirts und Kissen. Schicken Sie uns einfach Ihr Bild! Nach drei bis fünf Tagen kommt das Paket zu Ihnen. Wir liefern nur in Deutschland." },
          { k: "b", title: "www.korb-und-kaese.de", body: "Käse, Wurst, Wein und Schokolade aus der Region: Sie wählen aus, wir packen alles in einen schönen Korb. Bitte holen Sie den Korb in unserem Laden in Kassel ab. Wir verschicken keine Pakete." },
          { k: "c", title: "www.ein-schoener-tag.de", body: "Schenken Sie ein Erlebnis: eine Massage, einen Flug im Ballon oder ein Essen zu zweit. Sie bezahlen online und bekommen den Gutschein sofort per E-Mail. Dann nur noch ausdrucken – fertig!" },
          { k: "d", title: "www.holz-und-hase.de", body: "Autos, Puppenhäuser und Tiere aus Holz für Kinder ab einem Jahr. Wir packen Ihr Geschenk bunt ein und schicken es direkt zum Kind, auch in andere Länder in Europa." },
          { k: "e", title: "www.zweites-leben-buch.de", body: "Alte und seltene Bücher von 1900 bis 1990: Romane, Kinderbücher, Kochbücher. Sie finden Ihr Buch nicht in unserer Liste? Schreiben Sie uns, wir suchen es für Sie." },
          { k: "f", title: "www.werkstatt-bunt.de", body: "Kerzen, Seife oder Schmuck: Bei uns lernen Sie, wie es geht, und nehmen Ihr Ergebnis gleich mit nach Hause. Jeden Samstag von 14 bis 17 Uhr in Erfurt, 24 Euro mit Material." }
        ],
        example: { q: "Lieselotte möchte ihrem Opa ein Kochbuch aus den Sechzigerjahren schenken. In normalen Geschäften gibt es das nicht mehr.", a: "e" },
        items: [
          { n: 16, q: "Torben ist morgen früh zum Geburtstag eingeladen. Er hat noch nichts und kann heute nicht mehr aus dem Haus gehen.", a: "c", tags: ["match", "time"],
            ev: "Sie bezahlen online und bekommen den Gutschein sofort per E-Mail.", why: _("Yarın sabaha yetişen ve evden çıkmadan alınabilen tek hediye: hemen e-postayla gelen kupon.") },
          { n: 17, q: "Mirjana möchte ihrer besten Freundin etwas schenken, was sie mit ihren eigenen Händen gemacht hat.", a: "f", tags: ["match", "para"],
            ev: "Bei uns lernen Sie, wie es geht, und nehmen Ihr Ergebnis gleich mit nach Hause.", why: _("Kendi elleriyle yapmak istiyor. Atölyede mum, sabun ya da takı yapmayı öğreniyor.") },
          { n: 18, q: "Herr und Frau Osterloh wohnen in Kiel. Ihr kleiner Neffe in Österreich wird zwei und spielt gern.", a: "d", tags: ["match"],
            ev: "schicken es direkt zum Kind, auch in andere Länder in Europa", why: _("Bir yaşından büyükler için oyuncak ve Avusturya'ya da gönderim var: iki şart da tutuyor.") },
          { n: 19, q: "Gregors Mutter in Bremen ist krank. Er möchte ihr ein Paket mit leckeren Sachen zum Essen schicken lassen.", a: "X", tags: ["zero", "trap"],
            ev: "Wir verschicken keine Pakete.", why: _("b'de yiyecek var ama sepeti Kassel'deki dükkândan almak gerekiyor, paket gönderilmiyor. Uyan ilan yok: X.") },
          { n: 20, q: "Swantje hat ein schönes Bild von ihren Kindern. Swantjes Oma in Köln soll es jeden Morgen beim Frühstück sehen.", a: "a", tags: ["match", "para"],
            ev: "Wir drucken Ihr Foto oder Ihren Text auf Tassen", why: _("Kahvaltıda her gün görülecek bir fotoğraf: kupaya baskı. Köln Almanya'da, teslimat da var.") }
        ],
        vocab: [["das Kissen", "yastık"], ["der Korb", "sepet"], ["der Gutschein", "hediye kuponu"], ["das Erlebnis", "yaşantı, deneyim"], ["ausdrucken", "yazıcıdan çıkarmak"], ["selten", "nadir"], ["die Seife", "sabun"], ["der Schmuck", "takı"], ["der Neffe", "erkek yeğen"]]
      }
    ]
  },

  /* ======================= HÖREN ======================= */
  hoeren: {
    minutes: 30,
    speakers: {
      ulla: { name: "Ulla Kröger", g: "f" },
      ans: { name: "Ansage", g: "m" },
      radio: { name: "Radio", g: "f2" },
      enno: { name: "Enno", g: "m2" },
      naeh: { name: "Schneiderei", g: "f" },
      astrid: { name: "Astrid", g: "f" },
      rainer: { name: "Rainer", g: "m" },
      f: { name: "Frau", g: "f" },
      m: { name: "Mann", g: "m" },
      mod: { name: "Moderator", g: "m" },
      nuss: { name: "Theresa Nussbaum", g: "f" }
    },
    parts: [
      {
        n: 1, plays: 2, type: "abc", layout: "clips",
        intro: "Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Wählen Sie für die Aufgaben 1 bis 5 die richtige Lösung a, b oder c.",
        clips: [
          { title: "Text 1", lines: [{ s: "ulla", t: "Guten Tag, Herr Petri, hier ist Ulla Kröger, Ihre Nachbarin von unten. Morgen kommen die Handwerker. Wir bekommen im ganzen Haus neue Fenster. Sie müssen nicht zu Hause bleiben, Sie arbeiten ja. Aber die Leute müssen natürlich in Ihre Wohnung. Bringen Sie mir doch heute Abend Ihren Schlüssel. Bei der Firma habe ich schon angerufen. Bis später!" }],
            items: [{ n: 1, q: "Was soll Herr Petri tun?", o: { a: "Seinen Schlüssel abgeben.", b: "Zu Hause warten.", c: "Die Firma anrufen." }, a: "a", tags: ["para", "neg"],
              ev: "Bringen Sie mir doch heute Abend Ihren Schlüssel.", why: _("Evde beklemesine gerek yok, firmayı da komşu aramış. Ondan istenen, anahtarı getirmesi.") }] },
          { title: "Text 2", lines: [{ s: "ans", t: "Liebe Besucherinnen und Besucher, willkommen im Tierpark! Unser kleiner Elefant ist erst drei Wochen alt und braucht viel Ruhe. Das Elefantenhaus bleibt deshalb heute geschlossen. Die Affen bekommen wie immer um elf Uhr ihr Essen. Und noch eine Änderung: Unsere Pinguine gehen heute nicht um vierzehn Uhr spazieren, sondern erst um fünfzehn Uhr dreißig. Viel Spaß bei uns!" }],
            items: [{ n: 2, q: "Wann beginnt der Spaziergang der Pinguine?", o: { a: "Um 11.00 Uhr.", b: "Um 14.00 Uhr.", c: "Um 15.30 Uhr." }, a: "c", tags: ["time", "change"],
              ev: "nicht um vierzehn Uhr spazieren, sondern erst um fünfzehn Uhr dreißig", why: _("14.00 iptal, yeni saat 15.30 (nicht … sondern erst). 11.00 maymunların yemek saati.") }] },
          { title: "Text 3", lines: [{ s: "radio", t: "Und hier unser Tipp für alle, die gern alte Sachen kaufen: Am Sonntag ist wieder Flohmarkt in Nordheim! Vor der Kirche war im letzten Jahr nicht genug Platz für alle Tische. Deshalb findet der Markt jetzt direkt am Fluss statt. Mit dem Auto parken Sie am besten an der Sporthalle, von dort sind es nur fünf Minuten zu Fuß." }],
            items: [{ n: 3, q: "Wo ist der Flohmarkt am Sonntag?", o: { a: "Vor der Kirche.", b: "Am Fluss.", c: "An der Sporthalle." }, a: "b", tags: ["place", "change"],
              ev: "Deshalb findet der Markt jetzt direkt am Fluss statt.", why: _("Kilisenin önü geçen yılın yeri, spor salonu ise park yeri. Pazar bu yıl nehir kenarında.") }] },
          { title: "Text 4", lines: [{ s: "enno", t: "Hallo Fatma, hier ist Enno. Dein Zelt war super, wir hatten ein tolles Wochenende! Eigentlich wollte ich es dir heute bringen. Aber am Sonntag hat es stark geregnet, und das Zelt ist noch ganz nass. Kaputt ist es zum Glück nicht. Kann ich am Donnerstag zu dir kommen? Dann ist es wieder trocken. Vielleicht kaufe ich mir auch bald eins. Tschüss!" }],
            items: [{ n: 4, q: "Warum ruft Enno an?", o: { a: "Er will das Zelt später zurückgeben.", b: "Er hat das Zelt kaputt gemacht.", c: "Er will das Zelt von Fatma kaufen." }, a: "a", tags: ["gist", "trap"],
              ev: "Eigentlich wollte ich es dir heute bringen.", why: _("Çadır sağlam ama ıslak, o yüzden bugün değil perşembe getirecek. Satın alma sadece kendisi için bir düşünce.") }] },
          { title: "Text 5", lines: [{ s: "naeh", t: "Guten Tag, Frau Winterberg, hier ist die Schneiderei Faden. Ihr Mantel ist fertig. Ich habe Ihnen ja gesagt, das kostet achtzehn Euro. Leider war es mehr Arbeit, jetzt sind es fünfundzwanzig. Ihr Kleid mache ich nächste Woche, dafür bezahlen Sie dann zweiunddreißig Euro. Wir sind heute bis achtzehn Uhr da. Auf Wiederhören!" }],
            items: [{ n: 5, q: "Wie viel muss Frau Winterberg für den Mantel bezahlen?", o: { a: "18 Euro.", b: "25 Euro.", c: "32 Euro." }, a: "b", tags: ["detail", "change"],
              ev: "Leider war es mehr Arbeit, jetzt sind es fünfundzwanzig.", why: _("18 € ilk söylenen fiyat, 32 € elbise için. Palto artık 25 €.") }] }
        ],
        vocab: [["der Handwerker", "usta, tamirci"], ["der Affe", "maymun"], ["der Flohmarkt", "bit pazarı"], ["stattfinden", "gerçekleşmek, yapılmak"], ["das Zelt", "çadır"], ["nass", "ıslak"], ["trocken", "kuru"], ["die Schneiderei", "terzi dükkânı"], ["der Mantel", "palto"]]
      },
      {
        n: 2, plays: 1, type: "list", layout: "clip",
        intro: "Sie hören ein Gespräch. Sie hören den Text einmal. Was machen die Personen am Samstag? Wählen Sie für die Aufgaben 6 bis 10 die passende Lösung aus a bis i. Wählen Sie jeden Buchstaben nur einmal. Lesen Sie jetzt die Aufgaben und die Liste.",
        context: "Astrid und Rainer sind Mitglieder in einem Ruderclub. Am Samstag räumen alle zusammen das Clubhaus auf.",
        list: { title: "Was macht die Person?", items: [["a", "Fenster putzen"], ["b", "den Rasen mähen"], ["c", "Kuchen backen"], ["d", "die Boote waschen"], ["e", "die Tür streichen"], ["f", "den Müll wegbringen"], ["g", "grillen"], ["h", "eine Lampe reparieren"], ["i", "Fotos machen"]] },
        example: { q: "Detlef", a: "a" },
        clips: [{ title: "Gespräch", lines: [
          { s: "astrid", t: "Hallo Rainer! Am Samstag räumen wir doch das Clubhaus auf. Weißt du schon, wer was macht?" },
          { s: "rainer", t: "Ja, fast. Detlef kümmert sich um die Fenster. Die sind ja furchtbar schmutzig." },
          { s: "astrid", t: "Sehr gut. Und Merle? Letztes Jahr hat sie den Rasen gemäht." },
          { s: "rainer", t: "Das geht dieses Mal nicht, ihr Fuß tut noch weh. Aber sie bringt uns etwas Süßes aus ihrem Ofen mit." },
          { s: "astrid", t: "Lecker! Dann muss jemand anders das Gras schneiden. Vielleicht Jannis?" },
          { s: "rainer", t: "Jannis wollte eigentlich die Boote waschen. Aber ich habe ihn heute gefragt, und er mäht jetzt doch lieber den Rasen." },
          { s: "astrid", t: "Prima. Die alte Tür am Eingang sieht auch schlimm aus. Sie braucht neue Farbe." },
          { s: "rainer", t: "Das macht Frau Thielemann. Sie hat noch ein schönes Blau zu Hause." },
          { s: "astrid", t: "Toll. Und die Lampe in der Küche ist kaputt." },
          { s: "rainer", t: "Nein, nein, die habe ich gestern schon repariert." },
          { s: "astrid", t: "Ah, danke! Und was machen wir mit den alten Stühlen und den vielen leeren Kartons?" },
          { s: "rainer", t: "Tuncay hat ein großes Auto. Er lädt alles ein und fährt damit zum Recyclinghof." },
          { s: "astrid", t: "Dann fehlt nur noch Beate. Sie grillt doch so gern!" },
          { s: "rainer", t: "Ja, aber gegrillt wird erst beim Sommerfest. Am Samstag macht Beate die Boote sauber. Das hat sie mir versprochen." },
          { s: "astrid", t: "Gut. Und ich fotografiere wieder alles für unsere Internetseite." },
          { s: "rainer", t: "Sehr gern! Dann bis Samstag um neun." }
        ] }],
        items: [
          { n: 6, q: "Merle", a: "c", tags: ["para", "change"], ev: "Aber sie bringt uns etwas Süßes aus ihrem Ofen mit.", why: _("Çimi geçen yıl biçmişti, bu yıl ayağı ağrıyor. ‘Fırınından tatlı bir şey’ = kek pişiriyor.") },
          { n: 7, q: "Jannis", a: "b", tags: ["change", "trap"], ev: "er mäht jetzt doch lieber den Rasen", why: _("Önce tekneleri yıkamak istiyordu (eigentlich), sonra fikrini değiştirdi: çimi biçiyor.") },
          { n: 8, q: "Frau Thielemann", a: "e", tags: ["para"], ev: "Die alte Tür am Eingang sieht auch schlimm aus. Sie braucht neue Farbe. / Das macht Frau Thielemann.", why: _("Kapıya yeni boya gerekiyor, bunu evinde mavi boyası olan Bayan Thielemann yapıyor.") },
          { n: 9, q: "Tuncay", a: "f", tags: ["para"], ev: "Er lädt alles ein und fährt damit zum Recyclinghof.", why: _("Eski sandalyeleri ve kartonları arabasıyla geri dönüşüm merkezine götürüyor.") },
          { n: 10, q: "Beate", a: "d", tags: ["time", "trap"], ev: "Am Samstag macht Beate die Boote sauber.", why: _("Mangal yaz şenliğinde. Cumartesi günü tekneleri temizliyor.") }
        ],
        vocab: [["der Rasen", "çim, çimenlik"], ["mähen", "biçmek"], ["streichen", "boyamak"], ["der Ofen", "fırın"], ["einladen", "yüklemek; davet etmek"], ["der Recyclinghof", "geri dönüşüm merkezi"], ["versprechen", "söz vermek"], ["sich kümmern um", "ilgilenmek"]]
      },
      {
        n: 3, plays: 1, type: "abc", layout: "clips",
        intro: "Sie hören fünf kurze Gespräche. Sie hören jeden Text einmal. Wählen Sie für die Aufgaben 11 bis 15 die richtige Lösung a, b oder c.",
        clips: [
          { title: "Gespräch 11", lines: [
              { s: "f", t: "So, der Zug fährt! Hast du alles? Auch deine Zahnbürste?" },
              { s: "m", t: "Ja, die ist hier in der Tasche." },
              { s: "f", t: "Und die Badehose? Das Hotel hat doch ein Schwimmbad." },
              { s: "m", t: "Die habe ich als Erstes eingepackt. Aber warte mal … Oh nein, das Ladekabel fürs Handy! Das ist noch neben dem Bett." },
              { s: "f", t: "Macht nichts, du kannst meins benutzen." }],
            items: [{ n: 11, q: "Was hat der Mann vergessen?", o: { a: "Das Ladekabel.", b: "Die Zahnbürste.", c: "Die Badehose." }, a: "a", tags: ["trap"],
              ev: "Oh nein, das Ladekabel fürs Handy! Das ist noch neben dem Bett.", why: _("Diş fırçası çantada, mayo ilk konan şey. Şarj kablosu evde, yatağın yanında kalmış.") }] },
          { title: "Gespräch 12", lines: [
              { s: "m", t: "Guten Tag! Wie immer nur ein bisschen kürzer?" },
              { s: "f", t: "Nein, heute möchte ich etwas Neues. Die langen Haare gefallen mir nicht mehr." },
              { s: "m", t: "Vielleicht ganz kurz, wie bei der Frau hier auf dem Foto?" },
              { s: "f", t: "Nein, das ist mir zu kurz. Bitte schneiden Sie sie bis zur Schulter." },
              { s: "m", t: "Sehr gern. Das sieht bestimmt schön aus." }],
            items: [{ n: 12, q: "Wie möchte die Frau ihre Haare?", o: { a: "Ganz kurz.", b: "Mittellang.", c: "Lang." }, a: "b", tags: ["neg", "para"],
              ev: "Bitte schneiden Sie sie bis zur Schulter.", why: _("Uzun saçı artık istemiyor, fotoğraftaki çok kısa geliyor. Omza kadar = orta boy (mittellang).") }] },
          { title: "Gespräch 13", lines: [
              { s: "f", t: "Guten Tag, wir möchten ein Tier aus Ihrem Tierheim nehmen. Meine Tochter wünscht sich einen Hund." },
              { s: "m", t: "Haben Sie denn genug Zeit für einen Hund?" },
              { s: "f", t: "Leider nicht, wir arbeiten beide. Und mein Mann ist gegen Katzen allergisch." },
              { s: "m", t: "Und Kaninchen? Diese zwei hier sind sehr lieb und brauchen nicht viel Platz." },
              { s: "f", t: "Oh, sind die süß! Ja, die nehmen wir." }],
            items: [{ n: 13, q: "Welche Tiere nimmt die Familie?", o: { a: "Hunde.", b: "Katzen.", c: "Kaninchen." }, a: "c", tags: ["neg", "trap"],
              ev: "Und Kaninchen? Diese zwei hier sind sehr lieb und brauchen nicht viel Platz. / Ja, die nehmen wir.", why: _("Köpeğe vakit yok, kocasının kedi alerjisi var. Sonunda iki tavşanı alıyorlar.") }] },
          { title: "Gespräch 14", lines: [
              { s: "f", t: "Herr Sievers, der Drucker funktioniert schon wieder nicht!" },
              { s: "m", t: "Ist vielleicht kein Papier mehr da?" },
              { s: "f", t: "Doch, ich habe gerade neues hineingelegt. Und er ist auch an." },
              { s: "m", t: "Zeigen Sie mal. Ach so, hier steht es: Schwarz ist leer. Er braucht neue Farbe." },
              { s: "f", t: "Gut, ich hole sie aus dem Schrank." }],
            items: [{ n: 14, q: "Warum funktioniert der Drucker nicht?", o: { a: "Es ist keine Farbe mehr da.", b: "Es ist kein Papier mehr da.", c: "Er ist nicht an." }, a: "a", tags: ["para", "neg"],
              ev: "Schwarz ist leer. Er braucht neue Farbe.", why: _("Kâğıt yeni konmuş (‘Doch’), yazıcı da açık. Biten siyah boya.") }] },
          { title: "Gespräch 15", lines: [
              { s: "m", t: "Fahrschule Lenz, guten Tag!" },
              { s: "f", t: "Guten Tag, hier ist Paula Reimann. Ich habe am Montag eine Fahrstunde, aber da kann ich nicht." },
              { s: "m", t: "Kein Problem. Geht es am Mittwoch um siebzehn Uhr?" },
              { s: "f", t: "Mittwochs arbeite ich leider immer bis neunzehn Uhr." },
              { s: "m", t: "Dann habe ich nur noch am Freitag etwas frei, aber schon um acht." },
              { s: "f", t: "So früh? Na gut, das nehme ich." }],
            items: [{ n: 15, q: "Wann ist die neue Fahrstunde?", o: { a: "Am Montag.", b: "Am Mittwoch.", c: "Am Freitag." }, a: "c", tags: ["time", "change"],
              ev: "Dann habe ich nur noch am Freitag etwas frei, aber schon um acht. / So früh? Na gut, das nehme ich.", why: _("Pazartesi gelemiyor, çarşamba çalışıyor. Erken bulsa da cumayı kabul ediyor.") }] }
        ],
        vocab: [["das Ladekabel", "şarj kablosu"], ["die Badehose", "mayo (erkek)"], ["die Schulter", "omuz"], ["das Tierheim", "hayvan barınağı"], ["das Kaninchen", "tavşan"], ["der Drucker", "yazıcı"], ["die Fahrstunde", "direksiyon dersi"]]
      },
      {
        n: 4, plays: 2, type: "jn", layout: "clip",
        intro: "Sie hören ein Interview. Sie hören den Text zweimal. Wählen Sie für die Aufgaben 16 bis 20 Ja oder Nein. Lesen Sie jetzt die Aufgaben.",
        example: { q: "Theresa Nussbaum repariert alte Spielsachen.", opts: [["J", "Ja"], ["N", "Nein"]], a: "J" },
        clips: [{ title: "Interview", lines: [
          { s: "mod", t: "Guten Morgen, liebe Hörerinnen und Hörer! Heute ist Theresa Nussbaum bei uns im Studio. Sie hat einen seltenen Beruf: Sie ist Puppendoktorin. Frau Nussbaum, was macht eine Puppendoktorin?" },
          { s: "nuss", t: "Guten Morgen! Ich repariere alte Puppen und Teddybären. Manchmal fehlt ein Auge oder ein Arm. Das mache ich dann neu." },
          { s: "mod", t: "Wo haben Sie das gelernt?" },
          { s: "nuss", t: "Eine Schule gibt es dafür leider nicht. Aber meine Großmutter hatte eine Werkstatt, und als Kind war ich jeden Nachmittag dort. Sie hat mir alles gezeigt." },
          { s: "mod", t: "Dann wollten Sie sicher schon immer Puppendoktorin werden?" },
          { s: "nuss", t: "Nein, gar nicht! Ich bin Krankenschwester geworden und habe acht Jahre in einem Krankenhaus gearbeitet. Erst mit dreißig habe ich die Werkstatt übernommen." },
          { s: "mod", t: "Und wer kommt zu Ihnen? Viele Kinder, oder?" },
          { s: "nuss", t: "Das denken alle! Natürlich kommen auch Kinder. Aber die meisten Kunden sind über sechzig. Sie bringen mir den Teddy, mit dem sie früher gespielt haben." },
          { s: "mod", t: "Wie lange dauert so eine Reparatur?" },
          { s: "nuss", t: "Oft nur einen Tag. Aber im Moment habe ich so viel Arbeit! Meine Kunden müssen zurzeit ungefähr zwei Monate warten." },
          { s: "mod", t: "Kann man von dieser Arbeit leben?" },
          { s: "nuss", t: "Nur mit den Reparaturen ist es schwierig. Deshalb gebe ich am Wochenende auch Kurse. Dort lernen die Leute, wie man selbst einen Teddybären macht. Das hilft mir sehr." },
          { s: "mod", t: "Und haben Sie zu Hause auch viele Puppen?" },
          { s: "nuss", t: "Nein, ich sehe ja den ganzen Tag Puppen! Nur der alte Teddy von meiner Großmutter sitzt bei mir auf dem Sofa." },
          { s: "mod", t: "Das ist schön. Vielen Dank für das Gespräch!" }
        ] }],
        items: [
          { n: 16, q: "Frau Nussbaum hat ihren Beruf an einer Schule gelernt.", a: "N", tags: ["neg"], ev: "Eine Schule gibt es dafür leider nicht.", why: _("Bunun okulu yok. Her şeyi büyükannesinin atölyesinde öğrenmiş.") },
          { n: 17, q: "Früher hat sie in einem anderen Beruf gearbeitet.", a: "J", tags: ["para", "change"], ev: "Ich bin Krankenschwester geworden und habe acht Jahre in einem Krankenhaus gearbeitet.", why: _("Atölyeyi devralmadan önce sekiz yıl hemşirelik yapmış.") },
          { n: 18, q: "Ihre Kunden sind meistens ältere Menschen.", a: "J", tags: ["para", "trap"], ev: "Aber die meisten Kunden sind über sechzig.", why: _("Çocuklar da geliyor ama müşterilerin çoğu altmış yaşın üstünde.") },
          { n: 19, q: "Zurzeit bekommen die Kunden ihre Puppen nach einem Tag zurück.", a: "N", tags: ["time", "trap"], ev: "Meine Kunden müssen zurzeit ungefähr zwei Monate warten.", why: _("Tamir çoğu zaman bir gün sürüyor ama iş çok, şu an yaklaşık iki ay bekleniyor.") },
          { n: 20, q: "Frau Nussbaum verdient auch mit Unterricht Geld.", a: "J", tags: ["para"], ev: "Deshalb gebe ich am Wochenende auch Kurse.", why: _("Sadece tamirle geçinmek zor, bu yüzden hafta sonları kurs da veriyor.") }
        ],
        vocab: [["die Puppe", "oyuncak bebek"], ["die Werkstatt", "atölye"], ["die Krankenschwester", "hemşire"], ["übernehmen", "devralmak"], ["zurzeit", "şu sıralar"], ["ungefähr", "yaklaşık"], ["die Reparatur", "tamir"]]
      }
    ]
  },

  /* ======================= SCHREIBEN ======================= */
  schreiben: {
    minutes: 30,
    tasks: [
      { n: 1, kind: "text", minutes: 12, words: 25, range: [20, 30], register: "informell",
        rubric: [{ k: "erfuellung", name: "Aufgabenerfüllung", tr: _("Görev: üç maddenin hepsi, hitap ve üslup"), steps: [5, 3.5, 2, 0.5, 0] }, { k: "sprache", name: "Sprache", tr: _("Dil: kelime ve yapı çeşitliliği, doğruluk"), steps: [5, 3.5, 2, 0.5, 0] }], zeroIf: "erfuellung", labels: ["A", "B", "C", "D", "E"],
        situation: "Sie waren gestern bei Ihrer Freundin Malin. Zu Hause merken Sie: Sie haben etwas bei ihr vergessen.",
        prompt: "Schreiben Sie Malin eine SMS.",
        points_list: ["Schreiben Sie, was Sie vergessen haben.", "Schreiben Sie, warum Sie es schnell brauchen.", "Nennen Sie einen Ort und eine Uhrzeit für ein Treffen."],
        hint: "Schreiben Sie 20–30 Wörter. Schreiben Sie zu allen drei Punkten.",
        checks: [{ re: "\\b(vergessen|liegen gelassen|liegt)\\b", t: _("Neyi unuttuğun (Ich habe … vergessen)") }, { re: "\\b(weil|denn|deshalb|brauche)\\b", t: _("Sebep (weil / denn / ich brauche …)") }, { re: "(\\d|\\buhr\\b)", t: _("Saat (um 18 Uhr)") }, { re: "\\?|\\b(treffen|kommen|komme)\\b", t: _("Buluşma önerisi (Können wir uns … treffen?)") }] },
      { n: 2, kind: "text", minutes: 18, words: 35, range: [30, 40], register: "halbformell",
        rubric: [{ k: "erfuellung", name: "Aufgabenerfüllung", tr: _("Görev: üç maddenin hepsi, hitap ve üslup"), steps: [5, 3.5, 2, 0.5, 0] }, { k: "sprache", name: "Sprache", tr: _("Dil: kelime ve yapı çeşitliliği, doğruluk"), steps: [5, 3.5, 2, 0.5, 0] }], zeroIf: "erfuellung", labels: ["A", "B", "C", "D", "E"],
        situation: "Sie machen ab Montag ein Praktikum in einer Gärtnerei. Die Chefin, Frau Rehbein, hat Ihnen eine freundliche E-Mail geschrieben und Informationen geschickt.",
        prompt: "Schreiben Sie Frau Rehbein eine E-Mail.",
        points_list: ["Bedanken Sie sich und schreiben Sie, dass Sie sich freuen.", "Informieren Sie: Sie können am Montag erst um 10 Uhr kommen. Warum?", "Fragen Sie nach der richtigen Kleidung."],
        hint: "Schreiben Sie 30–40 Wörter. Schreiben Sie zu allen drei Punkten.",
        checks: [{ re: "^\\s*(sehr geehrte|liebe|guten tag)\\s*,?\\s*frau rehbein", t: _("Hitap (Sehr geehrte Frau Rehbein / Liebe Frau Rehbein)") }, { re: "(grüße|grüßen|gruß|gruss)", t: _("Kapanış (Mit freundlichen Grüßen / Viele Grüße)") }, { re: "\\b(danke|dank|bedanke)\\b", t: _("Teşekkür (Vielen Dank für Ihre E-Mail)") }, { re: "\\b(weil|denn|deshalb|leider)\\b", t: _("Geç gelme sebebi (weil / denn …)") }, { re: "\\?", t: _("Kıyafet sorusu (Welche Kleidung brauche ich?)") }] }
    ]
  },

  /* ======================= SPRECHEN ======================= */
  sprechen: {
    prepMinutes: 0,
    talkMinutes: 15,
    note: _("Gerçek sınav genellikle iki kişiyle yapılır ve hazırlık süresi yoktur. Telaffuz 25 puanın 5'idir ama burada puanlanamaz; kalan 20 puan 25'e çevrilir."),
    teile: [
      {
        n: 1, title: "Fragen zur Person", minutes: 3, mode: "cards",
        situation: "Sie nehmen vier Karten und stellen mit diesen Karten vier Fragen. Ihr Partner / Ihre Partnerin antwortet. Dann fragt Ihr Partner / Ihre Partnerin und Sie antworten.",
        cardsTitle: "Ihre Karten:",
        cards: ["Sprachen?", "Lieblingsessen?", "Weg zur Arbeit?", "Urlaub?"],
        youDo: "Stellen Sie mit jeder Karte eine Frage.",
        hintA: "Welche Sprachen sprechen Sie? Was …? Wie …? Wohin …?",
        partnerCard: "Wohnung?",
        partnerDo: "Ask the candidate one short personal question that uses the word on your card.",
        partnerSample: "Wie groß ist Ihre Wohnung? Und was gefällt Ihnen dort am besten?",
        rubric: [{ k: "erfuellung", name: "Aufgabenerfüllung", steps: [2, 1.5, 1, 0.5, 0] }, { k: "sprache", name: "Sprache", steps: [2, 1.5, 1, 0.5, 0] }], labels: ["A", "B", "C", "D", "E"]
      },
      {
        n: 2, title: "Von sich erzählen", minutes: 3, mode: "solo",
        situation: "Sie bekommen eine Karte und erzählen etwas über Ihr Leben. Der Prüfer / Die Prüferin stellt Ihnen danach noch ein oder zwei Fragen.",
        task: "Was machen Sie mit Ihrem Handy?",
        list: ["Mit wem sprechen oder schreiben?", "Fotos und Videos?", "Einkaufen und bezahlen?", "Wann kein Handy?"],
        hint: "Ich benutze mein Handy jeden Tag … Am meisten schreibe ich … Manchmal kaufe ich … Aber beim Essen …",
        rubric: [{ k: "erfuellung", name: "Aufgabenerfüllung", steps: [4, 3, 2, 1, 0] }, { k: "sprache", name: "Sprache", steps: [4, 3, 2, 1, 0] }], labels: ["A", "B", "C", "D", "E"]
      },
      {
        n: 3, title: "Gemeinsam etwas planen", minutes: 5, mode: "chat",
        situation: "Sie und Ihr Partner / Ihre Partnerin möchten am Samstag zusammen für die Deutschprüfung lernen. Sie brauchen dafür zwei Stunden. Finden Sie einen Termin.",
        task: "Machen Sie Vorschläge, sagen Sie, wann Sie keine Zeit haben, und entscheiden Sie zusammen. In der Prüfung sehen Sie nur Ihren eigenen Kalender.",
        cal: [
          { title: "Ihr Kalender (Samstag)", body: ["8–10 Uhr: schwimmen", "10–12 Uhr: frei", "12–14 Uhr: Mittagessen bei den Eltern", "14–15 Uhr: frei", "15–17 Uhr: Fahrrad reparieren", "17–20 Uhr: frei"] },
          { title: "Partner/in (Samstag)", body: ["8–9 Uhr: frei", "9–11.30 Uhr: einkaufen", "11.30–13 Uhr: frei", "13–14.30 Uhr: Friseur", "14.30–16.30 Uhr: Oma besuchen", "16.30–19 Uhr: frei", "19–20 Uhr: Kino"] }
        ],
        partnerPrompt: "You are the candidate's partner in the speaking test Goethe-Zertifikat A2, part 3 (planning together). You two want to study two hours for the German exam on Saturday. Your calendar: 8-9 free, 9-11:30 shopping, 11:30-13 free, 13-14:30 hairdresser, 14:30-16:30 visiting grandma, 16:30-19 free, 19-20 cinema. Speak only simple German (level A2), 1 to 2 short sentences per turn. Suggest times, say why you cannot when you are busy, and agree when both are free for two hours (17-19). Never correct the candidate. Output only your turn.",
        hint: "Hast du um … Uhr Zeit? Da kann ich leider nicht, weil … Wie wäre es um …? Ja, das passt mir gut.",
        rubric: [{ k: "erfuellung", name: "Aufgabenerfüllung", steps: [4, 3, 2, 1, 0] }, { k: "sprache", name: "Sprache", steps: [4, 3, 2, 1, 0] }], labels: ["A", "B", "C", "D", "E"]
      }
    ]
  }
});
