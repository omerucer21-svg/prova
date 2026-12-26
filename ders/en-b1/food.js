K({k:"food",name:"Yemek ve beslenme",story:"Limanda beş masalı bir lokanta kapanmak üzere. Defne bir akşam mutfakta çalışıyor ve hikâyesini yazıyor. Yemeklerin nasıl yapıldığını ve bir yeri eleştirmeyi öğreneceksin.",
can:["Lokanta eleştirisini ve üretim yazısını anlarsın.","Mutfaktaki hızlı konuşmayı anlarsın.","Bir yemeğin nasıl yapıldığını anlatırsın.","Lokanta eleştirisi yazarsın."],
w:`Malzemeler|Şef Marta listeyi yüksek sesle okuyor.
ingredient|malzeme|We only use fresh ingredients.|Sadece taze malzeme kullanırız.
raw|çiğ|Don't eat raw chicken.|Çiğ tavuk yeme.
frozen|dondurulmuş|The fish is fresh, not frozen.|Balık taze, dondurulmuş değil.
organic|organik|Organic food is more expensive.|Organik gıda daha pahalı.
dairy|süt ürünleri|She doesn't eat dairy.|Süt ürünü yemiyor.
protein|protein|Beans are full of protein.|Fasulye protein doludur.
seafood|deniz ürünleri|The seafood here is excellent.|Buradaki deniz ürünleri çok iyi.
cereal|tahıl gevreği|I have cereal for breakfast.|Kahvaltıda tahıl gevreği yerim.
nuts|kuruyemiş|Does this contain nuts?|Bunda kuruyemiş var mı?
contain|içermek|This sauce contains milk.|Bu sos süt içeriyor.
include|dahil etmek|The price includes a drink.|Fiyata bir içecek dahil.

Mutfakta|Akşam yedi, yirmi sipariş, bir ocak bozuk.
peel|soymak|Peel the potatoes first.|Önce patatesleri soy.
chop|doğramak|Chop the onions, please.|Soğanları doğra lütfen.
stir|karıştırmak|Stir the soup slowly.|Çorbayı yavaşça karıştır.
roast|fırınlamak|Roast the vegetables for an hour.|Sebzeleri bir saat fırınla.
grill|ızgara yapmak|He is grilling the fish.|Balığı ızgara yapıyor.
serve|servis etmek|It is served with rice.|Pilavla servis edilir.
simple|basit|It is a simple dish.|Basit bir yemek.
extra|fazladan|Can I have extra bread?|Fazladan ekmek alabilir miyim?
run out of|bitirmek, kalmamak|We have run out of lemons.|Limonumuz kalmadı.
such as|gibi|Use herbs such as mint.|Nane gibi otlar kullan.

Lokantada|Duvarda eski liman fotoğrafları, masalar birbirinden farklı.
reserve|yer ayırtmak|I'd like to reserve a table.|Masa ayırtmak istiyorum.
starter|başlangıç (yemek)|We shared two starters.|İki başlangıç paylaştık.
main course|ana yemek|The main course was perfect.|Ana yemek kusursuzdu.
portion|porsiyon|The portions are huge.|Porsiyonlar kocaman.
appetite|iştah|I have lost my appetite.|İştahım kaçtı.
main|ana, başlıca|Fish is the main ingredient.|Ana malzeme balık.
various|çeşitli|There are various salads.|Çeşitli salatalar var.
as well as|yanı sıra|They sell bread as well as cakes.|Pastaların yanı sıra ekmek satıyorlar.
according to|göre|According to Marta, soup needs time.|Marta'ya göre çorba zaman ister.

Tat ve sağlık|Bir müşteri soruyor: “Bunda ne var?”
flavour|tat, aroma|I love the smoky flavour.|Tütsülü tadına bayılıyorum.
tasty|lezzetli|The beans were really tasty.|Fasulye gerçekten lezzetliydi.
bitter|acı (kahve gibi)|This coffee is bitter.|Bu kahve acı.
sour|ekşi|Lemons are sour.|Limon ekşidir.
homemade|ev yapımı|Everything here is homemade.|Buradaki her şey ev yapımı.
fast food|hazır yemek|He lives on fast food.|Hazır yemekle yaşıyor.
junk food|abur cubur|Junk food makes me feel ill.|Abur cubur beni hasta ediyor.
vegan|vegan|Do you have a vegan dish?|Vegan yemeğiniz var mı?
nutrition|beslenme|Children learn about nutrition.|Çocuklar beslenmeyi öğreniyor.`,
g:{title:"It is made with… ve so / such … that",scene:"Defne tarifi soruyor. Marta kimin yaptığını değil, nasıl yapıldığını anlatıyor.",rules:[
{h:"Kimin yaptığı önemli değilse: is made, was cooked",p:"İşi yapan bilinmiyor ya da önemsizse be + 3. hâl kullanılır: The bread is baked here. Geçmişte was / were: The café was opened in 1982. Yapan kişi söylenecekse by gelir: by her grandfather.",t:[["It is made with milk.","","Sütle yapılır."],["The fish are caught at night.","çoğul: are","Balıklar gece tutulur."],["It was built in 1890.","","1890'da yapıldı."],["It was designed by Marta.","","Marta tarafından tasarlandı."]],ex:[["All our bread is baked in this kitchen.","Bütün ekmeğimiz bu mutfakta pişirilir."],["The first menu was written by hand.","İlk menü elle yazılmış."]],
gaps:[["The soup is ___ with fresh tomatoes.","made",["make","making"],"Çorba taze domatesle yapılır.","is + 3. hâl: made."],["These beans ___ grown in Kent.","are",["is","have"],"Bu fasulyeler Kent'te yetiştirilir.","Çoğul: are grown."],["The restaurant ___ opened in 1982.","was",["is","has"],"Lokanta 1982'de açıldı.","Geçmiş: was opened."],["This dish was invented ___ my grandmother.","by",["from","with"],"Bu yemeği büyükannem icat etti.","Yapan kişi: by."],["The vegetables are ___ every morning.","delivered",["deliver","delivering"],"Sebzeler her sabah getirilir.","are + 3. hâl."]]},
{h:"O kadar … ki: so … that, such a … that",p:"So sıfat ya da zarfla, such ise isimle kullanılır: The soup was so hot that I couldn't eat it. It was such a hot day that we ate outside. Çoğul ve sayılmayan isimlerde a gelmez: such good food.",t:[["so tasty that …","so + sıfat","o kadar lezzetli ki"],["such a small place that …","such a + sıfat + isim","o kadar küçük bir yer ki"],["such good food that …","a yok","o kadar iyi yemek ki"]],ex:[["The place is so small that you hear every word.","Yer o kadar küçük ki her kelimeyi duyuyorsun."],["It was such a good meal that we went back the next day.","O kadar iyi bir yemekti ki ertesi gün yine gittik."]],
gaps:[["The coffee was ___ bitter that I left it.","so",["such","such a"],"Kahve o kadar acıydı ki bıraktım.","Sadece sıfat: so."],["It was ___ busy evening that nobody sat down.","such a",["so","such"],"O kadar yoğun bir akşamdı ki kimse oturmadı.","Tekil isim: such a."],["They serve ___ good bread that people take it home.","such",["so","such a"],"O kadar iyi ekmek veriyorlar ki insanlar eve götürüyor.","Bread sayılmaz: such."],["She cooks so well ___ everyone comes back.","that",["than","as"],"O kadar iyi pişiriyor ki herkes geri geliyor.","so … that."]]}]},
c:{title:"Tarif ve yorum",scene:"Marta anlatıyor, Defne yazmaya yetişemiyor.",b:`This cheese is made from sheep's milk.|Bu peynir koyun sütünden yapılır.
The restaurant was opened by two sisters.|Lokanta iki kız kardeş tarafından açıldı.
The portions were so big that we shared one.|Porsiyonlar o kadar büyüktü ki birini paylaştık.
Does this dish contain any nuts?|Bu yemekte kuruyemiş var mı?
We have run out of fresh fish.|Taze balığımız kalmadı.
It is served with roast vegetables.|Fırınlanmış sebzeyle servis edilir.`,y:`Bu yemek nasıl yapılır?|How is this dish made?|is … made
Bir masa ayırtmak istiyorum.|I would like to reserve a table.;I'd like to reserve a table.;I want to reserve a table.|reserve
Çorba o kadar sıcaktı ki bekledim.|The soup was so hot that I waited.|so + sıfat + that
Ekmek burada pişirilir.|The bread is baked here.;Bread is baked here.|is + 3. hâl`},
r:{title:"Marta'nın beş masası",scene:"Defne'nin yazısı cumartesi ekinde.",intro:"Lokanta neden zor durumda, insanlar neden yine de geliyor? Buna dikkat ederek oku.",gloss:"rent=kira;stove=ocak;stew=güveç;to survive=ayakta kalmak",text:["Marta's has five tables, one stove and no website. It was opened in 1982 by Marta's father, a fisherman who was tired of the sea. Today it is surrounded by glass buildings, and the rent has been doubled. According to Marta, the restaurant can survive until Christmas. After that, she doesn't know.","I asked if I could work in the kitchen for one evening, so that I could write about it. “Can you peel potatoes?” she said. I could. I peeled eleven kilos.","Nothing here is frozen. The fish is bought at five in the morning, straight from the boat. The bread is baked before lunch, and the famous fish stew is cooked for four hours with tomatoes, beans and various herbs. When a customer asked for the recipe, Marta laughed. “Time,” she said. “That is the recipe.”","By eight o'clock it was so hot that the windows were wet. A vegan couple wanted a main course without dairy or fish, and Marta invented one in six minutes. At nine we ran out of bread. Nobody complained.","I talked to a man who has eaten here every Thursday for thirty years. “My wife and I had our first dinner at that table,” he told me. “She died in March. I still reserve it for two.”","I am not a food critic, so I won't give any stars. I will only say this: go before Christmas, and go hungry."],qs:`Lokantanın temel sorunu ne?|The rent|The food;The staff|the rent has been doubled
Marta tarif sorulunca ne demek istiyor?|Good food takes time.|She has no time.;The recipe is a family secret.|Time,” she said. “That is the recipe.
Vegan çift geldiğinde ne oldu?|Marta created a new dish.|They had to leave.;They ate the fish stew.|Marta invented one in six minutes
Perşembe müşterisi neden iki kişilik yer ayırtıyor?|To remember his wife|To meet a friend;To have more space|She died in March. I still reserve it for two.
Defne okurlardan ne istiyor?|To visit soon|To give stars;To send recipes|go before Christmas, and go hungry`},
l:{title:"Mutfakta kriz",scene:"Aynı akşam, saat sekize on var.",lines:`Marta f2: Defne, how are the potatoes?|Defne, patatesler nasıl?
Defne f: Peeled. Chopped. What's next?|Soyuldu. Doğrandı. Sırada ne var?
Marta f2: Table four has a problem. The boy is allergic to nuts.|Dört numaralı masada bir sorun var. Çocuğun kuruyemişe alerjisi var.
Defne f: Is there anything in the stew?|Güveçte var mı?
Marta f2: No, but the sauce for the fish contains walnuts. Tell them to choose the stew.|Yok ama balığın sosunda ceviz var. Güveci seçmelerini söyle.
Luis m: Marta! The big oven has stopped again!|Marta! Büyük fırın yine durdu!
Marta f2: With eight portions inside?|İçinde sekiz porsiyonla mı?
Luis m: Yes. They're still raw in the middle.|Evet. Ortaları hâlâ çiğ.
Marta f2: Then cut them into small pieces and grill them. It's quicker.|O zaman küçük parçalara böl, ızgara yap. Daha hızlı olur.
Luis m: But it says “roast” on the menu.|Ama menüde “fırında” yazıyor.
Marta f2: Tonight it says “surprise”. Defne, go and tell them it comes with a free dessert.|Bu gece “sürpriz” yazıyor. Defne, git ve yanında ücretsiz tatlı geldiğini söyle.
Defne f: Which dessert?|Hangi tatlı?
Marta f2: I'll decide in five minutes!|Beş dakikada karar veririm!`,qs:`Defne'nin işi neydi?|Preparing potatoes|Making sauce;Serving tables|1
Dört numaralı masadaki çocuk ne yemeli?|The stew|The fish;The walnuts|4
Fırındaki yemeğin sorunu ne?|It isn't cooked.|It is burnt.;It is too small.|7
Marta'nın çözümü ne?|To grill it|To throw it away;To wait|8
Müşterilere ne verilecek?|A free dessert|A discount;A new menu|10`},
s:{title:"Sevdiğin yemek",scene:"Bir yemek programına konuksun.",rep:`It is made with rice and vegetables.|Pirinç ve sebzeyle yapılır.
First, the onions are chopped and fried.|Önce soğanlar doğranır ve kızartılır.
It is served hot, with yoghurt.|Sıcak, yoğurtla servis edilir.
The food was so good that I went back twice.|Yemek o kadar iyiydi ki iki kez daha gittim.
Does it contain any dairy?|İçinde süt ürünü var mı?`,me:"Sen",other:"Sunucu",role:`What dish are you going to tell us about?|It is called menemen, and it is a typical Turkish breakfast.|Menemen olduğunu ve tipik bir Türk kahvaltısı olduğunu söyle.
Lovely! What is it made with?|It is made with eggs, tomatoes and peppers.|Yumurta, domates ve biberle yapıldığını söyle.
Is it difficult?|No, it is so simple that children can make it.|O kadar basit ki çocukların yapabileceğini söyle.
How is it served?|It is served in the pan, with fresh bread.|Tavada, taze ekmekle servis edildiğini söyle.
Is there a version for vegans?|Yes, you can use beans instead of eggs.|Evet de, yumurta yerine fasulye kullanılabileceğini söyle.`,own:["Bir yöresel yemeği ve onunla ilgili bir anını anlat. Yaklaşık 1 dakika:",["Yemeğin adı ve nereye ait olduğu","Neyle ve nasıl yapıldığı","Ne zaman yendiği","Bir anı","Kime önereceğin"],["It comes from …","It is made with …","First, the … are …, then …","It is usually eaten …","I remember …","It was so … that …"],"The dish I want to talk about is keşkek. It comes from Anatolia, and it is made with wheat and meat. The two are cooked together for hours and then stirred with a big wooden spoon. It is usually served at weddings. I remember my cousin's wedding in the village. The pot was so big that four men had to stir it! I would recommend it to anyone with a good appetite, but not to vegans."]},
y:{min_w:90,title:"Lokanta eleştirisi",scene:"Defne'nin gazetesi okur yorumları yayınlıyor.",task:"Gittiğin bir yer hakkında eleştiri yaz. En az 7 cümle, 90 kelime civarı.",points:["Nerede ve nasıl bir yer","Ne yediğin, yemeğin nasıl olduğu","Hizmet ve fiyat","Hoşuna gitmeyen bir şey","Kime önereceğin"],starts:["Last week I went to …","The restaurant was opened …","For the main course, I had …","It was so … that …","The only problem was …","I would recommend it to …"],must:[["\\b(is|are|was|were) (made|served|cooked|baked|opened|grilled|roasted|prepared|brought|cut|filled|run|located|decorated)\\b","Edilgen bir cümle kurdun"],["\\b(so|such)\\b.+\\bthat\\b","So / such … that kullandın"],["\\b(but|however|although|problem)\\b","Olumsuz bir yön yazdın"]],sample:"Last Saturday I went to a small fish restaurant near the harbour in Çeşme. It was opened by a young couple two years ago, and it has only eight tables.\n\nFor the starter we shared various salads, which were fresh and tasty. My main course was sea bass. It was grilled perfectly and served with lemon and green salad. The portions were so big that I couldn't finish mine. The staff were friendly as well as quick, and the prices were fair.\n\nThe only problem was the noise, because the kitchen is open. Would I go again? Definitely. I would recommend it to people who love simple food, but reserve a table first!"},
t:{scene:"Gazetenin yemek sayfasından kısa notlar.",r:`Our bread is baked twice a day. If you come after five, it is sold at half price.|Beşten sonra ne olur?|The bread is cheaper.|The bread is fresher.;The shop is closed.
It was such a popular place that we waited for an hour, although we had reserved a table.|Yazan kişinin şikâyeti ne?|A long wait|High prices;Cold food
The new menu includes six vegan dishes, but the famous cheese pie has been taken off.|Menüde artık ne yok?|The cheese pie|The vegan dishes;The desserts`,l:`f: Is the soup homemade? ~m: Everything is, except the ice cream.|Ne ev yapımı değil?|Dondurma|Çorba;Ekmek
m: What happened to your cake? ~f: I used salt instead of sugar. Even the dog didn't eat it!|Kekin sorunu ne?|Tuz konmuş|Yanmış;Köpek yemiş
f: Could I have the fish without the sauce? ~m2: Of course. It is served separately anyway.|Sos nasıl geliyor?|Ayrı|Balığın üstünde;Hiç gelmiyor`,y:`Bu peynir burada yapılır.|This cheese is made here.
Hava o kadar sıcaktı ki dışarıda yedik.|It was so hot that we ate outside.;The weather was so hot that we ate outside.
Sütümüz kalmadı.|We have run out of milk.;We've run out of milk.;We ran out of milk.`,s:`İçinde kuruyemiş olup olmadığını sor.|Does it contain nuts?
Balığın limonla servis edildiğini söyle.|The fish is served with lemon.
Porsiyonların çok büyük olduğunu söyle.|The portions are very big.`}});
