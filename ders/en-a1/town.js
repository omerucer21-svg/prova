K({k:"town",name:"Şehir ve yerler",story:"Mert'in annesine paket göndermesi gerekiyor ama postaneyi bulamıyor. Bu konuda yol sormayı ve bir yeri tarif etmeyi öğreneceksin.",
can:["Bir mahalleyi ve yol tarifini anlatan metni anlarsın.","Sana tarif edilen yolu dinleyip bulursun.","Yol sorar, basit bir yolu tarif edersin.","Mahalleni anlatan kısa bir mesaj yazarsın."],
w:`Şehirde|Mert mahalleyi tanımak için yürüyüşe çıkıyor.
city|şehir|London is a big city.|Londra büyük bir şehir.
town|kasaba, küçük şehir|It is a small town.|Küçük bir kasaba.
village|köy|My grandmother lives in a village.|Büyükannem bir köyde yaşıyor.
country|ülke|Turkey is a beautiful country.|Türkiye güzel bir ülke.
street|sokak, cadde|My street is quiet.|Sokağım sessiz.
road|yol|This road is long.|Bu yol uzun.
building|bina|That building is very old.|Şu bina çok eski.
square|meydan|The café is in the square.|Kafe meydanda.
centre|merkez|I live near the centre.|Merkeze yakın oturuyorum.
bridge|köprü|The bridge is new.|Köprü yeni.
corner|köşe|The shop is on the corner.|Dükkân köşede.
know|bilmek|I don't know this street.|Bu sokağı bilmiyorum.

Alışveriş ve işler|Mert'in bugün üç işi var: para, ilaç ve paket.
shop|dükkân|The shop is open.|Dükkân açık.
supermarket|süpermarket|The supermarket is big.|Süpermarket büyük.
market|pazar|The market is on Saturday.|Pazar cumartesi kuruluyor.
bank|banka|I go to the bank on Monday.|Pazartesi bankaya giderim.
post office|postane|Where is the post office?|Postane nerede?
pharmacy|eczane|The pharmacy is near the park.|Eczane parkın yakınında.
office|ofis|Tom is in the office.|Tom ofiste.
café|kafe|We meet at the café.|Kafede buluşuruz.
hotel|otel|The hotel is opposite the bank.|Otel bankanın karşısında.
find|bulmak|I can't find the bank.|Bankayı bulamıyorum.
ask|sormak|Ask that woman.|Şu kadına sor.

Gezilecek yerler|İşler bitince Mert turist gibi geziyor.
park|park|There is a lake in the park.|Parkta bir göl var.
museum|müze|The museum is free.|Müze ücretsiz.
cinema|sinema|The cinema is full tonight.|Sinema bu akşam dolu.
library|kütüphane|I study in the library.|Kütüphanede ders çalışırım.
church|kilise|The church is very old.|Kilise çok eski.
mosque|cami|There is a mosque in my street.|Sokağımda bir cami var.
near|yakın|Is it near?|Yakın mı?
far|uzak|The museum is far.|Müze uzak.
where|nerede|Where is the library?|Kütüphane nerede?
from|-den, -dan|It is far from here.|Buradan uzak.
to|-e, -a (bir yere)|We go to the park.|Parka gideriz.

Yol tarifi|Yaşlı bir kadın Mert'e yolu anlatıyor.
left|sol|Turn left at the bank.|Bankadan sola dön.
right|sağ|Turn right here.|Buradan sağa dön.
straight on|dümdüz ileri|Go straight on.|Dümdüz git.
turn|dönmek|Turn at the corner.|Köşeden dön.
next to|yanında|The café is next to the cinema.|Kafe sinemanın yanında.
opposite|karşısında|The park is opposite the church.|Park kilisenin karşısında.
between|arasında|It is between the bank and the hotel.|Banka ile otelin arasında.
in front of|önünde|The bus is in front of the museum.|Otobüs müzenin önünde.
behind|arkasında|The garden is behind the house.|Bahçe evin arkasında.
excuse me|affedersiniz|Excuse me, where is the park?|Affedersiniz, park nerede?`,
g:{title:"next to, opposite ve yol tarifi",scene:"Mert postaneyi soruyor, cevabı anlaması gerek.",rules:[
{h:"Nerede: next to, opposite, between",p:"Bir yerin yerini is ve yer kelimesiyle söylersin: The bank is next to the park. Next to ve in front of birden çok kelimedir, hiç bölünmez.",t:[["next to","","yanında"],["opposite","","karşısında"],["between … and …","","… ile … arasında"],["behind / in front of","","arkasında / önünde"]],ex:[["The bank is opposite the café.","Banka kafenin karşısında."],["The shop is behind the church.","Dükkân kilisenin arkasında."]],
gaps:[["The café is ___ to the bank.","next",["near","opposite"],"Kafe bankanın yanında.","Yanında = next to."],["The hotel is ___ the park and the museum.","between",["next","behind"],"Otel park ile müzenin arasında.","İki yer varsa between … and."],["The library is in front ___ the school.","of",["to","at"],"Kütüphane okulun önünde.","Önünde = in front of."],["___ is the post office?","Where",["What","Who"],"Postane nerede?","Nerede = where."],["Is there a pharmacy ___ here?","near",["next","between"],"Buraya yakın bir eczane var mı?","Yakın = near."]]},
{h:"Yol tarifi: Go, Turn, Don't",p:"Birine ne yapacağını söylerken fiille başlarsın, you demezsin: Turn left. Yapma demek için başa Don't gelir: Don't turn here.",t:[["Go straight on.","","Dümdüz git."],["Turn right at the bank.","","Bankadan sağa dön."],["Don't go left.","","Sola gitme."]],ex:[["Go to the corner and turn left.","Köşeye git ve sola dön."],["Don't walk on the grass.","Çimende yürüme."]],
gaps:[["___ left at the church.","Turn",["Turns","Turning"],"Kiliseden sola dön.","Emir yalın fiille başlar."],["Go straight ___.","on",["at","to"],"Dümdüz git.","Dümdüz = straight on."],["___ go right. Go left.","Don't",["No","Not"],"Sağa gitme. Sola git.","Yapma = Don't."],["The bank is ___ your left.","on",["in","at"],"Banka solunda.","Solunda = on your left."]]}]},
c:{title:"Yolu sor, yolu anlat",scene:"Şimdi başkası Mert'e yol soruyor.",b:`Where is the post office?|Postane nerede?
Turn left at the bank.|Bankadan sola dön.
Go straight on.|Dümdüz git.
The café is next to the cinema.|Kafe sinemanın yanında.
Is there a pharmacy near here?|Buraya yakın bir eczane var mı?
The park is opposite the hotel.|Park otelin karşısında.`,y:`Affedersiniz, banka nerede?|Excuse me, where is the bank?|Affedersiniz = Excuse me
Köşeden sağa dön.|Turn right at the corner.|Fiille başla: Turn
Müze uzak mı?|Is the museum far?|Is the museum…?
Dükkân kilisenin arkasında.|The shop is behind the church.|arkasında = behind`},
r:{title:"Benim sokağım",scene:"Mert annesine oturduğu yeri anlatıyor.",intro:"Okurken sokağı kafanda çiz: ne nerede?",gloss:"on the corner=köşede;every Saturday=her cumartesi;on the bus=otobüsle;ten minutes=on dakika",text:["Hello Mum,","I like my street. It is quiet, but it is near the centre. My house is between a small café and a pharmacy.","Opposite my house there is a park. There is a library behind the park and I often study there. The supermarket is on the corner, next to the bank.","Every Saturday there is a market in the square. It is not far, only ten minutes from here.","The post office is far, but I have your box. I go there today!","Mert"],qs:`Mert'in evi nerede?|Between a café and a pharmacy|Next to the bank;Behind the park|My house is between a small café and a pharmacy.
Evin karşısında ne var?|A park|A library;A supermarket|Opposite my house there is a park.
Mert nerede ders çalışıyor?|In the library|In the café;In the park|There is a library behind the park and I often study there.
Pazar ne zaman kuruluyor?|On Saturday|On Sunday;On Friday|Every Saturday there is a market in the square.
Evine uzak olan neresi?|The post office|The pharmacy;The supermarket|The post office is far, but I have your box.`},
l:{title:"Postane nerede?",scene:"Mert elinde ağır bir kutuyla sokakta bir kadına soruyor.",lines:`Mert m: Excuse me, where is the post office?|Affedersiniz, postane nerede?
Woman f2: The post office? Go straight on.|Postane mi? Dümdüz gidin.
Mert m: Straight on, OK.|Dümdüz, tamam.
Woman f2: Then turn left at the church.|Sonra kiliseden sola dönün.
Mert m: Left at the church. Is it far?|Kiliseden sola. Uzak mı?
Woman f2: No, five minutes. The post office is opposite the cinema.|Hayır, beş dakika. Postane sinemanın karşısında.
Mert m: And is there a bank near here?|Peki buraya yakın bir banka var mı?
Woman f2: Yes, there is. It is next to the post office.|Evet, var. Postanenin yanında.
Mert m: Thank you very much!|Çok teşekkür ederim!
Woman f2: Your box is very heavy! Good luck!|Kutunuz çok ağır! Kolay gelsin!`,qs:`Mert nereyi arıyor?|The post office|The church;The cinema|0
Kiliseden ne yöne dönecek?|Sola|Sağa;Dönmeyecek|3
Postane uzak mı?|Hayır, beş dakika|Evet, çok uzak;Söylenmiyor|5
Postane nerede?|Opposite the cinema|Next to the church;Behind the bank|5
Banka nerede?|Next to the post office|Opposite the park;In the square|7`},
s:{title:"Yol sor",scene:"Yabancı bir şehirdesin, birine yol soruyorsun.",rep:`Excuse me, where is the bank?|Affedersiniz, banka nerede?
Turn left at the corner.|Köşeden sola dön.
Go straight on.|Dümdüz git.
Is it far from here?|Buradan uzak mı?
It is next to the park.|Parkın yanında.`,me:"Sen",other:"Kadın",role:`Hello. Can I help you?|Where is the museum, please?|Müzenin nerede olduğunu sor.
Go straight on and turn right.|Is it far?|Uzak olup olmadığını sor.
No, it is near. It is next to the park.|Is there a café near here?|Yakında kafe olup olmadığını sor.
Yes, there is. It is opposite the museum.|Thank you very much.|Çok teşekkür et.
Oh! And where is the library?|It is behind the church.|Kilisenin arkasında olduğunu söyle.`,own:["Mahalleni ya da sokağını anlat. Yaklaşık 40 saniye:",["Nerede oturduğun","Evinin yanında ne olduğu","Karşısında ne olduğu","Yakında ve uzakta ne olduğu"],["I live in …","My house is next to …","Opposite my house there is …","There is a … near here.","The … is far."],"I live in a small street in Izmir. My house is next to a pharmacy. Opposite my house there is a school. There is a market near here on Friday. The sea is not far. The museum is far."]},
y:{min_w:35,title:"Mahalleni anlat",scene:"Lucy tatilde sana gelecek. Ona mahalleni yaz.",order:["Hello Mert,","My house is next to a big park.","Opposite the park there is a café.","Go straight on from the café and turn left.","Is it far from your class?","Anna"],task:"Şimdi kendi mahalleni anlat. En az 5 cümle, 35 kelime civarı.",points:["Selam ver","Nerede oturduğunu yaz","Evinin yanında ve karşısında ne olduğunu yaz","Yakındaki bir yere yol tarif et","Bir soru sor"],starts:["Hello Lucy,","My house is …","Next to … there is …","Opposite … there is …","Go straight on and …","Is there a … near you?"],must:[["\\b(next to|opposite|between|behind|in front of|near)\\b","Yer tarif ettin"],["\\b(turn|go)\\b","Yol tarif ettin"]],sample:"Hello Lucy,\n\nMy house is in a quiet street near the sea. It is between a bank and a small shop. Opposite my house there is a school. There is a nice café near here. Go straight on and turn right at the corner. It is next to the mosque.\n\nIs there a café in your street?\n\nDeniz"},
t:{scene:"Bu kez turistler Mert'e yol soruyor.",r:`The cinema is between the hotel and the bank.|Sinema nerede?|Between the hotel and the bank|Behind the hotel;Opposite the bank
Go straight on and turn right at the park.|Parktan ne yöne dönüyorsun?|Right|Left;Straight on
The library is near, but the museum is far.|Yakın olan ne?|The library|The museum;The market`,l:`m: Excuse me, where is the pharmacy? ~f: It is opposite the church.|Eczane nerede?|Kilisenin karşısında|Kilisenin yanında;Parkın arkasında
f: Turn left at the corner.|Köşeden ne yapacaksın?|Sola döneceğim|Sağa döneceğim;Düz gideceğim
m: Is the market far? ~f: No, five minutes.|Pazar uzak mı?|Hayır, yakın|Evet, uzak;Söylenmiyor`,y:`Park nerede?|Where is the park?
Bankadan sola dön.|Turn left at the bank.
Kafe otelin yanında.|The café is next to the hotel.;The cafe is next to the hotel.`,s:`Bankanın yerini sor.|Excuse me, where is the bank?
Dümdüz git de.|Go straight on.
Uzak olup olmadığını sor.|Is it far from here?`}});
