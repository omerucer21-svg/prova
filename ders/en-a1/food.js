K({k:"food",name:"Yiyecek ve içecek",story:"Mert iyileşti. Bugün Elif ve Tom'la kahvaltı yapıyor, öğlen de Anna'yla kafeye gidiyor. Ne sevdiğini söylemeyi ve sipariş vermeyi öğreneceksin.",
can:["Birinin ne yiyip içtiğini anlatan metni ve basit menüyü anlarsın.","Kafede sipariş konuşmasını anlarsın.","Yemek siparişi verir, sevdiğini ve sevmediğini söylersin.","Ne yediğini anlatan kısa bir mesaj yazarsın."],
w:`Kahvaltı|Pazar sabahı. Tom masayı hazırlıyor.
bread|ekmek|We have fresh bread.|Taze ekmeğimiz var.
butter|tereyağı|I like bread and butter.|Tereyağlı ekmek severim.
cheese|peynir|Mert likes white cheese.|Mert beyaz peynir sever.
egg|yumurta|I want an egg, please.|Bir yumurta istiyorum lütfen.
milk|süt|The baby drinks milk.|Bebek süt içiyor.
tea|çay|I drink tea in the morning.|Sabahları çay içerim.
coffee|kahve|Tom drinks coffee.|Tom kahve içer.
juice|meyve suyu|Orange juice, please.|Portakal suyu lütfen.
sugar|şeker|No sugar in my tea, please.|Çayıma şeker olmasın lütfen.
water|su|A glass of water, please.|Bir bardak su lütfen.
breakfast|kahvaltı|Breakfast is ready.|Kahvaltı hazır.

Öğle ve akşam|Elif akşama ne pişireceğini düşünüyor.
rice|pirinç, pilav|I like rice with chicken.|Tavuklu pilav severim.
pasta|makarna|Tom likes pasta.|Tom makarna sever.
soup|çorba|The soup is hot.|Çorba sıcak.
meat|et|I don't eat meat.|Et yemem.
chicken|tavuk|We have chicken for dinner.|Akşam yemeğinde tavuk var.
fish|balık|Do you like fish?|Balık sever misin?
salt|tuz|The soup needs salt.|Çorbaya tuz lazım.
lunch|öğle yemeği|Lunch is at one.|Öğle yemeği birde.
dinner|akşam yemeği|What is for dinner?|Akşam yemeğinde ne var?
cook|yemek pişirmek|I cook every day.|Her gün yemek yaparım.
eat|yemek|We eat at home.|Evde yeriz.
drink|içmek|I drink water.|Su içerim.

Meyve ve sebze|Elif ve Mert pazarda alışveriş yapıyor.
vegetable|sebze|I eat vegetables every day.|Her gün sebze yerim.
potato|patates|One potato, please.|Bir patates lütfen.
tomato|domates|This tomato is red.|Bu domates kırmızı.
onion|soğan|I don't like onion soup.|Soğan çorbası sevmem.
salad|salata|The salad is good.|Salata güzel.
fruit|meyve|Fruit is healthy.|Meyve sağlıklıdır.
apple|elma|I want a green apple.|Yeşil bir elma istiyorum.
banana|muz|Luna eats a banana.|Luna bir muz yiyor.
orange|portakal|This orange is sweet.|Bu portakal tatlı.
and|ve|Bread and cheese, please.|Ekmek ve peynir lütfen.
or|veya, ya da|Tea or coffee?|Çay mı kahve mi?

Kafede|Mert ile Anna kafede menüye bakıyor.
restaurant|restoran|This restaurant is good.|Bu restoran iyi.
menu|menü|The menu, please.|Menü lütfen.
hungry|aç|I am very hungry.|Çok açım.
thirsty|susamış|Are you thirsty?|Susadın mı?
cake|pasta, kek|I want some cake.|Biraz kek istiyorum.
chocolate|çikolata|Filip loves chocolate.|Filip çikolataya bayılır.
have|yemek, içmek; sahip olmak|Can I have a coffee?|Bir kahve alabilir miyim?
bring|getirmek|Can you bring the menu?|Menüyü getirir misiniz?
with|ile, -li|Tea with milk, please.|Sütlü çay lütfen.
without|-siz, olmadan|Coffee without sugar, please.|Şekersiz kahve lütfen.
but|ama|I like tea, but I don't like coffee.|Çay severim ama kahve sevmem.`,
g:{title:"like / don't like ve çoğul",scene:"Tom soruyor: “Kahvaltıda ne seversin?”",rules:[
{h:"Severim, sevmem: like, don't like",p:"I, you, we, they ile fiil yalın kalır. Olumsuzda don't gelir, soru Do ile başlar. He ve she ile likes, doesn't like, Does… like? denir.",t:[["I like tea.","","Çay severim."],["I don't like tea.","","Çay sevmem."],["Do you like tea?","","Çay sever misin?"],["He likes tea.","","O çay sever."]],ex:[["I like fish.","Balık severim."],["Do you like cheese?","Peynir sever misin?"]],
gaps:[["I ___ chocolate.","like",["likes","am like"],"Çikolata severim.","I ile yalın fiil: like."],["Tom ___ coffee.","likes",["like","is like"],"Tom kahve sever.","Tom = he, fiil -s alır."],["We ___ like onions.","don't",["doesn't","not"],"Biz soğan sevmeyiz.","We ile don't."],["___ you like fish?","Do",["Does","Are"],"Balık sever misin?","You ile soru Do ile başlar."],["Anna ___ like meat.","doesn't",["don't","isn't"],"Anna et sevmez.","Anna = she, doesn't."]]},
{h:"Birden çok: apples, eggs",p:"Çoğulda isme -s gelir. -o ile biten bazıları -es alır: tomatoes, potatoes. Water, milk, bread, rice sayılmaz, çoğul olmaz.",t:[["one egg","two eggs","iki yumurta"],["one tomato","two tomatoes","iki domates"],["bread, water, milk","","çoğul olmaz"]],ex:[["I want two apples.","İki elma istiyorum."],["We need some bread.","Biraz ekmeğe ihtiyacımız var."]],
gaps:[["I want two ___.","eggs",["egg","egges"],"İki yumurta istiyorum.","İki tane, o yüzden -s."],["Three ___, please.","tomatoes",["tomato","tomatos"],"Üç domates lütfen.","Tomato çoğulda -es alır."],["I drink a lot of ___.","water",["waters","wateres"],"Çok su içerim.","Water sayılmaz, -s almaz."],["One ___, please.","banana",["bananas","bananaes"],"Bir muz lütfen.","Bir tane, o yüzden -s yok."]]}]},
c:{title:"Severim, sevmem",scene:"Anna, Mert'e ne sevdiğini soruyor.",b:`I like chicken soup.|Tavuk çorbası severim.
I don't like onions.|Soğan sevmem.
Do you like fish?|Balık sever misin?
Can I have a coffee?|Bir kahve alabilir miyim?
Anna doesn't eat meat.|Anna et yemez.
I am hungry.|Açım.`,y:`Çay severim.|I like tea.|Fiil yalın: like
Kahve sever misin?|Do you like coffee?|Soru Do ile başlar
İki elma istiyorum.|I want two apples.|Çoğul: apples
Bir su alabilir miyim?|Can I have a water?;Can I have some water?;Can I have water?|Can I have…?`},
r:{title:"Mert'in kahvaltısı",scene:"Annesi Mert'e yazmış: “Londra'da ne yiyorsun?”",intro:"Mert annesine cevap veriyor. Önce baştan sona oku.",gloss:"every morning=her sabah;at home=evde;cooks=yemek yapar;for lunch=öğle yemeğinde;at the course=kursta",text:["Hello Mum,","I eat well here! Every morning I have bread, cheese and two eggs. I drink tea without sugar. Tom likes coffee, but I don't.","For lunch I eat a salad or soup at the course. The soup here is not very good!","In the evening Elif cooks. She cooks chicken and rice. It is my favourite dinner. Tom doesn't cook, but he makes a good chocolate cake.","What do you have for dinner today?","Mert"],qs:`Mert kahvaltıda ne içiyor?|Tea|Coffee;Milk|I drink tea without sugar.
Kahveyi kim seviyor?|Tom|Mert;Elif|Tom likes coffee, but I don't.
Mert kursta öğlen ne yiyor?|Salad or soup|Chicken and rice;Bread and cheese|For lunch I eat a salad or soup at the course.
Akşam yemeğini kim yapıyor?|Elif|Tom;Mert|In the evening Elif cooks.
Tom ne yapıyor?|A chocolate cake|Chicken and rice;Soup|he makes a good chocolate cake.`},
l:{title:"Kafede sipariş",scene:"Mert ve Anna dersten sonra bir kafede.",lines:`Waiter m2: Hello! Here is the menu.|Merhaba! İşte menü.
Anna f: Thank you. I am very hungry!|Teşekkürler. Çok açım!
Mert m: Do you like fish, Anna?|Balık sever misin Anna?
Anna f: No, I don't. I like chicken.|Hayır, sevmem. Tavuk severim.
Waiter m2: What would you like?|Ne istersiniz?
Anna f: Can I have the chicken salad, please?|Tavuklu salata alabilir miyim lütfen?
Mert m: And can I have the tomato soup with bread?|Ben de ekmekle domates çorbası alabilir miyim?
Waiter m2: Yes. And to drink?|Tabii. İçecek olarak?
Anna f: A water for me, please.|Bana bir su lütfen.
Mert m: And a tea without milk for me.|Bana da sütsüz bir çay.
Waiter m2: Thank you.|Teşekkürler.`,qs:`Anna ne sevmiyor?|Fish|Chicken;Soup|3
Anna ne yiyor?|Chicken salad|Tomato soup;Fish|5
Mert ne yiyor?|Soup with bread|Chicken salad;Cake|6
Anna ne içiyor?|Water|Tea;Coffee|8
Mert'in çayı nasıl?|Sütsüz|Sütlü;Şekerli|9`},
s:{title:"Sipariş ver",scene:"Kafedesin, garson masana geliyor.",rep:`Can I have the menu, please?|Menüyü alabilir miyim lütfen?
I am very hungry.|Çok açım.
I like chicken.|Tavuk severim.
I don't like fish.|Balık sevmem.
Tea without sugar, please.|Şekersiz çay lütfen.`,me:"Müşteri",other:"Garson",role:`Hello! Do you want the menu?|Yes, please.|Kibarca evet de.
What would you like?|Can I have the chicken soup, please?|Tavuk çorbası iste.
Do you want bread with the soup?|Yes, bread, please.|Evet de, ekmek iste.
And to drink?|A water, please.|Bir su iste.
Do you like chocolate cake?|Yes, I like chocolate cake.|Evet de, çikolatalı kek sevdiğini söyle.`,own:["Bir günde ne yiyip içtiğini anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Kahvaltıda ne yediğin","Ne içtiğin","Sevdiğin bir yemek","Sevmediğin bir yemek"],["For breakfast I have …","I drink …","I like …","I don't like …","My favourite dinner is …"],"For breakfast I have bread, cheese and eggs. I drink tea without sugar. I like chicken and rice. I don't like fish. My favourite dinner is pasta with tomatoes."]},
y:{title:"Ne yersin?",scene:"Anna soruyor: “Türkiye'de ne yersin?” Ona cevap yaz.",order:["Hello Mert,","I have milk and an egg for breakfast.","I like vegetables, but I don't eat meat.","My favourite dinner is potato soup.","What do you like?","Anna"],task:"Şimdi kendi mesajını yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Kahvaltıda ne yediğini yaz","Ne içtiğini yaz","Neyi sevdiğini ve sevmediğini yaz","Anna'ya bir soru sor"],starts:["Hello Anna,","For breakfast I have …","I drink …","I like …, but I don't like …","Do you like …?"],must:[["\\blike\\b","Ne sevdiğini yazdın"],["don't|do not","Neyi sevmediğini yazdın"]],sample:"Hello Anna,\n\nFor breakfast I have bread, cheese and tomatoes. I drink tea with sugar. For dinner I eat soup and rice. I like chicken, but I don't like fish. My favourite fruit is the banana.\n\nDo you like Turkish food?\n\nDeniz"},
t:{scene:"Elif'in evinde akşam yemeği var, herkes farklı bir şey istiyor.",r:`Tom is thirsty. He wants a glass of juice.|Tom ne istiyor?|Juice|Water;Tea
Anna doesn't eat meat. She has a salad.|Anna ne yiyor?|A salad|Chicken;Meat
We have soup and bread for dinner.|Akşam yemeğinde ne var?|Soup and bread|Rice and fish;Eggs and cheese`,l:`f: Can I have two apples, please?|Kaç elma istiyor?|İki|Üç;Bir
m: Do you like coffee? ~f: No, I don't. I like tea.|Kadın ne seviyor?|Çay|Kahve;Süt
f: I am hungry. What is for lunch?|Kadının durumu ne?|Aç|Susamış;Yorgun`,y:`Balık severim.|I like fish.
Kahve sevmem.|I don't like coffee.
Çok açım.|I am very hungry.`,s:`Menüyü iste.|Can I have the menu, please?
Tavuk sevdiğini söyle.|I like chicken.
Şekersiz çay iste.|Tea without sugar, please.`}});
