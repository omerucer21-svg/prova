E({n:4,title:"Alışveriş ve ev",r:[
{t:["Dear customers, our shop is closed on Tuesday. On Wednesday there is a big sale. All shoes are half price!","Do you need a big size? Ask us! You can try on the shoes in the shop, but you can't change them without a receipt. We take cards, but we don't take cash."],q:`Dükkân hangi gün kapalı?|On Tuesday|On Wednesday;On Monday
İndirimde ne var?|Shoes|Coats;Bags
Değiştirmek için ne lazım?|A receipt|Cash;A bag
Nasıl ödeyebilirsin?|By card|In cash;You can't pay.`},
{t:["We are looking for a student for our flat. There are three bedrooms, a big kitchen and two bathrooms. Your room has a bed, a table and a cupboard, but there isn't a chair.","We are Ella and Jo. We are quiet and we don't have parties. We have an old cat, so it is a problem if you don't like cats! The flat is near the university."],q:`Kaç yatak odası var?|Three|Two;Four
Odada ne yok?|A chair|A bed;A table
Ella ve Jo nasıl insanlar?|Quiet|Noisy;Busy
Daire nerede?|Near the university|Near the station;In a village`},
{t:["Hi Jo, can you go to the supermarket after work? We need two bottles of milk, some rice and six eggs. We have enough bread, but there isn't much butter.","My brother is coming for dinner. He is always hungry! I am going to make chicken soup and a chocolate cake. Thank you, Ella"],q:`Kaç yumurta lazım?|Six|Two;Ten
Evde yeterli olan ne?|Bread|Butter;Milk
Yemeğe kim geliyor?|Ella's brother|Jo's brother;Ella's father
Ella ne pişirecek?|Soup and a cake|Rice and eggs;Fish`}],
l:[{t:`Jo m: Excuse me, how much is this lamp?|Affedersiniz, bu lamba ne kadar?
Woman f: It is twenty pounds.|Yirmi sterlin.
Jo m: And that one, the green one?|Peki şu, yeşil olan?
Woman f: That is only twelve pounds. It is in the sale.|O sadece on iki sterlin. İndirimde.
Jo m: Great, I want the green lamp.|Harika, yeşil lambayı istiyorum.`,q:`Jo ne alıyor?|A lamp|A table;A bag
Yeşil olan ne kadar?|Twelve pounds|Twenty pounds;Ten pounds
Hangi rengi alıyor?|Green|White;Red`},
{t:`Ella f: Hello, Sara. This is your room.|Merhaba Sara. Odan bu.
Sara f2: It is nice. Is it noisy at night?|Güzel. Gece gürültülü mü?
Ella f: No, the garden is under your window.|Hayır, pencerenin altında bahçe var.
Sara f2: Good. Where can I put my bike?|İyi. Bisikletimi nereye koyabilirim?
Ella f: Behind the house. Here is your key.|Evin arkasına. İşte anahtarın.
Sara f2: Thank you. And who is this? A cat!|Teşekkürler. Bu kim? Bir kedi!`,q:`Pencerenin altında ne var?|The garden|The street;The kitchen
Bisiklet nereye konacak?|Behind the house|In the kitchen;In the garden
Ella Sara'ya ne veriyor?|A key|A bike;A lamp`},
{t:`Man m2: Can I help you?|Yardım edebilir miyim?
Ella f: Yes, I bought this jumper yesterday, but it is very small.|Evet, bu kazağı dün aldım ama çok küçük.
Man m2: Do you have the receipt?|Fişiniz var mı?
Ella f: Yes, here it is.|Evet, buyurun.
Man m2: We don't have a big blue one. We have grey and black.|Büyük mavi yok. Gri ve siyah var.
Ella f: The grey one, please. It is for my brother.|Gri olsun lütfen. Erkek kardeşim için.`,q:`Kazağın sorunu ne?|It is small.|It is old.;It is expensive.
Ella kazağı ne zaman aldı?|Yesterday|Today;On Monday
Şimdi hangi rengi alıyor?|Grey|Blue;Black
Kazak kimin için?|Her brother|Her father;Her son`}],
y:`Bu elbiseyi deneyebilir miyim?|Can I try on this dress?;Can I try this dress on?
Biraz süte ihtiyacımız var.|We need some milk.
Duş var mı?|Is there a shower?
Bu Tom'un ceketi.|This is Tom's jacket.
Kaç yumurta istiyorsun?|How many eggs do you want?`,
m:{task:"Evine yeni biri taşınıyor. Ona evi anlat. En az 5 cümle, 30 kelime civarı.",points:["Evde kaç oda olduğu","Odada ne olduğu","Evin yanında ne olduğu","Ona bir soru"],must:[["\\bthere (is|are|isn't|aren't)\\b","there is / there are kullandın"],["\\b(next to|near|opposite|behind|between|in front of)\\b","Bir yeri tarif ettin"]],sample:"Hello Sara,\n\nWe live in a big flat. There are four rooms and a small kitchen. In your room there is a bed, a table and a new lamp. There isn't a garden, but there is a park opposite the house. The supermarket is next to us.\n\nDo you have a bike?\n\nDeniz"},
s:`Bu çantanın fiyatını sor.|How much is this bag?
Mavi gömleği istediğini söyle.|I want the blue shirt.
Mutfağın küçük olduğunu söyle.|The kitchen is small.
Kartla ödeyip ödeyemeyeceğini sor.|Can I pay by card?
Bir şişe su iste.|A bottle of water, please.
Çok pahalı olduğunu söyle.|It is very expensive.`});
