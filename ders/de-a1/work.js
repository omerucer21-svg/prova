K({k:"work",name:"İş ve meslekler",story:"Melike hastanede işe başladı. Yeni meslektaşlar, vardiyalar, molalar… Bu konuda işini ve çalışma saatlerini anlatmayı öğreneceksin.",
can:["Kısa bir iş ilanını ve iş mesajını anlarsın.","İşteki ilk gün konuşmasını anlarsın.","Mesleğini ve çalışma saatlerini anlatırsın.","İşin hakkında kısa bir mesaj yazarsın."],
w:`Ne iş yapıyorsun?|Kursta herkes mesleğini söylüyor.
der Beruf|meslek|Der Beruf ist nicht leicht.|Meslek kolay değil.
der Lehrer|öğretmen (erkek)|Der Lehrer kommt aus Bremen.|Öğretmen Bremenli.
die Lehrerin|öğretmen (kadın)|Die Lehrerin ist sehr nett.|Öğretmen çok nazik.
der Verkäufer|satış görevlisi|Der Verkäufer hilft mir.|Satış görevlisi bana yardım ediyor.
der Kellner|garson|Der Kellner bringt die Suppe.|Garson çorbayı getiriyor.
der Student|üniversite öğrencisi|Pablo ist Student.|Pablo üniversite öğrencisi.
der Fahrer|şoför|Der Fahrer wartet hier.|Şoför burada bekliyor.
der Mechaniker|tamirci|Mein Onkel ist Mechaniker.|Amcam tamirci.
der Polizist|polis memuru|Der Polizist hilft den Leuten.|Polis insanlara yardım ediyor.
die Krankenschwester|hemşire|Melike ist Krankenschwester.|Melike hemşire.
arbeiten|çalışmak|Wir arbeiten zusammen.|Birlikte çalışıyoruz.
was|ne|Was machen Sie beruflich?|Ne iş yapıyorsunuz?

İş yerinde|Melike'nin ilk günü.
die Arbeit|iş|Die Arbeit beginnt um sechs.|İş altıda başlıyor.
die Firma|şirket, firma|Die Firma ist in Frankfurt.|Şirket Frankfurt'ta.
das Büro|ofis, büro|Das Büro ist im zweiten Stock.|Ofis ikinci katta.
der Chef|patron, şef|Der Chef ist heute nicht da.|Şef bugün yok.
der Kollege|iş arkadaşı|Mein Kollege heißt Tim.|İş arkadaşımın adı Tim.
der Computer|bilgisayar|Der Computer ist langsam.|Bilgisayar yavaş.
die Pause|mola|Die Pause ist um zwölf.|Mola on ikide.
wichtig|önemli|Das ist sehr wichtig.|Bu çok önemli.
helfen|yardım etmek|Kannst du mir helfen?|Bana yardım edebilir misin?
zeigen|göstermek|Ich möchte dir das Büro zeigen.|Sana ofisi göstermek istiyorum.
viel|çok (miktar)|Ich habe heute viel Arbeit.|Bugün çok işim var.
wenig|az|Wir haben wenig Zeit.|Az vaktimiz var.

İş arıyorum|Pablo'nun paraya ihtiyacı var.
der Job|iş (genelde geçici)|Der Job ist im Café.|İş kafede.
die Stelle|iş, pozisyon; yer|Die Stelle ist noch frei.|Pozisyon hâlâ boş.
die Anzeige|ilan|Die Anzeige ist im Internet.|İlan internette.
arbeitslos|işsiz|Mein Freund ist arbeitslos.|Arkadaşım işsiz.
suchen|aramak|Wir suchen eine Verkäuferin.|Bir satış görevlisi arıyoruz.
verdienen|(para) kazanmak|Wie viel verdienen Sie?|Ne kadar kazanıyorsunuz?
brauchen|ihtiyaç duymak|Wir brauchen einen Fahrer.|Bir şoföre ihtiyacımız var.
können|-ebilmek|Sie können am Montag beginnen.|Pazartesi başlayabilirsiniz.
müssen|zorunda olmak|Wir müssen früh aufstehen.|Erken kalkmak zorundayız.
frei haben|izinli olmak, işi olmamak|Am Sonntag möchte ich frei haben.|Pazar günü izinli olmak istiyorum.
gut|iyi|Ihr Deutsch ist gut.|Almancanız iyi.
schlecht|kötü|Die Arbeitszeit ist schlecht.|Çalışma saatleri kötü.

Gün biterken|Vardiya bitti, herkes yorgun.
machen|yapmak|Was machen wir jetzt?|Şimdi ne yapıyoruz?
fertig|hazır; bitmiş|Ich bin fertig.|İşim bitti.
leicht|kolay; hafif|Die Arbeit ist leicht.|İş kolay.
bringen|getirmek|Können Sie mir Wasser bringen?|Bana su getirebilir misiniz?
geben|vermek|Können Sie mir den Schlüssel geben?|Bana anahtarı verebilir misiniz?
sagen|söylemek|Was möchten Sie sagen?|Ne söylemek istiyorsunuz?
sitzen|oturmak|Wir sitzen im Büro.|Ofiste oturuyoruz.
stehen|ayakta durmak; bulunmak|Die Kellner stehen den ganzen Tag.|Garsonlar bütün gün ayakta.
aber|ama|Ich bin müde, aber glücklich.|Yorgunum ama mutluyum.
glücklich|mutlu|Melike ist heute glücklich.|Melike bugün mutlu.
täglich|her gün|Ich arbeite täglich acht Stunden.|Her gün sekiz saat çalışıyorum.`,
g:{title:"können, müssen ve Lehrer / Lehrerin",scene:"Melike neler yapabildiğini ve yapması gerekenleri konuşuyor.",rules:[
{h:"-ebilmek ve zorunda olmak",p:"Können ve müssen ikinci sırada durur, asıl fiil yalın hâliyle cümlenin sonuna gider. Ich ve er / sie aynıdır, ek almaz: ich kann, er kann.",t:[["ich kann, du kannst, er kann, wir können","","yapabilirim, …"],["ich muss, du musst, er muss, wir müssen","","zorundayım, …"],["Ich kann heute arbeiten.","","Bugün çalışabilirim."],["Ich muss heute arbeiten.","","Bugün çalışmak zorundayım."]],ex:[["Kannst du am Samstag kommen?","Cumartesi gelebilir misin?"],["Melike muss früh aufstehen.","Melike erken kalkmak zorunda."]],
gaps:[["Ich ___ gut Deutsch sprechen.","kann",["kanne","können"],"İyi Almanca konuşabilirim.","ich: kann, ek yok."],["Er ___ heute lange arbeiten.","muss",["musst","müsst"],"Bugün uzun çalışmak zorunda.","er: muss, ek yok."],["Wir ___ um sechs beginnen.","müssen",["muss","müsst"],"Altıda başlamak zorundayız.","wir: müssen."],["Kannst du mir ___?","helfen",["hilfst","hilft"],"Bana yardım edebilir misin?","Asıl fiil yalın hâliyle sonda."],["Ich muss am Montag ___.","arbeiten",["arbeite","arbeitet"],"Pazartesi çalışmak zorundayım.","Asıl fiil yalın hâliyle sonda."]]},
{h:"Erkek ve kadın meslekleri",p:"Kadınlar için mesleğin sonuna çoğu zaman -in gelir. Mesleğini söylerken ein ya da eine kullanılmaz: Ich bin Lehrer.",t:[["der Lehrer → die Lehrerin","","öğretmen"],["der Verkäufer → die Verkäuferin","","satış görevlisi"],["der Arzt → die Ärztin","","doktor"],["der Kollege → die Kollegin","","iş arkadaşı"]],ex:[["Lena ist Lehrerin.","Lena öğretmen."],["Meine Kollegin heißt Sara.","İş arkadaşımın adı Sara."]],
gaps:[["Meine Mutter ist ___.","Verkäuferin",["Verkäufer","eine Verkäufer"],"Annem satış görevlisi.","Kadın: -in."],["Ich bin ___.","Fahrer",["ein Fahrer","der Fahrer"],"Ben şoförüm.","Meslekte ein kullanılmaz."],["Meine ___ heißt Sara.","Kollegin",["Kollege","Kollegen"],"İş arkadaşımın (kadın) adı Sara.","Kollege → Kollegin."],["Er ist ___.","Lehrer",["Lehrerin","Lehrers"],"O (erkek) öğretmen.","Erkek: -in yok."]]}]},
c:{title:"İşini anlat",scene:"Melike telefonda annesine işini anlatıyor.",b:`Ich arbeite im Krankenhaus.|Hastanede çalışıyorum.
Ich muss früh aufstehen.|Erken kalkmak zorundayım.
Können Sie mir helfen?|Bana yardım edebilir misiniz?
Meine Kollegen sind sehr nett.|İş arkadaşlarım çok nazik.
Was sind Sie von Beruf?|Mesleğiniz ne?
Am Sonntag habe ich frei.|Pazar günü izinliyim.`,y:`Ofiste çalışıyorum.|Ich arbeite im Büro.|im Büro
Bugün çalışmak zorundayım.|Ich muss heute arbeiten.;Heute muss ich arbeiten.|muss … arbeiten
Bir iş arıyorum.|Ich suche einen Job.;Ich suche eine Stelle.;Ich suche eine Arbeit.|der Job → einen
Pazartesi başlayabilirim.|Ich kann am Montag beginnen.;Ich kann am Montag anfangen.;Am Montag kann ich beginnen.;Am Montag kann ich anfangen.|kann … beginnen`},
r:{title:"Garson aranıyor",scene:"Pablo bir kafenin camında bu ilanı görüyor.",intro:"Bir iş ilanı okuyorsun. Önce bir kez baştan sona oku.",gloss:"ab sofort=hemen;pro Stunde=saatte;Erfahrung=deneyim;Trinkgeld=bahşiş;Team=ekip",text:["Café Blume sucht Kellner oder Kellnerin, ab sofort!","Sie arbeiten am Freitag und am Samstag, von 16 bis 22 Uhr. Sie verdienen 14 Euro pro Stunde und bekommen Trinkgeld.","Sie sprechen gut Deutsch und ein bisschen Englisch. Erfahrung ist nicht wichtig. Wir zeigen Ihnen alles.","Unser Team ist jung und nett. In der Pause können Sie bei uns essen.","Rufen Sie Frau Blume an: 069 44 12 80."],qs:`Kafe kimi arıyor?|Einen Kellner oder eine Kellnerin|Einen Fahrer;Eine Verkäuferin|Café Blume sucht Kellner oder Kellnerin, ab sofort!
Hangi günler çalışılıyor?|Am Freitag und am Samstag|Am Samstag und am Sonntag;Von Montag bis Freitag|Sie arbeiten am Freitag und am Samstag, von 16 bis 22 Uhr.
Saatlik ücret ne kadar?|14 Euro|16 Euro;22 Euro|Sie verdienen 14 Euro pro Stunde und bekommen Trinkgeld.
Ne önemli değil?|Erfahrung|Deutsch;Englisch|Erfahrung ist nicht wichtig.
Molada ne yapılabiliyor?|Essen|Schlafen;Nach Hause gehen|In der Pause können Sie bei uns essen.`},
l:{title:"Hastanede ilk gün",scene:"Melike yeni iş arkadaşı Tim ile tanışıyor.",lines:`Tim m: Guten Morgen! Du bist Melike, richtig?|Günaydın! Sen Melike'sin, değil mi?
Melike f: Ja, guten Morgen! Und du bist der Chef?|Evet, günaydın! Sen de şefsin?
Tim m: Nein, nein! Ich bin dein Kollege Tim. Die Chefin heißt Frau Doktor Wolf.|Yok yok! Ben iş arkadaşın Tim. Şefin adı Doktor Wolf.
Melike f: Ach so! Wann beginnt die Arbeit?|Ha, öyle mi! İş ne zaman başlıyor?
Tim m: Um sechs. Und wir arbeiten bis zwei.|Altıda. İkiye kadar çalışıyoruz.
Melike f: Und wann ist die Pause?|Peki mola ne zaman?
Tim m: Um halb zehn. Wir trinken dann zusammen Kaffee.|Dokuz buçukta. O zaman birlikte kahve içeriz.
Melike f: Schön! Müssen wir auch am Wochenende arbeiten?|Güzel! Hafta sonu da çalışmak zorunda mıyız?
Tim m: Ja, manchmal. Aber diese Woche hast du am Sonntag frei.|Evet, bazen. Ama bu hafta pazar günü izinlisin.
Melike f: Sehr gut!|Çok iyi!`,qs:`Tim kim?|Ein Kollege|Der Chef;Ein Arzt|2
İş kaçta bitiyor?|Um zwei|Um sechs;Um zehn|4
Mola kaçta?|Um 9:30 Uhr|Um 10:30 Uhr;Um 10:00 Uhr|6
Molada ne yapıyorlar?|Sie trinken Kaffee.|Sie essen eine Suppe.;Sie schlafen.|6
Melike bu hafta ne zaman izinli?|Am Sonntag|Am Samstag;Am Montag|8`},
s:{title:"İş görüşmesi",scene:"Café Blume'yi aradın, şimdi görüşmedesin.",rep:`Ich suche einen Job.|Bir iş arıyorum.
Ich kann am Montag beginnen.|Pazartesi başlayabilirim.
Wann beginnt die Arbeit?|İş ne zaman başlıyor?
Ich muss heute lange arbeiten.|Bugün uzun çalışmak zorundayım.
Meine Kollegen sind nett.|İş arkadaşlarım nazik.`,me:"Aday",other:"Frau Blume",g:"f2",role:`Guten Tag! Was sind Sie von Beruf?|Ich bin Student.|Öğrenci olduğunu söyle (Student).
Können Sie am Samstag arbeiten?|Ja, am Samstag kann ich arbeiten.|Evet de, cumartesi çalışabileceğini söyle.
Sehr gut. Sprechen Sie auch Englisch?|Ja, ein bisschen.|Evet de, biraz.
Haben Sie noch Fragen?|Wann beginnt die Arbeit?|İşin ne zaman başladığını sor.
Um vier Uhr.|Gut. Vielen Dank!|Tamam de, çok teşekkür et.`,own:["İşini ya da istediğin işi anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Mesleğin","Nerede çalıştığın","Çalışma saatlerin","Neyi yapmak zorunda olduğun"],["Ich bin … von Beruf.","Ich arbeite in …","Die Arbeit beginnt um …","Ich muss …","Am … habe ich frei."],"Ich bin Verkäufer von Beruf. Ich arbeite in einem Geschäft im Zentrum. Die Arbeit beginnt um neun Uhr. Ich muss viel stehen. Meine Kollegen sind nett. Am Sonntag habe ich frei."]},
y:{title:"İşini yaz",scene:"Eski bir arkadaşın soruyor: “Was machst du jetzt?”",order:["Hallo Elif,","ich arbeite jetzt im Krankenhaus.","Ich muss um sechs beginnen, aber die Kollegen sind nett.","Am Sonntag habe ich frei.","Und was machst du?","Melike"],task:"Şimdi arkadaşına kendi işini ya da istediğin işi yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Ne iş yaptığını yaz","Çalışma saatlerini yaz","Yapmak zorunda olduğun bir şeyi yaz","Bir soru sor"],starts:["Hallo Elif,","ich bin … von Beruf.","Ich arbeite von … bis …","Ich muss …","Und was machst du?"],must:[["arbeit|beruf|job|stelle","İşinden söz ettin"],["\\b(muss|kann)\\b","muss ya da kann kullandın"]],sample:"Hallo Elif,\n\nich bin Fahrer von Beruf und arbeite in Frankfurt. Ich arbeite von sieben bis vier Uhr. Ich muss früh aufstehen, aber die Arbeit ist gut. Mein Chef ist nett. Am Wochenende habe ich frei.\n\nWo arbeitest du jetzt?\n\nDeniz"},
t:{scene:"İlk hafta bitti.",r:`Wir suchen einen Fahrer. Sie arbeiten von Montag bis Freitag.|Kimi arıyorlar?|Einen Fahrer|Einen Kellner;Einen Lehrer
Heute ist das Büro geschlossen. Sie können morgen ab neun anrufen.|Ne zaman aranabilir?|Morgen|Heute;Am Sonntag
Tim muss am Samstag arbeiten, aber am Sonntag hat er frei.|Tim cumartesi ne yapıyor?|Er arbeitet.|Er hat frei.;Er schläft.`,l:`f: Was sind Sie von Beruf? ~m: Ich bin Mechaniker.|Adam ne iş yapıyor?|Tamirci|Garson;Şoför
m: Ist der Chef da? ~f: Nein, er kommt um elf.|Şef ne zaman geliyor?|On birde|Onda;On ikide
f: Kannst du mir helfen? ~m: Ja, aber ich habe nur zehn Minuten Zeit.|Adamın ne kadar vakti var?|10 dakika|20 dakika;Hiç yok`,y:`Mola on ikide.|Die Pause ist um zwölf.;Die Pause ist um zwölf Uhr.
Bana yardım edebilir misin?|Kannst du mir helfen?
İşim bitti.|Ich bin fertig.`,s:`Bir iş aradığını söyle.|Ich suche einen Job.
Bugün çalışmak zorunda olduğunu söyle.|Ich muss heute arbeiten.
Pazar günü izinli olduğunu söyle.|Am Sonntag habe ich frei.`}});
