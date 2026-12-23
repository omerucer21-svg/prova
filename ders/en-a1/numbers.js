K({k:"numbers",name:"Sayılar ve miktar",story:"Mert ve Lucy ev için alışverişe çıkıyor, akşama altı kişi gelecek. Bu konuda sayı, telefon ve miktar söylemeyi öğreneceksin.",
can:["Alışveriş listesini ve miktarları anlarsın.","Telefon numarasını ve miktarı dinleyip not alırsın.","Numaranı söyler, kaç tane ve ne kadar istediğini anlatırsın.","Miktarlı bir alışveriş mesajı yazarsın."],
w:`Sayılar|Lucy misafirleri sayıyor.
one|bir|One coffee, please.|Bir kahve lütfen.
two|iki|I have two bags.|İki çantam var.
three|üç|We need three chairs.|Üç sandalyeye ihtiyacımız var.
ten|on|The shop opens at ten.|Dükkân onda açılır.
twelve|on iki|I need twelve eggs.|On iki yumurtaya ihtiyacım var.
twenty|yirmi|Paul is twenty.|Paul yirmi yaşında.
fifty|elli|There are fifty people here.|Burada elli kişi var.
hundred|yüz|It is one hundred pounds.|Yüz sterlin.
thousand|bin|The house is a thousand years old.|Ev bin yıllık.
number|numara, sayı|What is your phone number?|Telefon numaran ne?
first|birinci, ilk|This is my first class.|Bu benim ilk dersim.
third|üçüncü|Sam's room is on the third floor.|Sam'in odası üçüncü katta.

Az mı, çok mu?|Mert buzdolabını açıyor, neredeyse boş.
some|biraz, birkaç|I need some milk.|Biraz süte ihtiyacım var.
many|çok (sayılabilen)|We don't have many eggs.|Çok yumurtamız yok.
much|çok (sayılamayan)|There isn't much water.|Çok su yok.
a lot of|çok, bir sürü|We need a lot of bread.|Çok ekmeğe ihtiyacımız var.
a little|biraz|I want a little sugar.|Biraz şeker istiyorum.
more|daha fazla|More tea, please.|Biraz daha çay lütfen.
less|daha az|Less salt, please.|Daha az tuz lütfen.
enough|yeterli|We have enough plates.|Yeterince tabağımız var.
all|hepsi, tüm|All the cups are dirty.|Bütün fincanlar kirli.
every|her|I drink water every day.|Her gün su içerim.
only|sadece|There is only one apple.|Sadece bir elma var.

Paket, şişe, kilo|Markette rafların önündeler.
kilo|kilo|A kilo of potatoes, please.|Bir kilo patates lütfen.
metre|metre|The table is two metres long.|Masa iki metre uzunluğunda.
piece|parça, dilim|A piece of cake, please.|Bir dilim kek lütfen.
bottle|şişe|I want a bottle of water.|Bir şişe su istiyorum.
box|kutu|This box is heavy.|Bu kutu ağır.
pair|çift|I need a pair of socks.|Bir çift çoraba ihtiyacım var.
half|yarım|Half a kilo of cheese, please.|Yarım kilo peynir lütfen.
full|dolu|The fridge is full now.|Buzdolabı şimdi dolu.
empty|boş|The bottle is empty.|Şişe boş.
heavy|ağır|The bags are heavy.|Çantalar ağır.

Telefonda|Lucy misafirlere telefon ediyor.
call|aramak (telefonla)|Can you call Anna?|Anna'yı arar mısın?
send|göndermek|Send me your address.|Bana adresini gönder.
give|vermek|Give me your number.|Bana numaranı ver.
say|söylemek|Say your name, please.|Adını söyle lütfen.
how many|kaç tane|How many eggs do we have?|Kaç yumurtamız var?
how old|kaç yaşında|How old are you?|Kaç yaşındasın?
also|ayrıca, da|We also need milk.|Süte de ihtiyacımız var.`,
g:{title:"how many / how much ve some",scene:"Lucy: “Kaç yumurtamız var? Ne kadar süt var?”",rules:[
{h:"Kaç tane, ne kadar",p:"Tek tek sayılan şeylerde how many, sayılmayan şeylerde (su, süt, ekmek, para) how much sorulur. How many'den sonra çoğul gelir.",t:[["How many eggs?","","Kaç yumurta?"],["How much milk?","","Ne kadar süt?"]],ex:[["How many people are there?","Kaç kişi var?"],["How much water do you drink?","Ne kadar su içersin?"]],
gaps:[["How ___ apples do you want?","many",["much","old"],"Kaç elma istiyorsun?","Elma sayılır: many."],["How ___ milk do we have?","much",["many","often"],"Ne kadar sütümüz var?","Süt sayılmaz: much."],["How many ___ are there?","chairs",["chair","chaires"],"Kaç sandalye var?","How many'den sonra çoğul gelir."],["How ___ bread do you need?","much",["many","old"],"Ne kadar ekmek lazım?","Ekmek sayılmaz: much."],["How many ___ are coming?","people",["person","persons"],"Kaç kişi geliyor?","Person'ın çoğulu people."]]},
{h:"Miktar: some, a lot of, a bottle of",p:"Some biraz ya da birkaç, a lot of çok demektir. İkisi de her isimle olur. Sayılmayan şeyleri kapla sayarsın: a bottle of water, a kilo of rice.",t:[["some eggs","some milk","birkaç, biraz"],["a lot of eggs","a lot of milk","çok"],["two bottles of milk","","iki şişe süt"]],ex:[["We need some cheese.","Biraz peynire ihtiyacımız var."],["A kilo of tomatoes, please.","Bir kilo domates lütfen."]],
gaps:[["I need ___ sugar.","some",["many","a"],"Biraz şekere ihtiyacım var.","Sugar sayılmaz: some."],["A bottle ___ water, please.","of",["in","with"],"Bir şişe su lütfen.","Kap ile isim arasına of gelir."],["We have a lot ___ potatoes.","of",["in","many"],"Çok patatesimiz var.","A lot of kalıbı."],["Two ___ of rice, please.","kilos",["kilo","bottle"],"İki kilo pirinç lütfen.","İki tane: kilos."],["There isn't ___ juice.","much",["many","a lot"],"Çok meyve suyu yok.","Juice sayılmaz: much."]]}]},
c:{title:"Listeyi yap",scene:"Mert alışveriş listesini okuyor.",b:`How many eggs do we need?|Kaç yumurtaya ihtiyacımız var?
I want a bottle of milk.|Bir şişe süt istiyorum.
There are six people.|Altı kişi var.
We need a kilo of rice.|Bir kilo pirince ihtiyacımız var.
What is your phone number?|Telefon numaran ne?
We have enough bread.|Yeterince ekmeğimiz var.`,y:`Kaç yaşındasın?|How old are you?|kaç yaşında = how old
Ne kadar su?|How much water?|Su sayılmaz
İki şişe su lütfen.|Two bottles of water, please.|bottles of
Biraz peynire ihtiyacım var.|I need some cheese.|biraz = some`},
r:{title:"Akşam altı kişiyiz",scene:"Lucy, Mert'e telefonundan liste gönderiyor.",intro:"Alışveriş listesini oku. Sayılara dikkat et.",gloss:"for dinner=akşam yemeğine;six people=altı kişi;at the shop=dükkânda;the big ones=büyük olanlar",text:["Hi Mert,","There are six people for dinner tonight. Can you go to the shop?","We need a kilo of chicken and half a kilo of rice. We also need ten tomatoes, three onions and some cheese. We have enough potatoes.","There isn't much juice, only one bottle. Two more bottles, please! And a chocolate cake, the big one.","The bags are heavy, so call Sam. His number is 0770 900 123.","Thank you!","Lucy"],qs:`Akşama kaç kişi var?|Six|Ten;Three|There are six people for dinner tonight.
Ne kadar pirinç lazım?|Half a kilo|A kilo;Two kilos|half a kilo of rice
Kaç soğan lazım?|Three|Ten;Six|three onions
Ne almasına gerek yok?|Potatoes|Tomatoes;Cheese|We have enough potatoes.
Kaç şişe daha meyve suyu istiyor?|Two|One;Three|Two more bottles, please!`},
l:{title:"Telefon numarası",scene:"Mert markette. Sam'i arayacak ama numara yanlış.",lines:`Mert m: Hi Lucy. I am at the shop. What is Sam's number?|Selam Lucy. Marketteyim. Sam'in numarası ne?
Lucy f: It is 0770 900 123.|0770 900 123.
Mert m: 900 124?|900 124 mü?
Lucy f: No, 123. One, two, three.|Hayır, 123. Bir, iki, üç.
Mert m: OK, thank you. How many eggs do we need?|Tamam, teşekkürler. Kaç yumurta lazım?
Lucy f: Twelve, please.|On iki lütfen.
Mert m: And how much cheese?|Peki ne kadar peynir?
Lucy f: Half a kilo is enough.|Yarım kilo yeter.
Mert m: I also want a box of chocolate!|Bir kutu çikolata da istiyorum!
Lucy f: Only one box, Mert!|Sadece bir kutu Mert!`,qs:`Mert nerede?|At the shop|At home;In class|0
Numaranın sonu ne?|123|124;132|3
Kaç yumurta lazım?|Twelve|Ten;Twenty|5
Ne kadar peynir lazım?|Half a kilo|A kilo;Two kilos|7
Mert ayrıca ne istiyor?|Chocolate|Cake;Juice|8`},
s:{title:"Kaç tane, ne kadar?",scene:"Pazardasın, satıcıyla konuşuyorsun.",rep:`A kilo of tomatoes, please.|Bir kilo domates lütfen.
How much is it?|Ne kadar?
I need two bottles of water.|İki şişe suya ihtiyacım var.
How many eggs do you want?|Kaç yumurta istiyorsun?
That is enough, thank you.|Bu kadar yeter, teşekkürler.`,me:"Müşteri",other:"Satıcı",role:`Hello. What do you need?|A kilo of apples, please.|Bir kilo elma iste.
Here you are. And eggs?|Yes, ten eggs, please.|Evet de, on yumurta iste.
How much cheese do you want?|Half a kilo, please.|Yarım kilo iste.
Do you want more?|No, that is enough.|Hayır de, bu kadar yeter de.
Can I have your phone number?|Yes, my number is 0770 900 123.|Numaranın 0770 900 123 olduğunu söyle.`,own:["Akşama misafirin var. Ne alacağını anlat, yaklaşık 30 saniye:",["Kaç kişi olduğu","Üç şey ve miktarları","Evde neyin yeterli olduğu","Neyin az olduğu"],["There are … people.","I need a kilo of …","I need some …","We have enough …","There isn't much …"],"There are five people for dinner. I need a kilo of chicken, two bottles of juice and some cheese. We have enough rice, but there isn't much bread. I also need ten eggs."]},
y:{title:"Alışveriş mesajı",scene:"Ev arkadaşın markette. Ona ne alacağını yaz.",order:["Hi Sam,","There are four people for lunch.","We need six eggs and a kilo of potatoes.","We have enough bread, but there isn't much milk.","Can you go to the shop?","Lucy"],task:"Şimdi kendi alışveriş mesajını yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Kaç kişi olduğunu yaz","En az üç şeyi miktarıyla iste","Neyin yeterli olduğunu yaz","Teşekkür et ya da bir soru sor"],starts:["Hi …,","There are … people.","We need a kilo of …","We also need some …","We have enough …","Can you …?"],must:[["\\b(kilos?|bottles?|box|boxes|pieces?|some|a lot of|half)\\b","Miktar yazdın"],["\\b(one|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d+)\\b","Sayı kullandın"]],sample:"Hi Sam,\n\nThere are five people for dinner tonight. We need a kilo of fish, ten tomatoes and two bottles of juice. We also need some butter. We have enough rice and potatoes. There isn't much bread.\n\nCan you go to the shop, please?\n\nDeniz"},
t:{scene:"Kasada ve mutfakta son sayım yapılıyor.",r:`We have two bottles of milk and twelve eggs.|Kaç yumurta var?|Twelve|Two;Ten
There isn't much sugar, but there is enough salt.|Az olan ne?|Sugar|Salt;Rice
Filip is four and Amy is ten.|Amy kaç yaşında?|Ten|Four;Twelve`,l:`f: A kilo of rice, please.|Ne kadar pirinç istiyor?|Bir kilo|Yarım kilo;İki kilo
m: How many chairs do we need? ~f: Three more, please.|Kaç sandalye daha lazım?|Üç|İki;On
f: This box is empty, but that box is heavy.|Boş olan hangisi?|Bu kutu|Şu kutu;Söylenmiyor`,y:`Kaç yumurta?|How many eggs?
Bir şişe su lütfen.|A bottle of water, please.
Çok ekmeğe ihtiyacımız var.|We need a lot of bread.`,s:`Telefon numarasını sor.|What is your phone number?
Bir kilo elma iste.|A kilo of apples, please.
Kaç yaşında olduğunu sor.|How old are you?`}});
