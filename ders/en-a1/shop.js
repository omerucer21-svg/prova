K({k:"shop",name:"Alışveriş ve para",story:"Mert ilk maaşını aldı. Annesine, babasına ve Luna'ya hediye alacak, sonra da Bursa'ya uçacak. Bu konuda fiyat sormayı, denemeyi ve ödemeyi öğreneceksin.",
can:["Mağaza ilanını ve fiyat bilgisini anlarsın.","Mağazada geçen konuşmayı ve fiyatları anlarsın.","Fiyat sorar, bir şeyi dener ve ödersin.","Ne aldığını anlatan kısa bir mesaj yazarsın."],
w:`Para|Mert'in cebinde ilk maaşı var.
money|para|I don't have much money.|Çok param yok.
cash|nakit|Can I pay in cash?|Nakit ödeyebilir miyim?
card|kart|Do you take cards?|Kart geçiyor mu?
pound|sterlin|It is five pounds.|Beş sterlin.
euro|avro|I have ten euros.|On avrom var.
dollar|dolar|This is one dollar.|Bu bir dolar.
pay|ödemek|I'd like to pay, please.|Ödemek istiyorum lütfen.
price|fiyat|What is the price?|Fiyatı ne?
cost|tutmak, mal olmak|It costs twenty pounds.|Yirmi sterlin tutuyor.
how much|ne kadar|How much is this bag?|Bu çanta ne kadar?

Mağazada|Kapıda büyük bir yazı: SALE!
shopping|alışveriş|I go shopping on Saturday.|Cumartesi alışverişe giderim.
buy|satın almak|I want to buy a hat.|Bir şapka almak istiyorum.
sell|satmak|They sell shoes here.|Burada ayakkabı satıyorlar.
customer|müşteri|The customer is always right.|Müşteri her zaman haklıdır.
sale|indirim|There is a sale today.|Bugün indirim var.
cheap|ucuz|This shirt is cheap.|Bu gömlek ucuz.
expensive|pahalı|That coat is expensive.|Şu palto pahalı.
free|ücretsiz, boş|The bag is free.|Poşet ücretsiz.
open|açık|The shop is open on Sunday.|Dükkân pazar günü açık.
closed|kapalı|The bank is closed.|Banka kapalı.

Denemek ve değiştirmek|Mert bir ceket beğeniyor ama beden küçük.
want|istemek|I want the blue one.|Mavi olanı istiyorum.
need|ihtiyacı olmak|I need a new jacket.|Yeni bir cekete ihtiyacım var.
try on|denemek (giysi)|Can I try on this jacket?|Bu ceketi deneyebilir miyim?
change|değiştirmek, para üstü|I'd like to change this shirt.|Bu gömleği değiştirmek istiyorum.
receipt|fiş|Do you have the receipt?|Fişiniz var mı?
get|almak, edinmek|Where can I get a map?|Nereden harita alabilirim?
wrong|yanlış|This is the wrong size.|Bu yanlış beden.
wash|yıkamak|Wash it in cold water.|Soğuk suda yıka.
hello|merhaba|Hello! Can I help you?|Merhaba! Yardım edebilir miyim?
yes|evet|Yes, please.|Evet lütfen.
no|hayır|No, thank you.|Hayır, teşekkürler.`,
g:{title:"this / that / these / those ve How much",scene:"Mert vitrine bakıyor: bu mu, şu mu?",rules:[
{h:"Bu, şu, bunlar, şunlar",p:"Yakındaki tek şey this, uzaktaki that. Birden çoksa yakındakiler these, uzaktakiler those. These ve those ile are kullanılır.",t:[["this hat","these hats","bu, bunlar"],["that hat","those hats","şu, şunlar"]],ex:[["These shoes are nice.","Bu ayakkabılar hoş."],["That jacket is expensive.","Şu ceket pahalı."]],
gaps:[["I like ___ shirt here.","this",["these","those"],"Buradaki bu gömleği beğendim.","Tek ve yakın: this."],["___ shoes are cheap.","These",["This","That"],"Bu ayakkabılar ucuz.","Birden çok: these."],["Can I see ___ bag over there?","that",["these","this"],"Oradaki şu çantayı görebilir miyim?","Tek ve uzak: that."],["Those socks ___ red.","are",["is","am"],"Şu çoraplar kırmızı.","Those ile are."]]},
{h:"Ne kadar: How much is, How much are",p:"Fiyatı tek şey için How much is…?, birden çok şey için How much are…? ile sorarsın. Cevap: It is ten pounds. They are ten pounds.",t:[["How much is this?","It is five pounds.","Bu ne kadar?"],["How much are these?","They are five pounds.","Bunlar ne kadar?"]],ex:[["How much is the dress?","Elbise ne kadar?"],["How much are those boots?","Şu botlar ne kadar?"]],
gaps:[["How much ___ this hat?","is",["are","does"],"Bu şapka ne kadar?","Tek şapka: is."],["How much ___ these jeans?","are",["is","do"],"Bu kot ne kadar?","Jeans çoğuldur: are."],["How ___ is it?","much",["many","old"],"Ne kadar?","Fiyat için how much."],["They ___ twelve pounds.","are",["is","has"],"On iki sterlin.","They ile are."],["I'd like to ___ on this coat.","try",["tries","trying"],"Bu paltoyu denemek istiyorum.","Giysi denemek: try on."]]}]},
c:{title:"Bu ne kadar?",scene:"Mert satıcıya soracağı cümleleri hazırlıyor.",b:`How much is this jacket?|Bu ceket ne kadar?
These shoes are very expensive.|Bu ayakkabılar çok pahalı.
Can I try on this dress?|Bu elbiseyi deneyebilir miyim?
I'd like to pay by card.|Kartla ödemek istiyorum.
The shop is closed today.|Dükkân bugün kapalı.
I need a big size.|Büyük bedene ihtiyacım var.`,y:`Bunlar ne kadar?|How much are these?|Birden çok: are these
Çok pahalı.|It is very expensive.;It's too expensive.;That is very expensive.|pahalı = expensive
Kartla ödeyebilir miyim?|Can I pay by card?;Can I pay with a card?;Can I pay with card?|Can I pay…?
Yeni bir çanta almak istiyorum.|I want to buy a new bag.;I'd like to buy a new bag.|want to buy`},
r:{title:"Büyük indirim",scene:"Mert mağazanın mesajını okuyor.",intro:"Fiyatlara ve günlere dikkat et.",gloss:"big sale=büyük indirim;this week=bu hafta;before / now=önce / şimdi;for children=çocuklar için;from … to=…den …ye",text:["Big sale at City Shop!","Our sale starts on Thursday. All coats and jackets are cheap this week. The blue jacket was 80 pounds. Now it is only 40 pounds!","We also have beautiful things for children. Small hats are five pounds, and yellow boots are twelve pounds.","The shop is open from nine to seven. On Sunday we are open from ten to four. We are closed on Monday.","You can pay by card or in cash. Is the size wrong? Don't worry! You can change it, but you need the receipt."],qs:`İndirim ne zaman başlıyor?|On Thursday|On Sunday;On Monday|Our sale starts on Thursday.
Mavi ceket şimdi ne kadar?|40 pounds|80 pounds;12 pounds|Now it is only 40 pounds!
Çocuk şapkası ne kadar?|Five pounds|Twelve pounds;Ten pounds|Small hats are five pounds
Mağaza hangi gün kapalı?|On Monday|On Sunday;On Thursday|We are closed on Monday.
Değiştirmek için ne gerekiyor?|The receipt|A card;Cash|You can change it, but you need the receipt.`},
l:{title:"Luna'ya hediye",scene:"Mert mağazada, elinde minik sarı botlar var.",lines:`Woman f2: Hello! Can I help you?|Merhaba! Yardım edebilir miyim?
Mert m: Yes, please. How much are these yellow boots?|Evet lütfen. Bu sarı botlar ne kadar?
Woman f2: They are twelve pounds. What size do you need?|On iki sterlin. Kaç beden lazım?
Mert m: They are for a baby. She is one.|Bir bebek için. Bir yaşında.
Woman f2: Then you need this pair. It is very small.|O zaman bu çift lazım. Çok küçük.
Mert m: Beautiful! And how much is that blue jacket?|Çok güzel! Peki şu mavi ceket ne kadar?
Woman f2: It is forty pounds today. Would you like to try it on?|Bugün kırk sterlin. Denemek ister misiniz?
Mert m: Yes, please. It is for my father, but we are the same size.|Evet lütfen. Babam için ama bedenimiz aynı.
Woman f2: It looks good! Cash or card?|Güzel duruyor! Nakit mi, kart mı?
Mert m: Cash, please. This is my first money from my job!|Nakit lütfen. Bu, işimden kazandığım ilk para!`,qs:`Sarı botlar ne kadar?|Twelve pounds|Forty pounds;Five pounds|2
Botlar kimin için?|A baby|His father;His mother|3
Mavi ceket kimin için?|His father|Luna;Mert|7
Ceket ne kadar?|Forty pounds|Twelve pounds;Eighty pounds|6
Mert nasıl ödüyor?|In cash|By card;He doesn't pay.|9`},
s:{title:"Mağazada sen",scene:"Kendine bir ceket bakıyorsun.",rep:`How much is this?|Bu ne kadar?
Can I try it on?|Deneyebilir miyim?
It is very expensive.|Çok pahalı.
I'd like the blue one.|Mavi olanı istiyorum.
Can I pay by card?|Kartla ödeyebilir miyim?`,me:"Müşteri",other:"Satıcı",role:`Hello! Can I help you?|How much is this jacket?|Bu ceketin ne kadar olduğunu sor.
It is forty pounds.|Can I try it on?|Deneyip deneyemeyeceğini sor.
Yes, of course. Is it OK?|No, it is very small.|Hayır de, çok küçük olduğunu söyle.
Here is a big one.|Great! I want this one.|Harika de, bunu istediğini söyle.
Cash or card?|Can I pay by card?|Kartla ödeyip ödeyemeyeceğini sor.`,own:["Son alışverişini ya da almak istediğin bir şeyi anlat. Yaklaşık 40 saniye:",["Nereye gittiğin","Ne aldığın","Ne kadar tuttuğu","Nasıl bulduğun"],["I went to …","I wanted a …","It was … pounds.","It was cheap / expensive.","I like it because …"],"On Saturday I went shopping with my sister. I wanted a new coat. The first coat was very expensive. Then I saw a black one in the sale. It was cheap and warm. I like it because it is light. My sister wanted boots."]},
y:{title:"Ne aldın?",scene:"Mert soruyor: “Hafta sonu alışverişte ne aldın?”",order:["Hi Lucy,","I went shopping today with my first money.","These yellow boots are for Luna.","The blue jacket is for my father. It was only 40 pounds!","Do you like them?","Mert"],task:"Şimdi kendi alışverişini anlat. En az 5 cümle, 35 kelime civarı.",points:["Selam ver","Nereye gittiğini yaz","Ne aldığını ve kimin için olduğunu yaz","Fiyatını yaz","Bir soru sor"],starts:["Hi Mert,","On Saturday I went to …","I wanted a …","It was … pounds.","It is for my …","Do you …?"],must:[["\\b(pounds?|euros?|dollars?|lira|cheap|expensive|money)\\b","Fiyattan söz ettin"],["\\b(went|was|were|wanted|saw|had)\\b","Geçmişi anlattın"]],sample:"Hi Mert,\n\nOn Saturday I went shopping in the city centre. There was a big sale. I wanted a green dress, but it was very expensive. Then I saw a nice bag. It was only twenty pounds. It is for my mother. She loves it!\n\nWhat do you need for your trip?\n\nDeniz"},
t:{scene:"Kasa sırası uzun, herkes bir şey soruyor.",r:`This hat is five pounds, but that hat is twenty pounds.|Ucuz olan hangisi?|This hat|That hat;The bag
The shop is closed today. It is open tomorrow.|Dükkân ne zaman açık?|Tomorrow|Today;Never
The jacket is the wrong size. Tom has the receipt.|Sorun ne?|The wrong size|The wrong colour;The price`,l:`f: How much are these shoes? ~m: They are fifty pounds.|Ayakkabılar ne kadar?|Elli sterlin|Beş sterlin;Yüz sterlin
f: Can I try on this dress?|Kadın ne istiyor?|Elbiseyi denemek|Elbiseyi değiştirmek;Fişi almak
m: I don't have cash. Can I pay by card?|Adam nasıl ödemek istiyor?|Kartla|Nakit;Ödemek istemiyor`,y:`Bu çanta ne kadar?|How much is this bag?
Dükkân kapalı.|The shop is closed.
Yeni bir paltoya ihtiyacım var.|I need a new coat.`,s:`Fiyatını sor.|How much is this?
Denemek istediğini söyle.|Can I try it on?
Kartla ödemek iste.|Can I pay by card?`}});
