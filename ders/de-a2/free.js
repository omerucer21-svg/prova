K({k:"free",name:"Spor, müzik ve ilgi alanları",story:"Melike işe öyle dalmış ki aylardır spor yapmıyor. Yeni meslektaşı Tobias onu voleybol kulübüne çağırıyor. Bu konuda neyle ilgilendiğini ve neyi tercih ettiğini söylemeyi öğreneceksin.",
can:["Kulüp ve sergi ilanlarını anlarsın.","Hobiler üzerine bir konuşmayı anlarsın.","İlgi alanlarını ve tercihlerini anlatırsın.","Bir kulübe bilgi soran e-posta yazarsın."],
w:`Spor kulübü|Salonun kapısında iki saha, bir sürü ayakkabı.
wandern|doğa yürüyüşü yapmak|Am Sonntag gehen wir wandern.|Pazar günü doğa yürüyüşüne gidiyoruz.
joggen|koşu yapmak|Ich gehe zweimal pro Woche joggen.|Haftada iki kez koşuya çıkarım.
trainieren|antrenman yapmak|Wir trainieren jeden Mittwoch.|Her çarşamba antrenman yapıyoruz.
die Mannschaft|takım|Die Mannschaft hat zwölf Spieler.|Takımda on iki oyuncu var.
gewinnen|kazanmak|Heute müssen wir gewinnen!|Bugün kazanmamız lazım!
das Tor|gol; kale; büyük kapı|Das Tor war in der letzten Minute.|Gol son dakikadaydı.
der Verein|dernek, kulüp|Der Verein sucht neue Leute.|Kulüp yeni insanlar arıyor.
das Mitglied|üye|Ich bin seit Mai Mitglied.|Mayıstan beri üyeyim.
das Schwimmbad|yüzme havuzu|Das Schwimmbad ist im Winter geschlossen.|Havuz kışın kapalı.
das Fitnessstudio|spor salonu|Das Fitnessstudio ist mir zu teuer.|Spor salonu bana fazla pahalı.

Müzik ve sanat|Tobias gitar çalıyor, Anna resim yapıyor.
die Ausstellung|sergi|Die Ausstellung geht bis Sonntag.|Sergi pazara kadar.
der Eintritt|giriş; giriş ücreti|Der Eintritt ist am Montag frei.|Pazartesi giriş ücretsiz.
die Eintrittskarte|giriş bileti|Die Eintrittskarte kostet acht Euro.|Giriş bileti sekiz euro.
das Instrument|çalgı|Welches Instrument spielst du?|Hangi çalgıyı çalıyorsun?
die Gitarre|gitar|Die Gitarre gehört Tobias.|Gitar Tobias'ın.
das Klavier|piyano|Das Klavier steht im Wohnzimmer.|Piyano oturma odasında.
das Lied|şarkı|Dieses Lied kenne ich nicht.|Bu şarkıyı bilmiyorum.
malen|resim yapmak (boyayla)|Meine Tochter kann sehr gut malen.|Kızım çok güzel resim yapar.
das Bild|resim|Das Bild ist von meiner Tochter.|Resmi kızım yaptı.
sammeln|toplamak, biriktirmek|Mein Opa sammelt alte Münzen. Viele Leute sammeln etwas.|Dedem eski madenî para biriktirir. Birçok kişi bir şeyler toplar.

Seviyor musun?|Sinema mı, maç mı? Oylama yapılıyor.
sich interessieren|ilgilenmek|Viele Kinder interessieren sich für Tiere.|Birçok çocuk hayvanlarla ilgilenir.
die Lust|istek, heves|Hast du Lust auf Kino?|Sinemaya var mısın?
der Spaß|eğlence|Viel Spaß heute Abend!|Bu akşam iyi eğlenceler!
langweilig|sıkıcı|Der Film war total langweilig.|Film çok sıkıcıydı.
interessant|ilginç|Das Museum ist wirklich interessant.|Müze gerçekten ilginç.
toll|harika|Das Konzert war toll!|Konser harikaydı!
lieber|tercihen, daha çok|Ich bleibe lieber zu Hause.|Evde kalmayı tercih ederim.
am liebsten|en çok (tercih)|Am liebsten höre ich Rock.|En çok rock dinlemeyi severim.
das Mal|kez, defa|Das war das erste Mal.|Bu ilk seferdi.
aufhören|bırakmak, sona ermek|Wann hört das Spiel auf? Es kann nicht vor neun aufhören.|Maç ne zaman bitiyor? Dokuzdan önce bitemez.`,
g:{title:"sich interessieren für ve lieber als",scene:"Tobias soruyor: Neye ilgi duyuyorsun?",rules:[
{h:"Fiil + sabit edat: für, auf, über, mit",p:"Bazı fiiller hep aynı edatla gider, birlikte öğren. Eşya için soru wo- ile kurulur: Wofür? Worauf? Kısa cevapta da- gelir: dafür, darauf.",t:[["sich interessieren für","-le ilgilenmek"],["sich freuen auf","(olacak) -i dört gözle beklemek"],["sich freuen über","(olan) -e sevinmek"],["warten auf, denken an","-i beklemek, -i düşünmek"],["sprechen über, sich treffen mit","-den söz etmek, -le buluşmak"]],ex:[["Wofür interessierst du dich? – Für Musik.","Neyle ilgileniyorsun? – Müzikle."],["Ich freue mich auf das Wochenende.","Hafta sonunu dört gözle bekliyorum."]],
gaps:[["Tobias interessiert sich ___ Fußball.","für",["auf","über"],"Tobias futbolla ilgileniyor.","sich interessieren für."],["Wir warten ___ den Trainer.","auf",["für","an"],"Antrenörü bekliyoruz.","warten auf."],["Ich freue mich ___ das Spiel morgen.","auf",["über","für"],"Yarınki maçı dört gözle bekliyorum.","Daha olmadı: auf."],["___ interessierst du dich?","Wofür",["Worauf","Wer"],"Neyle ilgileniyorsun?","für → wofür."],["Triffst du dich heute ___ Anna?","mit",["für","auf"],"Bugün Anna'yla buluşuyor musun?","sich treffen mit."]]},
{h:"gern, lieber, am liebsten",p:"Gern “severek”, lieber “daha çok”, am liebsten “en çok” demektir. Fiille kullanılır: Ich spiele gern. Karşılaştırırken als gelir. Teklifi geri çevirirken de lieber kullanılır: Ich bleibe lieber hier.",t:[["Ich schwimme gern.","Yüzmeyi severim."],["Ich wandere lieber.","Yürüyüşü daha çok severim."],["Am liebsten tanze ich.","En çok dans etmeyi severim."],["lieber Tee als Kaffee","kahveden çok çay"]],ex:[["Ich höre lieber Jazz als Rock.","Rocktan çok caz dinlerim."],["Was machst du am liebsten?","En çok ne yapmayı seversin?"]],
gaps:[["Ich mag Fußball, aber ich spiele ___ Volleyball.","lieber",["gerner","liebsten"],"Futbolu severim ama voleybolu tercih ederim.","gern → lieber."],["___ gehe ich am Sonntag wandern.","Am liebsten",["Lieber als","Am gernsten"],"En çok pazar günleri yürüyüşe çıkmayı severim.","En çok: am liebsten."],["Sie malt lieber ___ sie liest.","als",["wie","dass"],"Okumaktan çok resim yapmayı sever.","lieber … als."],["Kommst du mit? – Nein, ich bleibe ___ zu Hause.","lieber",["liebsten","gerner"],"Geliyor musun? – Hayır, evde kalmayı tercih ederim.","Tercih: lieber."]]}]},
c:{title:"Neyi seversin?",scene:"Antrenman sonrası herkes bankta.",b:`Ich interessiere mich für Musik.|Müzikle ilgileniyorum.
Hast du Lust auf Kino?|Sinemaya var mısın?
Ich bleibe heute lieber zu Hause.|Bugün evde kalmayı tercih ederim.
Wir freuen uns auf das Wochenende.|Hafta sonunu dört gözle bekliyoruz.
Die Ausstellung war wirklich interessant.|Sergi gerçekten ilginçti.
Unsere Mannschaft hat schon wieder gewonnen.|Takımımız yine kazandı.`,y:`Neyle ilgileniyorsun?|Wofür interessierst du dich?|für → wofür
Seni bekliyorum.|Ich warte auf dich.|warten auf
Kahveden çok çay içerim.|Ich trinke lieber Tee als Kaffee.|lieber … als
Film sıkıcıydı.|Der Film war langweilig.|langweilig`},
r:{title:"Kulüpte yeni dönem",scene:"Tobias'ın kulübünden gelen broşür.",intro:"Bir kulüp tanıtımı oku. Kim için ne var, kaça?",gloss:"Halle=spor salonu;Anfänger=yeni başlayan;Beitrag=aidat;gemeinsam=birlikte;sich anmelden=kaydolmak",text:["Sportverein Bornheim: Bewegung für alle!","Sie sitzen den ganzen Tag im Büro? Sie interessieren sich für Sport, aber das Fitnessstudio ist Ihnen zu langweilig? Dann kommen Sie zu uns!","Volleyball für Anfänger: mittwochs, 19 bis 21 Uhr in der Schulhalle. Wandergruppe: jeden ersten Sonntag im Monat, auch für Kinder. Lauftreff: montags um 18 Uhr am Schwimmbad, bei jedem Wetter!","Der Beitrag ist 12 Euro im Monat, für Studenten und Jugendliche 7 Euro. Dreimal können Sie kostenlos mitmachen, dann müssen Sie sich anmelden.","Unsere Fußballmannschaft hat letztes Jahr alle Spiele gewonnen und sucht einen neuen Trainer. Haben Sie Lust? Rufen Sie an: Jens Albers, 069 555 14"],qs:`Yürüyüş grubu ne zaman buluşuyor?|Einmal im Monat|Jeden Sonntag;Jeden Mittwoch|jeden ersten Sonntag im Monat, auch für Kinder
Yağmurda ne yapılıyor?|Gelaufen|Gewandert;Nichts|bei jedem Wetter!
Öğrenci ne öder?|7 Euro im Monat|12 Euro im Monat;Nichts|für Studenten und Jugendliche 7 Euro
Kaç kez ücretsiz denenebilir?|Dreimal|Einmal;Zweimal|Dreimal können Sie kostenlos mitmachen
Futbol takımının neye ihtiyacı var?|Einen Trainer|Neue Spieler;Eine Halle|sucht einen neuen Trainer`},
l:{title:"İlk antrenman",scene:"Melike'nin ayakkabısı yeni, bacakları eski.",lines:`Tobias m: Hallo, Melike! Schön, dass du da bist. Hast du schon einmal Volleyball gespielt?|Merhaba Melike! İyi ki geldin. Daha önce hiç voleybol oynadın mı?
Melike f: Ja, in der Schule. Aber das ist zehn Jahre her!|Evet, okulda. Ama on yıl oldu!
Tobias m: Das macht nichts. Hier sind alle Anfänger, nur Anna spielt seit fünf Jahren.|Önemli değil. Burada herkes yeni, yalnız Anna beş yıldır oynuyor.
Anna f2: Hallo! Machst du sonst noch Sport?|Merhaba! Başka spor yapıyor musun?
Melike f: Früher bin ich viel geschwommen. Aber das Schwimmbad hier ist immer so voll.|Eskiden çok yüzerdim. Ama buradaki havuz hep çok dolu.
Anna f2: Stimmt. Ich gehe lieber joggen, da habe ich meine Ruhe.|Doğru. Ben koşmayı tercih ederim, orada kafam rahat.
Tobias m: Und ich mache am liebsten Musik. Ich spiele Gitarre in einer Band.|Ben de en çok müzik yapmayı severim. Bir grupta gitar çalıyorum.
Melike f: Toll! Was für Lieder spielt ihr?|Harika! Ne tür şarkılar çalıyorsunuz?
Tobias m: Rock, aber auch deutsche Lieder. Wir spielen am Samstag. Hast du Lust?|Rock, ama Almanca şarkılar da. Cumartesi çalıyoruz. Gelir misin?
Melike f: Gern! Ist der Eintritt teuer?|Sevinirim! Giriş pahalı mı?
Tobias m: Für dich kostenlos. Aber jetzt trainieren wir!|Sana ücretsiz. Ama şimdi antrenman!`,qs:`Melike en son ne zaman voleybol oynadı?|Vor zehn Jahren|Vor fünf Jahren;Letztes Jahr|1
Anna neyi tercih ediyor?|Joggen|Schwimmen;Wandern|5
Havuzun sorunu ne?|Es ist zu voll.|Es ist zu teuer.;Es ist zu kalt.|4
Tobias hangi çalgıyı çalıyor?|Gitarre|Klavier;Keins|6
Konser ne zaman?|Am Samstag|Am Sonntag;Am Mittwoch|8`},
s:{title:"İlgi alanlarından söz et",scene:"Konserde yanındaki kişiyle sohbet ediyorsun.",rep:`Ich interessiere mich für Fotografie.|Fotoğrafçılıkla ilgileniyorum.
Am liebsten gehe ich wandern.|En çok doğa yürüyüşünü severim.
Hast du Lust auf ein Konzert?|Konsere var mısın?
Ich spiele seit drei Jahren Gitarre.|Üç yıldır gitar çalıyorum.
Das finde ich ein bisschen langweilig.|Bunu biraz sıkıcı buluyorum.`,me:"Sen",other:"Anna",g:"f2",role:`Wofür interessierst du dich?|Ich interessiere mich für Musik und Sport.|Müzik ve sporla ilgilendiğini söyle.
Spielst du ein Instrument?|Ja, ich spiele Klavier.|Evet de, piyano çaldığını söyle.
Hast du Lust auf eine Ausstellung?|Nein, ich gehe lieber ins Kino.|Hayır de, sinemayı tercih ettiğini söyle.
Gute Idee! Was siehst du am liebsten?|Am liebsten sehe ich lustige Filme.|En çok komik filmleri sevdiğini söyle.
Dann bis Freitag!|Ich freue mich auf Freitag.|Cumayı dört gözle beklediğini söyle.`,own:["Bir hobini anlat. Yaklaşık 45 saniye:",["Neyle ilgilendiğin","Ne zamandan beri","Nerede ve kiminle","Neyi tercih ettiğin (lieber)","Neden hoşuna gittiği"],["Ich interessiere mich für …","Seit … spiele / mache ich …","Ich … lieber … als …","Das macht Spaß, weil …","Am liebsten …"],"Ich interessiere mich für Fotografie. Seit drei Jahren mache ich jeden Sonntag Fotos in der Stadt. Ich fotografiere lieber Menschen als Häuser. Einmal im Monat treffe ich mich mit einer Gruppe, und wir sprechen über unsere Bilder. Das macht Spaß, weil jeder etwas anderes sieht. Am liebsten gehe ich früh am Morgen los."]},
y:{title:"Kulübe sor",scene:"Broşürdeki gruplardan biri ilgini çekti.",task:"Jens Albers'e bir e-posta yaz. En az 5 cümle, 45 kelime civarı.",points:["Kendini tanıt","Neyle ilgilendiğin","Daha önce ne yaptığın","Hangi günler uygun olduğun","En az bir soru"],starts:["Sehr geehrter Herr Albers,","ich interessiere mich für …","Früher habe ich …","Am … habe ich Zeit.","Muss ich …?"],must:[["\\binteressiere mich\\b|\\binteressieren\\b","İlgi alanını yazdın"],["\\bf(ü|ue)r\\b|\\bauf\\b","Doğru edatı kullandın: für, auf"]],sample:"Sehr geehrter Herr Albers,\n\nich heiße Deniz und wohne seit einem Jahr in Bornheim. Ich interessiere mich für Ihre Volleyballgruppe. In der Schule habe ich in einer Mannschaft gespielt, aber das ist lange her. Am Mittwoch habe ich immer Zeit.\n\nMuss ich mich anmelden, oder kann ich einfach kommen? Ich freue mich auf Ihre Antwort.\n\nViele Grüße\nDeniz Kaya"},
t:{scene:"Bacaklar ağrıyor, yüzler gülüyor.",r:`Museum am Main: Eintritt 9 Euro, donnerstags ab 17 Uhr frei. Neue Ausstellung: „Kinder malen ihre Stadt“.|Ne zaman ücretsiz girilir?|Am Donnerstagabend|Am Donnerstagmorgen;Nur für Kinder immer
Gitarrenlehrer gesucht! Meine Tochter (9) spielt seit einem Jahr und möchte Lieder lernen, keine Klassik.|Kız ne istiyor?|Lieder spielen|Klavier lernen;Klassik spielen
Ich war ein Mal im Fitnessstudio und nie wieder. Am liebsten laufe ich im Wald, da ist die Luft besser.|Bu kişi nerede spor yapıyor?|Im Wald|Im Fitnessstudio;Im Schwimmbad`,l:`f: Kommst du mit ins Schwimmbad? ~m: Nein, ich habe keine Lust. Ich gehe lieber wandern.|Adam ne yapmak istiyor?|Doğa yürüyüşü|Yüzmek;Evde kalmak
m: Wie war das Spiel? ~f: Zwei Tore in fünf Minuten, aber am Ende haben die anderen gewonnen.|Kadının takımı ne yaptı?|Kaybetti|Kazandı;Berabere kaldı
f2: Was sammelst du denn? ~m2: Eintrittskarten. Von jedem Konzert und jedem Museum.|Adam ne biriktiriyor?|Giriş biletleri|Madenî para;Resim`,y:`Müzikle ilgileniyorum.|Ich interessiere mich für Musik.
Hafta sonunu dört gözle bekliyorum.|Ich freue mich auf das Wochenende.;Ich freue mich aufs Wochenende.
Evde kalmayı tercih ederim.|Ich bleibe lieber zu Hause.;Lieber bleibe ich zu Hause.`,s:`Arkadaşına neyle ilgilendiğini sor.|Wofür interessierst du dich?
Sinemaya var mı, sor.|Hast du Lust auf Kino?
En çok yürüyüşü sevdiğini söyle.|Am liebsten gehe ich wandern.`}});
