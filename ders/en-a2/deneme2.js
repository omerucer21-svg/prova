E({n:2,title:"Zor bir hafta",r:[
{t:["Hi Kerem, I am sorry, but I can't play on Saturday. I was running for the bus yesterday when I fell and hurt my ankle. The doctor says it isn't broken, but I shouldn't walk too much for ten days.","Leyla can play instead of me. She is faster than I am, and she scored three goals last week! Can you text her? Her number is on the team list. I will come and watch, with a big bag of oranges. Good luck! Bora"],q:`Bora'ya ne oldu?|He hurt his ankle.|He broke his leg.;He caught a cold.
Olay sırasında ne yapıyordu?|Running for a bus|Playing a match;Riding a bike
Onun yerine kim oynayacak?|Leyla|Kerem;Nobody
Bora cumartesi ne yapacak?|He will watch the match.|He will stay in bed.;He will play a little.`},
{t:["Green Street Health Centre is open from eight to six, Monday to Friday. If you need to see a doctor, please make an appointment online or by phone. You usually wait two or three days.","If you have a cold or a sore throat, you don't have to see a doctor. Ask at the chemist's first. They can give you good advice, and it is free.","You must call us before ten if you can't come to your appointment. Last month, ninety people didn't come and didn't call!"],q:`Merkez hangi gün kapalı?|Saturday|Monday;Friday
Soğuk algınlığında önce nereye gidilmeli?|To the chemist's|To the hospital;To the health centre
Randevuya gelemeyen ne yapmalı?|Call before ten|Send a letter;Pay some money
Geçen ay doksan kişi ne yaptı?|They missed their appointment.|They called too late.;They came without an appointment.`},
{t:["Five years ago I was always tired. I ate fast food, I went to bed at two and I never did any sport. One day I couldn't climb the stairs to my own flat. I was only twenty-six!","I decided to change one thing every month. First I walked to work. Then I stopped eating sugar. In the third month I bought a bike. Now I sleep eight hours and I feel wonderful. I still eat cake, but only on Sunday!"],q:`Beş yıl önce ne sorunu vardı?|He was always tired.|He couldn't sleep.;He was ill in hospital.
İlk değişiklik neydi?|Walking to work|Buying a bike;Sleeping more
Pazar günü ne yapıyor?|He eats cake.|He cycles.;He sleeps all day.`}],
l:[{t:`Doctor f2: Good morning. What is the matter?|Günaydın. Neyiniz var?
Kerem m: I have a terrible headache and a cough.|Çok kötü başım ağrıyor ve öksürüyorum.
Doctor f2: How long have you had it?|Ne zamandır?
Kerem m: Since Sunday. I was swimming in the lake.|Pazardan beri. Gölde yüzüyordum.
Doctor f2: In November? Do you have a temperature?|Kasımda mı? Ateşiniz var mı?
Kerem m: No, I don't think so.|Hayır, sanmıyorum.
Doctor f2: You should drink a lot of water and stay in bed for two days.|Bol su içmeli ve iki gün yatmalısınız.`,q:`Kerem ne zamandan beri hasta?|Since Sunday|Since Monday;For two weeks
Pazar günü ne yapıyordu?|Swimming|Cycling;Skiing
Doktor ne diyor?|Stay in bed|Take some pills;Go to hospital`},
{t:`Leyla f: Kerem, did we win?|Kerem, kazandık mı?
Kerem m: You didn't see the end?|Sonunu görmedin mi?
Leyla f: No, a player fell on me and I was sitting with the nurse.|Hayır, bir oyuncu üstüme düştü, hemşireyle oturuyordum.
Kerem m: Oh no! Is it bad?|Eyvah! Kötü mü?
Leyla f: It is only my nose. It looks worse than it is.|Sadece burnum. Göründüğü kadar kötü değil.
Kerem m: Well, we won three two. Your goal was the best of the match!|Üç iki kazandık. Senin golün maçın en iyisiydi!`,q:`Maçın sonunda Leyla neredeydi?|With the nurse|At home;In the car
Neresini incitti?|Her nose|Her knee;Her hand
Skor ne?|3-2|2-3;3-3`},
{t:`Trainer m2: Welcome to the gym. Why did you decide to join?|Spor salonuna hoş geldin. Neden katılmaya karar verdin?
Bora m: I want to be stronger, and I sit at a desk all day.|Daha güçlü olmak istiyorum, bütün gün masada oturuyorum.
Trainer m2: How often can you come?|Ne sıklıkla gelebilirsin?
Bora m: Twice a week. Is that enough?|Haftada iki kez. Yeterli mi?
Trainer m2: It is a good start. You should also walk every day.|İyi bir başlangıç. Her gün yürümelisin de.
Bora m: What time is it quiet here?|Burası ne zaman sakin olur?
Trainer m2: Before eight in the morning. After six it is always crowded.|Sabah sekizden önce. Altıdan sonra hep kalabalık.`,q:`Bora neden geldi?|To be stronger|To meet people;To lose weight
Haftada kaç kez gelecek?|Two|One;Three
Salon ne zaman sakin?|In the early morning|After six;At midday
Hoca başka ne öneriyor?|Walking every day|Eating less;Swimming`}],
y:`Doktora görünmelisin.|You should see a doctor.;You should go to the doctor.
Düştüğümde koşuyordum.|I was running when I fell.;When I fell, I was running.
Pazartesiden beri hastayım.|I have been ill since Monday.;I've been ill since Monday.
Haftada iki kez yüzerim.|I swim twice a week.;I go swimming twice a week.
Boğazım ağrıyor.|I have a sore throat.;I've got a sore throat.;My throat hurts.`,
m:{task:"Hastasın ve bugün kursa gidemiyorsun. Öğretmenine e-posta yaz. En az 5 cümle, 40 kelime civarı.",points:["Neden gelemediğin","Ne zaman ve nasıl başladığı","Doktorun ne dediği","Ders hakkında bir soru"],must:[["\\b(ill|headache|cold|cough|temperature|hurt|sore|hurts|stomach|back|broken|broke)\\b","Sorununu yazdın"],["\\?","Ders hakkında soru sordun"]],sample:"Dear Ms Bell,\n\nI am sorry, but I can't come to class today. I have been ill since Sunday. I was cooking dinner when I started to feel cold, and now I have a high temperature. The doctor says I should stay in bed for three days.\n\nCould you send me the homework, please?\n\nThank you,\nDeniz"},
s:`Başının ağrıdığını söyle.|I have a headache.
Dinlenmesi gerektiğini söyle.|You should rest.
Ona ne olduğunu sor.|What happened to you?
Randevu almak istediğini söyle.|I would like to make an appointment.
Bacağını incittiğini söyle.|I hurt my leg.
Ne sıklıkla spor yaptığını sor.|How often do you do sport?`});
