K({k:"town",name:"Şehir ve yol tarifi",story:"Mert'in anne ve babası Londra'ya geliyor. Mert işteyken şehri kendileri gezecek. Ayrıntılı yol tarif etmeyi ve kibarca soru sormayı öğreneceksin.",
can:["Bir gezi planını ve yol tarifini haritada takip edersin.","Telefonda verilen yol tarifini anlarsın.","Ayrıntılı yol tarif eder, kibarca yardım istersin.","Bir turiste şehrini öneren mesaj yazarsın."],
w:`Sokakta|Mert annesine haritada yolu gösteriyor.
area|bölge, semt|This is a quiet area.|Burası sakin bir semt.
crossroads|dört yol ağzı|Stop at the crossroads.|Dört yol ağzında dur.
traffic lights|trafik ışıkları|Turn left at the traffic lights.|Trafik ışıklarından sola dön.
roundabout|göbekli kavşak|There is a roundabout near the bridge.|Köprünün yakınında göbekli kavşak var.
pavement|kaldırım|Don't cycle on the pavement.|Kaldırımda bisiklet sürme.
sign|tabela, işaret|Follow the signs.|Tabelaları takip et.
follow|takip etmek|Follow this road for five minutes.|Bu yolu beş dakika takip et.
car park|otopark|The car park is full.|Otopark dolu.
petrol station|benzin istasyonu|Is there a petrol station near here?|Yakında benzin istasyonu var mı?
police station|karakol|The police station is on the left.|Karakol solda.

Gezilecek yerler|Annesinin listesi epey uzun.
theatre|tiyatro|We went to the theatre last night.|Dün gece tiyatroya gittik.
gallery|galeri|The gallery is free on Sunday.|Galeri pazar günü ücretsiz.
castle|kale, şato|The castle is eight hundred years old.|Kale sekiz yüz yıllık.
palace|saray|The king lives in this palace.|Kral bu sarayda yaşıyor.
tower|kule|You can see the city from the tower.|Kuleden şehri görebilirsin.
stadium|stadyum|The stadium holds fifty thousand people.|Stadyum elli bin kişi alıyor.
zoo|hayvanat bahçesi|Filip loves the zoo.|Filip hayvanat bahçesini çok sever.
shopping centre|alışveriş merkezi|The shopping centre closes at nine.|Alışveriş merkezi dokuzda kapanıyor.
department store|büyük mağaza|She works in a department store.|Büyük bir mağazada çalışıyor.
famous|ünlü|It is a famous building.|Ünlü bir bina.
crowded|kalabalık|The museum was very crowded.|Müze çok kalabalıktı.

Yön kelimeleri|Annesi telefonda, Mert yönlendiriyor.
along|boyunca|Walk along the river.|Nehir boyunca yürü.
across|karşıya, karşıdan karşıya|Go across the bridge.|Köprüden karşıya geç.
through|içinden|Walk through the park.|Parkın içinden yürü.
towards|-e doğru|Go towards the station.|İstasyona doğru git.
go past|önünden geçmek|Go past the cinema.|Sinemanın önünden geç.
into|içine|He went into the shop.|Dükkâna girdi.
out of|dışına, -den dışarı|She came out of the hotel.|Otelden çıktı.
over|üzerinden|The bus goes over the bridge.|Otobüs köprünün üzerinden geçer.
around|etrafında|Walk around the lake.|Gölün etrafında yürü.
above|üstünde, yukarısında|Our flat is above a bakery.|Dairemiz fırının üstünde.
below|altında, aşağısında|The river is below the castle.|Nehir kalenin aşağısında.

Şehri anlat|Babası gördüklerini not ediyor.
nearby|yakında(ki)|We had lunch in a nearby café.|Yakındaki bir kafede öğle yemeği yedik.
local|yerel|Try the local food.|Yerel yemekleri dene.
outside|dışarıda|Wait outside, please.|Dışarıda bekleyin lütfen.
inside|içeride|It is warmer inside.|İçerisi daha sıcak.
narrow|dar|The streets are narrow.|Sokaklar dar.
huge|kocaman|London is huge!|Londra kocaman!
high|yüksek|The tower is very high.|Kule çok yüksek.
somewhere|bir yerde|I left my bag somewhere.|Çantamı bir yerde bıraktım.
describe|tarif etmek|Can you describe the building?|Binayı tarif eder misin?`,
g:{title:"along, across, through ve Could you tell me…?",scene:"Annesi kaybolmamak için doğru kelimeyi seçmeli.",rules:[
{h:"Yolda hareket: along, across, through, past",p:"Bu kelimeler hareketin yolunu gösterir: along the river (boyunca), across the bridge (karşıya), through the park (içinden), past the bank (önünden geçip). Into içine, out of dışına demektir.",t:[["along the street","","sokak boyunca"],["across the road","","yolun karşısına"],["through the park","","parkın içinden"],["past the church","","kilisenin önünden"]],ex:[["Go along this street and across the bridge.","Bu sokak boyunca git, köprüden karşıya geç."],["Walk past the theatre.","Tiyatronun önünden geç."]],
gaps:[["Walk ___ the park. It is quicker.","through",["across from","over"],"Parkın içinden yürü. Daha hızlı.","İçinden = through."],["Be careful when you go ___ the road.","across",["along","into"],"Yolun karşısına geçerken dikkat et.","Karşıya = across."],["We walked ___ the river for an hour.","along",["into","through"],"Bir saat nehir boyunca yürüdük.","Boyunca = along."],["Go ___ the police station. The gallery is next.","past",["out","above"],"Karakolun önünden geç. Sonra galeri var.","Önünden geçip = past."],["He came ___ of the shop with two bags.","out",["into","from"],"Dükkândan iki çantayla çıktı.","-den dışarı = out of."]]},
{h:"Kibar soru: Could you tell me…?",p:"Yabancıya sorarken Could you tell me ile başlamak kibardır. Ardından soru düz cümle sırasına döner: Where is the zoo? → Could you tell me where the zoo is?",t:[["Where is it?","","Nerede?"],["Could you tell me where it is?","","Nerede olduğunu söyler misiniz?"],["Could you help me?","","Yardım eder misiniz?"]],ex:[["Could you tell me where the station is?","İstasyonun nerede olduğunu söyler misiniz?"],["Could you show me on the map?","Haritada gösterir misiniz?"]],
gaps:[["___ you tell me the time, please?","Could",["Do","Are"],"Saati söyler misiniz lütfen?","Kibar rica: Could you."],["Could you tell me where the palace ___?","is",["does","are"],"Sarayın nerede olduğunu söyler misiniz?","Düz cümle sırası: the palace is."],["Could you ___ me on the map?","show",["showing","to show"],"Haritada gösterir misiniz?","Could'dan sonra yalın fiil."],["Excuse me, could you tell me ___ the shop closes?","when",["what","who"],"Dükkânın ne zaman kapandığını söyler misiniz?","Ne zaman = when."]]}]},
c:{title:"Kaybolmadan git",scene:"Mert annesinin defterine yolu yazıyor.",b:`Walk through the park.|Parkın içinden yürü.
Go across the bridge.|Köprüden karşıya geç.
Turn left at the traffic lights.|Trafik ışıklarından sola dön.
Could you tell me where the castle is?|Kalenin nerede olduğunu söyler misiniz?
Follow the signs to the station.|İstasyon tabelalarını takip et.
The gallery is above the bookshop.|Galeri kitapçının üstünde.`,y:`Nehir boyunca yürü.|Walk along the river.;Go along the river.|boyunca = along
Tiyatronun önünden geç.|Go past the theatre.;Walk past the theatre.|önünden = past
Bana yardım eder misiniz?|Could you help me?;Could you help me, please?|kibar: Could you
Müze çok kalabalıktı.|The museum was very crowded.|was + sıfat`},
r:{title:"Annem için plan",scene:"Mert, annesi ve babası için bir günlük plan yazıyor.",intro:"Planı okurken gittikleri yolu kafanda çiz.",gloss:"start=başlamak;view=manzara;on foot=yürüyerek;floor=kat;in front of=önünde",text:["Dear Mum and Dad,","I have to work until four, but here is a plan for you. Everything is on foot!","Start at my house. Go along Green Street, past the police station, and turn right at the traffic lights. Walk through the park. It is beautiful in the morning, and there is a small zoo inside.","When you come out of the park, go across the bridge. The famous palace is on your left. It is always crowded, so go early. From there, follow the signs to the old tower. It is high, but the view is wonderful. Dad, there are three hundred stairs!","For lunch, try the local food in the market behind the tower. After that you can visit the gallery or the shopping centre nearby.","We can meet at five in front of the theatre. If you get lost, don't call me, ask someone! Say: “Could you tell me where the theatre is?”","Mert"],qs:`Trafik ışıklarından ne yöne dönecekler?|Right|Left;Straight on|turn right at the traffic lights
Hayvanat bahçesi nerede?|Inside the park|Behind the tower;Across the bridge|there is a small zoo inside
Köprüden geçince solda ne var?|The palace|The tower;The gallery|The famous palace is on your left.
Kulede kaç basamak var?|Three hundred|Three thousand;Thirty|there are three hundred stairs!
Nerede buluşacaklar?|In front of the theatre|In the market;At Mert's house|We can meet at five in front of the theatre.`},
l:{title:"Neredesiniz?",scene:"Saat beş buçuk, Mert tiyatronun önünde bekliyor.",lines:`Mert m: Mum? Where are you? It's half past five!|Anne? Neredesiniz? Saat beş buçuk!
Mother f2: We are lost! Your father didn't want to ask anyone.|Kaybolduk! Baban kimseye sormak istemedi.
Mert m: What can you see?|Ne görüyorsunuz?
Mother f2: There is a huge roundabout and a petrol station.|Kocaman bir göbekli kavşak ve benzin istasyonu var.
Mert m: OK. Is there a stadium across the road?|Tamam. Yolun karşısında stadyum var mı?
Mother f2: Yes, I can see it.|Evet, görüyorum.
Mert m: Go past the stadium and walk towards the river.|Stadyumun önünden geçin, nehre doğru yürüyün.
Mother f2: Past the stadium, towards the river.|Stadyumun önünden, nehre doğru.
Mert m: Then go over the bridge. The theatre is on the corner, opposite a bank.|Sonra köprüden geçin. Tiyatro köşede, bankanın karşısında.
Mother f2: Good. And Mert? Your father wants to say that the tower was too high!|İyi. Bir de Mert, baban kulenin fazla yüksek olduğunu söylemek istiyor!`,qs:`Neden kayboldular?|The father didn't ask anyone.|The map was wrong.;The street was closed.|1
Ne görüyorlar?|A petrol station|A church;A school|3
Yolun karşısında ne var?|A stadium|A palace;A car park|4
Tiyatro nerede?|Opposite a bank|Next to the stadium;Behind the river|8
Babanın şikâyeti ne?|The tower was too high.|The food was bad.;The zoo was closed.|9`},
s:{title:"Turiste yardım et",scene:"Bir turist sokakta sana yol soruyor.",rep:`Could you tell me where the castle is?|Kalenin nerede olduğunu söyler misiniz?
Go along this road.|Bu yol boyunca gidin.
Walk through the park.|Parkın içinden yürüyün.
It is on the corner, next to a bakery.|Köşede, fırının yanında.
You can't miss it.|Gözden kaçırmazsınız.`,me:"Sen",other:"Turist",g:"m2",role:`Excuse me, could you tell me where the gallery is?|Yes, go along this street.|Evet de, bu sokak boyunca gitmesini söyle.
And then?|Turn left at the traffic lights.|Trafik ışıklarından sola dönmesini söyle.
Is it far?|No, it is only ten minutes.|Hayır de, sadece on dakika olduğunu söyle.
Do I have to go across the bridge?|No, walk past the theatre.|Hayır de, tiyatronun önünden geçmesini söyle.
Thank you! Is there a nice café nearby?|Yes, there is one inside the gallery.|Galerinin içinde bir tane olduğunu söyle.`,own:["Yaşadığın şehirde bir yürüyüş yolu tarif et. Yaklaşık 45 saniye:",["Nereden başlandığı","En az üç yön","Yolda ne görüldüğü","Nerede bittiği ve ne yenebileceği"],["Start at …","Go along …","Walk through …","Go past … and across …","You can see …","For lunch, try …"],"Start at the old square in Izmir. Go along the main street and past the mosque. Walk through the market, it is always crowded and noisy. Then go across the road towards the sea. You can see the famous clock tower on your left. For lunch, try the local fish in one of the small restaurants nearby."]},
y:{title:"Şehrimi gez",scene:"İngiliz bir arkadaşın şehrine geliyor ama sen o gün çalışıyorsun.",task:"Arkadaşına bir günlük gezi planı yaz. En az 5 cümle, 45 kelime civarı.",points:["Nereden başlayacağı","Yol tarifi (en az iki yön kelimesi)","Görülecek iki yer","Yemek önerisi","Nerede buluşacağınız ya da bir soru"],starts:["Hi …,","Start at …","Go along … and …","Visit …, it is …","For lunch …","We can meet …"],must:[["\\b(along|across|through|past|towards|over|around|into)\\b","Yön kelimesi kullandın"],["\\b(turn|go|walk|follow|start|visit|try)\\b","Yol tarif ettin"]],sample:"Hi Emma,\n\nI have to work on Friday, but here is a plan. Start at the train station and go along the river. Walk through the old market and visit the castle. It is huge and very famous! For lunch, try the local soup in the café opposite the castle. After that, go across the bridge to the gallery.\n\nCan we meet there at six?\n\nDeniz"},
t:{scene:"Ertesi gün bu kez babası yol tarif ediyor.",r:`Go past the zoo and turn right. The car park is behind the stadium.|Otopark nerede?|Behind the stadium|Next to the zoo;In front of the stadium
The castle is famous, but the local museum is more interesting.|Yazar neyi daha ilginç buluyor?|The museum|The castle;The gallery
We walked around the lake and then went into a small café.|Yürüyüşten sonra nereye gittiler?|Into a café|Around the lake;Into a museum`,l:`f: Could you tell me where the police station is? ~m: Go across the road. It is next to the bank.|Karakol nerede?|Bankanın yanında|Bankanın karşısında;Yolun sonunda
m: Don't go through the park at night. Walk along the street.|Gece nereden yürünmeli?|Sokak boyunca|Parkın içinden;Nehir boyunca
f: The theatre was so crowded that we waited outside.|Nerede beklediler?|Dışarıda|İçeride;Otoparkta`,y:`Köprüden karşıya geç.|Go across the bridge.;Walk across the bridge.
Trafik ışıklarından sağa dön.|Turn right at the traffic lights.
İstasyonun nerede olduğunu söyler misiniz?|Could you tell me where the station is?;Could you tell me where the station is, please?`,s:`Kalenin yerini kibarca sor.|Could you tell me where the castle is?
Parkın içinden yürümesini söyle.|Walk through the park.
Tabelaları takip etmesini söyle.|Follow the signs.`}});
