K({k:"time",name:"Zaman ve günler",story:"Melike'nin ilk haftası dolu: kurs, randevu, alışveriş. Bu konuda saati, günleri ve planını söylemeyi öğreneceksin.",
can:["Kısa bir programı ve buluşma mesajını anlarsın.","Gün ve saat üzerine bir konuşmayı anlarsın.","Bir günün nasıl geçtiğini anlatır, buluşma saati kararlaştırırsın.","Gününü anlatan kısa bir mesaj yazarsın."],
w:`Saat kaç?|Melike'nin telefonu Türkiye saatinde kalmış.
die Zeit|zaman, vakit|Ich habe keine Zeit.|Vaktim yok.
die Uhr|saat (alet); saat …|Die Uhr ist neu.|Saat yeni.
die Stunde|saat (süre); ders saati|Eine Stunde hat 60 Minuten.|Bir saat 60 dakikadır.
die Minute|dakika|Eine Minute, bitte!|Bir dakika lütfen!
halb|buçuk (sonraki saatten önce)|Es ist halb acht.|Saat yedi buçuk.
das Viertel|çeyrek|Es ist Viertel nach neun.|Saat dokuzu çeyrek geçiyor.
vor|önce; (saatte) kala|Es ist zehn vor sechs.|Altıya on var.
nach|sonra; (saatte) geçe|Es ist fünf nach drei.|Üçü beş geçiyor.
um|(saat) …-de|Der Kurs beginnt um neun.|Kurs dokuzda başlıyor.
früh|erken|Sechs Uhr ist sehr früh.|Saat altı çok erken.
spät|geç|Es ist schon spät.|Saat geç oldu.
wann|ne zaman|Wann beginnt der Film?|Film ne zaman başlıyor?

Sabahtan geceye|Jonas gününü anlatıyor.
der Tag|gün|Der Tag ist lang.|Gün uzun.
der Morgen|sabah|Der Morgen ist kalt.|Sabah soğuk.
der Vormittag|öğleden önce|Am Vormittag lerne ich Deutsch.|Öğleden önce Almanca çalışıyorum.
der Mittag|öğle|Am Mittag esse ich eine Suppe.|Öğlen çorba içiyorum.
der Nachmittag|öğleden sonra|Am Nachmittag habe ich frei.|Öğleden sonra boşum.
der Abend|akşam|Am Abend koche ich.|Akşam yemek yapıyorum.
die Nacht|gece|Die Nacht ist kurz.|Gece kısa.
heute|bugün|Heute ist Montag.|Bugün pazartesi.
morgen|yarın|Ich komme morgen.|Yarın geliyorum.
jetzt|şimdi|Ich lerne jetzt.|Şimdi ders çalışıyorum.
später|daha sonra|Ich komme später.|Daha sonra geliyorum.
dann|sonra, o zaman|Ich dusche und dann frühstücke ich.|Duş alıyorum, sonra kahvaltı ediyorum.

Haftanın günleri|Buzdolabında bir takvim asılı.
der Montag|pazartesi|Am Montag beginnt der Kurs.|Kurs pazartesi başlıyor.
der Dienstag|salı|Am Dienstag arbeite ich.|Salı günü çalışıyorum.
der Mittwoch|çarşamba|Am Mittwoch koche ich.|Çarşamba yemek yapıyorum.
der Donnerstag|perşembe|Am Donnerstag kommt Lena.|Perşembe Lena geliyor.
der Freitag|cuma|Am Freitag habe ich keine Zeit.|Cuma vaktim yok.
der Samstag|cumartesi|Am Samstag kaufe ich Brot.|Cumartesi ekmek alıyorum.
der Sonntag|pazar|Am Sonntag schlafe ich lange.|Pazar günü uzun uyuyorum.
die Woche|hafta|Die Woche hat sieben Tage.|Hafta yedi gündür.
das Wochenende|hafta sonu|Das Wochenende ist kurz.|Hafta sonu kısa.
immer|her zaman|Er kommt immer spät.|O hep geç geliyor.
oft|sık sık|Ich koche oft.|Sık sık yemek yaparım.
manchmal|bazen|Manchmal lernen wir zusammen.|Bazen birlikte çalışırız.
nie|asla, hiç|Jonas kocht nie.|Jonas hiç yemek yapmaz.

Aylar ve doğum günleri|Doğum günün ne zaman?
der Monat|ay|Der Monat hat 30 Tage.|Ay 30 gün.
das Jahr|yıl|Das Jahr hat zwölf Monate.|Yıl on iki aydır.
der Januar|ocak|Im Januar ist es kalt.|Ocakta hava soğuk.
der März|mart|Mein Geburtstag ist im März.|Doğum günüm martta.
der Mai|mayıs|Im Mai habe ich Urlaub.|Mayısta izinliyim.
der Juli|temmuz|Im Juli ist es warm.|Temmuzda hava sıcak.
der Oktober|ekim|Der Kurs beginnt im Oktober.|Kurs ekimde başlıyor.
der Dezember|aralık|Im Dezember kommt meine Mutter.|Aralıkta annem geliyor.
der Geburtstag|doğum günü|Heute ist mein Geburtstag.|Bugün doğum günüm.
das Datum|tarih|Das Datum ist falsch.|Tarih yanlış.
der Feiertag|resmî tatil günü|Morgen ist ein Feiertag.|Yarın resmî tatil.
gestern|dün|Gestern war Sonntag.|Dün pazardı.
aufstehen|(yataktan) kalkmak|Ich möchte früh aufstehen.|Erken kalkmak istiyorum.
beginnen|başlamak|Wir beginnen um acht.|Sekizde başlıyoruz.`,
g:{title:"um, am, im ve fiilin yeri",scene:"Melike haftasını planlıyor.",rules:[
{h:"Ne zaman? um, am, im",p:"Saatte um, günlerde ve günün bölümlerinde am, ay ve mevsimde im kullanılır. Tek istisna gece: in der Nacht.",t:[["um acht Uhr","","saat sekizde"],["am Montag, am Abend","","pazartesi, akşam"],["im Mai, im Sommer","","mayısta, yazın"],["in der Nacht","","geceleyin"]],ex:[["Der Kurs beginnt um neun.","Kurs dokuzda başlıyor."],["Am Freitag arbeite ich.","Cuma günü çalışıyorum."],["Im Mai habe ich Geburtstag.","Mayısta doğum günüm var."]],
gaps:[["Ich komme ___ acht Uhr.","um",["am","im"],"Saat sekizde geliyorum.","Saatte um."],["___ Sonntag schlafe ich lange.","Am",["Im","Um"],"Pazar günü uzun uyuyorum.","Günlerde am."],["Der Kurs beginnt ___ Oktober.","im",["am","um"],"Kurs ekimde başlıyor.","Aylarda im."],["___ Abend koche ich.","Am",["Um","Im"],"Akşam yemek yapıyorum.","Günün bölümlerinde am."]]},
{h:"Fiil hep ikinci sırada",p:"Cümleye zamanla başlayabilirsin ama fiil ikinci sırada kalır, özne fiilin arkasına geçer. “İkinci kelime” değil, ikinci öge: Am Montag tek bir ögedir.",t:[["Ich arbeite am Montag.","","Pazartesi çalışıyorum."],["Am Montag arbeite ich.","","Pazartesi günü çalışıyorum."],["Wann arbeitest du?","","Ne zaman çalışıyorsun?"]],ex:[["Heute lerne ich Deutsch.","Bugün Almanca çalışıyorum."],["Um sieben frühstücken wir.","Yedide kahvaltı ediyoruz."]],
gaps:[["Heute ___ Deutsch.","lerne ich",["ich lerne","lernen ich"],"Bugün Almanca çalışıyorum.","Heute birinci sırada, fiil hemen arkasından gelir."],["Am Samstag ___ Lena.","kommt",["kommen","komme"],"Cumartesi Lena geliyor.","Lena = sie: kommt."],["Wann ___ der Kurs?","beginnt",["beginnen","beginne"],"Kurs ne zaman başlıyor?","Der Kurs = er: beginnt."],["Am Abend ___.","kochen wir",["wir kochen","kocht wir"],"Akşam yemek yapıyoruz.","Fiil ikinci sırada, özne sonra."],["Es ist ___ acht.","halb",["Viertel","um"],"Saat yedi buçuk.","Halb acht sekize yarım kala demektir: 7.30."]]}]},
c:{title:"Haftanı planla",scene:"Melike ve Jonas mutfakta takvime bakıyor.",b:`Der Kurs beginnt um neun.|Kurs dokuzda başlıyor.
Am Montag arbeite ich.|Pazartesi çalışıyorum.
Heute habe ich keine Zeit.|Bugün vaktim yok.
Wann kommst du nach Hause?|Eve ne zaman geliyorsun?
Es ist halb sieben.|Saat altı buçuk.
Im Juli habe ich Urlaub.|Temmuzda izinliyim.`,y:`Saat kaç?|Wie spät ist es?;Wie viel Uhr ist es?|Wie spät …?
Bugün cuma.|Heute ist Freitag.|Heute ist …
Akşam ders çalışıyorum.|Am Abend lerne ich.;Ich lerne am Abend.|Fiil ikinci sırada
Doğum günüm mayısta.|Mein Geburtstag ist im Mai.;Im Mai ist mein Geburtstag.|aylarda im`},
r:{title:"Pablo'nun programı",scene:"Pablo Melike'ye haftasını yazmış.",intro:"Bir mesaj okuyorsun. Önce bir kez baştan sona oku.",gloss:"von … bis=…-den …-e kadar;treffen=buluşmak;lange=uzun süre;frei=boş;Liebe Grüße=sevgiler",text:["Hallo Melike,","meine Woche ist voll! Von Montag bis Freitag habe ich am Vormittag Kurs, von neun bis zwölf. Am Dienstag und am Donnerstag arbeite ich am Abend im Restaurant.","Am Mittwochnachmittag lerne ich immer mit Anna. Am Samstag schlafe ich lange und am Abend koche ich.","Am Sonntag habe ich frei. Treffen wir uns um halb drei?","Liebe Grüße, Pablo"],qs:`Pablo'nun kursu kaçta bitiyor?|Um zwölf|Um neun;Um drei|Von Montag bis Freitag habe ich am Vormittag Kurs, von neun bis zwölf.
Pablo hangi günler çalışıyor?|Am Dienstag und am Donnerstag|Am Montag und am Freitag;Am Samstag und am Sonntag|Am Dienstag und am Donnerstag arbeite ich am Abend im Restaurant.
Çarşamba öğleden sonra ne yapıyor?|Er lernt.|Er kocht.;Er arbeitet.|Am Mittwochnachmittag lerne ich immer mit Anna.
Hangi gün buluşmak istiyor?|Am Sonntag|Am Samstag;Am Mittwoch|Am Sonntag habe ich frei.
Saat kaçta buluşmak istiyor?|14:30|15:30;13:30|Treffen wir uns um halb drei?`},
l:{title:"Sinema ne zaman?",scene:"Jonas ve Melike sinemaya gitmek istiyor.",lines:`Jonas m: Melike, hast du am Freitag Zeit?|Melike, cuma vaktin var mı?
Melike f: Nein, am Freitag arbeite ich bis zehn.|Hayır, cuma ona kadar çalışıyorum.
Jonas m: Und am Samstag?|Peki cumartesi?
Melike f: Am Samstag habe ich Zeit. Wann beginnt der Film?|Cumartesi vaktim var. Film ne zaman başlıyor?
Jonas m: Um acht. Nein, Moment, um halb neun.|Sekizde. Yok, dur, sekiz buçukta.
Melike f: Gut. Kommt Lena auch?|Güzel. Lena da geliyor mu?
Jonas m: Nein, sie hat keine Zeit. Mia hat Geburtstag.|Hayır, vakti yok. Mia'nın doğum günü.
Melike f: Oh! Wie alt ist sie?|Aa! Kaç yaşına giriyor?
Jonas m: Sieben. Wir essen um sechs, okay?|Yedi. Altıda yemek yiyoruz, tamam mı?
Melike f: Ja, sehr gern!|Evet, çok isterim!`,qs:`Hangi gün sinemaya gidiyorlar?|Am Samstag|Am Freitag;Am Sonntag|3
Film kaçta başlıyor?|20:30|20:00;21:30|4
Lena neden gelmiyor?|Mia hat Geburtstag.|Lena arbeitet.;Lena ist in Hamburg.|6
Mia kaç yaşına giriyor?|Sieben|Sechs;Acht|8
Kaçta yemek yiyorlar?|Um sechs|Um sieben;Um acht|8`},
s:{title:"Buluşma ayarla",scene:"Bir arkadaşınla buluşmak istiyorsun.",rep:`Hast du am Samstag Zeit?|Cumartesi vaktin var mı?
Der Kurs beginnt um neun.|Kurs dokuzda başlıyor.
Am Abend habe ich frei.|Akşam boşum.
Wie spät ist es?|Saat kaç?
Es ist halb acht.|Saat yedi buçuk.`,me:"Sen",other:"Lena",g:"f2",role:`Hallo! Hast du heute Zeit?|Nein, heute arbeite ich.|Hayır de, bugün çalıştığını söyle.
Schade! Und wann hast du Zeit?|Am Sonntag habe ich Zeit.|Pazar günü vaktin olduğunu söyle.
Sehr gut. Am Vormittag?|Nein, am Nachmittag.|Hayır de, öğleden sonra olduğunu söyle.
Okay. Wann kommst du?|Ich komme um drei.|Üçte geleceğini söyle.
Super! Bis Sonntag!|Bis Sonntag!|Pazar görüşürüz de.`,own:["Bir gününü anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Kaçta kahvaltı ettiğin","Ne zaman çalıştığın ya da ders çalıştığın","Akşam ne yaptığın","Hangi gün boş olduğun"],["Um sieben Uhr …","Am Vormittag …","Dann …","Am Abend …","Am Sonntag habe ich frei."],"Um sieben Uhr frühstücke ich. Am Vormittag arbeite ich. Am Nachmittag lerne ich Deutsch. Am Abend koche ich und dann lese ich. Am Sonntag habe ich frei. Dann schlafe ich lange."]},
y:{title:"Haftanı yaz",scene:"Pablo soruyor: “Wie ist deine Woche?”",order:["Hallo Pablo,","meine Woche ist auch voll.","Am Vormittag habe ich Kurs.","Am Nachmittag arbeite ich und am Abend lerne ich.","Hast du am Samstag Zeit?","Melike"],task:"Şimdi Pablo'ya kendi haftanı yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Hafta içi ne yaptığını yaz","En az bir saat yaz","Hafta sonunu yaz","Buluşmak için bir soru sor"],starts:["Hallo Pablo,","Am Montag …","Um … Uhr …","Am Wochenende …","Hast du am … Zeit?"],must:[["\\bam (mo|di|mi|do|fr|sa|so|vor|nach|abend|wochen)","Gün ya da günün bölümünü am ile söyledin"],["\\bum \\S+","Saati um ile söyledin"]],sample:"Hallo Pablo,\n\nam Montag und am Mittwoch habe ich Kurs. Der Kurs beginnt um neun Uhr. Am Dienstag arbeite ich lange. Am Abend koche ich oft. Am Wochenende habe ich frei. Am Samstag schlafe ich lange.\n\nHast du am Sonntag Zeit?\n\nDeniz"},
t:{scene:"Yeni bir hafta başlıyor.",r:`Die Bäckerei: Montag bis Samstag von 6 bis 18 Uhr, Sonntag von 8 bis 11 Uhr.|Fırın pazar günü kaçta açılıyor?|Um acht|Um sechs;Um elf
Lena arbeitet am Montag und am Mittwoch. Am Freitag hat sie frei.|Lena cuma ne yapıyor?|Sie hat frei.|Sie arbeitet.;Sie hat Kurs.
Mein Geburtstag ist im März, nicht im Mai.|Doğum günü hangi ayda?|Im März|Im Mai;Im Juli`,l:`f: Wie spät ist es? ~m: Es ist halb zehn.|Saat kaç?|9:30|10:30;10:00
m: Kommst du morgen? ~f: Nein, morgen nicht. Ich komme am Donnerstag.|Ne zaman geliyor?|Perşembe|Yarın;Salı
f: Der Film beginnt um Viertel nach sieben.|Film kaçta?|7:15|6:45;7:45`,y:`Bugün pazartesi.|Heute ist Montag.
Kurs dokuzda başlıyor.|Der Kurs beginnt um neun.;Der Kurs beginnt um neun Uhr.;Um neun beginnt der Kurs.
Vaktim yok.|Ich habe keine Zeit.`,s:`Saatin kaç olduğunu sor.|Wie spät ist es?
Cuma günü vaktin olduğunu söyle.|Am Freitag habe ich Zeit.
Filmin ne zaman başladığını sor.|Wann beginnt der Film?`}});
