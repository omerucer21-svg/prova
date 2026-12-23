K({k:"city",name:"Şehir ve yol sorma",story:"Deneme günü sabahı. Kerem salonun adresini biliyor ama haritadaki sokak bir türlü çıkmıyor. Bu konuda yol sormayı ve şehirde gezmeyi öğreneceksin.",
can:["Yol tarifi veren bir mesajı anlarsın.","Sokakta yol tarif eden birini anlarsın.","Yol sorar ve bir yerin nerede olduğunu söylersin.","Evine nasıl gelineceğini kısaca yazarsın."],
w:`Şehirde neler var?|Kerem haritaya bakıyor.
la ciudad|şehir|Valencia es una ciudad grande.|Valencia büyük bir şehir.
el pueblo|kasaba, köy|El pueblo de Mateo es pequeño.|Mateo'nun kasabası küçük.
el centro|merkez|El centro es muy bonito.|Merkez çok güzel.
la calle|sokak, cadde|La calle es larga.|Sokak uzun.
la plaza|meydan|En la plaza hay un bar.|Meydanda bir bar var.
la iglesia|kilise|La iglesia es muy vieja.|Kilise çok eski.
el museo|müze|El museo está cerrado el lunes.|Müze pazartesi kapalı.
el parque|park|Paco está en el parque.|Paco parkta.
el restaurante|restoran|El restaurante es caro.|Restoran pahalı.
el cine|sinema|El cine está en la calle Colón.|Sinema Colón Caddesi'nde.
la biblioteca|kütüphane|Lucía estudia en la biblioteca.|Lucía kütüphanede ders çalışıyor.
el puente|köprü|El puente es nuevo.|Köprü yeni.
el edificio|bina|El edificio tiene diez pisos.|Bina on katlı.

Nerede bu yer?|Köşedeki kadın yolu tarif ediyor.
el banco|banka|El banco abre a las nueve.|Banka dokuzda açılıyor.
la farmacia|eczane|Busco una farmacia.|Bir eczane arıyorum.
Correos|postane|Perdón, ¿dónde está Correos?|Affedersiniz, postane nerede?
el hospital|hastane|El hospital está lejos.|Hastane uzak.
a la derecha|sağda; sağa|La farmacia está a la derecha.|Eczane sağda.
a la izquierda|solda; sola|El banco está a la izquierda.|Banka solda.
todo recto|dümdüz|Tiene que ir todo recto.|Dümdüz gitmeniz gerekiyor.
cerca|yakın|El parque está cerca.|Park yakın.
lejos|uzak|La playa no está lejos.|Plaj uzak değil.
delante de|önünde|Estoy delante de la iglesia.|Kilisenin önündeyim.
detrás de|arkasında|El cine está detrás de la plaza.|Sinema meydanın arkasında.
al lado de|yanında|El bar está al lado de Correos.|Bar postanenin yanında.

Otobüsle mi, yürüyerek mi?|Saat dokuza on var!
perdón|affedersiniz, pardon|Perdón, ¿hay un banco aquí?|Affedersiniz, burada banka var mı?
ir|gitmek|Quiero ir al centro.|Merkeze gitmek istiyorum.
el autobús|otobüs|El autobús llega a las nueve.|Otobüs dokuzda geliyor.
el metro|metro|El metro es rápido.|Metro hızlı.
la parada|durak|La parada está cerca.|Durak yakın.
a pie|yürüyerek|Voy al trabajo a pie.|İşe yürüyerek gidiyorum.
preguntar|sormak|¿Puedo preguntar una cosa?|Bir şey sorabilir miyim?
primero|birinci, ilk|El primero a la derecha es Rafa.|Sağdaki ilk kişi Rafa.
segundo|ikinci|Es el segundo edificio.|İkinci bina.
cómo|nasıl|¿Cómo voy al museo?|Müzeye nasıl giderim?
entre|arasında|El banco está entre el cine y el bar.|Banka sinemayla barın arasında.
alto|yüksek; uzun boylu|El edificio es muy alto.|Bina çok yüksek.`,
g:{title:"del, al ve voy, vas, va",scene:"Kerem nereye gittiğini söyleyecek.",rules:[
{h:"Bankanın yanında: al lado del banco",p:"cerca, lejos, delante, detrás, al lado hep de ister. de + el birleşir ve del olur; de la ise ayrı kalır. Yer söylerken fiil estar'dır: está.",t:[["de + el → cerca del banco","","bankanın yakınında"],["de + la → cerca de la plaza","","meydanın yakınında"],["Está a la derecha.","","Sağda."]],ex:[["El bar está al lado del cine.","Bar sinemanın yanında."],["Está lejos de la estación.","İstasyondan uzakta."]],
gaps:[["El bar está cerca ___ museo.","del",["de la","el"],"Bar müzenin yakınında.","de + el = del."],["Está delante ___ iglesia.","de la",["del","la"],"Kilisenin önünde.","iglesia dişil: de la."],["El parque está al lado ___ hospital.","del",["de la","al"],"Park hastanenin yanında.","de + el = del."],["La farmacia ___ a la derecha.","está",["es","hay"],"Eczane sağda.","Yer: estar."],["Está detrás ___ cine.","del",["al","de la"],"Sinemanın arkasında.","de + el = del."]]},
{h:"Gidiyorum: ir",p:"ir düzensizdir, ezberlemek gerekir. Gidilen yer a ile söylenir ve a + el birleşip al olur: voy al cine. Araçla gitmek en ile: en autobús. Yürüyerek a pie.",t:[["(yo) voy","","gidiyorum"],["(tú) vas","","gidiyorsun"],["(él / ella) va","","gidiyor"],["(nosotros) vamos","","gidiyoruz"],["(ellos) van","","gidiyorlar"]],ex:[["Voy al centro en metro.","Merkeze metroyla gidiyorum."],["¿Vas a la playa?","Plaja mı gidiyorsun?"]],
gaps:[["Yo ___ al trabajo a pie.","voy",["va","vas"],"İşe yürüyerek gidiyorum.","Yo: voy."],["¿Adónde ___, Mei?","vas",["voy","van"],"Nereye gidiyorsun Mei?","Tú: vas."],["Mañana vamos ___ cine.","al",["a la","en"],"Yarın sinemaya gidiyoruz.","a + el = al."],["Lucía va ___ autobús.","en",["a","con"],"Lucía otobüsle gidiyor.","Araç: en."]]}]},
c:{title:"Yol sor",scene:"Kerem bir kadını durduruyor.",b:`Perdón, ¿dónde está la estación?|Affedersiniz, istasyon nerede?
El banco está cerca del parque.|Banka parkın yakınında.
Voy al centro en autobús.|Merkeze otobüsle gidiyorum.
¿Cómo voy al museo?|Müzeye nasıl giderim?
Todo recto y después a la derecha.|Dümdüz, sonra sağa.
La parada está delante de la iglesia.|Durak kilisenin önünde.`,y:`Eczane nerede?|¿Dónde está la farmacia?;Perdón, ¿dónde está la farmacia?|yer: está
Sinemaya gidiyorum.|Voy al cine.|a + el = al
Park uzak mı?|¿Está lejos el parque?;¿El parque está lejos?|uzak = lejos
Bar bankanın yanında.|El bar está al lado del banco.|de + el = del`},
r:{title:"Salona yol",scene:"Amparo, deneme günü için Kerem'e yolu yazmış.",intro:"Bir mesaj okuyorsun. Önce bir kez baştan sona oku.",gloss:"peluquería=kuaför salonu;baja=in;gira=dön;tercera=üçüncü;puerta=kapı",text:["Buenos días, Kerem:","Hoy empezamos a las nueve y media. La peluquería está en la calle Cuba 18, en el centro.","Toma el autobús 7 y baja en la tercera parada, delante de Correos. Después, todo recto y gira a la izquierda en la farmacia.","La peluquería está a la derecha, entre un bar y una iglesia pequeña. La puerta es amarilla.","El metro no va por aquí. ¡Hasta luego! Amparo"],qs:`Kaçta başlıyorlar?|A las nueve y media|A las nueve;A las siete|Hoy empezamos a las nueve y media.
Kerem neyle gidecek?|En autobús|En metro;En taxi|Toma el autobús 7 y baja en la tercera parada, delante de Correos.
Durak nerenin önünde?|Delante de Correos|Delante de la iglesia;Delante del bar|Toma el autobús 7 y baja en la tercera parada, delante de Correos.
Eczanede ne tarafa dönecek?|A la izquierda|A la derecha;Todo recto|Después, todo recto y gira a la izquierda en la farmacia.
Kapı hangi renk?|Amarilla|Roja;Blanca|La puerta es amarilla.`},
l:{title:"Affedersiniz!",scene:"Kerem yanlış durakta inmiş.",lines:`Kerem m: Perdón, señora. ¿Dónde está la calle Cuba?|Affedersiniz hanımefendi. Calle Cuba nerede?
Señora f2: ¿La calle Cuba? Está un poco lejos de aquí.|Calle Cuba mı? Buradan biraz uzak.
Kerem m: ¿Puedo ir a pie?|Yürüyerek gidebilir miyim?
Señora f2: Sí, son quince minutos. Va todo recto hasta la plaza.|Evet, on beş dakika. Meydana kadar dümdüz gidin.
Kerem m: ¿Y después?|Sonra?
Señora f2: Después, a la derecha, al lado del cine.|Sonra sinemanın yanından sağa.
Kerem m: A la derecha. Busco la Peluquería Amparo.|Sağa. Amparo Kuaför'ü arıyorum.
Señora f2: ¡Ah, Amparo! Está detrás de la iglesia. ¡Es mi peluquería!|Ah, Amparo! Kilisenin arkasında. Orası benim kuaförüm!
Kerem m: ¡Muchas gracias!|Çok teşekkürler!
Señora f2: De nada. ¡Suerte, guapo!|Bir şey değil. Bol şans yakışıklı!`,qs:`Kerem nasıl gidiyor?|A pie|En autobús;En metro|3
Yol kaç dakika sürüyor?|Quince|Cinco;Cincuenta|3
Meydandan sonra nereye dönecek?|A la derecha|A la izquierda;Todo recto|5
Dönüşte ne var?|Un cine|Un museo;Un banco|5
Salon nerede?|Detrás de la iglesia|Delante de la iglesia;Al lado de Correos|7`},
s:{title:"Yol sor",scene:"Yabancı bir şehirdesin, müzeyi arıyorsun.",rep:`Perdón, ¿dónde está el museo?|Affedersiniz, müze nerede?
¿Está lejos de aquí?|Buradan uzak mı?
Todo recto y a la derecha.|Dümdüz ve sağa.
La parada está delante del banco.|Durak bankanın önünde.
Voy al parque a pie.|Parka yürüyerek gidiyorum.`,me:"Turist",other:"Yoldan geçen",g:"m2",role:`¡Hola! ¿Sí?|Perdón, ¿dónde está el museo?|Özür dile ve müzenin nerede olduğunu sor.
Está en el centro.|¿Está lejos?|Uzak olup olmadığını sor.
Sí, un poco. Hay un autobús.|¿Dónde está la parada?|Durağın nerede olduğunu sor.
Está delante del banco.|¿Qué autobús tomo?|Hangi otobüse bineceğini sor.
El número trece.|Muchas gracias. ¡Adiós!|Çok teşekkür et, vedalaş.`,own:["Oturduğun mahalleyi anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Nerede oturduğun","Yakında ne olduğu","Neyin uzak olduğu","İşe ya da okula nasıl gittiğin"],["Vivo en la calle …","Cerca de mi casa hay …","El centro está …","Voy al trabajo …"],"Vivo en una calle pequeña, cerca del centro. Delante de mi casa hay un parque y al lado hay una farmacia. El hospital está lejos. Voy al trabajo en autobús. La parada está detrás de Correos."]},
y:{title:"Bana böyle gel",scene:"Mei akşam yemeğe gelecek ama evi bilmiyor.",order:["¡Hola, Mei!","Tomas el autobús 14 en la estación.","La parada está delante del cine.","Después vas todo recto y a la izquierda.","Mi casa está al lado del bar. ¿A qué hora llegas?","Kerem"],task:"Şimdi bir arkadaşına evine nasıl geleceğini yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Hangi araca bineceğini yaz","Ne tarafa gideceğini yaz","Evin neyin yanında olduğunu yaz","Bir soru sor"],starts:["¡Hola, Mei!","Tomas el autobús …","Después vas …","Mi casa está cerca de …","¿A qué hora …?"],must:[["autob|tren|metro|pie|coche|taxi","Nasıl geleceğini yazdın"],["cerca|delante|al lado|detr|derecha|izquierda","Yeri tarif ettin"]],sample:"¡Hola, Lucía!\n\nTomas el autobús 5 en la plaza. La parada está delante de la farmacia. Después vas todo recto y a la derecha. Mi casa está al lado de un bar pequeño, cerca del parque. Vivo en el segundo piso.\n\n¿A qué hora llegas?\n\nDeniz"},
t:{scene:"Kerem sarı kapıyı tam dokuz buçukta açtı.",r:`El museo está en la plaza, al lado de la iglesia. Está abierto hasta las seis.|Müze nerede?|Al lado de la iglesia|Detrás de la iglesia;Al lado del banco
Voy al trabajo a pie. El autobús siempre llega tarde.|İşe nasıl gidiyor?|A pie|En autobús;En coche
Para ir al hospital: autobús 11, delante de Correos.|11 numara nereden kalkıyor?|Delante de Correos|Delante del hospital;Detrás de Correos`,l:`f: Perdón, ¿hay una farmacia aquí? ~m: Sí, todo recto. Está a la izquierda.|Eczane hangi tarafta?|Solda|Sağda;Arkada
m: ¿Vas al centro en autobús? ~f: No, voy en metro.|Kadın neyle gidiyor?|Metroyla|Otobüsle;Yürüyerek
f: ¿Está lejos el cine? ~m2: No, cinco minutos a pie.|Sinema kaç dakika?|Beş|On beş;Elli`,y:`İstasyon nerede?|¿Dónde está la estación?
Müzeye gidiyorum.|Voy al museo.
Banka uzak.|El banco está lejos.;Está lejos el banco.`,s:`Durağın yerini sor.|¿Dónde está la parada?
Merkeze otobüsle gittiğini söyle.|Voy al centro en autobús.
Parka nasıl gidildiğini sor.|¿Cómo voy al parque?`}});
