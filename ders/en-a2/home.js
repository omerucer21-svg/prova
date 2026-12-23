K({k:"home",name:"Ev ve ev işleri",story:"Dört arkadaş daha büyük bir eve taşınıyor. Peki bulaşığı kim yıkayacak? Ev kurallarını konuşmayı öğreneceksin.",
can:["Ev kurallarını ve kiralık ev bilgisini anlarsın.","Ev işi paylaşımı konuşmasını anlarsın.","Ne yapmak zorunda olduğunu söyler, işleri paylaşırsın.","Ev arkadaşına kurallar hakkında not yazarsın."],
w:`Yeni ev|Emlakçı onlara evi gezdiriyor.
rent|kira, kiralamak|The rent is very high.|Kira çok yüksek.
move house|taşınmak|We are moving house on Saturday.|Cumartesi taşınıyoruz.
address|adres|What is your new address?|Yeni adresin ne?
view|manzara|The flat has a great view.|Dairenin harika bir manzarası var.
balcony|balkon|We have breakfast on the balcony.|Kahvaltıyı balkonda yaparız.
roof|çatı|There is a bird on the roof.|Çatıda bir kuş var.
garage|garaj|My bike is in the garage.|Bisikletim garajda.
ground floor|zemin kat|The kitchen is on the ground floor.|Mutfak zemin katta.
upstairs|üst katta|My room is upstairs.|Odam üst katta.
downstairs|alt katta|Sam sleeps downstairs.|Sam alt katta uyuyor.
comfortable|rahat|This sofa is really comfortable.|Bu kanepe gerçekten rahat.

Mobilya ve eşya|Kutular açılıyor, her şeye yer lazım.
furniture|mobilya|We need some furniture.|Mobilyaya ihtiyacımız var.
shelf|raf|Put the books on the shelf.|Kitapları rafa koy.
mirror|ayna|There is a mirror in the hall.|Koridorda ayna var.
carpet|halı|The carpet is old and dirty.|Halı eski ve kirli.
curtain|perde|Close the curtains, please.|Perdeleri kapat lütfen.
pillow|yastık|I need two pillows.|İki yastığa ihtiyacım var.
blanket|battaniye|The baby is under a blanket.|Bebek battaniyenin altında.
heating|kalorifer, ısıtma|The heating doesn't work.|Kalorifer çalışmıyor.
cooker|ocak, fırın|The cooker is new.|Ocak yeni.
sink|lavabo, eviye|The sink is full of plates.|Lavabo tabak dolu.
toilet|tuvalet|The toilet is upstairs.|Tuvalet üst katta.

Ev işleri|İlk hafta bitti ve ev savaş alanı gibi.
housework|ev işi|Nobody likes housework.|Kimse ev işini sevmez.
washing-up|bulaşık|I did the washing-up yesterday.|Bulaşığı dün ben yıkadım.
washing machine|çamaşır makinesi|The washing machine is very loud.|Çamaşır makinesi çok ses çıkarıyor.
dishwasher|bulaşık makinesi|We don't have a dishwasher.|Bulaşık makinemiz yok.
iron|ütülemek, ütü|I never iron my T-shirts.|Tişörtlerimi hiç ütülemem.
tidy|toplamak, düzenli|Please tidy your room.|Lütfen odanı topla.
rubbish|çöp|Whose turn is it for the rubbish?|Çöp sırası kimde?
bin|çöp kutusu|The bin is full.|Çöp kutusu dolu.
together|birlikte|We clean the house together.|Evi birlikte temizleriz.
each|her bir|Each person has one job.|Her kişinin bir işi var.

Kurallar|Lucy buzdolabına bir liste asıyor.
nobody|hiç kimse|Nobody cleaned the bathroom.|Banyoyu kimse temizlemedi.
someone|birisi|Someone ate my yoghurt!|Biri yoğurdumu yemiş!
everything|her şey|Everything is in the wrong place.|Her şey yanlış yerde.
nothing|hiçbir şey|There is nothing in the fridge.|Buzdolabında hiçbir şey yok.
keep|tutmak, saklamak|Keep the kitchen clean.|Mutfağı temiz tutun.
loud|yüksek sesli|The music is too loud.|Müzik çok yüksek.
low|alçak, düşük|The table is very low.|Masa çok alçak.
wide|geniş|The bed is two metres wide.|Yatak iki metre genişliğinde.`,
g:{title:"have to / don't have to ve mine, yours",scene:"Lucy'nin listesi: kim neyi yapmak zorunda?",rules:[
{h:"Zorunluluk: have to, don't have to",p:"Yapmak zorunda olduğun işi have to ile söylersin, he ve she ile has to olur. Don't have to yasak değildir, “gerek yok” demektir.",t:[["I have to clean.","","Temizlemek zorundayım."],["She has to work.","","Çalışmak zorunda."],["You don't have to come.","","Gelmene gerek yok."],["Do I have to pay?","","Ödemek zorunda mıyım?"]],ex:[["Sam has to do the washing-up today.","Sam bugün bulaşığı yıkamak zorunda."],["You don't have to iron that.","Onu ütülemene gerek yok."]],
gaps:[["We ___ to pay the rent on Monday.","have",["has","must"],"Kirayı pazartesi ödemek zorundayız.","We ile have to."],["Lucy ___ to get up at five.","has",["have","having"],"Lucy beşte kalkmak zorunda.","Lucy = she: has to."],["It's Sunday. You ___ have to work.","don't",["doesn't","not"],"Bugün pazar. Çalışmana gerek yok.","Gerek yok: don't have to."],["___ I have to iron this shirt?","Do",["Have","Am"],"Bu gömleği ütülemek zorunda mıyım?","Soru Do ile kurulur."],["Daniel ___ have to cook tonight. We ordered pizza.","doesn't",["don't","hasn't"],"Daniel bu akşam yemek yapmak zorunda değil. Pizza söyledik.","He ile doesn't have to."]]},
{h:"Benimki, seninki: mine, yours",p:"İsmi yeniden söylemek istemezsen my yerine mine, your yerine yours dersin. Ardından isim gelmez: This cup is mine. Kimin olduğunu Whose ile sorarsın.",t:[["my → mine","your → yours","benimki, seninki"],["his → his","her → hers","onunki"],["our → ours","their → theirs","bizimki, onlarınki"],["Whose is this?","","Bu kimin?"]],ex:[["This pillow is mine and that one is yours.","Bu yastık benim, şu senin."],["Whose shoes are these?","Bu ayakkabılar kimin?"]],
gaps:[["That yoghurt is ___! Don't eat it.","mine",["my","me"],"O yoğurt benim! Yeme.","Ardından isim yok: mine."],["Is this blanket ___?","yours",["your","you"],"Bu battaniye senin mi?","Ardından isim yok: yours."],["___ turn is it?","Whose",["Who's","Who"],"Sıra kimde?","Kimin = whose."],["My room is upstairs. ___ is downstairs.","Hers",["Her","She"],"Benim odam üst katta. Onunki alt katta.","Onunki (kadın) = hers."]]}]},
c:{title:"İş bölümü",scene:"Dört kişi, bir mutfak, bir liste.",b:`I have to do the washing-up today.|Bugün bulaşığı yıkamak zorundayım.
You don't have to iron your jeans.|Kotunu ütülemene gerek yok.
Someone has to take out the rubbish.|Birinin çöpü çıkarması gerekiyor.
This shelf is mine.|Bu raf benim.
Whose shoes are these?|Bu ayakkabılar kimin?
The new flat has a great view.|Yeni dairenin harika bir manzarası var.`,y:`Kirayı ödemek zorundayız.|We have to pay the rent.|zorunluluk: have to
Beklemene gerek yok.|You don't have to wait.;You do not have to wait.|gerek yok: don't have to
Bu benim mi, senin mi?|Is this mine or yours?|mine / yours
Mutfağı kim temizledi?|Who cleaned the kitchen?|Who + geçmiş zaman`},
r:{title:"Evin kuralları",scene:"Lucy'nin buzdolabındaki listesi.",intro:"Lucy biraz kızgın. Listeyi oku ve kimin ne yapacağını bul.",gloss:"turn=sıra;after ten=ondan sonra;at least=en az;the owner=ev sahibi;own=kendi",text:["Dear flatmates,","I love our new house, but I don't love the kitchen! Yesterday there was nothing clean, and someone put a wet towel on my bed. So here are some rules.","Washing-up: we have to do our own plates every evening. Daniel cooks for us on Monday, so on Monday he doesn't have to wash anything.","Rubbish: Sam has to take it out on Tuesday, and Mert on Friday. The bin is not a mountain, please don't fill it to the roof!","Bathroom: each person has to clean it once a month. The list is on the door.","Music: it can't be loud after ten. I have to get up at five!","The food on the top shelf is mine. You don't have to ask for the other shelves, but don't touch my yoghurt.","Love, Lucy"],qs:`Lucy'nin yatağında ne vardı?|A wet towel|A dirty plate;A yoghurt|someone put a wet towel on my bed
Pazartesi kim bulaşık yıkamıyor?|Daniel|Sam;Lucy|on Monday he doesn't have to wash anything
Çöpü cuma kim çıkarıyor?|Mert|Sam;Daniel|Sam has to take it out on Tuesday, and Mert on Friday.
Banyo ne sıklıkla temizleniyor?|Each person cleans it once a month.|Every evening;On Tuesday and Friday|each person has to clean it once a month
Müzik neden ondan sonra yüksek olamaz?|Lucy gets up early.|The neighbours are angry.;Sam has exams.|I have to get up at five!`},
l:{title:"Sıra kimde?",scene:"Salı akşamı mutfakta koku var.",lines:`Lucy f: What is that smell?|Bu koku ne?
Mert m: It's the bin. Nobody took out the rubbish.|Çöp kutusu. Kimse çöpü çıkarmamış.
Lucy f: Whose turn is it?|Sıra kimde?
Mert m: Not mine. I have to do it on Friday.|Bende değil. Ben cuma çıkarıyorum.
Lucy f: Then it's Sam's turn. Sam!|O zaman Sam'in sırası. Sam!
Sam m2: I can't carry anything! My knee hurts.|Hiçbir şey taşıyamam! Dizim ağrıyor.
Lucy f: You played football yesterday, Sam.|Dün futbol oynadın Sam.
Sam m2: OK, OK. But then I don't have to do the washing-up!|Tamam, tamam. Ama o zaman bulaşık yıkamak zorunda değilim!
Mert m: You do it, and I'll wash your plate tonight.|Sen çöpü çıkar, bu akşam tabağını ben yıkarım.
Lucy f: Thank you, Mert. At least someone is an adult here.|Teşekkürler Mert. Burada en azından bir yetişkin var.`,qs:`Koku nereden geliyor?|From the bin|From the fridge;From the sink|1
Bugün çöp sırası kimde?|Sam|Mert;Lucy|4
Sam neden taşıyamayacağını söylüyor?|His knee hurts.|He is tired.;The bin is too heavy.|5
Lucy Sam'e neyi hatırlatıyor?|He played football yesterday.|He has an exam.;He broke a plate.|6
Mert ne yapacak?|Wash Sam's plate|Take out the rubbish;Clean the bathroom|8`},
s:{title:"İşleri paylaş",scene:"Yeni ev arkadaşınla iş bölümü yapıyorsun.",rep:`I have to clean the kitchen.|Mutfağı temizlemek zorundayım.
You don't have to do it today.|Bugün yapmana gerek yok.
Whose turn is it?|Sıra kimde?
This towel is mine.|Bu havlu benim.
The music is too loud.|Müzik çok yüksek.`,me:"Sen",other:"Lucy",role:`We have to clean the house today.|I can clean the bathroom.|Banyoyu temizleyebileceğini söyle.
Great. Who can do the washing-up?|It is Sam's turn.|Sıranın Sam'de olduğunu söyle.
And the rubbish?|I have to take it out on Friday.|Cuma günü senin çıkarman gerektiğini söyle.
Is this blanket yours?|No, it isn't mine.|Hayır de, senin olmadığını söyle.
Do we have to iron the curtains?|No, we don't have to iron them.|Hayır de, ütülemeye gerek olmadığını söyle.`,own:["Evinde kimin ne iş yaptığını anlat. Yaklaşık 45 saniye:",["Senin yapmak zorunda olduğun iki iş","Başka birinin yaptığı bir iş","Yapmana gerek olmayan bir iş","En sevmediğin iş"],["At home I have to …","My … has to …","I don't have to …","The worst job is …","We … together."],"At home I have to do the washing-up and tidy my room. My brother has to take out the rubbish every evening. My father cooks, so I don't have to cook. The worst job is ironing because it is boring. On Sunday we clean the living room together."]},
y:{title:"Ev arkadaşına not",scene:"Tatile çıkıyorsun, evde ev arkadaşın kalıyor. Ona not bırak.",task:"Bir not yaz. En az 5 cümle, 45 kelime civarı.",points:["Ne zaman döneceğin","Yapmak zorunda olduğu iki iş","Yapmasına gerek olmayan bir iş","Kullanabileceği bir şeyin","Bir soru ya da rica"],starts:["Hi …,","I am coming back on …","You have to …","You don't have to …","You can use my …","Can you …?"],must:[["\\b(have|has) to\\b","have to kullandın"],["\\bdon't have to\\b|\\bdo not have to\\b|\\bdoesn't have to\\b","Neye gerek olmadığını yazdın"]],sample:"Hi Lara,\n\nI am coming back on Sunday evening. You have to take out the rubbish on Tuesday and pay the rent on Friday. You don't have to clean my room. The food in the fridge is mine, but you can eat everything! The heating is quite old, so it is slow in the morning.\n\nCan you look after my plants, please?\n\nDeniz"},
t:{scene:"Bir hafta sonra ev artık düzenli.",r:`Mert has to work on Saturday, but he doesn't have to get up early.|Cumartesi Mert ne yapmak zorunda değil?|Get up early|Work;Clean
The room upstairs has a better view, but the rent is higher.|Üst kattaki odanın kötü yanı ne?|The rent|The view;The noise
These pillows are ours, but the blanket is theirs.|Battaniye kimin?|Theirs|Ours;Mine`,l:`f: Whose keys are these? ~m: They are Daniel's. Mine are in my pocket.|Anahtarlar kimin?|Daniel'in|Adamın;Kadının
m: Do we have to pay today? ~f: No, we can pay on Monday.|Ne zaman ödeyebilirler?|Pazartesi|Bugün;Cuma
f: The heating doesn't work. Someone has to call the owner.|Sorun ne?|Kalorifer çalışmıyor|Kapı açılmıyor;Su yok`,y:`Çalışmak zorundayım.|I have to work.
Ütülemene gerek yok.|You don't have to iron it.;You don't have to iron.;You do not have to iron it.
Bu kimin?|Whose is this?;Whose is it?`,s:`Sıranın kimde olduğunu sor.|Whose turn is it?
Yarın erken kalkmak zorunda olduğunu söyle.|I have to get up early tomorrow.
Beklemesine gerek olmadığını söyle.|You don't have to wait.`}});
