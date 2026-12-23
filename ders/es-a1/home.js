K({k:"home",name:"Ev ve eşyalar",story:"Kerem'in odası aslında Paco'nun eski kitap deposu. Yatak var, masa var, ayna yok. Berber için bu kabul edilemez! Bu konuda evi anlatmayı ve oda sormayı öğreneceksin.",
can:["Kiralık ev ilanını anlarsın.","Bir ev gezilirken geçen konuşmayı anlarsın.","Evde ne olduğunu sorar, odanı anlatırsın.","Evini anlatan kısa bir mesaj yazarsın."],
w:`Evin odaları|Lucía evi gezdiriyor.
la casa|ev|La casa tiene un jardín.|Evin bir bahçesi var.
el piso|daire; kat|El piso está en el centro.|Daire merkezde.
la habitación|oda|La habitación es pequeña.|Oda küçük.
la cocina|mutfak|La cocina es grande.|Mutfak büyük.
el baño|banyo, tuvalet|¿Dónde está el baño?|Banyo nerede?
el salón|salon, oturma odası|Paco está en el salón.|Paco salonda.
el dormitorio|yatak odası|El dormitorio tiene dos camas.|Yatak odasında iki yatak var.
el jardín|bahçe|No hay jardín.|Bahçe yok.
la puerta|kapı|La puerta es blanca.|Kapı beyaz.
la ventana|pencere|Hay una ventana grande.|Büyük bir pencere var.
el ascensor|asansör|El ascensor es muy viejo.|Asansör çok eski.
dónde|nerede|¿Dónde está Lucía?|Lucía nerede?
vivir|yaşamak, oturmak|Vivo con Lucía y Paco.|Lucía ve Paco'yla oturuyorum.

Eşyalar|Odada ne eksik?
la mesa|masa|La mesa es de Paco.|Masa Paco'nun.
la silla|sandalye|Hay solo una silla.|Yalnızca bir sandalye var.
la cama|yatak|La cama es nueva.|Yatak yeni.
el sofá|kanepe|El gato está en el sofá.|Kedi kanepede.
el armario|dolap, gardırop|El armario es grande.|Dolap büyük.
la lámpara|lamba|La lámpara es bonita.|Lamba güzel.
la nevera|buzdolabı|La leche está en la nevera.|Süt buzdolabında.
la ducha|duş|El baño tiene ducha.|Banyoda duş var.
el espejo|ayna|No hay espejo.|Ayna yok.
en|içinde, -de|Kerem está en la cocina.|Kerem mutfakta.
sobre|üstünde; hakkında|El libro está sobre la mesa.|Kitap masanın üstünde.
debajo de|altında|El gato está debajo de la cama.|Kedi yatağın altında.
estar|olmak (nerede, nasıl)|Estoy en casa.|Evdeyim.

Ev nasıl?|Kerem evi annesine telefonda anlatıyor.
grande|büyük|El salón es grande.|Salon büyük.
pequeño|küçük|El baño es pequeño.|Banyo küçük.
nuevo|yeni|El sofá es nuevo.|Kanepe yeni.
viejo|eski; yaşlı|El armario es viejo.|Dolap eski.
bonito|güzel|El piso es muy bonito.|Daire çok güzel.
feo|çirkin|Este espejo es feo.|Bu ayna çirkin.
la llave|anahtar|La llave está en la puerta.|Anahtar kapıda.
el alquiler|kira|El alquiler es de 350 euros.|Kira 350 avro.
el vecino|komşu|El vecino se llama Rafa.|Komşunun adı Rafa.
pero|ama|Es pequeño, pero bonito.|Küçük ama güzel.
aquí|burada|La cama está aquí.|Yatak burada.
allí|orada|El baño está allí.|Banyo orada.
bienvenido|hoş geldin(iz)|Kerem, bienvenido a casa.|Kerem, evine hoş geldin.`,
g:{title:"hay, está ve sıfatlar",scene:"Kerem odasında ne olduğunu anlatacak.",rules:[
{h:"Var ve bulunmak: hay, está",p:"“Bir şey var” derken hay kullanılır ve tekilde de çoğulda da değişmez. Bilinen bir şeyin nerede olduğunu söylerken estar gelir: está (tek), están (çok). Kısacası: hay un sofá ama el sofá está aquí.",t:[["Hay una cama.","","Bir yatak var."],["Hay dos sillas.","","İki sandalye var."],["No hay espejo.","","Ayna yok."],["La cama está aquí.","","Yatak burada."]],ex:[["En la cocina hay una mesa.","Mutfakta bir masa var."],["¿Dónde están las llaves?","Anahtarlar nerede?"]],
gaps:[["En la habitación ___ una cama.","hay",["está","es"],"Odada bir yatak var.","Bir yatak var: hay."],["¿Dónde ___ el baño?","está",["hay","es"],"Banyo nerede?","Belli bir şeyin yeri: está."],["En el salón ___ dos sofás.","hay",["están","son"],"Salonda iki kanepe var.","hay çoğulda değişmez."],["Las llaves ___ sobre la mesa.","están",["hay","está"],"Anahtarlar masanın üstünde.","Çoğul ve belli: están."],["___ hay ascensor.","No",["Nada","Sin"],"Asansör yok.","Yok = no hay."]]},
{h:"Sıfat isme uyar: nuevo, nueva",p:"-o ile biten sıfat dişil isimde -a olur, çoğulda -s eklenir. -e ile bitenler (grande) dişilde değişmez, çoğulda yine -s alır. Sıfat genelde isimden sonra gelir: una casa nueva.",t:[["el piso nuevo → la casa nueva","","yeni daire → yeni ev"],["los pisos nuevos → las casas nuevas","","yeni daireler → yeni evler"],["el sofá grande → la cocina grande","","büyük kanepe → büyük mutfak"]],ex:[["La silla es vieja.","Sandalye eski."],["Los armarios son pequeños.","Dolaplar küçük."]],
gaps:[["La cocina es ___.","pequeña",["pequeño","pequeños"],"Mutfak küçük.","cocina dişil: -a."],["El sofá es ___.","bonito",["bonita","bonitas"],"Kanepe güzel.","sofá eril: -o."],["Las habitaciones son ___.","nuevas",["nuevos","nueva"],"Odalar yeni.","Dişil çoğul: -as."],["La casa es ___.","grande",["granda","grandes"],"Ev büyük.","-e dişilde değişmez."]]}]},
c:{title:"Odanı anlat",scene:"Kerem annesine evi anlatıyor.",b:`En mi habitación hay una cama.|Odamda bir yatak var.
La cocina es muy grande.|Mutfak çok büyük.
Hay dos ventanas.|İki pencere var.
No hay espejo en el baño.|Banyoda ayna yok.
¿Dónde está la nevera?|Buzdolabı nerede?
El gato está debajo de la mesa.|Kedi masanın altında.`,y:`Bahçe var mı?|¿Hay jardín?;¿Hay un jardín?|var = hay
Ev küçük ama güzel.|La casa es pequeña, pero bonita.;La casa es pequeña pero bonita.;La casa es pequeña, pero es bonita.|casa dişil: -a
Üç sandalye var.|Hay tres sillas.|hay değişmez
Anahtar nerede?|¿Dónde está la llave?|yer: está`},
r:{title:"Kiralık oda",scene:"Mei de oda arıyor. Lucía ona bir ilan gösteriyor.",intro:"Bir ilan okuyorsun. Önce bir kez baştan sona oku.",gloss:"se alquila=kiralık;al mes=ayda;cerca de=yakınında;tercero=üçüncü;luz=ışık",text:["Se alquila habitación en Valencia, calle Sueca 21.","La habitación es pequeña, pero tiene mucha luz. Hay una cama, una mesa y una silla. No hay armario.","El piso está en la tercera planta y tiene ascensor. La cocina es nueva y el baño tiene ducha. Aquí viven dos chicas y un gato.","El alquiler es de 320 euros al mes. El piso está cerca de la estación. Fumar no, por favor.","Teléfono: Nuria, 655 55 01 38"],qs:`Odada ne yok?|Un armario|Una mesa;Una silla|No hay armario.
Asansör var mı?|Evet|Hayır;Söylenmiyor|El piso está en la tercera planta y tiene ascensor.
Yeni olan ne?|La cocina|El baño;La cama|La cocina es nueva y el baño tiene ducha.
Evde kim oturuyor?|Dos chicas y un gato|Una familia;Dos chicos|Aquí viven dos chicas y un gato.
Kira ne kadar?|320 euros|230 euros;350 euros|El alquiler es de 320 euros al mes.`},
l:{title:"Evi gezerken",scene:"Mei odayı görmeye gidiyor.",lines:`Nuria f: ¡Hola! Bienvenida. Aquí está la cocina.|Merhaba! Hoş geldin. Mutfak burada.
Mei f2: ¡Es muy bonita! ¿La nevera es nueva?|Çok güzel! Buzdolabı yeni mi?
Nuria f: Sí. Y allí está el baño.|Evet. Banyo da orada.
Mei f2: ¿Y la habitación?|Peki oda?
Nuria f: Al lado del salón. Es un poco pequeña.|Salonun yanında. Biraz küçük.
Mei f2: Pero tiene una ventana grande. ¿No hay armario?|Ama büyük bir penceresi var. Dolap yok mu?
Nuria f: No, pero hay uno en el salón, para ti.|Hayır ama salonda bir tane var, senin için.
Mei f2: Vale. ¿Y dónde está el gato?|Tamam. Peki kedi nerede?
Nuria f: Está debajo de la cama. ¡Siempre!|Yatağın altında. Hep orada!
Mei f2: ¡Me gusta la habitación, y me gusta el gato!|Odayı da kediyi de sevdim!`,qs:`Yeni olan ne?|La nevera|La ducha;El sofá|1
Oda nerede?|Al lado del salón|Al lado de la cocina;Al lado del baño|4
Dolap nerede?|En el salón|En la habitación;No hay|6
Kedi nerede?|Debajo de la cama|En el sofá;En la ventana|8
Mei ne düşünüyor?|Le gusta la habitación.|La habitación es fea.;No le gusta el gato.|9`},
s:{title:"Oda sor",scene:"Kiralık bir oda için ev sahibiyle konuşuyorsun.",rep:`¿Cómo es la habitación?|Oda nasıl?
¿Hay armario?|Dolap var mı?
La cocina es grande.|Mutfak büyük.
¿Dónde está el baño?|Banyo nerede?
Me gusta el piso.|Daireyi beğendim.`,me:"Oda arayan",other:"Ev sahibi",g:"f",role:`¿Sí? ¿Quién es?|Hola, soy Kerem.|Merhaba de, adını söyle (Kerem).
¡Hola! La habitación está libre.|¿Cómo es la habitación?|Odanın nasıl olduğunu sor.
Es pequeña, pero bonita.|¿Hay una cama?|Yatak olup olmadığını sor.
Sí, y también una mesa.|¿Dónde está el piso?|Dairenin nerede olduğunu sor.
En el centro, cerca del mercado.|Muy bien, gracias.|Çok iyi de, teşekkür et.`,own:["Evini ya da odanı anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Nerede oturduğun","Kaç oda olduğu","Odandaki eşyalar","Evin nasıl olduğu"],["Vivo en …","La casa tiene …","En mi habitación hay …","El baño está …","La casa es …"],"Vivo en Ankara, en un piso en el centro. La casa tiene tres habitaciones, una cocina y un baño. En mi habitación hay una cama grande y un armario viejo. No hay jardín. La casa es pequeña, pero me gusta mucho."]},
y:{title:"Evimi anlatıyorum",scene:"Kerem kardeşi Zeynep'e yeni odasını yazıyor.",order:["¡Hola, Zeynep!","Mi habitación es pequeña, pero bonita.","Hay una cama, una mesa y muchos libros.","¡No hay espejo!","¿Y tu habitación? ¿Cómo es?","Kerem"],task:"Şimdi evini ya da odanı bir arkadaşına yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Evin nasıl olduğunu yaz","Odandaki eşyaları yaz","Evde olmayan bir şeyi yaz","Bir soru sor"],starts:["¡Hola, Zeynep!","Mi casa es …","En mi habitación hay …","No hay …","El sofá está …"],must:[["\\bhay\\b","hay kullandın"],["grande|pequeñ|pequen|bonit|fe[ao]|nuev|viej","Evin nasıl olduğunu yazdın"]],sample:"¡Hola, Marcos!\n\nVivo en un piso nuevo. La casa es pequeña, pero bonita. Hay dos habitaciones y una cocina grande. En mi habitación hay una cama y dos sillas. No hay jardín. La nevera está en el salón.\n\n¿Y tu casa? ¿Cómo es?\n\nDeniz"},
t:{scene:"Lucía Kerem'e kocaman bir ayna buldu.",r:`En la cocina hay una mesa con seis sillas. La nevera es vieja.|Buzdolabı nasıl?|Vieja|Nueva;Pequeña
El piso está en la cuarta planta. No hay ascensor.|Asansör var mı?|Hayır|Evet;Söylenmiyor
Las llaves están debajo del libro, sobre la mesa.|Anahtarlar nerede?|Debajo del libro|Debajo de la mesa;Sobre la silla`,l:`m: ¿Hay jardín? ~f: No, pero hay un parque cerca.|Evde ne yok?|Bahçe|Mutfak;Banyo
f: ¿Dónde está el gato? ~m2: Está en el sofá.|Kedi nerede?|Kanepede|Yatakta;Masanın altında
m: ¿Cuántas habitaciones hay? ~f: Tres habitaciones y dos baños.|Kaç oda var?|Üç|İki;Beş`,y:`Bir masa var.|Hay una mesa.
Mutfak küçük.|La cocina es pequeña.
Kanepe burada.|El sofá está aquí.;Aquí está el sofá.`,s:`Banyonun yerini sor.|¿Dónde está el baño?
Asansör olmadığını söyle.|No hay ascensor.
Evin büyük olduğunu söyle.|La casa es grande.`}});
