K({k:"home",name:"Ev ve eşyalar",story:"Melike'nin odası neredeyse boş. Jonas ona eşya bulmaya yardım ediyor. Bu konuda evi anlatmayı ve oda sormayı öğreneceksin.",
can:["Bir ev ilanını ve evi anlatan kısa metni anlarsın.","Ev gezerken yapılan konuşmayı anlarsın.","Evini anlatır, bir daire hakkında soru sorarsın.","Odanı anlatan kısa bir mesaj yazarsın."],
w:`Evin odaları|Jonas daireyi gezdiriyor.
die Wohnung|daire, ev|Die Wohnung ist schön.|Daire güzel.
das Haus|ev, bina|Das Haus ist sehr alt.|Bina çok eski.
das Zimmer|oda|Das Zimmer hat ein Fenster.|Odanın bir penceresi var.
die Küche|mutfak|Die Küche ist neu.|Mutfak yeni.
das Bad|banyo|Das Bad ist klein.|Banyo küçük.
das Schlafzimmer|yatak odası|Das Schlafzimmer ist ruhig.|Yatak odası sessiz.
das Wohnzimmer|oturma odası|Das Wohnzimmer ist groß.|Oturma odası büyük.
der Balkon|balkon|Der Balkon ist klein.|Balkon küçük.
der Garten|bahçe|Der Garten ist schön.|Bahçe güzel.
groß|büyük; uzun boylu|Das Haus ist groß.|Ev büyük.
klein|küçük|Mein Zimmer ist klein.|Odam küçük.
wohnen|oturmak, ikamet etmek|Wir wohnen in Frankfurt.|Frankfurt'ta oturuyoruz.

Odadaki eşyalar|Melike'nin bir listeye ihtiyacı var.
das Bett|yatak|Das Bett ist neu.|Yatak yeni.
der Tisch|masa|Der Tisch ist zu groß.|Masa fazla büyük.
der Stuhl|sandalye|Der Stuhl ist kaputt.|Sandalye kırık.
der Schrank|dolap|Der Schrank ist alt.|Dolap eski.
das Sofa|kanepe|Das Sofa ist grau.|Kanepe gri.
die Lampe|lamba|Die Lampe ist schön.|Lamba güzel.
das Fenster|pencere|Das Fenster ist groß.|Pencere büyük.
die Tür|kapı|Die Tür ist geschlossen.|Kapı kapalı.
neu|yeni|Der Stuhl ist neu.|Sandalye yeni.
schön|güzel|Das Zimmer ist sehr schön.|Oda çok güzel.
hell|aydınlık|Die Küche ist hell.|Mutfak aydınlık.
dunkel|karanlık|Das Bad ist dunkel.|Banyo karanlık.

Binada|Frau Krüger Melike'ye binayı anlatıyor.
der Stock|kat|Ich wohne im dritten Stock.|Üçüncü katta oturuyorum.
das Erdgeschoss|zemin kat|Frau Krüger wohnt im Erdgeschoss.|Bayan Krüger zemin katta oturuyor.
der Aufzug|asansör|Der Aufzug ist kaputt.|Asansör bozuk.
die Treppe|merdiven|Die Treppe ist dort.|Merdiven orada.
der Schlüssel|anahtar|Hier ist der Schlüssel.|İşte anahtar.
die Straße|sokak, cadde|Die Straße ist laut.|Sokak gürültülü.
die Adresse|adres|Wie ist die Adresse?|Adres ne?
die Hausnummer|kapı numarası|Die Hausnummer ist zwölf.|Kapı numarası on iki.
ruhig|sakin, sessiz|Hier ist es ruhig.|Burası sessiz.
laut|gürültülü; yüksek sesle|Die Musik ist zu laut.|Müzik fazla yüksek.
hier|burada|Das Bad ist hier.|Banyo burada.
dort|orada|Die Küche ist dort.|Mutfak orada.

Kira ve ev işleri|Kira günü geldi, banyo da temizlik bekliyor.
die Miete|kira|Die Miete ist hoch.|Kira yüksek.
mieten|kiralamak|Ich möchte ein Zimmer mieten.|Bir oda kiralamak istiyorum.
der Vermieter|ev sahibi (kiraya veren)|Der Vermieter ist nett.|Ev sahibi nazik.
die Dusche|duş|Die Dusche ist kaputt.|Duş bozuk.
die Toilette|tuvalet|Wo ist die Toilette?|Tuvalet nerede?
der Kühlschrank|buzdolabı|Der Kühlschrank ist leer.|Buzdolabı boş.
putzen|temizlemek|Wir putzen am Samstag.|Cumartesi temizlik yapıyoruz.
waschen|yıkamak|Ich muss heute waschen.|Bugün çamaşır yıkamam gerek.
kaputt|bozuk|Die Lampe ist kaputt.|Lamba bozuk.
wo|nerede|Wo ist das Bad?|Banyo nerede?
kein|hiç … yok, … değil (isimle)|Das ist kein Problem.|Bu bir sorun değil.
nicht|değil|Das Zimmer ist nicht groß.|Oda büyük değil.`,
g:{title:"der, die, das ve ein, kein",scene:"Melike eşya listesini yazıyor. Hangisi der, hangisi die?",rules:[
{h:"Her ismin bir artikeli var",p:"İsimler der, die ya da das alır. Kuralı çoğu zaman yoktur, kelimeyle birlikte ezberlenir. İsmin yerine geçen kelime de buna göre değişir: der → er, die → sie, das → es.",t:[["der Tisch → er","","masa → o"],["die Lampe → sie","","lamba → o"],["das Bett → es","","yatak → o"]],ex:[["Der Tisch ist neu. Er ist groß.","Masa yeni. Büyük."],["Die Küche ist klein, aber sie ist hell.","Mutfak küçük ama aydınlık."]],
gaps:[["___ Tisch ist alt.","Der",["Die","Das"],"Masa eski.","Tisch der alır."],["___ Lampe ist schön.","Die",["Der","Das"],"Lamba güzel.","Sonu -e ile biten isimlerin çoğu die alır."],["___ Zimmer ist hell.","Das",["Der","Die"],"Oda aydınlık.","Zimmer das alır."],["Das Bett ist neu. ___ ist groß.","Es",["Er","Sie"],"Yatak yeni. Büyük.","das → es"],["Der Stuhl ist kaputt. ___ ist alt.","Er",["Es","Sie"],"Sandalye kırık. Eski.","der → er"]]},
{h:"Bir ve hiç: ein, kein",p:"Bir demek için der ve das isimlerinde ein, die isimlerinde eine. Yok ya da değil derken başına k eklenir: kein, keine.",t:[["der Tisch → ein Tisch, kein Tisch","","bir masa, masa değil"],["das Bett → ein Bett, kein Bett","","bir yatak, yatak değil"],["die Lampe → eine Lampe, keine Lampe","","bir lamba, lamba değil"]],ex:[["Das ist ein Schrank.","Bu bir dolap."],["Das ist keine Küche, das ist ein Bad.","Bu mutfak değil, banyo."]],
gaps:[["Das ist ___ Lampe.","eine",["ein","einer"],"Bu bir lamba.","die Lampe: eine."],["Das ist ___ Schrank.","ein",["eine","die"],"Bu bir dolap.","der Schrank: ein."],["Das ist ___ Balkon.","kein",["keine","nicht"],"Bu bir balkon değil.","İsimde “değil” kein ile söylenir."],["Das Zimmer ist ___ groß.","nicht",["kein","keine"],"Oda büyük değil.","Sıfatta “değil” nicht ile söylenir."]]}]},
c:{title:"Evini anlat",scene:"Melike annesine yeni evini anlatıyor.",b:`Die Wohnung ist sehr schön.|Daire çok güzel.
Mein Zimmer ist klein.|Odam küçük.
Das ist kein Balkon.|Bu balkon değil.
Wo ist das Bad?|Banyo nerede?
Ich wohne im dritten Stock.|Üçüncü katta oturuyorum.
Der Aufzug ist heute kaputt.|Asansör bugün bozuk.`,y:`Mutfak küçük ama aydınlık.|Die Küche ist klein, aber hell.;Die Küche ist klein, aber sie ist hell.|ama = aber
Bu bir masa.|Das ist ein Tisch.|der Tisch: ein
Anahtar nerede?|Wo ist der Schlüssel?|der Schlüssel
Oda büyük değil.|Das Zimmer ist nicht groß.|Sıfatta nicht`},
r:{title:"Kiralık daire",scene:"Pablo da ev arıyor. Melike ona bir ilan gönderiyor.",intro:"Bir ilan okuyorsun. Önce bir kez baştan sona oku.",gloss:"ab=…-den itibaren;pro Monat=ayda;Es gibt=var;Keller=bodrum;Rufen Sie an=arayın",text:["Wohnung in Frankfurt, ab 1. Mai","Die Wohnung hat zwei Zimmer, eine Küche und ein Bad. Sie ist nicht groß, aber sehr hell. Die Küche ist neu.","Die Wohnung ist im vierten Stock. Es gibt einen Aufzug und einen Keller. Es gibt keinen Balkon, aber der Garten ist für alle da.","Die Straße ist ruhig. Die Miete ist 750 Euro pro Monat.","Rufen Sie am Abend an: Herr Vogel, 069 55 21 30."],qs:`Daire nasıl?|Klein und hell|Groß und hell;Klein und dunkel|Sie ist nicht groß, aber sehr hell.
Daire kaçıncı katta?|Im vierten Stock|Im ersten Stock;Im Erdgeschoss|Die Wohnung ist im vierten Stock.
Dairede ne yok?|Ein Balkon|Ein Bad;Ein Aufzug|Es gibt keinen Balkon, aber der Garten ist für alle da.
Kira ne kadar?|750 Euro|570 Euro;715 Euro|Die Miete ist 750 Euro pro Monat.
Ne zaman aramak gerekiyor?|Am Abend|Am Morgen;Am Mittag|Rufen Sie am Abend an: Herr Vogel, 069 55 21 30.`},
l:{title:"Daireyi gezerken",scene:"Pablo, Herr Vogel'in dairesine bakıyor.",lines:`Vogel m: Guten Tag! Kommen Sie, bitte. Hier ist die Küche.|İyi günler! Buyurun. Mutfak burada.
Pablo m2: Oh, sie ist sehr schön. Ist sie neu?|Oo, çok güzel. Yeni mi?
Vogel m: Ja, ein Jahr alt. Und hier ist das Wohnzimmer.|Evet, bir yıllık. Burası da oturma odası.
Pablo m2: Das Fenster ist groß. Und wo ist das Bad?|Pencere büyük. Peki banyo nerede?
Vogel m: Dort, neben dem Schlafzimmer.|Orada, yatak odasının yanında.
Pablo m2: Ist die Straße laut?|Sokak gürültülü mü?
Vogel m: Nein, hier ist es sehr ruhig.|Hayır, burası çok sessiz.
Pablo m2: Und wie hoch ist die Miete? 700 Euro?|Peki kira ne kadar? 700 avro mu?
Vogel m: Nein, 750 Euro.|Hayır, 750 avro.
Pablo m2: Gut. Ich nehme die Wohnung!|Tamam. Daireyi tutuyorum!`,qs:`Mutfak nasıl?|Schön und neu|Klein und alt;Groß und dunkel|1
Banyo nerede?|Neben dem Schlafzimmer|Neben der Küche;Im Wohnzimmer|4
Sokak nasıl?|Ruhig|Laut;Dunkel|6
Kira ne kadar?|750 Euro|700 Euro;650 Euro|8
Pablo daireyi tutuyor mu?|Evet|Hayır;Söylenmiyor|9`},
s:{title:"Daire sor",scene:"Bir daireye bakmaya gittin. Ev sahibine soru soruyorsun.",rep:`Wo ist die Küche?|Mutfak nerede?
Das Zimmer ist sehr hell.|Oda çok aydınlık.
Wie hoch ist die Miete?|Kira ne kadar?
Ist die Wohnung ruhig?|Daire sessiz mi?
Ich nehme die Wohnung.|Daireyi tutuyorum.`,me:"Kiracı",other:"Ev sahibi",g:"f",role:`Guten Tag! Das ist das Wohnzimmer.|Es ist sehr schön.|Çok güzel olduğunu söyle.
Danke! Und hier ist die Küche.|Wo ist das Bad?|Banyonun nerede olduğunu sor.
Das Bad ist dort.|Ist die Straße laut?|Sokağın gürültülü olup olmadığını sor.
Nein, sie ist ruhig.|Wie hoch ist die Miete?|Kiranın ne kadar olduğunu sor.
Die Miete ist 600 Euro.|Gut, ich nehme die Wohnung.|Tamam de, daireyi tuttuğunu söyle.`,own:["Kendi evini anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Evin nerede olduğu","Kaç oda olduğu","Odanın nasıl olduğu","Neyin olmadığı"],["Meine Wohnung ist in …","Die Wohnung hat … Zimmer.","Die Küche ist …","Mein Zimmer ist …","Wir haben keinen …"],"Meine Wohnung ist in Ankara, im zweiten Stock. Sie hat drei Zimmer. Das Wohnzimmer ist groß und hell. Mein Zimmer ist klein, aber ruhig. Wir haben keinen Garten."]},
y:{title:"Odanı anlat",scene:"Lena soruyor: “Wie ist dein Zimmer?”",order:["Hallo Mama,","ich habe jetzt ein Zimmer in Frankfurt.","Es ist klein, aber sehr hell.","Das Bett ist neu und der Tisch ist groß.","Möchtest du ein Foto?","Melike"],task:"Şimdi Lena'ya kendi evini ya da odanı yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Nerede oturduğunu yaz","Kaç oda olduğunu yaz","Odanı iki sıfatla anlat","Bir soru sor"],starts:["Hallo Lena,","Ich wohne in …","Die Wohnung hat …","Mein Zimmer ist …","Wie ist deine Wohnung?"],must:[["wohne|wohnung|haus","Nerede oturduğunu yazdın"],["gro(ß|ss)|klein|hell|dunkel|ruhig|laut|sch(ö|oe)n|neu|alt","Evi bir sıfatla anlattın"]],sample:"Hallo Lena,\n\nich wohne in Izmir. Die Wohnung ist im ersten Stock und hat drei Zimmer. Die Küche ist neu. Mein Zimmer ist klein, aber hell. Das Bett ist alt. Die Straße ist leider laut.\n\nUnd wie ist deine Wohnung?\n\nDeniz"},
t:{scene:"Melike'nin odası artık hazır.",r:`Der Schrank ist alt, aber das Bett ist neu.|Yeni olan ne?|Das Bett|Der Schrank;Der Tisch
Frau Krüger wohnt im Erdgeschoss, Melike im dritten Stock.|Bayan Krüger nerede oturuyor?|Im Erdgeschoss|Im dritten Stock;Im ersten Stock
Mein Zimmer ist hell und ruhig. Die Küche ist leider klein.|Mutfak nasıl?|Klein|Hell;Ruhig`,l:`f: Wo ist der Schlüssel? ~m: Der Schlüssel ist in der Küche.|Anahtar nerede?|Mutfakta|Banyoda;Kapıda
m: Ist die Lampe neu? ~f: Nein, sie ist alt, aber schön.|Lamba nasıl?|Eski ama güzel|Yeni ve güzel;Eski ve bozuk
f: Ich wohne in der Gartenstraße, Hausnummer 14.|Kapı numarası kaç?|14|40;4`,y:`Oda aydınlık.|Das Zimmer ist hell.
Bu bir dolap.|Das ist ein Schrank.
Mutfak nerede?|Wo ist die Küche?`,s:`Banyonun yerini sor.|Wo ist das Bad?
Odanın küçük olduğunu söyle.|Mein Zimmer ist klein.
Kiranın ne kadar olduğunu sor.|Wie hoch ist die Miete?`}});
