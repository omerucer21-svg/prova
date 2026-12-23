K({k:"shop",name:"Alışveriş ve giyim",story:"Frankfurt'ta kış yaklaşıyor. Melike'nin kalın bir montu yok, bütçesi de sınırlı. Bu konuda fiyat ve beden sormayı öğreneceksin.",
can:["Mağaza ilanını ve indirim duyurusunu anlarsın.","Mağazadaki alışveriş konuşmasını anlarsın.","Fiyat ve beden sorar, beğendiğini söylersin.","Ne aldığını anlatan kısa bir mesaj yazarsın."],
w:`Dolapta ne var?|Melike eşyalarını yerleştiriyor.
die Kleidung|giysi, kıyafet|Die Kleidung ist im Schrank.|Kıyafetler dolapta.
die Hose|pantolon|Die Hose ist zu lang.|Pantolon fazla uzun.
das Hemd|gömlek|Das Hemd ist weiß.|Gömlek beyaz.
das Kleid|elbise|Das Kleid ist sehr schön.|Elbise çok güzel.
der Rock|etek|Der Rock ist kurz.|Etek kısa.
die Jacke|ceket, mont|Die Jacke ist warm.|Mont sıcak tutuyor.
der Mantel|palto|Der Mantel ist teuer.|Palto pahalı.
der Pullover|kazak|Der Pullover ist blau.|Kazak mavi.
der Schuh|ayakkabı|Der Schuh ist zu klein.|Ayakkabı fazla küçük.
die Tasche|çanta; cep|Die Tasche ist schwer.|Çanta ağır.
die Größe|beden; boy|Welche Größe haben Sie?|Bedeniniz kaç?
tragen|giymek; taşımak|Sie tragen heute Jacken.|Bugün mont giyiyorlar.

Renkler|Hangi renk Melike'ye yakışır?
die Farbe|renk|Die Farbe ist schön.|Renk güzel.
rot|kırmızı|Das Kleid ist rot.|Elbise kırmızı.
blau|mavi|Mein Hemd ist blau.|Gömleğim mavi.
grün|yeşil|Die Jacke ist grün.|Mont yeşil.
gelb|sarı|Die Tasche ist gelb.|Çanta sarı.
schwarz|siyah|Der Mantel ist schwarz.|Palto siyah.
weiß|beyaz|Der Pullover ist weiß.|Kazak beyaz.
grau|gri|Die Hose ist grau.|Pantolon gri.
braun|kahverengi|Meine Schuhe sind braun.|Ayakkabılarım kahverengi.
lang|uzun|Der Rock ist lang.|Etek uzun.
kurz|kısa|Das Kleid ist zu kurz.|Elbise fazla kısa.

Fiyat ve ödeme|Kasada sıra var.
kaufen|satın almak|Wir kaufen eine Lampe.|Bir lamba alıyoruz.
verkaufen|satmak|Sie verkaufen Schuhe.|Ayakkabı satıyorlar.
kosten|fiyatı … olmak|Was kosten die Schuhe?|Ayakkabılar ne kadar?
bezahlen|ödemek|Wo kann ich bezahlen?|Nerede ödeyebilirim?
der Preis|fiyat|Der Preis ist gut.|Fiyat iyi.
das Geld|para|Ich habe kein Geld.|Param yok.
der Euro|avro|Das kostet nur einen Euro.|Bu sadece bir avro.
teuer|pahalı|Das ist zu teuer.|Bu fazla pahalı.
billig|ucuz|Die Tasche ist billig.|Çanta ucuz.
günstig|uygun fiyatlı|Heute sind die Hosen günstig.|Bugün pantolonlar uygun fiyatlı.
das Angebot|kampanya, indirimli ürün; teklif|Das Angebot ist nur heute.|Kampanya yalnız bugün.
die Kasse|kasa|Die Kasse ist dort.|Kasa orada.
wie viel|ne kadar, kaç|Wie viel kostet das?|Bu ne kadar?

Dükkânlar|Cumartesi günü alışveriş turu.
das Geschäft|dükkân, mağaza|Das Geschäft ist geöffnet.|Mağaza açık.
der Supermarkt|süpermarket|Der Supermarkt ist neu.|Süpermarket yeni.
der Markt|pazar|Der Markt ist am Samstag.|Pazar cumartesi kuruluyor.
die Bäckerei|fırın|Die Bäckerei ist klein.|Fırın küçük.
die Flasche|şişe|Eine Flasche Milch, bitte.|Bir şişe süt lütfen.
die Packung|paket|Eine Packung Reis, bitte.|Bir paket pirinç lütfen.
das Kilo|kilo|Ein Kilo Äpfel, bitte.|Bir kilo elma lütfen.
das Stück|parça, tane|Ein Stück Kuchen, bitte.|Bir dilim kek lütfen.
einkaufen|alışveriş yapmak|Ich gehe heute einkaufen.|Bugün alışverişe gidiyorum.
anprobieren|(giysiyi) denemek|Kann ich die Hose anprobieren?|Pantolonu deneyebilir miyim?
gefallen|hoşa gitmek|Die Schuhe gefallen mir.|Ayakkabıları beğendim.
welcher|hangi|Welcher Pullover ist günstig?|Hangi kazak uygun fiyatlı?
geöffnet|açık|Der Markt ist bis zwei geöffnet.|Pazar ikiye kadar açık.
geschlossen|kapalı|Am Sonntag ist alles geschlossen.|Pazar günü her yer kapalı.`,
g:{title:"den, die, das ve gefällt mir",scene:"Melike beğendiği montu göstermek istiyor.",rules:[
{h:"Şu montu alıyorum: den",p:"Belli bir şeyi alıyor, deniyor, istiyorsan der → den olur. Die ve das değişmez. Hangi derken de aynı: welchen, welche, welches.",t:[["der Mantel → Ich nehme den Mantel.","","Paltoyu alıyorum."],["die Hose → Ich nehme die Hose.","","Pantolonu alıyorum."],["das Hemd → Ich nehme das Hemd.","","Gömleği alıyorum."],["Welchen Mantel nimmst du?","","Hangi paltoyu alıyorsun?"]],ex:[["Ich kaufe den Pullover.","Kazağı alıyorum."],["Welche Schuhe möchtest du?","Hangi ayakkabıları istiyorsun?"]],
gaps:[["Ich nehme ___ Rock.","den",["der","das"],"Eteği alıyorum.","der Rock → den Rock."],["Kaufst du ___ Tasche?","die",["den","der"],"Çantayı alıyor musun?","die değişmez."],["Ich möchte ___ Kleid.","das",["den","die"],"Elbiseyi istiyorum.","das değişmez."],["___ Pullover ist teuer.","Der",["Den","Das"],"Kazak pahalı.","Burada kazak özne, o yüzden der."],["___ Mantel nimmst du?","Welchen",["Welcher","Welche"],"Hangi paltoyu alıyorsun?","der → welchen."]]},
{h:"Beğendim: gefällt mir",p:"Almancada “beğendim” yerine “hoşuma gidiyor” denir. Tek şey için gefällt mir, birden çok şey için gefallen mir. “Fazla” demek için sıfatın önüne zu gelir.",t:[["Die Jacke gefällt mir.","","Montu beğendim."],["Die Schuhe gefallen mir.","","Ayakkabıları beğendim."],["Das ist zu teuer.","","Bu fazla pahalı."]],ex:[["Der Rock gefällt mir nicht.","Eteği beğenmedim."],["Gefällt dir die Farbe?","Rengi beğendin mi?"]],
gaps:[["Das Kleid ___ mir.","gefällt",["gefallen","gefalle"],"Elbiseyi beğendim.","Tek elbise: gefällt."],["Die Schuhe ___ mir.","gefallen",["gefällt","gefallt"],"Ayakkabıları beğendim.","Çoğul: gefallen."],["Die Hose ist ___ lang.","zu",["viel","so viel"],"Pantolon fazla uzun.","Fazla = zu."],["Was ___ die Jacke?","kostet",["kosten","koste"],"Mont ne kadar?","Tek mont: kostet."]]}]},
c:{title:"Fiyat ve beden sor",scene:"Melike satış görevlisiyle konuşuyor.",b:`Was kostet die Jacke?|Mont ne kadar?
Ich nehme den Mantel.|Paltoyu alıyorum.
Die Schuhe sind zu klein.|Ayakkabılar fazla küçük.
Das Kleid gefällt mir.|Elbiseyi beğendim.
Haben Sie die Hose in Schwarz?|Pantolonun siyahı var mı?
Wo ist die Kasse?|Kasa nerede?`,y:`Bu fazla pahalı.|Das ist zu teuer.|fazla = zu
Kazağı alıyorum.|Ich nehme den Pullover.;Ich kaufe den Pullover.|der Pullover → den
Gömlek ne kadar?|Was kostet das Hemd?;Wie viel kostet das Hemd?|Was kostet …?
Rengi beğendim.|Die Farbe gefällt mir.|gefällt mir`},
r:{title:"Kış indirimi",scene:"Lena Melike'ye bir mağazanın ilanını göndermiş.",intro:"Bir ilan okuyorsun. Önce bir kez baştan sona oku.",gloss:"statt=yerine;Winterangebote=kış indirimleri;für=için;auch=de, da;nur noch=yalnızca",text:["Winterangebote bei Modehaus Bender!","Jacken für Frauen: heute nur 49 Euro statt 80 Euro. Pullover in Rot, Blau und Grau: 25 Euro. Mäntel für Männer: 95 Euro.","Kinderschuhe sind auch günstig: Größe 25 bis 34, nur 19 Euro.","Die Angebote sind nur noch bis Samstag! Wir haben von 10 bis 20 Uhr geöffnet, am Samstag bis 18 Uhr. Am Sonntag ist geschlossen.","Sie finden uns neben der Post."],qs:`Kadın montu bugün ne kadar?|49 Euro|80 Euro;95 Euro|Jacken für Frauen: heute nur 49 Euro statt 80 Euro.
Kazak hangi renkte yok?|Schwarz|Grau;Rot|Pullover in Rot, Blau und Grau: 25 Euro.
19 avroya ne alınır?|Kinderschuhe|Pullover;Mäntel|Kinderschuhe sind auch günstig: Größe 25 bis 34, nur 19 Euro.
Cumartesi kaçta kapanıyor?|Um 18 Uhr|Um 20 Uhr;Um 10 Uhr|Wir haben von 10 bis 20 Uhr geöffnet, am Samstag bis 18 Uhr.
Mağaza nerede?|Neben der Post|Neben der Bank;Neben dem Markt|Sie finden uns neben der Post.`},
l:{title:"Mağazada",scene:"Melike montunu buldu gibi.",lines:`Verkäufer m: Guten Tag! Kann ich helfen?|İyi günler! Yardımcı olabilir miyim?
Melike f: Ja, bitte. Was kostet die Jacke hier?|Evet, lütfen. Buradaki mont ne kadar?
Verkäufer m: Die grüne? 90 Euro.|Yeşil olan mı? 90 avro.
Melike f: Oh, das ist zu teuer. Und die blaue?|Oo, fazla pahalı. Peki mavi olan?
Verkäufer m: Die blaue Jacke kostet heute nur 49 Euro.|Mavi mont bugün sadece 49 avro.
Melike f: Sehr gut! Haben Sie die Jacke in Größe 38?|Çok iyi! Montun 38 bedeni var mı?
Verkäufer m: Leider nein. Nur in 36 und in 40.|Maalesef yok. Sadece 36 ve 40 var.
Melike f: Dann probiere ich die 40 an.|O zaman 40'ı deneyeyim.
Verkäufer m: Und? Gefällt sie Ihnen?|Nasıl? Beğendiniz mi?
Melike f: Ja, sie ist perfekt. Ich nehme sie!|Evet, harika. Alıyorum!`,qs:`Yeşil mont ne kadar?|90 Euro|49 Euro;80 Euro|2
Mavi mont neden iyi?|Sie ist günstig.|Sie ist lang.;Sie ist neu.|4
Hangi beden yok?|38|36;40|6
Melike hangi bedeni deniyor?|40|38;36|7
Melike ne yapıyor?|Sie kauft die Jacke.|Sie kauft nichts.;Sie kauft einen Mantel.|9`},
s:{title:"Alışveriş yap",scene:"Bir mağazadasın. Satış görevlisi yanına geldi.",rep:`Was kostet die Hose?|Pantolon ne kadar?
Das ist zu teuer.|Bu fazla pahalı.
Kann ich das Hemd anprobieren?|Gömleği deneyebilir miyim?
Die Farbe gefällt mir.|Rengi beğendim.
Ich nehme den Pullover.|Kazağı alıyorum.`,me:"Müşteri",other:"Satış görevlisi",g:"f",role:`Guten Tag! Kann ich helfen?|Ja, bitte. Was kostet der Mantel?|Evet lütfen de, paltonun fiyatını sor.
120 Euro.|Das ist zu teuer.|Bunun fazla pahalı olduğunu söyle.
Die Jacke hier kostet nur 60 Euro.|Haben Sie die Jacke in Schwarz?|Montun siyahı olup olmadığını sor.
Ja, natürlich. Welche Größe haben Sie?|Ich habe Größe 40.|Bedeninin 40 olduğunu söyle.
Hier, bitte. Gefällt sie Ihnen?|Ja, ich nehme die Jacke.|Evet de, montu aldığını söyle.`,own:["Bugün ne giydiğini ve ne almak istediğini anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Bugün ne giydiğin","Renkleri","Ne almak istediğin","Ne kadar para vereceğin"],["Ich trage heute …","Meine Schuhe sind …","Ich möchte … kaufen.","Das kostet …","… gefällt mir."],"Ich trage heute eine Hose und einen Pullover. Die Hose ist schwarz und der Pullover ist grau. Meine Schuhe sind braun. Ich möchte eine Jacke kaufen. Sie kostet 50 Euro. Die Farbe gefällt mir."]},
y:{title:"Ne aldın?",scene:"Lena soruyor: “Hast du jetzt eine Jacke?”",order:["Hallo Lena,","ja, ich habe jetzt eine Jacke!","Sie ist blau und sehr warm.","Sie kostet nur 49 Euro.","Gefällt dir die Farbe?","Melike"],task:"Şimdi bir arkadaşına aldığın bir giysiyi yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Ne aldığını yaz","Rengini ve bedenini yaz","Fiyatını yaz","Bir soru sor"],starts:["Hallo Lena,","ich habe jetzt …","Die Farbe ist …","Sie / Er kostet …","Gefällt dir …?"],must:[["kostet|euro|teuer|billig|g(ü|ue)nstig","Fiyattan söz ettin"],["rot|blau|gr(ü|ue)n|gelb|schwarz|wei(ß|ss)|grau|braun","Rengini yazdın"]],sample:"Hallo Lena,\n\nich habe jetzt einen Mantel! Er ist lang und schwarz. Ich habe Größe 42. Er kostet 70 Euro. Das ist günstig. Die Schuhe hier sind leider zu teuer. Am Samstag gehe ich auf den Markt.\n\nKommst du mit?\n\nDeniz"},
t:{scene:"Alışveriş bitti, torbalar dolu.",r:`Heute im Angebot: Äpfel, ein Kilo nur 1,50 Euro. Bananen 2 Euro.|Elmanın kilosu ne kadar?|1,50 Euro|2 Euro;2,50 Euro
Die Bäckerei ist am Montag geschlossen. Am Sonntag ist sie bis elf geöffnet.|Fırın hangi gün kapalı?|Am Montag|Am Sonntag;Am Samstag
Das Kleid ist schön, aber leider zu kurz.|Elbisenin sorunu ne?|Es ist zu kurz.|Es ist zu lang.;Es ist zu teuer.`,l:`m: Was kosten die Schuhe? ~f: 65 Euro.|Ayakkabılar ne kadar?|65 Euro|56 Euro;75 Euro
f: Nimmst du den Pullover in Rot? ~m: Nein, in Grau.|Hangi rengi alıyor?|Gri|Kırmızı;Yeşil
m: Wo kann ich bezahlen? ~f: Die Kasse ist dort, neben der Tür.|Kasa nerede?|Kapının yanında|Pencerenin yanında;Üst katta`,y:`Palto siyah.|Der Mantel ist schwarz.
Bu ne kadar?|Was kostet das?;Wie viel kostet das?
Montu alıyorum.|Ich nehme die Jacke.;Ich kaufe die Jacke.`,s:`Kasanın yerini sor.|Wo ist die Kasse?
Elbiseyi beğendiğini söyle.|Das Kleid gefällt mir.
Bunun fazla pahalı olduğunu söyle.|Das ist zu teuer.`}});
