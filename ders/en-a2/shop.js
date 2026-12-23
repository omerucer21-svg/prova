K({k:"shop",name:"Alışveriş ve hizmetler",story:"Düğüne iki hafta var ve hediye yok. Mert, Anna ve Sam bir cumartesi günü bütün dükkânları geziyor. Seçim yapmayı, iade etmeyi ve kargo göndermeyi öğreneceksin.",
can:["İndirim ilanını ve iade kurallarını anlarsın.","Mağazadaki konuşmayı anlarsın.","Bir ürünü iade eder, neyin uymadığını söylersin.","Mağazaya şikâyet e-postası yazarsın."],
w:`Dükkânlar|Cumartesi sabahı, liste uzun, zaman kısa.
bakery|fırın|The bakery opens at six.|Fırın altıda açılıyor.
butcher's|kasap|I bought the meat at the butcher's.|Eti kasaptan aldım.
bookshop|kitapçı|There is a café in the bookshop.|Kitapçının içinde kafe var.
hairdresser|kuaför, berber|I am going to the hairdresser.|Kuaföre gidiyorum.
trolley|alışveriş arabası|Can you push the trolley?|Alışveriş arabasını iter misin?
basket|sepet|There are two eggs in the basket.|Sepette iki yumurta var.
queue|kuyruk, sıra|There is a long queue at the bakery.|Fırında uzun bir kuyruk var.
service|hizmet|The service was slow.|Hizmet yavaştı.
pick up|gidip almak|I have to pick up my suit.|Takımımı almam gerekiyor.

Para|Anna hesap tutuyor: kişi başı otuz sterlin.
discount|indirim|Students get a discount.|Öğrencilere indirim var.
special offer|kampanya|There is a special offer on glasses.|Bardaklarda kampanya var.
coin|bozuk para|I need a coin for the trolley.|Araba için bozuk paraya ihtiyacım var.
credit card|kredi kartı|Can I pay by credit card?|Kredi kartıyla ödeyebilir miyim?
cash machine|bankamatik|Is there a cash machine near here?|Yakında bankamatik var mı?
wallet|cüzdan|I left my wallet at home.|Cüzdanımı evde bıraktım.
spend|harcamak|We spent too much money.|Çok fazla para harcadık.
save|biriktirmek|I am saving money for a car.|Araba için para biriktiriyorum.
borrow|ödünç almak|Can I borrow ten pounds?|On sterlin ödünç alabilir miyim?
lend|ödünç vermek|Sam never lends money.|Sam asla ödünç para vermez.
steal|çalmak (hırsızlık)|Someone stole my bag.|Biri çantamı çaldı.

Hediye|Mağazada iki yüz lamba var, hepsi de çirkin.
present|hediye|We need a wedding present.|Düğün hediyesine ihtiyacımız var.
choice|seçim, seçenek|There is a lot of choice here.|Burada çok seçenek var.
take back|iade etmek|I want to take back this lamp.|Bu lambayı iade etmek istiyorum.
sold out|tükendi|The blue ones are sold out.|Mavi olanlar tükendi.
advert|reklam|I saw the advert on the bus.|Reklamı otobüste gördüm.
repair|tamir etmek|Can you repair this watch?|Bu saati tamir edebilir misiniz?
touch|dokunmak|Please don't touch the glass.|Lütfen cama dokunmayın.
tiny|minicik|This cup is tiny!|Bu fincan minicik!
unusual|alışılmadık|It is an unusual present.|Alışılmadık bir hediye.

Postanede|Hediyeyi Daniel'in haberi olmadan göndermek lazım.
post|postalamak|I posted the letter yesterday.|Mektubu dün postaladım.
parcel|koli, paket|This parcel is very heavy.|Bu koli çok ağır.
stamp|pul|Two stamps, please.|İki pul lütfen.
envelope|zarf|Write the address on the envelope.|Adresi zarfın üstüne yaz.
such|öyle, böyle|It was such a nice shop!|Öyle güzel bir dükkândı ki!
actually|aslında|Actually, I prefer the red one.|Aslında kırmızı olanı tercih ederim.
perhaps|belki|Perhaps it is too big.|Belki fazla büyüktür.`,
g:{title:"too big, not big enough ve this one",scene:"Mert üçüncü mağazada, elinde beşinci lamba.",rules:[
{h:"Fazla ve yeterli: too, enough",p:"Too sıfatın önüne gelir ve sorun anlatır: It is too expensive (fazla pahalı). Enough sıfattan sonra, ismin önünde durur: It isn't big enough. We don't have enough money. Very sorun anlatmaz: very big (çok büyük).",t:[["too small","","fazla küçük"],["not big enough","sıfat + enough","yeterince büyük değil"],["enough money","enough + isim","yeterince para"],["too many people","","fazla insan"]],ex:[["These shoes are too small for me.","Bu ayakkabılar bana fazla küçük."],["This table isn't strong enough.","Bu masa yeterince sağlam değil."]],
gaps:[["I can't buy it. It is ___ expensive.","too",["enough","many"],"Alamam. Fazla pahalı.","Sorun var: too + sıfat."],["This bag isn't big ___.","enough",["too","very"],"Bu çanta yeterince büyük değil.","Enough sıfattan sonra."],["We don't have ___ money.","enough",["too","too many"],"Yeterince paramız yok.","Enough + isim."],["There are too ___ people in the shop.","many",["much","enough"],"Dükkânda fazla insan var.","Sayılan isim: too many."],["You spend too ___ money.","much",["many","enough"],"Fazla para harcıyorsun.","Para sayılmaz: too much."]]},
{h:"Hangisi: this one, the red ones",p:"Aynı ismi tekrar söylemek yerine tekil için one, çoğul için ones denir: I like the blue one. How much are these ones? Sorusu Which one? olur.",t:[["Which one?","","Hangisi?"],["this one / that one","","bu / şu"],["a bigger one","","daha büyük bir tane"],["the black ones","çoğul","siyah olanlar"]],ex:[["I don't like this lamp. Can I see that one?","Bu lambayı sevmedim. Şunu görebilir miyim?"],["The green cups are nicer than the white ones.","Yeşil fincanlar beyaz olanlardan daha güzel."]],
gaps:[["This shirt is too big. Do you have a smaller ___?","one",["ones","it"],"Bu gömlek fazla büyük. Daha küçüğü var mı?","Tekil: one."],["I like these shoes, but the black ___ are cheaper.","ones",["one","shoe"],"Bu ayakkabıları sevdim ama siyahlar daha ucuz.","Çoğul: ones."],["___ one do you want, the red or the blue?","Which",["Who","How"],"Hangisini istiyorsun, kırmızı mı mavi mi?","Seçim: Which one."],["My phone is old. I need a new ___.","one",["ones","phones"],"Telefonum eski. Yenisine ihtiyacım var.","a new one."]]}]},
c:{title:"Mağazada",scene:"Satış elemanı sabırla bekliyor.",b:`This jacket is too small for me.|Bu ceket bana fazla küçük.
Do you have a bigger one?|Daha büyüğü var mı?
I want to take back this lamp.|Bu lambayı iade etmek istiyorum.
We don't have enough money.|Yeterince paramız yok.
Can I borrow ten pounds?|On sterlin ödünç alabilir miyim?
The blue ones are sold out.|Mavi olanlar tükendi.`,y:`Fazla pahalı.|It is too expensive.;It's too expensive.|too + sıfat
Kredi kartıyla ödeyebilir miyim?|Can I pay by credit card?;Can I pay with a credit card?|pay by credit card
Yeterince büyük değil.|It isn't big enough.;It is not big enough.;It's not big enough.|big enough
Hangisini istiyorsun?|Which one do you want?;Which one would you like?|Which one`},
r:{title:"Hediye avı",scene:"Anna günlüğüne o cumartesiyi yazıyor.",intro:"Üç arkadaş neyi, neden alamadı? Sonunda ne aldılar?",gloss:"by hand=elle;whole=bütün;the last one=sonuncusu;coffee machine=kahve makinesi",text:["Saturday: we needed a wedding present for Lucy and Daniel. We had ninety pounds, three people and three different ideas.","First we went to the big shop in the centre. I found some lovely glasses, but they were sold out. There was only one, and nobody gives one glass as a present! Mert wanted a coffee machine, but it was too expensive. Sam chose a huge green lamp. We said no. He said we were rude.","At two we were tired and hungry, so we went to a bakery. There was an old recipe book in the window, and I had an idea. Daniel is a chef! We asked the owner about it. It was from 1920, and someone wrote it by hand.","“It isn't cheap,” she said, “but there is a special offer for weddings.” We paid eighty-five pounds and spent the last five on cake.","Then Mert left the book on the bus. But that is another story!"],qs:`Bardakları neden almadılar?|They were sold out.|They were too expensive.;They were ugly.|I found some lovely glasses, but they were sold out.
Kahve makinesinin sorunu neydi?|The price|The colour;The size|Mert wanted a coffee machine, but it was too expensive.
Kitabı nerede gördüler?|In a bakery|In a bookshop;On the bus|we went to a bakery. There was an old recipe book in the window
Kitap neden Daniel için iyi?|He is a chef.|He is old.;He likes history.|Daniel is a chef!
Kalan beş sterlinle ne aldılar?|Cake|A bus ticket;A lamp|spent the last five on cake`},
l:{title:"Kayıp paket",scene:"Mert otobüs şirketinin kayıp eşya bürosunda.",lines:`Woman f2: Good morning. How can I help you?|Günaydın. Nasıl yardımcı olabilirim?
Mert m: I left a parcel on the bus on Saturday.|Cumartesi günü otobüste bir paket unuttum.
Woman f2: Which bus was it?|Hangi otobüstü?
Mert m: Number nineteen, at about four o'clock.|On dokuz numara, saat dört civarı.
Woman f2: We have two parcels from that bus. This big one, and that small one.|O otobüsten iki paket var. Bu büyük olan ve şu küçük olan.
Mert m: The big one is too heavy. Can I see the small one?|Büyük olan fazla ağır. Küçüğü görebilir miyim?
Woman f2: First, what is in it?|Önce söyleyin, içinde ne var?
Mert m: An old recipe book. It is a wedding present.|Eski bir tarif kitabı. Düğün hediyesi.
Woman f2: Yes, here it is. A driver found it. That is three pounds, please.|Evet, işte burada. Bir şoför buldu. Üç sterlin lütfen.
Mert m: Oh no. I only have my card.|Olamaz. Yanımda sadece kartım var.
Woman f2: I'm sorry, we only take coins. There is a cash machine outside.|Üzgünüm, sadece bozuk para alıyoruz. Dışarıda bankamatik var.
Mert m: Thank you! Please don't lend it to anyone!|Teşekkürler! Lütfen onu kimseye vermeyin!`,qs:`Paket hangi otobüste kaldı?|Nineteen|Ninety;Four|3
Mert'in paketi hangisi?|The small one|The big one;The heavy one|5
Paketin içinde ne var?|A book|A lamp;Glasses|7
Paketi kim buldu?|A driver|A passenger;The woman|8
Mert'in şimdiki sorunu ne?|He has no coins.|The bus is late.;The parcel is lost.|9`},
s:{title:"İade etmek istiyorum",scene:"Dün aldığın kazak sana uymadı.",rep:`It is too big for me.|Bana fazla büyük.
Do you have a smaller one?|Daha küçüğü var mı?
I would like to take this back.|Bunu iade etmek istiyorum.
It isn't warm enough.|Yeterince sıcak tutmuyor.
Can I pay by credit card?|Kredi kartıyla ödeyebilir miyim?`,me:"Müşteri",other:"Satıcı",role:`Hello, can I help you?|Yes, I would like to take back this sweater.|Bu kazağı iade etmek istediğini söyle.
What is the problem?|It is too small for me.|Sana fazla küçük olduğunu söyle.
Would you like a bigger one?|Yes, please. Do you have a blue one?|Evet de, mavisi var mı diye sor.
I'm afraid the blue ones are sold out.|OK. Can I have my money back?|Tamam de, paranı geri alıp alamayacağını sor.
Of course. Do you have the receipt?|Yes, here you are.|Evet de ve uzat.`,own:["Son aldığın şeyi anlat. Yaklaşık 45 saniye:",["Ne aldığın ve nereden","Kaç para harcadığın","Neden onu seçtiğin","Bir sorun oldu mu","Alışverişi sevip sevmediğin"],["Last week I bought …","I spent …","I chose it because …","The … was too …","I (don't) like shopping because …"],"Last month I bought a backpack in a small shop near the station. I spent forty pounds. I chose the grey one because the black one was too expensive. At home I saw a problem: it wasn't big enough for my laptop! I took it back and they gave me a bigger one. I like shopping, but I hate waiting in a queue."]},
y:{title:"Mağazaya yaz",scene:"İnternetten aldığın ürün yanlış ya da bozuk geldi.",task:"Mağazaya e-posta yaz. En az 5 cümle, 45 kelime civarı.",points:["Ne aldığın, ne zaman","Sorunun ne olduğu","Ne yapmalarını istediğin","Bir soru"],starts:["Dear Sir or Madam,","Last … I bought …","The parcel arrived …, but …","It is too …","I would like …","Can you …?"],must:[["\\b(bought|ordered|paid|arrived|came)\\b","Ne aldığını geçmiş zamanla yazdın"],["\\b(too|enough)\\b","Sorunu too ya da enough ile anlattın"]],sample:"Dear Sir or Madam,\n\nLast Monday I bought a pair of brown boots from your online shop. The parcel arrived yesterday, but there is a problem. The boots are too small for me, and one of them is dirty. I would like a bigger pair in the same colour.\n\nCan I take them back to your shop in Green Street?\n\nDeniz"},
t:{scene:"Alışveriş merkezinde cumartesi.",r:`Special offer: buy two books and get one free. Only today!|Üç kitap için kaç kitap parası ödersin?|Two|One;Three
Dan's new coat isn't warm enough, so he is going to take it back.|Dan paltoyu neden iade ediyor?|It isn't warm enough.|It is too warm.;It is too big.
You can take back clothes in fourteen days. You must have the receipt.|İade için ne gerekiyor?|The receipt|A credit card;Forty days`,l:`f: Do you like the red shoes? ~m: No, I prefer the black ones.|Adam hangilerini beğendi?|Siyahları|Kırmızıları;Hiçbirini
m: Can I borrow your pen? ~f: Sorry, I need it.|Kadın kalemi verdi mi?|Hayır|Evet;Kalemi yok
f: How much is the parcel to Turkey? ~m2: Fifteen pounds.|Koli ne kadar?|15 sterlin|50 sterlin;5 sterlin`,y:`Bu bana fazla büyük.|This is too big for me.;It is too big for me.;It's too big for me.
Daha ucuzu var mı?|Do you have a cheaper one?;Have you got a cheaper one?
Cüzdanımı kaybettim.|I lost my wallet.;I have lost my wallet.;I've lost my wallet.`,s:`Kredi kartıyla ödeyip ödeyemeyeceğini sor.|Can I pay by credit card?
Ürünün fazla küçük olduğunu söyle.|It is too small for me.
Daha büyüğünü iste.|Do you have a bigger one?`}});
