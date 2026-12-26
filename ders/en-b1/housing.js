K({k:"housing",name:"Konut ve mahalle",story:"Defne'nin tavanından su akıyor, ev sahibi Bay Pike telefonlara çıkmıyor. Hem yeni bir ev arıyor hem de kiracılar için yazı hazırlıyor. Ev aramayı, sorun bildirmeyi ve tahmin yürütmeyi öğreneceksin.",
can:["Kira ilanlarını ve kiracı haklarını anlatan yazıyı anlarsın.","Ev gezme konuşmasını anlarsın.","Evdeki bir sorunu anlatır, çözüm istersin.","Ev sahibine resmî e-posta yazarsın."],
w:`Kiralık ev|Defne'nin tarayıcısında on dört ilan açık.
accommodation|kalacak yer|I'm looking for accommodation.|Kalacak yer arıyorum.
landlord|ev sahibi (kiraya veren)|My landlord never answers.|Ev sahibim hiç cevap vermiyor.
tenant|kiracı|The last tenant left in June.|Son kiracı haziranda çıktı.
deposit|depozito|The deposit is one month's rent.|Depozito bir aylık kira.
furnished|eşyalı|Is the flat furnished?|Daire eşyalı mı?
estate agent|emlakçı|The estate agent has the keys.|Anahtarlar emlakçıda.
flatmate|ev arkadaşı|My flatmate plays the drums.|Ev arkadaşım davul çalıyor.
available|müsait, boş|The room is available from May.|Oda mayıstan itibaren boş.
suitable|uygun|It isn't suitable for children.|Çocuklar için uygun değil.
previous|önceki|The previous owner was a painter.|Önceki sahibi ressamdı.
private|özel|There is a private garden.|Özel bir bahçe var.

Evin türü ve yeri|Hugo haritada otobüs hatlarını işaretliyor.
detached house|müstakil ev|They bought a detached house.|Müstakil bir ev aldılar.
block of flats|apartman|I live in a block of flats.|Bir apartmanda oturuyorum.
suburb|banliyö|The suburbs are quieter.|Banliyöler daha sessiz.
neighbourhood|mahalle|It is a friendly neighbourhood.|Cana yakın bir mahalle.
facilities|olanaklar|The facilities include a gym.|Olanaklar arasında spor salonu var.
convenient|elverişli|The location is very convenient.|Konumu çok elverişli.
spacious|geniş, ferah|The kitchen is spacious.|Mutfak geniş.
cosy|sıcak ve rahat|It is small but cosy.|Küçük ama sıcak ve rahat.
basement|bodrum katı|The washing machine is in the basement.|Çamaşır makinesi bodrumda.
lift|asansör|There is no lift.|Asansör yok.
ideal|ideal|It is ideal for students.|Öğrenciler için ideal.

Bir şey bozuldu|Kovanın dolması tam kırk dakika sürüyor.
leak|sızıntı|There is a leak in the ceiling.|Tavanda sızıntı var.
plumber|tesisatçı|We need a plumber today.|Bugün tesisatçı lazım.
electricity|elektrik|The electricity went off.|Elektrik kesildi.
appliance|ev aleti|All the appliances are new.|Bütün ev aletleri yeni.
fix|tamir etmek|He promised to fix it.|Tamir etmeye söz verdi.
deal with|ilgilenmek|Who deals with repairs?|Tamirlerle kim ilgileniyor?
replace|yenisiyle değiştirmek|The window must be replaced.|Pencere değiştirilmeli.
storage|depolama yeri|There isn't enough storage.|Yeterli depolama yeri yok.
decorate|boyamak, dekore etmek|We are going to decorate the hall.|Koridoru boyayacağız.

Satın almak mı?|Grace otuz yıllık krediyi anlatınca herkes susuyor.
property|mülk|Property is expensive here.|Burada mülk pahalı.
mortgage|konut kredisi|They have a thirty-year mortgage.|Otuz yıllık konut kredileri var.
homeowner|evin sahibi|Most homeowners are over fifty.|Ev sahiplerinin çoğu ellinin üstünde.
household|hane|The average household has two people.|Ortalama hanede iki kişi var.
shortage|kıtlık|There is a shortage of small flats.|Küçük daire kıtlığı var.
provide|sağlamak|The city should provide more homes.|Şehir daha çok konut sağlamalı.
unless|-medikçe|I won't pay unless he fixes it.|Tamir etmedikçe ödemem.
whether|-ip -mediği|Ask whether the bills are included.|Faturaların dahil olup olmadığını sor.
in case|ihtimaline karşı|Take a photo in case you need it.|Gerekir diye fotoğraf çek.`,
g:{title:"the flat which… ve must be / can't be",scene:"Tavandaki leke büyüyor. Üst katta ne oluyor olabilir?",rules:[
{h:"Tanımlamak: who, which, where, whose",p:"Bir ismi arkasına eklenen cümleyle tanımlarsın: kişi için who, şey için which, yer için where, sahiplik için whose. Who ve which yerine çoğu zaman that de olur: the man that lives upstairs.",t:[["the tenant who lived here","kişi","burada oturan kiracı"],["a flat which has a garden","şey","bahçesi olan daire"],["the street where I live","yer","oturduğum sokak"],["the woman whose cat is lost","sahiplik","kedisi kaybolan kadın"]],ex:[["I'm looking for a room which isn't too expensive.","Çok pahalı olmayan bir oda arıyorum."],["The man whose flat is upstairs is on holiday.","Üst kattaki dairenin sahibi tatilde."]],
gaps:[["The estate agent ___ called was very polite.","who",["which","whose"],"Arayan emlakçı çok kibardı.","Kişi: who."],["It's a street ___ children can play.","where",["which","who"],"Çocukların oynayabildiği bir sokak.","Yer: where."],["We need a flat ___ has a lift.","which",["who","where"],"Asansörü olan bir daire lazım.","Şey: which."],["That's the neighbour ___ dog barks all night.","whose",["who","which"],"Köpeği bütün gece havlayan komşu o.","Sahiplik: whose."],["The house ___ I grew up is a hotel now.","where",["which","that"],"Büyüdüğüm ev şimdi otel.","İçinde büyüdüğün yer: where."]]},
{h:"Tahmin: must be, might be, can't be",p:"Eminsen must (kesin öyledir), emin değilsen might ya da could (olabilir), imkânsız görüyorsan can't (olamaz) kullanırsın: The light is on, so they must be at home. Dikkat: bu tahminin olumsuzu mustn't değil can't olur.",t:[["It must be the bathroom upstairs.","eminim","Kesin üst katın banyosudur."],["He might be on holiday.","olabilir","Tatilde olabilir."],["It can't be rain.","imkânsız","Yağmur olamaz."]],ex:[["Two hundred pounds a month? There must be a mistake.","Ayda iki yüz sterlin mi? Bir yanlışlık olmalı."],["She can't be asleep, I can hear music.","Uyuyor olamaz, müzik duyuyorum."]],
gaps:[["Nobody answers. They ___ be out.","must",["can't","mustn't"],"Kimse cevap vermiyor. Dışarıda olmalılar.","Güçlü ipucu: must."],["It ___ be the rain. The sun is shining!","can't",["must","mustn't"],"Yağmur olamaz. Güneş var!","İmkânsız: can't."],["I'm not sure, but the leak ___ be in the kitchen.","might",["must","can't"],"Emin değilim ama sızıntı mutfakta olabilir.","Emin değilsin: might."],["He has three houses. He ___ be rich.","must",["might not","can't"],"Üç evi var. Zengin olmalı.","Eminsin: must."]]}]},
c:{title:"Evi gezerken",scene:"Emlakçı “çok ferah” diyor, oda sekiz metrekare.",b:`I'm looking for a flat which has a balcony.|Balkonu olan bir daire arıyorum.
There must be a leak in the bathroom upstairs.|Üst kattaki banyoda bir sızıntı olmalı.
Could you tell me whether the bills are included?|Faturaların dahil olup olmadığını söyler misiniz?
The neighbourhood where I live is very quiet.|Oturduğum mahalle çok sessiz.
I won't move in unless you fix the heating.|Isıtmayı tamir etmedikçe taşınmam.
That can't be the right price.|Bu doğru fiyat olamaz.`,y:`Daire eşyalı mı?|Is the flat furnished?|furnished
Evde olmalılar.|They must be at home.;They must be home.|eminsin: must be
Tavanda bir sızıntı var.|There is a leak in the ceiling.;There's a leak in the ceiling.|a leak in
Oturduğum sokak çok gürültülü.|The street where I live is very noisy.;The street I live in is very noisy.;The street where I live is really noisy.|the street where`},
r:{title:"Islak tavan, kuru ev sahibi",scene:"Defne yazıyı kendi mutfağında, kovanın yanında yazdı.",intro:"Defne'nin sorunu nasıl çözüldü? Kiracılara hangi tavsiyeler veriliyor?",gloss:"bucket=kova;council=belediye;in writing=yazılı olarak;mould=küf",text:["For nine days there was a bucket on my kitchen floor. The water came from the ceiling, slowly but with great patience. I called my landlord eleven times. He might be on holiday, I thought. He might be ill. On the tenth day I saw him in the supermarket. He was neither.","I am not alone. Bristol has a shortage of cheap flats, and landlords know it. Nadia, a student whose bedroom has black mould on the wall, was told to “open a window”. Paul, who has two small children, spent January without heating. Both were afraid to complain, in case they lost their homes.","So I visited the free advice centre at the city council, where I met Ms Doyle. She has been dealing with tenants' problems for sixteen years. “People think they have no rights,” she said. “That can't be further from the truth.”","Her advice is simple. Take photos of everything when you move in. Report problems in writing, not only by phone. Give the landlord a date. Never stop paying the rent, because that puts you in the wrong. And if nothing happens, come to the council, which can send an inspector.","I wrote my email that evening. I mentioned the leak, the date and Ms Doyle's full name. The plumber arrived at eight the next morning.","I have kept the bucket. You never know."],qs:`Ev sahibi telefonlara neden çıkmıyordu?|He simply didn't answer.|He was ill.;He was on holiday.|He might be ill. On the tenth day I saw him in the supermarket. He was neither.
Nadia ve Paul neden şikâyet etmedi?|They were afraid to lose their homes.|They had no phone.;They liked their landlords and trusted them.|Both were afraid to complain, in case they lost their homes.
Sorun nasıl bildirilmeli?|In writing|Only by phone;In the supermarket|Report problems in writing, not only by phone.
Kiracı ne yapmamalı?|Stop paying the rent|Take photos of the damage;Give a date|Never stop paying the rent
Tesisatçı ne zaman geldi?|The day after the email|After nine days;The same evening|The plumber arrived at eight the next morning.`},
l:{title:"Ev gezmesi",scene:"Defne ve Hugo, emlakçı Karen'la bir daire geziyor.",lines:`Karen f2: And this is the living room. As you can see, it's very cosy.|Burası da oturma odası. Gördüğünüz gibi çok sıcak ve rahat.
Hugo m: Cosy must mean small.|Rahat, küçük demek olmalı.
Defne f: Is that a door behind the bookcase?|Kitaplığın arkasındaki bir kapı mı?
Karen f2: Oh, that's the storage room. The previous tenant, who was a musician, used it as a studio.|Ah, orası depo. Müzisyen olan önceki kiracı stüdyo olarak kullanıyordu.
Hugo m: A studio? Defne, I could play my drums there!|Stüdyo mu? Defne, davulumu orada çalabilirim!
Defne f: Karen, is there anything we should know about the neighbours?|Karen, komşular hakkında bilmemiz gereken bir şey var mı?
Karen f2: The lady downstairs is eighty-five. She can't hear very well.|Alt kattaki hanım seksen beş yaşında. Pek iyi duymuyor.
Hugo m: Perfect!|Harika!
Defne f: How much is the rent, and are the bills included?|Kira ne kadar, faturalar dahil mi?
Karen f2: Nine hundred, including water but not electricity. The deposit is the same.|Dokuz yüz, su dahil ama elektrik değil. Depozito da aynı.
Defne f: And it's available from the first of March?|Bir martta mı boşalıyor?
Karen f2: From the fifteenth. The landlord wants to replace the windows first.|On beşinde. Ev sahibi önce pencereleri değiştirmek istiyor.
Defne f: A landlord who fixes things? Where do I sign?|Bir şeyleri tamir eden ev sahibi mi? Nereye imza atıyorum?`,qs:`Önceki kiracı ne iş yapıyordu?|He was a musician.|He was a painter.;He was a student.|3
Hugo neden sevindi?|He can play his drums.|The rent is low.;The flat is big.|4
Alt komşunun özelliği ne?|She doesn't hear well.|She complains a lot.;She plays music.|6
Kiraya ne dahil?|Water|Electricity;Water and electricity|9
Daire neden 15 Mart'ta boşalıyor?|The windows will be replaced.|The tenant is still there.;The walls will be painted.|11`},
s:{title:"Ev sahibini ara",scene:"Banyonda bir sorun var ve ev sahibin telefonda.",rep:`There is a leak under the sink.|Lavabonun altında sızıntı var.
It must be the pipe.|Boru olmalı.
Could you send someone to fix it?|Tamir için birini gönderebilir misiniz?
Is the flat still available?|Daire hâlâ müsait mi?
I'd like to know whether pets are allowed.|Evcil hayvana izin var mı, öğrenmek istiyorum.`,me:"Kiracı",other:"Ev sahibi",g:"m2",role:`Hello, Pike speaking.|Hello, this is Deniz from flat five. I have a problem.|Beş numaradan Deniz olduğunu ve bir sorunun olduğunu söyle.
What is it this time?|There is a leak in the bathroom.|Banyoda sızıntı olduğunu söyle.
Are you sure? It might be the shower.|It can't be the shower, because I haven't used it today.|Duş olamaz de, bugün kullanmadın.
Hmm. How bad is it?|The floor is wet, and the water is getting into the hall.|Yerin ıslak olduğunu ve suyun koridora geçtiğini söyle.
I'm quite busy this week.|Could you send a plumber by tomorrow, please?|Yarına kadar tesisatçı göndermesini rica et.`,own:["Yaşadığın yeri ve hayalindeki evi anlat. Yaklaşık 1 dakika:",["Nasıl bir evde, hangi mahallede oturduğun","Mahallenin iyi bir yönü","Evde seni rahatsız eden bir şey","Hayalindeki ev","Kiralamak mı satın almak mı"],["I live in a … which …","The neighbourhood where I live …","One thing that annoys me is …","My ideal home would have …","I think renting / buying …"],"I live in a block of flats which was built in the seventies. The neighbourhood where I live isn't beautiful, but it is very convenient, because there is a metro station two minutes away. One thing that annoys me is the storage. There isn't any, so my bike lives in the living room! My ideal home would be a small detached house near the sea, with a spacious kitchen. I think renting is better for me now, because I don't know where I will be in five years."]},
y:{title:"Ev sahibine e-posta",scene:"Isıtma bir haftadır çalışmıyor, telefonla sonuç alamadın.",task:"Ev sahibine resmî bir e-posta yaz. En az 7 cümle, 80 kelime civarı.",points:["Kim olduğun ve adresin","Sorun ne ve ne zamandır var","Daha önce ne yaptığın","Ne istediğin ve hangi tarihe kadar","Çözülmezse ne yapacağın"],starts:["Dear Mr / Ms …,","I am writing about …","The … has not worked since …","I called you on …, but …","Could you please … by …?","If …, I will have to …","Yours sincerely,"],must:[["\\b(since|for)\\b","Sorunun ne zamandır sürdüğünü yazdın"],["\\bby\\b","Bir son tarih verdin"],["\\b(if|unless)\\b","Çözülmezse ne olacağını yazdın"]],sample:"Dear Mr Pike,\n\nI am writing about the heating in flat five, 18 Harbour Road. It has not worked since last Monday, and the temperature in the living room is only twelve degrees. I live with a flatmate who has been ill for three days.\n\nI called you on Tuesday and again on Thursday, but nobody answered. I have taken photos of the heater in case you need them.\n\nCould you please send someone to fix it by Friday 9 February? If the problem is not solved by then, I will have to contact the city council.\n\nYours sincerely,\nDeniz Aksoy"},
t:{scene:"Üç ilan, üç küçük tuzak.",r:`Spacious room in a quiet suburb, ideal for a person who has a car. The nearest bus stop is three kilometres away.|Odanın olumsuz yönü ne?|There is no public transport nearby.|It is noisy because of the traffic.;It is too small.
The flat is furnished, but tenants must provide their own kitchen appliances.|Kiracı ne getirmeli?|A fridge|A bed;A table
The woman whose flat we rented was so kind that she left us flowers and a full fridge.|Kadın ne yaptı?|She left food for them.|She rented their flat.;She asked for more money.`,l:`f: The lights are off and the car isn't there. ~m: Then they must be away.|Adam ne düşünüyor?|Evde değiller|Uyuyorlar;Araba bozuk
m: Is the lift working? ~f: It was fixed yesterday, and today it has stopped again.|Asansör şimdi nasıl?|Bozuk|Çalışıyor;Yeni alındı
f: Do you want to buy or rent? ~m2: I'd love to buy, but no bank will give me a mortgage.|Adam neden satın almıyor?|Kredi alamıyor|Kiralamayı seviyor;Ev bulamıyor`,y:`Bahçesi olan bir ev arıyorum.|I am looking for a house which has a garden.;I'm looking for a house which has a garden.;I am looking for a house that has a garden.;I'm looking for a house that has a garden.;I am looking for a house with a garden.;I'm looking for a house with a garden.
Depozito ne kadar?|How much is the deposit?
Doğru olamaz.|It can't be true.;That can't be true.;It can't be right.;That can't be right.`,s:`Tesisatçıya ihtiyacın olduğunu söyle.|I need a plumber.
Dairenin hâlâ boş olup olmadığını sor.|Is the flat still available?
Evde olmaları gerektiğini tahmin et.|They must be at home.`}});
