K({k:"days",name:"Günler, aylar ve kutlamalar",story:"Paco seksen yaşına giriyor. Lucía büyük bir sürpriz yapmak istiyor ama Paco evden hiç çıkmıyor. Onu dışarı çıkarmak Kerem'in işi. Bu konuda günleri, ayları söylemeyi ve birini kutlamayı öğreneceksin.",
can:["Kısa bir davetiyeyi anlarsın.","Bir parti planlayan iki kişiyi anlarsın.","Doğum gününü söyler, birini kutlarsın.","Bir partiye davet mesajı yazarsın."],
w:`Haftanın günleri|Buzdolabının üstünde haftalık bir plan asılı.
el lunes|pazartesi|El lunes empieza el curso.|Kurs pazartesi başlıyor.
el martes|salı|El martes tengo clase.|Salı dersim var.
el miércoles|çarşamba|El miércoles voy al mercado.|Çarşamba pazara gidiyorum.
el jueves|perşembe|El jueves termino tarde.|Perşembe geç bitiriyorum.
el viernes|cuma|El viernes comemos pescado.|Cuma balık yiyoruz.
el sábado|cumartesi|El sábado es la fiesta.|Parti cumartesi.
el domingo|pazar (günü)|El domingo cocina Paco.|Pazar günü Paco yemek yapıyor.
la semana|hafta|La semana tiene siete días.|Haftada yedi gün var.
el fin de semana|hafta sonu|¿Qué haces el fin de semana?|Hafta sonu ne yapıyorsun?
el día|gün|¿Qué día es hoy?|Bugün günlerden ne?
a veces|bazen|Por la noche, a veces cocino yo.|Geceleri bazen ben yemek yaparım.
solo|yalnızca; yalnız|Es solo un día.|Yalnızca bir gün.

Aylar|Lucía doğum günlerini takvime yazıyor.
el mes|ay (30 gün)|El mes tiene treinta días.|Ay otuz çekiyor.
enero|ocak|En enero hace frío.|Ocakta hava soğuk olur.
febrero|şubat|El mes de febrero es corto.|Şubat ayı kısadır.
marzo|mart|En marzo hay una fiesta grande.|Martta büyük bir şenlik var.
abril|nisan|En abril voy a Sevilla.|Nisanda Sevilla'ya gidiyorum.
mayo|mayıs|El cumpleaños de Mei es en mayo.|Mei'nin doğum günü mayısta.
junio|haziran|El curso termina en junio.|Kurs haziranda bitiyor.
julio|temmuz|En julio vamos a la playa.|Temmuzda plaja gidiyoruz.
agosto|ağustos|En agosto la peluquería está cerrada.|Ağustosta salon kapalı.
septiembre|eylül|El colegio empieza en septiembre.|Okul eylülde başlıyor.
octubre|ekim|Vera cumple años en octubre.|Vera ekimde yaş alıyor.
noviembre|kasım|En noviembre trabajo mucho.|Kasımda çok çalışıyorum.
diciembre|aralık|En diciembre voy a Turquía.|Aralıkta Türkiye'ye gidiyorum.

Kutlama|Cumartesiye üç gün kaldı.
la primavera|ilkbahar|La primavera es bonita aquí.|Burada ilkbahar güzel.
el verano|yaz|El verano es largo.|Yaz uzun.
el otoño|sonbahar|Me gusta el otoño.|Sonbaharı severim.
el invierno|kış|El invierno es corto.|Kış kısa.
el año|yıl|El año tiene doce meses.|Yılda on iki ay var.
el cumpleaños|doğum günü|Hoy es mi cumpleaños.|Bugün benim doğum günüm.
la fiesta|parti; bayram, şenlik|La fiesta es el sábado.|Parti cumartesi günü.
el regalo|hediye|El regalo es para ti.|Hediye senin için.
felicidades|tebrikler; iyi ki doğdun|¡Muchas felicidades, Paco!|İyi ki doğdun Paco!
dar|vermek|Quiero dar una fiesta.|Bir parti vermek istiyorum.
contento|memnun, mutlu|Paco está muy contento.|Paco çok mutlu.
también|de, da (dahil)|Diego también viene.|Diego da geliyor.`,
g:{title:"mi, tu, su ve me levanto",scene:"Davetiye yazılacak: kimin doğum günü, kimin evi?",rules:[
{h:"Benim, senin: mi, tu, su",p:"mi, tu, su erilde ve dişilde değişmez, yalnız çoğulda -s alır: mi amigo, mis amigos. “Bizim” ise isme uyar: nuestro piso, nuestra casa. Önüne artikel gelmez.",t:[["mi regalo, mis regalos","","hediyem, hediyelerim"],["tu fiesta, tus fiestas","","partin, partilerin"],["su casa, sus casas","","onun evi, onun evleri"],["nuestro piso, nuestra casa","","dairemiz, evimiz"]],ex:[["Mi cumpleaños es en mayo.","Doğum günüm mayısta."],["¿Dónde están tus amigos?","Arkadaşların nerede?"]],
gaps:[["___ casa es pequeña.","Mi",["Mis","Yo"],"Evim küçük.","Tek ev: mi."],["¿Cuándo es ___ cumpleaños?","tu",["tus","tú"],"Doğum günün ne zaman?","Tek gün: tu (aksansız)."],["___ amigos llegan a las ocho.","Mis",["Mi","Me"],"Arkadaşlarım sekizde geliyor.","Çoğul: mis."],["Mateo está con ___ hija.","su",["sus","suya"],"Mateo kızıyla birlikte.","Tek kız: su."],["Lucía y yo vivimos aquí. Es ___ piso.","nuestro",["nuestra","nuestros"],"Lucía'yla ben burada oturuyoruz. Bu bizim dairemiz.","piso eril: nuestro."]]},
{h:"Kalkıyorum: me levanto",p:"Kişinin kendine yaptığı işlerde fiilin önüne me, te, se, nos gelir. Me llamo'yu buradan biliyorsun. Gün adlarının önüne el gelir; “her pazartesi” demek için los lunes de.",t:[["me levanto","","kalkıyorum"],["te levantas","","kalkıyorsun"],["se levanta","","kalkıyor"],["nos levantamos","","kalkıyoruz"]],ex:[["Los domingos me levanto tarde.","Pazarları geç kalkarım."],["¿A qué hora te levantas?","Kaçta kalkıyorsun?"]],
gaps:[["Yo ___ levanto a las siete.","me",["te","se"],"Yedide kalkıyorum.","Yo: me."],["¿A qué hora ___ levantas?","te",["me","se"],"Kaçta kalkıyorsun?","Tú: te."],["Paco se ___ temprano.","levanta",["levanto","levantas"],"Paco erken kalkıyor.","Él: se levanta."],["___ sábados trabajo siempre.","Los",["El","Las"],"Cumartesileri hep çalışırım.","Her cumartesi: los sábados."]]}]},
c:{title:"Parti planı",scene:"Lucía ve Kerem plan yapıyor.",b:`Mi cumpleaños es en mayo.|Doğum günüm mayısta.
La fiesta es el sábado por la tarde.|Parti cumartesi öğleden sonra.
Los lunes me levanto temprano.|Pazartesileri erken kalkarım.
¿Qué día es hoy?|Bugün günlerden ne?
Compramos un regalo para Paco.|Paco'ya bir hediye alıyoruz.
Mi hermano también viene.|Erkek kardeşim de geliyor.`,y:`Doğum günün ne zaman?|¿Cuándo es tu cumpleaños?|tu (aksansız)
Pazarları geç kalkarım.|Los domingos me levanto tarde.;Me levanto tarde los domingos.|me levanto
Parti cuma günü.|La fiesta es el viernes.|el viernes
Hediye senin için.|El regalo es para ti.|için = para`},
r:{title:"Gizli davet",scene:"Lucía komşuların kapısının altına bu kâğıdı atmış.",intro:"Bir davetiye okuyorsun. Önce bir kez baştan sona oku.",gloss:"cumple=yaşına giriyor;secreto=sır;tarta=pasta;cada uno=her biri;sabe=biliyor",text:["Queridos vecinos:","El sábado 14 de noviembre mi abuelo Paco cumple ochenta años. La fiesta es a las seis de la tarde, en el bar de la plaza.","Yo hago la tarta y Diego compra la bebida. El regalo es de todos: cinco euros cada uno.","¡Es un secreto! Paco no sabe nada. Kerem va con él al parque a las cinco y llega al bar a las seis y cuarto.","Lucía, segundo piso"],qs:`Parti hangi ayda?|En noviembre|En octubre;En diciembre|El sábado 14 de noviembre mi abuelo Paco cumple ochenta años.
Parti nerede?|En el bar|En el parque;En casa de Paco|La fiesta es a las seis de la tarde, en el bar de la plaza.
Pastayı kim yapıyor?|Lucía|Diego;Kerem|Yo hago la tarta y Diego compra la bebida.
Kişi başı ne kadar veriliyor?|Cinco euros|Seis euros;Quince euros|El regalo es de todos: cinco euros cada uno.
Paco partiyi biliyor mu?|Hayır|Evet;Söylenmiyor|Paco no sabe nada.`},
l:{title:"Hangi hediye?",scene:"Lucía ve Kerem mutfakta fısıldaşıyor.",lines:`Lucía f: Kerem, ¿qué regalo compramos para el abuelo?|Kerem, dedeme ne hediye alıyoruz?
Kerem m: ¿Un reloj?|Saat?
Lucía f: ¡Tiene cinco relojes!|Beş saati var!
Kerem m: Es verdad. ¿Y un libro?|Doğru. Peki kitap?
Lucía f: No, no hay más espacio en casa.|Hayır, evde yer kalmadı.
Kerem m: Mmm. Los domingos siempre habla de los barcos.|Hımm. Pazarları hep gemilerden söz ediyor.
Lucía f: ¡Sí! Un viaje en barco. ¿Cuánto cuesta?|Evet! Tekne gezisi. Ne kadar?
Kerem m: Setenta euros para dos personas. Los barcos salen los viernes.|İki kişi yetmiş avro. Tekneler cumaları kalkıyor.
Lucía f: El viernes tengo clase. ¿Vas tú con él?|Cuma dersim var. Onunla sen gider misin?
Kerem m: ¡Claro! El viernes no trabajo.|Tabii! Cuma çalışmıyorum.`,qs:`Neden saat almıyorlar?|Ya tiene cinco.|Son caros.;No le gustan.|2
Neden kitap almıyorlar?|No hay espacio.|Paco no lee.;Es feo.|4
Hangi hediyeyi seçiyorlar?|Un viaje en barco|Un reloj;Un libro|6
Tekneler hangi gün kalkıyor?|Los viernes|Los domingos;Los sábados|7
Paco'yla kim gidiyor?|Kerem|Lucía;Diego|9`},
s:{title:"Kutla",scene:"Bir arkadaşının doğum günü partisindesin.",rep:`¡Muchas felicidades!|İyi ki doğdun!
Mi cumpleaños es en julio.|Doğum günüm temmuzda.
Este regalo es para ti.|Bu hediye senin için.
Los domingos me levanto tarde.|Pazarları geç kalkarım.
¿Qué haces el sábado?|Cumartesi ne yapıyorsun?`,me:"Misafir",other:"Lucía",g:"f",role:`¡Hola! ¡Bienvenido a mi fiesta!|¡Felicidades, Lucía!|Lucía'nın doğum gününü kutla.
¡Gracias! ¿Es un regalo?|Sí, es para ti.|Evet de, onun için olduğunu söyle.
¿Cuándo es tu cumpleaños?|Mi cumpleaños es en junio.|Doğum gününün haziranda olduğunu söyle.
¡En verano! ¿Das una fiesta?|Sí, siempre doy una fiesta.|Evet de, her zaman parti verdiğini söyle.
¿Qué haces el domingo?|El domingo me levanto tarde.|Pazar günü geç kalkacağını söyle.`,own:["Haftanı ve doğum gününü anlat. Yaklaşık 30 saniye konuş ve bunları söyle:",["Kaçta kalktığın","Hangi günler çalıştığın ya da dersin olduğu","Hafta sonu ne yaptığın","Doğum gününün hangi ayda olduğu"],["Me levanto a las …","Los lunes …","El sábado …","Mi cumpleaños es en …"],"De lunes a viernes me levanto a las siete y trabajo en una oficina. Los martes tengo clase de español. Los sábados voy al mercado y los domingos me levanto tarde. Mi cumpleaños es en noviembre. Me gusta el otoño."]},
y:{title:"Partiye davet",scene:"Mei de partiye çağrılacak.",order:["¡Hola, Mei!","El sábado es el cumpleaños de Paco.","La fiesta es a las seis, en el bar de la plaza.","Lucía hace una tarta muy grande.","¿Puedes venir?","Kerem"],task:"Şimdi kendi partine bir arkadaşını davet et. En az 5 cümle, 30 kelime civarı.",points:["Selam ver","Ne kutladığını yaz","Günü ve saati yaz","Yeri yaz","Gelip gelemeyeceğini sor"],starts:["¡Hola, Mei!","El sábado es …","La fiesta es a las …","Mi cumpleaños …","¿Puedes …?"],must:[["lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo","Günü yazdın"],["fiesta|cumplea","Ne kutladığını yazdın"]],sample:"¡Hola, Ana!\n\nEl viernes es mi cumpleaños. La fiesta es a las ocho de la tarde, en mi casa. Mi madre hace una tarta y yo cocino arroz con pollo. También vienen mis amigos del curso. El regalo no es importante.\n\n¿Puedes venir?\n\nDeniz"},
t:{scene:"Paco pastanın önünde ağlıyor, sonra gülüyor.",r:`El museo está cerrado los lunes y el uno de enero.|Müze hangi gün kapalı?|El lunes|El domingo;El martes
Mi hija cumple años en marzo y mi hijo en agosto.|Oğlunun doğum günü hangi ayda?|En agosto|En marzo;En mayo
Querido Mateo: ¡felicidades! Tu regalo llega el jueves.|Hediye ne zaman geliyor?|El jueves|El viernes;Hoy`,l:`f: ¿Cuándo es tu cumpleaños? ~m: En diciembre, en invierno.|Doğum günü hangi mevsimde?|Kışın|Yazın;Sonbaharda
m: ¿La fiesta es el viernes? ~f: No, es el sábado.|Parti ne zaman?|Cumartesi|Cuma;Pazar
f: ¿A qué hora te levantas los domingos? ~m2: Me levanto a las diez.|Adam pazarları kaçta kalkıyor?|Onda|İkide;On ikide`,y:`Doğum günüm nisanda.|Mi cumpleaños es en abril.
Sekizde kalkıyorum.|Me levanto a las ocho.
Bugün pazartesi.|Hoy es lunes.`,s:`Birinin doğum gününü kutla.|¡Felicidades!;¡Muchas felicidades!;¡Feliz cumpleaños!
Bugün günlerden ne olduğunu sor.|¿Qué día es hoy?
Partinin cumartesi olduğunu söyle.|La fiesta es el sábado.`}});
