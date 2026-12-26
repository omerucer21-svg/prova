K({k:"travel",name:"Yolculuk ve ulaşım",story:"Mert yaz tatilinde Bursa'ya gidecek, önce de Lucy'yle trenle deniz kenarına. Bu konuda bilet almayı ve plan anlatmayı öğreneceksin.",
can:["Bir seyahat planını ve bilet bilgisini anlarsın.","Gişede geçen konuşmayı ve saatleri anlarsın.","Bilet alır, tatil planını anlatırsın.","Seyahat planını anlatan kısa bir mesaj yazarsın."],
w:`Neyle gidiyorsun?|Mert kursa geç kalmış, neyle gideceğini düşünüyor.
car|araba|Tom has a car.|Tom'un arabası var.
bus|otobüs|The bus is late.|Otobüs geç kaldı.
train|tren|The train is fast.|Tren hızlı.
plane|uçak|The plane leaves at six.|Uçak altıda kalkar.
boat|tekne|We go by boat.|Tekneyle gideriz.
bike|bisiklet|My bike is blue.|Bisikletim mavi.
which|hangi|Which train is this?|Bu hangi tren?
taxi|taksi|I need a taxi.|Taksiye ihtiyacım var.
underground|metro|The underground is busy.|Metro kalabalık.
drive|araba sürmek|Tom drives to work.|Tom işe arabayla gider.
ride|binmek (bisiklet, at)|I ride my bike every day.|Her gün bisiklete binerim.
fly|uçmak, uçakla gitmek|I fly to Turkey in July.|Temmuzda uçakla Türkiye'ye gidiyorum.

İstasyonda|Lucy ve Mert tren istasyonunda buluşuyor.
station|istasyon|The station is near.|İstasyon yakın.
airport|havalimanı|The airport is far.|Havalimanı uzak.
bus stop|otobüs durağı|I am at the bus stop.|Otobüs durağındayım.
ticket|bilet|Two tickets, please.|İki bilet lütfen.
arrive|varmak|We arrive at ten.|Onda varırız.
leave|ayrılmak, kalkmak|The train leaves at eight.|Tren sekizde kalkar.
return|dönüş, gidiş dönüş|A return ticket, please.|Gidiş dönüş bilet lütfen.
wait|beklemek|Wait for me!|Beni bekle!
meet|buluşmak, tanışmak|We meet at the station.|İstasyonda buluşuruz.
traffic|trafik|There is a lot of traffic.|Çok trafik var.

Bavul hazırlığı|Mert bavulunu yatağın üstüne açmış.
passport|pasaport|Where is my passport?|Pasaportum nerede?
suitcase|bavul|My suitcase is heavy.|Bavulum ağır.
map|harita|I have a map.|Haritam var.
take|almak, götürmek|Take your coat.|Paltonu al.
forget|unutmak|Don't forget your ticket.|Biletini unutma.
remember|hatırlamak|I can't remember the time.|Saati hatırlayamıyorum.
ready|hazır|Are you ready?|Hazır mısın?
come|gelmek|Come with us!|Bizimle gel!
how|nasıl|How do you go to work?|İşe nasıl gidersin?
goodbye|hoşça kal|Goodbye, London!|Hoşça kal Londra!

Tatil|Lucy ve Mert tatili konuşuyor.
holiday|tatil|I am on holiday.|Tatildeyim.
trip|gezi|It is a short trip.|Kısa bir gezi.
travel|seyahat etmek|I travel by train.|Trenle seyahat ederim.
visit|ziyaret etmek|I visit my family in summer.|Yazın ailemi ziyaret ederim.
stay|kalmak|We stay in a small hotel.|Küçük bir otelde kalıyoruz.
walk|yürümek|We walk to the beach.|Plaja yürürüz.
book|rezervasyon yapmak|Can you book a room?|Bir oda ayırtır mısın?`,
g:{title:"would like ve be going to",scene:"Mert gişede sırada. Sonra planını Lucy'ye anlatacak.",rules:[
{h:"Kibarca isteme: I'd like, by train",p:"I want yerine I'd like dersen daha kibar olur. Bir iş isterken to eklersin: I'd like to go. Araçla gitmek by ile söylenir: by train. Yürüyerek ise on foot.",t:[["I'd like a ticket.","I would like","Bir bilet istiyorum."],["I'd like to go.","","Gitmek istiyorum."],["by bus, by car","","otobüsle, arabayla"]],ex:[["I'd like two tickets, please.","İki bilet istiyorum lütfen."],["We go by train.","Trenle gideriz."]],
gaps:[["I'd ___ a return ticket, please.","like",["want","likes"],"Gidiş dönüş bilet istiyorum lütfen.","I'd like kalıbı."],["I go to work ___ bus.","by",["with","on the"],"İşe otobüsle giderim.","Araçla: by."],["I'd like ___ visit London.","to",["for","at"],"Londra'yı ziyaret etmek istiyorum.","Bir iş isterken to gelir."],["What ___ you like?","would",["do","are"],"Ne istersiniz?","Kibar soru: What would you like?"]]},
{h:"Plan: I am going to",p:"Kararını verdiğin planı am, is ya da are + going to + yalın fiil ile söylersin: I am going to visit my family.",t:[["I am going to fly.","I'm going to","uçakla gideceğim"],["She is going to stay.","She's going to","kalacak"],["Are you going to come?","","Gelecek misin?"]],ex:[["We are going to stay in a hotel.","Otelde kalacağız."],["I am not going to drive.","Araba sürmeyeceğim."]],
gaps:[["I ___ going to visit my mother.","am",["is","are"],"Annemi ziyaret edeceğim.","I ile am."],["Lucy is ___ to book a room.","going",["go","goes"],"Lucy oda ayırtacak.","Is going to kalıbı."],["We are going to ___ by train.","travel",["travels","travelling"],"Trenle seyahat edeceğiz.","To'dan sonra yalın fiil."],["___ you going to wait?","Are",["Do","Is"],"Bekleyecek misin?","You ile are, soruda başta."],["He ___ going to come with us.","isn't",["doesn't","aren't"],"O bizimle gelmeyecek.","He ile isn't."]]}]},
c:{title:"Bir bilet lütfen",scene:"Gişede kısa ve net olmak gerek.",b:`I'd like a return ticket, please.|Gidiş dönüş bilet istiyorum lütfen.
What time does the train leave?|Tren kaçta kalkıyor?
We go to the airport by taxi.|Havalimanına taksiyle gideriz.
I am going to visit my family.|Ailemi ziyaret edeceğim.
Don't forget your passport.|Pasaportunu unutma.
The bus is late today.|Otobüs bugün geç kaldı.`,y:`İki bilet istiyorum lütfen.|I'd like two tickets, please.;I would like two tickets, please.|Kibarca: I'd like
İşe otobüsle giderim.|I go to work by bus.|otobüsle = by bus
Bavulum nerede?|Where is my suitcase?|Where is…?
Otelde kalacağız.|We are going to stay in a hotel.;We are going to stay at a hotel.|plan: are going to`},
r:{title:"Hafta sonu planı",scene:"Lucy, Brighton gezisinin planını Mert'e yazıyor.",intro:"Planı saat sırasıyla takip et.",gloss:"plan=plan;by the sea=deniz kenarında;tickets=biletler;in front of=önünde",text:["Hi Mert,","Here is our plan for Saturday. We are going to visit Brighton! It is a town by the sea.","The train leaves at nine, so we meet at the station at half past eight. I have the tickets. Don't be late!","We arrive at ten. First we are going to walk on the beach. After lunch we are going to visit the old town. Sam isn't going to come because he has an exam.","We are not going to stay in a hotel. The train home is at seven in the evening. Take a jumper, it is windy there.","Lucy"],qs:`Nereye gidiyorlar?|To a town by the sea|To the airport;To a lake|It is a town by the sea.
Tren kaçta kalkıyor?|At nine|At ten;At seven|The train leaves at nine
Biletler kimde?|Lucy|Mert;Sam|I have the tickets.
Sam neden gelmiyor?|He has an exam.|He is ill.;He is late.|Sam isn't going to come because he has an exam.
Otelde kalacaklar mı?|No|Yes;Only Lucy|We are not going to stay in a hotel.`},
l:{title:"Gişede",scene:"Mert istasyona erken geldi, dönüş saatini soruyor.",lines:`Mert m: Good morning. I'd like some information, please.|Günaydın. Bilgi almak istiyorum lütfen.
Woman f2: Yes, of course. Where are you going?|Tabii. Nereye gidiyorsunuz?
Mert m: To Brighton. What time does the train leave?|Brighton'a. Tren kaçta kalkıyor?
Woman f2: At nine. But it is ten minutes late today.|Dokuzda. Ama bugün on dakika gecikmeli.
Mert m: OK. And when is the last train home?|Tamam. Peki son dönüş treni ne zaman?
Woman f2: At eleven at night. Do you have a ticket?|Gece on birde. Biletiniz var mı?
Mert m: My friend has it. Can I take my bike on the train?|Arkadaşımda. Bisikletimi trene alabilir miyim?
Woman f2: Not on Saturday. There are a lot of people.|Cumartesi olmaz. Çok insan var.
Mert m: I see. Thank you.|Anladım. Teşekkürler.
Woman f2: Have a nice trip!|İyi yolculuklar!`,qs:`Mert nereye gidiyor?|To Brighton|To London;To Bursa|2
Tren bugün nasıl?|Gecikmeli|Erken;Tam zamanında|3
Son dönüş treni ne zaman?|At eleven|At nine;At ten|5
Bilet kimde?|Arkadaşında|Kendisinde;Söylenmiyor|6
Trene neyi alamıyor?|His bike|His suitcase;His dog|7`},
s:{title:"Bilet al",scene:"Gişedesin, sıra sana geldi.",rep:`I'd like a ticket to London.|Londra'ya bir bilet istiyorum.
What time does it leave?|Kaçta kalkıyor?
I go to work by bus.|İşe otobüsle giderim.
I am going to visit my family.|Ailemi ziyaret edeceğim.
Have a nice trip!|İyi yolculuklar!`,me:"Yolcu",other:"Görevli",role:`Good morning. Can I help you?|I'd like a ticket to London, please.|Londra'ya bir bilet iste.
One way or return?|A return ticket, please.|Gidiş dönüş iste.
Here you are.|What time does the train leave?|Trenin kaçta kalktığını sor.
At ten. Are you on holiday?|Yes, I am on holiday.|Evet de, tatilde olduğunu söyle.
Have a nice trip!|Thank you. Goodbye!|Teşekkür et ve hoşça kal de.`,own:["Bir sonraki gezini anlat. Yaklaşık 40 saniye:",["Nereye gideceğin","Neyle gideceğin","Nerede kalacağın","Orada ne yapacağın"],["I am going to visit …","I am going to go by …","I am going to stay …","First I am going to …","I'd like to see …"],"In summer I am going to visit Antalya. I am going to go by plane. I am going to stay in a small hotel near the beach. First I am going to see the sea. I'd like to visit the old town too."]},
y:{min_w:35,title:"Gezi planı yaz",scene:"Bir arkadaşınla geziye çıkacaksın. Ona planı yaz.",order:["Hi Anna,","I am going to visit my family in July.","I am going to fly from London.","I am going to stay there for two weeks.","Would you like to come with me?","Mert"],task:"Şimdi kendi planını yaz. En az 5 cümle, 35 kelime civarı.",points:["Selam ver","Nereye ve ne zaman gideceğinizi yaz","Neyle gideceğinizi yaz","Nerede kalacağınızı ve ne yapacağınızı yaz","Bir soru sor"],starts:["Hi …,","We are going to visit …","The bus leaves at …","We are going to stay …","Don't forget your …","Would you like to …?"],must:[["\\bgoing to\\b","Planı going to ile yazdın"],["\\bby (bus|car|train|plane|boat|taxi|bike)\\b|\\b(fly|drive|walk)\\b","Neyle gideceğini yazdın"]],sample:"Hi Anna,\n\nWe are going to visit Istanbul in June. We are going to go by plane. It leaves at eight in the morning, so we meet at the airport at six. We are going to stay with my aunt. Don't forget your passport!\n\nWould you like to see the sea?\n\nDeniz"},
t:{scene:"Brighton treninde herkes yolda.",r:`The bus leaves at ten and arrives at twelve.|Otobüs kaçta varıyor?|At twelve|At ten;At two
Sam goes to university by bike.|Sam neyle gidiyor?|By bike|By bus;By car
Anna is going to stay with her mother in Poland.|Anna nerede kalacak?|With her mother|In a hotel;In London`,l:`f: I'd like two tickets to Oxford, please.|Kaç bilet istiyor?|İki|Bir;Üç
m: Where is your suitcase? ~f: It is in the car.|Bavul nerede?|Arabada|Trende;Otelde
f: Don't forget your passport!|Neyi unutmamalı?|Pasaportu|Bileti;Haritayı`,y:`Bir bilet lütfen.|A ticket, please.;One ticket, please.
Tren dokuzda kalkıyor.|The train leaves at nine.
İşe arabayla giderim.|I go to work by car.;I drive to work.`,s:`Londra'ya bilet iste.|I'd like a ticket to London, please.
Trenin kaçta kalktığını sor.|What time does the train leave?
İyi yolculuklar de.|Have a nice trip!`}});
