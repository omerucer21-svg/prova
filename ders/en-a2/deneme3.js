E({n:3,title:"Yolda ve şehirde",r:[
{t:["Hello Dina, everything is ready for our trip! We are flying to Porto on 3 May at half past seven in the morning, so we have to be at the airport before six. My brother is driving us there.","We have a booking for four nights in a small hotel near the river. It has no restaurant, but there is a bakery downstairs. On Tuesday we are taking a boat trip with a guide. I have never been to Portugal, have you?","Please pack only one small bag. The big ones cost forty pounds! Yuki"],q:`Havalimanına nasıl gidecekler?|By car|By train;By bus
Otelde kaç gece kalacaklar?|Four|Three;Seven
Salı günü ne yapacaklar?|Take a boat trip|Fly home;Visit a bakery
Neden küçük çanta?|Big bags are expensive.|The hotel room is small.;The trip is short.`},
{t:["Walk of the week: the old town. Start at the station. Go across the bridge and along the river for five minutes. On your right you will see the old tower. Today it is a gallery, and you can visit it for free on Sunday.","From the tower, go through the market and past the theatre. The best coffee in the city is at Rosa's, opposite the theatre. Then turn left and climb the hill. The view is excellent, especially in the evening.","The walk takes about two hours. Wear good shoes: the streets are old and some are not flat."],q:`Yürüyüş nerede başlıyor?|At the station|At the bridge;At the tower
Kule şimdi ne?|A gallery|A café;A theatre
İyi kahve nerede?|Opposite the theatre|In the market;On the hill
Manzara ne zaman en güzel?|In the evening|In the morning;On Sunday`},
{t:["We are sorry! Because of the storm, there are no trains to the coast today. If you have a ticket for today, you can use it tomorrow or on Thursday. You don't have to buy a new one.","There is a bus from platform nine every hour, but it is slow and there are not many seats. Please let older passengers and families with children go first. Free tea is waiting for you in the waiting room."],q:`Trenler neden çalışmıyor?|There was a storm.|There was an accident.;It is a holiday.
Bugünkü bilet ne olacak?|You can use it tomorrow.|You must buy a new one.;You can get your money back.
Otobüs ne sıklıkla kalkıyor?|Every hour|Every nine minutes;Once a day`}],
l:[{t:`Tourist m: Excuse me, could you tell me where the gallery is?|Affedersiniz, galerinin nerede olduğunu söyler misiniz?
Woman f: Yes. Go along this street and turn right at the traffic lights.|Evet. Bu cadde boyunca gidin ve ışıklardan sağa dönün.
Tourist m: Right at the traffic lights. Is it far?|Işıklardan sağa. Uzak mı?
Woman f: No, five minutes. But it is closed on Monday.|Hayır, beş dakika. Ama pazartesi kapalı.
Tourist m: Oh, and today is Monday!|Ah, bugün de pazartesi!
Woman f: You could go to the palace. It is behind the park, and it is open every day.|Saraya gidebilirsiniz. Parkın arkasında, her gün açık.`,q:`Işıklarda ne tarafa dönülüyor?|Right|Left;Straight on
Galeri neden kapalı?|It is Monday.|It is late.;It is old.
Saray nerede?|Behind the park|Next to the gallery;Opposite the park`},
{t:`Announcement f2: Good evening. This is an announcement for passengers to Porto.|İyi akşamlar. Bu anons Porto yolcuları için.
Announcement f2: Your flight has a delay of fifty minutes. The new departure time is twenty to nine.|Uçuşunuz elli dakika gecikmeli. Yeni kalkış saati dokuza yirmi var.
Dina f: Fifty minutes! I am hungry.|Elli dakika! Acıktım.
Yuki f: There is a café next to the bookshop. Shall we go?|Kitapçının yanında kafe var. Gidelim mi?
Dina f: Yes, but we must listen for the gate number.|Evet ama kapı numarasını dinlemeliyiz.
Yuki f: I have just seen it on the screen. It is gate fourteen.|Az önce ekranda gördüm. On dördüncü kapı.`,q:`Uçak ne kadar gecikmeli?|50 minutes|15 minutes;20 minutes
Yeni kalkış saati?|8:40|9:20;8:20
Kafe nerede?|Next to the bookshop|Next to the gate;Behind the screen
Kapı numarası kaç?|14|40;4`},
{t:`Man m2: Good evening, do you have a booking?|İyi akşamlar, rezervasyonunuz var mı?
Yuki f: Yes, a double room for four nights. The name is Tanaka.|Evet, dört gece çift kişilik oda. Adım Tanaka.
Man m2: Here you are. Room twenty-three, on the second floor.|Buyurun. Yirmi üç numara, ikinci kat.
Yuki f: Is there a lift? My bag is heavy.|Asansör var mı? Çantam ağır.
Man m2: I'm afraid it isn't working, but I will carry your bag.|Maalesef çalışmıyor ama çantanızı ben taşırım.
Yuki f: Thank you! What time do we have to check out?|Teşekkürler! Kaçta çıkış yapmak zorundayız?
Man m2: Before noon.|Öğleden önce.`,q:`Oda kaçıncı katta?|Second|Third;First
Asansörün durumu?|It isn't working.|It is full.;There isn't one.
Çantayı kim taşıyacak?|The man|Yuki;Dina`}],
y:`Cuma günü Paris'e uçuyoruz.|We are flying to Paris on Friday.;On Friday we are flying to Paris.
Hiç adada kaldın mı?|Have you ever stayed on an island?
Işıklardan sola dön.|Turn left at the traffic lights.
İki gecelik rezervasyonum var.|I have a booking for two nights.
İstasyonun nerede olduğunu söyler misiniz?|Could you tell me where the station is?;Can you tell me where the station is?`,
m:{task:"Bir arkadaşın hafta sonu şehrine geliyor. Ona e-posta yaz. En az 5 cümle, 45 kelime civarı.",points:["İstasyondan ya da duraktan evine yol tarifi","Cumartesi için ayarladığın plan","Yanında ne getirmesi gerektiği","Bir soru"],must:[["\\b(turn|go|walk|take|cross)\\b","Yolu tarif ettin"],["\\b(am|are|'re|is) \\w+ing\\b","Ayarlanmış planı -ing ile yazdın"]],sample:"Hi Lea,\n\nI am so happy you are coming! When you leave the station, go across the bridge and turn left at the bank. My house is opposite the bakery. On Saturday we are taking a boat trip, and in the evening we are meeting my friends for dinner. Bring a warm coat, because it is windy here.\n\nWhat time does your train arrive?\n\nDeniz"},
s:`Galerinin nerede olduğunu kibarca sor.|Could you tell me where the gallery is?
Uçuşun zamanında olup olmadığını sor.|Is the flight on time?
Hiç İtalya'ya gitmediğini söyle.|I have never been to Italy.
Pazar günü ayrılacağını söyle.|I am leaving on Sunday.
Kaçta çıkış yapman gerektiğini sor.|What time do I have to check out?
Gidiş dönüş bilet iste.|A return ticket, please.`});
