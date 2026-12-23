K({k:"work",name:"İş ve meslekler",story:"Mert artık tam zamanlı bir iş istiyor: bir seyahat şirketinde. Özgeçmişini hazırlıyor ve gerçek bir mülakata giriyor. Deneyimlerini anlatmayı öğreneceksin.",
can:["İş ilanını ve başvuru yazısını anlarsın.","Bir iş mülakatını anlarsın.","Deneyimini anlatır, mülakat sorularına cevap verirsin.","İş başvurusu e-postası yazarsın."],
w:`Meslekler|Mert ilan sitesinde meslekleri tarıyor.
manager|müdür, yönetici|The manager is in a meeting.|Müdür toplantıda.
secretary|sekreter|The secretary answered the phone.|Telefonu sekreter açtı.
receptionist|resepsiyonist|She works as a receptionist.|Resepsiyonist olarak çalışıyor.
shop assistant|satış elemanı|The shop assistant was helpful.|Satış elemanı yardımseverdi.
chef|aşçı, şef|Daniel is a chef in a big hotel.|Daniel büyük bir otelde aşçı.
farmer|çiftçi|My uncle is a farmer.|Amcam çiftçi.
mechanic|tamirci|The mechanic repaired the car.|Tamirci arabayı onardı.
pilot|pilot|Pilots travel a lot.|Pilotlar çok seyahat eder.
lawyer|avukat|I need a good lawyer.|İyi bir avukata ihtiyacım var.
journalist|gazeteci|The journalist asked ten questions.|Gazeteci on soru sordu.
businessman|iş adamı|He is a rich businessman.|O zengin bir iş adamı.

İş hayatı|Tom ona iş hayatının kelimelerini anlatıyor.
colleague|iş arkadaşı|My colleagues are friendly.|İş arkadaşlarım cana yakın.
factory|fabrika|The factory makes shoes.|Fabrika ayakkabı üretiyor.
salary|maaş|The salary is quite good.|Maaş oldukça iyi.
earn|kazanmak (para)|How much do you earn?|Ne kadar kazanıyorsun?
part-time|yarı zamanlı|I have a part-time job.|Yarı zamanlı bir işim var.
full-time|tam zamanlı|She works full-time.|Tam zamanlı çalışıyor.
overtime|fazla mesai|I did overtime last week.|Geçen hafta fazla mesai yaptım.
lunch break|öğle arası|My lunch break is at one.|Öğle aram birde.
staff|personel|The staff speak three languages.|Personel üç dil konuşuyor.
desk|çalışma masası|There are papers on my desk.|Masamda kâğıtlar var.
printer|yazıcı|The printer doesn't work.|Yazıcı çalışmıyor.

İş aramak|Mert'in özgeçmişi yarım sayfa.
job advert|iş ilanı|I saw your job advert online.|İş ilanınızı internette gördüm.
apply|başvurmak|I want to apply for this job.|Bu işe başvurmak istiyorum.
CV|özgeçmiş|Send your CV by email.|Özgeçmişini e-postayla gönder.
interview|mülakat|I have an interview tomorrow.|Yarın mülakatım var.
experience|deneyim|Do you have any experience?|Deneyiminiz var mı?
unemployed|işsiz|He was unemployed for six months.|Altı ay işsizdi.
join|katılmak|Come and join our team.|Gel, ekibimize katıl.
receive|almak|I received an email from the company.|Şirketten e-posta aldım.
sure|emin|Are you sure?|Emin misin?

Mülakat günü|Mert otobüste cevaplarını tekrar ediyor.
wake up|uyanmak|I woke up at five.|Beşte uyandım.
then|sonra|I worked there, then I moved.|Orada çalıştım, sonra taşındım.
so|bu yüzden|I was late, so I took a taxi.|Geç kalmıştım, bu yüzden taksiye bindim.
about|hakkında|Tell me about your last job.|Bana son işini anlat.
for example|örneğin|I can do a lot, for example cook.|Çok şey yapabilirim, örneğin yemek.
possible|mümkün|Is it possible to start in May?|Mayısta başlamak mümkün mü?
probably|muhtemelen|I will probably get the job.|Muhtemelen işi alacağım.
mean|anlamına gelmek|What does “staff” mean?|“Staff” ne demek?
choose|seçmek|Why did you choose this job?|Neden bu işi seçtin?`,
g:{title:"did / didn't soruları ve to + fiil",scene:"Mülakatta soruların çoğu geçmişle ilgili.",rules:[
{h:"Where did you work? Who called?",p:"Geçmişe ait sorularda soru kelimesi + did + kişi + yalın fiil: Why did you leave? Ama kim ya da ne özneyse did gelmez: Who called you?",t:[["Where did you work?","","Nerede çalıştın?"],["How long did you stay?","","Ne kadar kaldın?"],["Who gave you the job?","did yok","İşi sana kim verdi?"]],ex:[["Why did you leave your last job?","Son işinden neden ayrıldın?"],["What happened then?","Sonra ne oldu?"]],
gaps:[["Where ___ you work before this?","did",["do","were"],"Bundan önce nerede çalıştın?","Geçmiş soru: did."],["How long did you ___ there?","stay",["stayed","staying"],"Orada ne kadar kaldın?","Did varsa yalın fiil."],["Who ___ you about the job?","told",["did tell","tell"],"İşi sana kim söyledi?","Özneyi soruyorsun: did gelmez."],["Why did you ___ to be a chef?","decide",["decided","deciding"],"Neden aşçı olmaya karar verdin?","Did + yalın fiil."],["I ___ like my old job.","didn't",["don't","wasn't"],"Eski işimi sevmiyordum.","Geçmiş olumsuz: didn't."]]},
{h:"Amaç: to earn money",p:"Bir işi ne için yaptığını to + yalın fiil ile söylersin: I came here to learn English. Want, need, decide, hope, plan fiillerinden sonra da to gelir.",t:[["I called to ask.","","Sormak için aradım."],["I want to apply.","","Başvurmak istiyorum."],["I hope to start soon.","","Yakında başlamayı umuyorum."]],ex:[["She works at the weekend to earn more money.","Daha çok para kazanmak için hafta sonu çalışıyor."],["I decided to change my job.","İşimi değiştirmeye karar verdim."]],
gaps:[["I came to London ___ learn English.","to",["for","at"],"İngilizce öğrenmek için Londra'ya geldim.","Amaç: to + fiil."],["I decided ___ for the job.","to apply",["apply","applying"],"İşe başvurmaya karar verdim.","Decide + to."],["He uses the computer to ___ emails.","write",["writes","writing"],"Bilgisayarı e-posta yazmak için kullanıyor.","To'dan sonra yalın fiil."],["We need ___ more staff.","to find",["find","finding"],"Daha çok personel bulmamız gerek.","Need + to."]]}]},
c:{title:"Mülakata hazırlık",scene:"Elif müdür rolünde, Mert karşısında.",b:`Why did you leave your last job?|Son işinden neden ayrıldın?
I want to apply for the job.|İşe başvurmak istiyorum.
I worked there for two years.|Orada iki yıl çalıştım.
She works to earn more money.|Daha çok para kazanmak için çalışıyor.
Who told you about this company?|Bu şirketi sana kim söyledi?
My lunch break is at one.|Öğle aram birde.`,y:`Nerede çalıştın?|Where did you work?|did + yalın fiil
İngilizce öğrenmek için geldim.|I came to learn English.|amaç: to + fiil
Yarın mülakatım var.|I have an interview tomorrow.;Tomorrow I have an interview.|an interview
Tam zamanlı bir iş istiyorum.|I want a full-time job.;I'd like a full-time job.|full-time`},
r:{title:"Ekibimize katıl",scene:"Mert'in gördüğü ilan ve gönderdiği e-posta.",intro:"Önce ilanı, sonra Mert'in e-postasını oku. Mert bu işe uygun mu?",gloss:"travel company=seyahat şirketi;at least=en az;from … to=-den -e;customers=müşteriler;Best wishes=Saygılarımla",text:["Job advert: Blue Sky Travel needs a full-time assistant for its London office. You answer emails and phone calls and help customers with bookings. You need good English and at least one other language. Experience with customers is important. Hours: nine to five, Monday to Friday. Salary: 26,000 pounds.","Dear Ms Clark,","I saw your job advert online and I would like to apply for the job. I am from Turkey, and I speak Turkish, English and a little German.","I started my first job in London a year ago. I work part-time as a waiter at Green Park Café, but I also cook and answer the phone. Last month I organised a Turkish evening for eighty people. I learned a lot about difficult customers!","I didn't study tourism, but I love travelling, and I am hard-working. I can start in May. You can see my CV with this email.","Best wishes,","Mert Kaya"],qs:`İş hangi saatlerde?|From nine to five|At night;At the weekend|Hours: nine to five, Monday to Friday.
İş için ne önemli?|Experience with customers|A car;A university course|Experience with customers is important.
Mert kaç dil konuşuyor?|Three|Two;Four|I speak Turkish, English and a little German
Mert geçen ay ne yaptı?|He organised an evening.|He left his job.;He went to Turkey.|Last month I organised a Turkish evening for eighty people.
Mert neyi okumadı?|Tourism|English;German|I didn't study tourism, but I love travelling`},
l:{title:"Mülakat",scene:"Bayan Clark'ın masasında Mert'in özgeçmişi duruyor.",lines:`Ms Clark f2: Thank you for coming, Mert. Did you find us easily?|Geldiğiniz için teşekkürler Mert. Bizi kolay buldunuz mu?
Mert m: Yes, thank you. I came yesterday to check the way!|Evet, teşekkürler. Yolu kontrol etmek için dün geldim!
Ms Clark f2: Very good! So, why did you apply for this job?|Çok iyi! Peki bu işe neden başvurdunuz?
Mert m: Because I love travelling, and I enjoy helping people.|Çünkü seyahati ve insanlara yardım etmeyi seviyorum.
Ms Clark f2: Tell me about a difficult customer.|Bana zor bir müşteriden söz edin.
Mert m: Last winter a man didn't like his soup. He shouted at me. I stayed calm and brought him another dish.|Geçen kış bir adam çorbasını beğenmedi. Bana bağırdı. Sakin kaldım ve başka bir yemek getirdim.
Ms Clark f2: What happened then?|Sonra ne oldu?
Mert m: He left a big tip, and now he comes every week.|Büyük bir bahşiş bıraktı, şimdi her hafta geliyor.
Ms Clark f2: Excellent. Is it possible for you to start on the first of May?|Harika. Bir mayısta başlamanız mümkün mü?
Mert m: Yes, it is. I have to talk to my manager first, but I am sure it is OK.|Evet. Önce müdürümle konuşmalıyım ama eminim sorun olmaz.`,qs:`Mert dün neden geldi?|To check the way|To have an interview;To meet a customer|1
Bu işe neden başvurdu?|He loves travelling.|The salary is high.;He is unemployed.|3
Zor müşteri neyi beğenmedi?|His soup|The price;The music|5
Mert ne yaptı?|He stayed calm.|He shouted.;He left the café.|5
Mert önce kiminle konuşmalı?|His manager|His sister;A lawyer|9`},
s:{title:"Mülakat sırası sende",scene:"Bir otelde resepsiyonist olmak istiyorsun.",rep:`I saw your job advert online.|İş ilanınızı internette gördüm.
I have two years of experience.|İki yıllık deneyimim var.
Why did you leave your last job?|Son işinizden neden ayrıldınız?
I want to earn more money.|Daha çok para kazanmak istiyorum.
Is it possible to start in May?|Mayısta başlamak mümkün mü?`,me:"Aday",other:"Müdür",g:"m2",role:`Where did you work before?|I worked in a small hotel.|Küçük bir otelde çalıştığını söyle.
How long did you work there?|I worked there for two years.|Orada iki yıl çalıştığını söyle.
Why did you leave?|I moved to London to learn English.|İngilizce öğrenmek için Londra'ya taşındığını söyle.
Good. When can you start?|I can start on Monday.|Pazartesi başlayabileceğini söyle.
Do you have a question for me?|Do I have to work at the weekend?|Hafta sonu çalışmak zorunda olup olmadığını sor.`,own:["Mülakattasın: “Bana kendinizden ve işinizden söz edin.” Yaklaşık 45 saniye:",["Adın ve şu anki işin","Önceki bir işin ya da okulun","Orada ne yaptığın","Güçlü bir yanın","Neden bu işi istediğin"],["My name is …","At the moment I work as …","Before that, I …","I learned to …","I want to … because …"],"My name is Deniz. At the moment I work part-time as a shop assistant. Before that, I worked in a visa office for two years. I helped customers and checked their papers. I learned to stay calm with difficult people. I want this job because I speak three languages and I would like to use them."]},
y:{title:"İşe başvur",scene:"Bir otel resepsiyonist arıyor. Müdüre e-posta yaz.",task:"Başvuru e-postası yaz. En az 5 cümle, 50 kelime civarı.",points:["İlanı nerede gördüğün","Kendin ve konuştuğun diller","Deneyimin (geçmiş zaman)","Neden bu işi istediğin","Ne zaman başlayabileceğin ya da bir soru"],starts:["Dear …,","I saw your job advert …","I would like to apply for …","I worked as … for …","I can start …","Best wishes,"],must:[["\\bapply\\b|\\bjob\\b","Hangi işi istediğini yazdın"],["\\b(worked|was|helped|studied|started|learned|had)\\b","Deneyimini geçmiş zamanla yazdın"]],sample:"Dear Mr Hill,\n\nI saw your job advert online and I would like to apply for the job of receptionist. I speak Turkish, English and German. I worked in a visa office for two years. I answered the phone and helped a lot of customers. I am calm and hard-working. I want to work in a hotel to meet people from different countries.\n\nIs it possible to start in March?\n\nBest wishes,\nDeniz"},
t:{scene:"Blue Sky Travel'da ilk hafta.",r:`Paul was unemployed for a year, but last week he found a job in a factory.|Paul şimdi nerede çalışıyor?|In a factory|In a shop;He is unemployed.
Nina does overtime to pay for her holiday.|Nina neden fazla mesai yapıyor?|To pay for a holiday|To help a colleague;To get a new job
The interview is on Tuesday, not Thursday. Bring your CV.|Mülakat hangi gün?|Tuesday|Thursday;Monday`,l:`m: Why did you change your job? ~f: The salary was too low.|Kadın neden iş değiştirdi?|Maaş düşüktü|Patron kabaydı;Yol uzundu
f: Did you send your CV? ~m: No, the printer didn't work.|Adam neden göndermedi?|Yazıcı çalışmadı|Unuttu;İlan eskiydi
m2: I started as a mechanic, but now I am the manager.|Adam şimdi ne iş yapıyor?|Müdür|Tamirci;Pilot`,y:`Neden bu işi seçtin?|Why did you choose this job?
İşe başvurmak istiyorum.|I want to apply for the job.;I would like to apply for the job.;I'd like to apply for the job.
Yarı zamanlı çalışıyorum.|I work part-time.;I am working part-time.`,s:`Yarın mülakatın olduğunu söyle.|I have an interview tomorrow.
Nerede çalıştığını sor (geçmiş).|Where did you work?
İki yıllık deneyimin olduğunu söyle.|I have two years of experience.`}});
