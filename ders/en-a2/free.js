K({k:"free",name:"Hobiler ve spor",story:"Sam'in müzik grubu bir yarışmaya katılıyor ama gitarist hasta. Mert de spor yapmaya karar veriyor, hem de her sporu deneyerek. Hobileri ve ne sıklıkla yaptığını anlatmayı öğreneceksin.",
can:["Kulüp ve etkinlik ilanlarını anlarsın.","Hobiler hakkındaki konuşmayı anlarsın.","Boş zamanında ne yaptığını ve ne sıklıkla yaptığını söylersin.","Arkadaşını bir etkinliğe davet edersin."],
w:`Spor|Mert spor salonunun kapısında, içeri girip girmemeyi düşünüyor.
basketball|basketbol|We play basketball after work.|İşten sonra basketbol oynarız.
volleyball|voleybol|They play volleyball on the beach.|Plajda voleybol oynuyorlar.
swimming pool|yüzme havuzu|The swimming pool opens at seven.|Yüzme havuzu yedide açılıyor.
gym|spor salonu|I go to the gym twice a week.|Haftada iki kez spor salonuna giderim.
team|takım|Our team is really good.|Takımımız gerçekten iyi.
player|oyuncu|There are five players in a team.|Bir takımda beş oyuncu var.
match|maç|The match starts at eight.|Maç sekizde başlıyor.
win|kazanmak|I hope we win tonight.|Umarım bu gece kazanırız.
lose|kaybetmek|I don't like losing.|Kaybetmeyi sevmem.
score|skor, gol atmak|She scored two goals.|İki gol attı.
race|yarış|He came last in the race.|Yarışta sonuncu geldi.

Açık havada|Elif'in bisikleti var, Anna'nın oltası.
cycling|bisiklet sürme|Cycling is good for you.|Bisiklet sürmek sana iyi gelir.
climb|tırmanmak|I would like to climb a mountain.|Bir dağa tırmanmak isterim.
fishing|balık tutma|My father loves fishing.|Babam balık tutmaya bayılır.
skiing|kayak|Skiing is expensive.|Kayak pahalıdır.
throw|atmak, fırlatmak|Throw the ball to me!|Topu bana at!
drop|düşürmek|He dropped the ball.|Topu düşürdü.
hold|tutmak|Hold my bag, please.|Çantamı tut lütfen.
push|itmek|Don't push me!|Beni itme!
pull|çekmek|Pull the door, don't push it.|Kapıyı çek, itme.

Müzik ve sanat|Sam'in odasından üç saattir aynı şarkı geliyor.
guitar|gitar|Sam plays the guitar.|Sam gitar çalar.
piano|piyano|Can you play the piano?|Piyano çalabilir misin?
band|müzik grubu|His band has four members.|Grubunun dört üyesi var.
singer|şarkıcı|The singer has a great voice.|Şarkıcının harika bir sesi var.
concert|konser|The concert was free.|Konser ücretsizdi.
paint|resim yapmak, boyamak|She paints flowers.|Çiçek resimleri yapar.
draw|çizmek|I can't draw at all.|Hiç çizemem.
competition|yarışma|The band won a competition.|Grup bir yarışma kazandı.
popular|popüler|This song is very popular.|Bu şarkı çok popüler.
instead of|yerine|Play the piano instead of the guitar.|Gitar yerine piyano çal.

Evde ve kulüpte|Yağmurlu pazar: oturma odasında satranç turnuvası.
chess|satranç|My grandfather taught me chess.|Satrancı bana dedem öğretti.
programme|program|I saw a good programme on TV.|Televizyonda güzel bir program gördüm.
magazine|dergi|She reads music magazines.|Müzik dergileri okur.
novel|roman|I am reading a long novel.|Uzun bir roman okuyorum.
story|hikâye|Tell me the story.|Bana hikâyeyi anlat.
collect|biriktirmek, toplamak|He collects old stamps.|Eski pullar biriktirir.
member|üye|Are you a member of the club?|Kulübün üyesi misin?
club|kulüp|The club meets on Friday.|Kulüp cuma günü toplanıyor.
especially|özellikle|I like sport, especially tennis.|Sporu severim, özellikle tenisi.`,
g:{title:"I enjoy swimming ve twice a week",scene:"Spor salonundaki form soruyor: neyi seversiniz, ne sıklıkla gelirsiniz?",rules:[
{h:"Sevdiğim işler: like, enjoy, hate + -ing",p:"Like, love, enjoy, hate, don't mind fiillerinden sonra ikinci fiil -ing alır: I enjoy swimming. Would like ise to ister: I would like to swim (yüzmek istiyorum). Be good at sonrasında da -ing gelir: She is good at drawing.",t:[["I love cooking.","","Yemek yapmayı severim."],["He hates losing.","","Kaybetmekten nefret eder."],["She is good at singing.","","Şarkıda iyidir."],["I'd like to go.","to + fiil","Gitmek istiyorum."]],ex:[["Sam enjoys playing the guitar.","Sam gitar çalmaktan keyif alır."],["I am not good at drawing.","Çizimde iyi değilim."]],
gaps:[["I enjoy ___ in the sea.","swimming",["swim","to swim"],"Denizde yüzmekten keyif alırım.","Enjoy + -ing."],["Mert hates ___ early.","getting up",["get up","gets up"],"Mert erken kalkmaktan nefret eder.","Hate + -ing."],["Anna is good at ___ chess.","playing",["play","to play"],"Anna satrançta iyidir.","Good at + -ing."],["I would like ___ your band.","to join",["joining","join"],"Grubuna katılmak istiyorum.","Would like + to."],["Do you like ___ to concerts?","going",["go","goes"],"Konserlere gitmeyi sever misin?","Like + -ing."]]},
{h:"Ne sıklıkla: once a week, every day",p:"How often do you…? sorusuna sayı ile cevap verirsin: once (bir kez), twice (iki kez), three times. Yanına a day, a week, a month gelir ve ifade cümlenin sonundadır: I go to the gym twice a week.",t:[["once a week","","haftada bir"],["twice a month","","ayda iki"],["three times a year","","yılda üç"],["every day","","her gün"]],ex:[["How often do you play tennis?","Ne sıklıkla tenis oynarsın?"],["The band meets three times a week.","Grup haftada üç kez toplanır."]],
gaps:[["How ___ do you go to the gym?","often",["much","many"],"Ne sıklıkla spor salonuna gidersin?","Sıklık sorusu: how often."],["I play chess ___ a week, on Friday.","once",["one","first"],"Haftada bir, cuma günü satranç oynarım.","Bir kez: once."],["We meet twice ___ month.","a",["the","in"],"Ayda iki kez buluşuruz.","Twice a month."],["She swims three ___ a week.","times",["time","often"],"Haftada üç kez yüzer.","Üç ve sonrası: times."],["He goes cycling ___ Sunday.","every",["all","once"],"Her pazar bisiklete biner.","Her pazar: every Sunday."]]}]},
c:{title:"Ne yaparsın?",scene:"Spor salonunda tanıştığın kişiye hobilerini anlatıyorsun.",b:`I enjoy playing the guitar.|Gitar çalmaktan keyif alırım.
How often do you go swimming?|Ne sıklıkla yüzmeye gidersin?
We play basketball twice a week.|Haftada iki kez basketbol oynarız.
She is good at drawing people.|İnsan çizmekte iyidir.
Our team lost the match yesterday.|Takımımız dün maçı kaybetti.
Would you like to join our club?|Kulübümüze katılmak ister misin?`,y:`Yemek yapmayı severim.|I like cooking.;I love cooking.;I enjoy cooking.|like + -ing
Haftada üç kez yüzerim.|I swim three times a week.;I go swimming three times a week.|three times a week
Kaybetmekten nefret ederim.|I hate losing.|hate + -ing
Piyano çalabilir misin?|Can you play the piano?|play the piano`},
r:{title:"Gitarist aranıyor",scene:"Sam'in kütüphane panosuna astığı ilan ve gelen cevap.",intro:"İlanı ve cevabı oku. Grup aradığı kişiyi buldu mu?",gloss:"guitar player=gitar çalan kişi;first prize=birincilik ödülü;to be honest=dürüst olmak gerekirse;drums=davul",text:["Help! Our band needs a guitar player for one month.","We are four friends and we play rock music. On 20 May there is a big competition for new bands, and first prize is five hundred pounds. But our guitar player broke his arm last week. He was skiing!","We practise three times a week: on Monday and Wednesday evening, and on Saturday morning. You don't have to be famous, but you must enjoy playing in front of people. Call Sam.","Hi Sam, I saw your advert at the library. My name is Rita and I am sixty-eight years old. I play the guitar every day, and I was in a band in 1975! To be honest, I can't come on Monday, because I play chess at my club once a week. But I am free on the other days.","I don't like losing, so we must practise hard! Rita"],qs:`Gitarist neden çalamıyor?|He broke his arm.|He is on holiday.;He left the band.|But our guitar player broke his arm last week.
Grup haftada kaç kez çalışıyor?|Three times|Twice;Every day|We practise three times a week
Birincilik ödülü ne?|Money|A guitar;A concert|first prize is five hundred pounds
Rita pazartesi ne yapıyor?|She plays chess.|She plays the guitar.;She goes skiing.|I can't come on Monday, because I play chess
Rita'nın deneyimi var mı?|Yes, she was in a band.|No, she is new.;Yes, she is a teacher.|I was in a band in 1975!`},
l:{title:"Yarışma akşamı",scene:"Sam eve geliyor. Mert kapıda bekliyor.",lines:`Mert m: So? Did you win?|Ee? Kazandınız mı?
Sam m2: No, we didn't. We came second.|Hayır. İkinci olduk.
Mert m: Second! That is wonderful, Sam.|İkinci! Bu harika Sam.
Sam m2: Rita was the star of the evening. Everybody loved her.|Gecenin yıldızı Rita'ydı. Herkes ona bayıldı.
Mert m: What happened with the piano?|Piyanoya ne oldu?
Sam m2: It was too old, so I played the guitar instead of the piano.|Çok eskiydi, ben de piyano yerine gitar çaldım.
Mert m: And the singer?|Ya şarkıcı?
Sam m2: She forgot the words, so she danced!|Sözleri unuttu, o da dans etti!
Mert m: I wanted to come, but I hurt my foot at the gym.|Gelmek istedim ama spor salonunda ayağımı incittim.
Sam m2: Again? How often do you go there?|Yine mi? Oraya ne sıklıkla gidiyorsun?
Mert m: Once a month. That is the problem!|Ayda bir. Sorun da bu!`,qs:`Grup kaçıncı oldu?|Second|First;Last|1
Herkes kimi çok sevdi?|Rita|Sam;The singer|3
Sam ne çaldı?|The guitar|The piano;Nothing|5
Şarkıcı sözleri unutunca ne yaptı?|She danced.|She cried.;She left.|7
Mert spor salonuna ne sıklıkla gidiyor?|Once a month|Once a week;Twice a month|10`},
s:{title:"Kulübe katıl",scene:"Bir spor kulübüne telefon ediyorsun.",rep:`I enjoy playing volleyball.|Voleybol oynamaktan keyif alırım.
How often do you practise?|Ne sıklıkla çalışırsınız?
I go to the gym twice a week.|Haftada iki kez spor salonuna giderim.
I am not very good at skiing.|Kayakta çok iyi değilim.
Would you like to join our team?|Takımımıza katılmak ister misin?`,me:"Sen",other:"Kulüp",g:"m2",role:`Hello, Green Park Sports Club.|Hello, I would like to join a team.|Bir takıma katılmak istediğini söyle.
Great! Which sport do you like?|I enjoy playing basketball.|Basketbol oynamaktan keyif aldığını söyle.
How often do you play?|I play once a week.|Haftada bir oynadığını söyle.
Are you a good player?|I am not bad, but I hate losing!|Fena olmadığını ama kaybetmekten nefret ettiğini söyle.
Ha! Come and try on Friday.|Thank you. What time does it start?|Teşekkür et, kaçta başladığını sor.`,own:["Boş zamanını anlat. Yaklaşık 45 saniye:",["Yapmaktan keyif aldığın iki şey","Ne sıklıkla yaptığın","Kiminle yaptığın","Sevmediğin bir şey","Denemek istediğin bir hobi"],["In my free time I enjoy …","I … twice a week","I usually go with …","I don't like …","I would like to try …"],"In my free time I enjoy cycling and reading novels. I go cycling twice a week, usually with my brother. We ride along the coast and have tea there. I don't like going to the gym because it is boring. I would like to learn the guitar, but I need a good teacher."]},
y:{title:"Arkadaşını davet et",scene:"Cumartesi günü bir etkinlik var ve tek başına gitmek istemiyorsun.",task:"Arkadaşına mesaj yaz. En az 5 cümle, 45 kelime civarı.",points:["Etkinlik ne, ne zaman, nerede","Neden hoşuna gideceği","Nasıl gideceğiniz","Buluşma saati","Bir soru"],starts:["Hi …,","There is a … on Saturday.","I know you like …","We can go by …","Let's meet …","Would you like to …?"],must:[["\\b(like|love|enjoy|hate)\\w* \\w+ing\\b","Like ya da enjoy + -ing kullandın"],["\\?","Soru sordun"]],sample:"Hi Emre,\n\nThere is a free concert in the park on Saturday evening. Three new bands are playing. I know you love listening to rock music, so it is perfect for you! We can go by bike because the park is near my house. Let's meet at six in front of the library.\n\nWould you like to come?\n\nDeniz"},
t:{scene:"Kulüpte yeni üyeler günü.",r:`The chess club meets every Tuesday. On the first Tuesday of the month there is a competition.|Yarışma ne sıklıkla?|Once a month|Every week;Twice a month
Nora enjoys watching basketball, but she doesn't like playing it.|Nora ne yapmayı seviyor?|Watching basketball|Playing basketball;Playing chess
The swimming pool is closed today. Members can use the gym for free.|Üyeler bugün ne yapabilir?|Use the gym|Swim;Go to a concert`,l:`f: Did your team win? ~m: No, we lost three two.|Takım ne yaptı?|Kaybetti|Kazandı;Oynamadı
m: How often do you paint? ~f: Only at the weekend.|Kadın ne zaman resim yapıyor?|Hafta sonu|Her gün;Ayda bir
f: Can you play the guitar? ~m: No, but I play the piano a little.|Adam ne çalıyor?|Piyano|Gitar;Hiçbir şey`,y:`Ne sıklıkla yüzersin?|How often do you swim?;How often do you go swimming?
Dans etmekten keyif alırım.|I enjoy dancing.
Haftada iki kez tenis oynarız.|We play tennis twice a week.`,s:`Yemek yapmaktan keyif aldığını söyle.|I enjoy cooking.
Haftada bir yüzdüğünü söyle.|I go swimming once a week.
Kulübe katılmak istediğini söyle.|I would like to join the club.`}});
