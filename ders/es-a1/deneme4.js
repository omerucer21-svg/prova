E({n:4,title:"Tatil ve hastalık",r:[
{t:["Camping Los Pinos, cerca de Alicante. Estamos entre la montaña y el mar: la playa está a cinco minutos a pie. Tenemos una piscina, un campo de fútbol y un supermercado pequeño.","Una noche cuesta 15 euros por persona. Los niños hasta seis años no pagan. Los perros pueden entrar, ¡pero no en la piscina! Abrimos de mayo a septiembre."],q:`Kamp neyin yakınında?|Del mar|Del centro;Del aeropuerto
Beş yaşındaki çocuk ne kadar ödüyor?|Nada|5 euros;15 euros
Köpekler nereye giremez?|A la piscina|A la playa;Al supermercado
Kamp ne zaman kapalı?|En diciembre|En mayo;En agosto`},
{t:["Hola, Teo: lo siento, hoy no puedo ir a la piscina. He jugado al fútbol y ahora me duele mucho el pie. ¡No puedo correr y no puedo bailar!","El médico dice que tengo que estar en casa una semana. Leo, veo películas y como mucho. ¿Quieres venir el domingo? ¡Puedes traer un juego! Hugo"],q:`Hugo'nun neresi ağrıyor?|El pie|La cabeza;La mano
Hugo ne yaptı?|Ha jugado al fútbol.|Ha bailado.;Ha ido a la piscina.
Ne kadar evde kalacak?|Una semana|Un día;Un mes
Teo ne getirebilir?|Un juego|Una película;Un libro`},
{t:["Querida abuela: ¡estamos en la montaña! Esta semana ha nevado mucho, pero hoy hace sol. Papá ha dormido hasta las diez, pero mamá y yo hemos paseado dos horas.","Hemos visto un caballo blanco y muchos pájaros. Hoy hemos comido sopa en un restaurante muy viejo. Volvemos el sábado. Un beso, Carla"],q:`Bugün hava nasıl?|Hace sol.|Nieva.;Llueve.
Yürüyüşe kim gitti?|Carla y su madre|Carla y su padre;Toda la familia
Ne gördüler?|Un caballo|Un perro;Un pez
Ne yediler?|Sopa|Arroz;Pescado`}],
l:[{t:`Secretaria f2: Consulta del doctor Vidal, buenos días.|Doktor Vidal'in muayenehanesi, iyi günler.
Hugo m: Buenos días. Quería una cita para hoy.|İyi günler. Bugün için bir randevu rica ederim.
Secretaria f2: Hoy no es posible. ¿Mañana a las nueve?|Bugün mümkün değil. Yarın dokuzda?
Hugo m: Por la mañana trabajo. ¿Y por la tarde?|Sabah çalışıyorum. Peki öğleden sonra?
Secretaria f2: ¿A las cuatro y media está bien?|Dört buçuk olur mu?
Hugo m: Sí, perfecto. ¡Gracias!|Evet, harika. Teşekkürler!`,q:`Hugo randevuyu ne zaman istiyor?|Hoy|Mañana;El lunes
Yarın sabah neden olmuyor?|Trabaja.|Duerme.;El médico no está.
Randevu kaçta?|A las 4:30|A las 9:00;A las 4:00`},
{t:`Empleado m2: ¡Buenos días! Dígame.|İyi günler! Buyurun.
Carla f: Dos billetes para Barcelona, por favor. Para el sábado por la mañana.|Barselona'ya iki bilet lütfen. Cumartesi sabahı için.
Empleado m2: Hay un tren a las ocho y otro a las diez y veinte.|Sekizde bir tren var, bir de onu yirmi geçe.
Carla f: A las ocho es muy temprano. A las diez y veinte, por favor.|Sekiz çok erken. Onu yirmi geçe lütfen.
Empleado m2: ¿También quiere billetes para volver?|Dönüş için de bilet ister misiniz?
Carla f: No, volvemos en coche con mi tío.|Hayır, amcamla arabayla dönüyoruz.
Empleado m2: Son treinta y ocho euros. ¡Buen viaje!|Otuz sekiz avro. İyi yolculuklar!`,q:`Kaç bilet alıyor?|Dos|Uno;Ocho
Hangi trene biniyor?|A las 10:20|A las 8:00;A las 12:20
Nasıl dönüyorlar?|En coche|En tren;En autobús
Biletler ne kadar?|38 euros|28 euros;30 euros`},
{t:`Teo m: ¡Hola, Hugo! ¿Qué tal el pie?|Merhaba Hugo! Ayağın nasıl?
Hugo m2: Bien, gracias. Pero estoy triste: ¡hace sol y yo estoy aquí!|İyi, teşekkürler. Ama üzgünüm: hava güneşli ve ben buradayım!
Teo m: ¡Entonces comemos en el jardín! Tengo unos bocadillos.|O zaman bahçede yiyelim! Sandviçlerim var.
Hugo m2: ¡Qué bien! Yo tengo fruta.|Ne güzel! Bende de meyve var.
Teo m: ¿Y después jugamos o vemos el partido?|Sonra oyun mu oynayalım, maç mı izleyelim?
Hugo m2: ¡El partido! Empieza a las seis.|Maç! Altıda başlıyor.`,q:`Dışarıda hava nasıl?|Hace sol.|Llueve.;Hace frío.
Teo'da ne var?|Bocadillos|Fruta;Un juego
Yemekten sonra ne yapıyorlar?|Ven el partido.|Juegan al fútbol.;Duermen.`}],
y:`Kar yağıyor.|Nieva.;Está nevando.
Ayağım ağrıyor.|Me duele el pie.
Bugün bir film izledim.|Hoy he visto una película.;He visto una película hoy.
Tren kaçta kalkıyor?|¿A qué hora sale el tren?;¿Cuándo sale el tren?
Rezervasyonum var.|Tengo una reserva.`,
m:{task:"Tatilden bir arkadaşına kart yaz. En az 5 cümle, 30 kelime civarı.",points:["Nerede olduğun","Havanın nasıl olduğu","Bugün ne yaptığın (he …)","Bir soru sor"],must:[["hace|llueve|nieva|\\bsol\\b|viento","Havayı anlattın"],["\\b(he|hemos)\\b","he / hemos kullandın"]],sample:"Querido Teo:\n\nEstoy en la playa con mis amigos. Hace calor y hace sol. El hotel es barato y la habitación es bonita. Hoy he nadado mucho y hemos comido pescado. Mañana vamos a pasear por el campo.\n\n¿Qué tiempo hace allí?\n\nDeniz"},
s:`Boş oda olup olmadığını sor.|¿Tienen una habitación libre?;¿Hay una habitación libre?
Ateşin olduğunu söyle.|Tengo fiebre.
Havanın nasıl olduğunu sor.|¿Qué tiempo hace?;¿Qué tiempo hace hoy?
Madrid'e bir bilet iste.|Un billete para Madrid, por favor.;Quería un billete para Madrid.
Susadığını söyle.|Tengo sed.
Çok uyuduğunu söyle.|He dormido mucho.`});
