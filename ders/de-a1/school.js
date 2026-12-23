K({k:"school",name:"Okul ve dil öğrenme",story:"Kursun son haftası. Melike ve Pablo A1 sınavına çalışıyor. Bu konuda dil öğrenmekten ve neler yaptığından söz etmeyi öğreneceksin.",
can:["Kurs ilanını ve sınav duyurusunu anlarsın.","Dersteki ve ders sonrasındaki konuşmayı anlarsın.","Anlamadığını söyler, dün ne yaptığını anlatırsın.","Geçen haftanı anlatan kısa bir mesaj yazarsın."],
w:`Sınıfta|Son haftanın ilk dersi.
die Schule|okul|Die Schule ist im Zentrum.|Okul merkezde.
der Kurs|kurs|Der Kurs ist bald fertig.|Kurs yakında bitiyor.
der Schüler|öğrenci (okul)|Der Schüler hat eine Frage.|Öğrencinin bir sorusu var.
die Sprache|dil|Die Sprache ist nicht schwer.|Dil zor değil.
das Wort|kelime|Das Wort ist neu.|Kelime yeni.
der Satz|cümle|Der Satz ist richtig.|Cümle doğru.
die Frage|soru|Die Frage ist leicht.|Soru kolay.
die Antwort|cevap|Die Antwort ist falsch.|Cevap yanlış.
lernen|öğrenmek; ders çalışmak|Wir lernen heute zusammen.|Bugün birlikte çalışıyoruz.
verstehen|anlamak|Ich kann das nicht verstehen.|Bunu anlayamıyorum.

Sınav yaklaşıyor|Pablo panikte, Melike sakin.
die Prüfung|sınav|Die Prüfung ist am Freitag.|Sınav cuma günü.
üben|alıştırma yapmak|Wir üben jeden Tag.|Her gün alıştırma yapıyoruz.
wiederholen|tekrarlamak|Können Sie das wiederholen?|Bunu tekrarlar mısınız?
erklären|açıklamak|Kannst du mir das Wort erklären?|Bana kelimeyi açıklar mısın?
antworten|cevap vermek|Sie müssen auf Deutsch antworten.|Almanca cevap vermeniz gerek.
Viel Glück!|Bol şans!|Morgen ist die Prüfung. Viel Glück!|Yarın sınav var. Bol şans!`,
g:{title:"Dün ne yaptın? Perfekt",scene:"Melike dün çok çalıştı ve bunu anlatmak istiyor.",rules:[
{h:"haben + ge…t, ge…en",p:"Geçmişte yaptığını anlatmak için haben ikinci sıraya, fiilin ge'li biçimi en sona gelir. Çoğu fiil ge…t, bazıları ge…en alır. Ver-, be-, er- ile başlayanlar ve -ieren'le bitenler ge almaz.",t:[["lernen → ich habe gelernt","","çalıştım"],["machen → ich habe gemacht","","yaptım"],["essen → ich habe gegessen","","yedim"],["verstehen → ich habe verstanden","","anladım"]],ex:[["Ich habe gestern Deutsch gelernt.","Dün Almanca çalıştım."],["Hast du den Satz verstanden?","Cümleyi anladın mı?"]],
gaps:[["Ich habe gestern viel ___.","gelernt",["lernen","gelernen"],"Dün çok çalıştım.","lernen → gelernt."],["Was hast du am Wochenende ___?","gemacht",["machst","gemachen"],"Hafta sonu ne yaptın?","machen → gemacht."],["Wir ___ Pizza gegessen.","haben",["sind","hat"],"Pizza yedik.","essen haben ile kurulur."],["Ich habe die Frage nicht ___.","verstanden",["geverstanden","verstehen"],"Soruyu anlamadım.","ver- ile başlayanlar ge almaz."],["Pablo ___ einen Brief geschrieben.","hat",["habt","ist"],"Pablo bir mektup yazdı.","er: hat."]]},
{h:"Gittim, geldim: sein",p:"Bir yerden bir yere gitmeyi anlatan fiiller haben yerine sein alır: gehen, fahren, kommen, fliegen. Bleiben de sein ile kurulur.",t:[["gehen → ich bin gegangen","","gittim (yürüyerek)"],["fahren → ich bin gefahren","","gittim (araçla)"],["kommen → ich bin gekommen","","geldim"],["bleiben → ich bin geblieben","","kaldım"]],ex:[["Wir sind nach Berlin gefahren.","Berlin'e gittik."],["Ich bin zu Hause geblieben.","Evde kaldım."]],
gaps:[["Ich ___ nach Hause gegangen.","bin",["habe","ist"],"Eve gittim.","gehen: sein."],["Lena ___ mit dem Zug gefahren.","ist",["hat","sind"],"Lena trenle gitti.","fahren: sein, sie ist."],["Wir sind am Sonntag zu Hause ___.","geblieben",["gebleibt","bleiben"],"Pazar günü evde kaldık.","bleiben → geblieben."],["Wann ___ du gekommen?","bist",["hast","bin"],"Ne zaman geldin?","kommen: sein, du bist."]]}]},
c:{title:"Dünü anlat",scene:"Ders arasında herkes dünü anlatıyor.",b:`Ich habe gestern viel gelernt.|Dün çok çalıştım.
Was hast du am Wochenende gemacht?|Hafta sonu ne yaptın?
Wir sind ins Kino gegangen.|Sinemaya gittik.
Ich habe das Wort nicht verstanden.|Kelimeyi anlamadım.
Können Sie das bitte wiederholen?|Bunu tekrarlar mısınız lütfen?
Die Prüfung ist am Freitag.|Sınav cuma günü.`,y:`Dün Almanca çalıştım.|Ich habe gestern Deutsch gelernt.;Gestern habe ich Deutsch gelernt.|habe … gelernt
Bir sorum var.|Ich habe eine Frage.|die Frage: eine
Berlin'e gittim (trenle).|Ich bin nach Berlin gefahren.;Ich bin mit dem Zug nach Berlin gefahren.|fahren: sein
Bunu anlamadım.|Ich habe das nicht verstanden.;Das habe ich nicht verstanden.|verstanden`},
r:{title:"Sınav duyurusu",scene:"Sınıfın kapısında bir kâğıt asılı.",intro:"Bir duyuru okuyorsun. Önce bir kez baştan sona oku.",gloss:"dauert=sürüyor;Teile=bölümler;erlaubt=serbest;Ergebnis=sonuç;Stift=kalem",text:["Prüfung Deutsch A1","Die Prüfung ist am Freitag, 18. Dezember, um 9 Uhr in Zimmer 12. Bitte kommen Sie schon um 8:30 Uhr!","Die Prüfung dauert 80 Minuten und hat vier Teile: Hören, Lesen, Schreiben und Sprechen.","Bringen Sie Ihren Ausweis und einen Stift mit. Handys und Wörterbücher sind nicht erlaubt.","Das Ergebnis bekommen Sie nach zwei Wochen per E-Mail. Viel Glück!"],qs:`Sınav kaçta başlıyor?|Um 9 Uhr|Um 8:30 Uhr;Um 12 Uhr|Die Prüfung ist am Freitag, 18. Dezember, um 9 Uhr in Zimmer 12.
Sınav kaç dakika sürüyor?|80|18;90|Die Prüfung dauert 80 Minuten und hat vier Teile: Hören, Lesen, Schreiben und Sprechen.
Ne getirmek gerekiyor?|Ausweis und Stift|Handy und Stift;Wörterbuch und Ausweis|Bringen Sie Ihren Ausweis und einen Stift mit.
Ne yasak?|Handys|Stifte;Ausweise|Handys und Wörterbücher sind nicht erlaubt.
Sonuç nasıl geliyor?|Per E-Mail|Per Brief;Am Telefon|Das Ergebnis bekommen Sie nach zwei Wochen per E-Mail.`},
l:{title:"Hafta sonu ne yaptın?",scene:"Pazartesi sabahı, ders başlamadan önce.",lines:`Pablo m2: Hallo, Melike! Was hast du am Wochenende gemacht?|Merhaba Melike! Hafta sonu ne yaptın?
Melike f: Am Samstag habe ich gearbeitet. Und am Sonntag habe ich gelernt.|Cumartesi çalıştım. Pazar da ders çalıştım.
Pablo m2: Den ganzen Tag?|Bütün gün mü?
Melike f: Nein, nur drei Stunden. Dann bin ich mit Lena spazieren gegangen. Und du?|Hayır, sadece üç saat. Sonra Lena'yla yürüyüşe çıktım. Ya sen?
Pablo m2: Ich bin nach Köln gefahren und habe einen Freund besucht.|Köln'e gittim, bir arkadaşımı ziyaret ettim.
Melike f: Schön! Und hast du auch gelernt?|Güzel! Peki ders de çalıştın mı?
Pablo m2: Leider nein. Ich habe mein Buch vergessen.|Maalesef hayır. Kitabımı unuttum.
Melike f: Oh, Pablo! Die Prüfung ist am Freitag!|Ah Pablo! Sınav cuma günü!
Pablo m2: Ich weiß. Können wir morgen zusammen üben?|Biliyorum. Yarın birlikte alıştırma yapabilir miyiz?
Melike f: Ja, um vier bei mir.|Evet, dörtte bende.`,qs:`Melike cumartesi ne yaptı?|Sie hat gearbeitet.|Sie hat gelernt.;Sie ist nach Köln gefahren.|1
Melike pazar günü kaç saat çalıştı?|Drei|Vier;Zwei|3
Pablo neredeydi?|In Köln|In Berlin;Zu Hause|4
Pablo neden ders çalışmadı?|Er hat das Buch vergessen.|Er war krank.;Er hat gearbeitet.|6
Yarın kaçta buluşuyorlar?|Um vier|Um drei;Um fünf|9`},
s:{title:"Derste konuş",scene:"Öğretmenle konuşuyorsun. Anlamadığını söylemekten çekinme.",rep:`Ich habe eine Frage.|Bir sorum var.
Das habe ich nicht verstanden.|Bunu anlamadım.
Können Sie das bitte wiederholen?|Bunu tekrarlar mısınız lütfen?
Ich habe gestern Deutsch gelernt.|Dün Almanca çalıştım.
Wir sind ins Kino gegangen.|Sinemaya gittik.`,me:"Kursiyer",other:"Öğretmen",g:"f",role:`Guten Morgen! Was haben Sie gestern gemacht?|Ich habe Deutsch gelernt.|Almanca çalıştığını söyle.
Sehr gut! Haben Sie noch Fragen?|Ja, ich habe eine Frage.|Evet de, bir sorun olduğunu söyle.
Ja, bitte?|Wann ist die Prüfung?|Sınavın ne zaman olduğunu sor.
Am Freitag um neun Uhr.|Können Sie das bitte wiederholen?|Tekrarlamasını iste.
Am Freitag um neun. Viel Glück!|Vielen Dank!|Çok teşekkür et.`,own:["Dün ne yaptığını anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Sabah ne yaptığın","Nereye gittiğin","Ne yediğin","Akşam ne yaptığın"],["Gestern habe ich …","Am Vormittag …","Ich bin … gegangen / gefahren.","Ich habe … gegessen.","Am Abend …"],"Gestern habe ich bis acht Uhr geschlafen. Am Vormittag habe ich Deutsch gelernt. Dann bin ich in die Stadt gefahren. Ich habe eine Suppe gegessen. Am Abend habe ich einen Film gesehen."]},
y:{title:"Geçen haftanı yaz",scene:"Bir arkadaşın soruyor: “Was hast du letzte Woche gemacht?”",order:["Hallo Jonas,","ich habe letzte Woche viel gelernt.","Am Freitag war die Prüfung und sie war nicht schwer!","Dann sind wir ins Restaurant gegangen.","Und was hast du gemacht?","Melike"],task:"Şimdi arkadaşına geçen haftanı yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Ne yaptığını yaz (haben ile)","Nereye gittiğini yaz (sein ile)","Nasıl olduğunu yaz","Bir soru sor"],starts:["Hallo …,","letzte Woche habe ich …","Am Samstag bin ich …","Das war …","Was hast du gemacht?"],must:[["\\b(habe|haben|hat)\\b.*ge?\\w*(t|en)\\b","haben ile geçmiş kurdun"],["\\b(bin|sind|ist)\\b.*(gegangen|gefahren|gekommen|geblieben|geflogen)","sein ile geçmiş kurdun"]],sample:"Hallo Sara,\n\nletzte Woche habe ich viel gearbeitet. Am Mittwoch habe ich Deutsch gelernt. Am Samstag bin ich nach Bremen gefahren und habe meinen Bruder besucht. Wir haben Fisch gegessen. Das war sehr schön!\n\nWas hast du gemacht?\n\nDeniz"},
t:{scene:"Son test. Bol şans!",r:`Deutschkurs A2 ab Januar: Montag und Mittwoch, 18 bis 20 Uhr.|Kurs ne zaman?|Akşam|Sabah;Öğlen
Gestern habe ich gearbeitet, heute habe ich frei.|Dün ne yaptı?|Er hat gearbeitet.|Er hat frei.;Er hat gelernt.
Pablo hat die Prüfung gemacht. Lesen war leicht, aber Hören war schwer.|Pablo için ne zordu?|Hören|Lesen;Schreiben`,l:`f: Haben Sie das verstanden? ~m: Nein. Können Sie es bitte wiederholen?|Adam ne istiyor?|Tekrar edilmesini|Bir kalem;Mola
m: Was hast du gestern gemacht? ~f: Ich bin ins Theater gegangen.|Kadın dün neredeydi?|Tiyatroda|Sinemada;Evde
f: Wann ist die Prüfung? Am Donnerstag? ~m: Nein, am Dienstag.|Sınav hangi gün?|Salı|Perşembe;Cuma`,y:`Bir sorum var.|Ich habe eine Frage.
Dün çalıştım (işte).|Ich habe gestern gearbeitet.;Gestern habe ich gearbeitet.
Eve gittim.|Ich bin nach Hause gegangen.;Ich bin nach Hause gefahren.`,s:`Bunu anlamadığını söyle.|Das habe ich nicht verstanden.
Tekrarlamasını iste.|Können Sie das bitte wiederholen?
Arkadaşına hafta sonu ne yaptığını sor.|Was hast du am Wochenende gemacht?`}});
