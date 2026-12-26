K({k:"work",name:"İş ve okul",story:"Mert, kafede garson olarak yarım gün çalışmak istiyor ve ilk iş görüşmesine gidiyor. Bu konuda işini ve okulunu anlatmayı, soru sormayı öğreneceksin.",
can:["Basit bir iş ilanını ve iş mesajını anlarsın.","Kısa bir iş görüşmesini anlarsın.","İşini anlatır, basit iş sorularına cevap verirsin.","İş için kısa bir başvuru mesajı yazarsın."],
w:`Meslekler|Kursta herkes ne iş yaptığını söylüyor.
job|iş|I need a job.|İşe ihtiyacım var.
work|çalışmak, iş|I work in a bank.|Bankada çalışıyorum.
teacher|öğretmen|Ms Green is a teacher.|Bayan Green öğretmen.
student|öğrenci|Sam is a student.|Sam öğrenci.
nurse|hemşire|Lucy is a nurse.|Lucy hemşire.
driver|şoför|My father is a driver.|Babam şoför.
waiter|garson|The waiter is friendly.|Garson cana yakın.
engineer|mühendis|Adam is an engineer.|Adam mühendis.
police officer|polis memuru|She is a police officer.|O (kadın) polis memuru.
boss|patron|My boss is kind.|Patronum nazik.
who|kim|Who is your boss?|Patronun kim?

İş yerinde|Tom işini Mert'e anlatıyor.
company|şirket|Tom works for a big company.|Tom büyük bir şirkette çalışıyor.
meeting|toplantı|The meeting is at ten.|Toplantı onda.
computer|bilgisayar|My computer is old.|Bilgisayarım eski.
email|e-posta|I write a lot of emails.|Çok e-posta yazarım.
phone|telefon|My phone is on the table.|Telefonum masanın üstünde.
use|kullanmak|I use a computer at work.|İşte bilgisayar kullanırım.
speak|konuşmak (dil)|I speak Turkish and English.|Türkçe ve İngilizce konuşurum.
talk|konuşmak, sohbet etmek|We talk at lunch.|Öğle yemeğinde sohbet ederiz.
tell|anlatmak, söylemek|Tell me about your job.|Bana işini anlat.
important|önemli|This email is important.|Bu e-posta önemli.
interesting|ilginç|My job is interesting.|İşim ilginç.
boring|sıkıcı|The meeting is boring.|Toplantı sıkıcı.

Okulda|Kursta sınav haftası.
school|okul|The children are at school.|Çocuklar okulda.
university|üniversite|Sam goes to university.|Sam üniversiteye gidiyor.
class|sınıf, ders|Our class is small.|Sınıfımız küçük.
lesson|ders|The lesson is easy.|Ders kolay.
homework|ev ödevi|I do my homework at night.|Ödevimi gece yaparım.
exam|sınav|The exam is difficult.|Sınav zor.
learn|öğrenmek|I learn English every day.|Her gün İngilizce öğrenirim.
study|ders çalışmak|We study together.|Birlikte ders çalışırız.
teach|öğretmek|She teaches English.|O (kadın) İngilizce öğretir.
understand|anlamak|I don't understand.|Anlamıyorum.

Çantamda|Mert ders çantasını hazırlıyor.
book|kitap|Open your books.|Kitaplarınızı açın.
pen|tükenmez kalem|Can I use your pen?|Kalemini kullanabilir miyim?
pencil|kurşun kalem|The pencil is short.|Kurşun kalem kısa.
paper|kâğıt|I need some paper.|Biraz kâğıda ihtiyacım var.
word|kelime|What does this word mean?|Bu kelime ne demek?
question|soru|I have a question.|Bir sorum var.
answer|cevap|I don't know the answer.|Cevabı bilmiyorum.
write|yazmak|Write your name here.|Adını buraya yaz.
read|okumak|I read in the evening.|Akşam okurum.
easy|kolay|The first question is easy.|İlk soru kolay.
difficult|zor|This word is difficult.|Bu kelime zor.
kind|nazik|The new boss is very kind.|Yeni patron çok nazik.
friendly|cana yakın|The people here are friendly.|Buradaki insanlar cana yakın.`,
g:{title:"do / does ile soru ve me, him, her",scene:"Mert görüşmede hem cevap verecek hem soru soracak.",rules:[
{h:"Soru: Do you…? Does she…?",p:"Do ve Does ile soru kurarken fiil yalın kalır, -s almaz. Where, what, when gibi kelimeler en başa gelir: Where do you work?",t:[["Do you work here?","","Burada mı çalışıyorsun?"],["Does he speak English?","","İngilizce konuşuyor mu?"],["Where does she work?","","Nerede çalışıyor?"]],ex:[["What do you do?","Ne iş yaparsın?"],["Does Tom like his job?","Tom işini seviyor mu?"]],
gaps:[["___ you speak English?","Do",["Does","Are"],"İngilizce konuşuyor musun?","You ile Do."],["___ Lucy work in a hospital?","Does",["Do","Is"],"Lucy hastanede mi çalışıyor?","Lucy = she, Does."],["Where does Tom ___?","work",["works","working"],"Tom nerede çalışıyor?","Does varsa fiil yalın kalır."],["What ___ you do?","do",["does","are"],"Ne iş yaparsın?","You ile do."],["When ___ the lesson start?","does",["do","is"],"Ders ne zaman başlıyor?","The lesson = it, does."]]},
{h:"Beni, onu, bize: me, him, her, us, them",p:"Fiilden ya da with, for, to gibi kelimelerden sonra I yerine me, he yerine him gelir: Call me. Work with him.",t:[["I → me","he → him","she → her"],["we → us","they → them","it → it"]],ex:[["My boss likes me.","Patronum beni sever."],["Can you help us?","Bize yardım eder misin?"]],
gaps:[["Can you call ___?","me",["I","my"],"Beni arar mısın?","Fiilden sonra me."],["Tom is my boss. I work with ___.","him",["he","his"],"Tom patronum. Onunla çalışıyorum.","With'ten sonra, erkek için him."],["Lucy is ill. I am going to help ___.","her",["she","hers"],"Lucy hasta. Ona yardım edeceğim.","Kadın için her."],["The questions are difficult. I don't understand ___.","them",["they","it"],"Sorular zor. Onları anlamıyorum.","Birden çok şey: them."]]}]},
c:{title:"İşini anlat",scene:"Mert görüşmeden önce cevaplarını yazıyor.",b:`I work in a small café.|Küçük bir kafede çalışıyorum.
Do you speak English?|İngilizce konuşuyor musun?
My sister works in an office.|Kız kardeşim ofiste çalışıyor.
What time do you start work?|İşe kaçta başlıyorsun?
I don't understand this word.|Bu kelimeyi anlamıyorum.
My boss is very friendly.|Patronum çok cana yakın.`,y:`Ne iş yaparsın?|What do you do?;What is your job?|What do you…?
Ben öğrenciyim.|I am a student.|Meslekten önce a gelir
O (kadın) nerede çalışıyor?|Where does she work?|does + yalın fiil
Bana yardım eder misin?|Can you help me?|bana = me`},
r:{title:"Garson aranıyor",scene:"Mert kafenin kapısında bu ilanı görüyor.",intro:"İlanı oku: iş ne, ne zaman, kim uygun?",gloss:"We need=arıyoruz, ihtiyacımız var;at the weekend=hafta sonu;pounds=sterlin;an hour=saatte;about=hakkında",text:["Job: waiter in a small café","Green Park Café needs a new waiter. The job is on Friday evening and at the weekend. You start at four and finish at nine.","Are you friendly and fast? Do you like people? Do you speak English? It is not a problem if your English is not very good. We are kind!","You don't need to cook. You bring the food and talk to the customers. The job is 12 pounds an hour, and you eat for free.","Send an email to our boss, Mrs Brown. Tell her about you."],qs:`İş ne?|Waiter|Cook;Driver|Green Park Café needs a new waiter.
İş ne zaman?|Friday evening and the weekend|Every morning;Monday to Thursday|The job is on Friday evening and at the weekend.
Kaçta bitiyor?|At nine|At four;At twelve|You start at four and finish at nine.
Garson ne yapmıyor?|Cook|Talk to customers;Bring the food|You don't need to cook.
Kime e-posta yazılacak?|Mrs Brown|Ms Green;The waiter|Send an email to our boss, Mrs Brown.`},
l:{title:"İş görüşmesi",scene:"Mert, Bayan Brown'un karşısında. Biraz heyecanlı.",lines:`Boss f: Hello, Mert. Sit down, please. Tell me about you.|Merhaba Mert. Oturun lütfen. Bana kendinizden söz edin.
Mert m: I am from Turkey. I am a student and I live near here.|Türkiye'denim. Öğrenciyim ve yakında oturuyorum.
Boss f: What do you study?|Ne okuyorsunuz?
Mert m: I study English in the morning.|Sabahları İngilizce öğreniyorum.
Boss f: Do you work now?|Şu an çalışıyor musunuz?
Mert m: No, I don't. But my uncle has a restaurant, and I often help him.|Hayır. Ama amcamın restoranı var, ona sık sık yardım ederim.
Boss f: Great! Do you speak Turkish with the customers there?|Harika! Orada müşterilerle Türkçe mi konuşuyorsunuz?
Mert m: Yes, and a little English. Is this job difficult?|Evet, biraz da İngilizce. Bu iş zor mu?
Boss f: No, but we are busy on Saturday. Can you start on Friday?|Hayır ama cumartesi yoğun oluyoruz. Cuma başlayabilir misiniz?
Mert m: Yes, I can! Thank you very much!|Evet! Çok teşekkür ederim!`,qs:`Mert ne yapıyor?|He is a student.|He is a waiter.;He is a teacher.|1
Mert ne zaman derste?|In the morning|In the evening;At the weekend|3
Restoran kimin?|His uncle's|His father's;His boss's|5
Kafe ne zaman yoğun?|On Saturday|On Friday;On Monday|8
Mert işe ne zaman başlıyor?|On Friday|On Saturday;Tomorrow|8`},
s:{title:"İş görüşmesinde sen",scene:"Bu kez görüşmede sen varsın.",rep:`I am a student.|Ben öğrenciyim.
I speak Turkish and English.|Türkçe ve İngilizce konuşurum.
What time do I start?|İşe kaçta başlıyorum?
I don't understand the question.|Soruyu anlamıyorum.
My job is interesting.|İşim ilginç.`,me:"Aday",other:"Patron",role:`Hello. What do you do?|I am a student.|Öğrenci olduğunu söyle.
Do you speak English?|Yes, I speak a little English.|Evet de, biraz İngilizce konuştuğunu söyle.
Can you work at the weekend?|Yes, I can work on Saturday.|Evet de, cumartesi çalışabileceğini söyle.
Great. Do you have a question?|What time do I start?|Kaçta başlayacağını sor.
At nine. See you on Saturday!|Thank you very much.|Çok teşekkür et.`,own:["İşini ya da okulunu anlat. Yaklaşık 40 saniye:",["Ne iş yaptığın ya da ne okuduğun","Nerede ve ne zaman","Her gün ne yaptığın","İşin nasıl olduğu"],["I am a …","I work in a …","I start at … and finish at …","I use …","My job is … because …"],"I am a teacher. I work in a big school in Ankara. I start at eight and finish at three. I use a computer and a lot of books. My job is interesting because the children are friendly. I love it."]},
y:{min_w:35,title:"İşe başvur",scene:"Kafedeki işi sen de istiyorsun. Bayan Brown'a e-posta yaz.",order:["Dear Mrs Brown,","I would like the job in your café.","I am a student and I live near here.","I speak Turkish and a little English.","Can I start on Friday?","Mert"],task:"Şimdi kendi başvurunu yaz. En az 5 cümle, 35 kelime civarı.",points:["Dear ile başla","Hangi işi istediğini yaz","Ne yaptığını ve hangi dilleri konuştuğunu yaz","Nasıl biri olduğunu yaz","İş hakkında bir soru sor"],starts:["Dear Mrs Brown,","I would like the job …","I am a …","I speak …","I am friendly and …","What time …?"],must:[["\\b(job|work)\\b","İşten söz ettin"],["\\bspeak\\b","Konuştuğun dilleri yazdın"]],sample:"Dear Mrs Brown,\n\nI would like the job in your café. My name is Deniz and I am a student. I speak Turkish and English. I am friendly and I like people. My aunt has a small shop and I often help her at the weekend.\n\nWhat time does the job start?\n\nDeniz"},
t:{scene:"Mert'in kafedeki ilk günü.",r:`Adam is an engineer. He works for a big company.|Adam ne iş yapıyor?|He is an engineer.|He is a driver.;He is a teacher.
The meeting is at two. Don't forget your computer.|Toplantı kaçta?|At two|At ten;At four
Sam studies in the library because his room is noisy.|Sam nerede çalışıyor?|In the library|In his room;In the café`,l:`f: What do you do? ~m: I am a nurse.|Adam ne iş yapıyor?|Hemşire|Doktor;Garson
m: The exam is easy, but the homework is difficult.|Zor olan ne?|Ödev|Sınav;Ders
f: Can I use your phone, please?|Kadın ne istiyor?|Telefonu kullanmak|Kalem almak;Kitap okumak`,y:`Ofiste çalışıyorum.|I work in an office.
Bir sorum var.|I have a question.
İngilizce konuşuyor musun?|Do you speak English?`,s:`Ne iş yaptığını sor.|What do you do?
Türkçe ve İngilizce konuştuğunu söyle.|I speak Turkish and English.
Anlamadığını söyle.|I don't understand.`}});
