K({k:"city",name:"Şehir ve ulaşım",story:"Melike hastanedeki görüşmesine yetişmeye çalışıyor ama yolu bilmiyor. Bu konuda yol sormayı ve araçlarla gitmeyi öğreneceksin.",
can:["Yol tarifini ve ulaşım duyurusunu anlarsın.","Sokakta yapılan yol tarifi konuşmasını anlarsın.","Yol sorar, nasıl gidildiğini söylersin.","Birine nasıl geleceğini anlatan kısa bir mesaj yazarsın."],
w:`Şehirde neler var?|Melike haritayı açıyor.
die Stadt|şehir|Die Stadt ist groß.|Şehir büyük.
das Dorf|köy|Das Dorf ist sehr klein.|Köy çok küçük.
das Zentrum|merkez|Das Zentrum ist nicht weit.|Merkez uzak değil.
der Platz|meydan; yer|Der Platz ist im Zentrum.|Meydan merkezde.
die Kirche|kilise|Die Kirche ist alt.|Kilise eski.
die Post|postane; posta|Die Post ist heute geschlossen.|Postane bugün kapalı.
die Bank|banka|Die Bank ist neben der Post.|Banka postanenin yanında.
die Apotheke|eczane|Wo ist die Apotheke?|Eczane nerede?
der Bahnhof|tren istasyonu|Der Bahnhof ist dort.|İstasyon orada.
neben|yanında|Das Café ist neben der Kirche.|Kafe kilisenin yanında.
zwischen|arasında|Zwischen Post und Bank ist ein Park.|Postaneyle bankanın arasında bir park var.

Neyle gidiyorsun?|İşe giderken seçenek çok.
der Bus|otobüs|Der Bus kommt um acht.|Otobüs sekizde geliyor.
die U-Bahn|metro|Die U-Bahn ist schnell.|Metro hızlı.
die S-Bahn|banliyö treni|Die S-Bahn kommt nicht.|Banliyö treni gelmiyor.
die Straßenbahn|tramvay|Die Straßenbahn ist voll.|Tramvay dolu.
der Zug|tren|Der Zug hat Verspätung.|Trenin rötarı var.
das Auto|araba|Das Auto ist kaputt.|Araba bozuk.
das Fahrrad|bisiklet|Mein Fahrrad ist neu.|Bisikletim yeni.
das Taxi|taksi|Das Taxi ist teuer.|Taksi pahalı.
zu Fuß|yürüyerek|Ich gehe zu Fuß.|Yürüyerek gidiyorum.
fahren|(araçla) gitmek; sürmek|Wir fahren nach Hause.|Eve gidiyoruz.
gehen|gitmek, yürümek|Wir gehen ins Zentrum.|Merkeze gidiyoruz.
mit|ile|Ich fahre mit dem Bus.|Otobüsle gidiyorum.

Yol tarifi|Melike yanlış durakta indi.
links|sol(da)|Die Bank ist links.|Banka solda.
rechts|sağ(da)|Die Post ist rechts.|Postane sağda.
geradeaus|dümdüz ileri|Gehen Sie immer geradeaus.|Hep dümdüz gidin.
die Ecke|köşe|Die Apotheke ist an der Ecke.|Eczane köşede.
die Ampel|trafik ışığı|An der Ampel gehen Sie links.|Işıklardan sola gidin.
der Weg|yol|Der Weg ist lang.|Yol uzun.
weit|uzak|Ist das weit?|Uzak mı?
nah|yakın|Der Bahnhof ist ganz nah.|İstasyon çok yakın.
zu|-e (kişiye, yere)|Ich gehe zu Lena.|Lena'ya gidiyorum.
Entschuldigung!|Affedersiniz! Pardon!|Entschuldigung! Wo ist die Post?|Affedersiniz! Postane nerede?
wohin|nereye|Wohin fährt der Bus?|Otobüs nereye gidiyor?
finden|bulmak; (fikir) düşünmek|Ich kann die Straße nicht finden.|Sokağı bulamıyorum.

Durakta|Tabelada kırmızı bir yazı yanıyor.
die Haltestelle|durak|Die Haltestelle ist an der Ecke.|Durak köşede.
die Fahrkarte|bilet (toplu taşıma)|Die Fahrkarte kostet drei Euro.|Bilet üç avro.
der Automat|otomat|Der Automat ist kaputt.|Otomat bozuk.
das Gleis|peron (ray)|Der Zug kommt auf Gleis zwei.|Tren ikinci perona geliyor.
die Verspätung|gecikme, rötar|Der Bus hat zehn Minuten Verspätung.|Otobüsün on dakika rötarı var.
einsteigen|binmek|Bitte einsteigen!|Lütfen binin!
aussteigen|inmek|Wo muss ich aussteigen?|Nerede inmem gerek?
umsteigen|aktarma yapmak|Sie müssen hier umsteigen.|Burada aktarma yapmanız gerek.
schnell|hızlı|Der Zug ist sehr schnell.|Tren çok hızlı.
langsam|yavaş|Der Bus ist langsam.|Otobüs yavaş.
warten|beklemek|Wir warten hier.|Burada bekliyoruz.
fragen|sormak|Ich möchte etwas fragen.|Bir şey sormak istiyorum.`,
g:{title:"mit dem Bus, zum Bahnhof, Gehen Sie",scene:"Melike yolu soracak, sonra Pablo'ya tarif edecek.",rules:[
{h:"Neyle, nereye: mit dem, zum, zur",p:"Mit ve zu'dan sonra isim Dativ olur. Der ve das → dem, die → der. Zu ile kısalır: zu dem → zum, zu der → zur.",t:[["der Bus → mit dem Bus","","otobüsle"],["die U-Bahn → mit der U-Bahn","","metroyla"],["der Bahnhof → zum Bahnhof","","istasyona"],["die Post → zur Post","","postaneye"]],ex:[["Ich fahre mit dem Zug.","Trenle gidiyorum."],["Wie komme ich zur Apotheke?","Eczaneye nasıl giderim?"]],
gaps:[["Ich fahre mit ___ Bus.","dem",["der","den"],"Otobüsle gidiyorum.","der Bus → dem Bus."],["Wir fahren mit ___ S-Bahn.","der",["dem","die"],"Banliyö treniyle gidiyoruz.","die S-Bahn → der S-Bahn."],["Wie komme ich ___ Bahnhof?","zum",["zur","zu"],"İstasyona nasıl giderim?","der Bahnhof: zum."],["Ich gehe ___ Bank.","zur",["zum","zu"],"Bankaya gidiyorum.","die Bank: zur."],["Lena fährt mit ___ Auto.","dem",["der","das"],"Lena arabayla gidiyor.","das Auto → dem Auto."]]},
{h:"Gidin, binin: Sie ile emir",p:"Resmî emirde fiil başa gelir, Sie arkasından: Gehen Sie! Ayrılan fiilin öneki cümlenin sonuna gider: Steigen Sie hier aus! Fahren'de er ile ünlü değişir: er fährt.",t:[["Gehen Sie geradeaus!","","Dümdüz gidin!"],["Nehmen Sie den Bus!","","Otobüse binin!"],["Steigen Sie hier aus!","","Burada inin!"]],ex:[["Gehen Sie an der Ampel links.","Işıklardan sola gidin."],["Der Bus fährt zum Zentrum.","Otobüs merkeze gidiyor."]],
gaps:[["___ geradeaus!","Gehen Sie",["Sie gehen","Geht Sie"],"Dümdüz gidin!","Emirde fiil başa gelir."],["Steigen Sie am Bahnhof ___!","aus",["auf","an"],"İstasyonda inin!","aussteigen: aus sona gider."],["Der Bus ___ zum Bahnhof.","fährt",["fahrt","fahre"],"Otobüs istasyona gidiyor.","er: a → ä, fährt."],["___ die U-Bahn!","Nehmen Sie",["Nimmt Sie","Sie nehmen"],"Metroya binin!","Emirde fiil başta: Nehmen Sie."]]}]},
c:{title:"Yol sor, yol tarif et",scene:"Melike bir kadını durduruyor.",b:`Wie komme ich zum Bahnhof?|İstasyona nasıl giderim?
Gehen Sie immer geradeaus.|Hep dümdüz gidin.
Ich fahre mit der U-Bahn.|Metroyla gidiyorum.
Die Apotheke ist neben der Bank.|Eczane bankanın yanında.
Wo muss ich aussteigen?|Nerede inmem gerek?
Der Zug hat zehn Minuten Verspätung.|Trenin on dakika rötarı var.`,y:`Otobüsle gidiyorum.|Ich fahre mit dem Bus.|der Bus → mit dem
Postane nerede?|Wo ist die Post?|die Post
Uzak mı?|Ist das weit?;Ist es weit?|uzak = weit
Sola gidin.|Gehen Sie links.;Gehen Sie nach links.|Gehen Sie …`},
r:{title:"Hastaneye yol",scene:"Hastane Melike'ye bir e-posta göndermiş.",intro:"Bir e-posta okuyorsun. Önce bir kez baştan sona oku.",gloss:"Krankenhaus=hastane;Richtung=yönü;danach=ondan sonra;Haupteingang=ana giriş;Termin=randevu",text:["Guten Tag, Frau Yılmaz,","Ihr Termin ist am Mittwoch um zehn Uhr. So kommen Sie zum Krankenhaus:","Fahren Sie mit der U-Bahn U4 zum Hauptbahnhof. Dort steigen Sie um und nehmen den Bus 35. Steigen Sie an der Haltestelle Luisenplatz aus.","Gehen Sie dann geradeaus, an der Ampel rechts. Das Krankenhaus ist neben der Kirche.","Bitte kommen Sie nicht mit dem Auto. Wir haben leider keinen Parkplatz."],qs:`Randevu ne zaman?|Am Mittwoch um zehn|Am Mittwoch um zwei;Am Montag um zehn|Ihr Termin ist am Mittwoch um zehn Uhr.
Melike nerede aktarma yapıyor?|Am Hauptbahnhof|Am Luisenplatz;An der Kirche|Fahren Sie mit der U-Bahn U4 zum Hauptbahnhof.
Aktarmadan sonra neye biniyor?|Bus|U-Bahn;Straßenbahn|Dort steigen Sie um und nehmen den Bus 35.
Hastane neyin yanında?|Neben der Kirche|Neben der Post;Neben dem Bahnhof|Das Krankenhaus ist neben der Kirche.
Neden arabayla gelinmemeli?|Es gibt keinen Parkplatz.|Der Weg ist zu lang.;Die Straße ist geschlossen.|Wir haben leider keinen Parkplatz.`},
l:{title:"Affedersiniz!",scene:"Melike Luisenplatz'ta indi ama hastaneyi göremiyor.",lines:`Melike f: Entschuldigung! Wie komme ich zum Krankenhaus?|Affedersiniz! Hastaneye nasıl giderim?
Mann m: Zum Krankenhaus? Gehen Sie hier geradeaus.|Hastaneye mi? Buradan dümdüz gidin.
Melike f: Und dann links?|Sonra sola mı?
Mann m: Nein, an der Ampel rechts.|Hayır, ışıklardan sağa.
Melike f: Ist das weit?|Uzak mı?
Mann m: Nein, nur fünf Minuten zu Fuß.|Hayır, yürüyerek sadece beş dakika.
Melike f: Gibt es hier auch eine Bäckerei?|Burada fırın da var mı?
Mann m: Ja, zwischen der Bank und der Apotheke.|Evet, bankayla eczanenin arasında.
Melike f: Vielen Dank!|Çok teşekkürler!
Mann m: Bitte! Einen schönen Tag!|Rica ederim! İyi günler!`,qs:`Melike nereye gitmek istiyor?|Zum Krankenhaus|Zum Bahnhof;Zur Kirche|0
Işıklarda ne tarafa dönecek?|Rechts|Links;Geradeaus|3
Yürüyerek kaç dakika?|Fünf|Fünfzehn;Zehn|5
Fırın nerede?|Zwischen Bank und Apotheke|Neben der Post;An der Ampel|7
Melike nasıl gidiyor?|Zu Fuß|Mit dem Bus;Mit dem Taxi|5`},
s:{title:"Yol sor",scene:"Şehirde kayboldun. Birine soruyorsun.",rep:`Entschuldigung! Wo ist die Haltestelle?|Affedersiniz! Durak nerede?
Wie komme ich zum Zentrum?|Merkeze nasıl giderim?
Ist das weit?|Uzak mı?
Gehen Sie an der Ampel links.|Işıklardan sola gidin.
Ich fahre mit der Straßenbahn.|Tramvayla gidiyorum.`,me:"Turist",other:"Yoldaki kadın",g:"f2",role:`Hallo! Kann ich helfen?|Wie komme ich zum Bahnhof?|İstasyona nasıl gidileceğini sor.
Gehen Sie geradeaus und dann rechts.|Ist das weit?|Uzak olup olmadığını sor.
Zu Fuß zwanzig Minuten.|Fährt auch ein Bus?|Otobüs de gidip gitmediğini sor.
Ja, der Bus 36.|Wo ist die Haltestelle?|Durağın nerede olduğunu sor.
Dort, neben der Apotheke.|Vielen Dank!|Çok teşekkür et.`,own:["Evden işe ya da okula nasıl gittiğini anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Neyle gittiğin","Kaçta çıktığın","Nerede indiğin","Kaç dakika sürdüğü"],["Ich fahre mit …","Um … Uhr gehe ich …","Ich steige … aus.","Dann gehe ich …","Das dauert … Minuten."],"Um acht Uhr gehe ich zur Haltestelle. Ich fahre mit dem Bus. Der Bus ist oft voll. Ich steige am Bahnhof aus. Dann gehe ich fünf Minuten zu Fuß. Der Weg dauert dreißig Minuten."]},
y:{title:"Bana böyle gel",scene:"Pablo sana gelecek ama yolu bilmiyor.",order:["Hallo Pablo,","du kommst am besten mit der U-Bahn.","Fahr zum Zentrum und steig dort aus.","Dann gehst du geradeaus und an der Ecke links.","Wann kommst du?","Melike"],task:"Şimdi bir arkadaşına evine nasıl geleceğini yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Neyle geleceğini yaz","Nerede ineceğini yaz","Sonra nasıl yürüyeceğini yaz","Bir soru sor"],starts:["Hallo Pablo,","du kommst mit …","Du steigst … aus.","Dann gehst du …","Mein Haus ist neben …"],must:[["mit de[mr]\\b","Neyle gelineceğini mit dem / mit der ile yazdın"],["links|rechts|geradeaus|neben","Yönü ya da yeri yazdın"]],sample:"Hallo Pablo,\n\ndu kommst am besten mit dem Bus 12. Er fährt um zehn Uhr am Bahnhof ab. Du steigst am Park aus. Dann gehst du geradeaus und an der Ampel rechts. Mein Haus ist neben der Apotheke.\n\nKommst du allein?\n\nDeniz"},
t:{scene:"Melike artık yolunu kendi buluyor.",r:`Achtung! Die U4 fährt heute nicht. Bitte nehmen Sie den Bus.|Bugün ne çalışmıyor?|Die U-Bahn|Der Bus;Die Straßenbahn
Die Fahrkarte kostet 3 Euro, für Kinder 1,50 Euro.|Çocuk bileti ne kadar?|1,50 Euro|3 Euro;2,50 Euro
Der Zug nach Köln fährt heute auf Gleis 7, nicht auf Gleis 4.|Tren hangi perondan kalkıyor?|Gleis 7|Gleis 4;Gleis 17`,l:`f: Wo ist die Post? ~m: Gehen Sie geradeaus, dann links.|Sonra ne tarafa dönülüyor?|Sola|Sağa;Dönülmüyor
m: Fährst du mit dem Auto? ~f: Nein, mit dem Fahrrad.|Neyle gidiyor?|Bisikletle|Arabayla;Otobüsle
f: Der Bus hat zwanzig Minuten Verspätung.|Otobüs ne kadar gecikmeli?|20 dakika|12 dakika;10 dakika`,y:`Metroyla gidiyorum.|Ich fahre mit der U-Bahn.
Banka solda.|Die Bank ist links.
İstasyon nerede?|Wo ist der Bahnhof?`,s:`Postanenin yerini sor.|Wo ist die Post?
Otobüsle gittiğini söyle.|Ich fahre mit dem Bus.
Merkeze nasıl gidildiğini sor.|Wie komme ich zum Zentrum?`}});
