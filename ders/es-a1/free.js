K({k:"free",name:"Boş zaman ve hobiler",story:"Salondaki Iván'ın bir müzik grubu var ve gitaristleri hastalandı. Kerem gitar çalmıyor, ama bir zamanlar bağlama çalıyordu. Bu konuda hobilerinden söz etmeyi ve birini davet etmeyi öğreneceksin.",
can:["Bir etkinlik ilanını ve daveti anlarsın.","Hafta sonu planı yapan iki kişiyi anlarsın.","Hobilerini anlatır, birini davet edersin.","Kısa bir davet mesajı yazarsın."],
w:`Spor|Diego her fırsatta top peşinde.
el tiempo libre|boş zaman|¿Qué haces en el tiempo libre?|Boş zamanında ne yaparsın?
el deporte|spor|El deporte es bueno.|Spor iyidir.
el fútbol|futbol|A Diego le gusta el fútbol.|Diego futbolu sever.
el partido|maç|El partido empieza a las ocho.|Maç sekizde başlıyor.
la piscina|yüzme havuzu|La piscina está abierta en verano.|Havuz yazın açık.
jugar|oynamak|¿Quieres jugar con nosotros?|Bizimle oynamak ister misin?
nadar|yüzmek|Vera no sabe nadar.|Vera yüzme bilmiyor.
correr|koşmak|Me gusta correr por la mañana.|Sabahları koşmayı severim.
pasear|yürüyüş yapmak, gezmek|A Paco le gusta pasear.|Paco gezmeyi sever.
nunca|asla, hiç|Nunca corro.|Hiç koşmam.
tampoco|… de değil|Yo tampoco juego.|Ben de oynamıyorum.

Müzik ve ekran|Iván'ın provası bu akşam.
la música|müzik|La música está muy alta.|Müziğin sesi çok yüksek.
la canción|şarkı|La canción es muy bonita.|Şarkı çok güzel.
la guitarra|gitar|La guitarra es de Iván.|Gitar Iván'ın.
el concierto|konser|El concierto es el sábado.|Konser cumartesi.
la película|film|La película es muy larga.|Film çok uzun.
la televisión|televizyon|Paco ve mucho la televisión.|Paco çok televizyon izliyor.
el libro|kitap|El libro está en la cama.|Kitap yatağın üstünde.
la foto|fotoğraf|¿Quién está en la foto?|Fotoğraftaki kim?
el juego|oyun|El juego es fácil.|Oyun kolay.
tocar|(çalgı) çalmak; dokunmak|Iván sabe tocar la guitarra.|Iván gitar çalmayı biliyor.
ver|görmek, izlemek|¿Quieres ver una película?|Film izlemek ister misin?
mirar|bakmak|¿Puedo mirar tus fotos?|Fotoğraflarına bakabilir miyim?
escuchar|dinlemek|Me gusta escuchar música.|Müzik dinlemeyi severim.
leer|okumak|Por la noche me gusta leer.|Geceleri okumayı severim.

Dışarıda|Cuma akşamı: evde mi, dışarıda mı?
querer|istemek; sevmek|Quiero salir hoy.|Bugün dışarı çıkmak istiyorum.
bailar|dans etmek|Mei sabe bailar muy bien.|Mei çok iyi dans ediyor.
cantar|şarkı söylemek|Diego no sabe cantar.|Diego şarkı söylemeyi bilmiyor.
descansar|dinlenmek|El domingo quiero descansar.|Pazar dinlenmek istiyorum.
saber|bilmek|¿Puedo saber tu nombre?|Adını öğrenebilir miyim?
quizás|belki|No sé, quizás mañana.|Bilmiyorum, belki yarın.
la playa|plaj|La playa está muy cerca.|Plaj çok yakın.
mucho|çok|Me gusta mucho esta ciudad.|Bu şehri çok seviyorum.
hasta mañana|yarın görüşürüz|Buenas noches y hasta mañana.|İyi geceler, yarın görüşürüz.`,
g:{title:"sé nadar, juego ve nunca",scene:"Herkes ne yapabildiğini anlatıyor.",rules:[
{h:"Yüzmeyi bilirim: sé + fiil",p:"Öğrenilmiş bir beceri için saber kullanılır: sé nadar “yüzmeyi bilirim”. puedo ise o anda mümkün mü, izin var mı onu anlatır: Hoy no puedo nadar “Bugün yüzemem”. İkisinden sonra fiil yalın gelir.",t:[["(yo) sé","","biliyorum"],["(tú) sabes","","biliyorsun"],["(él / ella) sabe","","biliyor"],["(nosotros) sabemos","","biliyoruz"],["(ellos) saben","","biliyorlar"]],ex:[["¿Sabes tocar la guitarra?","Gitar çalmayı biliyor musun?"],["Hoy no puedo, tengo que trabajar.","Bugün olmaz, çalışmam gerek."]],
gaps:[["Yo no ___ bailar.","sé",["sabe","sabes"],"Dans etmeyi bilmiyorum.","Yo: sé."],["Mei ___ nadar muy bien.","sabe",["sé","saben"],"Mei çok iyi yüzer.","Ella: sabe."],["¿___ jugar al fútbol, Kerem?","Sabes",["Sabe","Sé"],"Futbol oynamayı biliyor musun Kerem?","Tú: sabes."],["Hoy no ___ salir, tengo que estudiar.","puedo",["sé","soy"],"Bugün çıkamam, ders çalışmam gerek.","Beceri değil imkân: puedo."],["Lucía sabe ___ una tarta.","hacer",["hace","hago"],"Lucía pasta yapmayı biliyor.","saber'den sonra yalın fiil."]]},
{h:"Oynuyorum, hiç oynamam: juego, nunca",p:"jugar'da u → ue olur, yalnız “biz”de olmaz. Oyun ve spor adından önce al gelir: juego al fútbol. “Hiç” için ya fiilin önüne nunca konur ya da no … nunca denir: Nunca corro = No corro nunca.",t:[["(yo) juego","","oynuyorum"],["(tú) juegas","","oynuyorsun"],["(él / ella) juega","","oynuyor"],["(nosotros) jugamos","","oynuyoruz"],["no juego nunca","","hiç oynamam"]],ex:[["Los jueves jugamos al fútbol.","Perşembeleri futbol oynarız."],["Nunca veo la televisión.","Hiç televizyon izlemem."]],
gaps:[["Yo ___ al fútbol con Diego.","juego",["juega","jugo"],"Diego'yla futbol oynuyorum.","Yo: juego."],["Nosotros ___ los jueves.","jugamos",["juegamos","juegan"],"Perşembeleri oynuyoruz.","Biz'de ue yok."],["Paco no corre ___.","nunca",["siempre","también"],"Paco hiç koşmaz.","no … nunca."],["Vera juega ___ fútbol.","al",["a la","en"],"Vera futbol oynuyor.","jugar a + el = al."]]}]},
c:{title:"Davet et",scene:"Iván bir müzisyen arıyor.",b:`En el tiempo libre me gusta leer.|Boş zamanımda okumayı severim.
Sé nadar muy bien.|Çok iyi yüzerim.
Los sábados salgo con mis amigos.|Cumartesileri arkadaşlarımla çıkarım.
¿Quieres jugar al fútbol el jueves?|Perşembe futbol oynamak ister misin?
Nunca veo la televisión.|Hiç televizyon izlemem.
¿Vamos al cine esta noche?|Bu gece sinemaya gidelim mi?`,y:`Yüzmeyi biliyor musun?|¿Sabes nadar?;¿Tú sabes nadar?|beceri: saber
Müzik dinlemeyi severim.|Me gusta escuchar música.;Me gusta escuchar la música.|me gusta + fiil
Bugün çıkamam.|Hoy no puedo salir.;No puedo salir hoy.|imkân: puedo
Hiç koşmam.|Nunca corro.;No corro nunca.|nunca`},
r:{title:"Mahalle panosu",scene:"Biblioteca'nın girişindeki panoda yeni ilanlar var.",intro:"Üç kısa ilan okuyorsun. Önce bir kez baştan sona oku.",gloss:"grupo=grup;gratis=ücretsiz;película=film;al aire libre=açık havada;todos=bütün, her",text:["¿Sabes tocar un instrumento? Nuestro grupo busca una persona. Tocamos los martes a las nueve de la noche, detrás de la peluquería Amparo. ¡No tienes que ser un profesional! Iván: 655 55 01 10","Cine en la playa: el sábado a las diez de la noche hay una película española al aire libre. Es gratis. Tienes que llevar una silla.","¿Te gusta pasear? Todos los domingos a las ocho de la mañana paseamos por el río. Somos ocho mujeres y dos hombres. Después desayunamos en un bar. ¡Los perros también pueden venir!"],qs:`Grup ne zaman çalıyor?|Los martes|Los sábados;Los domingos|Tocamos los martes a las nueve de la noche, detrás de la peluquería Amparo.
Film için ne götürmeli?|Una silla|Dinero;Un libro|Tienes que llevar una silla.
Film nerede?|En la playa|En el cine;En el bar|Cine en la playa: el sábado a las diez de la noche hay una película española al aire libre.
Yürüyüş ne zaman?|Por la mañana|Por la tarde;Por la noche|Todos los domingos a las ocho de la mañana paseamos por el río.
Yürüyüşten sonra ne yapıyorlar?|Desayunan.|Ven una película.;Nadan.|Después desayunamos en un bar.`},
l:{title:"Bağlama ne demek?",scene:"Salonda mola. Iván dertli.",lines:`Iván m2: Kerem, ¿tú sabes tocar la guitarra?|Kerem, sen gitar çalmayı biliyor musun?
Kerem m: No. Pero sé tocar la bağlama.|Hayır. Ama bağlama çalmayı biliyorum.
Iván m2: ¿La qué?|Neyi?
Kerem m: Es un instrumento turco. Es como una guitarra pequeña.|Türk çalgısı. Küçük bir gitar gibi.
Iván m2: ¡Perfecto! El sábado tenemos un concierto en la plaza.|Harika! Cumartesi meydanda konserimiz var.
Kerem m: ¿Este sábado? ¡Pero no conozco las canciones!|Bu cumartesi mi? Ama şarkıları bilmiyorum!
Iván m2: Son solo cuatro canciones. ¿Puedes venir mañana a mi casa?|Yalnızca dört şarkı. Yarın bana gelebilir misin?
Kerem m: Mañana juego al fútbol con Diego.|Yarın Diego'yla futbol oynuyorum.
Iván m2: ¿Y después del partido?|Peki maçtan sonra?
Kerem m: Vale, a las diez. ¡Pero yo no canto!|Tamam, onda. Ama ben şarkı söylemem!`,qs:`Kerem neyi çalmayı bilmiyor?|La guitarra|La bağlama;Nada|1
Konser nerede?|En la plaza|En la playa;En casa de Iván|4
Kaç şarkı var?|Cuatro|Catorce;Diez|6
Kerem yarın kiminle futbol oynuyor?|Con Diego|Con Iván;Con Paco|7
Kerem ne yapmak istemiyor?|Cantar|Tocar;Jugar|9`},
s:{title:"Davet et",scene:"Kursta bir arkadaşınla hafta sonunu konuşuyorsun.",rep:`¿Qué haces en el tiempo libre?|Boş zamanında ne yaparsın?
Me gusta correr.|Koşmayı severim.
No sé tocar la guitarra.|Gitar çalmayı bilmiyorum.
¿Quieres venir al cine?|Sinemaya gelmek ister misin?
Lo siento, no puedo.|Üzgünüm, gelemem.`,me:"Sen",other:"Mei",g:"f2",role:`¿Qué haces en el tiempo libre?|Me gusta leer y correr.|Okumayı ve koşmayı sevdiğini söyle.
¡A mí también! ¿Sabes nadar?|Sí, sé nadar bien.|Evet de, iyi yüzdüğünü söyle.
¿Vamos a la piscina el sábado?|El sábado no puedo, tengo que trabajar.|Cumartesi gelemeyeceğini, çalışman gerektiğini söyle.
¿Y el domingo?|El domingo sí. ¿A qué hora?|Pazarın olduğunu söyle, saatini sor.
A las once.|Perfecto. ¡Hasta el domingo!|Harika de, pazara görüşürüz de.`,own:["Boş zamanını anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Neyi yapmayı sevdiğin","İyi yapabildiğin bir şey","Hiç yapmadığın bir şey","Hafta sonu kiminle çıktığın"],["En el tiempo libre …","Me gusta …","Sé …","Nunca …","Salgo con …"],"En el tiempo libre me gusta leer y escuchar música. Sé nadar bien, pero no sé bailar. Nunca veo la televisión. Los sábados salgo con mis amigos. Vamos al cine o paseamos por el centro."]},
y:{title:"Bir davet yaz",scene:"Kerem, Mei'yi konsere çağırıyor.",order:["¡Hola, Mei!","¿Te gusta la música?","El sábado toco con el grupo de Iván.","El concierto es a las nueve, en la plaza.","Después vamos a cenar todos. ¿Quieres venir?","Kerem"],task:"Şimdi bir arkadaşını bir etkinliğe davet et. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Ne yapmak istediğini yaz","Günü, saati ve yeri yaz","Sonra ne yapacağınızı yaz","Gelip gelemeyeceğini sor"],starts:["¡Hola, Mei!","El sábado voy …","Empezamos a las …","Después …","¿Quieres venir?"],must:[["quieres|vienes|puedes|vamos","Davet ettin"],["\\ba las?\\b|noche|mañana|manana|tarde","Zamanı yazdın"]],sample:"¡Hola, Ana!\n\nEl sábado voy a la piscina con mi hermana. ¿Sabes nadar? Vamos a las diez de la mañana. Después paseamos por el centro y comemos un bocadillo. Por la noche vemos una película en mi casa.\n\n¿Quieres venir con nosotros?\n\nDeniz"},
t:{scene:"Konserden sonra herkes bağlamanın fotoğrafını çekti.",r:`Me llamo Sara. En el tiempo libre toco la guitarra y canto. No me gusta el deporte.|Sara neyi sevmiyor?|El deporte|Cantar;La guitarra
La piscina está abierta hasta las nueve. Los viernes está cerrada.|Havuz ne zaman kapalı?|Los viernes|Por la noche;Los sábados
Hoy no salgo porque estoy cansada. Leo un libro en casa.|Bugün ne yapıyor?|Lee.|Sale.;Baila.`,l:`m: ¿Vemos el partido? ~f: No, quiero ver una película.|Kadın ne istiyor?|Film|Maç;Müzik
f: ¿Sabes cantar? ~m2: No, pero sé tocar la guitarra.|Adam ne yapabiliyor?|Gitar çalmak|Şarkı söylemek;Dans etmek
m: ¿Vas a correr mañana? ~f: Mañana no, quizás el domingo.|Kadın belki ne zaman koşar?|Pazar|Yarın;Cumartesi`,y:`Yüzmeyi biliyorum.|Sé nadar.;Yo sé nadar.
Futbol oynuyorum.|Juego al fútbol.;Juego a fútbol.
Okumayı severim.|Me gusta leer.`,s:`Birini sinemaya davet et.|¿Quieres venir al cine?;¿Quieres ir al cine?;¿Vamos al cine?
Dans etmeyi bilmediğini söyle.|No sé bailar.
Bugün gelemeyeceğini söyle.|Hoy no puedo ir.;Hoy no puedo venir.;Hoy no puedo.`}});
