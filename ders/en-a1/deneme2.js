E({n:2,title:"Bir iş günü",r:[
{t:["My name is Paul and I am a bus driver. I get up at four in the morning because my first bus is at five. I finish work at one.","I like my job because I meet a lot of people. In the afternoon I sleep for an hour, and then I cook for my family. My wife is a nurse and she often works at night."],q:`Paul ne iş yapıyor?|He is a bus driver.|He is a nurse.;He is a waiter.
Kaçta kalkıyor?|At four|At five;At one
İşini neden seviyor?|He meets a lot of people.|He finishes early.;The bus is new.
Yemeği kim yapıyor?|Paul|His wife;His son`},
{t:["For sale: a brown sofa and two small tables. The sofa is five years old, but it is clean. It is two metres long. The tables are new.","The sofa is 60 pounds and the tables are 15 pounds each. You need a big car! Call Mary after six in the evening. I am at work in the day."],q:`Kanepe nasıl?|Old but clean|New and small;Dirty and old
Kaç masa satılıyor?|Two|One;Five
Bir masa ne kadar?|15 pounds|60 pounds;30 pounds
Mary'yi ne zaman aramalısın?|In the evening|In the morning;In the afternoon`},
{t:["Hi Dad, I can't come home for dinner. The meeting starts at five and it is very important. My boss is a kind woman, but she talks a lot!","There is some soup in the fridge and bread in the cupboard. Don't forget your medicine. It is on the table next to the phone. Love, Nina"],q:`Nina neden eve gelemiyor?|She has a meeting.|She is ill.;The bus is late.
Çorba nerede?|In the fridge|In the cupboard;On the table
Patronu nasıl biri?|She is kind.|She is boring.;She is young.
Babası neyi unutmamalı?|His medicine|His phone;His dinner`}],
l:[{t:`Doctor m: Good morning. How are you today?|Günaydın. Bugün nasılsınız?
Nina f: Not very well. My back hurts.|Pek iyi değilim. Sırtım ağrıyor.
Doctor m: Do you sit a lot at work?|İşte çok oturuyor musunuz?
Nina f: Yes, I use a computer all day.|Evet, bütün gün bilgisayar kullanıyorum.
Doctor m: Walk for ten minutes every hour. And swim at the weekend.|Her saat on dakika yürüyün. Hafta sonu da yüzün.`,q:`Nina'nın neresi ağrıyor?|Her back|Her head;Her leg
İşte ne kullanıyor?|A computer|A car;A camera
Doktor hafta sonu ne yapmasını söylüyor?|Swim|Run;Sleep`},
{t:`Man m: Excuse me, is there a post office near here?|Affedersiniz, buraya yakın postane var mı?
Woman f: Yes. Go straight on and turn left at the bank.|Evet. Dümdüz gidin, bankadan sola dönün.
Man m: Is it far?|Uzak mı?
Woman f: No, five minutes. But it is closed now. It opens at two.|Hayır, beş dakika. Ama şimdi kapalı. İkide açılıyor.
Man m: Oh! Then I'd like a coffee. Where is a good café?|Ah! O zaman kahve içeyim. İyi bir kafe nerede?
Woman f: Opposite the post office.|Postanenin karşısında.`,q:`Adam bankadan ne yöne dönecek?|Left|Right;Straight on
Postane kaçta açılıyor?|At two|At five;At ten
Kafe nerede?|Opposite the post office|Next to the bank;Behind the park`},
{t:`Paul m: What did you do at the weekend?|Hafta sonu ne yaptın?
Mary f: On Saturday I went to the market. I bought some flowers.|Cumartesi pazara gittim. Çiçek aldım.
Paul m: And on Sunday?|Ya pazar?
Mary f: It was rainy, so I stayed at home and watched a film. And you?|Yağmurluydu, evde kalıp film izledim. Ya sen?
Paul m: I worked on Saturday, but on Sunday I played tennis with my son.|Cumartesi çalıştım ama pazar oğlumla tenis oynadım.
Mary f: In the rain?|Yağmurda mı?
Paul m: No! There is a sport centre near my house.|Hayır! Evimin yakınında spor merkezi var.`,q:`Mary cumartesi nereye gitti?|To the market|To the cinema;To work
Mary pazar neden evdeydi?|It was rainy.|She was ill.;She was busy.
Paul pazar ne yaptı?|He played tennis.|He worked.;He watched a film.
Paul kiminle oynadı?|With his son|With Mary;With his wife`}],
y:`Her gün işe otobüsle giderim.|I go to work by bus every day.;Every day I go to work by bus.
Saat kaç?|What time is it?
Bu ayakkabılar ne kadar?|How much are these shoes?
Anahtar masanın üstünde.|The key is on the table.
Dün evdeydim.|Yesterday I was at home.;I was at home yesterday.`,
m:{task:"Bir arkadaşına bir iş ya da okul gününü anlat. En az 5 cümle, 30 kelime civarı.",points:["Kaçta kalktığın","Nereye ve neyle gittiğin","Ne yaptığın","Arkadaşına bir soru"],must:[["\\b(get up|start|finish|go|work|study)\\b","Gününü anlattın"],["\\bat (\\w+|\\d+)","Saat yazdın"]],sample:"Hi Paul,\n\nI get up at seven and have breakfast. I go to work by bus. I start at nine and finish at five. I work in an office and I use a computer all day. In the evening I cook dinner and watch TV.\n\nWhat time do you get up?\n\nDeniz"},
s:`Ne iş yaptığını sor.|What do you do?
İşe otobüsle gittiğini söyle.|I go to work by bus.
Saati sor.|What time is it?
Sırtının ağrıdığını söyle.|My back hurts.
Cuma günü meşgul olduğunu söyle.|I am busy on Friday.
Dün evde olduğunu söyle.|Yesterday I was at home.`});
