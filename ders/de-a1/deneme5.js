E({n:5,title:"A1 son deneme",r:[
{t:["Sprachschule Horizont: Deutsch A2 beginnt am 11. Januar. Der Kurs ist am Montag, Mittwoch und Donnerstag von 18 bis 20:15 Uhr und kostet 240 Euro.","Sie können sich im Büro oder im Internet anmelden. Das Büro ist am Freitag geschlossen. Das Kursbuch müssen Sie selbst kaufen."],q:`Kurs hangi gün yok?|Am Dienstag|Am Mittwoch;Am Donnerstag
Kurs ne zaman?|Am Abend|Am Vormittag;Am Nachmittag
Cuma günü nasıl kayıt olunur?|Im Internet|Im Büro;Am Telefon
Kitap fiyata dâhil mi?|Hayır|Evet;Söylenmiyor`},
{t:["Sehr geehrter Herr Aydın, Ihr Paket ist da! Leider waren Sie heute nicht zu Hause. Sie können das Paket ab morgen um 10 Uhr in der Postfiliale Bahnhofstraße 9 abholen.","Bringen Sie bitte Ihren Ausweis mit. Wir warten sieben Tage, dann geht das Paket zurück. Ihre Post"],q:`Bay Aydın paketi neden almadı?|Er war nicht zu Hause.|Er war krank.;Die Adresse war falsch.
Paketi ne zaman alabilir?|Ab morgen|Heute;In sieben Tagen
Ne götürmeli?|Den Ausweis|Geld;Einen Brief
Yedi gün sonra ne oluyor?|Das Paket geht zurück.|Das Paket kommt nach Hause.;Das Paket kostet mehr.`},
{t:["Hallo zusammen, ich bin die neue Kollegin und heiße Ines. Ich komme aus Portugal und lebe seit zwei Jahren in Leipzig. Früher habe ich als Kellnerin gearbeitet, jetzt arbeite ich hier im Büro.","In der Freizeit laufe ich gern und koche für Freunde. Kaffee trinke ich nie, aber ich liebe Tee! Am Freitag bringe ich portugiesischen Kuchen mit. Bis dann! Ines"],q:`Ines ne kadar zamandır Leipzig'de?|Seit zwei Jahren|Seit zwei Monaten;Seit Freitag
Ines eskiden ne iş yaptı?|Kellnerin|Köchin;Lehrerin
Ines ne içmez?|Kaffee|Tee;Wasser
Cuma günü ne getiriyor?|Kuchen|Tee;Suppe`}],
l:[{t:`Sekretärin f: Sprachschule Horizont, guten Tag!|Horizont Dil Okulu, iyi günler!
Aydın m: Guten Tag! Ich möchte mich für den A2-Kurs anmelden.|İyi günler! A2 kursuna kaydolmak istiyorum.
Sekretärin f: Gern. Wie ist Ihr Familienname?|Memnuniyetle. Soyadınız nedir?
Aydın m: Aydın. A, Y, D, I, N.|Aydın. A, Y, D, I, N.
Sekretärin f: Haben Sie die A1-Prüfung schon gemacht?|A1 sınavına girdiniz mi?
Aydın m: Ja, im Dezember.|Evet, aralıkta.`,q:`Bay Aydın hangi kursu istiyor?|A2|A1;B1
Memur neyi soruyor?|Den Familiennamen|Den Geburtsort;Den Beruf
A1 sınavı ne zamandı?|Im Dezember|Im Januar;Im Oktober`},
{t:`Ines f2: Was hast du am Wochenende gemacht, Olaf?|Hafta sonu ne yaptın Olaf?
Olaf m2: Am Samstag habe ich die Wohnung geputzt.|Cumartesi evi temizledim.
Ines f2: Und am Sonntag?|Peki pazar?
Olaf m2: Da bin ich mit meinem Sohn ins Kino gegangen. Der Film war lustig.|O gün oğlumla sinemaya gittim. Film komikti.
Ines f2: Schön! Ich war krank und habe viel geschlafen.|Güzel! Ben hastaydım, çok uyudum.
Olaf m2: Oh! Und wie geht es dir jetzt?|Ah! Şimdi nasılsın?
Ines f2: Danke, wieder gut.|Teşekkürler, yeniden iyiyim.`,q:`Olaf cumartesi ne yaptı?|Er hat geputzt.|Er war im Kino.;Er hat gearbeitet.
Olaf kiminle sinemaya gitti?|Mit dem Sohn|Mit Ines;Mit der Frau
Film nasıldı?|Lustig|Traurig;Zu lang
Ines hafta sonu nasıldı?|Krank|Glücklich;Müde von der Arbeit`},
{t:`Nachbarin f: Herr Aydın, gehört das Fahrrad im Flur Ihnen?|Bay Aydın, koridordaki bisiklet sizin mi?
Aydın m: Ja, das ist mein Fahrrad.|Evet, benim bisikletim.
Nachbarin f: Hier darf man keine Fahrräder abstellen. Der Platz ist zu klein.|Buraya bisiklet bırakmak yasak. Yer çok dar.
Aydın m: Oh, das habe ich nicht gewusst. Wohin soll ich es stellen?|Ah, bunu bilmiyordum. Nereye koyayım?
Nachbarin f: In den Keller, bitte. Haben Sie einen Schlüssel?|Bodruma lütfen. Anahtarınız var mı?
Aydın m: Ja, danke.|Evet, teşekkürler.`,q:`Sorun ne?|Das Fahrrad|Der Schlüssel;Die Musik
Bisiklet nereye konmalı?|In den Keller|In den Garten;Auf die Straße
Bay Aydın'ın anahtarı var mı?|Evet|Hayır;Söylenmiyor`}],
y:`Bir sorum var.|Ich habe eine Frage.
Dün Almanca çalıştım.|Ich habe gestern Deutsch gelernt.;Gestern habe ich Deutsch gelernt.
Burada sigara içmek yasak.|Hier darf man nicht rauchen.;Man darf hier nicht rauchen.
Kız kardeşim hastanede çalışıyor.|Meine Schwester arbeitet im Krankenhaus.
Adresiniz ne?|Wie ist Ihre Adresse?`,
m:{task:"Yeni iş arkadaşlarına kendini tanıtan bir mesaj yaz. En az 5 cümle, 30 kelime civarı.",points:["Adın ve nereli olduğun","Eskiden ne yaptığın (Perfekt)","Boş zamanında ne yaptığın (gern)","Ne zaman geldiğin ya da başladığın","Bir soru sor"],must:[["\\bgern\\b","gern kullandın"],["\\b(habe|bin)\\b","Kendinden söz ettin"]],sample:"Hallo zusammen,\n\nich heiße Deniz und komme aus der Türkei. Ich bin im Oktober nach Leipzig gekommen. In Ankara habe ich als Verkäufer gearbeitet. In der Freizeit koche ich gern und spiele Fußball. Am Montag fange ich bei euch an.\n\nWann macht ihr Pause?\n\nDeniz"},
s:`Bunu anlamadığını söyle.|Das habe ich nicht verstanden.
Tekrarlamasını iste (resmî).|Können Sie das bitte wiederholen?
Hastanede çalıştığını söyle.|Ich arbeite im Krankenhaus.
Resmî biçimde yardım iste.|Können Sie mir helfen?
Bugün hasta olduğunu söyle.|Ich bin heute krank.
Dün çok çalıştığını söyle (ders).|Ich habe gestern viel gelernt.`});
