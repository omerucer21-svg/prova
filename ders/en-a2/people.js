K({k:"people",name:"Kişilik ve ilişkiler",story:"Mert yaz tatilinden Londra'ya döndü. Evde yeni biri var: Lucy'nin erkek arkadaşı Daniel. İnsanları kişilikleriyle anlatmayı öğreneceksin.",
can:["Bir kişinin karakterini anlatan mesajı anlarsın.","Tanıdık biri hakkındaki konuşmayı anlarsın.","Birinin nasıl biri olduğunu anlatırsın.","Bir arkadaşını tanıtan mesaj yazarsın."],
w:`Nasıl biri?|Sam, Daniel'i Mert'e anlatıyor.
polite|kibar|Daniel is very polite.|Daniel çok kibar.
rude|kaba|That man was rude to me.|O adam bana kaba davrandı.
funny|komik|Sam tells funny stories.|Sam komik hikâyeler anlatır.
clever|zeki|She is a clever student.|O zeki bir öğrenci.
shy|utangaç|He is shy with new people.|Yeni insanların yanında utangaçtır.
lazy|tembel|My cat is really lazy.|Kedim gerçekten tembel.
hard-working|çalışkan|Lucy is a hard-working nurse.|Lucy çalışkan bir hemşire.
honest|dürüst|I need an honest answer.|Dürüst bir cevaba ihtiyacım var.
serious|ciddi|Why are you so serious today?|Bugün neden bu kadar ciddisin?
calm|sakin|Try to stay calm.|Sakin kalmaya çalış.

İyi yanlar, kötü yanlar|Herkes ev arkadaşlarını tek kelimeyle anlatıyor.
brave|cesur|The little boy was very brave.|Küçük çocuk çok cesurdu.
generous|cömert|My aunt is generous with her money.|Teyzem parası konusunda cömerttir.
selfish|bencil|Don't be selfish, share the cake!|Bencil olma, keki paylaş!
confident|kendine güvenen|I am more confident in English now.|Artık İngilizcede daha özgüvenliyim.
smile|gülümsemek|He always smiles at people.|İnsanlara hep gülümser.
seem|gibi görünmek|She seems nice.|İyi birine benziyor.
become|olmak, dönüşmek|They became good friends.|İyi arkadaş oldular.
believe|inanmak|I don't believe you!|Sana inanmıyorum!
promise|söz vermek|I promise to call you.|Seni arayacağıma söz veriyorum.
share|paylaşmak|We share a flat.|Bir daireyi paylaşıyoruz.

Aile ve arkadaşlar|Mert telefonda akrabalarını anlatıyor.
boyfriend|erkek arkadaş, sevgili|Her boyfriend is a chef.|Erkek arkadaşı aşçı.
girlfriend|kız arkadaş, sevgili|Emre's girlfriend is from Izmir.|Emre'nin kız arkadaşı İzmirli.
partner|partner, hayat arkadaşı|My partner works at night.|Partnerim gece çalışıyor.
couple|çift|They are a happy couple.|Mutlu bir çiftler.
relative|akraba|I have relatives in Germany.|Almanya'da akrabalarım var.
teenager|ergen, genç|My cousin is a teenager.|Kuzenim ergen.
adult|yetişkin|Tickets are ten pounds for adults.|Biletler yetişkinlere on sterlin.
stranger|tanımadık kişi|Don't open the door to strangers.|Tanımadıklarına kapıyı açma.
everyone|herkes|Everyone likes Daniel.|Herkes Daniel'i seviyor.

İlişkiler|Lucy, Daniel'le nasıl tanıştığını anlatıyor.
get married|evlenmek|They want to get married next year.|Gelecek yıl evlenmek istiyorlar.
divorced|boşanmış|His parents are divorced.|Anne babası boşanmış.
get on with|iyi geçinmek|I get on with my brother.|Erkek kardeşimle iyi geçinirim.
argue|tartışmak|We never argue about money.|Para yüzünden hiç tartışmayız.
look after|bakmak, ilgilenmek|I look after Luna on Friday.|Cuma günü Luna'ya bakıyorum.
grow up|büyümek, yetişmek|He grew up in a small village.|Küçük bir köyde büyüdü.
look like|benzemek|You look like your father.|Babana benziyorsun.
both|ikisi de|We both like cooking.|İkimiz de yemek yapmayı severiz.
other|diğer|The other room is empty.|Diğer oda boş.`,
g:{title:"I work / I am working ve What is he like?",scene:"Mert hem Daniel'in işini hem şu an ne yaptığını anlatacak.",rules:[
{h:"Her zaman mı, şu an mı?",p:"Alışkanlık ve genel doğrular için I work, şu anda ya da bu aralar olan iş için I am working. Like, know, want, need, believe gibi fiiller -ing almaz: I know him.",t:[["He cooks every day.","","Her gün yemek yapar."],["He is cooking now.","","Şu an yemek yapıyor."],["I know him.","I'm knowing olmaz","Onu tanıyorum."]],ex:[["Lucy usually works at night, but this week she is working in the morning.","Lucy genellikle gece çalışır ama bu hafta sabah çalışıyor."],["I like Daniel.","Daniel'i seviyorum."]],
gaps:[["Daniel usually ___ dinner on Friday.","cooks",["is cooking","cook"],"Daniel cuma genellikle yemek yapar.","Usually alışkanlık anlatır: cooks."],["Be quiet! The baby ___.","is sleeping",["sleeps","sleep"],"Sessiz ol! Bebek uyuyor.","Şu an oluyor: is sleeping."],["I ___ his name.","don't know",["am not knowing","not know"],"Adını bilmiyorum.","Know -ing almaz."],["This week Sam ___ for his exams.","is studying",["studies","study"],"Sam bu hafta sınavlarına çalışıyor.","Bu aralar olan iş: is studying."],["What ___ you doing?","are",["do","is"],"Ne yapıyorsun?","Şu an: are you doing."]]},
{h:"Nasıl biri, nasıl görünüyor?",p:"What is he like? kişiliği sorar, cevabı sıfattır: He is kind. What does he look like? görünüşü sorar: He is tall. What does he like? ise neyi sevdiğini sorar.",t:[["What is she like?","She is funny.","Nasıl biri?"],["What does she look like?","She has long hair.","Neye benziyor?"],["What does she like?","She likes tea.","Neyi sever?"]],ex:[["What is your new boss like?","Yeni patronun nasıl biri?"],["What does your sister look like?","Kız kardeşin neye benziyor?"]],
gaps:[["What ___ he like? He is very polite.","is",["does","do"],"Nasıl biri? Çok kibar.","Kişilik: What is he like?"],["What does she ___ like? She is tall.","look",["looks","is"],"Neye benziyor? Uzun boylu.","Görünüş: look like."],["What ___ they like? They like football.","do",["are","is"],"Neyi severler? Futbolu severler.","Burada like fiil: What do they like?"],["You ___ like your mother.","look",["are","looking"],"Annene benziyorsun.","Benzemek = look like."]]}]},
c:{title:"Onu anlat",scene:"Annesi Mert'e soruyor: “Bu Daniel nasıl biri?”",b:`What is your new flatmate like?|Yeni ev arkadaşın nasıl biri?
Daniel is calm and very polite.|Daniel sakin ve çok kibar.
He is looking for a new job.|Yeni bir iş arıyor.
I get on with all my relatives.|Bütün akrabalarımla iyi geçinirim.
She looks like her grandmother.|Büyükannesine benziyor.
We share a flat with two friends.|İki arkadaşla bir daireyi paylaşıyoruz.`,y:`Bu hafta çok çalışıyorum.|I am working a lot this week.;This week I am working a lot.;I am working very hard this week.|bu hafta: am working
Kız kardeşin nasıl biri?|What is your sister like?|kişilik: What is … like?
Onlar mutlu bir çift.|They are a happy couple.|a happy couple
Almanya'da büyüdüm.|I grew up in Germany.|grow up → grew up`},
r:{title:"Yeni ev arkadaşımız",scene:"Mert kardeşi Emre'ye yazıyor.",intro:"Mert, Daniel hakkında ne düşünüyor? Oku ve ilk düşüncesi ile şimdiki düşüncesini karşılaştır.",gloss:"at first=ilk başta;flatmate=ev arkadaşı;chef=aşçı;hardly=neredeyse hiç;leave=bırakmak",text:["Hi Emre,","We have a new flatmate! His name is Daniel and he is Lucy's boyfriend. At first I thought he was rude because he didn't talk to anyone. But he is only shy. He grew up in a small village with his grandparents.","Daniel is a chef, so he works at the weekend. He is hard-working and very generous. Every Monday he cooks for all of us. This month he is teaching me some new dishes.","He is not perfect! He leaves his shoes everywhere, and he and Sam often argue about football. But Lucy smiles all the time now. They seem very happy together, and I think they want to get married.","How is your girlfriend? Are you two still arguing about the car?","Mert"],qs:`Mert ilk başta Daniel hakkında ne düşündü?|He was rude.|He was lazy.;He was funny.|At first I thought he was rude because he didn't talk to anyone.
Daniel neden konuşmuyordu?|He is shy.|He was tired.;He doesn't speak English.|But he is only shy.
Daniel nerede büyüdü?|In a village|In London;In Turkey|He grew up in a small village with his grandparents.
Bu ay Mert'e ne öğretiyor?|Cooking|Football;German|This month he is teaching me some new dishes.
Daniel ile Sam ne hakkında tartışıyor?|Football|Shoes;Money|he and Sam often argue about football`},
l:{title:"Daniel nasıl biri?",scene:"Anna, Mert'le kahve içerken yeni ev arkadaşını soruyor.",lines:`Anna f: So, what is Daniel like?|Eee, Daniel nasıl biri?
Mert m: He is quiet, but he is really nice. He is very honest too.|Sessiz ama gerçekten iyi biri. Çok da dürüst.
Anna f: Honest? What do you mean?|Dürüst mü? Nasıl yani?
Mert m: Yesterday I made a soup. He tasted it and said: “This is terrible!”|Dün çorba yaptım. Tattı ve “Bu berbat!” dedi.
Anna f: That is not honest, that is rude!|Bu dürüstlük değil, kabalık!
Mert m: No, he was smiling. Then he helped me and we cooked it again.|Hayır, gülümsüyordu. Sonra yardım etti, yeniden pişirdik.
Anna f: And what does he look like?|Peki neye benziyor?
Mert m: He is tall with a beard. He looks like a basketball player.|Uzun boylu ve sakallı. Basketbolcuya benziyor.
Anna f: Does he get on with Sam?|Sam'le iyi geçiniyor mu?
Mert m: Usually, yes. But they both want the TV on Saturday!|Genelde evet. Ama cumartesi ikisi de televizyonu istiyor!`,qs:`Mert'e göre Daniel nasıl biri?|Quiet and honest|Loud and funny;Rude and selfish|1
Daniel çorba için ne dedi?|It was terrible.|It was perfect.;It was cold.|3
Sonra ne yaptı?|He helped Mert.|He left the house.;He ordered food.|5
Daniel neye benziyor?|A basketball player|A singer;A teacher|7
Cumartesi sorun ne?|The TV|The kitchen;The noise|9`},
s:{title:"Arkadaşını anlat",scene:"Yeni bir arkadaşın sana ailenle ilgili sorular soruyor.",rep:`What is your boss like?|Patronun nasıl biri?
She is funny and very clever.|O komik ve çok zeki.
I get on with my neighbours.|Komşularımla iyi geçinirim.
He grew up in a small town.|Küçük bir kasabada büyüdü.
We never argue about money.|Para yüzünden hiç tartışmayız.`,me:"Sen",other:"Anna",role:`Do you have a brother or a sister?|Yes, I have one sister.|Bir kız kardeşin olduğunu söyle.
What is she like?|She is shy, but she is very funny.|Utangaç ama çok komik olduğunu söyle.
Does she look like you?|No, she looks like our mother.|Hayır de, annenize benzediğini söyle.
What is she doing now?|She is studying in Ankara.|Ankara'da okuduğunu söyle.
Do you get on with her?|Yes, we never argue.|Evet de, hiç tartışmadığınızı söyle.`,own:["Yakından tanıdığın birini anlat. Yaklaşık 45 saniye:",["Kim olduğu","Kişiliği (iki özellik)","Görünüşü","Şu an ne yaptığı","Neden onu sevdiğin"],["My best friend is …","He is … and …","He looks like …","At the moment he is …","I like him because …"],"My best friend is called Kerem. He is calm and very honest. He is tall and he looks like his father. We grew up in the same street. At the moment he is working in Germany. I like him because he always helps people, and he makes me laugh."]},
y:{title:"Arkadaşını tanıt",scene:"Bir arkadaşın Londra'ya, Mert'in evine taşınacak. Mert'e onu anlat.",task:"Arkadaşını tanıtan bir mesaj yaz. En az 5 cümle, 45 kelime civarı.",points:["Adı ve ne iş yaptığı","Kişiliğinin iyi yanları","Küçük bir kötü yanı","Görünüşü","Mert'e bir soru"],starts:["Hi Mert,","My friend … is looking for a room.","He is … and …","But sometimes he is …","He looks like …","Is the room …?"],must:[["\\b(polite|funny|clever|shy|lazy|hard-working|honest|serious|calm|brave|generous|selfish|confident|kind|friendly|quiet)\\b","Kişilik sıfatı kullandın"],["\\bbut\\b","Bir de kötü yan ya da karşıtlık yazdın"]],sample:"Hi Mert,\n\nMy friend Selin is looking for a room in London. She is a nurse and she is very hard-working. She is funny and generous, but in the morning she is not very friendly! She is tall and she has short dark hair. She gets on with everyone.\n\nIs the small room still free?\n\nDeniz"},
t:{scene:"Evde bir akşam yemeği, herkes birbirini tanıyor.",r:`Tina is shy, but she is not rude. She only needs time.|Tina nasıl biri?|Shy|Rude;Selfish
Paul usually drives to work, but this week he is taking the bus.|Paul bu hafta işe nasıl gidiyor?|By bus|By car;On foot
Ella looks after her grandfather and she never argues with him.|Ella kiminle ilgileniyor?|Her grandfather|Her teacher;Her son`,l:`f: What is your new teacher like? ~m: She is serious, but she is kind.|Öğretmen nasıl biri?|Ciddi ama nazik|Komik ama kaba;Utangaç ve sakin
m: What does your brother look like? ~f: He is tall and he has curly hair.|Kadının erkek kardeşi nasıl görünüyor?|Uzun, kıvırcık saçlı|Kısa, düz saçlı;Uzun, düz saçlı
f: We both grew up in Scotland, but now we live here.|Nerede büyüdüler?|İskoçya'da|Burada;Söylenmiyor`,y:`O nasıl biri? (erkek)|What is he like?
Babama benziyorum.|I look like my father.;I look like my dad.
Şu an ne yapıyorsun?|What are you doing now?;What are you doing?;What are you doing at the moment?`,s:`Yeni patronun nasıl biri olduğunu sor.|What is your new boss like?
Ailenle iyi geçindiğini söyle.|I get on with my family.
Bu hafta çok çalıştığını söyle.|I am working a lot this week.`}});
