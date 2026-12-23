K({k:"food",name:"Yemek ve mutfak",story:"Mert'in çalıştığı kafe bir Türk gecesi yapmak istiyor. Mert ve Daniel mutfağa giriyor. Tarif anlatmayı ve restoranda konuşmayı öğreneceksin.",
can:["Bir yemek tarifini ve restoran yorumunu anlarsın.","Mutfakta malzeme konuşmasını anlarsın.","Bir yemeği tarif eder, restoranda sipariş verirsin.","Bir restoran hakkında kısa yorum yazarsın."],
w:`Pişirmek|Daniel, Mert'e mutfak dilini öğretiyor.
recipe|tarif|This is my grandmother's recipe.|Bu, büyükannemin tarifi.
boil|kaynatmak, haşlamak|Boil the eggs for ten minutes.|Yumurtaları on dakika haşla.
fry|kızartmak|Fry the onions in butter.|Soğanları tereyağında kızart.
bake|fırında pişirmek|I bake bread on Sunday.|Pazar günü ekmek yaparım.
mix|karıştırmak|Mix the flour and the milk.|Un ile sütü karıştır.
cut|kesmek|Cut the lemon in half.|Limonu ikiye kes.
fill|doldurmak|Fill the peppers with rice.|Biberleri pirinçle doldur.
pan|tava|The pan is very hot.|Tava çok sıcak.
oven|fırın|It is in the oven.|Fırında.
bowl|kase|I need a big bowl.|Büyük bir kaseye ihtiyacım var.
prepare|hazırlamak|We are preparing dinner.|Akşam yemeğini hazırlıyoruz.

Malzemeler|Alışveriş listesi uzun.
carrot|havuç|Cut the carrots into small pieces.|Havuçları küçük parçalar hâlinde kes.
mushroom|mantar|I don't like mushrooms.|Mantar sevmem.
pepper|biber|Do we have any red peppers?|Hiç kırmızı biberimiz var mı?
lemon|limon|We need a lemon for the fish.|Balık için limona ihtiyacımız var.
grape|üzüm|These grapes are sweet.|Bu üzümler tatlı.
strawberry|çilek|I bought a kilo of strawberries.|Bir kilo çilek aldım.
beef|sığır eti|Is this beef or lamb?|Bu sığır mı kuzu mu?
lamb|kuzu eti|We cook lamb with vegetables.|Kuzuyu sebzeyle pişiririz.
yoghurt|yoğurt|Turkish people love yoghurt.|Türkler yoğurdu çok sever.
oil|sıvı yağ|Add a little oil.|Biraz yağ ekle.
flour|un|There isn't any flour.|Hiç un yok.

Tadı nasıl?|Bayan Brown ilk tabağı deniyor.
taste|tadı olmak|This soup tastes strange.|Bu çorbanın tadı garip.
delicious|lezzetli|The lamb is delicious!|Kuzu çok lezzetli!
sweet|tatlı|This tea is too sweet.|Bu çay fazla tatlı.
spicy|acı, baharatlı|I like spicy food.|Acı yemek severim.
fresh|taze|The bread is fresh.|Ekmek taze.
vegetarian|vejetaryen|Are you vegetarian?|Vejetaryen misin?
snack|atıştırmalık|I need a quick snack.|Hızlı bir atıştırmalığa ihtiyacım var.
sandwich|sandviç|I had a cheese sandwich for lunch.|Öğlen peynirli sandviç yedim.
biscuit|bisküvi|Have a biscuit with your tea.|Çayınla bisküvi al.
slice|dilim|Would you like a slice of cake?|Bir dilim kek ister misin?

Restoranda|Türk gecesi başladı, masalar dolu.
meal|öğün, yemek|It was a wonderful meal.|Harika bir yemekti.
dish|yemek (çeşit)|This is a traditional dish.|Bu geleneksel bir yemek.
dessert|tatlı|What is for dessert?|Tatlı olarak ne var?
order|sipariş vermek|Are you ready to order?|Sipariş vermeye hazır mısınız?
bill|hesap|Can we have the bill, please?|Hesabı alabilir miyiz lütfen?
tip|bahşiş|They left a big tip.|Büyük bir bahşiş bıraktılar.
takeaway|paket yemek|Let's get a takeaway tonight.|Bu akşam paket yemek alalım.
a few|birkaç|There are a few tables outside.|Dışarıda birkaç masa var.
another|bir … daha|Can I have another coffee?|Bir kahve daha alabilir miyim?`,
g:{title:"some, any, a few, a little ve the best",scene:"Mutfakta ne var, ne yok? Listeyi kontrol et.",rules:[
{h:"some, any, a few, a little",p:"Olumlu cümlede some, soru ve olumsuzda any: We have some eggs. We don't have any oil. Sayılanlarda a few (birkaç), sayılmayanlarda a little (biraz). Bir şey teklif ederken ya da isterken soruda da some gelir.",t:[["some eggs / some oil","","biraz, birkaç (olumlu)"],["any eggs / any oil","","hiç (soru, olumsuz)"],["a few eggs","","birkaç (sayılan)"],["a little oil","","biraz (sayılmayan)"]],ex:[["Is there any yoghurt?","Hiç yoğurt var mı?"],["Add a little salt.","Biraz tuz ekle."]],
gaps:[["We don't have ___ flour.","any",["some","a few"],"Hiç unumuz yok.","Olumsuz cümle: any."],["I bought ___ mushrooms.","some",["any","a little"],"Biraz mantar aldım.","Olumlu cümle: some."],["Add a ___ oil to the pan.","little",["few","any"],"Tavaya biraz yağ ekle.","Oil sayılmaz: a little."],["There are only a ___ strawberries.","few",["little","any"],"Sadece birkaç çilek var.","Çilek sayılır: a few."],["Would you like ___ tea?","some",["any","few"],"Biraz çay ister misin?","Teklif ederken some."]]},
{h:"En: the best, the most delicious",p:"En demek için kısa sıfata the … -est, uzun sıfata the most gelir: the biggest, the most expensive. Good → the best, bad → the worst.",t:[["cheap","the cheapest","en ucuz"],["spicy","the spiciest","en acı"],["delicious","the most delicious","en lezzetli"],["good / bad","the best / the worst","en iyi / en kötü"]],ex:[["It is the best restaurant in town.","Şehrin en iyi restoranı."],["This is the most popular dish.","Bu en sevilen yemek."]],
gaps:[["This is the ___ soup in London!","best",["better","goodest"],"Bu Londra'nın en iyi çorbası!","Good → the best."],["What is the ___ popular dish here?","most",["more","best"],"Burada en sevilen yemek ne?","Uzun sıfat: the most popular."],["It is the ___ café in the street.","cheapest",["cheaper","most cheap"],"Sokaktaki en ucuz kafe.","Kısa sıfat: -est."],["That was ___ worst meal of my life.","the",["a","most"],"Hayatımın en kötü yemeğiydi.","En = the + -est."]]}]},
c:{title:"Tarif ver, sipariş al",scene:"Mert hem mutfakta hem masalarda çalışıyor.",b:`Fry the onions in a little oil.|Soğanları biraz yağda kızart.
There isn't any yoghurt in the fridge.|Buzdolabında hiç yoğurt yok.
This is the most popular dish.|Bu en sevilen yemek.
Can we have the bill, please?|Hesabı alabilir miyiz lütfen?
Would you like another slice of cake?|Bir dilim daha kek ister misiniz?
The soup tastes delicious.|Çorbanın tadı çok güzel.`,y:`Hiç limon var mı?|Are there any lemons?;Do we have any lemons?;Is there any lemon?|soruda any
Bu şehrin en iyi kafesi.|This is the best café in the city.;This is the best cafe in the city.;It is the best café in the city.;This is the best café in town.;It's the best cafe in the city.|good → the best
Biraz tuz ekle.|Add a little salt.;Add some salt.|tuz sayılmaz
Ben vejetaryenim.|I am vegetarian.;I am a vegetarian.|I am…`},
r:{title:"Kafede bir Türk gecesi",scene:"Mahallenin internet sitesinde bir yorum çıktı.",intro:"Yorumu yazan kişi ne beğenmiş, ne beğenmemiş?",gloss:"last Saturday=geçen cumartesi;starter=başlangıç yemeği;stuffed peppers=biber dolması;the only problem=tek sorun;return=yeniden gelmek",text:["Last Saturday my wife and I had dinner at Green Park Café. It is usually a quiet place for a sandwich and a coffee, but that night it was a Turkish restaurant!","We started with a hot soup with a little lemon. Then I ordered lamb with yoghurt, and my wife, who is vegetarian, had peppers with rice. Both dishes were delicious, but the peppers were the best. For dessert there was a very sweet cake. I only ate one slice, but my wife asked for another!","The young waiter, Mert, told us about every dish. It was his grandmother's recipe, he said.","The only problem was the time. There were only a few free tables and we waited forty minutes for our food. But the meal was fresh and it wasn't expensive: forty pounds for two people. We left a good tip, and we are going to return next month!"],qs:`Kafe normalde nasıl bir yer?|A quiet place for sandwiches|A Turkish restaurant;A busy bar|It is usually a quiet place for a sandwich and a coffee
Kadın neden kuzu yemedi?|She is vegetarian.|It was too expensive.;She doesn't like yoghurt.|my wife, who is vegetarian, had peppers with rice
En iyi yemek hangisiydi?|The peppers|The lamb;The soup|the peppers were the best
Tarif kimindi?|Mert's grandmother's|Daniel's;Mrs Brown's|It was his grandmother's recipe, he said.
Tek sorun neydi?|They waited a long time.|The food was cold.;It was expensive.|we waited forty minutes for our food`},
l:{title:"Mutfakta telaş",scene:"Türk gecesine iki saat var. Daniel buzdolabına bakıyor.",lines:`Daniel m2: Mert, do we have any tomatoes?|Mert, hiç domatesimiz var mı?
Mert m: Yes, there are some in the box. How many do you need?|Evet, kutuda var. Kaç tane lazım?
Daniel m2: About twenty. And is there any flour?|Yirmi kadar. Un var mı?
Mert m: Only a little. We need more for the bread.|Çok az. Ekmek için daha lazım.
Daniel m2: OK, I can go to the shop. What are you doing now?|Tamam, markete ben giderim. Sen ne yapıyorsun?
Mert m: I am filling the peppers. First I fried the onions, then I mixed them with the rice.|Biberleri dolduruyorum. Önce soğanı kızarttım, sonra pirinçle karıştırdım.
Daniel m2: It smells fantastic. Is it spicy?|Harika kokuyor. Acı mı?
Mert m: No, my grandmother never makes it spicy.|Hayır, büyükannem hiç acı yapmaz.
Daniel m2: And how long do they cook?|Ne kadar pişiyorlar?
Mert m: Forty minutes in the oven. This is the most important part: don't open the door!|Fırında kırk dakika. En önemli kısmı bu: kapağı açma!`,qs:`Kaç domates lazım?|About twenty|About forty;Two|2
Neyden çok az var?|Flour|Onions;Rice|3
Mert ne yapıyor?|He is filling the peppers.|He is baking bread.;He is cutting tomatoes.|5
Yemek nasıl?|Not spicy|Very spicy;Sweet|7
Fırında ne kadar kalıyor?|Forty minutes|Twenty minutes;Two hours|9`},
s:{title:"Restoranda",scene:"Bir restorandasın, garson masana geliyor.",rep:`Are you ready to order?|Sipariş vermeye hazır mısınız?
Is there any meat in this dish?|Bu yemekte hiç et var mı?
What is the best dish here?|Buradaki en iyi yemek ne?
It is delicious.|Çok lezzetli.
Can we have the bill, please?|Hesabı alabilir miyiz lütfen?`,me:"Müşteri",other:"Garson",g:"m2",role:`Good evening. Are you ready to order?|What is the most popular dish?|En sevilen yemeğin ne olduğunu sor.
The lamb with vegetables.|Is it very spicy?|Çok acı olup olmadığını sor.
No, it is only a little spicy.|I'd like the lamb, please.|Kuzu istediğini söyle.
Would you like any dessert?|Yes, a slice of chocolate cake, please.|Evet de, bir dilim çikolatalı kek iste.
Is everything OK?|It was delicious. Can I have the bill, please?|Çok lezzetli olduğunu söyle ve hesabı iste.`,own:["Sevdiğin bir yemeğin tarifini anlat. Yaklaşık 45 saniye:",["Yemeğin adı","Malzemeler ve miktar","Sırayla ne yapıldığı","Tadının nasıl olduğu"],["My favourite dish is …","You need some … and a few …","First, cut …","Then fry … in a little oil.","It tastes …"],"My favourite dish is menemen. You need three eggs, two tomatoes and a few green peppers. First, cut the vegetables. Then fry the peppers in a little oil and add the tomatoes. After five minutes mix the eggs in. Add some salt. Eat it with fresh bread. It is the best breakfast in the world!"]},
y:{title:"Restoran yorumu yaz",scene:"Geçen hafta bir restorana gittin. İnternete yorum yazıyorsun.",task:"Bir restoran yorumu yaz. En az 5 cümle, 45 kelime civarı.",points:["Nereye ve ne zaman gittiğin","Ne yediğin","En iyi ya da en kötü şey","Fiyat ve servis","Yeniden gidip gitmeyeceğin"],starts:["Last … I went to …","I ordered …","The best dish was …","The waiter was …","It wasn't expensive.","I am going to …"],must:[["\\bthe (best|worst|most \\w+|\\w+est)\\b","En iyi ya da en kötü şeyi yazdın"],["\\b(ordered|had|ate|went|was|were|tasted|paid)\\b","Geçmişi anlattın"]],sample:"Last Friday I went to a small fish restaurant near the sea with my family. I ordered a soup and some fresh fish with lemon. The fish was the most delicious dish. My brother had a dessert, but it was too sweet. The waiter was friendly and it wasn't expensive. I am going to go there again next month."},
t:{scene:"Kafede kapanışa yakın son müşteriler.",r:`There are a few biscuits, but there isn't any cake.|Ne kaldı?|Some biscuits|Some cake;Nothing
Mix the yoghurt with a little lemon, but don't boil it.|Yoğurtla ne yapılmaz?|Boil it|Mix it;Add lemon
The chicken was good, the soup was better, but the lamb was the best.|En iyi yemek hangisiydi?|The lamb|The soup;The chicken`,l:`m: Is there any meat in it? ~f: No, it is a vegetarian dish.|Yemekte et var mı?|Hayır|Evet;Söylenmiyor
f: Can I have another slice, please? It is delicious!|Kadın ne istiyor?|Bir dilim daha|Hesabı;Başka bir yemek
m2: Boil the rice for fifteen minutes, then put it in the oven.|Pirinç ne kadar kaynıyor?|15 dakika|50 dakika;5 dakika`,y:`Hesap lütfen.|The bill, please.;Can I have the bill, please?;Can we have the bill, please?
Hiç un yok.|There isn't any flour.;We don't have any flour.;There is no flour.
En sevilen yemek bu.|This is the most popular dish.;This is the most popular food.`,s:`Hesabı iste.|Can we have the bill, please?
Yemekte et olup olmadığını sor.|Is there any meat in it?
Çok lezzetli olduğunu söyle.|It is delicious.`}});
