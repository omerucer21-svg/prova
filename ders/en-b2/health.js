K({k:"health",name:"Sağlık ve tıp",story:"Haberden sonra ofise mektuplar geliyor: liman yakınında oturanların ellerinde kızarıklık var. Üç aydır on iki saat çalışan Defne ise merdivende bayılıyor. Dr. Bell ikisine de aynı şeyi soruyor: “Bunu neden daha önce söylemediniz?”",
can:["Sağlık üzerine bir araştırma haberini anlarsın.","Bir muayenede sorulanı ve saklananı anlarsın.","Sağlık alışkanlıklarını ve pişmanlıklarını konuşursun.","Bir arkadaşına ikna edici bir tavsiye mektubu yazarsın."],
w:`Doktorda|Bekleme odasında on bir kişi, aynı kızarıklık.
GP|aile hekimi|My GP listened to me for twenty minutes.|Aile hekimim beni yirmi dakika dinledi.
healthcare|sağlık hizmetleri|Good healthcare begins with good questions.|İyi sağlık hizmeti iyi sorularla başlar.
medical|tıbbi|He has no medical training at all.|Hiç tıbbi eğitimi yok.
consult|danışmak|Consult a doctor before you take these pills.|Bu hapları almadan önce bir doktora danışın.
diagnose|teşhis koymak|It is hard to diagnose a skin problem by phone.|Bir cilt sorununa telefonda teşhis koymak zor.
diagnosis|teşhis|She asked for a second diagnosis.|İkinci bir teşhis istedi.
prescribe|reçete yazmak|The doctor may prescribe a cream.|Doktor bir krem yazabilir.
side effect|yan etki|Tiredness is a common side effect.|Yorgunluk sık görülen bir yan etkidir.
rule out|olasılık dışı bırakmak|The doctor wanted to rule out an allergy.|Doktor alerjiyi olasılık dışı bırakmak istedi.
surgeon|cerrah|The surgeon has very steady hands.|Cerrahın elleri çok sabit.
remedy|çare|My grandmother has a remedy for everything.|Büyükannemin her şeye bir çaresi var.
recovery|iyileşme|Her recovery took six weeks.|İyileşmesi altı hafta sürdü.
life-threatening|hayati tehlike yaratan|The illness is unpleasant but not life-threatening.|Hastalık rahatsız edici ama hayati tehlike yaratmıyor.

Beden ve alışkanlık|Dr. Bell soruyor: “En son ne zaman bir şeyi oturarak yediniz?”
sedentary|hareketsiz|Journalism is a surprisingly sedentary job.|Gazetecilik şaşırtıcı derecede hareketsiz bir iş.
obesity|obezite|Obesity is increasing among children.|Çocuklar arasında obezite artıyor.
nutritious|besleyici|Soup can be cheap and nutritious.|Çorba hem ucuz hem besleyici olabilir.
posture|duruş|Bad posture causes headaches.|Kötü duruş baş ağrısı yapar.
fatigue|bitkinlik|Fatigue is not the same as being sleepy.|Bitkinlik uykulu olmakla aynı şey değildir.
chronic|kronik|Harold has lived with chronic pain for years.|Harold yıllardır kronik ağrıyla yaşıyor.
well-being|iyi oluş, esenlik|Friends are essential for our well-being.|Arkadaşlar iyi oluşumuz için şarttır.
excessive|aşırı|Excessive work is not a medal.|Aşırı çalışmak madalya değildir.
cut down on|azaltmak|I have to cut down on coffee.|Kahveyi azaltmam gerekiyor.
life expectancy|ortalama yaşam süresi|Life expectancy is lower near the main road.|Ana yolun yakınında ortalama yaşam süresi daha düşük.
mental illness|ruhsal hastalık|Mental illness can affect anyone.|Ruhsal hastalık herkesi etkileyebilir.
therapy|terapi|Therapy helped him to sleep again.|Terapi yeniden uyumasına yardım etti.

Korunmak|Kai'nin küçük kız kardeşi okuldan bir mektupla geliyor.
prevention|önleme|Prevention is cheaper than treatment.|Önleme tedaviden ucuzdur.
vaccine|aşı|The vaccine is free for people over sixty-five.|Aşı altmış beş yaş üstüne ücretsiz.
epidemic|salgın|The flu epidemic closed three schools.|Grip salgını üç okulu kapattı.
contagious|bulaşıcı|Don't worry, the rash is not contagious.|Merak etme, kızarıklık bulaşıcı değil.
immune system|bağışıklık sistemi|Lack of sleep weakens the immune system.|Uykusuzluk bağışıklık sistemini zayıflatır.
hygiene|hijyen|Good hygiene starts with clean hands.|İyi hijyen temiz ellerle başlar.
vital|hayati|It is vital to drink enough water.|Yeterince su içmek hayatidir.
get over|atlatmak|It took me a month to get over the flu.|Gribi atlatmam bir ay sürdü.
go through|(zor bir dönem) yaşamak|Nobody should go through this alone.|Bunu kimse tek başına yaşamamalı.`,
g:{title:"needn't have, could have ve it's time",scene:"Defne bekleme odasında son üç ayı düşünüyor.",rules:[
{h:"Geriye bakmak: should have, needn't have, could have",p:"should have + 3. hâl: doğrusu buydu ama olmadı. shouldn't have: oldu ama olmamalıydı. needn't have: yapıldı ama gereksizmiş (You needn't have waited). could have: mümkündü ama olmadı ya da az kalsın oluyordu. Didn't need to farklıdır: gerek yoktu, çoğunlukla yapılmadı.",t:[["I should have rested.","dinlenmedim","Dinlenmeliydim."],["You needn't have come.","geldin, gereksizdi","Gelmene gerek yokmuş."],["You could have been hurt!","olmadı ama olabilirdi","Yaralanabilirdin!"],["I didn't need to wait.","gerek yoktu","Beklemem gerekmedi."]],ex:[["He shouldn't have ignored the pain.","Ağrıyı görmezden gelmemeliydi."],["We needn't have worried; it was only a cold.","Endişelenmemize gerek yokmuş, sadece nezleymiş."]],
gaps:[["You ___ have told me earlier. I could have helped.","should",["needn't","must"],"Bana daha önce söylemeliydin. Yardım edebilirdim.","Doğrusu buydu ama olmadı: should have."],["I ___ have brought an umbrella. It didn't rain at all.","needn't",["couldn't","should"],"Şemsiye getirmeme gerek yokmuş. Hiç yağmadı.","Yapıldı ama gereksizdi: needn't have."],["You ___ have broken your neck on those stairs!","could",["should","needn't"],"O merdivenlerde boynunu kırabilirdin!","Tehlike vardı, olmadı: could have."],["She shouldn't have ___ those pills.","taken",["take","took"],"O hapları almamalıydı.","shouldn't have + 3. hâl."],["He was fine, so I ___ to call a doctor.","didn't need",["needn't have","needn't"],"İyiydi, bu yüzden doktor çağırmam gerekmedi.","Gerek yoktu ve yapılmadı: didn't need to."]]},
{h:"Artık vakti geldi: it's time",p:"Bir şeyin çoktan yapılması gerektiğini it's time / it's high time + özne + geçmiş zaman ile söylersin. Biçim geçmiş, anlam şimdi: It's time you went to bed. Özne yoksa to gelir: It's time to go. Sert bir uyarı için had better + yalın fiil: You'd better see a doctor.",t:[["It's time we left.","şimdi","Artık gitme vaktimiz geldi."],["It's high time you rested.","sitemli","Dinlenmenin vakti geldi de geçiyor."],["It's time to eat.","öznesiz","Yemek vakti."]],ex:[["It's time you saw a doctor.","Artık bir doktora görünmelisin."],["You'd better not drive tonight.","Bu gece araba kullanmasan iyi olur."]],
gaps:[["It's high time you ___ a holiday.","took",["take","will take"],"Tatile çıkmanın vakti geldi de geçiyor.","it's high time + özne + geçmiş zaman."],["It's time ___ your medicine.","to take",["took","taking"],"İlacını alma vakti.","Özne yok: it's time to."],["You'd better ___ in bed today.","stay",["to stay","stayed"],"Bugün yatakta kalsan iyi olur.","had better + yalın fiil."],["It's time we ___ about it openly.","talked",["talk","to talk"],"Artık bunu açıkça konuşmalıyız.","Biçim geçmiş, anlam şimdi."]]}]},
c:{title:"Bekleme odası",scene:"Defne, yanındaki kadınla dertleşiyor.",b:`I should have consulted my GP weeks ago.|Haftalar önce aile hekimime danışmalıydım.
You needn't have waited in the cold.|Soğukta beklemene gerek yokmuş.
It's high time you cut down on work.|İşi azaltmanın vakti geldi de geçiyor.
The doctor ruled out an allergy.|Doktor alerjiyi eledi.
Lack of sleep weakens your immune system.|Uykusuzluk bağışıklık sistemini zayıflatır.
How long did it take to get over it?|Atlatman ne kadar sürdü?`,y:`Artık bir doktora görünmelisin. (It's time …)|It's time you saw a doctor.;It is time you saw a doctor.;It's time for you to see a doctor.;It is time for you to see a doctor.|it's time + geçmiş zaman
Kahveyi azaltmalıyım.|I should cut down on coffee.;I must cut down on coffee.;I have to cut down on coffee.;I need to cut down on coffee.|cut down on
Beni beklemene gerek yokmuş. (bekledin)|You needn't have waited for me.;You need not have waited for me.|needn't have + 3. hâl
Bu hastalık bulaşıcı mı?|Is this illness contagious?;Is this disease contagious?|contagious`},
r:{title:"Merdivende",scene:"Defne'nin köşesi, bir haftalık aradan sonra.",intro:"Kişisel bir yazı bu, ama içinde bir haber saklı. İkisini de bul.",gloss:"to faint=bayılmak;a rash=kızarıklık, döküntü;a pharmacy=eczane;a pattern=düzen, örüntü",text:["Last Monday I fainted on the office stairs. I am told I did it very quietly. I had been working twelve hours a day for three months, living on toast and other people's biscuits, and feeling secretly proud of it. My GP, Dr Bell, did not share my pride. “You're twenty-nine,” she said, “and you have the diet of a mouse. When did you last eat something sitting down?”","She ruled out anything life-threatening. The diagnosis was fatigue, and the remedy was humiliatingly simple: sleep, proper food, a walk without a phone. I asked whether she could prescribe something stronger. She prescribed soup.","I should have gone home then. But I had spent forty minutes in her waiting room, and I am a journalist, even when I am horizontal. There were eleven people there, and eight of them were scratching their hands.","One man had been told it was stress. A young mother had bought three different creams at the pharmacy. A fisherman blamed his new gloves. They didn't know each other, and none of them had talked to the others, because in a waiting room nobody does. So I did. All eight lived within five streets of the harbour wall, and all eight had touched the water.","Dr Bell can't discuss her patients, and she shouldn't. But when I asked her, in general terms, whether a doctor would notice a pattern like that, she put down her pen. “A doctor sees one person every ten minutes,” she said. “It's time somebody looked at the whole room.”"],qs:`Defne başta çalışma temposu hakkında ne hissediyordu?|Pride|Shame;Anger|feeling secretly proud of it
Doktorun tedavisi neydi?|Rest and good food|A strong medicine against tiredness;An operation|sleep, proper food, a walk without a phone
Bekleme odasındaki insanların ortak yanı neydi?|They had been in contact with the harbour water.|They all worked together.;They all used the same cream.|all eight had touched the water
Hastalar bunu neden kendileri fark etmedi?|They hadn't spoken to one another.|They were afraid of catching a disease there.;They were too young.|none of them had talked to the others
Dr. Bell son cümlesiyle ne yapıyor?|She encourages an investigation.|She asks Defne to leave.;She breaks a patient's trust.|It's time somebody looked at the whole room.`},
l:{title:"Çorba reçetesi",scene:"Muayene odası. Defne iyi olduğunu kanıtlamaya çalışıyor.",lines:`Dr Bell f2: So. Tell me what happened, and please don't say “nothing”.|Evet. Ne olduğunu anlatın, lütfen “hiçbir şey” demeyin.
Defne f: I stood up too quickly. That's all. My colleague needn't have called you.|Çok hızlı ayağa kalktım. Hepsi bu. Arkadaşımın sizi aramasına gerek yoktu.
Dr Bell f2: Your colleague did exactly the right thing. How many hours a day are you working?|Arkadaşınız tam doğrusunu yapmış. Günde kaç saat çalışıyorsunuz?
Defne f: Eight. Sometimes ten. All right, twelve.|Sekiz. Bazen on. Tamam, on iki.
Dr Bell f2: And sleeping?|Peki uyku?
Defne f: I sleep when the story's finished.|Haber bitince uyuyorum.
Dr Bell f2: I had a patient who used to say that. He was a surgeon. He fell asleep at a red light.|Bunu söyleyen bir hastam vardı. Cerrahtı. Kırmızı ışıkta uyuyakaldı.
Defne f: Was he all right?|İyi miydi?
Dr Bell f2: He was lucky. He could have killed someone. It's high time you took this seriously.|Şanslıydı. Birini öldürebilirdi. Bunu ciddiye almanın vakti geldi de geçiyor.
Defne f: Can I ask you something? Not about me. The people outside, with their hands…|Bir şey sorabilir miyim? Benimle ilgili değil. Dışarıdaki insanlar, elleri…
Dr Bell f2: You know I can't answer that.|Buna cevap veremeyeceğimi biliyorsunuz.
Defne f: If you wanted to test water, for example, who would you call?|Diyelim su test ettirmek istediniz, kimi arardınız?
Dr Bell f2: For example? My old friend Amara Osei, at the university. But only after five days in bed.|Diyelim mi? Üniversitedeki eski dostum Amara Osei'yi. Ama ancak beş gün yataktan sonra.`,qs:`Defne günde kaç saat çalışıyor?|Twelve|Eight;Ten|3
Doktor cerrahın hikâyesini neden anlatıyor?|To show the danger of tiredness|To recommend another hospital;To recommend a hospital|8
Defne'nin asıl merak ettiği ne?|The other patients|Her own diagnosis;The price of the visit|9
Doktor neden soruya cevap vermiyor?|It's confidential.|She doesn't know.;She is in a hurry.|10
Doktor sonunda Defne'ye ne vermiş oluyor?|A useful contact|A strong medicine;A letter for her boss|12`},
s:{title:"Kendine iyi bakıyor musun?",scene:"Yerel radyo dinleyicilere sağlık alışkanlıklarını soruyor.",rep:`I should have looked after myself better.|Kendime daha iyi bakmalıydım.
My job is sedentary, so I walk at lunchtime.|İşim hareketsiz, o yüzden öğle arasında yürürüm.
I'm trying to cut down on sugar.|Şekeri azaltmaya çalışıyorum.
Prevention is better than any remedy.|Önlem her çareden iyidir.
It took me weeks to get over it.|Atlatmam haftalar sürdü.`,me:"Dinleyici",other:"Sunucu",role:`How would you describe your lifestyle?|Quite sedentary, I'm afraid. I sit for nine hours a day.|Korkarım oldukça hareketsiz olduğunu, günde dokuz saat oturduğunu söyle.
Have you tried to change it?|Yes, I've cut down on coffee and I cycle to work.|Evet de, kahveyi azalttığını ve işe bisikletle gittiğini söyle.
Is there anything you regret?|I should have taken my back pain more seriously.|Sırt ağrını daha ciddiye alman gerektiğini söyle.
Do you trust home remedies?|For a cold, yes. For anything else, I consult my GP.|Nezle için evet de, başka her şey için aile hekimine danıştığını söyle.
Any advice for our listeners?|If you're always tired, it's time you talked to someone.|Hep yorgunlarsa artık biriyle konuşma vaktinin geldiğini söyle.`,own:["Sağlığınla ilgili bir dönemi ya da değişimi anlat. Yaklaşık 1,5 dakika:",["O zamanki yaşam tarzın","Bir şeylerin ters gittiğini nasıl anladın","Kime danıştın, ne dedi","Ne yapmalıydın, neye gerek yokmuş","Bugün neyi farklı yapıyorsun"],["A few years ago, I …","I realised something was wrong when …","My doctor told me …","Looking back, I should have …","These days I …"],"A few years ago, I was working in an office and eating lunch in front of a screen every day. I realised something was wrong when I couldn't climb three floors without stopping. I was twenty-five. My doctor ruled out anything serious, but she told me that my posture was terrible and that my life was too sedentary. I was quite offended. I went home and bought expensive running shoes, a watch and a book about nutrition. I needn't have bought any of them. What helped was getting off the bus two stops early. Looking back, I should have asked for advice sooner instead of joking about it. These days I walk for an hour, I eat something green once a day and I go to bed before midnight. Well, most of the time."]},
y:{title:"İnatçı bir arkadaşa",scene:"Yakın bir arkadaşın aşırı çalışıyor ve doktora gitmeyi reddediyor.",task:"Onu ikna etmek için samimi bir mektup ya da e-posta yaz. En az 9 cümle, 120 kelime civarı.",points:["Onda fark ettiğin değişiklikler","Neden endişelendiğin","Kendi yaşadığın ya da duyduğun bir örnek","Somut iki öneri","Birlikte yapabileceğiniz bir şey sorarak bitir"],starts:["Dear …,","I've noticed that …","I know what you're going to say, but …","I went through something similar when …","It's time you …","Why don't we …?"],must:[["\\b(it's|it is) (high )?time\\b|\\bhad better\\b|'d better","Vaktin geldiğini ya da uyarını güçlü söyledin"],["\\b(should|shouldn't|could|needn't) have\\b","Geçmişe bakan bir cümle kurdun"],["\\?","Bir soruyla bitirdin ya da soru sordun"]],sample:"Dear Owen,\n\nI know what you're going to say, but please read this to the end. You have fallen asleep in two meetings this month, you've lost weight, and yesterday you put salt in Grace's tea. We laughed, but I didn't find it funny.\n\nI went through the same thing in autumn, as you know, because you were the one who found me on the stairs. I should have listened to you weeks before that. I thought that tired people were weak. In fact, I was just making more mistakes than everybody else.\n\nIt's time you saw Dr Bell. She doesn't bite, and she'll probably prescribe soup. You could also leave your camera at the office on Sundays. The harbour will still be there on Monday.\n\nWhy don't we walk to the surgery together on Thursday? I'll buy breakfast, and we'll eat it sitting down.\n\nLove,\nDefne"},
t:{scene:"Bekleme odasındaki dergilerden ve kapı aralığından.",r:`The study found that people who slept badly were ill more often. It did not find out which came first.|Araştırma neyi açıklayamıyor?|Cause and effect|How many people were ill;Whether people slept
You needn't have gone to hospital with this, but nobody will be angry that you did. That is what we are here for.|Hastanın durumu nasıldı?|Not serious|Life-threatening;Contagious
Before you blame your genes, look at your chair. The human body was not designed for ten hours of email.|Yazar neyi eleştiriyor?|Sitting too much|Bad genes;Uncomfortable chairs`,l:`f: I should have had the vaccine in October. ~m: It's not too late, you know.|Adam ne demek istiyor?|Hâlâ aşı olabilir|Aşı gereksiz;Aşı bitti
m2: How's your father? ~f2: He's over the worst of it. The doctors have ruled out surgery.|Babanın ameliyat olması gerekiyor mu?|Hayır|Evet, yarın;Henüz bilinmiyor
f: You'd better not come in today. I think it's contagious. ~m: Too late. I'm already on your sofa.|Adam nerede?|Kadının evinde|Kapıda;Hastanede`,y:`Daha önce gelmeliydin.|You should have come earlier.;You should have come sooner.;You should have come before.
Endişelenmene gerek yokmuş. (endişelendin)|You needn't have worried.;You need not have worried.
Bu ilacın yan etkisi var mı?|Does this medicine have any side effects?;Does this medicine have side effects?;Are there any side effects?;Does this medicine have a side effect?;Has this medicine got any side effects?`,s:`Aile hekimine danışman gerektiğini söyle.|I should consult my GP.;I need to consult my GP.;I have to consult my GP.;I must consult my GP.
Onun yaralanabileceğini söyle. (erkek, ucuz atlattı)|He could have been hurt.;He could have been injured.
Artık gitme vaktimizin geldiğini söyle.|It's time we left.;It's time we went.;It's time to go.;It's time to leave.;It's time for us to go.`}});
