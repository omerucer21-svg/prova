K({k:"society",name:"Toplum ve şehir hayatı",story:"Marta belediye meclisine aday oluyor, aynı hafta lokantanın kasası çalınıyor. Defne tarafsız kalmak zorunda. Şehirde olup bitenleri ve değişimleri anlatmayı öğreneceksin.",
can:["Seçim ve suç haberlerini anlarsın.","Tanık ifadesini ve adayların konuşmasını anlarsın.","Şehrindeki değişimleri ve bir geleneği anlatırsın.","Gazeteye okur mektubu yazarsın."],
w:`Şehirde yaşam|Limanda her dilden tabela var.
population|nüfus|The population is half a million.|Nüfus yarım milyon.
community|topluluk|It is a small community.|Küçük bir topluluk.
citizen|vatandaş|Every citizen has the same rights.|Her vatandaşın hakları aynıdır.
resident|sakin, oturan|The residents want a park.|Sakinler park istiyor.
rural|kırsal|Rural schools are smaller.|Kırsal okullar daha küçüktür.
traffic jam|trafik sıkışıklığı|We were stuck in a traffic jam.|Trafik sıkışıklığında kaldık.
rush hour|trafiğin yoğun saati|Avoid the centre at rush hour.|Yoğun saatte merkezden kaçın.
noise|gürültü|The noise never stops.|Gürültü hiç durmuyor.
public|halka açık, halk|It is a public meeting.|Halka açık bir toplantı.
average|ortalama|The average age is thirty-six.|Ortalama yaş otuz altı.
poor|yoksul|He grew up in a poor family.|Yoksul bir ailede büyüdü.
rich|zengin|Only rich people can live here.|Burada sadece zenginler yaşayabilir.

Yönetim ve seçim|Marta'nın afişinde sadece bir balık resmi var.
government|hükümet|The government has a new plan.|Hükümetin yeni bir planı var.
council|belediye meclisi|She wants to join the council.|Belediye meclisine girmek istiyor.
mayor|belediye başkanı|The mayor opened the library.|Kütüphaneyi belediye başkanı açtı.
vote|oy vermek|You can vote until ten.|Saat ona kadar oy verebilirsin.
election|seçim|The election is on 2 May.|Seçim 2 mayısta.
tax|vergi|Nobody likes paying tax.|Kimse vergi ödemeyi sevmez.
law|yasa|It is against the law.|Bu yasaya aykırı.
persuade|ikna etmek|He persuaded me to vote.|Beni oy vermeye ikna etti.
point out|dikkat çekmek|She pointed out a mistake.|Bir hataya dikkat çekti.
fair|adil|The rules must be fair.|Kurallar adil olmalı.

Suç|Kasa boş, ama şarap yerinde.
crime|suç|Crime has gone down.|Suç azaldı.
criminal|suçlu|The criminals were very young.|Suçlular çok gençti.
thief|hırsız|The thief took the cash.|Hırsız parayı aldı.
arrest|gözaltına almak|The police arrested two men.|Polis iki adamı gözaltına aldı.
illegal|yasa dışı|It is illegal to park here.|Buraya park etmek yasa dışı.
likely|muhtemel|It is likely that he had a key.|Anahtarı olması muhtemel.
at least|en azından|At least nobody was hurt.|En azından kimse yaralanmadı.

Dayanışma ve kültür|Perşembe akşamları lokantada herkese çorba var.
society|toplum|Society is changing quickly.|Toplum hızla değişiyor.
culture|kültür|Food is part of our culture.|Yemek kültürümüzün parçası.
tradition|gelenek|It is an old family tradition.|Eski bir aile geleneği.
custom|âdet|It is a local custom.|Yöresel bir âdet.
religion|din|People of every religion are welcome.|Her dinden insana kapımız açık.
volunteer|gönüllü|We need more volunteers.|Daha çok gönüllüye ihtiyacımız var.
charity|hayır kurumu|She works for a charity.|Bir hayır kurumunda çalışıyor.
homeless|evsiz|They cook for homeless people.|Evsizler için yemek yapıyorlar.
poverty|yoksulluk|Poverty is a serious problem.|Yoksulluk ciddi bir sorun.
unemployment|işsizlik|Unemployment rose last year.|İşsizlik geçen yıl arttı.
involve|içermek, dahil etmek|The project involves the whole street.|Proje bütün sokağı içeriyor.`,
g:{title:"has been stolen, is being built ve Do you know where…?",scene:"Polis soruyor, belediye açıklıyor, Defne yazıyor.",rules:[
{h:"Yeni oldu, şu an oluyor: has been done, is being done",p:"Edilgen cümlede sonucu şimdi önemli olan olaylar has/have been + 3. hâl ile anlatılır: The money has been stolen. Şu anda sürmekte olanlar is/are being + 3. hâl ile: A new bridge is being built.",t:[["is built","genel","yapılır"],["was built","geçmiş","yapıldı"],["has been built","yeni bitti, sonucu var","yapılmış durumda"],["is being built","şu an sürüyor","yapılıyor"]],ex:[["Two people have been arrested.","İki kişi gözaltına alındı."],["The old market is being repaired.","Eski pazar onarılıyor."]],
gaps:[["My bike has ___ stolen!","been",["being","be"],"Bisikletim çalındı!","has been + 3. hâl."],["The road is ___ repaired at the moment.","being",["been","be"],"Yol şu anda onarılıyor.","Şu an sürüyor: is being."],["Three new schools ___ been opened this year.","have",["has","are"],"Bu yıl üç yeni okul açıldı.","Çoğul: have been."],["The votes ___ being counted now.","are",["is","have"],"Oylar şu an sayılıyor.","Çoğul, sürüyor: are being."],["The thief hasn't been ___ yet.","found",["find","finding"],"Hırsız henüz bulunmadı.","been + 3. hâl."]]},
{h:"Dolaylı soru: Do you know where it is?",p:"Kibar soru Could you tell me…, Do you know…, I wonder… ile başlarsa içindeki soru düz cümle sırasına döner ve do / does / did kaybolur: Where is the station? → Do you know where the station is? Evet-hayır sorusunda if / whether gelir.",t:[["Where does he live?","","Do you know where he lives?"],["What did they take?","","Could you tell me what they took?"],["Is it open?","if / whether","I wonder if it is open."]],ex:[["Could you tell me when the office opens?","Büronun ne zaman açıldığını söyler misiniz?"],["I wonder why nobody called the police.","Kimse neden polisi aramadı, merak ediyorum."]],
gaps:[["Do you know where the police station ___?","is",["does","it is"],"Karakolun nerede olduğunu biliyor musunuz?","Düz sıra: where the station is."],["Could you tell me what time the meeting ___?","starts",["does start","start"],"Toplantının kaçta başladığını söyler misiniz?","does yok: starts."],["I wonder ___ she will win.","if",["that","does"],"Acaba kazanacak mı?","Evet-hayır sorusu: if."],["Can you remember what he ___?","said",["did say","say"],"Ne dediğini hatırlıyor musunuz?","did yok: what he said."]]}]},
c:{title:"Resmî sorular",scene:"Polis memuru defterini açıyor.",b:`The money has been stolen from the restaurant.|Lokantadan para çalındı.
Could you tell me what you saw?|Ne gördüğünüzü söyler misiniz?
A new library is being built next door.|Yan tarafta yeni bir kütüphane yapılıyor.
I wonder whether the residents will vote for her.|Sakinler ona oy verecek mi, merak ediyorum.
It is likely that the thief had a key.|Hırsızın anahtarı olması muhtemel.
The volunteers cook for homeless people every Thursday.|Gönüllüler her perşembe evsizler için yemek yapıyor.`,y:`Cüzdanım çalındı.|My wallet has been stolen.;My wallet was stolen.|has been stolen
Kütüphanenin nerede olduğunu biliyor musunuz?|Do you know where the library is?|düz cümle sırası
Seçim ne zaman?|When is the election?|the election
Yeni bir okul yapılıyor.|A new school is being built.|is being built`},
r:{title:"Balık, oy ve kayıp kasa",scene:"Seçime dokuz gün kala Defne'nin haberi.",intro:"Haberde iki olay var: hırsızlık ve seçim. İkisi nasıl bağlanıyor?",gloss:"candidate=aday;cash box=para kasası;opponent=rakip;to deny=inkâr etmek;to sweep=süpürmek",text:["The cash box of Marta's restaurant has been stolen. It was taken on Tuesday night, between eleven and six, and it contained eight hundred pounds. The money had been collected by volunteers. It was going to pay for hot meals for homeless people this winter.","Normally this would be a short article. However, Marta is a candidate in the council election on 2 May, and within hours the story was everywhere. Some people wrote online that she had taken the money herself. Others said that it had been stolen by friends of her opponent, the property owner Gerald Pike. Neither story is supported by any facts. I have asked the police, and they pointed out that no window had been broken. It is likely that the thief had a key.","Mr Pike has denied everything. Then he did something that surprised the whole street. On Thursday evening he walked into the restaurant with an envelope. “Eight hundred,” he said. “We disagree about walls, trees and taxes. We don't disagree about soup.”","Marta thanked him and gave him a bowl. Then she gave him a broom, because all volunteers have to sweep the floor.","I should mention that Marta is a friend of mine. For this reason, I will not write about the election again before the votes have been counted. Another reporter is going to do that. You should know who is telling you a story."],qs:`Çalınan para ne içindi?|Food for homeless people|Posters for Marta's election;Repairs|It was going to pay for hot meals for homeless people this winter.
Polis neye dikkat çekti?|There was no broken window.|Marta had an enemy in the village.;The box was empty.|no window had been broken
Bay Pike ne yaptı?|He gave the same amount of money.|He caught the thief.;He left the election and the village.|On Thursday evening he walked into the restaurant with an envelope.
İki aday hangi konuda aynı fikirde?|Helping people|Taxes;The wall|We don't disagree about soup.
Defne neden seçimi yazmayacak?|Marta is her friend.|She has no time.;She is afraid of Mr Pike.|I should mention that Marta is a friend of mine.`},
l:{title:"Tanık",scene:"Bayan Adler o gece pencereden bir şey görmüş. Memur Khan not alıyor.",lines:`Officer m: Mrs Adler, could you tell me where you were on Tuesday night?|Bayan Adler, salı gecesi nerede olduğunuzu söyler misiniz?
Ruth f: At my window. I don't sleep much. At my age, it's the best television.|Penceremde. Pek uyumam. Benim yaşımda en iyi televizyon odur.
Officer m: Do you remember what time it was?|Saatin kaç olduğunu hatırlıyor musunuz?
Ruth f: Ten to two. A van stopped in front of Marta's.|İkiye on vardı. Marta'nın önünde bir minibüs durdu.
Officer m: Can you describe the driver?|Sürücüyü tarif edebilir misiniz?
Ruth f: Tall, thin, with a woolly hat. He had a key, officer. He went in like a man who comes home.|Uzun, zayıf, yün şapkalı. Anahtarı vardı memur bey. Evine gelen biri gibi girdi.
Officer m: Did you notice anything else?|Başka bir şey fark ettiniz mi?
Ruth f: He fed the cat. A thief who feeds the cat! I wondered if I knew him.|Kediyi besledi. Kediyi besleyen bir hırsız! Acaba tanıyor muyum diye düşündüm.
Officer m: And do you?|Tanıyor musunuz?
Ruth f: I'm eighty-two, not blind. It was Luis, the boy who used to work in the kitchen.|Seksen iki yaşındayım, kör değilim. Mutfakta çalışan çocuktu, Luis.
Officer m: Why didn't you call us?|Neden bizi aramadınız?
Ruth f: Because I called him. He's bringing it back tonight. His mother is ill, and he was too proud to ask.|Çünkü onu aradım. Bu gece geri getiriyor. Annesi hasta, istemeye de gururu elvermemiş.`,qs:`Bayan Adler minibüsü ne zaman gördü?|1:50|2:10;10:00|3
Hırsızda garip olan neydi?|He fed the cat.|He broke a window.;He left a letter.|7
Adam kimdi?|A former kitchen worker|A neighbour;Mr Pike's youngest son|9
Bayan Adler ne yaptı?|She called Luis.|She called the police.;She did nothing.|11
Luis parayı neden almış?|His mother was ill.|He lost his job.;He hated Marta.|11`},
s:{title:"Şehrin değişimi",scene:"Yabancı bir misafire şehrini gezdiriyorsun.",rep:`A new metro line is being built.|Yeni bir metro hattı yapılıyor.
The old cinema has been closed.|Eski sinema kapatıldı.
Do you know when the market opens?|Pazarın ne zaman açıldığını biliyor musunuz?
The population has doubled in twenty years.|Nüfus yirmi yılda iki katına çıktı.
It is an old custom to leave your shoes at the door.|Ayakkabıları kapıda bırakmak eski bir âdettir.`,me:"Sen",other:"Misafir",g:"m2",role:`This area looks quite modern. Was it always like this?|No, it used to be a poor area, but it has been completely rebuilt.|Eskiden yoksul bir bölge olduğunu ama tamamen yeniden yapıldığını söyle.
What are they building over there?|A new library is being built.|Yeni bir kütüphane yapıldığını söyle.
Is life here expensive?|Yes, rents have gone up, and the average income is low.|Evet de, kiraların arttığını ve ortalama gelirin düşük olduğunu söyle.
Do you know if there are any festivals in spring?|Yes, there is a tradition called Hıdırellez on the fifth of May.|Evet de, 5 mayısta Hıdırellez adlı bir gelenek olduğunu söyle.
What do people do?|They make a wish and jump over a fire.|Dilek tutup ateşin üstünden atladıklarını söyle.`,own:["Şehrini ve toplumundaki bir değişimi anlat. Yaklaşık 1 dakika:",["Şehrin nüfusu, kimler yaşıyor","Son yıllarda yapılan ya da kapatılan bir yer","Bir sorun","Güzel bir gelenek","İnsanlar birbirine nasıl yardım ediyor"],["The population of … is about …","In recent years, … has been …","One problem is …","There is a tradition …","Volunteers …"],"I live in a city with a population of sixteen million, so it never sleeps. In recent years many old houses have been destroyed, and tall buildings are being built everywhere. One problem is the traffic. At rush hour I need ninety minutes to get home! But there is a tradition I love. In some bakeries you can pay for two loaves and take only one. The other one is left on a hook for someone who needs it. Nobody asks who takes it. I think a society that does this still has a heart."]},
y:{min_w:100,title:"Okur mektubu",scene:"Gazetede haber: “Belediye, halk kütüphanesini kapatmayı düşünüyor.”",task:"Gazeteye okur mektubu yaz. En az 8 cümle, 100 kelime civarı.",points:["Hangi habere yazdığın","Fikrin","Kütüphaneyi kimlerin, ne için kullandığı","Bir sayı ya da örnek","Belediyeye önerin"],starts:["Dear Editor,","I am writing about your article …","I wonder whether …","The library is used by …","At least …","I would like to persuade …","Yours faithfully,"],must:[["\\b(is|are|was|were|has been|have been|be|being) (used|closed|built|visited|opened|needed|loved|run|given|spent|made|taken|cut)\\b","Edilgen bir cümle kurdun"],["\\b(wonder|know|tell me|ask) (if|whether|why|what|how|where|who)\\b","Dolaylı bir soru kurdun"],["\\b(should|could|would)\\b","Öneri getirdin"]],sample:"Dear Editor,\n\nI am writing about your article of 12 March. I was shocked to read that the public library may be closed in order to save money.\n\nI wonder whether the mayor has visited it recently. On Monday mornings it is full of elderly residents who read the newspaper together. In the afternoon it is used by pupils who have no quiet place at home. Last winter I counted sixty people on one rainy Tuesday. For some of them it was the only warm room of the day. Where will they go if it closes?\n\nI understand that the council has less money. However, the library could be run by volunteers at the weekend, and at least the reading room should stay open.\n\nA city without a library is just a lot of houses.\n\nYours faithfully,\nDeniz Aksoy"},
t:{scene:"Oy verme yerinin önünde kısa bir kuyruk.",r:`Two hundred homes are being built on Green Hill. The first residents will move in next spring.|Evler şu an ne durumda?|They are not finished.|People live there.;They are being sold.
The man who had been arrested on Monday was allowed to go home when a witness proved he was innocent.|Adam hakkında doğru olan ne?|He didn't do it.|He is still in prison.;He saw the crime.
Unemployment has gone down in the city, whereas in rural areas it has almost doubled.|Kırsalda ne oldu?|There are fewer jobs.|There are more jobs.;Nothing has changed.`,l:`f: Excuse me, do you know if the council office is open? ~m: Not on Wednesdays, I'm afraid.|Bugün günlerden ne olabilir?|Çarşamba|Pazartesi;Cuma
m2: Did you vote? ~f: I wanted to, but I'd forgotten my ID at home.|Kadın oy verdi mi?|Hayır, kimliği yoktu|Evet, sabah;Hayır, istemedi
f: Why is the bridge closed? ~m: It's being painted. It'll be open again on Friday.|Köprü neden kapalı?|Boyanıyor|Yıkılmış;Kaza oldu`,y:`Arabam çalındı.|My car has been stolen.;My car was stolen.
Müzenin ne zaman kapandığını biliyor musunuz?|Do you know when the museum closes?
Bu yasa dışı.|It is illegal.;It's illegal.;This is illegal.;That is illegal.;That's illegal.`,s:`Yeni bir hastane yapıldığını söyle (şu an).|A new hospital is being built.
Karakolun nerede olduğunu kibarca sor.|Could you tell me where the police station is?
Çantanın çalındığını söyle.|My bag has been stolen.`}});
