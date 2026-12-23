E({n:2,title:"Yeni iş, yeni şehir",r:[
{t:["Hotel Linde sucht einen Koch oder eine Köchin. Sie arbeiten von Mittwoch bis Sonntag, immer am Abend. Montag und Dienstag haben Sie frei.","Sie sprechen Deutsch und arbeiten gern im Team. Sie können im Hotel wohnen, das Zimmer kostet 200 Euro pro Monat. Schreiben Sie an Herrn Linde."],q:`Otel kimi arıyor?|Einen Koch|Einen Kellner;Einen Fahrer
Günün hangi vakti çalışılıyor?|Am Abend|Am Morgen;Am Mittag
Hangi gün izinli?|Am Dienstag|Am Mittwoch;Am Sonntag
200 avro ne için?|Für das Zimmer|Für das Essen;Für einen Tag Arbeit`},
{t:["Hallo Nora, ich habe jetzt eine Wohnung in Bremen! Sie hat zwei Zimmer und einen Balkon. Die Küche ist leider dunkel, aber das Wohnzimmer ist groß und hell.","Ich habe schon ein Bett und einen Tisch, aber noch keine Stühle. Hast du zwei Stühle für mich? Meine Adresse ist Hafenstraße 27. Dein Paul"],q:`Mutfak nasıl?|Dunkel|Hell;Groß
Paul'un neyi yok?|Stühle|Ein Bett;Ein Tisch
Dairede ne var?|Ein Balkon|Ein Garten;Ein Keller
Paul Nora'dan ne istiyor?|Zwei Stühle|Zwei Lampen;Geld`},
{t:["Stadtbus Bremen: Am Sonntag fährt die Linie 8 nicht. Bitte nehmen Sie die Straßenbahn 4 vom Bahnhof zum Zentrum.","Die Straßenbahn fährt alle zehn Minuten. Ihre Busfahrkarte ist auch in der Straßenbahn gültig. Ab Montag, 6 Uhr, fährt der Bus wieder normal."],q:`Pazar günü ne çalışmıyor?|Bus 8|Straßenbahn 4;Der Zug
Tramvay nereden kalkıyor?|Vom Bahnhof|Vom Zentrum;Vom Markt
Tramvay ne sıklıkta geliyor?|Alle 10 Minuten|Alle 8 Minuten;Alle 6 Minuten
Tramvay için yeni bilet gerekiyor mu?|Hayır|Evet;Söylenmiyor`}],
l:[{t:`Linde m: Guten Tag, Frau Arslan. Was sind Sie von Beruf?|İyi günler Bayan Arslan. Mesleğiniz ne?
Selin f: Ich bin Köchin. Ich habe drei Jahre in Izmir gearbeitet.|Aşçıyım. Üç yıl İzmir'de çalıştım.
Linde m: Sehr gut. Wann können Sie anfangen?|Çok iyi. Ne zaman başlayabilirsiniz?
Selin f: Am ersten März.|Bir martta.
Linde m: Brauchen Sie auch ein Zimmer?|Odaya da ihtiyacınız var mı?
Selin f: Nein danke, ich wohne bei meiner Schwester.|Hayır teşekkürler, ablamın yanında kalıyorum.`,q:`Selin'in mesleği ne?|Köchin|Kellnerin;Lehrerin
Ne zaman başlıyor?|Im März|Im Mai;Heute
Selin nerede oturuyor?|Bei der Schwester|Im Hotel;Bei den Eltern`},
{t:`Paul m2: Nora, wie komme ich zum Möbelhaus?|Nora, mobilya mağazasına nasıl giderim?
Nora f2: Nimm den Bus 12 und steig am Park aus.|12 numaralı otobüse bin, parkta in.
Paul m2: Und dann?|Sonra?
Nora f2: Dann gehst du links. Das Möbelhaus ist neben der Kirche.|Sonra sola gidersin. Mağaza kilisenin yanında.
Paul m2: Ist es heute lange geöffnet?|Bugün geç saate kadar açık mı?
Nora f2: Ja, bis acht. Aber geh nicht am Samstag, da ist es immer voll.|Evet, sekize kadar. Ama cumartesi gitme, hep kalabalık olur.`,q:`Paul neye binecek?|In den Bus 12|In die Straßenbahn;In den Zug
Nerede inecek?|Am Park|An der Kirche;Am Bahnhof
Mağaza neyin yanında?|Neben der Kirche|Neben dem Park;Neben der Schule
Mağaza bugün kaça kadar açık?|Bis acht|Bis sechs;Bis zwölf`},
{t:`Ärztin f: Guten Morgen, Herr Kurz. Was tut Ihnen weh?|Günaydın Bay Kurz. Nereniz ağrıyor?
Kurz m: Mein Rücken. Ich kann nicht schlafen.|Sırtım. Uyuyamıyorum.
Ärztin f: Seit wann haben Sie Schmerzen?|Ne zamandan beri ağrınız var?
Kurz m: Seit Montag.|Pazartesiden beri.
Ärztin f: Schwimmen Sie viel, das hilft. Und tragen Sie diese Woche nichts Schweres.|Bol bol yüzün, iyi gelir. Bu hafta ağır bir şey de taşımayın.`,q:`Bay Kurz'un neresi ağrıyor?|Der Rücken|Der Bauch;Das Bein
Ne zamandan beri?|Seit Montag|Seit gestern;Seit einem Monat
Ne yapmalı?|Schwimmen|Im Bett liegen;Tabletten nehmen`}],
y:`Ofiste çalışıyorum.|Ich arbeite im Büro.
Oda küçük ama aydınlık.|Das Zimmer ist klein, aber hell.;Das Zimmer ist klein, aber es ist hell.
Otobüsle gidiyorum.|Ich fahre mit dem Bus.
Erken kalkmak zorundayım.|Ich muss früh aufstehen.
Bir randevum var.|Ich habe einen Termin.`,
m:{task:"Bir arkadaşına yeni evini ya da yeni işini yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Evini ya da işini anlat","İyi bir yanını yaz","Kötü bir yanını yaz (aber, leider)","Bir soru sor"],must:[["wohnung|zimmer|haus|arbeit|job|b(ü|ue)ro","Evinden ya da işinden söz ettin"],["\\b(aber|leider)\\b","aber ya da leider kullandın"]],sample:"Hallo Sara,\n\nich habe jetzt eine Wohnung in Köln. Sie hat zwei Zimmer und eine neue Küche. Das Bad ist leider sehr klein. Die Straße ist ruhig und der Park ist nicht weit. Ich fahre mit dem Bus zur Arbeit.\n\nWann besuchst du mich?\n\nDeniz"},
s:`Kiranın ne kadar olduğunu sor.|Wie hoch ist die Miete?
Bugün çalışmak zorunda olduğunu söyle.|Ich muss heute arbeiten.
Affedersiniz de, durağın yerini sor.|Entschuldigung! Wo ist die Haltestelle?
Futbol oynamayı sevdiğini söyle.|Ich spiele gern Fußball.
Hesabı iste.|Die Rechnung, bitte!
Saati sor.|Wie spät ist es?`});
