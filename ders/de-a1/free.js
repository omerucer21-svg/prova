K({k:"free",name:"Boş zaman ve hobiler",story:"Melike'nin ilk boş hafta sonu. Jonas'ın bir sürü fikri var. Bu konuda hobilerinden söz etmeyi ve birini davet etmeyi öğreneceksin.",
can:["Bir davet mesajını ve etkinlik ilanını anlarsın.","Hafta sonu planı yapılan konuşmayı anlarsın.","Hobilerini anlatır, birini davet eder, daveti kabul ya da reddedersin.","Kısa bir davet yazarsın."],
w:`Ne yapmayı seversin?|Jonas hobilerini sayıyor.
die Freizeit|boş zaman|Was machst du in der Freizeit?|Boş zamanında ne yaparsın?
das Hobby|hobi|Mein Hobby ist Tanzen.|Hobim dans etmek.
der Sport|spor|Sport ist gesund.|Spor sağlıklıdır.
der Fußball|futbol; futbol topu|Der Fußball ist im Garten.|Futbol topu bahçede.
spielen|oynamak; (çalgı) çalmak|Wir spielen am Samstag Fußball.|Cumartesi futbol oynuyoruz.
schwimmen|yüzmek|Die Kinder schwimmen gern.|Çocuklar yüzmeyi sever.
tanzen|dans etmek|Wir tanzen heute Abend.|Bu akşam dans ediyoruz.
singen|şarkı söylemek|Lena und Mia singen gern.|Lena ve Mia şarkı söylemeyi sever.
lesen|okumak|Ich möchte heute lesen.|Bugün okumak istiyorum.
fotografieren|fotoğraf çekmek|Hier darf man nicht fotografieren.|Burada fotoğraf çekmek yasak.
gern|seve seve, memnuniyetle|Ich koche gern.|Yemek yapmayı severim.
laufen|koşmak; yürümek|Wir laufen am Morgen im Park.|Sabahları parkta koşuyoruz.

Evde bir akşam|Dışarısı soğuk, herkes içeride.
die Musik|müzik|Die Musik ist schön.|Müzik güzel.
hören|duymak, dinlemek|Wir hören gern Musik.|Müzik dinlemeyi severiz.
das Buch|kitap|Das Buch ist sehr gut.|Kitap çok iyi.
die Zeitung|gazete|Mein Vater liest die Zeitung.|Babam gazete okuyor.
sehen|görmek|Ich kann dich nicht sehen.|Seni göremiyorum.
fernsehen|televizyon izlemek|Am Abend möchte Jonas fernsehen.|Jonas akşam televizyon izlemek istiyor.
der Film|film|Der Film ist lang.|Film uzun.
das Spiel|oyun; maç|Das Spiel beginnt um acht.|Maç sekizde başlıyor.
das Foto|fotoğraf|Das Foto ist schön.|Fotoğraf güzel.
das Internet|internet|Das Internet ist heute langsam.|İnternet bugün yavaş.
das Handy|cep telefonu|Mein Handy ist neu.|Telefonum yeni.
lachen|gülmek|Wir lachen viel zusammen.|Birlikte çok gülüyoruz.

Dışarı çıkalım|Cumartesi planı yapılıyor.
das Kino|sinema|Das Kino ist im Zentrum.|Sinema merkezde.
das Theater|tiyatro|Das Theater ist sehr alt.|Tiyatro çok eski.
das Konzert|konser|Das Konzert ist am Freitag.|Konser cuma günü.
der Park|park|Der Park ist groß.|Park büyük.
der Ausflug|gezi, günübirlik tur|Der Ausflug ist am Sonntag.|Gezi pazar günü.
spazieren gehen|yürüyüşe çıkmak|Wollen wir spazieren gehen?|Yürüyüşe çıkalım mı?
besuchen|ziyaret etmek|Wir besuchen heute Lena.|Bugün Lena'yı ziyaret ediyoruz.
treffen|buluşmak; rastlamak|Ich möchte Freunde treffen.|Arkadaşlarla buluşmak istiyorum.
mitkommen|birlikte gelmek|Möchtest du mitkommen?|Birlikte gelmek ister misin?
wollen|istemek|Wir wollen ins Kino gehen.|Sinemaya gitmek istiyoruz.
vielleicht|belki|Vielleicht kommt Pablo auch.|Belki Pablo da gelir.
auch|de/da, ayrıca|Ich komme auch.|Ben de geliyorum.

Parti var!|Jonas otuz yaşına giriyor.
die Party|parti|Die Party ist bei Jonas.|Parti Jonas'ta.
einladen|davet etmek|Ich möchte dich einladen.|Seni davet etmek istiyorum.
die Einladung|davet|Danke für die Einladung!|Davet için teşekkürler!
Herzlichen Glückwunsch!|Tebrikler! Kutlarım!|Herzlichen Glückwunsch! Du bist jetzt dreißig.|Kutlarım! Artık otuz yaşındasın.
Prost!|Şerefe!|Wir trinken Saft. Prost!|Meyve suyu içiyoruz. Şerefe!
Bis bald!|Yakında görüşürüz!|Danke für alles. Bis bald!|Her şey için teşekkürler. Yakında görüşürüz!
Schönes Wochenende!|İyi hafta sonları!|Es ist Freitag. Schönes Wochenende!|Bugün cuma. İyi hafta sonları!
Gute Nacht!|İyi geceler!|Ich bin müde. Gute Nacht!|Yorgunum. İyi geceler!
Kein Problem.|Sorun değil.|Du kommst später? Kein Problem.|Daha sonra mı geliyorsun? Sorun değil.
lieben|sevmek (aşkla)|Wir lieben Musik.|Müziği çok seviyoruz.
alle|hepsi, herkes|Alle sind da.|Herkes burada.
bei|-in yanında, -de|Wir essen heute bei Lena.|Bugün Lena'da yemek yiyoruz.`,
g:{title:"gern, wollen ve ünlüsü değişen fiiller",scene:"Herkes ne yapmayı sevdiğini söylüyor.",rules:[
{h:"Severek yapmak: gern",p:"Bir şeyi yapmayı sevdiğini söylemek için fiilin arkasına gern eklenir: Ich lese gern. Sevmiyorsan nicht gern denir.",t:[["Ich koche gern.","","Yemek yapmayı severim."],["Ich koche nicht gern.","","Yemek yapmayı sevmem."],["Was machst du gern?","","Ne yapmayı seversin?"]],ex:[["Wir spielen gern Fußball.","Futbol oynamayı severiz."],["Tanzt du gern?","Dans etmeyi sever misin?"]],
gaps:[["Ich höre ___ Musik.","gern",["gut","gerne nicht"],"Müzik dinlemeyi severim.","Sevmek = fiil + gern."],["Er liest ___ gern.","nicht",["kein","nein"],"Okumayı sevmez.","nicht gern."],["Was machst du ___?","gern",["mag","viel gern"],"Ne yapmayı seversin?","Soruda da gern."],["Singst du gern? Nein, ich singe ___.","nicht gern",["gern nicht","kein gern"],"Şarkı söylemeyi sever misin? Hayır, sevmem.","nicht, gern'in önünde."]]},
{h:"wollen ve lesen, sehen, treffen",p:"Wollen, können gibi davranır: ich will, du willst, er will; asıl fiil sona gider. Lesen, sehen, treffen, fahren'de du ve er ile ünlü değişir.",t:[["ich will, du willst, er will, wir wollen","","istiyorum, …"],["lesen → du liest, er liest","","okumak"],["sehen → du siehst, er sieht","","görmek"],["treffen → du triffst, er trifft","","buluşmak"]],ex:[["Willst du ins Kino gehen?","Sinemaya gitmek istiyor musun?"],["Lena liest ein Buch.","Lena bir kitap okuyor."]],
gaps:[["Ich ___ heute tanzen.","will",["wolle","willst"],"Bugün dans etmek istiyorum.","ich: will, ek yok."],["Jonas ___ gern Zeitung.","liest",["lest","lese"],"Jonas gazete okumayı sever.","er: liest."],["___ du den Film heute?","Siehst",["Sehst","Sieht"],"Filmi bugün mü izliyorsun?","du: siehst."],["Lena ___ am Samstag Freunde.","trifft",["trefft","triffst"],"Lena cumartesi arkadaşlarıyla buluşuyor.","sie: trifft."],["Wollen wir heute ___?","schwimmen",["schwimmt","schwimme"],"Bugün yüzelim mi?","wollen varsa fiil yalın hâliyle sonda."]]}]},
c:{title:"Hafta sonu planı",scene:"Jonas ve Melike plan yapıyor.",b:`Ich lese gern Bücher.|Kitap okumayı severim.
Was machst du am Wochenende?|Hafta sonu ne yapıyorsun?
Wollen wir ins Kino gehen?|Sinemaya gidelim mi?
Jonas spielt gern Fußball.|Jonas futbol oynamayı sever.
Ich komme gern mit.|Seve seve gelirim.
Lena trifft heute eine Freundin.|Lena bugün bir arkadaşıyla buluşuyor.`,y:`Müzik dinlemeyi severim.|Ich höre gern Musik.|gern
Birlikte gelmek ister misin?|Möchtest du mitkommen?;Willst du mitkommen?;Kommst du mit?|mitkommen
Yemek yapmayı sevmem.|Ich koche nicht gern.|nicht gern
Davet için teşekkürler!|Danke für die Einladung!;Vielen Dank für die Einladung!|die Einladung`},
r:{title:"Jonas'ın daveti",scene:"Jonas herkese aynı mesajı gönderdi.",intro:"Bir davet okuyorsun. Önce bir kez baştan sona oku.",gloss:"werde=oluyorum;feiern=kutlamak;unten=aşağıda;Nachbarn=komşular;Geschenke=hediyeler",text:["Liebe Freunde,","ich werde dreißig! Ich möchte mit euch feiern: am Samstag, 14. November, um 19 Uhr. Die Party ist nicht in der Wohnung, sie ist unten im Garten.","Melike kocht und Lena bringt den Kuchen mit. Ihr könnt Salat oder Saft mitbringen. Bitte keine Geschenke!","Pablo spielt Gitarre und wir tanzen. Um 23 Uhr müssen wir leise sein, die Nachbarn schlafen dann.","Kommt ihr? Schreibt mir bitte bis Mittwoch. Jonas"],qs:`Jonas kaç yaşına giriyor?|Dreißig|Neunzehn;Dreiundzwanzig|ich werde dreißig!
Parti nerede?|Im Garten|In der Wohnung;Im Restaurant|Die Party ist nicht in der Wohnung, sie ist unten im Garten.
Misafirler ne getirebilir?|Salat oder Saft|Kuchen;Geschenke|Ihr könnt Salat oder Saft mitbringen.
Kim müzik yapıyor?|Pablo|Lena;Jonas|Pablo spielt Gitarre und wir tanzen.
Ne zamana kadar cevap vermek gerek?|Bis Mittwoch|Bis Samstag;Bis Montag|Schreibt mir bitte bis Mittwoch.`},
l:{title:"Pazar günü ne yapalım?",scene:"Lena Melike'yi arıyor.",lines:`Lena f2: Hallo, Melike! Was machst du am Sonntag?|Merhaba Melike! Pazar ne yapıyorsun?
Melike f: Ich weiß noch nicht. Vielleicht lese ich ein Buch.|Daha bilmiyorum. Belki kitap okurum.
Lena f2: Wir machen einen Ausflug. Kommst du mit?|Biz geziye gidiyoruz. Gelir misin?
Melike f: Ja, gern! Wohin fahrt ihr?|Evet, seve seve! Nereye gidiyorsunuz?
Lena f2: An einen See. Die Kinder wollen schwimmen.|Bir göle. Çocuklar yüzmek istiyor.
Melike f: Schön! Ich schwimme nicht gern, aber ich gehe gern spazieren.|Güzel! Yüzmeyi sevmem ama yürüyüşü severim.
Lena f2: Kein Problem. Kannst du etwas zu essen mitbringen?|Sorun değil. Yiyecek bir şey getirebilir misin?
Melike f: Natürlich. Ich mache einen Salat. Wann fahren wir?|Tabii. Salata yaparım. Ne zaman gidiyoruz?
Lena f2: Um zehn. Wir holen dich ab.|Onda. Seni alırız.
Melike f: Super! Bis Sonntag!|Süper! Pazar görüşürüz!`,qs:`Nereye gidiyorlar?|An einen See|Ins Kino;In den Park|4
Kim yüzmek istiyor?|Die Kinder|Melike;Lena|4
Melike neyi sever?|Spazieren gehen|Schwimmen;Fußball spielen|5
Melike ne getiriyor?|Einen Salat|Einen Kuchen;Ein Buch|7
Kaçta gidiyorlar?|Um zehn|Um elf;Um neun|8`},
s:{title:"Davet et",scene:"Bir arkadaşını hafta sonu için davet ediyorsun.",rep:`Was machst du gern?|Ne yapmayı seversin?
Ich spiele gern Fußball.|Futbol oynamayı severim.
Wollen wir ins Kino gehen?|Sinemaya gidelim mi?
Ich komme gern mit.|Seve seve gelirim.
Danke für die Einladung!|Davet için teşekkürler!`,me:"Sen",other:"Tim",g:"m",role:`Hallo! Was machst du am Samstag?|Ich gehe ins Kino. Kommst du mit?|Sinemaya gittiğini söyle, gelip gelmediğini sor.
Leider nein. Ich mag Kino nicht.|Was machst du gern?|Ne yapmayı sevdiğini sor.
Ich tanze gern.|Wollen wir tanzen gehen?|Dansa gitmeyi öner.
Ja, super! Wann?|Am Samstag um acht.|Cumartesi sekizde de.
Sehr gut. Bis Samstag!|Ja, bis Samstag!|Evet, cumartesi görüşürüz de.`,own:["Boş zamanını anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Hobin","Bunu ne zaman yaptığın","Kiminle yaptığın","Neyi yapmayı sevmediğin"],["Mein Hobby ist …","Ich … gern.","Am Wochenende …","Ich treffe …","Ich … nicht gern."],"Mein Hobby ist Sport. Ich spiele gern Fußball. Am Samstag spiele ich immer mit Freunden im Park. Am Abend höre ich Musik oder sehe einen Film. Ich koche nicht gern."]},
y:{title:"Bir davet yaz",scene:"Bu kez sen bir şey planlıyorsun.",order:["Hallo Tim,","am Freitag koche ich türkisch.","Möchtest du kommen? Lena und Pablo kommen auch.","Wir essen um sieben und hören dann Musik.","Hast du Zeit?","Melike"],task:"Şimdi bir arkadaşını davet et. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Ne yaptığını yaz","Günü ve saati yaz","Ne getirebileceğini yaz","Gelip gelmeyeceğini sor (soru)"],starts:["Hallo …,","am Samstag …","Die Party beginnt um …","Du kannst … mitbringen.","Kommst du?"],must:[["\\bam \\S+","Günü am ile yazdın"],["\\bum \\S+","Saati um ile yazdın"],["mitbring|bring","Ne getireceğini yazdın"]],sample:"Hallo Sara,\n\nam Samstag habe ich Geburtstag. Ich mache eine Party in der Wohnung. Die Party beginnt um acht Uhr. Wir essen, hören Musik und tanzen. Du kannst einen Salat mitbringen. Mein Bruder kommt auch.\n\nHast du Zeit?\n\nDeniz"},
t:{scene:"Parti bitti, komşular uyuyor.",r:`Konzert im Park: Sonntag um 17 Uhr. Kinder kommen kostenlos.|Konser nerede?|Im Park|Im Theater;Im Kino
Tim spielt gern Fußball, aber er schwimmt nicht gern.|Tim ne yapmayı sever?|Fußball spielen|Schwimmen;Tanzen
Lieber Jonas, danke für die Einladung! Leider muss ich am Samstag arbeiten.|Bu kişi partiye neden gelmiyor?|Er muss arbeiten.|Er ist krank.;Er hat Besuch.`,l:`f: Liest du gern? ~m: Nein, ich sehe lieber Filme.|Adam ne yapmayı sever?|Film izlemeyi|Okumayı;Koşmayı
m: Wollen wir morgen spazieren gehen? ~f: Ja, um elf im Park.|Yarın ne yapıyorlar?|Yürüyüş|Yüzme;Alışveriş
f: Was ist dein Hobby? ~m: Ich fotografiere gern.|Hobisi ne?|Fotoğraf|Futbol;Müzik`,y:`Dans etmeyi severim.|Ich tanze gern.
Sinemaya gidelim mi?|Wollen wir ins Kino gehen?;Gehen wir ins Kino?
Parti cumartesi günü.|Die Party ist am Samstag.`,s:`Hafta sonu ne yaptığını sor.|Was machst du am Wochenende?
Seve seve geleceğini söyle.|Ich komme gern mit.
Davet için teşekkür et.|Danke für die Einladung!`}});
