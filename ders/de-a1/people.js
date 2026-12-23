K({k:"people",name:"İnsanlar ve aile",story:"Melike İzmir'den Frankfurt'a taşındı. Bugün ev arkadaşı Jonas'la tanışıyor. Bu konuda selam vermeyi, kendini ve aileni tanıtmayı öğreneceksin.",
can:["Birinin kendini ve ailesini tanıttığı kısa mesajı anlarsın.","İki kişinin tanışma konuşmasını anlarsın.","Kendini ve aileni sesli tanıtır, basit soru sorarsın.","Kendini tanıtan kısa bir mesaj yazarsın."],
w:`Merhaba!|Melike kapıyı çalıyor. Jonas açıyor.
Hallo!|Merhaba!|Hallo! Ich bin Melike.|Merhaba! Ben Melike.
Guten Tag!|İyi günler!|Guten Tag! Ich bin Jonas.|İyi günler! Ben Jonas.
Guten Morgen!|Günaydın!|Guten Morgen! Wie geht's?|Günaydın! Nasılsın?
Guten Abend!|İyi akşamlar!|Guten Abend, Frau Krüger!|İyi akşamlar Bayan Krüger!
Tschüss!|Hoşça kal!|Tschüss! Bis morgen!|Hoşça kal! Yarın görüşürüz!
Wie geht's?|Nasılsın?|Hallo, Jonas! Wie geht's?|Merhaba Jonas! Nasılsın?
danke|teşekkürler|Gut, danke. Und dir?|İyiyim, teşekkürler. Ya sen?
bitte|lütfen; rica ederim|Kommen Sie, bitte!|Buyurun, gelin lütfen!
ja|evet|Ja, ich bin Melike.|Evet, ben Melike.
nein|hayır|Nein, ich bin nicht Lena.|Hayır, ben Lena değilim.
der Name|isim, ad|Mein Name ist Melike.|Benim adım Melike.
sein|olmak|Wir sind neu hier.|Biz burada yeniyiz.

Anne, baba, kardeş|Jonas bir aile fotoğrafı gösteriyor.
die Familie|aile|Das ist meine Familie.|Bu benim ailem.
die Mutter|anne|Meine Mutter ist in Izmir.|Annem İzmir'de.
der Vater|baba|Mein Vater ist Lehrer.|Babam öğretmen.
die Eltern|anne baba (çoğul)|Meine Eltern sind in der Türkei.|Annemle babam Türkiye'de.
der Bruder|erkek kardeş, ağabey|Mein Bruder ist zwölf.|Erkek kardeşim on iki yaşında.
die Schwester|kız kardeş, abla|Lena ist meine Schwester.|Lena benim kız kardeşim.
die Geschwister|kardeşler (çoğul)|Ich habe zwei Geschwister.|İki kardeşim var.
das Kind|çocuk|Das Kind ist drei.|Çocuk üç yaşında.
die Frau|kadın; eş (kadın)|Die Frau ist nett.|Kadın nazik.
der Mann|adam, erkek; koca|Der Mann ist mein Vater.|Adam benim babam.
haben|sahip olmak|Wir haben zwei Kinder.|İki çocuğumuz var.

Oğlum, kızım, dedem|Lena ailesini anlatıyor.
der Sohn|oğul|Mein Sohn ist fünf.|Oğlum beş yaşında.
die Tochter|kız evlat|Meine Tochter heißt Mia.|Kızımın adı Mia.
das Baby|bebek|Das Baby ist sehr klein.|Bebek çok küçük.
die Großmutter|büyükanne, nine|Meine Großmutter ist achtzig.|Büyükannem seksen yaşında.
der Großvater|büyükbaba, dede|Mein Großvater heißt Karl.|Dedemin adı Karl.
der Freund|arkadaş (erkek); erkek arkadaş|Pablo ist mein Freund.|Pablo benim arkadaşım.
die Freundin|kız arkadaş|Meine Freundin heißt Anna.|Kız arkadaşımın adı Anna.
verheiratet|evli|Lena ist verheiratet.|Lena evli.
ledig|bekâr|Ich bin ledig.|Ben bekârım.
geschieden|boşanmış|Mein Onkel ist geschieden.|Amcam boşanmış.
heißen|adı … olmak|Wie heißen Sie?|Adınız ne?

Kim bu insanlar?|Apartmanda tanımadığı çok kişi var.
der Mensch|insan|Er ist ein guter Mensch.|O iyi bir insan.
die Leute|insanlar (çoğul)|Die Leute hier sind nett.|Buradaki insanlar nazik.
der Herr|bay, beyefendi|Der Herr heißt Müller.|Beyefendinin adı Müller.
der Vorname|ad (ön ad)|Mein Vorname ist Melike.|Adım Melike.
der Familienname|soyadı|Mein Familienname ist Yılmaz.|Soyadım Yılmaz.
das Alter|yaş|Name und Alter, bitte!|Ad ve yaş lütfen!
jung|genç|Lena ist noch jung.|Lena daha genç.
alt|yaşlı; eski|Mein Großvater ist alt.|Dedem yaşlı.
nett|nazik, hoş|Jonas ist sehr nett.|Jonas çok nazik.
wer|kim|Wer ist das?|Bu kim?
woher|nereden|Woher kommst du?|Nerelisin?
kommen|gelmek|Wir kommen aus Izmir.|İzmir'den geliyoruz.`,
g:{title:"sein, heißen ve mein / meine",scene:"Melike kendini ve ailesini tanıtacak.",rules:[
{h:"Ben …im: sein fiili",p:"Türkçedeki -im, -sin, -dir eklerinin yerini sein fiili tutar ve kişiye göre tamamen değişir. Resmî “siz” için Sie büyük harfle yazılır.",t:[["ich bin","","ben …im"],["du bist","","sen …sin"],["er / sie ist","","o …dir"],["wir sind","","biz …iz"],["Sie sind","","siz …siniz (resmî)"]],ex:[["Ich bin Melike.","Ben Melike."],["Bist du Jonas?","Sen Jonas mısın?"],["Das ist Lena.","Bu Lena."]],
gaps:[["Ich ___ Melike.","bin",["bist","ist"],"Ben Melike.","Ich ile bin gelir."],["Du ___ sehr nett.","bist",["bin","sind"],"Çok naziksin.","Du ile bist gelir."],["Lena ___ verheiratet.","ist",["sind","bist"],"Lena evli.","Lena = sie, tek kişi: ist."],["Wir ___ aus Izmir.","sind",["ist","bin"],"Biz İzmirliyiz.","Wir ile sind gelir."],["___ Sie Frau Krüger?","Sind",["Ist","Bist"],"Siz Bayan Krüger misiniz?","Resmî Sie ile sind gelir."]]},
{h:"Benim: mein mi, meine mi?",p:"Der ve das alan isimlerde mein, die alan isimlerde ve çoğulda meine kullanılır. Bu yüzden her ismi artikeliyle öğren.",t:[["der Vater → mein Vater","","babam"],["das Kind → mein Kind","","çocuğum"],["die Mutter → meine Mutter","","annem"],["die Eltern → meine Eltern","","annemle babam"]],ex:[["Mein Bruder heißt Can.","Erkek kardeşimin adı Can."],["Meine Schwester ist jung.","Kız kardeşim genç."]],
gaps:[["___ Mutter ist in Izmir.","Meine",["Mein","Mich"],"Annem İzmir'de.","die Mutter: meine."],["Das ist ___ Bruder.","mein",["meine","ich"],"Bu benim erkek kardeşim.","der Bruder: mein."],["___ Eltern sind nett.","Meine",["Mein","Ich"],"Annemle babam nazik.","Çoğulda meine."],["___ Kind ist drei.","Mein",["Meine","Ich"],"Çocuğum üç yaşında.","das Kind: mein."]]}]},
c:{title:"Kendini tanıt",scene:"Melike kurstaki ilk gününe hazırlanıyor.",b:`Ich heiße Melike.|Adım Melike.
Ich komme aus der Türkei.|Türkiye'den geliyorum.
Das ist meine Schwester.|Bu benim kız kardeşim.
Mein Vater ist Lehrer.|Babam öğretmen.
Wie heißt du?|Adın ne?
Ich habe zwei Geschwister.|İki kardeşim var.`,y:`Ben evliyim.|Ich bin verheiratet.|ich bin …
Annemin adı Ayşe.|Meine Mutter heißt Ayşe.|die Mutter: meine
Nerelisin?|Woher kommst du?|nereden = woher
Bu benim ailem.|Das ist meine Familie.|die Familie: meine`},
r:{title:"Jonas'ın mesajı",scene:"Taşınmadan önce Jonas Melike'ye yazmıştı.",intro:"Bir mesaj okuyorsun. Önce bir kez baştan sona oku.",gloss:"wohne=oturuyorum;Büro=ofis;auch=de, da;Bis bald=yakında görüşürüz;Hund=köpek",text:["Hallo Melike,","mein Name ist Jonas. Ich bin 28 und komme aus Hamburg. Ich bin ledig und wohne in Frankfurt.","Meine Eltern sind in Hamburg. Mein Vater ist Lehrer, meine Mutter ist Ärztin. Ich habe eine Schwester. Sie heißt Lena und wohnt auch in Frankfurt. Lena ist verheiratet und hat zwei Kinder.","Und du? Hast du Geschwister?","Bis bald! Jonas"],qs:`Jonas nereli?|Aus Hamburg|Aus Frankfurt;Aus Izmir|Ich bin 28 und komme aus Hamburg.
Jonas'ın babası ne iş yapıyor?|Er ist Lehrer.|Er ist Arzt.;Er ist im Büro.|Mein Vater ist Lehrer, meine Mutter ist Ärztin.
Lena kim?|Die Schwester von Jonas|Die Mutter von Jonas;Die Frau von Jonas|Sie heißt Lena und wohnt auch in Frankfurt.
“Jonas ist verheiratet.” Doğru mu, yanlış mı?|Falsch (yanlış)|Richtig (doğru)|Ich bin ledig und wohne in Frankfurt.
Lena'nın kaç çocuğu var?|Zwei|Eins;Drei|Lena ist verheiratet und hat zwei Kinder.`},
l:{title:"Kapıda tanışma",scene:"Melike bavuluyla kapının önünde.",lines:`Jonas m: Hallo! Bist du Melike?|Merhaba! Sen Melike misin?
Melike f: Ja, ich bin Melike. Guten Tag!|Evet, ben Melike. İyi günler!
Jonas m: Ich bin Jonas. Wie geht's?|Ben Jonas. Nasılsın?
Melike f: Gut, danke. Und dir?|İyiyim, teşekkürler. Ya sen?
Jonas m: Auch gut. Woher kommst du? Aus Istanbul?|Ben de iyiyim. Nerelisin? İstanbul'dan mı?
Melike f: Nein, ich komme aus Izmir.|Hayır, İzmir'den geliyorum.
Jonas m: Das ist meine Schwester Lena.|Bu kız kardeşim Lena.
Lena f2: Hallo, Melike! Hast du auch Geschwister?|Merhaba Melike! Senin de kardeşin var mı?
Melike f: Ja, ich habe einen Bruder. Er heißt Can und ist zwölf.|Evet, bir erkek kardeşim var. Adı Can, on iki yaşında.
Lena f2: Schön! Willkommen in Frankfurt!|Ne güzel! Frankfurt'a hoş geldin!`,qs:`Melike nasıl?|Gut|Nicht gut;Söylenmiyor|3
Melike nereli?|Aus Izmir|Aus Istanbul;Aus Frankfurt|5
Lena kim?|Jonas' Schwester|Jonas' Freundin;Melikes Schwester|6
Can kim?|Melikes Bruder|Lenas Sohn;Jonas' Bruder|8
Can kaç yaşında?|Zwölf|Zwei;Zwanzig|8`},
s:{title:"Tanış",scene:"Kursta yanına biri oturdu. Tanışıyorsunuz.",rep:`Hallo! Ich heiße Melike.|Merhaba! Adım Melike.
Ich komme aus der Türkei.|Türkiye'den geliyorum.
Wie heißt du?|Adın ne?
Das ist mein Bruder.|Bu benim erkek kardeşim.
Gut, danke. Und dir?|İyiyim, teşekkürler. Ya sen?`,me:"Yeni kursiyer",other:"Pablo",g:"m2",role:`Hallo! Wie geht's?|Gut, danke. Und dir?|İyi olduğunu söyle, teşekkür et ve ona sor.
Auch gut. Ich bin Pablo.|Woher kommst du?|Nereli olduğunu sor.
Ich komme aus Spanien. Und du?|Ich komme aus der Türkei.|Türkiye'den geldiğini söyle.
Schön! Hast du Geschwister?|Ja, ich habe eine Schwester.|Evet de, bir kız kardeşin olduğunu söyle.
Wie heißt sie?|Sie heißt Elif.|Adının Elif olduğunu söyle.`,own:["Kendini tanıt. Yaklaşık 30 saniye konuş ve bunları söyle:",["Adın","Nereli olduğun","Evli mi, bekâr mı olduğun","Ailenden iki kişi"],["Ich heiße …","Ich komme aus …","Ich bin …","Meine Mutter heißt …","Ich habe …"],"Hallo! Ich heiße Deniz und komme aus der Türkei. Ich bin verheiratet. Meine Frau heißt Ela. Wir haben eine Tochter. Meine Eltern sind in Ankara."]},
y:{title:"Kendini tanıt",scene:"Kursun mesaj grubunda herkes kendini tanıtıyor.",order:["Hallo zusammen,","ich heiße Melike und komme aus Izmir.","Ich bin 26 und ledig.","Meine Eltern und mein Bruder sind in der Türkei.","Und ihr? Woher kommt ihr?","Melike"],task:"Şimdi kendi mesajını yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Adını ve nereli olduğunu yaz","Yaşını yaz","Ailenden söz et","Bir soru sor"],starts:["Hallo zusammen,","Ich heiße …","Ich komme aus …","Meine Mutter …","Hast du …?"],must:[["\\bich hei(ß|ss)e\\b|\\bmein name\\b|\\bich bin\\b","Kendini tanıttın"],["mutter|vater|eltern|bruder|schwester|geschwister|frau|mann|sohn|tochter|kind|familie","Ailenden söz ettin"]],sample:"Hallo zusammen,\n\nich heiße Deniz und komme aus Ankara. Ich bin 30. Ich bin verheiratet. Meine Frau heißt Ela und wir haben eine Tochter. Sie ist vier. Meine Eltern sind in der Türkei.\n\nUnd ihr? Habt ihr Kinder?\n\nDeniz"},
t:{scene:"Melike artık herkesi tanıyor.",r:`Mein Name ist Pablo. Ich komme aus Spanien.|Pablo nereli?|Aus Spanien|Aus Italien;Aus Deutschland
Frau Krüger ist verheiratet. Sie hat zwei Söhne.|Frau Krüger'in kaç oğlu var?|Zwei|Eins;Drei
Das ist Mia. Sie ist die Tochter von Lena.|Mia kim?|Lenas Tochter|Lenas Schwester;Lenas Mutter`,l:`m: Ist das dein Bruder? ~f: Nein, das ist mein Freund.|Fotoğraftaki kim?|Arkadaşı|Kardeşi;Babası
f: Guten Abend, Herr Müller! ~m2: Guten Abend!|Günün hangi vakti?|Akşam|Sabah;Öğle
m: Wie alt ist dein Sohn? ~f: Er ist fünf.|Çocuk kaç yaşında?|Beş|Dört;Altı`,y:`Adım Melike.|Ich heiße Melike.;Mein Name ist Melike.;Ich bin Melike.
Bu benim annem.|Das ist meine Mutter.
Sen evli misin?|Bist du verheiratet?`,s:`Nereli olduğunu sor.|Woher kommst du?
İki kardeşin olduğunu söyle.|Ich habe zwei Geschwister.
İyi olduğunu söyle ve teşekkür et.|Gut, danke.`}});
