E({n:4,title:"Yolculuk günü",r:[
{t:["Liebe Frau Demir, hier sind Ihre Tickets nach Wien. Der Zug fährt am Donnerstag um 8:15 Uhr in München ab, Gleis 11. Sie kommen um 12:20 Uhr in Wien an.","Sie müssen nicht umsteigen. Ihre Plätze sind in Wagen 6. Im Zug gibt es ein Restaurant. Gute Reise! Ihr Reisebüro Adler"],q:`Tren kaçta kalkıyor?|Um 8:15 Uhr|Um 12:20 Uhr;Um 11 Uhr
Hangi perondan kalkıyor?|Gleis 11|Gleis 6;Gleis 8
Aktarma var mı?|Hayır|Evet, bir kez;Evet, iki kez
Trende ne var?|Ein Restaurant|Eine Bank;Ein Geschäft`},
{t:["Pension Alpenblick: Wir haben acht Zimmer, alle mit Balkon. Das Einzelzimmer kostet 55 Euro, das Doppelzimmer 80 Euro. Das Frühstück kostet 9 Euro extra.","Im November sind wir geschlossen. Hunde sind bei uns willkommen! Der Bus zum See hält vor dem Haus."],q:`Çift kişilik oda ne kadar?|80 Euro|55 Euro;89 Euro
Kahvaltı için ne ödeniyor?|9 Euro|Nichts;8 Euro
Pansiyon ne zaman kapalı?|Im November|Im Sommer;Am Sonntag
Köpekler için kural ne?|Sie dürfen ins Haus.|Sie müssen zu Hause bleiben.;Sie kosten 9 Euro extra.`},
{t:["Hallo Emre, Wien ist super! Gestern haben wir den Zoo besucht, das war sehr schön. Die Kinder haben viel gelacht.","Heute regnet es, wir sitzen in einem Café und essen Kuchen. Am Abend gehen wir ins Konzert, aber die Kinder bleiben bei meiner Freundin Eva. Am Sonntag sind wir wieder da. Kannst du uns am Bahnhof abholen? Ayla"],q:`Dün ne yaptılar?|Sie waren im Zoo.|Sie waren im Konzert.;Sie waren im Café.
Bugün hava nasıl?|Es regnet.|Es ist sonnig.;Es schneit.
Akşam çocuklar nerede?|Bei Eva|Im Konzert;Im Hotel
Ayla ne istiyor?|Emre soll zum Bahnhof kommen.|Emre soll nach Wien kommen.;Emre soll Eva anrufen.`}],
l:[{t:`Durchsage f: Achtung auf Gleis elf!|On birinci peronun dikkatine!
Durchsage f: Der Zug nach Wien hat heute zwanzig Minuten Verspätung.|Viyana treninin bugün yirmi dakika rötarı var.
Durchsage f: Er fährt nicht auf Gleis elf, sondern auf Gleis vierzehn ab.|On birinci değil, on dördüncü perondan kalkacak.`,q:`Trenin ne kadar rötarı var?|20 Minuten|12 Minuten;14 Minuten
Tren hangi perondan kalkıyor?|Gleis 14|Gleis 11;Gleis 20
Tren nereye gidiyor?|Nach Wien|Nach München;Nach Köln`},
{t:`Ayla f: Guten Tag! Haben Sie noch ein Zimmer frei?|İyi günler! Boş odanız kaldı mı?
Wirt m2: Für wie viele Personen?|Kaç kişi için?
Ayla f: Für zwei Personen und zwei Kinder.|İki kişi ve iki çocuk için.
Wirt m2: Ich habe ein großes Zimmer im ersten Stock. 110 Euro pro Nacht.|Birinci katta büyük bir odam var. Gecesi 110 avro.
Ayla f: Gut, wir nehmen es. Wir bleiben drei Nächte.|Tamam, tutuyoruz. Üç gece kalıyoruz.
Wirt m2: Sehr gern. Ihren Ausweis, bitte.|Memnuniyetle. Kimliğiniz lütfen.`,q:`Kaç çocuk var?|Zwei|Eins;Drei
Oda nerede?|Im ersten Stock|Im Erdgeschoss;Im dritten Stock
Kaç gece kalıyorlar?|Drei|Zwei;Eine
Ev sahibi ne istiyor?|Den Ausweis|Das Geld;Die Adresse`},
{t:`Emre m: Hallo, Ayla! Wann kommt ihr am Sonntag an?|Merhaba Ayla! Pazar kaçta varıyorsunuz?
Ayla f: Um Viertel vor sechs.|Altıya çeyrek kala.
Emre m: Gut, ich hole euch mit dem Auto ab. Habt ihr viel Gepäck?|Tamam, sizi arabayla alırım. Bagajınız çok mu?
Ayla f: Nur zwei Koffer. Und ein Geschenk für dich!|Sadece iki bavul. Bir de sana hediye!
Emre m: Oh, danke!|Ah, teşekkürler!`,q:`Kaçta varıyorlar?|Um 17:45 Uhr|Um 18:15 Uhr;Um 17:15 Uhr
Emre neyle geliyor?|Mit dem Auto|Mit dem Taxi;Mit dem Bus
Kaç bavulları var?|Zwei|Drei;Vier`}],
y:`Berlin'e gidiyoruz.|Wir fahren nach Berlin.
Tren sekizde kalkıyor.|Der Zug fährt um acht ab.;Der Zug fährt um acht Uhr ab.
Pasaport nerede?|Wo ist der Pass?
Metroyla gidiyorum.|Ich fahre mit der U-Bahn.
Dün müzedeydik.|Wir waren gestern im Museum.;Gestern waren wir im Museum.`,
m:{task:"Tatilden bir arkadaşına kart yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver ve nerede olduğunu yaz","Oteli ya da şehri anlat","Havayı yaz","Dün ne yaptığını yaz","Bir soru sor"],must:[["sonne|regnet|warm|kalt|hei(ß|ss)|wetter|schneit","Havadan söz ettin"],["gestern","Dünü yazdın"]],sample:"Liebe Sara,\n\nviele Grüße aus Hamburg! Das Hotel ist klein, aber sehr gut. Heute scheint die Sonne und es ist warm. Gestern waren wir im Museum und dann haben wir Fisch gegessen. Am Freitag komme ich zurück.\n\nHast du am Samstag Zeit?\n\nDeniz"},
s:`Bir oda ayırtmak istediğini söyle.|Ich möchte ein Zimmer reservieren.
Trenin ne zaman kalktığını sor.|Wann fährt der Zug ab?
Üç gün kaldığınızı söyle.|Wir bleiben drei Tage.
Yağmur yağdığını söyle.|Es regnet.
Arkadaşına ne zaman döndüğünü sor.|Wann kommst du zurück?
Dün evde olduğunu söyle.|Gestern war ich zu Hause.`});
