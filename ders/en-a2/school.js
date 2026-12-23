K({k:"school",name:"Okul ve eğitim",story:"Mert ile Anna haziranda İngilizce sınavına girecek. Akşam kursuna yazılıyorlar, evde kelime kartları her yerde. Kuralları anlamayı ve öğrenme yollarını konuşmayı öğreneceksin.",
can:["Kurs kurallarını ve sınav bilgisini anlarsın.","Öğretmenle yapılan konuşmayı anlarsın.","Okul yıllarını ve nasıl çalıştığını anlatırsın.","Kursa bilgi soran e-posta yazarsın."],
w:`Dersler|Kursun panosunda uzun bir ders listesi asılı.
subject|ders, konu|My favourite subject was art.|En sevdiğim ders resimdi.
maths|matematik|I was bad at maths.|Matematikte kötüydüm.
history|tarih|History is interesting.|Tarih ilginçtir.
geography|coğrafya|In geography we learned about rivers.|Coğrafyada nehirleri öğrendik.
science|fen bilimleri|Our science teacher was funny.|Fen öğretmenimiz komikti.
art|resim, sanat|She teaches art to children.|Çocuklara resim öğretiyor.
language|dil|Which languages do you speak?|Hangi dilleri konuşuyorsun?
grammar|dil bilgisi|This grammar rule is easy.|Bu dil bilgisi kuralı kolay.
dictionary|sözlük|Look it up in the dictionary.|Ona sözlükten bak.
notebook|defter|Write it in your notebook.|Defterine yaz.
rubber|silgi|Can I use your rubber?|Silgini kullanabilir miyim?

Okullar|Anna ile Mert okul yıllarını karşılaştırıyor.
primary school|ilkokul|I walked to primary school.|İlkokula yürüyerek giderdim.
secondary school|ortaokul ve lise|Secondary school was difficult.|Ortaokul ve lise zordu.
college|yüksekokul|He studied cooking at college.|Yüksekokulda aşçılık okudu.
degree|lisans diploması|She has a degree in history.|Tarih diploması var.
pupil|öğrenci (okul)|There are thirty pupils in the class.|Sınıfta otuz öğrenci var.
head teacher|okul müdürü|The head teacher knows every name.|Okul müdürü herkesin adını biliyor.
classroom|sınıf|Our classroom is on the first floor.|Sınıfımız birinci katta.
term|dönem|The new term starts in April.|Yeni dönem nisanda başlıyor.
course|kurs|The course is on Tuesday evening.|Kurs salı akşamı.

Sınav yolu|Buzdolabının üstünde bile kelime kartı var.
mark|not, puan|I got a good mark in the test.|Sınavdan iyi not aldım.
pass|geçmek (sınavı)|I want to pass the exam.|Sınavı geçmek istiyorum.
fail|kalmak (sınavda)|He failed his first exam.|İlk sınavından kaldı.
practise|pratik yapmak|I practise every day.|Her gün pratik yaparım.
revise|tekrar etmek (sınav için)|We revise together on Sunday.|Pazar günü birlikte tekrar ederiz.
mistake|hata|Everyone makes mistakes.|Herkes hata yapar.
correct|doğru, düzeltmek|Is this answer correct?|Bu cevap doğru mu?
explain|açıklamak|Can you explain this word?|Bu kelimeyi açıklar mısın?
repeat|tekrarlamak|Could you repeat that, please?|Tekrarlar mısınız lütfen?
spell|harf harf söylemek|How do you spell your name?|Adın nasıl yazılıyor?

Sınıfta|Öğretmen ilk derste kuralları söylüyor.
allow|izin vermek|They don't allow phones here.|Burada telefona izin vermiyorlar.
enter|girmek|Enter the room quietly.|Odaya sessizce girin.
hard|zor, sert|The last question was hard.|Son soru zordu.
quick|hızlı, çabuk|I have a quick question.|Hızlı bir sorum var.
slowly|yavaşça|Please speak slowly.|Lütfen yavaş konuşun.
almost|neredeyse|It is almost nine.|Neredeyse dokuz.
if|eğer|Ask me if you don't understand.|Anlamazsan bana sor.
else|başka|What else do you need?|Başka neye ihtiyacın var?`,
g:{title:"must / mustn't ve carefully, well",scene:"Sınav kâğıdının ilk sayfası baştan sona kural.",rules:[
{h:"Kural koymak: must, mustn't",p:"Must + yalın fiil güçlü bir kuralı, mustn't ise yasağı anlatır: You must be quiet. You mustn't talk. Dikkat: don't have to yasak değildir, gerek olmadığını söyler: You don't have to bring a pen.",t:[["You must write in pen.","","Tükenmezle yazmalısın."],["You mustn't use a phone.","yasak","Telefon kullanmamalısın."],["You don't have to pay.","gerek yok","Ödemen gerekmiyor."]],ex:[["You must arrive before nine.","Dokuzdan önce gelmelisiniz."],["You mustn't eat in the classroom.","Sınıfta yemek yememelisiniz."]],
gaps:[["You ___ be late for the exam.","mustn't",["don't have to","must"],"Sınava geç kalmamalısın.","Yasak: mustn't."],["You must ___ your name here.","write",["to write","writing"],"Adını buraya yazmalısın.","Must'tan sonra to gelmez, fiil yalın kalır."],["The course is free. You ___ pay.","don't have to",["mustn't","must"],"Kurs ücretsiz. Ödemen gerekmiyor.","Gerek yok: don't have to."],["Be quiet! You ___ talk in the exam.","mustn't",["must","have to"],"Sessiz ol! Sınavda konuşmamalısın.","Yasak: mustn't."],["She ___ bring her passport.","must",["musts","must to"],"Pasaportunu getirmeli.","Must hiç -s ve to almaz."]]},
{h:"Nasıl: slowly, carefully, well",p:"Bir işin nasıl yapıldığını sıfat + -ly anlatır: slow → slowly, careful → carefully, easy → easily. Üç tanesi farklıdır: good → well, fast → fast, hard → hard.",t:[["a careful driver","He drives carefully.","dikkatli"],["a quick answer","He answered quickly.","hızlı"],["good English","She speaks well.","iyi"],["a hard worker","He works hard.","çok, sıkı"]],ex:[["Read the questions carefully.","Soruları dikkatle oku."],["Anna speaks English very well.","Anna çok iyi İngilizce konuşuyor."]],
gaps:[["Please speak ___. I am learning.","slowly",["slow","slower"],"Lütfen yavaş konuş. Öğreniyorum.","Nasıl konuş? slowly."],["Mert speaks English ___.","well",["good","goodly"],"Mert iyi İngilizce konuşuyor.","Good → well."],["Anna studied ___ for the exam.","hard",["hardly","harder"],"Anna sınava çok çalıştı.","Hard değişmez."],["Read the text ___.","carefully",["careful","carefuly"],"Metni dikkatle oku.","Careful → carefully."],["It was an ___ question.","easy",["easily","easier"],"Kolay bir soruydu.","İsmi anlatıyor: sıfat, easy."]]}]},
c:{title:"Sınav konuşmaları",scene:"Mutfakta Mert ile Anna birbirini soru yağmuruna tutuyor.",b:`You must arrive before nine.|Dokuzdan önce gelmelisin.
You mustn't use your phone.|Telefonunu kullanmamalısın.
Can you explain this rule, please?|Bu kuralı açıklar mısın lütfen?
I practise speaking every day.|Her gün konuşma pratiği yaparım.
How do you spell your name?|Adın nasıl yazılıyor?
I was bad at maths at school.|Okulda matematikte kötüydüm.`,y:`Lütfen yavaş konuşun.|Please speak slowly.;Speak slowly, please.|slowly
Sınavı geçmek istiyorum.|I want to pass the exam.|pass the exam
Geç kalmamalısın.|You mustn't be late.;You must not be late.|yasak: mustn't
İyi İngilizce konuşuyor.|She speaks English well.;He speaks English well.;She speaks good English.;He speaks good English.|good → well`},
r:{title:"Kursa hoş geldiniz",scene:"İlk derste dağıtılan kâğıt.",intro:"Kuralları oku: ne zorunlu, ne yasak, ne isteğe bağlı?",gloss:"B1 exam=B1 sınavı;at the back=arka tarafta;level test=seviye sınavı;good luck=başarılar",text:["Welcome to our evening English course!","Our classes are on Tuesday and Thursday from seven to nine, in classroom twelve. The term starts on 7 April and ends on 12 June. The exam is on the last Saturday in June.","You must bring a notebook and a pen. You don't have to buy a dictionary, because there are ten at the back of the classroom. You mustn't use your phone in class, but you can record the teacher if you ask first.","Homework is short, but you must do it every week. If you miss a class, write to your teacher. She can send you the exercises.","Don't be afraid of mistakes! Last year eighteen of our twenty students passed the exam. The other two students missed too many classes.","Good luck! Rosa Bell, head teacher"],qs:`Dersler haftada kaç gün?|Two|Three;Seven|Our classes are on Tuesday and Thursday from seven to nine
Ne satın almak gerekmiyor?|A dictionary|A notebook;A pen|You don't have to buy a dictionary
Sınıfta ne yasak?|Using a phone|Asking questions;Making mistakes|You mustn't use your phone in class
Ders kaçırırsan ne yapmalısın?|Write to the teacher|Pay more money;Call a student|If you miss a class, write to your teacher.
Geçen yıl kaç öğrenci sınavdan kaldı?|Two|Eighteen;Twenty|The other two students missed too many classes.`},
l:{title:"Öğretmenle beş dakika",scene:"Dersten sonra Mert öğretmeni Bayan Bell'le konuşuyor.",lines:`Ms Bell f2: You did well in the reading test, Mert. Your mark is eighty.|Okuma sınavında iyiydin Mert. Puanın seksen.
Mert m: Thank you! But I failed the listening, right?|Teşekkürler! Ama dinlemeden kaldım, değil mi?
Ms Bell f2: No, you almost passed. You need five more points.|Hayır, neredeyse geçtin. Beş puan daha gerekiyor.
Mert m: People speak so quickly on the recording.|Kayıtta insanlar çok hızlı konuşuyor.
Ms Bell f2: Do you listen to English at home?|Evde İngilizce dinliyor musun?
Mert m: Not really. I revise grammar on the bus.|Pek değil. Otobüste gramer tekrar ediyorum.
Ms Bell f2: Your grammar is good. You must listen every day, for ten minutes. Listen first, then read the text.|Gramerin iyi. Her gün on dakika dinlemelisin. Önce dinle, sonra metni oku.
Mert m: And if I don't understand a word?|Ya bir kelimeyi anlamazsam?
Ms Bell f2: Don't stop. Write it down and look it up later.|Durma. Yaz, sonra bak.
Mert m: OK. I can start tonight, with Sam's favourite film.|Tamam. Bu akşam Sam'in en sevdiği filmle başlayabilirim.`,qs:`Mert okumadan kaç aldı?|Eighty|Eighteen;Eighty-five|0
Dinleme sınavı nasıl geçti?|He almost passed.|He passed easily.;He didn't take it.|2
Otobüste ne yapıyor?|He revises grammar.|He listens to music.;He reads a novel.|5
Öğretmen ne kadar dinlemesini söylüyor?|Ten minutes a day|Ten minutes a week;An hour a day|6
Bilmediği kelimede ne yapmalı?|Write it down|Stop the recording;Ask a friend|8`},
s:{title:"Okul yılların",scene:"Kursta yanına oturan kişiyle tanışıyorsun.",rep:`Could you repeat that, please?|Tekrarlar mısınız lütfen?
My favourite subject was history.|En sevdiğim ders tarihti.
You mustn't use your phone in class.|Sınıfta telefonunu kullanmamalısın.
I practise speaking every evening.|Her akşam konuşma pratiği yaparım.
Can you explain this word?|Bu kelimeyi açıklar mısın?`,me:"Sen",other:"Nadia",role:`Hi! Why are you taking this course?|I want to pass the exam in June.|Haziranda sınavı geçmek istediğini söyle.
Me too! What was your favourite subject at school?|My favourite subject was geography.|En sevdiğin dersin coğrafya olduğunu söyle.
Really? I was bad at it. How do you practise English?|I listen to English songs every day.|Her gün İngilizce şarkı dinlediğini söyle.
Good idea. What is difficult for you?|Grammar is hard, but I like reading.|Gramerin zor olduğunu ama okumayı sevdiğini söyle.
Do you want to revise together?|Yes, are you free on Sunday?|Evet de, pazar boş mu diye sor.`,own:["Okul yıllarını ve şimdi nasıl öğrendiğini anlat. Yaklaşık 45 saniye:",["Hangi okula gittiğin","Sevdiğin ve sevmediğin ders","İyi ya da kötü bir öğretmen","Şimdi ne öğrendiğin","Nasıl çalıştığın"],["I went to school in …","My favourite subject was …","I was bad at …","Now I am learning …","I practise … every …"],"I went to primary school in a small town. My favourite subject was art, but I was bad at maths. Our science teacher was very serious, but he explained everything well. Now I am learning English. I practise every evening for half an hour and I write new words in my notebook."]},
y:{title:"Kursa sor",scene:"Bir dil okulunun kursuna katılmak istiyorsun.",task:"Okula e-posta yaz. En az 5 cümle, 45 kelime civarı.",points:["Kendini tanıt","Neden bu kursu istediğin","İngilizcede neyin iyi, neyin zor olduğu","Hangi günler gelebileceğin","İki soru sor"],starts:["Dear Sir or Madam,","I would like to join …","I am good at …, but …","I can come on …","Do I have to …?","How much …?"],must:[["\\b(course|class|classes|lesson|lessons)\\b","Hangi kursu istediğini yazdın"],["\\?","Soru sordun"]],sample:"Dear Sir or Madam,\n\nMy name is Deniz and I would like to join your evening course. I want to pass the B1 exam in June. I read English well, but listening is hard for me. I can come on Monday and Wednesday after six.\n\nHow much is the course? Do I have to take a test first?\n\nThank you,\nDeniz"},
t:{scene:"Sınav sabahı, kapının önünde sıra var.",r:`You must turn off your phone, but you don't have to leave it outside.|Telefonla ne yapılmalı?|Turn it off|Leave it outside;Give it to the teacher
Lena failed her driving test in May, but she passed it in July.|Lena sınavı ne zaman geçti?|In July|In May;She didn't pass.
The history course is full. There are two places on the art course.|Hangi kursta yer var?|Art|History;Art and history`,l:`f: Did you like school? ~m: Yes, but I hated maths.|Adam neyi sevmiyordu?|Matematiği|Okulu;Öğretmenleri
m: Can I use a dictionary in the exam? ~f: No, I'm afraid you mustn't.|Sınavda sözlük var mı?|Yasak|Serbest;Gerek yok
f: You made only two mistakes. Well done!|Kız kaç hata yapmış?|İki|On iki;Hiç`,y:`Bu kelimeyi açıklar mısın?|Can you explain this word?;Could you explain this word?
Burada konuşmamalısın.|You mustn't talk here.;You must not talk here.;You mustn't speak here.
Her gün pratik yaparım.|I practise every day.;Every day I practise.`,s:`Yavaş konuşmasını rica et.|Please speak slowly.
En sevdiğin dersin tarih olduğunu söyle.|My favourite subject was history.
Bir şeyi tekrarlamasını rica et.|Could you repeat that, please?`}});
