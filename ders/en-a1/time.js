K({k:"time",name:"Zaman",story:"Mert'in yeni bir düzeni var: sabah kurs, öğleden sonra ders çalışma, akşam Elif'in evi. Bu konuda bir gününü anlatmayı ve saat söylemeyi öğreneceksin.",
can:["Birinin bir gününü anlatan metni ve ders programını anlarsın.","Buluşma günü ve saati konuşulurken anlarsın.","Gününü anlatır, birisiyle saat kararlaştırırsın.","Bir gününü anlatan kısa bir mesaj yazarsın."],
w:`Bir günüm|Mert'in telefonu çalıyor, saat yedi.
time|zaman, saat|What time is it?|Saat kaç?
day|gün|I work every day.|Her gün çalışırım.
morning|sabah|I work in the morning.|Sabahları çalışırım.
afternoon|öğleden sonra|I study in the afternoon.|Öğleden sonra ders çalışırım.
evening|akşam|We eat at home in the evening.|Akşam evde yeriz.
night|gece|Tom works at night.|Tom gece çalışır.
get up|kalkmak (yataktan)|I get up at seven.|Yedide kalkarım.
go|gitmek|I go to class by bus.|Kursa otobüsle giderim.
start|başlamak|The class starts at nine.|Ders dokuzda başlar.
finish|bitmek, bitirmek|The class finishes at one.|Ders birde biter.
early|erken|I get up early.|Erken kalkarım.
late|geç|I am late today.|Bugün geç kaldım.

Haftanın günleri|Ms Green ders programını tahtaya yazıyor.
Monday|pazartesi|My class is on Monday.|Dersim pazartesi.
Tuesday|salı|I go to the park on Tuesday.|Salı günü parka giderim.
Wednesday|çarşamba|We have an exam on Wednesday.|Çarşamba sınavımız var.
Thursday|perşembe|Lucy cooks on Thursday.|Perşembe Lucy yemek yapar.
Friday|cuma|I meet Anna on Friday.|Cuma Anna'yla buluşurum.
Saturday|cumartesi|I get up late on Saturday.|Cumartesi geç kalkarım.
Sunday|pazar|Sunday is a quiet day.|Pazar sakin bir gün.
weekend|hafta sonu|I see Elif at the weekend.|Hafta sonu Elif'i görürüm.
week|hafta|I have class four days a week.|Haftada dört gün dersim var.
today|bugün|Today is Friday.|Bugün cuma.
tomorrow|yarın|See you tomorrow!|Yarın görüşürüz!
yesterday|dün|Yesterday was Sunday.|Dün pazardı.

Ne sıklıkla?|Anna, Mert'e hafta sonlarını soruyor.
always|her zaman|I always drink tea.|Her zaman çay içerim.
usually|genellikle|I usually get up at seven.|Genellikle yedide kalkarım.
often|sık sık|We often eat soup.|Sık sık çorba içeriz.
sometimes|bazen|Sometimes I walk to class.|Bazen kursa yürürüm.
never|asla, hiç|Tom never drinks tea.|Tom hiç çay içmez.
now|şimdi|I am at home now.|Şimdi evdeyim.
later|sonra|See you later!|Sonra görüşürüz!
before|önce|I wash my hands before dinner.|Yemekten önce ellerimi yıkarım.
after|sonra|After class I go home.|Dersten sonra eve giderim.
when|ne zaman|When is your class?|Dersin ne zaman?
busy|meşgul|I am busy today.|Bugün meşgulüm.

Saatler ve mevsimler|Mert takvime bakıyor, Türkiye'ye gideceği ayı arıyor.
hour|saat (süre)|The class is three hours.|Ders üç saat.
minute|dakika|Wait a minute, please.|Bir dakika bekle lütfen.
second|saniye|One second, please.|Bir saniye lütfen.
month|ay|There are twelve months in a year.|Bir yılda on iki ay var.
year|yıl|This year I live in London.|Bu yıl Londra'da yaşıyorum.
January|ocak|My birthday is in January.|Doğum günüm ocakta.
spring|ilkbahar|I love spring.|İlkbaharı çok severim.
summer|yaz|In summer I go to Bursa.|Yazın Bursa'ya giderim.
autumn|sonbahar|The class starts in autumn.|Kurs sonbaharda başlar.
winter|kış|Winter is cold here.|Kış burada soğuktur.
do|yapmak|What do you do on Sunday?|Pazar günü ne yaparsın?`,
g:{title:"he works, she goes ve at / on / in",scene:"Mert, Lucy'nin gününü Anna'ya anlatıyor.",rules:[
{h:"O yapar: he works, she goes",p:"Her zaman yapılan işlerde he, she ve it ile fiile -s gelir. Go, do, wash, finish gibileri -es alır: goes, does. Have, has olur. I, you, we, they ile fiil yalın kalır.",t:[["I work","he works","çalışır"],["I go","she goes","gider"],["I have","it has","var"]],ex:[["Lucy gets up at six.","Lucy altıda kalkar."],["Tom goes to work at night.","Tom gece işe gider."]],
gaps:[["Lucy ___ up at six.","gets",["get","getting"],"Lucy altıda kalkar.","Lucy = she, fiil -s alır."],["I ___ to class at nine.","go",["goes","going"],"Dokuzda kursa giderim.","I ile fiil yalın."],["Tom ___ to work at night.","goes",["go","gos"],"Tom gece işe gider.","Go, -es alır: goes."],["We ___ dinner at seven.","have",["has","haves"],"Yedide akşam yemeği yeriz.","We ile have."],["The class ___ at one.","finishes",["finish","finishs"],"Ders birde biter.","The class = it, finish -es alır."]]},
{h:"Ne zaman: at, on, in",p:"Saatlerde at, günlerde on, ay ve mevsimlerde in kullanılır. Günün bölümlerinde in the morning denir, ama gece için at night.",t:[["at seven","at night","saat, gece"],["on Monday","","gün"],["in January","in summer","ay, mevsim"],["in the morning","","sabahleyin"]],ex:[["The class is on Monday at nine.","Ders pazartesi dokuzda."],["I go home in summer.","Yazın eve giderim."]],
gaps:[["I get up ___ seven.","at",["on","in"],"Yedide kalkarım.","Saatlerde at."],["We have a class ___ Friday.","on",["at","in"],"Cuma dersimiz var.","Günlerde on."],["My birthday is ___ January.","in",["on","at"],"Doğum günüm ocakta.","Aylarda in."],["I drink coffee ___ the morning.","in",["at","on"],"Sabahları kahve içerim.","In the morning."],["Tom works ___ night.","at",["in","on"],"Tom gece çalışır.","Gece için at night."]]}]},
c:{title:"Günüm nasıl geçer?",scene:"Mert bir gününü yazıyor.",b:`I get up at seven.|Yedide kalkarım.
Lucy goes to work early.|Lucy işe erken gider.
We have class on Monday.|Pazartesi dersimiz var.
What time is it?|Saat kaç?
I never drink coffee.|Hiç kahve içmem.
After class I go home.|Dersten sonra eve giderim.`,y:`Ders dokuzda başlar.|The class starts at nine.;The lesson starts at nine.|start + s, saatte at
Cuma günü meşgulüm.|I am busy on Friday.;On Friday I am busy.|Günde on
O (kadın) erken kalkar.|She gets up early.|get + s
Doğum günün ne zaman?|When is your birthday?|ne zaman = when`},
r:{title:"Lucy'nin bir günü",scene:"Mert ev arkadaşı Lucy'yi annesine anlatıyor.",intro:"Lucy'nin gününü sırayla takip et.",gloss:"works in a hospital=hastanede çalışır;bus=otobüs;at home=evde;at the weekend=hafta sonu;goes to bed=yatar",text:["Hello Mum,","You ask about my new home. Sam is a student, but Lucy is a nurse. She works in a hospital.","Lucy gets up at five in the morning. She drinks a coffee and goes to work by bus. She starts at six and finishes at two in the afternoon.","In the afternoon she sleeps for one hour. In the evening we often eat together. On Thursday she cooks for us. Her soup is very good!","She is always tired on Friday, but at the weekend she never gets up before ten.","Mert"],qs:`Lucy ne iş yapıyor?|She is a nurse.|She is a student.;She is a teacher.|She works in a hospital.
Saat kaçta kalkıyor?|At five|At six;At ten|Lucy gets up at five in the morning.
İşi ne zaman bitiyor?|At two in the afternoon|At six in the morning;In the evening|She starts at six and finishes at two in the afternoon.
Lucy ne zaman yemek yapıyor?|On Thursday|On Friday;On Sunday|On Thursday she cooks for us.
Hafta sonu nasıl?|She gets up late.|She gets up early.;She works.|at the weekend she never gets up before ten.`},
l:{title:"Ne zaman buluşalım?",scene:"Anna ve Mert birlikte ders çalışmak istiyor ama ikisi de meşgul.",lines:`Anna f: Mert, the exam is on Wednesday!|Mert, sınav çarşamba günü!
Mert m: I know. When do you study?|Biliyorum. Sen ne zaman çalışıyorsun?
Anna f: Usually at night, after dinner. And you?|Genellikle gece, yemekten sonra. Ya sen?
Mert m: In the morning, before class. Can we study together?|Sabah, dersten önce. Birlikte çalışabilir miyiz?
Anna f: Good idea! Are you free on Monday?|İyi fikir! Pazartesi boş musun?
Mert m: No, I am busy on Monday. Tuesday?|Hayır, pazartesi meşgulüm. Salı?
Anna f: Tuesday afternoon is good. At three?|Salı öğleden sonra olur. Üçte?
Mert m: Class finishes at one. At two?|Ders birde bitiyor. İkide?
Anna f: OK, at two. Don't be late!|Tamam, ikide. Geç kalma!
Mert m: I am never late!|Ben hiç geç kalmam!
Anna f: You are always late, Mert!|Sen hep geç kalırsın Mert!`,qs:`Sınav hangi gün?|On Wednesday|On Monday;On Tuesday|0
Anna genellikle ne zaman çalışıyor?|At night|In the morning;In the afternoon|2
Mert pazartesi nasıl?|Meşgul|Boş;Hasta|5
Hangi gün buluşuyorlar?|On Tuesday|On Monday;On Wednesday|6
Saat kaçta buluşuyorlar?|At two|At three;At one|8`},
s:{title:"Saat kararlaştır",scene:"Bir arkadaşınla buluşma ayarlıyorsun.",rep:`What time is it?|Saat kaç?
I get up at seven.|Yedide kalkarım.
Are you free on Monday?|Pazartesi boş musun?
I am busy today.|Bugün meşgulüm.
See you tomorrow!|Yarın görüşürüz!`,me:"Sen",other:"Anna",role:`Hello! Are you free on Friday?|No, I am busy on Friday.|Hayır de, cuma meşgul olduğunu söyle.
And on Saturday?|Yes, I am free on Saturday.|Evet de, cumartesi boş olduğunu söyle.
Morning or afternoon?|In the afternoon, please.|Öğleden sonra olsun de.
OK. What time?|At three.|Üçte olduğunu söyle.
Great! See you on Saturday.|See you later!|Sonra görüşürüz de.`,own:["Bir gününü anlat. Yaklaşık 40 saniye konuş ve bunları söyle:",["Kaçta kalktığın","Sabah ne yaptığın","Öğleden sonra ne yaptığın","Hafta sonu ne yaptığın"],["I get up at …","In the morning I …","After lunch I …","In the evening I usually …","On Sunday I …"],"I get up at seven. In the morning I drink tea and go to work. I start at nine and finish at six. In the evening I usually cook. On Sunday I get up late and see my family."]},
y:{min_w:35,title:"Bir günüm",scene:"Lucy soruyor: “Türkiye'de günün nasıl geçiyor?”",order:["Hello Mert,","I get up early and go to class at eight.","After class I eat lunch with my son.","In the evening I study for one hour.","When do you study?","Anna"],task:"Şimdi kendi gününü anlat. En az 5 cümle, 35 kelime civarı.",points:["Selam ver","Kaçta kalktığını yaz","Sabah ve öğleden sonra ne yaptığını yaz","Hafta sonunu yaz","Bir soru sor"],starts:["Hello Lucy,","I get up at …","In the morning I …","After … I …","On Sunday I never …","When do you …?"],must:[["\\b(at|on|in) (the )?(\\w+)","at, on ya da in kullandın"],["\\b(always|usually|often|sometimes|never)\\b","Ne sıklıkla yaptığını yazdın"]],sample:"Hello Lucy,\n\nI usually get up at seven. In the morning I have breakfast with my family and go to work by bus. I start at nine and finish at six. After dinner I study English for one hour. On Sunday I never get up early!\n\nWhat do you do at the weekend?\n\nDeniz"},
t:{scene:"Kurs panosunda haftanın notları asılı.",r:`The exam is on Friday at ten.|Sınav ne zaman?|On Friday|On Monday;On Sunday
Sam gets up late. He is always late for class.|Sam nasıl biri?|He is always late.|He is always early.;He is never late.
Ms Green works in the morning. She is free after two.|Ms Green ne zaman boş?|After two|In the morning;Before ten`,l:`f: What time is it? ~m: It is eight.|Saat kaç?|Sekiz|Yedi;On
m: Are you free tomorrow? ~f: No, I am busy.|Kadın yarın nasıl?|Meşgul|Boş;Hasta
f: The class starts at nine and finishes at one.|Ders kaçta bitiyor?|Birde|Dokuzda;İkide`,y:`Erken kalkarım.|I get up early.
Bugün pazartesi.|Today is Monday.;It is Monday today.
Tom gece çalışır.|Tom works at night.`,s:`Saati sor.|What time is it?
Bugün meşgul olduğunu söyle.|I am busy today.
Yarın görüşürüz de.|See you tomorrow!`}});
