K({k:"nature",name:"Hava ve doğa",story:"Mert, Anna ve ailesi hafta sonu göl kenarına gidiyor. Hava nasıl olacak? Bu konuda havayı ve doğayı anlatmayı, dün nasıldı demeyi öğreneceksin.",
can:["Hava durumunu ve bir gezi mesajını anlarsın.","Havadan söz eden konuşmayı anlarsın.","Havayı ve gördüklerini anlatırsın.","Gezdiğin yeri anlatan kısa bir kart yazarsın."],
w:`Hava nasıl?|Mert pencereden dışarı bakıyor.
weather|hava durumu|The weather is nice today.|Bugün hava güzel.
sun|güneş|I like the sun.|Güneşi severim.
sunny|güneşli|It is sunny today.|Bugün hava güneşli.
rain|yağmur|I don't like rain.|Yağmuru sevmem.
rainy|yağmurlu|London is often rainy.|Londra sık sık yağmurludur.
wind|rüzgâr|The wind is cold.|Rüzgâr soğuk.
windy|rüzgârlı|It is very windy.|Hava çok rüzgârlı.
cloud|bulut|There is a grey cloud.|Gri bir bulut var.
cloudy|bulutlu|It is cloudy, but it isn't cold.|Hava bulutlu ama soğuk değil.
snow|kar|The snow is white.|Kar beyaz.

Sıcak mı, soğuk mu?|Anna, Filip'e ne giydireceğini düşünüyor.
hot|sıcak|Summer is hot in Turkey.|Türkiye'de yaz sıcaktır.
warm|ılık|It is warm today.|Bugün hava ılık.
cool|serin|The evening is cool.|Akşam serin.
cold|soğuk|It is cold, put on your coat.|Hava soğuk, paltonu giy.
sky|gökyüzü|The sky is blue.|Gökyüzü mavi.
very|çok|It is very hot.|Hava çok sıcak.
because|çünkü|I am happy because it is sunny.|Mutluyum çünkü hava güneşli.
why|neden|Why are you sad?|Neden üzgünsün?
happy|mutlu|Filip is happy.|Filip mutlu.
sad|üzgün|I am sad today.|Bugün üzgünüm.

Doğada|Araba şehirden çıkıyor.
sea|deniz|The sea is warm in summer.|Deniz yazın ılıktır.
beach|plaj|We are at the beach.|Plajdayız.
river|nehir|The river is long.|Nehir uzun.
lake|göl|The lake is beautiful.|Göl çok güzel.
mountain|dağ|There is snow on the mountain.|Dağda kar var.
forest|orman|The forest is quiet.|Orman sessiz.
tree|ağaç|The tree is very tall.|Ağaç çok uzun.
flower|çiçek|The flowers are yellow.|Çiçekler sarı.
grass|çimen|We sit on the grass.|Çimene otururuz.
think|düşünmek, sanmak|I think it is beautiful.|Bence çok güzel.

Hayvanlar|Filip gölün kenarında hayvanları sayıyor.
animal|hayvan|I love animals.|Hayvanları çok severim.
dog|köpek|The dog is friendly.|Köpek cana yakın.
cat|kedi|Our cat is black.|Kedimiz siyah.
bird|kuş|There is a bird in the tree.|Ağaçta bir kuş var.
horse|at|The horse is fast.|At hızlıdır.
cow|inek|The cows are on the grass.|İnekler çimende.
fast|hızlı|My dog is very fast.|Köpeğim çok hızlı.
slow|yavaş|The old horse is slow.|Yaşlı at yavaş.`,
g:{title:"It is sunny ve was / were",scene:"Anna: “Bugün hava nasıl? Dün nasıldı?”",rules:[
{h:"Hava: It is cold",p:"Havayı it is ile anlatırsın: It is sunny. Sıfat isimden önce gelir ve hiç değişmez: a cold day, two cold days.",t:[["It is sunny.","It's sunny.","Hava güneşli."],["a big lake","","büyük bir göl"],["two big lakes","","iki büyük göl"]],ex:[["It is cold and windy.","Hava soğuk ve rüzgârlı."],["It is a beautiful day.","Güzel bir gün."]],
gaps:[["___ is very hot today.","It",["He","There"],"Bugün hava çok sıcak.","Hava için it."],["It is a ___ day.","sunny",["sun","suns"],"Güneşli bir gün.","İsimden önce sıfat gelir: sunny."],["There are two ___ dogs.","black",["blacks","blackes"],"İki siyah köpek var.","Sıfat çoğul olmaz."],["What ___ the weather like?","is",["are","does"],"Hava nasıl?","The weather = it, is."]]},
{h:"Geçmişte: was, were",p:"Dün için am ve is, was olur; are, were olur. Olumsuzu wasn't, weren't. Soruda başa geçer: Was it cold?",t:[["I / he / she / it","was","-dı, -di"],["you / we / they","were","-dı, -di"]],ex:[["Yesterday was cold.","Dün soğuktu."],["Were you at home?","Evde miydin?"]],
gaps:[["Yesterday it ___ rainy.","was",["were","is"],"Dün hava yağmurluydu.","It ile was."],["We ___ at the lake.","were",["was","are"],"Göldeydik.","We ile were."],["___ you happy yesterday?","Were",["Was","Are"],"Dün mutlu muydun?","You ile were, soruda başta."],["The water ___ warm. It was cold!","wasn't",["weren't","isn't"],"Su ılık değildi. Soğuktu!","The water = it, geçmişte wasn't."],["I ___ tired after the trip.","was",["were","am"],"Geziden sonra yorgundum.","I ile was."]]}]},
c:{title:"Bugün ve dün",scene:"Mert göl kenarından annesini arıyor.",b:`It is sunny and warm.|Hava güneşli ve ılık.
The lake is very beautiful.|Göl çok güzel.
Yesterday it was cold.|Dün hava soğuktu.
We were at the beach.|Plajdaydık.
There is a bird in the tree.|Ağaçta bir kuş var.
I am happy because it is sunny.|Mutluyum çünkü hava güneşli.`,y:`Bugün hava çok soğuk.|It is very cold today.;Today it is very cold.|Hava için It is…
Dün hava rüzgârlıydı.|Yesterday it was windy.;It was windy yesterday.|Geçmiş: was
Neden üzgünsün?|Why are you sad?|neden = why
Gökyüzü mavi.|The sky is blue.|The sky is…`},
r:{title:"Gölden bir kart",scene:"Mert, Bursa'daki büyükannesine kart yazıyor.",intro:"Dün ile bugünü ayırarak oku.",gloss:"weekend=hafta sonu;near=yakın;small hotel=küçük otel;in the water=suda;I think=bence",text:["Dear Grandmother,","I am at a lake with Anna and her family. We are in a small hotel near the forest.","Yesterday the weather was very bad. It was rainy and windy, and we were in the hotel all day. Filip was sad.","But today it is sunny! The sky is blue and the mountains are beautiful. There are cows and horses near the lake. Filip is happy because there is a friendly dog here.","The water is cold, so we are on the grass. I think you and Grandfather would love this lake!","Mert"],qs:`Otel nerede?|Near the forest|At the beach;In London|We are in a small hotel near the forest.
Dün hava nasıldı?|Rainy and windy|Sunny and warm;Cold and snowy|It was rainy and windy
Filip dün nasıldı?|Sad|Happy;Tired|Filip was sad.
Filip bugün neden mutlu?|There is a dog.|It is his birthday.;The water is warm.|Filip is happy because there is a friendly dog here.
Neden çimendeler?|The water is cold.|It is windy.;The hotel is full.|The water is cold, so we are on the grass.`},
l:{title:"Göle gidelim mi?",scene:"Cumartesi sabahı. Anna, Mert'i arıyor.",lines:`Anna f: Good morning, Mert! How is the weather in London?|Günaydın Mert! Londra'da hava nasıl?
Mert m: It is cloudy and cool. Where are you?|Bulutlu ve serin. Neredesiniz?
Anna f: We are at the lake. It is very sunny here!|Göldeyiz. Burası çok güneşli!
Mert m: Really? Yesterday it was rainy.|Gerçekten mi? Dün yağmurluydu.
Anna f: Yes, but today the sky is blue. Come here!|Evet ama bugün gökyüzü mavi. Buraya gel!
Mert m: Is the water warm?|Su ılık mı?
Anna f: No, it is very cold. But there are horses.|Hayır, çok soğuk. Ama atlar var.
Mert m: I love horses! Is it windy?|Atlara bayılırım! Rüzgârlı mı?
Anna f: A little. Put on a jumper.|Biraz. Kazak giy.
Mert m: OK. See you in two hours!|Tamam. İki saat sonra görüşürüz!`,qs:`Londra'da hava nasıl?|Cloudy and cool|Sunny and hot;Rainy|1
Anna nerede?|At the lake|At the beach;In London|2
Dün hava nasıldı?|Yağmurluydu|Güneşliydi;Karlıydı|3
Su nasıl?|Very cold|Warm;Hot|6
Mert hangi hayvanları seviyor?|Horses|Dogs;Birds|7`},
s:{title:"Havadan konuş",scene:"İngilizler havadan konuşmayı sever. Durakta biri seninle konuşuyor.",rep:`It is very cold today.|Bugün hava çok soğuk.
Yesterday it was sunny.|Dün hava güneşliydi.
What is the weather like?|Hava nasıl?
I don't like rain.|Yağmuru sevmem.
I think it is beautiful.|Bence çok güzel.`,me:"Sen",other:"Komşu",role:`Good morning! How are you?|I am happy because it is sunny.|Mutlu olduğunu, çünkü havanın güneşli olduğunu söyle.
Yes, but it is windy!|Yesterday it was very cold.|Dün çok soğuk olduğunu söyle.
Is it cold in Turkey now?|Yes, there is snow on the mountains.|Evet de, dağlarda kar olduğunu söyle.
Do you like snow?|No, I like the sun.|Hayır de, güneşi sevdiğini söyle.
Is this your dog?|Yes, he is very friendly.|Evet de, çok cana yakın olduğunu söyle.`,own:["Bugünün ve dünün havasını anlat, sonra sevdiğin bir yeri söyle. Yaklaşık 30 saniye:",["Bugün havanın nasıl olduğu","Dün nasıldı","Sevdiğin bir yer","Orada ne olduğu"],["Today it is …","Yesterday it was …","I like … because …","There is a … there.","I think …"],"Today it is cloudy and cool. Yesterday it was rainy. I like the sea because it is quiet. There is a small beach near my house. There are cats and birds there. I think it is beautiful."]},
y:{title:"Bir kart yaz",scene:"Sevdiğin bir yerdesin. Arkadaşına kart yazıyorsun.",order:["Dear Lucy,","We are at a beautiful lake.","Yesterday it was rainy, but today it is sunny.","There are two black horses near the hotel.","How is the weather in London?","Anna"],task:"Şimdi kendi kartını yaz. En az 5 cümle, 35 kelime civarı.",points:["Selam ver","Nerede olduğunu yaz","Bugün ve dün havanın nasıl olduğunu yaz","Orada ne olduğunu yaz","Bir soru sor"],starts:["Dear …,","I am at …","Today it is …","Yesterday it was …","There are …","How is the weather …?"],must:[["\\b(was|were|wasn't|weren't)\\b","Dünü was / were ile yazdın"],["\\b(sunny|rainy|windy|cloudy|hot|warm|cool|cold|snow)\\b","Havayı yazdın"]],sample:"Dear Anna,\n\nI am at the beach with my family. Today it is sunny and very hot. Yesterday it was windy and we were at home. The sea is blue and warm. There are a lot of people here, and there is a big white dog!\n\nHow is the weather in London?\n\nDeniz"},
t:{scene:"Dönüş yolunda herkes geziyi konuşuyor.",r:`Today it is cloudy, but yesterday it was sunny.|Dün hava nasıldı?|Sunny|Cloudy;Rainy
There are three cows and one horse on the grass.|Kaç at var?|One|Three;Two
Mert is tired because the mountain is high.|Mert nasıl?|Tired|Sad;Ill`,l:`f: Put on your coat. It is very cold.|Hava nasıl?|Soğuk|Sıcak;Yağmurlu
m: Were you at the beach yesterday? ~f: No, I was at home.|Kadın dün neredeydi?|Evde|Plajda;Gölde
f: The forest is quiet, but the beach is noisy.|Sessiz olan neresi?|Orman|Plaj;Göl`,y:`Bugün hava güneşli.|It is sunny today.;Today it is sunny.
Dün hava soğuktu.|Yesterday it was cold.;It was cold yesterday.
Köpek çok hızlı.|The dog is very fast.`,s:`Havanın nasıl olduğunu sor.|What is the weather like?
Bugün çok sıcak olduğunu söyle.|It is very hot today.
Dün hava yağmurluydu de.|Yesterday it was rainy.`}});
