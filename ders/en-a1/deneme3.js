E({n:3,title:"Yolda",r:[
{t:["Train information: the train to Oxford leaves at ten past nine. Today it is twenty minutes late. The train to Bath is not late. It leaves at half past nine.","You can buy tickets at the station or on your phone. Children under five travel free. You can't take a bike on the train on Friday evening."],q:`Bugün geciken tren hangisi?|The train to Oxford|The train to Bath;Söylenmiyor
Bath treni kaçta kalkıyor?|At half past nine|At ten past nine;At twenty past nine
Kim ücretsiz yolculuk yapıyor?|Children under five|Students;All children
Cuma akşamı trene ne alınmıyor?|A bike|A suitcase;A dog`},
{t:["Sea Hotel is a small hotel with twelve rooms. Every room has a bathroom, a TV and a big window. You can see the sea from the third floor!","Breakfast is from seven to ten. There isn't a restaurant in the hotel, but there are three good restaurants in our street. The beach is only five minutes from here."],q:`Otelde kaç oda var?|Twelve|Three;Ten
Deniz nereden görünüyor?|From the third floor|From the garden;From every room
Otelde ne yok?|A restaurant|A TV;Breakfast
Plaj ne kadar uzakta?|Five minutes|Ten minutes;An hour`},
{t:["Hi Tina, my plane arrives at three in the afternoon. I have one big blue suitcase and a small bag. I am wearing a red coat and a white hat, so you can find me!","I am going to stay for ten days. I'd like to see the old bridge and the market. I don't eat meat, but I love cheese! See you tomorrow, Olga"],q:`Uçak kaçta varıyor?|At three|At ten;At five
Bavul ne renk?|Blue|Red;White
Olga kaç gün kalacak?|Ten|Three;Five
Olga neyi yemiyor?|Meat|Cheese;Fish`}],
l:[{t:`Olga f: I'd like a return ticket to Bath, please.|Bath'a gidiş dönüş bilet istiyorum lütfen.
Man m: Today?|Bugün için mi?
Olga f: No, for tomorrow morning.|Hayır, yarın sabah için.
Man m: That is thirty pounds.|Otuz sterlin.
Olga f: What time is the first train?|İlk tren kaçta?
Man m: At six. The next train is at eight.|Altıda. Sonraki sekizde.`,q:`Olga ne zaman gidiyor?|Tomorrow|Today;On Friday
Bilet ne kadar?|Thirty pounds|Thirteen pounds;Eight pounds
İlk tren kaçta?|At six|At eight;At ten`},
{t:`Tina f: Did you like the hotel?|Oteli beğendin mi?
Max m: The room was nice, but it was very noisy at night.|Oda güzeldi ama gece çok gürültülüydü.
Tina f: And the food?|Ya yemekler?
Max m: Breakfast was very good. I had eggs and fruit every day.|Kahvaltı çok iyiydi. Her gün yumurta ve meyve yedim.
Tina f: How was the weather?|Hava nasıldı?
Max m: It was sunny, but the sea was cold. I didn't swim.|Güneşliydi ama deniz soğuktu. Yüzmedim.`,q:`Otelin sorunu neydi?|It was noisy.|It was dirty.;It was small.
Max kahvaltıda ne yedi?|Eggs and fruit|Bread and cheese;Soup
Max neden yüzmedi?|The sea was cold.|It was rainy.;He can't swim.`},
{t:`Olga f: Tina? I am at the airport. Where are you?|Tina? Havalimanındayım. Neredesin?
Tina f2: I am sorry, I am late! There is a lot of traffic.|Özür dilerim, geç kaldım! Çok trafik var.
Olga f: No problem. I can wait in the café.|Sorun değil. Kafede bekleyebilirim.
Tina f2: Which café?|Hangi kafe?
Olga f: The small one next to the bank.|Bankanın yanındaki küçük olan.
Tina f2: OK. I am going to be there in half an hour.|Tamam. Yarım saate oradayım.`,q:`Tina neden geç kaldı?|There is a lot of traffic.|Her car is old.;She is at work.
Olga nerede bekliyor?|In a café|In a bank;At the bus stop
Kafe nerede?|Next to the bank|Opposite the hotel;Behind the airport
Tina ne zaman geliyor?|In half an hour|In one hour;In ten minutes`}],
y:`Tren kaçta kalkıyor?|What time does the train leave?;When does the train leave?
Yüzebilirim ama dans edemem.|I can swim, but I can't dance.
Otelde kalacağız.|We are going to stay in a hotel.;We are going to stay at a hotel.
Palto giyiyorum.|I am wearing a coat.
Müze parkın karşısında.|The museum is opposite the park.`,
m:{task:"Tatildesin. Bir arkadaşına kart yaz. En az 5 cümle, 30 kelime civarı.",points:["Nerede olduğun","Hava","Dün ne yaptığın","Arkadaşına bir soru"],must:[["\\b(sunny|rainy|windy|cloudy|hot|warm|cool|cold)\\b","Havayı yazdın"],["\\b(went|was|were|saw|had|visited|played|watched)\\b","Dünü anlattın"]],sample:"Hi Tina,\n\nI am on holiday in Antalya with my family. It is hot and sunny here. Yesterday we went to the old town and saw a museum. In the evening we had fish near the sea. We are going to stay for five days.\n\nHow is the weather in London?\n\nDeniz"},
s:`Londra'ya bir bilet iste.|I'd like a ticket to London, please.
Trenin kaçta kalktığını sor.|What time does the train leave?
Havanın bugün çok sıcak olduğunu söyle.|It is very hot today.
Tatilde olduğunu söyle.|I am on holiday.
Uzak olup olmadığını sor.|Is it far from here?
İyi yolculuklar de.|Have a nice trip!`});
