K({k:"home",name:"Taşınma ve yeni ev",story:"Jonas Hamburg'a dönüyor, ortak ev dağılıyor. Melike kendine küçük bir daire buldu ve bugün taşınıyor. Bu konuda taşınmayı ve eşyaların yerini anlatmayı öğreneceksin.",
can:["Kiralık daire ilanını ve bina duyurusunu anlarsın.","Taşınma günündeki konuşmayı anlarsın.","Eşyaların nereye konacağını söyler, evini anlatırsın.","Yeni evini anlatan bir e-posta yazarsın."],
w:`Taşınıyoruz|Koridor kutularla dolu.
umziehen|taşınmak|Ich möchte im März umziehen.|Martta taşınmak istiyorum.
der Umzug|taşınma|Der Umzug ist am Samstag.|Taşınma cumartesi günü.
einziehen|(yeni eve) taşınmak|Wann können wir einziehen?|Ne zaman yerleşebiliriz?
ausziehen|evden çıkmak; (giysi) çıkarmak|Jonas muss Ende Februar ausziehen.|Jonas şubat sonunda evden çıkmak zorunda.
die Möbel|mobilya (çoğul)|Die Möbel sind schon im Auto.|Mobilyalar arabada bile.
der Mieter|kiracı|Der Mieter im ersten Stock ist nett.|Birinci kattaki kiracı nazik.
die Nebenkosten|yan giderler (çoğul; ısınma, su)|Die Nebenkosten sind 120 Euro im Monat.|Yan giderler ayda 120 euro.
die Wohngemeinschaft|ortak ev (WG)|Die Wohngemeinschaft war schön, aber laut.|Ortak ev güzeldi ama gürültülüydü.
möbliert|eşyalı|Das Zimmer ist möbliert.|Oda eşyalı.

Eşyalar geldi|Kapıda koca bir kamyonet duruyor.
der Teppich|halı|Der Teppich ist aus der Türkei.|Halı Türkiye'den.
der Sessel|koltuk|Der Sessel ist alt, aber schön.|Koltuk eski ama güzel.
das Regal|raf, kitaplık|Das Regal ist zu groß für das Zimmer.|Kitaplık oda için fazla büyük.
der Schreibtisch|çalışma masası|Der Schreibtisch steht am Fenster.|Çalışma masası pencerenin önünde.
der Herd|ocak|Der Herd ist noch ganz neu.|Ocak daha yepyeni.
die Waschmaschine|çamaşır makinesi|Die Waschmaschine ist im Bad.|Çamaşır makinesi banyoda.
die Wand|duvar|Die Wand ist weiß.|Duvar beyaz.
der Boden|zemin, yer|Der Boden ist kalt.|Zemin soğuk.
die Decke|battaniye; tavan|Ich brauche noch eine warme Decke.|Sıcak bir battaniyeye daha ihtiyacım var.

Binada|Kapıcı Herr Vogt binayı gezdiriyor.
der Keller|bodrum|Der Keller ist dunkel.|Bodrum karanlık.
die Garage|garaj|Die Garage kostet 60 Euro extra.|Garaj ek 60 euro.
das Dach|çatı|Das Dach ist rot.|Çatı kırmızı.
der Hof|avlu|Der Hof ist groß und ruhig.|Avlu geniş ve sessiz.
die Heizung|kalorifer, ısıtma|Die Heizung ist kaputt.|Kalorifer bozuk.
der Hausmeister|kapıcı, bina görevlisi|Der Hausmeister heißt Herr Vogt.|Kapıcının adı Herr Vogt.
die Hausordnung|bina yönetmeliği|Die Hausordnung hängt im Eingang.|Bina yönetmeliği girişte asılı.
der Strom|elektrik (akım)|Der Strom kostet jedes Jahr mehr.|Elektrik her yıl daha pahalı.
das Licht|ışık|Mach bitte das Licht an!|Işığı yak lütfen!

Nereye koyalım?|Pablo elinde kutuyla ortada bekliyor.
stellen|(dik) koymak|Wir stellen den Tisch in die Küche.|Masayı mutfağa koyuyoruz.
legen|(yatay) koymak|Kannst du die Bücher auf den Tisch legen?|Kitapları masaya koyar mısın?
hängen|asmak; asılı olmak|Ich möchte das Bild hier hängen.|Resmi buraya asmak istiyorum.
unter|altında|Die Schuhe stehen unter dem Bett.|Ayakkabılar yatağın altında.
über|üstünde; hakkında|Die Lampe hängt über dem Tisch.|Lamba masanın üstünde asılı.
hinter|arkasında|Der Hof ist hinter dem Haus.|Avlu evin arkasında.
oben|yukarıda|Oben wohnt eine Familie mit drei Kindern.|Yukarıda üç çocuklu bir aile oturuyor.
unten|aşağıda|Der Keller ist ganz unten.|Bodrum en aşağıda.
bequem|rahat|Dein Sofa ist sehr bequem.|Kanepen çok rahat.
gemütlich|rahat, sıcak (ortam)|Die Wohnung ist klein, aber gemütlich.|Daire küçük ama sıcacık.`,
g:{title:"Nereye, nerede? ve ich bin umgezogen",scene:"Pablo soruyor: Masa nereye? Halı nerede?",rules:[
{h:"Wohin? den Tisch, Wo? dem Tisch",p:"in, an, auf, unter, über, hinter, neben, vor ve zwischen iki hâlle kullanılır. Bir yere koyuyorsan (wohin?) Akkusativ, orada duruyorsa (wo?) Dativ gelir. Fiil de değişir: stellen → stehen, legen → liegen.",t:[["Wohin? Ich stelle die Lampe auf den Tisch.","Lambayı masaya koyuyorum."],["Wo? Die Lampe steht auf dem Tisch.","Lamba masada duruyor."],["die: in die Küche → in der Küche","mutfağa → mutfakta"],["das: ins Regal → im Regal","rafa → rafta"]],ex:[["Ich lege den Teppich vor das Sofa.","Halıyı kanepenin önüne seriyorum."],["Der Teppich liegt vor dem Sofa.","Halı kanepenin önünde."]],
gaps:[["Wir stellen den Sessel neben ___ Fenster.","das",["dem","den"],"Koltuğu pencerenin yanına koyuyoruz.","Wohin? das Fenster: das."],["Der Sessel steht neben ___ Fenster.","dem",["das","den"],"Koltuk pencerenin yanında.","Wo? das → dem."],["Häng das Bild an ___ Wand!","die",["der","dem"],"Resmi duvara as!","Wohin? die Wand: die."],["Die Bücher liegen auf ___ Boden.","dem",["den","der"],"Kitaplar yerde.","Wo? der → dem."],["Das Buch ___ auf dem Tisch.","liegt",["legt","stellt"],"Kitap masanın üstünde.","Duruyorsa liegen, koyuyorsan legen."]]},
{h:"Ayrılan fiillerin geçmişi: um-ge-zogen",p:"Öneki ayrılan fiillerde ge araya girer: umziehen → umgezogen. Yer değiştirme anlattığı için umziehen, einziehen, ausziehen sein ile kurulur. Diğerleri haben alır.",t:[["umziehen → ich bin umgezogen","taşındım"],["einziehen → er ist eingezogen","yerleşti"],["anrufen → ich habe angerufen","aradım"],["mitbringen → sie hat mitgebracht","getirdi"]],ex:[["Letzte Woche bin ich umgezogen.","Geçen hafta taşındım."],["Pablo hat Pizza mitgebracht.","Pablo pizza getirdi."]],
gaps:[["Wann bist du ___?","umgezogen",["geumzogen","umziehen"],"Ne zaman taşındın?","um + ge + zogen."],["Jonas ___ schon ausgezogen.","ist",["hat","wird"],"Jonas evden çıktı bile.","ausziehen: sein."],["Ich habe den Hausmeister ___.","angerufen",["anrufen","geanrufen"],"Kapıcıyı aradım.","an + ge + rufen."],["Lena ___ eine Lampe mitgebracht.","hat",["ist","sind"],"Lena bir lamba getirdi.","mitbringen: haben."]]}]},
c:{title:"Taşınma günü",scene:"Herkes bir şey taşıyor, herkes bir şey soruyor.",b:`Der Schreibtisch steht am Fenster.|Çalışma masası pencerenin önünde.
Wir stellen das Regal an die Wand.|Kitaplığı duvarın önüne koyuyoruz.
Ich bin letzte Woche umgezogen.|Geçen hafta taşındım.
Wohin soll ich den Teppich legen?|Halıyı nereye sereyim?
Die Fahrräder stehen im Keller.|Bisikletler bodrumda.
Kannst du mir beim Umzug helfen?|Taşınmada bana yardım eder misin?`,y:`Lamba masanın üstünde duruyor.|Die Lampe steht auf dem Tisch.;Die Lampe ist auf dem Tisch.|Wo? auf dem
Resmi duvara asıyorum.|Ich hänge das Bild an die Wand.|Wohin? an die
Ne zaman taşındın?|Wann bist du umgezogen?|sein + umgezogen
Kalorifer bozuk.|Die Heizung ist kaputt.;Die Heizung funktioniert nicht.|die Heizung`},
r:{title:"Kapıcıdan duyuru",scene:"Melike'nin yeni binasında girişte bir kâğıt asılı.",intro:"Yeni kiracılar için yazılmış bir duyuru okuyorsun. Kuralları ve saatleri ara.",gloss:"Ruhe=sessizlik;Schlüssel=anahtar;gehören=ait olmak;Mülltonnen=çöp bidonları;grillen=mangal yapmak",text:["Liebe neue Mieterinnen und Mieter,","herzlich willkommen in der Gartenstraße 14! Hier sind die wichtigsten Punkte aus unserer Hausordnung.","Von 22 bis 7 Uhr ist Ruhe im Haus. Bitte waschen Sie dann auch keine Wäsche. Die Waschmaschinen stehen im Keller links, den Schlüssel bekommen Sie bei mir.","Fahrräder gehören in den Hof, nicht in den Eingang. Die Mülltonnen stehen hinter der Garage. Im Hof dürfen Sie sitzen und essen, aber bitte nicht grillen!","Ist die Heizung kalt oder geht das Licht nicht? Rufen Sie mich an: montags bis freitags von 8 bis 16 Uhr. Am Wochenende bin ich nicht im Haus.","Ihr Hausmeister, Bernd Vogt"],qs:`Gece on birde ne yapılmamalı?|Wäsche waschen|Im Bett lesen;Den Müll trennen|Bitte waschen Sie dann auch keine Wäsche.
Çamaşır makineleri nerede?|Im Keller|Im Hof;In der Garage|Die Waschmaschinen stehen im Keller links
Bisikletler nereye konmalı?|In den Hof|In den Eingang;In den Keller|Fahrräder gehören in den Hof, nicht in den Eingang.
Avluda ne yasak?|Grillen|Essen;Sitzen|aber bitte nicht grillen!
Herr Vogt ne zaman aranabilir?|Am Mittwoch um 10 Uhr|Am Samstag um 10 Uhr;Am Freitag um 18 Uhr|montags bis freitags von 8 bis 16 Uhr`},
l:{title:"Dolap sığmıyor",scene:"Pablo ve Lena taşınmaya yardıma geldi.",lines:`Pablo m2: Melike, wohin soll der Sessel?|Melike, koltuk nereye?
Melike f: Stell ihn bitte ins Wohnzimmer, neben das Regal.|Oturma odasına koy lütfen, kitaplığın yanına.
Pablo m2: Und die Kisten?|Ya koliler?
Melike f: Die kommen in die Küche. Vorsicht, da sind die Gläser drin!|Onlar mutfağa. Dikkat, içinde bardaklar var!
Lena f2: Der Schreibtisch ist zu breit. Er passt nicht durch die Tür!|Çalışma masası fazla geniş. Kapıdan geçmiyor!
Melike f: Oh nein! Was machen wir jetzt?|Olamaz! Şimdi ne yapacağız?
Lena f2: Hast du Herrn Vogt schon angerufen?|Herr Vogt'u aradın mı?
Melike f: Es ist Samstag. Da arbeitet er nicht.|Bugün cumartesi. O gün çalışmıyor.
Pablo m2: Kein Problem. Wir stellen den Tisch heute in den Keller.|Sorun değil. Masayı bugün bodruma koyarız.
Melike f: Gute Idee. Und am Montag frage ich den Hausmeister.|İyi fikir. Pazartesi de kapıcıya sorarım.
Lena f2: So, und jetzt Pause! Ich habe Kuchen mitgebracht.|Hadi, şimdi mola! Kek getirdim.`,qs:`Koltuk nereye konuyor?|Neben das Regal|Neben das Fenster;In die Küche|1
Kolilerde ne var?|Gläser|Bücher;Lampen|3
Masanın sorunu ne?|Er ist zu breit.|Er ist kaputt.;Er ist zu schwer.|4
Herr Vogt neden aranmıyor?|Er hat heute frei.|Er ist krank.;Er ist im Keller.|7
Masa bugün nereye gidiyor?|In den Keller|In den Hof;Zu Lena|8`},
s:{title:"Eşyaları yerleştir",scene:"Yeni evindesin. Arkadaşın eşyaları taşıyor.",rep:`Wohin soll ich die Lampe stellen?|Lambayı nereye koyayım?
Stell sie bitte neben das Bett.|Yatağın yanına koy lütfen.
Das Bild hängt über dem Sofa.|Resim kanepenin üstünde asılı.
Ich bin im Januar umgezogen.|Ocakta taşındım.
Die Wohnung ist klein, aber gemütlich.|Daire küçük ama sıcacık.`,me:"Sen",other:"Pablo",g:"m2",role:`Wohin soll das Regal?|An die Wand, bitte.|Duvarın önüne, lütfen de.
Und wo ist die Lampe?|Sie steht auf dem Tisch.|Masanın üstünde durduğunu söyle.
Wann bist du eingezogen?|Ich bin am Samstag eingezogen.|Cumartesi yerleştiğini söyle.
Wie sind die Nachbarn?|Sie sind sehr nett.|Çok nazik olduklarını söyle.
Wie hoch sind die Nebenkosten?|Hundert Euro im Monat.|Ayda yüz euro de.`,own:["Evini ya da odanı anlat. Yaklaşık 45 saniye:",["Nerede ve ne kadar büyük","Hangi odalar var","İki eşyanın yeri","Neyi sevdiğin","Ne zaman taşındığın"],["Meine Wohnung ist …","Es gibt …","Der Schreibtisch steht …","Das Bild hängt …","Ich bin … eingezogen."],"Meine Wohnung ist im dritten Stock und hat zwei Zimmer. Sie ist nicht groß, aber sehr gemütlich. Mein Schreibtisch steht am Fenster, und über dem Sofa hängt ein Bild von Izmir. Im Hof kann man sitzen. Ich bin vor zwei Jahren eingezogen. Nur die Küche ist ein bisschen klein."]},
y:{title:"Yeni evimden haberler",scene:"Taşındın. Eski ev arkadaşın Jonas merak ediyor.",task:"Jonas'a bir e-posta yaz. En az 5 cümle, 45 kelime civarı.",points:["Ne zaman taşındığın","Evin nasıl olduğu","İki eşyanın yeri","Komşular ya da kapıcı","Onu davet eden bir soru"],starts:["Hallo Jonas,","am … bin ich umgezogen.","Die Wohnung ist …","Das Sofa steht …","Möchtest du …?"],must:[["\\b(umgezogen|eingezogen|ausgezogen)\\b","Taşınmayı geçmiş zamanda anlattın"],["\\b(steht|stehen|liegt|liegen|hängt|hängen)\\b","Eşyaların yerini anlattın"]],sample:"Hallo Jonas,\n\nam Samstag bin ich umgezogen! Die Wohnung hat nur ein Zimmer, aber sie ist hell und gemütlich. Mein Bett steht hinter dem Regal, und dein altes Bild hängt über dem Sofa. Der Hausmeister ist sehr nett. Nur die Heizung ist manchmal kalt.\n\nMöchtest du mich im April besuchen?\n\nLiebe Grüße\nDeniz"},
t:{scene:"Son kutu da açıldı. Yeni evde ilk akşam.",r:`Zimmer in Wohngemeinschaft frei: 16 Quadratmeter, möbliert, 380 Euro plus 70 Euro Nebenkosten.|Ayda toplam ne kadar ödenir?|450 Euro|380 Euro;310 Euro
Achtung! Am Dienstag gibt es von 9 bis 12 Uhr keinen Strom. Bitte benutzen Sie auch den Aufzug nicht.|Salı sabahı ne yok?|Strom|Wasser;Heizung
Der alte Mieter ist am 30. ausgezogen. Sie können ab dem 5. einziehen, vorher streichen wir die Wände.|Ne zaman yerleşilebilir?|Ab dem 5.|Am 30.;Sofort`,l:`m: Wo ist mein Schlüssel? Auf dem Tisch? ~f: Nein, er liegt unter der Zeitung auf dem Sofa.|Anahtar nerede?|Kanepede, gazetenin altında|Masanın üstünde;Kanepenin altında
f: Hausmeister Vogt, guten Tag? ~m: Guten Tag, hier Beck. Im Keller geht das Licht nicht.|Sorun ne?|Bodrumda ışık yok|Kalorifer soğuk;Kapı açılmıyor
f: Warum bist du umgezogen? War die Wohnung zu teuer? ~m: Nein, zu laut. Oben haben fünf Kinder gewohnt.|Adam neden taşındı?|Gürültüden|Kiradan;Büyüklükten`,y:`Geçen hafta taşındım.|Ich bin letzte Woche umgezogen.;Letzte Woche bin ich umgezogen.
Halı yerde (seriliyken).|Der Teppich liegt auf dem Boden.
Kitaplığı duvarın önüne koyuyoruz.|Wir stellen das Regal an die Wand.;Wir stellen das Regal vor die Wand.`,s:`Masayı nereye koyacağını sor.|Wohin soll ich den Tisch stellen?
Taşınmada yardım iste.|Kannst du mir beim Umzug helfen?
Kaloriferin bozuk olduğunu söyle.|Die Heizung ist kaputt.`}});
