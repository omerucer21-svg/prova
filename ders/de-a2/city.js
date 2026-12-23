K({k:"city",name:"Trafik ve şehir",story:"Nişan Wiesbaden'de. Lena araba kullanıyor, Melike yolu tarif ediyor, Pablo da pasta kutusunu tutuyor. Yol çalışması yüzünden her şey karışıyor. Bu konuda yolu ve trafiği anlatmayı öğreneceksin.",
can:["Trafik haberini ve yol duyurusunu anlarsın.","Arabada geçen bir yol konuşmasını anlarsın.","Yolu tarif eder, neden geç kaldığını anlatırsın.","Bir buluşma için yol tarifi yazarsın."],
w:`Yolda|Depo neredeyse boş, daha 40 kilometre var.
der Verkehr|trafik|Der Verkehr ist heute schlimm.|Trafik bugün berbat.
die Autobahn|otoyol|Die Autobahn nach Wiesbaden ist voll.|Wiesbaden otoyolu dolu.
der Stau|trafik sıkışıklığı|Der Stau ist fünf Kilometer lang.|Kuyruk beş kilometre.
der Führerschein|ehliyet|Mein Führerschein ist aus der Türkei.|Ehliyetim Türkiye'den.
parken|park etmek|Hier darf man nicht parken.|Buraya park edilmez.
der Parkplatz|otopark; park yeri|Der Parkplatz ist kostenlos.|Otopark ücretsiz.
das Benzin|benzin|Das Benzin ist schon wieder teurer.|Benzin yine zamlandı.
tanken|yakıt almak|Wir müssen noch tanken.|Daha yakıt almamız lazım.
die Tankstelle|benzin istasyonu|Die Tankstelle ist gleich rechts.|Benzin istasyonu hemen sağda.
das Motorrad|motosiklet|Das Motorrad ist zu laut.|Motosiklet çok gürültülü.

Yol tarifi|Navigasyon sustu, sıra Melike'de.
die Brücke|köprü|Die Brücke ist heute geschlossen.|Köprü bugün kapalı.
die Kreuzung|kavşak|An der Kreuzung fahren Sie links.|Kavşakta sola dönün.
die Baustelle|şantiye, yol çalışması|Vor der Schule ist eine große Baustelle.|Okulun önünde büyük bir yol çalışması var.
die Umleitung|yön değişikliği (sapma)|Die Umleitung geht durch das Dorf.|Sapma köyün içinden geçiyor.
gegenüber|karşısında|Die Bank ist gegenüber dem Rathaus.|Banka belediyenin karşısında.
durch|içinden, -den geçerek|Wir gehen durch den Park.|Parkın içinden geçiyoruz.
halten|tutmak; (araç) durmak|Können Sie bitte hier halten?|Burada durur musunuz lütfen?
vorne|önde|Der Fahrer sitzt vorne.|Sürücü önde oturur.
hinten|arkada|Die Kinder sitzen hinten.|Çocuklar arkada oturuyor.
gefährlich|tehlikeli|Diese Straße ist gefährlich.|Bu cadde tehlikeli.

Şehir kalabalık|Şenlik yüzünden merkez dolup taşıyor.
voll|dolu|Der Bus ist schon voll.|Otobüs dolmuş bile.
leer|boş|Am Sonntag sind die Straßen leer.|Pazar günü sokaklar boştur.
breit|geniş|Die Straße ist nicht breit genug.|Yol yeterince geniş değil.
hoch|yüksek|Der Turm ist sehr hoch.|Kule çok yüksek.
eilig|acil; acelesi olan|Ich habe es eilig.|Acelem var.
dauern|sürmek (zaman)|Wie lange kann das dauern?|Bu ne kadar sürebilir?
passieren|olmak (olay)|Das kann jedem passieren.|Bu herkesin başına gelebilir.
jeder|her, herkes|Hier hat jeder ein Fahrrad.|Burada herkesin bisikleti var.
die Ermäßigung|indirim (öğrenci vb.)|Gibt es hier eine Ermäßigung für Studenten?|Burada öğrencilere indirim var mı?`,
g:{title:"durch, über, gegenüber ve deshalb",scene:"Melike tarif ediyor: köprüden, parkın içinden…",rules:[
{h:"Yol tarifinde edatlar",p:"Durch ve um hep Akkusativ alır: durch den Tunnel, um die Ecke. Gegenüber ve an … vorbei hep Dativ alır. Über, üzerinden geçerken Akkusativ alır. Entlang isimden sonra gelir: die Straße entlang.",t:[["durch den Park","parkın içinden"],["über die Brücke","köprünün üzerinden"],["um die Ecke","köşeyi dönünce"],["am Rathaus vorbei","belediyenin önünden geçip"],["gegenüber der Post","postanenin karşısında"]],ex:[["Fahren Sie hier geradeaus und dann über die Brücke.","Buradan düz gidin, sonra köprüden geçin."],["Gehen Sie am Museum vorbei.","Müzenin önünden geçin."]],
gaps:[["Wir fahren ___ den Tunnel.","durch",["gegenüber","an"],"Tünelden geçiyoruz.","İçinden: durch."],["Gehen Sie über ___ Brücke.","die",["der","dem"],"Köprüden geçin.","Üzerinden geçerken Akkusativ."],["Das Café ist gegenüber ___ Bahnhof.","dem",["den","der"],"Kafe istasyonun karşısında.","gegenüber + Dativ."],["Die Tankstelle ist gleich um ___ Ecke.","die",["der","dem"],"Benzin istasyonu hemen köşede.","um + Akkusativ."],["Fahren Sie am Rathaus ___.","vorbei",["durch","entlang"],"Belediyenin önünden geçin.","am … vorbei."]]},
{h:"Bu yüzden, yine de: deshalb, trotzdem",p:"Deshalb sonucu, trotzdem beklenmeyen sonucu anlatır. İkisi de cümle başında bir yer tutar, fiil hemen arkalarından gelir: Deshalb fahren wir langsam.",t:[["Es gibt Stau. Deshalb kommen wir später.","Trafik var. Bu yüzden geç geliyoruz."],["Es gibt Stau. Trotzdem sind wir pünktlich.","Trafik var. Yine de zamanında oradayız."]],ex:[["Ich habe keinen Führerschein, deshalb fährt Lena.","Ehliyetim yok, bu yüzden Lena sürüyor."],["Der Bus war voll. Trotzdem bin ich eingestiegen.","Otobüs doluydu. Yine de bindim."]],
gaps:[["Die Brücke ist zu, ___ gibt es eine Umleitung.","deshalb",["trotzdem","denn"],"Köprü kapalı, bu yüzden sapma var.","Sonuç: deshalb."],["Es regnet stark. ___ fährt er mit dem Motorrad.","Trotzdem",["Deshalb","Denn"],"Çok yağmur yağıyor. Yine de motosikletle gidiyor.","Beklenmeyen sonuç: trotzdem."],["Wir haben kein Benzin. Deshalb ___ tanken.","müssen wir",["wir müssen","wir muss"],"Benzinimiz yok. Bu yüzden yakıt almamız lazım.","deshalb + fiil + kişi."],["Ich habe es eilig, ___ nehme ich ein Taxi.","deshalb",["trotzdem","aber"],"Acelem var, bu yüzden taksiye biniyorum.","Sonuç: deshalb."]]}]},
c:{title:"Neredeyiz?",scene:"Pablo arkadan soruyor: Daha çok var mı?",b:`Wir stehen seit einer Stunde im Stau.|Bir saattir trafikte bekliyoruz.
Fahren Sie über die Brücke und dann links.|Köprüden geçin, sonra sola dönün.
Die Tankstelle ist gegenüber dem Supermarkt.|Benzin istasyonu süpermarketin karşısında.
Deshalb kommen wir ein bisschen später.|Bu yüzden biraz geç geliyoruz.
Darf man hier parken?|Buraya park edilir mi?
Wie lange dauert die Fahrt?|Yolculuk ne kadar sürüyor?`,y:`Parkın içinden geçiyoruz (yürüyerek).|Wir gehen durch den Park.|durch + Akkusativ
Acelem var.|Ich habe es eilig.|es eilig haben
Yakıt almamız lazım.|Wir müssen tanken.;Wir müssen noch tanken.|tanken
Trafik var, bu yüzden geç geliyorum.|Es gibt Stau, deshalb komme ich später.;Es gibt Stau, deshalb komme ich zu spät.;Es gibt Stau. Deshalb komme ich später.;Es gibt einen Stau, deshalb komme ich später.;Es gibt einen Stau, deshalb komme ich zu spät.|deshalb + fiil`},
r:{title:"Sokak şenliği var",scene:"Wiesbaden belediyesinin sayfasında bir duyuru.",intro:"Bir trafik duyurusu okuyorsun. Hangi yol kapalı, araba nereye bırakılmalı?",gloss:"Straßenfest=sokak şenliği;gesperrt=trafiğe kapalı;fahren … ab=… kalkıyor;stattdessen=onun yerine;Rand=kenar",text:["Straßenfest am Samstag: Das müssen Sie wissen","Am Samstag feiert Wiesbaden sein großes Straßenfest. Das Zentrum ist von 10 bis 23 Uhr für Autos gesperrt. Auch die Rheinbrücke ist wegen einer Baustelle zu. Es gibt eine Umleitung über Mainz, sie dauert ungefähr 20 Minuten länger.","Im Zentrum dürfen Sie nicht parken. Fahren Sie stattdessen zum Parkplatz am Stadion. Er ist kostenlos, und von dort fahren alle zehn Minuten Busse ins Zentrum.","Die Straßenbahnlinie 2 hält nicht am Rathaus, sondern gegenüber der Post. Für Familien gibt es am Samstag eine Ermäßigung auf alle Fahrkarten.","Sie haben es eilig? Dann nehmen Sie das Fahrrad, die Radwege sind frei!"],qs:`Köprü neden kapalı?|Wegen einer Baustelle|Wegen des Festes;Wegen eines Unfalls|Auch die Rheinbrücke ist wegen einer Baustelle zu.
Sapma ne kadar fazla zaman alıyor?|20 Minuten|10 Minuten;23 Minuten|sie dauert ungefähr 20 Minuten länger
Araba nereye bırakılmalı?|Am Stadion|Am Rathaus;Gegenüber der Post|Fahren Sie stattdessen zum Parkplatz am Stadion.
2 numaralı tramvay nerede duruyor?|Gegenüber der Post|Am Rathaus;Am Stadion|Die Straßenbahnlinie 2 hält nicht am Rathaus, sondern gegenüber der Post.
Cumartesi kime indirim var?|Familien|Studenten;Radfahrern|Für Familien gibt es am Samstag eine Ermäßigung auf alle Fahrkarten.`},
l:{title:"Pasta tehlikede",scene:"Lena sürüyor, Melike önde haritaya bakıyor, Pablo arkada.",lines:`Pablo m2: Wie lange dauert es noch? Der Kuchen wird warm!|Daha ne kadar sürer? Pasta ısınıyor!
Lena f2: Eigentlich nur zehn Minuten. Aber schaut mal, da vorne ist Stau.|Aslında sadece on dakika. Ama bakın, ileride trafik var.
Melike f: Und die Brücke ist auch gesperrt. Wir müssen die Umleitung nehmen.|Köprü de kapalı. Sapmadan gitmemiz gerekiyor.
Lena f2: Gut, dann fahre ich an der nächsten Kreuzung rechts.|Tamam, o zaman bir sonraki kavşakta sağa dönüyorum.
Melike f: Nein, links! Rechts ist die Baustelle.|Hayır, sola! Sağda yol çalışması var.
Lena f2: Links, okay. Und wo ist eine Tankstelle? Wir haben fast kein Benzin mehr.|Sola, tamam. Benzin istasyonu nerede? Neredeyse hiç benzinimiz kalmadı.
Melike f: Gegenüber dem Supermarkt ist eine. Wir können dort tanken.|Süpermarketin karşısında bir tane var. Orada alabiliriz.
Pablo m2: Vorsicht, ein Motorrad!|Dikkat, motosiklet!
Lena f2: Ich habe es gesehen. Ist alles gut bei dir?|Gördüm. Sende her şey yolunda mı?
Pablo m2: Bei mir ja. Aber der Kuchen ist jetzt nicht mehr hoch, sondern breit.|Bende evet. Ama pasta artık yüksek değil, geniş.`,qs:`Normalde ne kadar yol kaldı?|Zehn Minuten|Zwanzig Minuten;Eine Stunde|1
Kavşakta nereye dönüyorlar?|Links|Rechts;Geradeaus|4
Benzin istasyonu nerede?|Gegenüber dem Supermarkt|Hinter der Brücke;An der Kreuzung|6
Yolda birden ne çıkıyor?|Ein Motorrad|Ein Bus;Ein Hund|7
Pastaya ne oldu?|Er ist nicht mehr schön.|Er ist weg.;Er ist kalt.|9`},
s:{title:"Yol tarif et",scene:"Bir sürücü camı açıp sana yol soruyor.",rep:`Fahren Sie an der Kreuzung rechts.|Kavşakta sağa dönün.
Der Parkplatz ist gegenüber der Post.|Otopark postanenin karşısında.
Gehen Sie durch den Park.|Parkın içinden geçin.
Die Fahrt dauert ungefähr zehn Minuten.|Yol yaklaşık on dakika sürüyor.
Ich komme zu spät, es gibt Stau.|Geç kalıyorum, trafik var.`,me:"Sen",other:"Sürücü",g:"m",role:`Entschuldigung, wie komme ich zum Bahnhof?|Fahren Sie geradeaus und über die Brücke.|Düz gitmesini ve köprüden geçmesini söyle.
Und dann?|An der Kreuzung fahren Sie links.|Kavşakta sola dönmesini söyle.
Wie lange dauert das?|Ungefähr zehn Minuten.|Yaklaşık on dakika de.
Kann ich dort parken?|Ja, der Parkplatz ist hinter dem Bahnhof.|Evet de, otoparkın istasyonun arkasında olduğunu söyle.
Gibt es hier auch eine Tankstelle?|Ja, gleich um die Ecke.|Evet de, hemen köşede olduğunu söyle.`,own:["Evinden işe ya da kursa giden yolu anlat. Yaklaşık 45 saniye:",["Neyle gittiğin","Hangi yollardan geçtiğin","Ne kadar sürdüğü","Trafiğin nasıl olduğu","Geç kaldığın bir gün"],["Ich fahre mit …","Zuerst fahre ich …, dann …","Das dauert …","Am Morgen ist der Verkehr …","Einmal …, deshalb …"],"Ich fahre jeden Tag mit dem Bus zur Arbeit. Zuerst fahren wir durch das Zentrum, dann über eine Brücke. Die Haltestelle ist gegenüber dem Krankenhaus. Das dauert ungefähr dreißig Minuten. Am Morgen ist der Bus immer voll. Letzte Woche war eine Baustelle auf der Straße, deshalb bin ich eine Stunde zu spät gekommen."]},
y:{title:"Bana nasıl gelirsin?",scene:"Arkadaşın Tobias ilk kez arabayla sana geliyor.",task:"Tobias'a yol tarifi yaz. En az 5 cümle, 45 kelime civarı.",points:["Yolu en az üç adımda anlat","Bir uyarı yaz (trafik, yol çalışması)","Nereye park edeceğini yaz","Kaçta geleceğini soran bir soru"],starts:["Hallo Tobias,","fahr zuerst …","An der Kreuzung …","Du kannst … parken.","Wann …?"],must:[["\\b(durch|(ü|ue)ber|gegen(ü|ue)ber|an der|um die|links|rechts|geradeaus)\\b","Yön ve yer kelimeleri kullandın"],["park","Park yerini yazdın"]],sample:"Hallo Tobias,\n\nfahr zuerst über die Autobahn nach Mainz. An der ersten Kreuzung fährst du rechts und dann durch einen kleinen Tunnel. Vor dem Rathaus ist eine Baustelle, deshalb gibt es oft Stau. Mein Haus ist gegenüber der Schule. Du kannst im Hof parken.\n\nWann kommst du an?\n\nBis bald!\nDeniz"},
t:{scene:"Bir saat geç kaldılar ama herkes pastayı sevdi.",r:`Verkehr: Auf der A3 gibt es nach einem Unfall sechs Kilometer Stau. Bitte fahren Sie über die A5.|Sürücüler ne yapmalı?|Über die A5 fahren|Auf der A3 bleiben;Sechs Stunden warten
Parkhaus Zentrum: erste Stunde kostenlos, danach 2 Euro pro Stunde.|Üç saat park kaç para?|4 Euro|6 Euro;2 Euro
Der Bus ist jeden Morgen voll. Trotzdem fahre ich nicht mit dem Auto, denn Benzin ist teuer.|Bu kişi neyle gidiyor?|Mit dem Bus|Mit dem Auto;Mit dem Fahrrad`,l:`m: Wo ist denn die Bank? ~f: Gehen Sie durch den Park, dann sehen Sie sie gegenüber der Kirche.|Banka nerede?|Kilisenin karşısında|Parkın içinde;Kilisenin arkasında
f: Warum kommst du so spät? ~m: Zuerst war Stau, und dann habe ich keinen Parkplatz gefunden.|Adam en son neden gecikti?|Park yeri bulamadı|Benzini bitti;Kaza yaptı
m2: Fahren wir mit dem Motorrad? ~f: Bei Regen ist das zu gefährlich. Wir nehmen die Bahn.|Neyle gidiyorlar?|Trenle|Motosikletle;Arabayla`,y:`Buraya park edilir mi?|Darf man hier parken?;Kann man hier parken?
Köprüden geçiyoruz (araçla).|Wir fahren über die Brücke.
Yolculuk ne kadar sürüyor?|Wie lange dauert die Fahrt?;Wie lange dauert die Reise?`,s:`Trafikte olduğunuzu söyle.|Wir stehen im Stau.
Kavşakta sağa dönmesini söyle (resmî).|Fahren Sie an der Kreuzung rechts.
Acelen olduğunu söyle.|Ich habe es eilig.`}});
