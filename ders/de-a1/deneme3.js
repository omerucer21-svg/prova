E({n:3,title:"Hafta sonu planları",r:[
{t:["Sommerfest im Stadtpark! Am Sonntag, 21. Juni, von 11 bis 20 Uhr. Um 15 Uhr singen die Kinder der Parkschule, um 18 Uhr spielt eine Band.","Essen und Trinken können Sie kaufen. Der Eintritt ist frei. Bei Regen feiern wir in der Schule. Kommen Sie bitte ohne Hunde!"],q:`Şenlik hangi gün?|Am Sonntag|Am Samstag;Am Freitag
Çocuklar ne zaman şarkı söylüyor?|Um 15 Uhr|Um 11 Uhr;Um 18 Uhr
Giriş ne kadar?|Es kostet nichts.|11 Euro;20 Euro
Yağmur yağarsa ne oluyor?|Das Fest ist in der Schule.|Es gibt kein Fest.;Das Fest ist im Juli.`},
{t:["Liebe Marta, danke für die Einladung! Ich komme am Samstag gern zum Essen, aber ich muss bis sieben arbeiten. Kann ich um halb acht kommen?","Mein Bruder ist auch hier. Darf er mitkommen? Er isst kein Fleisch, aber er mag Gemüse und Käse. Ich bringe einen Salat mit. Liebe Grüße, Felix"],q:`Felix kaçta gelmek istiyor?|Um 19:30 Uhr|Um 20:30 Uhr;Um 19:00 Uhr
Felix cumartesi yediye kadar ne yapıyor?|Er arbeitet.|Er schläft.;Er kocht.
Kardeşi ne yemez?|Fleisch|Käse;Gemüse
Felix ne getiriyor?|Einen Salat|Einen Kuchen;Einen Wein`},
{t:["Kleider-Markt in der Turnhalle! Hosen 5 Euro, Pullover 6 Euro, Jacken 12 Euro. Kinderkleidung kostet immer nur 2 Euro.","Am Samstag von 9 bis 13 Uhr. Bringen Sie bitte Bargeld mit, wir nehmen keine Karten. Im Café nebenan gibt es Kaffee und Brötchen."],q:`Kazak ne kadar?|6 Euro|5 Euro;12 Euro
En ucuz ne?|Kinderkleidung|Hosen;Jacken
Nasıl ödeniyor?|Mit Bargeld|Mit Karte;Per E-Mail
Pazar kaçta bitiyor?|Um 13 Uhr|Um 9 Uhr;Um 15 Uhr`}],
l:[{t:`Marta f: Felix, was machst du am Sonntag?|Felix, pazar ne yapıyorsun?
Felix m: Ich will ins Schwimmbad gehen. Kommst du mit?|Havuza gitmek istiyorum. Gelir misin?
Marta f: Ich schwimme nicht gern. Wollen wir Rad fahren?|Yüzmeyi sevmem. Bisiklete binelim mi?
Felix m: Gute Idee! Aber mein Fahrrad ist kaputt.|İyi fikir! Ama bisikletim bozuk.
Marta f: Kein Problem, du nimmst das Rad von meinem Vater.|Sorun değil, babamın bisikletini alırsın.`,q:`Marta neyi sevmiyor?|Schwimmen|Rad fahren;Singen
Pazar günü ne yapıyorlar?|Sie fahren Rad.|Sie gehen schwimmen.;Sie bleiben zu Hause.
Felix kimin bisikletini alıyor?|Das Rad von Martas Vater|Das Rad von Marta;Das Rad von seinem Bruder`},
{t:`Verkäuferin f2: Guten Tag! Kann ich Ihnen helfen?|İyi günler! Yardımcı olabilir miyim?
Felix m: Ja, ich suche ein Hemd. In Weiß, bitte.|Evet, bir gömlek arıyorum. Beyaz lütfen.
Verkäuferin f2: Welche Größe haben Sie?|Bedeniniz kaç?
Felix m: 41. Was kostet das Hemd hier?|41. Buradaki gömlek ne kadar?
Verkäuferin f2: 35 Euro. Und das blaue ist im Angebot, nur 20.|35 avro. Mavi olan ise indirimde, sadece 20.
Felix m: Nein, ich brauche Weiß. Ich nehme es.|Hayır, bana beyaz lazım. Bunu alıyorum.`,q:`Felix ne alıyor?|Ein Hemd|Eine Hose;Eine Jacke
Hangi renk?|Weiß|Blau;Grau
Bedeni kaç?|41|40;35
Ne kadar ödüyor?|35 Euro|20 Euro;41 Euro`},
{t:`Anrufbeantworter f: Hallo, Felix, hier ist Oma. Vielen Dank für die Blumen!|Merhaba Felix, ben büyükannen. Çiçekler için çok teşekkürler!
Anrufbeantworter f: Kannst du am Dienstag zum Mittagessen kommen? Ich koche Fisch.|Salı günü öğle yemeğine gelebilir misin? Balık yapıyorum.
Anrufbeantworter f: Ruf mich bitte heute Abend an. Aber nicht nach neun, dann schlafe ich schon!|Beni bu akşam ara lütfen. Ama dokuzdan sonra arama, uyumuş olurum!`,q:`Büyükanne neye teşekkür ediyor?|Blumen|Kuchen;Einen Brief
Salı günü ne pişiriyor?|Fisch|Suppe;Fleisch
Felix ne zaman aramalı?|Heute vor neun|Heute nach neun;Am Dienstag`}],
y:`Müzik dinlemeyi severim.|Ich höre gern Musik.
Sinemaya gidelim mi?|Wollen wir ins Kino gehen?;Gehen wir ins Kino?
Peynir yemem.|Ich esse keinen Käse.
Paltoyu alıyorum.|Ich nehme den Mantel.;Ich kaufe den Mantel.
Dün evdeydim.|Ich war gestern zu Hause.;Gestern war ich zu Hause.`,
m:{task:"Bir arkadaşını hafta sonu için davet et. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Ne yapmak istediğini yaz","Günü ve saati yaz","Ne getireceğini yaz","Gelip gelmeyeceğini sor (soru)"],must:[["\\bam \\S+","Günü am ile yazdın"],["\\bum \\S+","Saati um ile yazdın"]],sample:"Liebe Sara,\n\nam Samstag gehen wir in den Park. Wir wollen Fußball spielen und dann zusammen essen. Wir treffen uns um elf Uhr am Eingang. Ich bringe Saft und Brot mit. Du kannst einen Salat mitbringen.\n\nHast du Zeit?\n\nDeniz"},
s:`Hafta sonu ne yaptığını sor.|Was machst du am Wochenende?
Müzik dinlemeyi sevdiğini söyle.|Ich höre gern Musik.
Havanın bugün güzel olduğunu söyle.|Das Wetter ist heute schön.
Bunun fazla pahalı olduğunu söyle.|Das ist zu teuer.
Davet için teşekkür et.|Danke für die Einladung!
Et yemediğini söyle.|Ich esse kein Fleisch.`});
