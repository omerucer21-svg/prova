K({k:"clothes",name:"Giysi ve renkler",story:"Hava soğudu. Kursta bir parti var ve Mert'in paltosu kayboldu. Bu konuda giysileri ve insanları tarif etmeyi öğreneceksin.",
can:["Bir kişiyi giysileriyle tarif eden metni anlarsın.","Kayıp eşya konuşmasını anlarsın.","Kimin ne giydiğini söyler, kayıp eşyanı tarif edersin.","Bir fotoğraftaki insanları anlatırsın."],
w:`Dolabımda|Mert partiye ne giyeceğini seçiyor.
clothes|giysiler|My clothes are in the cupboard.|Giysilerim dolapta.
shirt|gömlek|This shirt is new.|Bu gömlek yeni.
T-shirt|tişört|I have a blue T-shirt.|Mavi bir tişörtüm var.
trousers|pantolon|These trousers are long.|Bu pantolon uzun.
jeans|kot pantolon|I like your jeans.|Kot pantolonunu beğendim.
dress|elbise|Anna has a red dress.|Anna'nın kırmızı bir elbisesi var.
skirt|etek|The skirt is short.|Etek kısa.
wear|giymek|I wear jeans every day.|Her gün kot giyerim.
long|uzun|Lucy has a long skirt.|Lucy'nin uzun bir eteği var.
short|kısa|His hair is short.|Onun (erkek) saçı kısa.

Dışarı çıkarken|Dışarısı soğuk. Mert kapıda hazırlanıyor.
jacket|ceket|Where is my jacket?|Ceketim nerede?
coat|palto, mont|My coat is black.|Paltom siyah.
jumper|kazak|This jumper is warm.|Bu kazak sıcak tutuyor.
shoes|ayakkabı|My shoes are dirty.|Ayakkabılarım kirli.
boots|bot, çizme|Your boots are at the door.|Botların kapıda.
socks|çorap|I need clean socks.|Temiz çoraba ihtiyacım var.
hat|şapka|Tom has a green hat.|Tom'un yeşil bir şapkası var.
bag|çanta|My bag is heavy.|Çantam ağır.
put on|giymek, takmak|Put on your coat.|Paltonu giy.
take off|çıkarmak|Take off your shoes, please.|Ayakkabılarını çıkar lütfen.
light|hafif, açık renk|This jacket is light.|Bu ceket hafif.

Renkler|Partide herkes farklı renkte.
colour|renk|What colour is your coat?|Palton ne renk?
red|kırmızı|Her dress is red.|Onun (kadın) elbisesi kırmızı.
blue|mavi|I like blue shirts.|Mavi gömlekleri severim.
green|yeşil|The bag is green.|Çanta yeşil.
yellow|sarı|Luna has a yellow hat.|Luna'nın sarı bir şapkası var.
black|siyah|My boots are black.|Botlarım siyah.
white|beyaz|Tom has a white shirt.|Tom'un beyaz bir gömleği var.
grey|gri|My jumper is grey.|Kazağım gri.
brown|kahverengi|Her shoes are brown.|Onun (kadın) ayakkabıları kahverengi.
pink|pembe|The baby's socks are pink.|Bebeğin çorapları pembe.
purple|mor|Lucy likes purple.|Lucy moru sever.

İnsanları tarif et|Anna partideki insanları Mert'e gösteriyor.
look|bakmak, görünmek|You look nice today.|Bugün hoş görünüyorsun.
tall|uzun boylu|Sam is very tall.|Sam çok uzun boylu.
young|genç|Our teacher is young.|Öğretmenimiz genç.
beautiful|güzel|What a beautiful dress!|Ne güzel bir elbise!
nice|hoş, güzel|That is a nice hat.|O hoş bir şapka.
same|aynı|We have the same bag.|Aynı çantamız var.
different|farklı|The colours are different.|Renkler farklı.
size|beden|What size is this shirt?|Bu gömlek kaç beden?`,
g:{title:"am / is / are + -ing ve 's",scene:"Partide Anna soruyor: “Sam ne giyiyor?”",rules:[
{h:"Şu an: is wearing",p:"Şu anda olan işi am, is ya da are ile söyler, fiile -ing eklersin. Birinin üstünde ne olduğunu da böyle anlatırsın: She is wearing a hat.",t:[["I am wearing","I'm wearing","giyiyorum"],["He / She is wearing","He's / She's wearing","giyiyor"],["They are wearing","They're wearing","giyiyorlar"]],ex:[["I am wearing a coat.","Palto giyiyorum."],["What is he wearing?","O ne giyiyor?"]],
gaps:[["Anna ___ wearing a red dress.","is",["are","am"],"Anna kırmızı bir elbise giyiyor.","Anna = she, is."],["I am ___ a blue shirt.","wearing",["wear","wears"],"Mavi bir gömlek giyiyorum.","Am'den sonra fiil -ing alır."],["They ___ wearing boots.","are",["is","am"],"Onlar bot giyiyor.","They ile are."],["What ___ you wearing?","are",["is","do"],"Ne giyiyorsun?","You ile are."],["Tom is not ___ a hat.","wearing",["wear","wears"],"Tom şapka takmıyor.","Olumsuzda da -ing kalır."]]},
{h:"Kimin: Tom's jacket",p:"Bir şeyin kime ait olduğunu kişinin adına 's ekleyerek söylersin. Türkçedeki gibi sahip önce gelir: Tom's jacket.",t:[["Tom's jacket","","Tom'un ceketi"],["my sister's bag","","kız kardeşimin çantası"]],ex:[["This is Lucy's coat.","Bu Lucy'nin paltosu."],["Where is my brother's hat?","Erkek kardeşimin şapkası nerede?"]],
gaps:[["This is ___ jacket.","Tom's",["Tom","Toms"],"Bu Tom'un ceketi.","Kişinin adına 's eklenir."],["My ___ shoes are red.","sister's",["sister","sisters"],"Kız kardeşimin ayakkabıları kırmızı.","Sister + 's."],["Is this ___ bag?","Anna's",["Anna","Anna is"],"Bu Anna'nın çantası mı?","Anna + 's."],["The ___ hat is yellow.","baby's",["baby","babies"],"Bebeğin şapkası sarı.","Baby + 's."]]}]},
c:{title:"Ne giyiyor?",scene:"Mert kayıp paltosunu görevliye tarif edecek.",b:`I am wearing a jacket.|Ceket giyiyorum.
She is wearing a red dress.|O (kadın) kırmızı bir elbise giyiyor.
What colour is your coat?|Palton ne renk?
This is Tom's hat.|Bu Tom'un şapkası.
My shoes are brown.|Ayakkabılarım kahverengi.
They are wearing the same shirt.|Aynı gömleği giyiyorlar.`,y:`Paltom siyah.|My coat is black.|Renk en sona gelir
Mavi bir gömlek giyiyorum.|I am wearing a blue shirt.|am + wearing
Bu Anna'nın çantası.|This is Anna's bag.|Anna + 's
O (erkek) uzun boylu.|He is tall.|uzun boylu = tall`},
r:{title:"Parti fotoğrafı",scene:"Mert annesine kurs partisinden bir fotoğraf gönderiyor.",intro:"Fotoğraftaki insanları kafanda canlandırarak oku.",gloss:"photo=fotoğraf;party=parti;next to=yanında;behind=arkasında;with=ile;I can't find=bulamıyorum",text:["Hello Mum,","This is a photo of our class party. I am wearing my white shirt and Tom's grey jacket. Do you like it?","Anna is next to me. She is wearing a long red dress. She looks beautiful. The tall man with the green hat is Sam. He lives in my flat.","The young woman behind Sam is our teacher, Ms Green. She is wearing jeans and a yellow jumper.","It is a nice party, but I have a problem. I can't find my black coat!","Mert"],qs:`Mert kimin ceketini giyiyor?|Tom's jacket|Sam's jacket;His father's jacket|I am wearing my white shirt and Tom's grey jacket.
Kırmızı elbiseli kim?|Anna|Ms Green;Lucy|She is wearing a long red dress.
Sam nasıl biri?|He is tall.|He is short.;He is old.|The tall man with the green hat is Sam.
Öğretmen ne giyiyor?|Jeans and a yellow jumper|A skirt and a shirt;A red dress|She is wearing jeans and a yellow jumper.
Mert neyi bulamıyor?|His coat|His hat;His shoes|I can't find my black coat!`},
l:{title:"Paltom nerede?",scene:"Mert parti çıkışında görevliye soruyor.",lines:`Mert m: Excuse me, can you help me? I can't find my coat.|Affedersiniz, yardım eder misiniz? Paltomu bulamıyorum.
Woman f: What colour is it?|Ne renk?
Mert m: It is black.|Siyah.
Woman f: There are three black coats here. Is it long or short?|Burada üç siyah palto var. Uzun mu, kısa mı?
Mert m: It is long. And there is a blue hat in it.|Uzun. İçinde de mavi bir şapka var.
Woman f: Is this your coat?|Bu senin palton mu?
Mert m: No, that is Sam's coat. He is wearing my coat!|Hayır, o Sam'in paltosu. Benim paltomu o giyiyor!
Woman f: Who is Sam?|Sam kim?
Mert m: He is the tall man at the door. We have the same coat.|Kapıdaki uzun boylu adam. Aynı paltomuz var.
Woman f: Oh! He is leaving now!|Aa! Şimdi çıkıyor!`,qs:`Mert'in paltosu ne renk?|Black|Blue;Grey|2
Palto uzun mu, kısa mı?|Uzun|Kısa;Söylenmiyor|4
Paltonun içinde ne var?|A blue hat|A key;A bag|4
Mert'in paltosunu kim giyiyor?|Sam|Tom;Anna|6
Sam nerede?|At the door|In the kitchen;In the class|8`},
s:{title:"Kayıp eşyanı tarif et",scene:"Çantanı bulamıyorsun, görevliye anlatıyorsun.",rep:`Can you help me?|Yardım eder misiniz?
My coat is black.|Paltom siyah.
She is wearing a red dress.|O kırmızı bir elbise giyiyor.
This is Tom's jacket.|Bu Tom'un ceketi.
What colour is it?|Ne renk?`,me:"Sen",other:"Görevli",role:`Hello. Can I help you?|I can't find my bag.|Çantanı bulamadığını söyle.
What colour is it?|It is brown.|Kahverengi olduğunu söyle.
Is it big or small?|It is small.|Küçük olduğunu söyle.
Is this your bag?|No, that is Anna's bag.|Hayır de, onun Anna'nın çantası olduğunu söyle.
And this bag?|Yes, thank you!|Evet de ve teşekkür et.`,own:["Bugün ne giydiğini ve yanındaki ya da ailendeki birini anlat. Yaklaşık 30 saniye konuş:",["Üstünde ne olduğu","Renkleri","Başka birinin ne giydiği","O kişinin görünüşü"],["I am wearing …","My … is blue.","My friend is wearing …","She is tall.","He has short hair."],"I am wearing jeans and a white T-shirt. My shoes are black. My sister is wearing a long green dress. She is tall and she has brown hair. She looks nice."]},
y:{title:"Fotoğrafı anlat",scene:"Bir aile ya da arkadaş fotoğrafı seç ve Anna'ya anlat.",order:["Hello Mert,","This is a photo of my family.","My husband is wearing a blue shirt.","The boy with the yellow hat is Filip.","Do you like my green dress?","Anna"],task:"Şimdi kendi fotoğrafını anlat. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Fotoğrafta kimler olduğunu yaz","İki kişinin ne giydiğini yaz","Birinin görünüşünü yaz","Bir soru sor"],starts:["Hello Anna,","This is a photo of …","My father is wearing …","The woman with the … is …","She is tall.","Do you like …?"],must:[["\\bwearing\\b","wearing kullandın"],["\\b(red|blue|green|yellow|black|white|grey|brown|pink|purple)\\b","Bir renk yazdın"]],sample:"Hello Anna,\n\nThis is a photo of my family. I am wearing a black jacket. My mother is next to me. She is wearing a long blue dress. The tall man with the hat is my uncle. My sister's shoes are pink!\n\nDo you like the photo?\n\nDeniz"},
t:{scene:"Kursun koridorunda herkes çıkmaya hazırlanıyor.",r:`Lucy is wearing a purple jumper and a grey skirt.|Kazak ne renk?|Purple|Grey;Black
This is Sam's bag. My bag is brown.|Bu kimin çantası?|Sam's|Mert's;Lucy's
Tom is tall. He is wearing a white shirt.|Tom ne giyiyor?|A white shirt|A white hat;A black shirt`,l:`f: What colour is your hat? ~m: It is green.|Şapka ne renk?|Yeşil|Gri;Mavi
m: Take off your shoes, please.|Neyi çıkarman gerekiyor?|Ayakkabıları|Paltoyu;Şapkayı
f: Is this your jacket? ~m: No, it is Tom's.|Ceket kimin?|Tom'un|Mert'in;Sam'in`,y:`Kot giyiyorum.|I am wearing jeans.
Çantam siyah.|My bag is black.
Bu Tom'un şapkası.|This is Tom's hat.`,s:`Paltonun siyah olduğunu söyle.|My coat is black.
Çantanın rengini sor.|What colour is the bag?
Kadının kırmızı bir elbise giydiğini söyle.|She is wearing a red dress.`}});
