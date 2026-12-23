E({n:1,title:"Yeni komşular",r:[
{t:["Hallo! Wir sind neu im Haus. Mein Name ist Carla Rossi und das ist mein Mann Luca. Wir kommen aus Italien. Wir haben eine Tochter, Emma. Sie ist sechs.","Wir wohnen im zweiten Stock, neben Familie Beck. Am Samstag um fünf machen wir eine Party im Garten. Kommen Sie auch! Es gibt Pizza und Kuchen."],q:`Carla nereli?|Aus Italien|Aus Spanien;Aus Deutschland
Emma kim?|Carlas Tochter|Carlas Schwester;Lucas Schwester
Aile nerede oturuyor?|Im zweiten Stock|Im Erdgeschoss;Im fünften Stock
Parti ne zaman?|Am Samstag um fünf|Am Samstag um sechs;Am Sonntag um fünf`},
{t:["Bibliothek am Markt. Wir haben von Dienstag bis Freitag von 10 bis 19 Uhr geöffnet, am Samstag bis 14 Uhr. Am Sonntag und am Montag ist geschlossen.","Die Computer sind im ersten Stock. Bitte essen und telefonieren Sie hier nicht! Das Café ist neben dem Eingang."],q:`Kütüphane cumartesi kaçta kapanıyor?|Um 14 Uhr|Um 19 Uhr;Um 10 Uhr
Pazartesi açık mı?|Hayır|Evet;Sadece sabah
Bilgisayarlar nerede?|Im ersten Stock|Im Café;Im Erdgeschoss
Burada ne yapılmamalı?|Telefonieren|Lesen;Am Computer arbeiten`},
{t:["Lieber Ben, viele Grüße vom Meer! Ich bin mit meiner Schwester hier. Das Hotel ist klein, aber der Strand ist sehr schön.","Gestern war es kalt und wir waren im Museum. Heute scheint die Sonne! Meine Schwester schwimmt, ich lese ein Buch. Am Freitag fahren wir mit dem Zug nach Hause. Bis bald! Tina"],q:`Tina kiminle tatilde?|Mit der Schwester|Mit Ben;Allein
Dün neredeydiler?|Im Museum|Am Strand;Im Zug
Tina bugün ne yapıyor?|Sie liest.|Sie schwimmt.;Sie arbeitet.
Eve neyle dönüyorlar?|Mit dem Zug|Mit dem Bus;Mit dem Flugzeug`}],
l:[{t:`Carla f: Guten Tag! Ist das Ihr Hund?|İyi günler! Bu sizin köpeğiniz mi?
Herr Beck m: Ja, das ist Rex. Er ist sehr freundlich.|Evet, bu Rex. Çok cana yakındır.
Carla f: Er ist schön! Wie alt ist er?|Çok güzel! Kaç yaşında?
Herr Beck m: Vier. Haben Sie auch ein Tier?|Dört. Sizin de hayvanınız var mı?
Carla f: Ja, eine Katze. Aber sie mag keine Hunde!|Evet, bir kedi. Ama köpekleri sevmez!`,q:`Rex kaç yaşında?|Vier|Drei;Fünf
Carla'nın neyi var?|Eine Katze|Einen Hund;Kein Tier
Kedi neyi sevmiyor?|Hunde|Kinder;Fisch`},
{t:`Kellner m2: Guten Abend! Was möchten Sie essen?|İyi akşamlar! Ne yemek istersiniz?
Tina f: Ich nehme den Fisch mit Kartoffeln.|Patatesli balık alayım.
Kellner m2: Fisch haben wir heute leider nicht. Aber wir haben Nudeln und Hähnchen.|Balık bugün maalesef yok. Ama makarna ve tavuk var.
Tina f: Dann nehme ich die Nudeln. Und ein Wasser, bitte.|O zaman makarna alayım. Bir de su lütfen.
Kellner m2: Gern.|Tabii.
Tina f: Entschuldigung, kann ich mit Karte bezahlen?|Affedersiniz, kartla ödeyebilir miyim?
Kellner m2: Ja, natürlich.|Evet, tabii.`,q:`Bugün ne yok?|Fisch|Nudeln;Hähnchen
Tina ne yiyor?|Nudeln|Kartoffeln;Hähnchen
Ne içiyor?|Wasser|Saft;Wein
Nasıl ödüyor?|Mit Karte|Mit Bargeld;Sie bezahlt nicht.`},
{t:`Ben m: Hallo, Tina! Hast du morgen Zeit?|Merhaba Tina! Yarın vaktin var mı?
Tina f: Nein, am Vormittag habe ich eine Prüfung und am Nachmittag arbeite ich.|Hayır, öğleden önce sınavım var, öğleden sonra çalışıyorum.
Ben m: Und am Donnerstag?|Peki perşembe?
Tina f: Donnerstagabend ist gut. Wo treffen wir uns?|Perşembe akşamı olur. Nerede buluşuyoruz?
Ben m: Um acht vor dem Kino.|Sekizde sinemanın önünde.`,q:`Tina yarın öğleden önce ne yapıyor?|Sie hat eine Prüfung.|Sie arbeitet.;Sie hat frei.
Hangi gün buluşuyorlar?|Am Donnerstag|Am Dienstag;Morgen
Nerede buluşuyorlar?|Vor dem Kino|Im Café;Am Bahnhof`}],
y:`Kız kardeşim evli.|Meine Schwester ist verheiratet.
Bir çay istiyorum.|Ich möchte einen Tee.;Ich möchte einen Tee, bitte.
Banyo nerede?|Wo ist das Bad?
Dün hava soğuktu.|Gestern war es kalt.;Es war gestern kalt.
Pazartesi çalışıyorum.|Am Montag arbeite ich.;Ich arbeite am Montag.`,
m:{task:"Yeni komşuna kendini tanıtan bir mesaj yaz. En az 5 cümle, 30 kelime civarı.",points:["Adın ve nereli olduğun","Ailen","Evin","Komşuna bir soru"],must:[["\\bich hei(ß|ss)e\\b|\\bmein name\\b|\\bich bin\\b","Kendini tanıttın"],["mutter|vater|eltern|bruder|schwester|frau|mann|sohn|tochter|kind|familie","Ailenden söz ettin"]],sample:"Guten Tag,\n\nich heiße Deniz und komme aus der Türkei. Ich bin verheiratet und habe zwei Kinder. Wir wohnen im ersten Stock. Die Wohnung ist klein, aber sehr schön. Ich arbeite im Büro.\n\nHaben Sie auch Kinder?\n\nDeniz"},
s:`Adını ve nereli olduğunu söyle: Deniz, Türkiye.|Ich heiße Deniz und komme aus der Türkei.
Bir kahve iste.|Ich möchte einen Kaffee, bitte.
Başının ağrıdığını söyle.|Mein Kopf tut weh.
İstasyona nasıl gidildiğini sor.|Wie komme ich zum Bahnhof?
Cumartesi vaktin olduğunu söyle.|Am Samstag habe ich Zeit.
Montun fiyatını sor.|Was kostet die Jacke?`});
