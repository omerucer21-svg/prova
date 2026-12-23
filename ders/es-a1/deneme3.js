E({n:3,title:"İş ve yol",r:[
{t:["El bar Alba busca una camarera o un camarero para la mañana. El trabajo empieza a las siete y termina a las dos, de lunes a sábado.","Tienes que ser rápido y amable. Tienes que hablar español; el inglés no es importante. El bar está en la estación, delante del andén 1. Para más información: Nuria, después de las tres."],q:`İş günün hangi bölümünde?|Por la mañana|Por la tarde;Por la noche
Hangi gün iş yok?|El domingo|El sábado;El lunes
Ne önemli değil?|Hablar inglés|Hablar español;Ser rápido
Bar nerede?|En la estación|En la plaza;Cerca del museo`},
{t:["Atención: el sábado 5 y el domingo 6 no hay metro en el centro. Puedes tomar el autobús M1: sale cada diez minutos desde la parada de Correos.","El autobús es gratis, pero es más lento: al centro son treinta minutos. El último sale a las doce de la noche. El lunes ya hay metro."],q:`Metro ne zaman yok?|El fin de semana|El lunes;Por la noche
Otobüs nereden kalkıyor?|Desde Correos|Desde la estación;Desde el centro
Otobüs bileti ne kadar?|Es gratis.|Diez euros;Treinta euros
Merkeze yolculuk ne kadar sürüyor?|30 minutos|10 minutos;12 minutos`},
{t:["Me llamo Karim y soy conductor. Me levanto a las cuatro de la mañana, porque el primer autobús sale a las cinco y cuarto. ¡La ciudad es muy bonita sin gente!","Termino a la una y como en casa con mi mujer. Por la tarde duermo un poco y después juego con mis hijos. Nunca salgo por la noche: a las nueve ya estoy en la cama."],q:`Karim ne iş yapıyor?|Es conductor.|Es médico.;Es cocinero.
Kaçta kalkıyor?|A las cuatro|A las cinco y cuarto;A la una
Öğle yemeğini nerede yiyor?|En casa|En el bar;En el autobús
Saat dokuzda ne yapıyor?|Está en la cama.|Sale con amigos.;Trabaja.`}],
l:[{t:`Nuria f: ¡Buenos días! ¿Viene por el trabajo?|İyi günler! İş için mi geldiniz?
Omar m: Sí, me llamo Omar. Soy camarero desde 2024.|Evet, adım Omar. 2024'ten beri garsonum.
Nuria f: ¡Muy bien! ¿Puede empezar a las siete?|Çok iyi! Yedide başlayabilir misiniz?
Omar m: Sí, vivo cerca. Vengo a pie.|Evet, yakında oturuyorum. Yürüyerek gelirim.
Nuria f: Perfecto. ¿Puede venir mañana?|Harika. Yarın gelebilir misiniz?
Omar m: Mañana no, pero el jueves sí.|Yarın olmaz ama perşembe olur.`,q:`Omar ne iş yapıyor?|Es camarero.|Es conductor.;Es cocinero.
İşe nasıl gelecek?|A pie|En autobús;En bicicleta
Hangi gün gelebilir?|El jueves|Mañana;Hoy`},
{t:`Turista f2: Perdón, ¿dónde está el museo de la música?|Affedersiniz, müzik müzesi nerede?
Karim m2: Está en el centro. Puede tomar este autobús.|Merkezde. Bu otobüse binebilirsiniz.
Turista f2: ¡Gracias! ¿En qué parada salgo?|Teşekkürler! Hangi durakta iniyorum?
Karim m2: En la segunda, delante de una iglesia. Después, a la izquierda.|İkincide, bir kilisenin önünde. Sonra sola.
Turista f2: ¿El museo está abierto hoy?|Müze bugün açık mı?
Karim m2: Hoy es martes… Sí, cierra solo los lunes.|Bugün salı… Evet, yalnız pazartesileri kapalı.
Turista f2: ¡Muchas gracias!|Çok teşekkürler!`,q:`Turist nereye gidiyor?|Al museo|A la iglesia;A la estación
Kaçıncı durakta inecek?|En la segunda|En la primera;En la séptima
İndikten sonra nereye gidecek?|A la izquierda|A la derecha;Todo recto
Müze hangi gün kapalı?|El lunes|El martes;El domingo`},
{t:`Compañera f: Omar, ¿estás cansado?|Omar, yorgun musun?
Omar m: Sí, mucho. Hoy he trabajado diez horas.|Evet, çok. Bugün on saat çalıştım.
Compañera f: ¡Diez horas! ¿Por qué?|On saat mi! Neden?
Omar m: Mi compañero está enfermo y no puede venir.|İş arkadaşım hasta ve gelemiyor.
Compañera f: ¿Quieres un café?|Kahve ister misin?
Omar m: No, gracias. ¡Solo quiero dormir!|Hayır, teşekkürler. Yalnızca uyumak istiyorum!`,q:`Omar bugün kaç saat çalıştı?|Diez|Dos;Doce
Kim hasta?|El compañero|Omar;El jefe
Omar ne istiyor?|Dormir|Un café;Comer`}],
y:`Yarın çalışmam gerek.|Mañana tengo que trabajar.;Tengo que trabajar mañana.
Merkeze otobüsle gidiyorum.|Voy al centro en autobús.
Yedide kalkıyorum.|Me levanto a las siete.
Babam doktor.|Mi padre es médico.
Banka postanenin yanında.|El banco está al lado de Correos.`,
m:{task:"Bir iş ilanına cevap yaz: kendini ve deneyimini tanıt. En az 5 cümle, 30 kelime civarı.",points:["Adın ve nereli olduğun","Ne iş yaptığın","Hangi günler ya da saatler çalışabildiğin","İşle ilgili bir soru"],must:[["trabaj|\\bsoy\\b","İşinden söz ettin"],["pued","puedo kullandın"]],sample:"Buenos días:\n\nMe llamo Deniz y soy de Ankara. Soy camarero y ahora trabajo en un restaurante pequeño. Hablo turco, inglés y un poco de español. Puedo trabajar por la mañana y también los sábados. Vivo cerca de la estación.\n\n¿Cuándo puedo empezar?\n\nDeniz"},
s:`Birine ne iş yaptığını sor.|¿En qué trabajas?;¿En qué trabaja?;¿Qué haces?
Müzeye nasıl gidildiğini sor.|¿Cómo voy al museo?
Pazartesi başlayabileceğini söyle.|Puedo empezar el lunes.
Bir ofiste çalıştığını söyle.|Trabajo en una oficina.
Durağın bankanın önünde olduğunu söyle.|La parada está delante del banco.
Yorgun olduğunu söyle.|Estoy cansado.;Estoy cansada.`});
