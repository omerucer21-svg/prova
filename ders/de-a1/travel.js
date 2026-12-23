K({k:"travel",name:"Seyahat ve otel",story:"Uzun bir hafta sonu geliyor. Melike ve Pablo Berlin'e gitmeye karar veriyor. Bu konuda oda ayırtmayı ve yolculuktan söz etmeyi öğreneceksin.",
can:["Otel ilanını ve yolculuk mesajını anlarsın.","Oteldeki giriş konuşmasını anlarsın.","Oda ayırtır, yolculuk planını anlatırsın.","Tatilden kısa bir kart yazarsın."],
w:`Yola çıkmadan|Bavul açık, liste uzun.
die Reise|yolculuk, seyahat|Die Reise ist lang.|Yolculuk uzun.
der Urlaub|tatil, izin|Der Urlaub beginnt morgen.|Tatil yarın başlıyor.
die Ferien|tatil (okul vb., çoğul)|Die Ferien sind im Juli.|Okul tatili temmuzda.
der Koffer|bavul|Der Koffer ist zu schwer.|Bavul fazla ağır.
das Gepäck|bagaj|Wo ist das Gepäck?|Bagaj nerede?
der Pass|pasaport|Der Pass ist in der Tasche.|Pasaport çantada.
der Ausweis|kimlik|Ihr Ausweis, bitte!|Kimliğiniz lütfen!
das Ticket|bilet|Das Ticket kostet 40 Euro.|Bilet 40 avro.
buchen|rezervasyon yapmak|Wir buchen heute ein Hotel.|Bugün otel ayırtıyoruz.
reisen|seyahat etmek|Wir reisen im Mai.|Mayısta seyahat ediyoruz.
schwer|zor; ağır|Die Tasche ist schwer.|Çanta ağır.
mitbringen|yanında getirmek|Was soll ich mitbringen?|Ne getireyim?

Havalimanı ve istasyon|Tren mi, uçak mı?
der Flughafen|havalimanı|Der Flughafen ist weit.|Havalimanı uzak.
das Flugzeug|uçak|Das Flugzeug ist voll.|Uçak dolu.
der Flug|uçuş|Der Flug dauert drei Stunden.|Uçuş üç saat sürüyor.
fliegen|uçmak, uçakla gitmek|Wir fliegen nach Izmir.|İzmir'e uçuyoruz.
die Abfahrt|kalkış|Die Abfahrt ist um neun.|Kalkış dokuzda.
die Ankunft|varış|Die Ankunft ist um eins.|Varış birde.
abfahren|kalkmak (araç)|Wann muss der Zug abfahren?|Trenin ne zaman kalkması gerekiyor?
ankommen|varmak|Wir möchten früh ankommen.|Erken varmak istiyoruz.
der Eingang|giriş|Der Eingang ist links.|Giriş solda.
der Ausgang|çıkış|Der Ausgang ist dort.|Çıkış orada.
bleiben|kalmak|Wir bleiben drei Tage.|Üç gün kalıyoruz.
von … bis|…-den …-e kadar|Von Freitag bis Montag habe ich Urlaub.|Cumadan pazartesiye izinliyim.

Otelde|Resepsiyonda Melike konuşuyor.
das Hotel|otel|Das Hotel ist im Zentrum.|Otel merkezde.
das Einzelzimmer|tek kişilik oda|Das Einzelzimmer kostet 70 Euro.|Tek kişilik oda 70 avro.
das Doppelzimmer|çift kişilik oda|Haben Sie noch ein Doppelzimmer?|Hâlâ çift kişilik odanız var mı?
reservieren|ayırtmak|Ich möchte ein Zimmer reservieren.|Bir oda ayırtmak istiyorum.
frei|boş; serbest; ücretsiz|Das Zimmer ist noch frei.|Oda hâlâ boş.
besetzt|dolu, meşgul|Die Toilette ist besetzt.|Tuvalet dolu.
die Information|bilgi; danışma|Die Information ist am Eingang.|Danışma girişte.
leider|maalesef|Wir haben leider kein Zimmer.|Maalesef odamız yok.
natürlich|tabii ki|Ja, natürlich!|Evet, tabii ki!
für|için|Ein Zimmer für zwei Personen, bitte.|İki kişilik bir oda lütfen.
zusammen|birlikte|Wir reisen zusammen.|Birlikte seyahat ediyoruz.
allein|yalnız|Reisen Sie allein?|Yalnız mı seyahat ediyorsunuz?

Gezerken|Berlin'de ilk gün.
das Land|ülke; kırsal|Das Land ist schön.|Ülke güzel.
das Ausland|yurt dışı|Meine Schwester lebt im Ausland.|Ablam yurt dışında yaşıyor.
das Meer|deniz|Das Meer ist warm.|Deniz sıcak.
der Strand|plaj, sahil|Der Strand ist sehr lang.|Plaj çok uzun.
der Berg|dağ|Der Berg ist hoch.|Dağ yüksek.
das Museum|müze|Das Museum ist heute geschlossen.|Müze bugün kapalı.
der Stadtplan|şehir haritası|Haben Sie einen Stadtplan?|Şehir haritanız var mı?
besichtigen|gezip görmek|Wir möchten das Museum besichtigen.|Müzeyi gezmek istiyoruz.
zurückkommen|geri gelmek|Wann möchtest du zurückkommen?|Ne zaman dönmek istiyorsun?
abholen|(birini/bir şeyi) gidip almak|Kannst du mich abholen?|Beni alabilir misin?
nur|sadece|Wir bleiben nur zwei Tage.|Sadece iki gün kalıyoruz.
Auf Wiedersehen!|Görüşmek üzere! (resmî)|Vielen Dank und auf Wiedersehen!|Çok teşekkürler, görüşmek üzere!`,
g:{title:"Ayrılan fiiller ve nach, in die",scene:"Pablo tren saatlerini soruyor.",rules:[
{h:"Öneki sona giden fiiller",p:"Abfahren, ankommen, zurückkommen gibi fiillerde önek cümlenin sonuna gider. Möchte ya da kann varsa fiil bölünmez, bütün hâliyle sonda durur.",t:[["abfahren → Der Zug fährt um neun ab.","","Tren dokuzda kalkıyor."],["ankommen → Wir kommen um eins an.","","Birde varıyoruz."],["Ich möchte früh ankommen.","","Erken varmak istiyorum."]],ex:[["Wann kommst du zurück?","Ne zaman dönüyorsun?"],["Ich hole dich am Bahnhof ab.","Seni istasyondan alıyorum."]],
gaps:[["Der Zug fährt um acht ___.","ab",["an","aus"],"Tren sekizde kalkıyor.","abfahren: ab sona gider."],["Wir kommen um zwölf in Berlin ___.","an",["ab","auf"],"On ikide Berlin'e varıyoruz.","ankommen: an sona gider."],["Wann kommst du ___?","zurück",["ab","zu"],"Ne zaman dönüyorsun?","zurückkommen: zurück sona gider."],["Ich ___ dich ab.","hole",["abhole","holen"],"Seni almaya geliyorum.","abholen: hole … ab."],["Wir möchten morgen ___.","abfahren",["fahren ab","fährt ab"],"Yarın yola çıkmak istiyoruz.","Möchten varsa fiil sonda ve bütün."]]},
{h:"Nereye? nach, in die, ans",p:"Şehir ve çoğu ülke için nach kullanılır. Artikelli ülkelerde in: in die Türkei, in die Schweiz. Denize ans Meer, eve nach Hause gidilir.",t:[["nach Berlin, nach Italien","","Berlin'e, İtalya'ya"],["in die Türkei, in die Schweiz","","Türkiye'ye, İsviçre'ye"],["ans Meer","","denize"],["nach Hause","","eve"]],ex:[["Wir fahren nach Hamburg.","Hamburg'a gidiyoruz."],["Im Sommer fliege ich in die Türkei.","Yazın Türkiye'ye uçuyorum."]],
gaps:[["Wir fahren ___ Berlin.","nach",["in","zu"],"Berlin'e gidiyoruz.","Şehir: nach."],["Ich fliege ___ Türkei.","in die",["nach","zur"],"Türkiye'ye uçuyorum.","Türkei artikelli bir ülke: in die."],["Im Juli fahren wir ___ Meer.","ans",["nach","in die"],"Temmuzda denize gidiyoruz.","das Meer: ans Meer."],["Ich gehe jetzt ___ Hause.","nach",["zu","in"],"Şimdi eve gidiyorum.","Eve: nach Hause."]]}]},
c:{title:"Yolculuğu planla",scene:"Pablo ve Melike biletlere bakıyor.",b:`Wir fahren nach Berlin.|Berlin'e gidiyoruz.
Der Zug fährt um neun ab.|Tren dokuzda kalkıyor.
Ich möchte ein Zimmer reservieren.|Bir oda ayırtmak istiyorum.
Wir bleiben drei Tage.|Üç gün kalıyoruz.
Ist das Frühstück inklusive?|Kahvaltı dâhil mi?
Wann kommst du zurück?|Ne zaman dönüyorsun?`,y:`Türkiye'ye uçuyorum.|Ich fliege in die Türkei.|in die Türkei
Bavul fazla ağır.|Der Koffer ist zu schwer.|der Koffer
Birde varıyoruz.|Wir kommen um eins an.;Wir kommen um ein Uhr an.|ankommen: … an
Boş odanız var mı?|Haben Sie ein Zimmer frei?;Haben Sie noch ein Zimmer frei?|Haben Sie … frei?`},
r:{title:"Hangi otel?",scene:"Melike iki kişi için uygun bir yer arıyor.",intro:"Bir otel ilanı okuyorsun. Önce bir kez baştan sona oku.",gloss:"pro Nacht=gecelik;inklusive=dâhil;ab=…-den itibaren;Haustiere=evcil hayvanlar;alle=bütün",text:["Hotel am Park, Berlin","Unser Hotel ist klein und ruhig. Es ist zehn Minuten zu Fuß vom Bahnhof. Alle Zimmer haben ein Bad mit Dusche.","Ein Einzelzimmer kostet 65 Euro, ein Doppelzimmer 90 Euro pro Nacht. Das Frühstück ist inklusive. Es gibt Frühstück von 7 bis 10 Uhr.","Sie können ab 14 Uhr ankommen. Leider sind Haustiere nicht möglich.","Reservieren Sie bitte per E-Mail."],qs:`Otel nasıl?|Klein und ruhig|Groß und neu;Klein und laut|Unser Hotel ist klein und ruhig.
Çift kişilik oda ne kadar?|90 Euro|65 Euro;155 Euro|Ein Einzelzimmer kostet 65 Euro, ein Doppelzimmer 90 Euro pro Nacht.
Kahvaltı için ne ödeniyor?|Nichts|10 Euro;7 Euro|Das Frühstück ist inklusive.
Odaya ne zaman girilebiliyor?|Ab 14 Uhr|Ab 10 Uhr;Ab 7 Uhr|Sie können ab 14 Uhr ankommen.
Nasıl rezervasyon yapılıyor?|Per E-Mail|Am Telefon;Am Bahnhof|Reservieren Sie bitte per E-Mail.`},
l:{title:"Otele giriş",scene:"Melike ve Pablo resepsiyonda.",lines:`Rezeption f2: Guten Tag! Willkommen im Hotel am Park!|İyi günler! Hotel am Park'a hoş geldiniz!
Melike f: Guten Tag! Mein Name ist Yılmaz. Wir haben zwei Zimmer reserviert.|İyi günler! Adım Yılmaz. İki oda ayırttık.
Rezeption f2: Moment, bitte. Ja, zwei Einzelzimmer für drei Nächte.|Bir dakika lütfen. Evet, üç gece için iki tek kişilik oda.
Melike f: Nein, nur für zwei Nächte. Von Freitag bis Sonntag.|Hayır, sadece iki gece. Cumadan pazara.
Rezeption f2: Ah ja, Entschuldigung. Ihre Ausweise, bitte.|Ah evet, pardon. Kimlikleriniz lütfen.
Pablo m2: Hier, bitte. Wann gibt es Frühstück?|Buyurun. Kahvaltı ne zaman?
Rezeption f2: Von sieben bis zehn, im Erdgeschoss.|Yediden ona kadar, zemin katta.
Pablo m2: Und wo ist der Aufzug?|Asansör nerede?
Rezeption f2: Dort rechts. Sie haben die Zimmer 21 und 22 im zweiten Stock.|Orada, sağda. Odalarınız ikinci katta, 21 ve 22.
Melike f: Vielen Dank!|Çok teşekkürler!`,qs:`Kaç gece kalıyorlar?|Zwei|Drei;Eine|3
Resepsiyon ne istiyor?|Die Ausweise|Die Tickets;Das Geld|4
Kahvaltı nerede?|Im Erdgeschoss|Im zweiten Stock;Im Zimmer|6
Asansör nerede?|Rechts|Links;Am Eingang|8
Odalar kaçıncı katta?|Im zweiten Stock|Im ersten Stock;Im dritten Stock|8`},
s:{title:"Oda ayırt",scene:"Bir oteli telefonla arıyorsun.",rep:`Ich möchte ein Zimmer reservieren.|Bir oda ayırtmak istiyorum.
Für zwei Nächte, bitte.|İki gece için lütfen.
Was kostet das Doppelzimmer?|Çift kişilik oda ne kadar?
Wann fährt der Zug ab?|Tren ne zaman kalkıyor?
Wir fahren nach Berlin.|Berlin'e gidiyoruz.`,me:"Misafir",other:"Resepsiyon",g:"m",role:`Hotel Sonne, guten Tag!|Guten Tag! Ich möchte ein Zimmer reservieren.|Selam ver, bir oda ayırtmak istediğini söyle.
Gern. Ein Einzelzimmer oder ein Doppelzimmer?|Ein Einzelzimmer, bitte.|Tek kişilik oda iste.
Wie lange bleiben Sie?|Ich bleibe zwei Nächte.|İki gece kalacağını söyle.
Gut. Das Zimmer kostet 70 Euro pro Nacht.|Ist das Frühstück inklusive?|Kahvaltının dâhil olup olmadığını sor.
Ja, natürlich.|Vielen Dank! Auf Wiederhören!|Çok teşekkür et, telefonda vedalaş.`,own:["Bir yolculuk planını anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Nereye gittiğin","Neyle gittiğin","Kaç gün kaldığın","Orada ne gezdiğin"],["Ich fahre nach …","Ich fahre mit …","Ich bleibe … Tage.","Ich möchte … besichtigen.","Am … komme ich zurück."],"Im Mai fahre ich nach Berlin. Ich fahre mit dem Zug. Er fährt um acht Uhr ab. Ich bleibe drei Tage. Das Hotel ist im Zentrum. Ich möchte ein Museum besichtigen. Am Sonntag komme ich zurück."]},
y:{title:"Tatilden kart",scene:"Melike Berlin'den Lena'ya kart yazıyor.",order:["Liebe Lena,","viele Grüße aus Berlin!","Unser Hotel ist klein, aber sehr schön.","Heute besichtigen wir ein Museum.","Kommst du auch einmal mit?","Deine Melike"],task:"Şimdi kendi tatil kartını yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver ve nerede olduğunu yaz","Oteli anlat","Ne yaptığını yaz","Ne zaman döneceğini yaz","Bir soru sor"],starts:["Liebe … / Lieber …,","viele Grüße aus …!","Das Hotel ist …","Heute …","Am … komme ich zurück."],must:[["hotel|zimmer","Kaldığın yeri anlattın"],["zur(ü|ue)ck","Ne zaman döneceğini yazdın"]],sample:"Lieber Jonas,\n\nviele Grüße aus Hamburg! Das Hotel ist im Zentrum und das Zimmer ist hell. Das Frühstück ist sehr lecker. Heute besichtigen wir die Stadt und morgen fahren wir ans Meer. Am Montag komme ich zurück.\n\nHolst du mich ab?\n\nDeniz"},
t:{scene:"Dönüş treni yolda.",r:`Abfahrt Berlin: 15:10 Uhr. Ankunft Frankfurt: 19:20 Uhr.|Tren Frankfurt'a kaçta varıyor?|Um 19:20 Uhr|Um 15:10 Uhr;Um 20:19 Uhr
Das Museum ist von Dienstag bis Sonntag geöffnet.|Müze hangi gün kapalı?|Am Montag|Am Sonntag;Am Dienstag
Wir fliegen am Samstag nach Izmir und bleiben eine Woche.|Ne kadar kalıyorlar?|Eine Woche|Einen Tag;Einen Monat`,l:`m: Haben Sie ein Doppelzimmer frei? ~f: Leider nein, nur ein Einzelzimmer.|Otelde ne var?|Tek kişilik oda|Çift kişilik oda;Hiç oda yok
f: Wo ist dein Pass? ~m: Im Koffer.|Pasaport nerede?|Bavulda|Çantada;Otelde
m: Wann kommst du zurück? ~f: Am Dienstagabend.|Ne zaman dönüyor?|Salı akşamı|Salı sabahı;Perşembe akşamı`,y:`Berlin'e gidiyorum.|Ich fahre nach Berlin.;Ich gehe nach Berlin.
Otel merkezde.|Das Hotel ist im Zentrum.
Üç gün kalıyoruz.|Wir bleiben drei Tage.`,s:`Bir oda ayırtmak istediğini söyle.|Ich möchte ein Zimmer reservieren.
Trenin ne zaman kalktığını sor.|Wann fährt der Zug ab?
İki gece kalacağını söyle.|Ich bleibe zwei Nächte.`}});
