K({k:"home",name:"Ev",story:"Elif'in evi üç kişilik aile için küçük. Mert kendine bir oda arıyor. Bu konuda bir evi anlatmayı ve oda sormayı öğreneceksin.",
can:["Kiralık oda ilanını ve evi anlatan kısa metni anlarsın.","Ev gezerken yapılan konuşmayı anlarsın.","Evini anlatır, bir oda hakkında soru sorarsın.","Evini anlatan kısa bir mesaj yazarsın."],
w:`Evin odaları|Mert internette ev fotoğraflarına bakıyor.
house|ev (müstakil)|This house is big.|Bu ev büyük.
flat|daire|Elif lives in a flat.|Elif bir dairede yaşıyor.
home|ev, yuva|I am at home.|Evdeyim.
room|oda|I want a quiet room.|Sessiz bir oda istiyorum.
kitchen|mutfak|The kitchen is new.|Mutfak yeni.
bedroom|yatak odası|My bedroom is small.|Yatak odam küçük.
bathroom|banyo|The bathroom is clean.|Banyo temiz.
living room|oturma odası|The living room is big.|Oturma odası büyük.
garden|bahçe|The house has a garden.|Evin bahçesi var.
live|yaşamak, oturmak|I live in London.|Londra'da yaşıyorum.
big|büyük|It is a big flat.|Büyük bir daire.
small|küçük|The room is small.|Oda küçük.

Odadaki eşyalar|Mert ilk odayı geziyor.
bed|yatak|The bed is new.|Yatak yeni.
table|masa|The table is old.|Masa eski.
chair|sandalye|There is one chair.|Bir sandalye var.
sofa|kanepe|The sofa is in the living room.|Kanepe oturma odasında.
lamp|lamba|The lamp is on the table.|Lamba masanın üstünde.
cupboard|dolap|My cupboard is full.|Dolabım dolu.
sleep|uyumak|I sleep in this room.|Bu odada uyuyorum.
new|yeni|I have a new bed.|Yeni bir yatağım var.
old|eski|The house is old.|Ev eski.
in|içinde|The bed is in my room.|Yatak benim odamda.
on|üstünde|The key is on the table.|Anahtar masanın üstünde.
under|altında|My shoes are under the bed.|Ayakkabılarım yatağın altında.

Kapı, pencere, banyo|Ev sahibi Mert'e evi gösteriyor.
door|kapı|Close the door, please.|Kapıyı kapat lütfen.
close|kapatmak|Close the window, please.|Pencereyi kapat lütfen.
window|pencere|The window is open.|Pencere açık.
wall|duvar|The walls are white.|Duvarlar beyaz.
floor|zemin, kat|My room is on the first floor.|Odam birinci katta.
stairs|merdiven|The stairs are here.|Merdiven burada.
key|anahtar|This is your key.|Bu senin anahtarın.
shower|duş|There is a shower in the bathroom.|Banyoda duş var.
towel|havlu|I need a clean towel.|Temiz bir havluya ihtiyacım var.
put|koymak|Put the bag here.|Çantayı buraya koy.
quiet|sessiz|The street is quiet.|Sokak sessiz.
noisy|gürültülü|This room is noisy.|Bu oda gürültülü.

Mutfakta|Mert taşındı, mutfağını yerleştiriyor.
fridge|buzdolabı|The milk is in the fridge.|Süt buzdolabında.
plate|tabak|I need two plates.|İki tabağa ihtiyacım var.
cup|fincan|A cup of tea, please.|Bir fincan çay lütfen.
glass|bardak|The glass is empty.|Bardak boş.
knife|bıçak|The knife is on the plate.|Bıçak tabağın üstünde.
fork|çatal|I need a fork.|Bir çatala ihtiyacım var.
spoon|kaşık|The spoon is in the cup.|Kaşık fincanda.
clean|temiz|The kitchen is clean.|Mutfak temiz.
dirty|kirli|The cups are dirty.|Fincanlar kirli.
here|burada|Your room is here.|Odan burada.
there|orada|The shower is there.|Duş orada.`,
g:{title:"there is / there are, a / an / the",scene:"Mert ev sahibine “Odada ne var?” diye soracak.",rules:[
{h:"Var demek: there is, there are",p:"Bir yerde bir şey olduğunu there is ile, birden çok şey olduğunu there are ile söylersin. Soruda yer değişir: Is there…? Are there…? Olumsuzu there isn't, there aren't.",t:[["There is a bed.","","Bir yatak var."],["There are two chairs.","","İki sandalye var."],["Is there a shower?","","Duş var mı?"],["There isn't a garden.","","Bahçe yok."]],ex:[["There is a lamp on the table.","Masanın üstünde bir lamba var."],["Are there two bedrooms?","İki yatak odası var mı?"]],
gaps:[["There ___ a bed in the room.","is",["are","have"],"Odada bir yatak var.","Bir tane, o yüzden is."],["There ___ three rooms in the flat.","are",["is","has"],"Dairede üç oda var.","Üç tane, o yüzden are."],["___ there a shower?","Is",["Are","Does"],"Duş var mı?","Bir tane soruyorsun: Is there…?"],["There ___ a garden.","isn't",["aren't","don't"],"Bahçe yok.","Bir tane yok: there isn't."],["___ there two windows?","Are",["Is","Do"],"İki pencere var mı?","Birden çok: Are there…?"]]},
{h:"a, an, the",p:"İlk kez söz edilen tek şeye a denir. Sesli harfle başlıyorsa an olur: an egg, an old house. Hangisi olduğu belliyse the denir.",t:[["a room","","bir oda (herhangi)"],["an old room","","eski bir oda"],["the room","","o oda, bildiğimiz oda"]],ex:[["There is a table. The table is old.","Bir masa var. Masa eski."],["It is an old house.","Eski bir ev."]],
gaps:[["I live in ___ flat.","a",["an","are"],"Bir dairede yaşıyorum.","Flat sessiz harfle başlar: a."],["It is ___ old house.","an",["a","on"],"Eski bir ev.","Old sesli harfle başlar: an."],["There is a sofa. ___ sofa is new.","The",["A","An"],"Bir kanepe var. Kanepe yeni.","Hangi kanepe olduğu artık belli: the."],["The key is ___ the table.","on",["in","under"],"Anahtar masanın üstünde.","Üstünde = on."]]}]},
c:{title:"Evini anlat",scene:"Mert annesine yeni odasını anlatıyor.",b:`There is a bed in my room.|Odamda bir yatak var.
There are two chairs.|İki sandalye var.
Is there a shower?|Duş var mı?
The kitchen is very clean.|Mutfak çok temiz.
My room is small.|Odam küçük.
There isn't a garden.|Bahçe yok.`,y:`Bir dairede yaşıyorum.|I live in a flat.|in a flat
Üç oda var.|There are three rooms.|Üç tane: there are
Buzdolabı var mı?|Is there a fridge?|Soru: Is there…?
Lamba masanın üstünde.|The lamp is on the table.|üstünde = on`},
r:{title:"Kiralık oda",scene:"Mert internette bir oda ilanı buldu.",intro:"Bir ilan okuyorsun. Önce bir kez baştan sona oku.",gloss:"near=yakın;the bus stop=otobüs durağı;Two students=İki öğrenci;a week=haftada;Call=Ara;free=boş",text:["Room in a quiet flat","There is a free room in our flat. It is not big, but it is clean and warm. There is a new bed, a table and a cupboard. There is one big window.","The flat has a kitchen, a bathroom and a small living room. There is a fridge and a shower. There isn't a garden, but there is a park near the house.","Two students live here: Sam and Lucy. The flat is on the second floor. It is near the bus stop.","The room is 150 pounds a week. Call Lucy."],qs:`Boş oda nasıl?|Clean and warm|Big and old;Dirty and noisy|It is not big, but it is clean and warm.
Odada ne var?|A bed, a table and a cupboard|A sofa and a lamp;A fridge and a shower|There is a new bed, a table and a cupboard.
Evin yakınında ne var?|A park|A garden;A school|There isn't a garden, but there is a park near the house.
Evde kaç kişi yaşıyor?|Two|One;Three|Two students live here: Sam and Lucy.
Daire kaçıncı katta?|On the second floor|On the first floor;On the third floor|The flat is on the second floor.`},
l:{title:"Odayı gezerken",scene:"Mert, Lucy'nin evinde. Oda gerçekten ilandaki gibi mi?",lines:`Lucy f: Hello, Mert. This is the flat.|Merhaba Mert. Daire bu.
Mert m: Thank you. It is very quiet.|Teşekkürler. Çok sessiz.
Lucy f: Yes, it is. Your room is here.|Evet, öyle. Odan burada.
Mert m: It is small, but I like it. Is there a table?|Küçük ama sevdim. Masa var mı?
Lucy f: Yes, there is. The table is under the window.|Evet, var. Masa pencerenin altında.
Mert m: And where is the bathroom?|Peki banyo nerede?
Lucy f: It is next to the kitchen. There is a new shower.|Mutfağın yanında. Yeni bir duş var.
Mert m: Great. Are there two keys?|Harika. İki anahtar var mı?
Lucy f: Yes. One key is for the house and one is for your room.|Evet. Biri evin, biri odanın anahtarı.
Mert m: I like the room. I want it!|Odayı beğendim. Tutuyorum!`,qs:`Oda nasıl?|Small|Big;Dirty|3
Masa nerede?|Under the window|Next to the door;In the kitchen|4
Banyo nerede?|Next to the kitchen|Next to Mert's room;On the first floor|6
Banyoda yeni olan ne?|The shower|The towel;The lamp|6
Mert odayı istiyor mu?|Evet|Hayır;Söylenmiyor|9`},
s:{title:"Oda sor",scene:"Bir odaya bakmaya gittin. Ev sahibine soru soruyorsun.",rep:`Is there a shower?|Duş var mı?
There are two rooms.|İki oda var.
The room is very quiet.|Oda çok sessiz.
Where is the kitchen?|Mutfak nerede?
I like the room.|Odayı beğendim.`,me:"Kiracı",other:"Ev sahibi",role:`Hello. This is the room.|It is very clean.|Çok temiz olduğunu söyle.
There is a new bed.|Is there a table?|Masa olup olmadığını sor.
Yes, there is. It is here.|Where is the bathroom?|Banyonun nerede olduğunu sor.
It is next to the kitchen.|Is there a garden?|Bahçe olup olmadığını sor.
No, there isn't. Do you like the room?|Yes, I like the room.|Evet de, odayı beğendiğini söyle.`,own:["Kendi evini anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Ev mi, daire mi","Kaç oda olduğu","Odanda ne olduğu","Evde ne olmadığı"],["I live in a …","There are … rooms.","In my room there is …","There isn't …","I like my home."],"I live in a flat. There are three rooms. The kitchen is big, but the bathroom is small. In my room there is a bed, a table and a lamp. There isn't a garden. I like my home."]},
y:{title:"Evini tanıt",scene:"Lucy sana yazmış: “Türkiye'deki evin nasıl?”",order:["Hello Mum,","I have a new room in London.","There is a bed, a table and a big window.","The kitchen is small, but it is clean.","Do you want a photo?","Mert"],task:"Şimdi kendi evini anlatan mesajı yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Nerede yaşadığını yaz","Kaç oda olduğunu yaz","Odanda ne olduğunu yaz","Bir soru sor"],starts:["Hello Lucy,","I live in a …","There are … rooms.","In my room there is …","There isn't …","Is there … in your flat?"],must:[["\\bthere (is|are|isn't|aren't)\\b|there's","there is / there are kullandın"],["\\b(room|kitchen|bathroom|bedroom|flat|house)s?\\b","Evin odalarından söz ettin"]],sample:"Hello Lucy,\n\nI live in a flat with my family. There are four rooms. The living room is big and there is a new sofa. In my room there is a bed, a table and a cupboard. There isn't a garden, but there is a park near us.\n\nIs there a garden in your house?\n\nDeniz"},
t:{scene:"Mert taşındı. Evde her şey yerini buluyor.",r:`Mert's room is small, but it is quiet.|Oda nasıl?|Small and quiet|Big and noisy;Old and dirty
The milk is in the fridge. The bread is on the table.|Ekmek nerede?|On the table|In the fridge;In the cupboard
There are two bedrooms and one bathroom.|Kaç yatak odası var?|Two|One;Three`,l:`f: Where is my key? ~m: It is under the towel.|Anahtar nerede?|Havlunun altında|Masanın üstünde;Kapıda
m: Is there a garden? ~f: No, there isn't.|Bahçe var mı?|Hayır, yok|Evet, var;Söylenmiyor
f: The cups are dirty, but the plates are clean.|Kirli olan ne?|Fincanlar|Tabaklar;Bardaklar`,y:`İki sandalye var.|There are two chairs.
Odam küçük.|My room is small.
Duş var mı?|Is there a shower?`,s:`Mutfağın yerini sor.|Where is the kitchen?
Bir yatak olduğunu söyle.|There is a bed.
Odayı beğendiğini söyle.|I like the room.`}});
