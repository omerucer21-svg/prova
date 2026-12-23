K({k:"body",name:"Vücut ve sağlık",story:"Mert bugün hasta ve kursa gidemiyor. Elif onu doktora götürüyor. Bu konuda neren ağrıyor, neyin var, bunları anlatmayı öğreneceksin.",
can:["Hastalığını anlatan kısa bir mesajı anlarsın.","Doktorla hasta arasındaki basit konuşmayı anlarsın.","Doktora neyin olduğunu söylersin.","Hasta olduğunu haber veren kısa bir mesaj yazarsın."],
w:`Başım ve yüzüm|Mert sabah aynaya bakıyor. Yüzü solgun.
head|baş, kafa|My head hurts.|Başım ağrıyor.
face|yüz|Your face is red.|Yüzün kırmızı.
eye|göz|I have brown eyes.|Kahverengi gözlerim var.
ear|kulak|My left ear hurts.|Sol kulağım ağrıyor.
nose|burun|My nose is red.|Burnum kırmızı.
mouth|ağız|Open your mouth, please.|Ağzını aç lütfen.
tooth|diş|This tooth hurts.|Bu diş ağrıyor.
hair|saç|Elif has long hair.|Elif'in uzun saçı var.
neck|boyun|My neck hurts.|Boynum ağrıyor.
hurt|ağrımak, acımak|My eyes hurt.|Gözlerim ağrıyor.

Kollar ve bacaklar|Mert yataktan kalkamıyor, her yeri ağrıyor.
body|vücut|My body hurts.|Vücudum ağrıyor.
arm|kol|My arm hurts.|Kolum ağrıyor.
hand|el|Wash your hands.|Ellerini yıka.
finger|parmak|I have ten fingers.|On parmağım var.
back|sırt|My back hurts.|Sırtım ağrıyor.
stomach|mide, karın|My stomach is full.|Karnım tok.
leg|bacak|My legs are tired.|Bacaklarım yorgun.
foot|ayak|My left foot hurts.|Sol ayağım ağrıyor.
heart|kalp|You have a healthy heart.|Sağlıklı bir kalbin var.
sit|oturmak|Sit here, please.|Buraya otur lütfen.
stand|ayakta durmak|Stand here, please.|Burada dur lütfen.

Hastayım|Elif soruyor: “Neyin var?”
ill|hasta|I am ill today.|Bugün hastayım.
sick|hasta|The baby is sick.|Bebek hasta.
healthy|sağlıklı|Fruit is healthy.|Meyve sağlıklıdır.
tired|yorgun|I am very tired.|Çok yorgunum.
pain|ağrı|I have a pain in my back.|Sırtımda bir ağrı var.
headache|baş ağrısı|I have a headache.|Başım ağrıyor.
cold|soğuk algınlığı|I have a cold.|Soğuk algınlığım var.
fever|ateş|Mert has a fever.|Mert'in ateşi var.
feel|hissetmek|I feel bad today.|Bugün kendimi kötü hissediyorum.
bad|kötü|I feel very bad.|Kendimi çok kötü hissediyorum.

Doktorda|Mert ile Elif doktorun odasında.
doctor|doktor|The doctor is here.|Doktor burada.
hospital|hastane|The hospital is near.|Hastane yakın.
dentist|diş hekimi|My dentist is a kind woman.|Diş hekimim nazik bir kadın.
medicine|ilaç|Take this medicine.|Bu ilacı al.
help|yardım etmek|Can you help me?|Bana yardım eder misin?
see|görmek|I can see you.|Seni görebiliyorum.
hear|duymak|Can you hear me?|Beni duyabiliyor musun?
good|iyi|This is a good doctor.|Bu iyi bir doktor.
well|iyi (sağlık)|I am not well.|İyi değilim.
please|lütfen|Sit down, please.|Otur lütfen.
thank you|teşekkür ederim|Thank you, doctor.|Teşekkür ederim doktor.
sorry|üzgünüm, özür dilerim|I am sorry, I am late.|Özür dilerim, geç kaldım.`,
g:{title:"have / has",scene:"Mert neyi olduğunu anlatmak istiyor.",rules:[
{h:"Var demek: have, has",p:"Bir şeyin sende olduğunu have ile söylersin. He, she ve it ile has olur. Hastalıkta da bu kalıp kullanılır: I have a headache.",t:[["I / you / we / they","have","bende, sende… var"],["he / she / it","has","onda var"]],ex:[["I have a cold.","Soğuk algınlığım var."],["She has a fever.","Onun (kadın) ateşi var."]],
gaps:[["I ___ a headache.","have",["has","am"],"Başım ağrıyor.","I ile have kullanılır."],["Mert ___ a fever.","has",["have","is"],"Mert'in ateşi var.","Mert = he, o yüzden has."],["We ___ a good doctor.","have",["has","are"],"İyi bir doktorumuz var.","We ile have."],["Elif ___ long hair.","has",["have","is"],"Elif'in uzun saçı var.","Elif = she, o yüzden has."],["They ___ a cold.","have",["has","are"],"Onların soğuk algınlığı var.","They ile have."]]},
{h:"Yok demek ve sormak",p:"Olumsuzda don't have, he ve she ile doesn't have denir. Soru Do ya da Does ile başlar. Doesn't ve Does varsa has değil have gelir.",t:[["I don't have","","bende yok"],["He doesn't have","","onda yok"],["Do you have…?","","sende var mı?"],["Does she have…?","","onda var mı?"]],ex:[["I don't have a fever.","Ateşim yok."],["Do you have a cold?","Soğuk algınlığın mı var?"]],
gaps:[["I ___ have a fever.","don't",["doesn't","not"],"Ateşim yok.","I ile don't."],["He ___ have a headache.","doesn't",["don't","isn't"],"Onun başı ağrımıyor.","He ile doesn't."],["___ you have a cold?","Do",["Does","Are"],"Soğuk algınlığın mı var?","You ile soru Do ile başlar."],["Does she ___ a fever?","have",["has","having"],"Onun ateşi var mı?","Does varsa have gelir, has gelmez."]]}]},
c:{title:"Neyin var?",scene:"Elif doktoru arıyor. Mert cümleleri hazırlıyor.",b:`I am ill today.|Bugün hastayım.
I have a headache.|Başım ağrıyor.
He has a fever.|Onun (erkek) ateşi var.
My back hurts.|Sırtım ağrıyor.
Do you have a cold?|Soğuk algınlığın mı var?
I don't have a fever.|Ateşim yok.`,y:`Çok yorgunum.|I am very tired.|very = çok
Onun (kadın) başı ağrıyor.|She has a headache.|She ile has
Bacağım ağrıyor.|My leg hurts.|Tek bir şey ağrıyorsa hurts
İyi değilim.|I am not well.|not, am'den sonra gelir`},
r:{title:"Mert kursa gelemiyor",scene:"Mert öğretmeni Bayan Green'e mesaj yazıyor.",intro:"Mert neden gelmediğini anlatıyor. Önce bir kez baştan sona oku.",gloss:"Dear=Sevgili, Sayın;today=bugün;in bed=yatakta;at home=evde;tomorrow=yarın;See you=Görüşürüz",text:["Dear Ms Green,","I am sorry, but I am ill today. I have a cold and a fever. My head hurts and I am very tired.","I am at home in bed. My sister Elif is with me. She has some medicine for me.","My doctor is a kind man. He says: “No English class today!”","See you on Monday,","Mert"],qs:`Mert'in nesi var?|A cold and a fever|A pain in his back;A bad tooth|I have a cold and a fever.
Neresi ağrıyor?|His head|His leg;His stomach|My head hurts and I am very tired.
Mert nerede?|At home|At the hospital;In the English class|I am at home in bed.
Yanında kim var?|His sister|His doctor;His teacher|My sister Elif is with me.
“Mert is in class today.” Doğru mu, yanlış mı?|False (yanlış)|True (doğru)|No English class today!`},
l:{title:"Doktorda",scene:"Mert, doktorun karşısında oturuyor.",lines:`Doctor f: Hello, Mert. Sit down, please.|Merhaba Mert. Otur lütfen.
Mert m: Thank you.|Teşekkür ederim.
Doctor f: How do you feel today?|Bugün kendini nasıl hissediyorsun?
Mert m: I feel bad. I have a headache.|Kötü hissediyorum. Başım ağrıyor.
Doctor f: Do you have a fever?|Ateşin var mı?
Mert m: Yes, I do. And I am very tired.|Evet, var. Ve çok yorgunum.
Doctor f: Does your stomach hurt?|Karnın ağrıyor mu?
Mert m: No, it doesn't.|Hayır, ağrımıyor.
Doctor f: Open your mouth, please. OK, you have a cold.|Ağzını aç lütfen. Tamam, soğuk algınlığın var.
Mert m: Do I need medicine?|İlaca ihtiyacım var mı?
Doctor f: Yes. Take this medicine and drink a lot of water.|Evet. Bu ilacı al ve bol su iç.
Mert m: Thank you, doctor.|Teşekkür ederim doktor.`,qs:`Mert'in neresi ağrıyor?|His head|His stomach;His foot|3
Ateşi var mı?|Evet, var|Hayır, yok;Söylenmiyor|5
Karnı ağrıyor mu?|Hayır|Evet;Söylenmiyor|7
Doktor ne diyor, nesi var?|A cold|A bad tooth;A pain in his back|8
Mert ne içecek?|Water|Coffee;Juice|10`},
s:{title:"Doktora anlat",scene:"Bu kez hasta sensin. Doktor sana soruyor.",rep:`I feel bad.|Kendimi kötü hissediyorum.
I have a headache.|Başım ağrıyor.
My back hurts.|Sırtım ağrıyor.
I don't have a fever.|Ateşim yok.
Can you help me?|Bana yardım eder misiniz?`,me:"Hasta",other:"Doktor",role:`Hello. How do you feel today?|I feel bad.|Kendini kötü hissettiğini söyle.
Do you have a headache?|Yes, I have a headache.|Evet de, başının ağrıdığını söyle.
Do you have a fever?|No, I don't have a fever.|Hayır de, ateşin olmadığını söyle.
Where does it hurt?|My back hurts.|Sırtının ağrıdığını söyle.
Take this medicine, please.|Thank you, doctor.|Doktora teşekkür et.`,own:["Hastasın ve bir arkadaşını arıyorsun. Yaklaşık 30 saniye konuş ve bunları söyle:",["Kendini nasıl hissettiğin","Neyin olduğu","Neresinin ağrıdığı","Neyin olmadığı"],["I feel …","I have a …","My … hurts.","I don't have …","Can you help me?"],"Hello! I am ill today. I feel very bad. I have a cold and my head hurts. I am tired. I don't have a fever. Can you help me?"]},
y:{title:"Hasta mesajı yaz",scene:"Bugün derse gelemiyorsun, öğretmenine haber ver.",order:["Dear Ms Green,","I am sorry, but I am ill today.","I have a headache and a fever.","I am at home in bed.","See you tomorrow,","Anna"],task:"Şimdi kendi mesajını yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Özür dile, hasta olduğunu yaz","Neyin olduğunu ve neresinin ağrıdığını yaz","Nerede olduğunu yaz","Vedalaş"],starts:["Dear …,","I am sorry, but …","I have a …","My … hurts.","I am at home.","See you …"],must:[["\\b(ill|sick|not well)\\b","Hasta olduğunu yazdın"],["\\bhave\\b|\\bhurts?\\b","Neyin olduğunu yazdın"]],sample:"Dear Ms Green,\n\nI am sorry, but I am ill today. I have a cold and a headache. My back hurts too. I don't have a fever, but I am very tired. I am at home with my mother. She has medicine for me.\n\nSee you tomorrow,\nDeniz"},
t:{scene:"Birkaç gün sonra klinikte başka hastalar da var.",r:`Tom has a bad tooth. He is at the dentist.|Tom nerede?|At the dentist|At home;At the hospital
Anna is tired, but she is not ill.|Anna'nın durumu ne?|She is tired.|She is ill.;She has a fever.
Luna has a cold. Her nose is red.|Luna'nın nesi var?|A cold|A headache;A bad tooth`,l:`f: I have a pain in my back.|Neresi ağrıyor?|Sırtı|Bacağı;Başı
m: Do you have a fever? ~f: No, I don't.|Kadının ateşi var mı?|Hayır, yok|Evet, var;Söylenmiyor
m: My son is ill. He has a headache.|Kim hasta?|Oğlu|Kızı;Eşi`,y:`Başım ağrıyor.|I have a headache.;My head hurts.
Onun (erkek) ateşi var.|He has a fever.
Ben hastayım.|I am ill.;I am sick.`,s:`Kendini kötü hissettiğini söyle.|I feel bad.
Sırtının ağrıdığını söyle.|My back hurts.
Yardım iste.|Can you help me?`}});
