E({n:1,title:"Yeni komşular",r:[
{t:["¡Hola! Somos la familia Duarte, los nuevos vecinos. Yo me llamo Inés y mi marido se llama Rui. Somos de Oporto. Tenemos una hija, Marta: tiene nueve años.","Vivimos en el cuarto piso, al lado del señor Gil. El domingo a las seis damos una fiesta en el jardín. Hay tarta para todos y zumo para los niños. ¡Podéis venir!"],q:`Inés nereli?|De Oporto|De Valencia;De Madrid
Marta kim?|La hija de Inés|La hermana de Inés;La mujer de Rui
Aile kaçıncı katta oturuyor?|En el cuarto|En el primero;En el noveno
Parti ne zaman?|El domingo a las seis|El domingo a las siete;El sábado a las seis`},
{t:["Biblioteca del Mercado. Abrimos de martes a viernes, de nueve a ocho. El sábado cerramos a las dos. El domingo y el lunes la biblioteca está cerrada.","Los ordenadores están en el primer piso. Aquí no puedes comer y no puedes hablar por teléfono. Hay un bar al lado de la puerta."],q:`Kütüphane cumartesi kaçta kapanıyor?|A las dos|A las ocho;A las nueve
Pazartesi açık mı?|Hayır|Evet;Yalnız sabah
Bilgisayarlar nerede?|En el primer piso|En el bar;Al lado de la puerta
Burada ne yasak?|Hablar por teléfono|Leer;Usar el ordenador`},
{t:["Querido Pablo: ¡saludos desde la montaña! Estoy aquí con mi hermano. El hotel es pequeño, pero la habitación es muy bonita. Desde la ventana veo el río.","Hoy llueve y hace frío. Mi hermano lee y yo escribo. Mañana vamos a pasear por el campo. Volvemos el jueves en tren. ¡Hasta luego! Elena"],q:`Elena kiminle tatilde?|Con su hermano|Con Pablo;Sola
Bugün hava nasıl?|Llueve.|Hace sol.;Hace calor.
Elena bugün ne yapıyor?|Escribe.|Lee.;Pasea.
Eve neyle dönüyorlar?|En tren|En autobús;En coche`}],
l:[{t:`Inés f: ¡Buenos días! ¿Este gato es suyo?|Günaydın! Bu kedi sizin mi?
Señor Gil m2: Sí, se llama Carbón. Es muy simpático.|Evet, adı Carbón. Çok sevimlidir.
Inés f: ¡Es muy guapo! ¿Cuántos años tiene?|Çok güzel! Kaç yaşında?
Señor Gil m2: Tiene seis años. ¿Ustedes también tienen un animal?|Altı yaşında. Sizin de hayvanınız var mı?
Inés f: Sí, un perro. ¡Pero no le gustan los gatos!|Evet, bir köpek. Ama kedileri sevmez!`,q:`Carbón kaç yaşında?|Seis|Siete;Tres
Inés'in neyi var?|Un perro|Un gato;Nada
Köpek neyi sevmiyor?|Los gatos|Los niños;El agua`},
{t:`Camarero m: ¡Buenas noches! ¿Qué va a tomar?|İyi akşamlar! Ne alırsınız?
Elena f2: Quería el pescado con patatas, por favor.|Patatesli balık rica ederim lütfen.
Camarero m: Lo siento, hoy no hay pescado. Tenemos pollo y arroz con verduras.|Üzgünüm, bugün balık yok. Tavuk ve sebzeli pilav var.
Elena f2: Entonces, el arroz. Y agua, por favor.|O zaman pilav. Bir de su lütfen.
Camarero m: Muy bien.|Çok iyi.
Elena f2: Perdón, ¿puedo pagar con tarjeta?|Affedersiniz, kartla ödeyebilir miyim?
Camarero m: Sí, claro.|Evet, tabii.`,q:`Bugün ne yok?|Pescado|Pollo;Arroz
Elena ne yiyor?|Arroz|Patatas;Pollo
Ne içiyor?|Agua|Vino;Zumo
Nasıl ödüyor?|Con tarjeta|Con dinero;No paga`},
{t:`Pablo m: ¡Hola, Elena! ¿Tienes tiempo mañana?|Merhaba Elena! Yarın vaktin var mı?
Elena f2: No, por la mañana tengo un examen y por la tarde trabajo.|Hayır, sabah sınavım var, öğleden sonra çalışıyorum.
Pablo m: ¿Y el viernes?|Peki cuma?
Elena f2: El viernes por la noche está bien. ¿Dónde?|Cuma akşamı olur. Nerede?
Pablo m: A las ocho, delante del cine.|Sekizde sinemanın önünde.`,q:`Elena yarın sabah ne yapıyor?|Tiene un examen.|Trabaja.;Descansa.
Hangi gün buluşuyorlar?|El viernes|El jueves;Mañana
Nerede buluşuyorlar?|Delante del cine|En el bar;En la estación`}],
y:`Kız kardeşim evli.|Mi hermana está casada.
Bir çay rica ederim.|Quería un té.;Quería un té, por favor.;Un té, por favor.
Banyo nerede?|¿Dónde está el baño?
Bugün hava soğuk.|Hoy hace frío.;Hace frío hoy.
Yarın çalışıyorum.|Mañana trabajo.;Trabajo mañana.`,
m:{task:"Yeni komşuna kendini tanıtan bir mesaj yaz. En az 5 cümle, 30 kelime civarı.",points:["Adın ve nereli olduğun","Ailen","Evin","Komşuna bir soru"],must:[["\\bme llamo\\b|\\bmi nombre\\b|\\bsoy\\b","Kendini tanıttın"],["madre|padre|herman|mujer|marido|hij|familia|abuel","Ailenden söz ettin"]],sample:"¡Buenos días!\n\nMe llamo Deniz y soy de Ankara. Estoy casado y tengo dos hijos. Vivimos en el primer piso. La casa es pequeña, pero muy bonita. Trabajo en una oficina en el centro.\n\n¿Usted también tiene hijos?\n\nDeniz"},
s:`Adını ve nereli olduğunu söyle: Deniz, Ankara.|Me llamo Deniz y soy de Ankara.;Soy Deniz y soy de Ankara.
Bir kahve iste.|Quería un café, por favor.;Un café, por favor.
Başının ağrıdığını söyle.|Me duele la cabeza.
İstasyonun yerini sor.|¿Dónde está la estación?
Cumartesi çalışmadığını söyle.|El sábado no trabajo.;No trabajo el sábado.
Ceketin fiyatını sor.|¿Cuánto cuesta la chaqueta?`});
