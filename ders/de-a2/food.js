K({k:"food",name:"Yemek, mutfak ve restoran",story:"Pablo küçük bir restoranda aşçı çırağı oldu. Bu akşam Melike ve Lena onun ilk menüsünü tadacak. Bu konuda yemekleri tarif etmeyi ve kibarca istemeyi öğreneceksin.",
can:["Bir restoran yorumunu ve menüyü anlarsın.","Restoranda sipariş ve şikâyet konuşmasını anlarsın.","Kibarca sipariş verir, yemeği beğenip beğenmediğini söylersin.","Bir yemek daveti yazarsın."],
w:`Menüde ne var?|Garson menüyü uzatıyor.
das Gericht|yemek (tabak)|Das Gericht ist ohne Fleisch.|Yemek etsiz.
die Vorspeise|başlangıç yemeği|Als Vorspeise nehme ich eine Suppe.|Başlangıç olarak çorba alıyorum.
das Hauptgericht|ana yemek|Das Hauptgericht kostet 14 Euro.|Ana yemek 14 euro.
die Nachspeise|tatlı (yemek sonrası)|Möchten Sie noch eine Nachspeise?|Üstüne bir tatlı ister misiniz?
der Salat|salata; marul|Der Salat ist sehr frisch.|Salata çok taze.
die Soße|sos|Die Soße ist aus Tomaten.|Sos domatesten.
das Eis|dondurma; buz|Die Kinder möchten ein Eis.|Çocuklar dondurma istiyor.
die Pommes|patates kızartması (çoğul)|Ich nehme das Schnitzel mit Pommes.|Şnitzeli patates kızartmasıyla alıyorum.
die Portion|porsiyon|Eine kleine Portion, bitte.|Küçük bir porsiyon lütfen.
die Kantine|yemekhane|Mittags esse ich in der Kantine.|Öğlenleri yemekhanede yerim.

Tadı nasıl?|Pablo mutfağın kapısından merakla bakıyor.
schmecken|tadı … olmak, lezzetli gelmek|Es soll dir schmecken!|Afiyetle yemeni isterim!
probieren|tadına bakmak; denemek|Darf ich mal probieren?|Bir tadına bakabilir miyim?
scharf|acı (baharat); keskin|Die Suppe ist mir zu scharf.|Çorba bana fazla acı.
süß|tatlı|Der Kuchen ist sehr süß.|Kek çok tatlı.
sauer|ekşi; kızgın|Zitronen sind sauer.|Limonlar ekşidir.
salzig|tuzlu|Das Meerwasser ist salzig.|Deniz suyu tuzludur.
frisch|taze|Die Brötchen sind noch frisch.|Küçük ekmekler hâlâ taze.
vegetarisch|vejetaryen|Ist dieses Gericht vegetarisch?|Bu yemek vejetaryen mi?
satt|tok|Danke, ich bin satt.|Teşekkürler, doydum.

Mutfakta|Pablo'nun mutfağında her şeyin bir yeri var.
backen|fırında pişirmek|Morgen möchte ich einen Kuchen backen.|Yarın kek yapmak istiyorum.
braten|kızartmak|Du musst das Fleisch lange braten.|Eti uzun süre kızartman lazım.
schneiden|kesmek|Kannst du bitte das Brot schneiden?|Ekmeği keser misin?
die Pfanne|tava|Die Pfanne ist noch heiß!|Tava hâlâ sıcak!
der Topf|tencere|Der Topf steht auf dem Herd.|Tencere ocakta duruyor.
der Teller|tabak|Der Teller ist leer.|Tabak boş.
die Tasse|fincan|Ich trinke eine Tasse Tee.|Bir fincan çay içiyorum.
die Gabel|çatal|Ich brauche noch eine Gabel.|Bir çatala daha ihtiyacım var.
das Messer|bıçak|Vorsicht, das Messer ist scharf!|Dikkat, bıçak keskin!
der Löffel|kaşık|Der Löffel liegt rechts.|Kaşık sağda.

Misafir ve hesap|Lena etiketleri tek tek okuyor.
der Gast|misafir; müşteri|Der Gast möchte bezahlen.|Müşteri ödemek istiyor.
die Bedienung|servis; garson|Die Bedienung war sehr freundlich.|Servis çok güler yüzlüydü.
empfehlen|tavsiye etmek|Was können Sie heute empfehlen?|Bugün ne tavsiye edersiniz?
das Trinkgeld|bahşiş|Das Trinkgeld ist für die Bedienung.|Bahşiş garson için.
die Lebensmittel|gıda maddeleri (çoğul)|Die Lebensmittel kommen vom Markt.|Malzemeler pazardan geliyor.
das Rindfleisch|sığır eti|Das Rindfleisch ist aus der Region.|Sığır eti bu bölgeden.
das Schweinefleisch|domuz eti|Ich esse kein Schweinefleisch.|Domuz eti yemem.
der Schinken|jambon|Ist da Schinken auf der Pizza?|Pizzada jambon var mı?
die Sahne|krema|Ich nehme den Kuchen ohne Sahne.|Keki kremasız alıyorum.
riechen|kokmak; koklamak|Hier kann man das frische Brot riechen.|Burada taze ekmeğin kokusu alınıyor.`,
g:{title:"ein frischer Salat ve Könnten Sie …?",scene:"Menüdeki her yemeğin önünde bir sıfat var.",rules:[
{h:"ein'den sonra sıfatın eki",p:"Sıfat isimden önce gelince ek alır. ein, kein, mein'den sonra: der → -er, das → -es, die → -e. Akkusativ'de yalnız der değişir: einen … -en. Çoğulda artikel yoksa -e.",t:[["der: ein frischer Salat → einen frischen Salat","taze bir salata, salatayı"],["das: ein kaltes Wasser","soğuk bir su"],["die: eine heiße Suppe","sıcak bir çorba"],["çoğul: frische Brötchen, meine alten Teller","taze ekmekler, eski tabaklarım"]],ex:[["Das ist ein scharfes Messer.","Bu keskin bir bıçak."],["Ich nehme einen kleinen Salat.","Küçük bir salata alıyorum."]],
gaps:[["Ich möchte eine ___ Suppe.","heiße",["heißen","heißer"],"Sıcak bir çorba istiyorum.","die Suppe: -e."],["Das ist ein ___ Gericht.","vegetarisches",["vegetarischer","vegetarische"],"Bu vejetaryen bir yemek.","das Gericht: -es."],["Wir nehmen einen ___ Salat.","großen",["großer","großes"],"Büyük bir salata alıyoruz.","der, Akkusativ: -en."],["Pablo ist ein ___ Koch.","guter",["gutes","guten"],"Pablo iyi bir aşçı.","der Koch, Nominativ: -er."],["Hier gibt es ___ Brötchen.","frische",["frischen","frisches"],"Burada taze küçük ekmek var.","Artikelsiz çoğul: -e."]]},
{h:"Kibarca istemek: hätte gern, könnten Sie",p:"Ich will kaba gelir. Bir şey isterken Ich hätte gern …, rica ederken Könnten Sie …? ya da Könntest du …? de. Asıl fiil yine sona gider.",t:[["Ich hätte gern einen Tee.","Bir çay rica ediyorum."],["Wir hätten gern die Karte.","Menüyü rica ediyoruz."],["Könnten Sie mir … bringen?","Bana … getirebilir misiniz?"],["Könntest du mir helfen?","Bana yardım edebilir misin?"]],ex:[["Ich hätte gern das Schnitzel ohne Soße.","Şnitzeli sossuz rica ediyorum."],["Könnten Sie uns etwas empfehlen?","Bize bir şey önerebilir misiniz?"]],
gaps:[["Ich ___ gern ein Glas Wasser.","hätte",["hatte","habe"],"Bir bardak su rica ediyorum.","Kibar istek: hätte gern."],["___ Sie mir das Salz geben?","Könnten",["Konnten","Hätten"],"Bana tuzu verebilir misiniz?","Kibar rica: Könnten Sie."],["Wir ___ gern zwei Portionen Pommes.","hätten",["hätte","könnten"],"İki porsiyon patates kızartması rica ediyoruz.","wir: hätten."],["Könntest du bitte das Brot ___?","schneiden",["schneidest","geschnitten"],"Ekmeği keser misin?","Asıl fiil yalın ve sonda."]]}]},
c:{title:"Sipariş ver",scene:"Garson not defterini açtı.",b:`Ich hätte gern eine kleine Portion.|Küçük bir porsiyon rica ediyorum.
Könnten Sie mir etwas empfehlen?|Bana bir şey önerebilir misiniz?
Das ist ein sehr gutes Restaurant.|Bu çok iyi bir restoran.
Die Suppe schmeckt mir sehr gut.|Çorba çok hoşuma gitti.
Haben Sie auch vegetarische Gerichte?|Vejetaryen yemekleriniz de var mı?
Mein Teller ist nicht ganz sauber.|Tabağım tam temiz değil.`,y:`Bir çay rica ediyorum.|Ich hätte gern einen Tee.;Ich möchte einen Tee, bitte.;Ich hätte gerne einen Tee.;Ich möchte bitte einen Tee.|hätte gern + einen
Çorba bana fazla tuzlu.|Die Suppe ist mir zu salzig.;Die Suppe ist zu salzig für mich.|ist mir zu …
Bu iyi bir restoran.|Das ist ein gutes Restaurant.|das Restaurant: -es
Teşekkürler, doydum.|Danke, ich bin satt.|satt`},
r:{title:"Bir restoran yorumu",scene:"Pablo'nun çalıştığı yer için internette bir yorum çıktı.",intro:"Bir müşterinin yorumunu oku. Neyi beğenmiş, neyi beğenmemiş?",gloss:"Lehrling=çırak;Zwiebeln=soğanlar;gewartet=bekledik;Bewertung=yorum, puan;nächstes Mal=bir dahaki sefere",text:["„Zum goldenen Löffel“: kleine Karte, großer Geschmack! Vier von fünf Sternen","Letzten Freitag waren wir zu viert im „Goldenen Löffel“. Das Restaurant ist klein und gemütlich, also reservieren Sie unbedingt einen Tisch!","Als Vorspeise hatten wir eine scharfe Tomatensuppe mit frischem Brot. Fantastisch! Ich habe danach Rindfleisch mit einer dunklen Soße gegessen, meine Frau den Fisch. Auch für unsere vegetarische Tochter gab es drei gute Gerichte.","Die Nachspeise hat der spanische Lehrling gemacht: ein warmer Kuchen mit kaltem Eis. So etwas Leckeres habe ich noch nie probiert!","Warum nur vier Sterne? Auf das Hauptgericht haben wir vierzig Minuten gewartet, und die Bedienung hat nichts gesagt. Die Preise sind aber fair. Nächstes Mal nehmen wir zwei Portionen Kuchen!"],qs:`Yazar neyi tavsiye ediyor?|Einen Tisch reservieren|Am Freitag kommen;Mittags kommen|also reservieren Sie unbedingt einen Tisch!
Yazar ana yemek olarak ne yedi?|Rindfleisch|Fisch;Suppe|Ich habe danach Rindfleisch mit einer dunklen Soße gegessen
Kızı neden özel?|Sie isst kein Fleisch.|Sie isst nur Süßes.;Sie isst sehr wenig.|Auch für unsere vegetarische Tochter gab es drei gute Gerichte.
Tatlıyı kim yaptı?|Der Lehrling|Die Bedienung;Seine Frau|Die Nachspeise hat der spanische Lehrling gemacht
Neden beş yıldız vermedi?|Das Warten war zu lang.|Das Essen war zu teuer.;Die Suppe war zu scharf.|Auf das Hauptgericht haben wir vierzig Minuten gewartet`},
l:{title:"Çatal yok, sos acı",scene:"Melike ve Lena “Altın Kaşık”ta oturuyor.",lines:`Kellner m2: Guten Abend! Haben Sie schon gewählt?|İyi akşamlar! Seçtiniz mi?
Lena f2: Ja. Ich hätte gern den Fisch mit Salat.|Evet. Ben salatalı balığı rica ediyorum.
Kellner m2: Sehr gern. Und für Sie?|Memnuniyetle. Sizin için?
Melike f: Könnten Sie mir etwas ohne Schweinefleisch empfehlen?|Bana domuz eti olmayan bir şey önerebilir misiniz?
Kellner m2: Natürlich. Das Rindfleisch ist heute sehr zart. Die Soße ist aber ein bisschen scharf.|Tabii. Sığır eti bugün çok yumuşak. Sosu biraz acı ama.
Melike f: Scharf ist kein Problem, ich komme aus der Türkei! Das nehme ich.|Acı sorun değil, ben Türkiye'denim! Onu alıyorum.
Kellner m2: Möchten Sie eine Vorspeise?|Başlangıç ister misiniz?
Lena f2: Nein, danke. Aber später eine Nachspeise! Unser Freund macht sie.|Hayır, teşekkürler. Ama sonra tatlı! Onu arkadaşımız yapıyor.
Kellner m2: Ah, Sie kennen Pablo! Dann bringe ich Ihnen zwei große Portionen.|A, Pablo'yu tanıyorsunuz! O zaman size iki büyük porsiyon getiririm.
Melike f: Entschuldigung, ich habe noch keine Gabel.|Affedersiniz, benim çatalım yok.
Kellner m2: Oh, Entschuldigung! Ich hole sofort eine.|Ah, kusura bakmayın! Hemen getiriyorum.`,qs:`Lena ne sipariş ediyor?|Fisch mit Salat|Rindfleisch;Suppe|1
Melike ne yemiyor?|Schweinefleisch|Fisch;Scharfe Soßen|3
Sığır etinin sosu nasıl?|Ein bisschen scharf|Zu salzig;Süß|4
Tatlıyı kim yapıyor?|Pablo|Der Kellner;Lena|7
Melike'nin neyi eksik?|Eine Gabel|Ein Löffel;Ein Messer|9`},
s:{title:"Restoranda",scene:"Bir restoranda oturuyorsun. Garson geliyor.",rep:`Ich hätte gern einen Salat.|Bir salata rica ediyorum.
Könnten Sie uns die Karte bringen?|Bize menüyü getirebilir misiniz?
Das schmeckt sehr gut!|Bu çok lezzetli!
Die Soße ist mir zu scharf.|Sos bana fazla acı.
Wir möchten bitte bezahlen.|Ödemek istiyoruz lütfen.`,me:"Müşteri",other:"Garson",g:"f",role:`Guten Tag! Was möchten Sie essen?|Könnten Sie mir etwas empfehlen?|Bir şey önermesini iste.
Unser Fisch ist heute ganz frisch.|Ich hätte gern den Fisch.|Balığı rica et.
Mit Pommes oder mit Salat?|Mit einem kleinen Salat, bitte.|Küçük bir salatayla de.
Schmeckt es Ihnen?|Ja, es schmeckt sehr gut.|Evet de, çok lezzetli olduğunu söyle.
Möchten Sie noch eine Nachspeise?|Nein, danke. Ich bin satt.|Hayır, teşekkürler de, doyduğunu söyle.`,own:["Sevdiğin bir yemeği ya da restoranı anlat. Yaklaşık 45 saniye:",["Adı ve nereden olduğu","İçinde ne olduğu","Tadının nasıl olduğu","Kiminle ve ne zaman yediğin","Tavsiye edip etmediğin"],["Mein Lieblingsessen ist …","Das ist ein … aus …","Man braucht …","Es schmeckt …","Ich kann … empfehlen."],"Mein Lieblingsessen ist Mantı. Das ist ein kleines Nudelgericht aus der Türkei. Man braucht Rindfleisch, Joghurt und eine scharfe Soße. Es schmeckt fantastisch! Ich esse es oft bei meiner Mutter. In der Kantine gibt es das leider nicht. Ich kann ein kleines Restaurant in der Altstadt empfehlen."]},
y:{title:"Yemeğe davet",scene:"Cumartesi akşamı arkadaşlarına yemek yapıyorsun.",task:"Bir arkadaşına davet mesajı yaz. En az 5 cümle, 45 kelime civarı.",points:["Ne zaman ve nerede","Ne pişireceğin (sıfat kullan)","Yiyemediği bir şey olup olmadığını soran bir soru","Ne getirmesini istediğin (Könntest du …)"],starts:["Hallo …,","am Samstag …","Ich koche ein … / eine …","Könntest du …?","Isst du …?"],must:[["\\bk(ö|oe)nntest\\b|\\bk(ö|oe)nnten\\b","Kibarca rica ettin"],["\\b(ein|eine|einen)\\s+\\w[^\\s]*e[rsn]?\\s","Sıfatlı bir yemek yazdın"]],sample:"Hallo Tina,\n\nam Samstag um sieben koche ich für meine Freunde, und du bist mein Gast! Es gibt eine scharfe Suppe und ein türkisches Gericht mit Rindfleisch. Danach gibt es einen süßen Kuchen. Isst du Fleisch oder lieber vegetarisch?\n\nKönntest du bitte ein frisches Brot mitbringen?\n\nBis Samstag!\nDeniz"},
t:{scene:"Tatlılar da bitti. Pablo mutfaktan el sallıyor.",r:`Heute in der Kantine: 1. Fisch mit Reis 6,50 €, 2. Nudeln mit Schinken 5 €, 3. Gemüsesuppe (vegetarisch) 4 €.|Et ve balık yemeyen biri ne alır?|Die Suppe|Die Nudeln;Den Fisch
Das Essen war sehr gut, aber unsere Teller waren nicht sauber. Ein Trinkgeld haben wir nicht gegeben.|Müşteriler neden bahşiş vermemiş?|Die Teller waren schmutzig.|Das Essen war schlecht.;Es war zu teuer.
Schneiden Sie zuerst die Zwiebeln und braten Sie sie fünf Minuten. Danach kommt das Fleisch in die Pfanne.|Tavaya önce ne giriyor?|Die Zwiebeln|Das Fleisch;Die Soße`,l:`f: Schmeckt dir die Suppe? ~m: Ja, aber sie ist ein bisschen salzig.|Çorba nasıl?|Biraz tuzlu|Fazla acı;Soğuk
m: Möchten Sie den Kuchen mit Sahne? ~f: Nein, ohne. Aber ich hätte gern ein Eis dazu.|Kadın keki neyle istiyor?|Dondurmayla|Kremayla;Hiçbir şeysiz
m2: Noch eine Portion Pommes? ~f2: Danke, ich bin satt. Aber eine Tasse Kaffee nehme ich gern.|Kadın ne istiyor?|Kahve|Patates kızartması;Çay`,y:`Bize menüyü getirebilir misiniz?|Könnten Sie uns die Karte bringen?;Könnten Sie uns bitte die Karte bringen?;Könnten Sie uns die Speisekarte bringen?;Könnten Sie uns bitte die Speisekarte bringen?
Sos fazla acı.|Die Soße ist zu scharf.
Küçük bir salata rica ediyorum.|Ich hätte gern einen kleinen Salat.;Ich hätte gerne einen kleinen Salat.`,s:`Kibarca bir bardak su iste.|Ich hätte gern ein Glas Wasser.
Garsondan bir şey önermesini iste.|Könnten Sie mir etwas empfehlen?
Yemeğin çok lezzetli olduğunu söyle.|Das Essen schmeckt sehr gut.`}});
