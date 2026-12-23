E({n:1,title:"Yeni bir ev",r:[
{t:["Room to rent! We are two students and a nurse, and we are looking for a fourth flatmate. The house is old but comfortable, with a big kitchen and a small garden. Your room is on the top floor. It has a desk and a wardrobe, but you need your own bed.","The rent is four hundred pounds a month. You have to clean the bathroom once a month, and you can't smoke in the house. Pets are fine: we already have two cats! The room is free from 1 September."],q:`Evde şimdi kaç kişi yaşıyor?|Three|Two;Four
Odada ne yok?|A bed|A desk;A wardrobe
Evde ne yasak?|Smoking|Pets;Loud music
Oda ne zaman boşalıyor?|On 1 September|On 4 September;Next month`},
{t:["Dear Grandma, I have moved into my new house! My flatmates are very different. Maya is a nurse. She is quiet and serious, but she is the kindest person here. Jack is funny and very lazy. He never does the washing-up!","Ali is the best cook. Last night he made a fish dish with lemon and rice. I ate three plates! We usually have dinner together on Sunday.","I miss your garden, but I am happy here. Can you send me your apple cake recipe? I want to surprise everyone. Love, Nora"],q:`Maya nasıl biri?|Quiet and kind|Funny and lazy;Shy and rude
Jack neyi yapmıyor?|The washing-up|The shopping;The cooking
Ev arkadaşları ne zaman birlikte yiyor?|On Sunday|Every evening;Once a month
Nora büyükannesinden ne istiyor?|A recipe|A cake;Some money`},
{t:["How to keep your kitchen clean. First, put the food away after dinner. Never leave meat on the table, because it goes bad quickly. Then do the washing-up. It is easier when the plates are still warm.","Take the rubbish out every evening, especially in summer. Clean the fridge once a month. If you live with other people, make a list and put it on the door. That is better than arguing!"],q:`Yemekten sonra ilk ne yapılmalı?|Put the food away|Take the rubbish out;Clean the fridge
Bulaşık ne zaman daha kolay?|When the plates are warm|In the morning;When you are alone
Buzdolabı ne sıklıkla temizlenmeli?|Once a month|Every evening;Once a week`}],
l:[{t:`Nora f: Hello, I am calling about the room. Is it still free?|Merhaba, oda için arıyorum. Hâlâ boş mu?
Jack m: Yes, it is. Would you like to see it?|Evet. Görmek ister misin?
Nora f: Yes, please. Can I come this evening?|Evet lütfen. Bu akşam gelebilir miyim?
Jack m: We are working this evening. Is tomorrow at six OK?|Bu akşam çalışıyoruz. Yarın altı uygun mu?
Nora f: Perfect. Is the house near the station?|Harika. Ev istasyona yakın mı?
Jack m: Yes, it is a ten-minute walk. Go past the church and turn left. It is the house with the blue door.|Evet, on dakika yürüyüş. Kiliseyi geç, sola dön. Mavi kapılı ev.`,q:`Nora evi ne zaman görecek?|Tomorrow at six|This evening;Tomorrow at ten
İstasyondan ne kadar sürüyor?|Ten minutes|Six minutes;Twenty minutes
Kapı ne renk?|Blue|Green;Red`},
{t:`Maya f2: Jack, whose dirty plates are these?|Jack, bu kirli tabaklar kimin?
Jack m: They aren't mine. I think they are Ali's.|Benim değil. Sanırım Ali'nin.
Maya f2: Ali is in Manchester! He left on Thursday.|Ali Manchester'da! Perşembe gitti.
Jack m: Oh. Then perhaps they are mine.|Ah. O zaman belki benimdir.
Maya f2: You have to do them before dinner, please.|Lütfen onları akşam yemeğinden önce yıka.
Jack m: OK, OK. Can I watch the match first? It finishes at five.|Tamam tamam. Önce maçı izleyebilir miyim? Beşte bitiyor.
Maya f2: No, you can't!|Hayır, izleyemezsin!`,q:`Tabaklar kimin?|Jack's|Ali's;Maya's
Ali ne zaman gitti?|On Thursday|On Tuesday;This morning
Jack önce ne yapmak istiyor?|Watch a match|Have dinner;Go out`},
{t:`Nora f: Ali, this soup is delicious. What is in it?|Ali, bu çorba çok lezzetli. İçinde ne var?
Ali m2: Carrots, onions, a little butter and some lemon.|Havuç, soğan, biraz tereyağı ve limon.
Nora f: Is there any garlic?|Sarımsak var mı?
Ali m2: No, Maya doesn't like it.|Hayır, Maya sevmiyor.
Nora f: Where did you learn to cook?|Yemek yapmayı nerede öğrendin?
Ali m2: My uncle has a restaurant. I worked there for three summers.|Amcamın restoranı var. Üç yaz orada çalıştım.
Nora f: Can you teach me?|Bana öğretir misin?
Ali m2: Of course. Come to the kitchen on Saturday morning. And bring an apron!|Tabii. Cumartesi sabahı mutfağa gel. Önlük de getir!`,q:`Çorbada ne yok?|Garlic|Butter;Lemon
Ali yemek yapmayı nerede öğrendi?|In a restaurant|At school;At home
Ders ne zaman?|On Saturday morning|On Saturday evening;On Sunday morning`}],
y:`Bu kitap kimin?|Whose book is this?;Whose is this book?
Çöpü çıkarmak zorundayım.|I have to take out the rubbish.;I have to take the rubbish out.
Ev arkadaşın nasıl biri?|What is your flatmate like?;What's your flatmate like?
Biraz tereyağına ihtiyacımız var.|We need some butter.;We need a little butter.
Bu ev benimkinden daha büyük.|This house is bigger than mine.`,
m:{task:"Yeni bir eve taşındın. Bir arkadaşına e-posta yaz. En az 5 cümle, 45 kelime civarı.",points:["Ev ve odan nasıl","Ev arkadaşlarından biri nasıl biri","Senin yapmak zorunda olduğun bir iş","Arkadaşına bir davet ya da soru"],must:[["\\b(have|has) to\\b","Have to ile bir ev işi yazdın"],["\\?","Soru sordun"]],sample:"Hi Emre,\n\nI moved into a new house last week. It is old but comfortable, and my room is bigger than my old one. I live with three people. Maya is a nurse and she is really kind. We share the housework, so I have to clean the bathroom on Friday.\n\nOn Saturday we are having a small party. Would you like to come?\n\nDeniz"},
s:`Odanın hâlâ boş olup olmadığını sor.|Is the room still free?
Ev arkadaşının çok komik olduğunu söyle.|My flatmate is very funny.
Bulaşığı yıkamak zorunda olduğunu söyle.|I have to do the washing-up.
Evin istasyona yakın olup olmadığını sor.|Is the house near the station?
Yemeğin lezzetli olduğunu söyle.|The food is delicious.
Bu ceketin kimin olduğunu sor.|Whose jacket is this?`});
