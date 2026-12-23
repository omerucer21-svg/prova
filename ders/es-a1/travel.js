K({k:"travel",name:"Seyahat ve otel",story:"Uzun bir hafta sonu geliyor. Mei Mallorca'ya gemiyle gitmek istiyor, Kerem ise gemide hep hastalanıyor. Bu konuda bilet almayı, oda ayırtmayı ve yolculuk planından söz etmeyi öğreneceksin.",
can:["Bir otel ilanını ve yolculuk bilgisini anlarsın.","Gişede ve otelde geçen konuşmayı anlarsın.","Bilet alır, oda sorarsın.","Tatilden kısa bir mesaj yazarsın."],
w:`Gişede|Kerem ve Mei istasyonda.
el viaje|yolculuk|El viaje es muy largo.|Yolculuk çok uzun.
viajar|yolculuk etmek|Me gusta viajar en tren.|Trenle yolculuk etmeyi severim.
el tren|tren|El tren llega tarde.|Tren geç geliyor.
la estación|istasyon, gar|La estación está en el centro.|İstasyon merkezde.
el billete|bilet|Quería un billete para Madrid.|Madrid'e bir bilet rica ederim.
el andén|peron|El andén tres está allí.|Üçüncü peron orada.
salir|çıkmak; kalkmak|¿Cuándo va a salir el tren?|Tren ne zaman kalkacak?
llegar|varmak, gelmek|Quiero llegar antes de las diez.|Ondan önce varmak istiyorum.
rápido|hızlı|Este tren es muy rápido.|Bu tren çok hızlı.
lento|yavaş|El autobús es lento.|Otobüs yavaş.
desde|-den (beri)|Viajamos desde Valencia.|Valencia'dan yola çıkıyoruz.

Tatil planı|Kim neyle gitmek ister?
las vacaciones|tatil|Las vacaciones son cortas.|Tatil kısa.
el avión|uçak|El avión es caro.|Uçak pahalı.
el aeropuerto|havalimanı|El aeropuerto está lejos.|Havalimanı uzak.
el coche|araba|El coche de Diego es viejo.|Diego'nun arabası eski.
la bicicleta|bisiklet|En la isla tomamos la bicicleta.|Adada bisiklete biniyoruz.
el taxi|taksi|El taxi está delante del hotel.|Taksi otelin önünde.
el barco|gemi, tekne|El barco sale por la noche.|Gemi gece kalkıyor.
la maleta|valiz|La maleta es muy pequeña.|Valiz çok küçük.
el pasaporte|pasaport|¿Dónde está el pasaporte?|Pasaport nerede?
el mapa|harita|Hay un mapa en la mesa.|Masada bir harita var.
el turista|turist|El turista busca su hotel.|Turist otelini arıyor.

Otelde|Resepsiyonda kimse yok, sonra bir ses geliyor.
el hotel|otel|El hotel está delante de la playa.|Otel plajın önünde.
la reserva|rezervasyon|Tengo una reserva.|Rezervasyonum var.
entrar|girmek|¿Podemos entrar ahora?|Şimdi girebilir miyiz?
volver|dönmek, geri gelmek|Tenemos que volver el domingo.|Pazar dönmemiz gerekiyor.
venir|gelmek|¿Quieres venir a Mallorca?|Mallorca'ya gelmek ister misin?
lo siento|üzgünüm|No hay habitaciones, lo siento.|Boş oda yok, üzgünüm.
hasta luego|görüşürüz|¡Gracias y hasta luego!|Teşekkürler, görüşürüz!
ya|artık; çoktan; hemen|El taxi ya está aquí.|Taksi geldi bile.
luego|sonra|Primero el hotel, luego la playa.|Önce otel, sonra plaj.`,
g:{title:"voy a viajar ve quiero, salgo",scene:"Kerem ve Mei hafta sonunu planlıyor.",rules:[
{h:"Yapacağım: voy a + fiil",p:"Yakında yapacağın işi ir a + yalın fiil ile söylersin: voy a viajar “yolculuk edeceğim”. Yalnız ir değişir, ikinci fiil hep yalın kalır. “-den -e” için de … a, biletin yönü için para kullanılır.",t:[["voy a viajar","","yolculuk edeceğim"],["vas a viajar","","yolculuk edeceksin"],["va a viajar","","yolculuk edecek"],["vamos a viajar","","yolculuk edeceğiz"]],ex:[["El sábado vamos a ir a la playa.","Cumartesi plaja gideceğiz."],["¿Vas a venir en tren?","Trenle mi geleceksin?"]],
gaps:[["Mañana ___ a viajar a Madrid.","voy",["va","soy"],"Yarın Madrid'e gideceğim.","Yo: voy a + fiil."],["Mei va a ___ un billete.","comprar",["compra","compro"],"Mei bir bilet alacak.","ir a'dan sonra yalın fiil."],["Nosotros ___ a volver el domingo.","vamos",["van","somos"],"Pazar döneceğiz.","Nosotros: vamos a."],["¿Tú vas ___ venir en coche?","a",["de","en"],"Arabayla mı geleceksin?","ir + a + fiil."],["Quería un billete ___ Sevilla.","para",["de","en"],"Sevilla'ya bir bilet rica ederim.","Biletin yönü: para."]]},
{h:"İstiyorum, çıkıyorum: quiero, salgo, vengo",p:"querer'de e → ie olur, yalnız “biz”de olmaz: quiero ama queremos. salir ve venir “ben”de -go ile biter: salgo, vengo. venir'in ötekilerinde de e → ie vardır.",t:[["quiero / vengo","","istiyorum / geliyorum"],["quieres / vienes","","istiyorsun / geliyorsun"],["quiere / viene","","istiyor / geliyor"],["queremos / venimos","","istiyoruz / geliyoruz"]],ex:[["Salgo de casa a las ocho.","Evden sekizde çıkıyorum."],["¿Quieres ir en barco?","Gemiyle gitmek istiyor musun?"]],
gaps:[["Yo ___ ver la isla.","quiero",["quiere","quero"],"Adayı görmek istiyorum.","Yo: quiero."],["¿Diego ___ con nosotros?","viene",["vengo","vienes"],"Diego bizimle geliyor mu?","Él: viene."],["Yo ___ de casa a las siete.","salgo",["sale","salo"],"Evden yedide çıkıyorum.","salir, yo: salgo."],["Nosotros ___ una habitación.","queremos",["quieremos","quieren"],"Bir oda istiyoruz.","Biz'de ie yok: queremos."]]}]},
c:{title:"Bilet al",scene:"Gişede sıra Kerem'de.",b:`Quería un billete para Madrid.|Madrid'e bir bilet rica ederim.
¿A qué hora sale el tren?|Tren kaçta kalkıyor?
El tren sale del andén tres.|Tren üçüncü perondan kalkıyor.
¿Tienen una habitación libre?|Boş odanız var mı?
Vamos a viajar en barco.|Gemiyle yolculuk edeceğiz.
Volvemos a Valencia el domingo.|Pazar günü Valencia'ya dönüyoruz.`,y:`Rezervasyonum var.|Tengo una reserva.|var = tengo
Bizimle geliyor musun?|¿Vienes con nosotros?|tú: vienes
Tren onda kalkıyor.|El tren sale a las diez.|salir → sale
Yarın yolculuk edeceğim.|Mañana voy a viajar.;Voy a viajar mañana.|voy a + fiil`},
r:{title:"Hangi otel?",scene:"Mei internette iki otel bulmuş.",intro:"İki kısa ilan okuyorsun. Önce bir kez baştan sona oku.",gloss:"noche=gece;incluido=dâhil;aparcamiento=otopark;minutos=dakika;solo=yalnızca",text:["Hotel Bahía, Mallorca. ¡Estamos delante de la playa! Habitación para dos personas: 95 euros la noche, desayuno incluido. Todas las habitaciones tienen televisión. No tenemos aparcamiento.","Hotel Sol y Pan, Mallorca. Estamos en un pueblo pequeño, a diez minutos en autobús de la playa. Habitación para dos personas: 50 euros la noche, sin desayuno. Tenemos bicicletas gratis y un jardín muy grande.","En enero el Hotel Sol y Pan abre solo los fines de semana."],qs:`Plajın önünde hangi otel var?|Hotel Bahía|Hotel Sol y Pan;Los dos|¡Estamos delante de la playa!
Hotel Bahía'da ne yok?|Aparcamiento|Desayuno;Televisión|No tenemos aparcamiento.
Sol y Pan'dan plaja nasıl gidiliyor?|En autobús|En barco;En metro|Estamos en un pueblo pequeño, a diez minutos en autobús de la playa.
Sol y Pan'da ne ücretsiz?|Las bicicletas|El desayuno;El taxi|Tenemos bicicletas gratis y un jardín muy grande.
Sol y Pan ocakta ne zaman açık?|Los fines de semana|Todos los días;Nunca|En enero el Hotel Sol y Pan abre solo los fines de semana.`},
l:{title:"Otele giriş",scene:"Kerem ve Mei Sol y Pan'a geliyor.",lines:`Recepcionista m2: ¡Buenas tardes! Bienvenidos.|İyi günler! Hoş geldiniz.
Kerem m: ¡Hola! Tengo una reserva. Mi apellido es Aydın.|Merhaba! Rezervasyonum var. Soyadım Aydın.
Recepcionista m2: Aydın… Sí, dos habitaciones para una noche.|Aydın… Evet, bir gece için iki oda.
Kerem m: No, para dos noches. Volvemos el domingo.|Hayır, iki gece. Pazar dönüyoruz.
Recepcionista m2: ¡Perdón! Dos noches, claro. ¿Los pasaportes, por favor?|Pardon! İki gece, tabii. Pasaportlar lütfen?
Mei f2: Aquí está mi pasaporte. ¿Podemos entrar en la habitación?|Buyurun pasaportum. Odaya girebilir miyiz?
Recepcionista m2: Lo siento, a las tres. Pero pueden dejar las maletas aquí.|Üzgünüm, üçte. Ama valizleri burada bırakabilirsiniz.
Mei f2: Vale. ¡Kerem, vamos a la playa en bicicleta!|Tamam. Kerem, plaja bisikletle gidelim!
Kerem m: Sí, en bicicleta. ¡En barco no, por favor!|Evet, bisikletle. Gemiyle olmasın lütfen!
Mei f2: Pero el domingo volvemos en barco…|Ama pazar gemiyle dönüyoruz…`,qs:`Kaç gece kalıyorlar?|Dos|Una;Tres|3
Mei ne gösteriyor?|El pasaporte|El billete;El mapa|5
Odaya kaçta girebilirler?|A las tres|Ahora;A las dos|6
Plaja neyle gidiyorlar?|En bicicleta|En autobús;En taxi|7
Pazar nasıl dönüyorlar?|En barco|En avión;En tren|9`},
s:{title:"Oda ayırt",scene:"Bir oteli telefonla arıyorsun.",rep:`¿Tienen una habitación libre?|Boş odanız var mı?
Quería una habitación para dos noches.|İki gecelik bir oda rica ederim.
¿A qué hora sale el barco?|Gemi kaçta kalkıyor?
Un billete para Madrid, por favor.|Madrid'e bir bilet lütfen.
Vamos a llegar en tren.|Trenle geleceğiz.`,me:"Müşteri",other:"Resepsiyon",g:"m2",role:`Hotel Sol y Pan, ¡buenos días!|Buenos días. ¿Tienen una habitación libre?|Selam ver, boş oda olup olmadığını sor.
Sí, ¿para cuándo?|Para el sábado y el domingo.|Cumartesi ve pazar için olduğunu söyle.
¿Para cuántas personas?|Para dos personas.|İki kişi için olduğunu söyle.
Muy bien. Son cincuenta euros la noche.|¿Hay desayuno?|Kahvaltı olup olmadığını sor.
No, lo siento. ¿Van a venir en coche?|No, vamos a llegar en autobús.|Hayır de, otobüsle geleceğinizi söyle.`,own:["Yapmak istediğin bir yolculuğu anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Nereye gideceğin","Neyle gideceğin","Kiminle gideceğin","Orada ne yapmak istediğin"],["Voy a viajar a …","Vamos en …","Viajo con …","Quiero ver …","Volvemos …"],"Voy a viajar a Madrid con mi hermana. Vamos a salir el viernes en tren y volvemos el lunes. El hotel es pequeño, pero está en el centro. Quiero ver los museos y comer muy bien. El viaje es de dos horas."]},
y:{title:"Tatilden kart",scene:"Kerem sahildeki kafeden Lucía'ya yazıyor.",order:["¡Hola, Lucía!","Estamos en Mallorca, delante del mar.","El hotel es pequeño, pero barato.","Por la mañana vamos a la playa en bicicleta.","Volvemos el domingo. ¿Qué tal en Valencia?","Kerem"],task:"Şimdi tatilden bir arkadaşına yaz. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Nerede olduğunu yaz","Oteli anlat","Ne yapacağını yaz (voy a …)","Bir soru sor"],starts:["¡Hola, Lucía!","Estoy en …","El hotel es …","Mañana voy a …","Vuelvo …"],must:[["hotel|habitaci","Otelden söz ettin"],["\\b(voy|vamos|va) a\\b","voy a / vamos a kullandın"]],sample:"¡Hola, Lucía!\n\nEstoy en Granada con mi hermano. El hotel es viejo, pero la habitación es grande. Por la mañana vamos al centro a pie y por la noche comemos en un bar. Mañana vamos a ver un museo. Volvemos el lunes en tren.\n\n¿Qué tal estás?\n\nDeniz"},
t:{scene:"Kerem gemide yine hastalandı, ama manzara güzeldi.",r:`El tren para Sevilla sale a las 9:10 del andén 5, no del andén 4.|Tren hangi perondan?|5|4;9
Habitación para una persona: 40 euros. El desayuno cuesta 6 euros.|Kahvaltı ne kadar?|6 euros|40 euros;46 euros
Voy a Turquía en avión, pero vuelvo en coche con mi tío.|Nasıl dönüyor?|En coche|En avión;En tren`,l:`f: Un billete para Madrid, por favor. ~m: ¿Para hoy? ~f: No, para mañana.|Bilet ne zaman için?|Yarın|Bugün;Pazar
m2: ¿Cuándo llega el tren? ~f: En diez minutos.|Tren ne zaman geliyor?|On dakikaya|İki dakikaya;Bir saate
f: ¿Vienes a la playa en coche? ~m: No, voy en tren.|Adam neyle gidiyor?|Trenle|Arabayla;Otobüsle`,y:`Boş oda var mı?|¿Hay una habitación libre?;¿Tienen una habitación libre?;¿Hay habitaciones libres?
Trenle geliyorum.|Vengo en tren.;Voy en tren.
Yarın Madrid'e gideceğim.|Mañana voy a ir a Madrid.;Mañana voy a Madrid.;Voy a ir a Madrid mañana.;Mañana voy a viajar a Madrid.`,s:`Trenin kaçta kalktığını sor.|¿A qué hora sale el tren?;¿Cuándo sale el tren?
Rezervasyonun olduğunu söyle.|Tengo una reserva.
Plaja gitmek istediğini söyle.|Quiero ir a la playa.`}});
