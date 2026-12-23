K({k:"health",name:"Sağlık ve acil durumlar",story:"Grip mevsimi. Pablo öksürüyor ama restorana gitmekte ısrarlı. Melike bu sefer hem hemşire hem arkadaş. Bu konuda tavsiye vermeyi ve neden gelemediğini açıklamayı öğreneceksin.",
can:["Hastalıkta ne yapılacağını anlatan broşürü anlarsın.","Doktorla ve acil servisle konuşmayı anlarsın.","Şikâyetini söyler, tavsiye verirsin.","İşe gelemeyeceğini gerekçesiyle yazarsın."],
w:`Grip mevsimi|Pablo üç kazakla kapıda duruyor.
die Gesundheit|sağlık|Die Gesundheit ist wichtiger als die Arbeit.|Sağlık işten önemlidir.
die Erkältung|soğuk algınlığı|Eine Erkältung dauert ungefähr eine Woche.|Soğuk algınlığı yaklaşık bir hafta sürer.
erkältet|üşütmüş|Pablo ist stark erkältet.|Pablo fena üşütmüş.
die Grippe|grip|Die Grippe ist schlimmer als eine Erkältung.|Grip, soğuk algınlığından beterdir.
der Husten|öksürük|Der Husten ist nachts sehr stark.|Öksürük geceleri çok şiddetli.
der Schnupfen|nezle|Ich habe seit Montag Schnupfen.|Pazartesiden beri nezleyim.
die Kopfschmerzen|baş ağrısı (çoğul)|Die Kopfschmerzen sind heute besser.|Baş ağrım bugün daha iyi.
Mir ist schlecht.|Midem bulanıyor.|Mir ist schlecht. Ich kann nichts essen.|Midem bulanıyor. Hiçbir şey yiyemiyorum.
blass|solgun|Du bist ja ganz blass!|Bembeyaz olmuşsun!

Muayenehanede|Bekleme odasında yedi kişi var.
der Zahnarzt|diş hekimi|Der Zahnarzt hat heute keine Zeit.|Diş hekiminin bugün vakti yok.
die Sprechstunde|muayene saatleri|Die Sprechstunde ist von acht bis zwölf.|Muayene saatleri sekizden on ikiye.
das Wartezimmer|bekleme odası|Das Wartezimmer ist voll.|Bekleme odası dolu.
untersuchen|muayene etmek; incelemek|Die Ärztin möchte Sie untersuchen.|Doktor sizi muayene etmek istiyor.
die Krankenkasse|sağlık sigortası kurumu|Die Krankenkasse bezahlt das Medikament.|İlacı sağlık sigortası ödüyor.
die Salbe|merhem|Die Salbe ist für den Rücken.|Merhem sırt için.
die Tropfen|damla (çoğul)|Die Tropfen sind für die Nase.|Damla burun için.
gegen|-e karşı; (saat) civarı|Haben Sie etwas gegen Husten?|Öksürüğe karşı bir şeyiniz var mı?
weil|çünkü (yan cümle, fiil sonda)|Ich bleibe zu Hause, weil ich krank bin.|Evde kalıyorum çünkü hastayım.

Vücut|Melike'nin servisindeki poster.
das Knie|diz|Mein Knie tut beim Laufen weh.|Koşarken dizim ağrıyor.
der Finger|parmak|Der Finger ist nicht gebrochen.|Parmak kırık değil.
die Haut|deri, cilt|Die Haut braucht im Winter Creme.|Cildin kışın kreme ihtiyacı var.
das Herz|kalp|Das Herz ist gesund.|Kalp sağlıklı.
der Magen|mide|Der Magen tut mir weh.|Midem ağrıyor.
das Blut|kan|Das Blut geht ins Labor.|Kan laboratuvara gidiyor.
stark|güçlü; sert (kahve vb.)|Die Schmerzen sind sehr stark.|Ağrılar çok şiddetli.
schwach|zayıf, güçsüz|Nach der Grippe war ich noch schwach.|Gripten sonra hâlâ halsizdim.
fit|formda|Jetzt bin ich wieder fit.|Şimdi yine formdayım.

Acil!|Restoranın mutfağından bir çığlık geliyor.
der Unfall|kaza|Der Unfall war in der Küche.|Kaza mutfakta oldu.
fallen|düşmek|Vorsicht, die Gläser fallen!|Dikkat, bardaklar düşüyor!
plötzlich|aniden|Plötzlich war alles dunkel.|Aniden her yer karardı.
schlimm|kötü, vahim|Zum Glück ist es nicht schlimm.|Neyse ki kötü bir şey yok.
verletzt|yaralı|Ist jemand verletzt?|Yaralı var mı?
sich verletzen|yaralanmak|Köche verletzen sich oft an der Hand.|Aşçılar sık sık ellerinden yaralanır.
der Notfall|acil durum|Das ist ein Notfall!|Bu acil bir durum!
der Notarzt|acil doktoru|Der Notarzt kommt sofort.|Acil doktoru hemen geliyor.
der Krankenwagen|ambulans|Der Krankenwagen ist schon da.|Ambulans geldi bile.
die Notaufnahme|acil servis|Die Notaufnahme ist Tag und Nacht offen.|Acil servis gece gündüz açık.`,
g:{title:"weil ve Du solltest …",scene:"Pablo bahane buluyor, Melike öğüt veriyor.",rules:[
{h:"Çünkü: weil, fiil en sonda",p:"Weil bir sebep söyler ve çekimli fiili cümlenin en sonuna iter. İki fiil varsa çekimli olan en sonda kalır: weil ich arbeiten muss. Denn aynı anlamdadır ama sırayı değiştirmez.",t:[["Ich komme nicht. Ich bin krank.","iki ayrı cümle"],["Ich komme nicht, weil ich krank bin.","fiil sonda"],["…, weil ich arbeiten muss.","iki fiil: muss en sonda"],["…, weil ich gefallen bin.","geçmişte: bin en sonda"]],ex:[["Er hustet, weil er erkältet ist.","Öksürüyor çünkü üşütmüş."],["Warum gehst du nicht? – Weil ich müde bin.","Neden gitmiyorsun? – Yorgun olduğum için."]],
gaps:[["Ich bleibe im Bett, weil ich krank ___.","bin",["ist","habe"],"Yatakta kalıyorum çünkü hastayım.","ich: bin, en sonda."],["Pablo kommt nicht, weil er zum Arzt ___.","gehen muss",["muss gehen","geht muss"],"Pablo gelmiyor çünkü doktora gitmesi lazım.","Çekimli fiil en sonda: muss."],["Sie nimmt Tropfen, ___ sie Schnupfen hat.","weil",["denn","deshalb"],"Damla kullanıyor çünkü nezle.","Fiil sonda: weil."],["Ich war nicht da, weil ich mich ___.","verletzt habe",["habe verletzt","verletzt bin"],"Gelmedim çünkü yaralandım.","habe en sonda."],["Er geht zum Arzt, ___ sein Knie tut weh.","denn",["weil","trotzdem"],"Doktora gidiyor çünkü dizi ağrıyor.","Fiil ikinci sırada kalmış: denn."]]},
{h:"Tavsiye: du solltest",p:"Öğüt verirken sollte kullan, asıl fiil sona gider. An deiner Stelle würde ich … de çok duyulur: “Senin yerinde olsam …”",t:[["ich / er sollte","-meliyim, -meli"],["du solltest","-melisin"],["wir / Sie sollten","-meliyiz, -melisiniz"],["Du solltest nicht rauchen.","Sigara içmemelisin."]],ex:[["Du solltest viel Tee trinken.","Bol çay içmelisin."],["Sie sollten zum Arzt gehen.","Doktora gitmelisiniz."]],
gaps:[["Du ___ heute im Bett bleiben.","solltest",["sollten","sollte"],"Bugün yatakta kalmalısın.","du: solltest."],["Herr Beck, Sie ___ mehr schlafen.","sollten",["solltest","sollte"],"Bay Beck, daha çok uyumalısınız.","Sie: sollten."],["Pablo sollte nicht ___.","arbeiten",["arbeitet","gearbeitet"],"Pablo çalışmamalı.","Asıl fiil yalın ve sonda."],["Was ___ ich gegen den Husten tun?","sollte",["solltest","sollten"],"Öksürüğe karşı ne yapmalıyım?","ich: sollte."]]}]},
c:{title:"Neden gelmiyorsun?",scene:"Pablo'nun şefi telefonda.",b:`Ich bleibe zu Hause, weil ich erkältet bin.|Üşüttüğüm için evde kalıyorum.
Du solltest zum Arzt gehen.|Doktora gitmelisin.
Haben Sie etwas gegen Husten?|Öksürüğe karşı bir şeyiniz var mı?
Er hat sich am Finger verletzt.|Parmağından yaralandı.
Wir müssen sofort den Notarzt rufen.|Hemen acil doktorunu çağırmalıyız.
Seit wann haben Sie die Schmerzen?|Ağrılarınız ne zamandan beri var?`,y:`Hasta olduğum için gelmiyorum.|Ich komme nicht, weil ich krank bin.|weil … bin
Çok uyumalısın.|Du solltest viel schlafen.|du solltest
Midem bulanıyor.|Mir ist schlecht.;Mir ist übel.|Mir ist …
Başım ağrıyor.|Ich habe Kopfschmerzen.;Mein Kopf tut weh.;Mir tut der Kopf weh.|Kopfschmerzen`},
r:{title:"Hasta mısın?",scene:"Eczanenin önünde bedava bir broşür duruyor.",intro:"Bir sağlık broşürü oku. Ne zaman evde kalınır, ne zaman doktora gidilir?",gloss:"Fieber=ateş;atmen=nefes almak;Krankmeldung=hastalık bildirimi;sich ausruhen=dinlenmek;dritten=üçüncü",text:["Erkältung oder Grippe? Das sollten Sie wissen","Eine Erkältung kommt langsam. Sie haben Schnupfen, ein bisschen Husten und sind müde. Nach einer Woche ist meistens alles vorbei. Bleiben Sie zu Hause, trinken Sie viel und schlafen Sie genug.","Eine Grippe kommt plötzlich. Am Morgen sind Sie noch fit, am Abend haben Sie 39 Grad Fieber und starke Kopfschmerzen. Dann sollten Sie zum Arzt gehen. Rufen Sie vorher an, weil das Wartezimmer im Winter oft voll ist.","Sie können nicht zur Arbeit gehen? Informieren Sie Ihren Chef sofort. In vielen Firmen brauchen Sie ab dem vierten Tag eine Krankmeldung vom Arzt.","Achtung: Können Sie nicht gut atmen oder haben Sie Schmerzen am Herzen? Das ist ein Notfall! Rufen Sie sofort die 112 an."],qs:`Soğuk algınlığı nasıl başlar?|Langsam|Plötzlich;Mit hohem Fieber|Eine Erkältung kommt langsam.
Gripte ne yapılmalı?|Zum Arzt gehen|Sport machen;Die 112 anrufen|Dann sollten Sie zum Arzt gehen.
Doktora gitmeden neden aramalı?|Das Wartezimmer ist oft voll.|Der Arzt ist oft krank.;Es ist billiger.|weil das Wartezimmer im Winter oft voll ist
Birçok firmada rapor ne zaman gerekiyor?|Ab dem vierten Tag|Ab dem ersten Tag;Nach einer Woche|In vielen Firmen brauchen Sie ab dem vierten Tag eine Krankmeldung vom Arzt.
112 ne zaman aranır?|Bei Schmerzen am Herzen|Bei Schnupfen;Bei 38 Grad Fieber|haben Sie Schmerzen am Herzen? Das ist ein Notfall!`},
l:{title:"Pablo'nun parmağı",scene:"Pablo hasta hasta işe gitti. Az sonra Melike'nin telefonu çaldı.",lines:`Pablo m2: Melike? Ich habe mich in den Finger geschnitten.|Melike? Parmağımı kestim.
Melike f: Oh nein! Ist es schlimm?|Eyvah! Kötü mü?
Pablo m2: Es kommt viel Blut. Und mir ist schlecht.|Çok kan geliyor. Midem de bulanıyor.
Melike f: Setz dich hin und halt die Hand hoch. Drückst du ein sauberes Handtuch auf den Finger?|Otur ve elini yukarıda tut. Parmağına temiz bir havlu bastırıyor musun?
Pablo m2: Ja, mein Chef hat eins geholt. Soll er den Krankenwagen rufen?|Evet, şefim getirdi. Ambulans çağırsın mı?
Melike f: Nein, aber du solltest in die Notaufnahme fahren. Mit dem Taxi, nicht allein!|Hayır, ama acil servise gitmelisin. Taksiyle, yalnız değil!
Pablo m2: Aber heute kommen fünfzig Gäste!|Ama bugün elli müşteri geliyor!
Melike f: Pablo, du bist erkältet und verletzt. Du kochst heute nicht mehr.|Pablo, hem üşütmüşsün hem yaralısın. Bugün artık yemek yapmıyorsun.
Pablo m2: Okay. Bist du heute im Krankenhaus?|Tamam. Bugün hastanede misin?
Melike f: Ja, bis acht. Ich warte am Eingang auf dich.|Evet, sekize kadar. Girişte seni bekliyorum.`,qs:`Pablo'ya ne oldu?|Er hat sich geschnitten.|Er ist gefallen.;Er hat Fieber.|0
Parmağına ne bastırıyor?|Ein Handtuch|Eine Salbe;Eis|3
Hastaneye nasıl gitmeli?|Mit dem Taxi|Mit dem Krankenwagen;Zu Fuß|5
Pablo neden kalmak istiyor?|Es kommen viele Gäste.|Er hat keine Schmerzen.;Der Chef ist krank.|6
Melike onu nerede bekliyor?|Am Eingang|Im Wartezimmer;Im Restaurant|9`},
s:{title:"Doktorda ve arkadaşınla",scene:"Üç gündür hastasın, doktora gittin.",rep:`Ich habe seit drei Tagen Husten.|Üç gündür öksürüyorum.
Mir ist schlecht und ich habe Kopfschmerzen.|Midem bulanıyor ve başım ağrıyor.
Ich kann nicht arbeiten, weil ich Fieber habe.|Ateşim olduğu için çalışamıyorum.
Du solltest mehr Tee trinken.|Daha çok çay içmelisin.
Gute Besserung!|Geçmiş olsun!`,me:"Hasta",other:"Doktor",g:"f2",role:`Guten Tag! Was fehlt Ihnen?|Ich habe starken Husten.|Şiddetli öksürüğün olduğunu söyle.
Seit wann haben Sie das?|Seit drei Tagen.|Üç gündür de.
Haben Sie auch Fieber?|Ja, gestern hatte ich neununddreißig Grad.|Evet de, dün 39 derece olduğunu söyle.
Sie sollten diese Woche nicht arbeiten.|Brauche ich ein Medikament?|İlaca ihtiyacın olup olmadığını sor.
Ja, nehmen Sie diese Tropfen.|Wie oft soll ich sie nehmen?|Ne sıklıkla alman gerektiğini sor.`,own:["Son hastalığını ya da küçük bir kazanı anlat. Yaklaşık 45 saniye:",["Ne zaman, ne olduğu","Nerenin ağrıdığı","Kimin yardım ettiği","Neden bir yere gidemediğin (weil)","Hasta bir arkadaşa tavsiyen"],["Letzten Winter …","… hat wehgetan.","Ich konnte nicht …, weil …","Der Arzt hat gesagt: …","Man sollte …"],"Letzten Winter hatte ich eine starke Grippe. Ich hatte Fieber, Husten und Kopfschmerzen. Mein Bruder hat Suppe gekocht und Tropfen geholt. Ich war eine Woche zu Hause, weil ich sehr schwach war. Der Arzt hat gesagt: viel schlafen und viel trinken. Man sollte nicht krank zur Arbeit gehen."]},
y:{title:"Bugün gelemiyorum",scene:"Hastasın, bugün kursa ya da işe gidemeyeceksin.",task:"Öğretmenine ya da şefine bir e-posta yaz. En az 5 cümle, 45 kelime civarı.",points:["Neden gelemediğin (weil)","Ne zamandan beri hasta olduğun","Doktorun ne dediği","Ne zaman döneceğin","Bir soru sor"],starts:["Liebe Frau …, / Lieber Herr …,","leider kann ich heute nicht kommen, weil …","Seit gestern …","Die Ärztin sagt, …","Können Sie mir …?"],must:[["\\bweil\\b","weil ile sebebini yazdın"],["\\bseit\\b","Ne zamandan beri olduğunu yazdın"]],sample:"Liebe Frau Weber,\n\nleider kann ich heute nicht zum Kurs kommen, weil ich krank bin. Seit Sonntag habe ich Fieber und starken Husten. Ich war gestern beim Arzt. Er sagt, ich sollte drei Tage im Bett bleiben. Am Freitag komme ich wieder.\n\nKönnen Sie mir bitte die Hausaufgaben schicken?\n\nViele Grüße\nDeniz"},
t:{scene:"Pablo'nun parmağında dört dikiş var. Bir hafta mutfak yok.",r:`Praxis Dr. Sommer: Sprechstunde Mo–Fr 8–12 Uhr, Di und Do auch 15–18 Uhr. Im Notfall: 112.|Çarşamba saat 16'da ne olur?|Die Praxis ist zu.|Dr. Sommer ist da.;Man kann anrufen.
Nehmen Sie dreimal am Tag zehn Tropfen, immer nach dem Essen. Nicht für Kinder unter zwölf!|Damla ne zaman alınır?|Nach dem Essen|Vor dem Essen;Nur am Abend
Tim spielt heute nicht mit, weil er sich gestern am Knie verletzt hat. Er sieht aber zu.|Tim bugün ne yapıyor?|Er sieht zu.|Er spielt mit.;Er ist im Krankenhaus.`,l:`f: Du bist so blass! Hast du Fieber? ~m: Nein, aber mir ist seit heute Morgen schlecht.|Adamın nesi var?|Midesi bulanıyor|Ateşi var;Başı ağrıyor
m: Haben Sie etwas gegen Schnupfen? ~f: Ja, diese Tropfen. Aber Sie sollten sie nur eine Woche nehmen.|Konuşma nerede geçiyor?|Eczanede|Restoranda;Diş hekiminde
f: Notruf 112, was ist passiert? ~m2: Ein Unfall auf der Gartenstraße! Eine Frau ist vom Fahrrad gefallen.|Ne oldu?|Bir kadın bisikletten düştü|İki araba çarpıştı;Bir evde yangın çıktı`,y:`Doktora gitmelisin.|Du solltest zum Arzt gehen.;Du solltest zur Ärztin gehen.
Yorgun olduğum için evde kalıyorum.|Ich bleibe zu Hause, weil ich müde bin.;Weil ich müde bin, bleibe ich zu Hause.
Öksürüğe karşı bir şeyiniz var mı?|Haben Sie etwas gegen Husten?;Haben Sie etwas gegen den Husten?`,s:`Üç gündür hasta olduğunu söyle.|Ich bin seit drei Tagen krank.
Çok su içmesini tavsiye et.|Du solltest viel Wasser trinken.
Hasta olduğun için gelemediğini söyle.|Ich kann nicht kommen, weil ich krank bin.`}});
